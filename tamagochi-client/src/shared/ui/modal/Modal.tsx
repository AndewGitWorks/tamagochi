import clsx from 'clsx';
import { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

import { ClearIcon } from '@/assets/icons';

import { IconButton } from '../icon-button';
import styles from './Modal.module.css';
import { ModalOverlay } from './ModalOverlay';

type ModalProps = {
  children: ReactNode;
  title: string;
  onClose: () => void;
  className?: string;
  showHeader?: boolean;
};

const FOCUSABLE_ELEMENTS = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

export const Modal = ({ children, title, onClose, className, showHeader = true }: ModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  const titleId = useId();

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const modal = modalRef.current;

    if (!modal) return;

    const previouslyFocusedElement =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousBodyOverflow = document.body.style.overflow;

    const getFocusableElements = () => {
      return Array.from(modal.querySelectorAll<HTMLElement>(FOCUSABLE_ELEMENTS));
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusableElements = getFocusableElements();
      const firstElement = focusableElements[0];
      const lastElement = focusableElements.at(-1);

      if (!firstElement || !lastElement) {
        event.preventDefault();
        modal.focus();
        return;
      }

      if (!modal.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? lastElement : firstElement).focus();
        return;
      }

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    const firstFocusableElement = getFocusableElements()[0];
    (firstFocusableElement ?? modal).focus();

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.removeEventListener('keydown', handleKeyDown);

      if (previouslyFocusedElement?.isConnected) {
        previouslyFocusedElement.focus();
      }
    };
  }, []);

  const modalRoot = document.getElementById('modals-root');

  if (!modalRoot) {
    throw new Error('Modal root element was not found');
  }

  return createPortal(
    <>
      <ModalOverlay onClose={onClose} />
      <div
        ref={modalRef}
        className={clsx(styles.modal, className)}
        role="dialog"
        aria-modal="true"
        aria-label={showHeader ? undefined : title}
        aria-labelledby={showHeader ? titleId : undefined}>
        {showHeader && (
          <div className={styles.header}>
            <h2 id={titleId} className={styles.title}>
              {title}
            </h2>
            <IconButton className={styles.closeButton} label="Закрыть" onClick={onClose}>
              <ClearIcon />
            </IconButton>
          </div>
        )}
        <div className={styles.content}>{children}</div>
      </div>
    </>,
    modalRoot,
  );
};
