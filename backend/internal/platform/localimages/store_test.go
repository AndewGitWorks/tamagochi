package localimages

import (
	"bytes"
	"errors"
	"image"
	"image/png"
	"io"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func testPNG(t *testing.T) []byte {
	t.Helper()
	var data bytes.Buffer
	if err := png.Encode(&data, image.NewRGBA(image.Rect(0, 0, 2, 2))); err != nil {
		t.Fatal(err)
	}
	return data.Bytes()
}

func TestStoreUsesProductDirectoriesAndUniqueUUIDNames(t *testing.T) {
	root := t.TempDir()
	store, err := New(root)
	if err != nil {
		t.Fatal(err)
	}
	data := testPNG(t)
	first, err := store.Save(7, bytes.NewReader(data))
	if err != nil {
		t.Fatal(err)
	}
	second, err := store.Save(7, bytes.NewReader(data))
	if err != nil {
		t.Fatal(err)
	}
	if first == second || !strings.HasPrefix(first, "7/") || !fileNamePattern.MatchString(filepath.Base(first)) {
		t.Fatalf("unexpected generated names %q, %q", first, second)
	}
	file, err := store.Open(7, first)
	if err != nil {
		t.Fatal(err)
	}
	got, err := io.ReadAll(file)
	file.Close()
	if err != nil || !bytes.Equal(got, data) {
		t.Fatalf("bytes mismatch: %v", err)
	}
	if err := store.Delete(7, first); err != nil {
		t.Fatal(err)
	}
	if err := store.Delete(7, first); err != nil {
		t.Fatal(err)
	}
	if _, err := store.Open(7, first); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("deleted image: %v", err)
	}
	if err := store.DeleteProduct(7); err != nil {
		t.Fatal(err)
	}
	if _, err := os.Stat(filepath.Join(root, "7")); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("product directory: %v", err)
	}
}

func TestStoreRejectsInvalidImagesAndOversizedUploads(t *testing.T) {
	store, err := New(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	for _, body := range []string{"", "not an image", `<svg xmlns="http://www.w3.org/2000/svg"></svg>`} {
		if _, err := store.Save(7, strings.NewReader(body)); !errors.Is(err, ErrInvalidImage) {
			t.Fatalf("invalid image: %v", err)
		}
	}
	var tooWide bytes.Buffer
	if err := png.Encode(&tooWide, image.NewGray(image.Rect(0, 0, 10001, 1))); err != nil {
		t.Fatal(err)
	}
	if _, err := store.Save(7, &tooWide); !errors.Is(err, ErrInvalidImage) {
		t.Fatalf("excessive image dimensions: %v", err)
	}
	if _, err := store.Save(7, bytes.NewReader(make([]byte, MaxImageBytes+1))); !errors.Is(err, ErrTooLarge) {
		t.Fatalf("oversize image: %v", err)
	}
}

func TestStoreRejectsTraversalForeignProductAndSymlinks(t *testing.T) {
	root := t.TempDir()
	store, err := New(root)
	if err != nil {
		t.Fatal(err)
	}
	key, err := store.Save(7, bytes.NewReader(testPNG(t)))
	if err != nil {
		t.Fatal(err)
	}
	for _, tc := range []struct {
		productID int64
		key       string
	}{
		{8, key}, {7, "../" + key}, {7, "7/../" + key}, {7, "/" + key}, {7, "../../.env"},
	} {
		if _, err := store.Open(tc.productID, tc.key); !errors.Is(err, ErrInvalidKey) {
			t.Fatalf("unsafe key %q: %v", tc.key, err)
		}
	}
	outside := t.TempDir()
	if err := os.Symlink(outside, filepath.Join(root, "9")); err != nil {
		t.Fatal(err)
	}
	if _, err := store.Save(9, bytes.NewReader(testPNG(t))); !errors.Is(err, ErrInvalidKey) {
		t.Fatalf("symlink directory: %v", err)
	}
	if err := store.DeleteProduct(9); !errors.Is(err, ErrInvalidKey) {
		t.Fatalf("symlink deletion: %v", err)
	}
	if err := os.Remove(filepath.Join(root, key)); err != nil {
		t.Fatal(err)
	}
	secret := filepath.Join(outside, "secret")
	if err := os.WriteFile(secret, []byte("private"), 0600); err != nil {
		t.Fatal(err)
	}
	if err := os.Symlink(secret, filepath.Join(root, key)); err != nil {
		t.Fatal(err)
	}
	if _, err := store.Open(7, key); !errors.Is(err, ErrInvalidKey) {
		t.Fatalf("symlink file: %v", err)
	}
}
