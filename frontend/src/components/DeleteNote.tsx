import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

function DeleteNote({
    onConfirm,
    onCancel,
}: {
    onConfirm: () => void;
    onCancel: () => void;
}) {
    const modalContent = (
        <div className="fixed inset-0 bg-white/30 z-[9999] flex items-center justify-center p-4">

            {/* Restored w-2/5 for the long look, kept flex constraints so it doesn't spill */}
            <div className="flex flex-col gap-6 items-center justify-center p-6 w-2/5 min-w-[300px] max-[800px]:w-9/10 bg-(--color-bg) z-50 text-(--color-text) rounded-[20px] shadow-[0_0_10px_1px_#5D5D5D]">

                <div className="text-[18px] font-medium text-center">
                    Are you sure you want to delete this note?
                </div>

                <div className="flex gap-4">
                    <button
                        onClick={onConfirm}
                        className="px-6 py-2 rounded-[8px] border border-(--color-border) cursor-pointer hover:bg-(--color-accent-hover)"
                    >
                        Yes
                    </button>

                    <button
                        onClick={onCancel}
                        className="px-6 py-2 rounded-[8px] border border-(--color-border) cursor-pointer hover:bg-(--color-accent-hover)"
                    >
                        No
                    </button>
                </div>

            </div>

        </div>
    );
    // Render the modal directly into the document body
    return createPortal(modalContent, document.body);
}

export default DeleteNote;