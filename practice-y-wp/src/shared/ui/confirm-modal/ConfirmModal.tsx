import { useEffect } from "react";
import { createPortal } from "react-dom";

import styles from "./ConfirmModal.module.scss";

interface ConfirmModalProps {
    open: boolean;
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    isConfirmLoading?: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}

export function ConfirmModal({
                                 open,
                                 title,
                                 message,
                                 confirmText = "Удалить",
                                 cancelText = "Отмена",
                                 isConfirmLoading = false,
                                 onConfirm,
                                 onCancel,
                             }: ConfirmModalProps) {
    // закрытие по Esc
    useEffect(() => {
        if (!open) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onCancel();
        };
        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [open, onCancel]);

    if (!open) return null;

    return createPortal(
        <div
            className={styles.overlay}
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-modal-title"
            onClick={onCancel} // клик по фону закрывает
        >
            <div
                className={styles.modal}
                onClick={(e) => e.stopPropagation()} // клик внутри не закрывает
            >
                <h2 id="confirm-modal-title" className={styles.title}>
                    {title}
                </h2>
                <p className={styles.message}>{message}</p>

                <div className={styles.actions}>
                    <button
                        type="button"
                        className={styles.cancelBtn}
                        onClick={onCancel}
                        disabled={isConfirmLoading}
                    >
                        {cancelText}
                    </button>
                    <button
                        type="button"
                        className={styles.confirmBtn}
                        onClick={onConfirm}
                        disabled={isConfirmLoading}
                    >
                        {isConfirmLoading ? "Удаляем..." : confirmText}
                    </button>
                </div>
            </div>
        </div>,
        document.body,
    );
}
