// Package localimages stores product image bytes on the local filesystem.
// PostgreSQL continues to own image IDs, product associations and ordering.
package localimages

import (
	"bytes"
	"crypto/rand"
	"errors"
	"fmt"
	"image"
	_ "image/gif"
	_ "image/jpeg"
	_ "image/png"
	"io"
	"os"
	"path/filepath"
	"regexp"
	"strconv"
)

const MaxImageBytes = 10 << 20

var (
	ErrTooLarge     = errors.New("image must be no larger than 10 MiB")
	ErrInvalidImage = errors.New("file must be a valid JPEG, PNG or GIF image, at most 10000 pixels per side")
	ErrInvalidKey   = errors.New("invalid image storage key")
	fileNamePattern = regexp.MustCompile(`^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.(jpg|png|gif)$`)
)

type Store struct{ root string }

func New(root string) (*Store, error) {
	if err := os.MkdirAll(root, 0755); err != nil {
		return nil, err
	}
	root, err := filepath.Abs(root)
	if err != nil {
		return nil, err
	}
	root, err = filepath.EvalSymlinks(root)
	if err != nil {
		return nil, err
	}
	return &Store{root: root}, nil
}

func (s *Store) Save(productID int64, source io.Reader) (string, error) {
	if productID <= 0 {
		return "", ErrInvalidKey
	}
	data, err := io.ReadAll(io.LimitReader(source, MaxImageBytes+1))
	if err != nil {
		return "", err
	}
	if len(data) > MaxImageBytes {
		return "", ErrTooLarge
	}
	config, format, err := image.DecodeConfig(bytes.NewReader(data))
	if err != nil || config.Width <= 0 || config.Height <= 0 || config.Width > 10000 || config.Height > 10000 {
		return "", ErrInvalidImage
	}
	extension := map[string]string{"jpeg": ".jpg", "png": ".png", "gif": ".gif"}[format]
	if extension == "" {
		return "", ErrInvalidImage
	}
	// Ignore the user-supplied filename entirely. Generate an RFC 4122 UUID v4.
	var id [16]byte
	if _, err := rand.Read(id[:]); err != nil {
		return "", err
	}
	id[6] = (id[6] & 0x0f) | 0x40
	id[8] = (id[8] & 0x3f) | 0x80
	name := fmt.Sprintf("%x-%x-%x-%x-%x%s", id[0:4], id[4:6], id[6:8], id[8:10], id[10:16], extension)
	key := strconv.FormatInt(productID, 10) + "/" + name
	dir := filepath.Join(s.root, strconv.FormatInt(productID, 10))
	if err := os.Mkdir(dir, 0755); err != nil && !errors.Is(err, os.ErrExist) {
		return "", err
	}
	path, err := s.path(productID, key)
	if err != nil {
		return "", err
	}
	file, err := os.OpenFile(path, os.O_WRONLY|os.O_CREATE|os.O_EXCL, 0644)
	if err != nil {
		return "", err
	}
	_, writeErr := file.Write(data)
	closeErr := file.Close()
	if err := errors.Join(writeErr, closeErr); err != nil {
		_ = os.Remove(path)
		return "", err
	}
	return key, nil
}

func (s *Store) Open(productID int64, key string) (*os.File, error) {
	path, err := s.path(productID, key)
	if err != nil {
		return nil, err
	}
	info, err := os.Lstat(path)
	if err != nil {
		return nil, err
	}
	if !info.Mode().IsRegular() {
		return nil, ErrInvalidKey
	}
	return os.Open(path)
}

func (s *Store) Delete(productID int64, key string) error {
	path, err := s.path(productID, key)
	if errors.Is(err, os.ErrNotExist) {
		return nil
	}
	if err != nil {
		return err
	}
	err = os.Remove(path)
	if errors.Is(err, os.ErrNotExist) {
		return nil
	}
	return err
}

// DeleteProduct removes only the directory belonging to a deleted product.
func (s *Store) DeleteProduct(productID int64) error {
	if productID <= 0 {
		return ErrInvalidKey
	}
	dir := filepath.Join(s.root, strconv.FormatInt(productID, 10))
	info, err := os.Lstat(dir)
	if errors.Is(err, os.ErrNotExist) {
		return nil
	}
	if err != nil {
		return err
	}
	if !info.IsDir() || info.Mode()&os.ModeSymlink != 0 {
		return ErrInvalidKey
	}
	return os.RemoveAll(dir)
}

func (s *Store) path(productID int64, key string) (string, error) {
	prefix := strconv.FormatInt(productID, 10)
	if productID <= 0 || key != prefix+"/"+filepath.Base(key) || !fileNamePattern.MatchString(filepath.Base(key)) {
		return "", ErrInvalidKey
	}
	// A product directory must never be a symlink to another directory.
	dir := filepath.Join(s.root, prefix)
	info, err := os.Lstat(dir)
	if err != nil {
		return "", err
	}
	if !info.IsDir() || info.Mode()&os.ModeSymlink != 0 {
		return "", ErrInvalidKey
	}
	return filepath.Join(dir, filepath.Base(key)), nil
}
