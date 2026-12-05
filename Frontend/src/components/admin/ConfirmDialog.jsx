// import { useState } from 'react';

// import ModalShell from './ModalShell';

// /**
//  * Yes/No confirmation. `onConfirm` may be async; the dialog closes itself
//  * through `onClose` once it resolves, and stays open if it throws.
//  */
// const ConfirmDialog = ({
//   title,
//   message,
//   confirmLabel = 'Confirm',
//   danger = false,
//   onConfirm,
//   onClose,
// }) => {
//   const [busy, setBusy] = useState(false);

//   const handleConfirm = async () => {
//     setBusy(true);
//     try {
//       await onConfirm();
//       onClose();
//     } catch {
//       // the caller shows the error toast; keep the dialog open to retry
//     } finally {
//       setBusy(false);
//     }
//   };

//   return (
//     <ModalShell title={title} onClose={busy ? () => {} : onClose} size="md">
//       <p className="text-sm leading-6 text-base-content/70">{message}</p>
//       <div className="modal-action mt-5">
//         <button type="button" onClick={onClose} disabled={busy} className="btn btn-ghost">
//           Cancel
//         </button>
//         <button
//           type="button"
//           onClick={handleConfirm}
//           disabled={busy}
//           className={`btn ${danger ? 'btn-error' : 'btn-primary'}`}
//         >
//           {busy ? <span className="loading loading-spinner loading-sm" /> : confirmLabel}
//         </button>
//       </div>
//     </ModalShell>
//   );
// };

// export default ConfirmDialog;

import { useState } from 'react'
import { FaExclamationTriangle, FaQuestionCircle } from 'react-icons/fa'

import ModalShell from './ModalShell'

/**
 * Yes/No confirmation. `onConfirm` may be async; the dialog closes itself
 * through `onClose` once it resolves, and stays open if it throws.
 */
const ConfirmDialog = ({
    title,
    message,
    confirmLabel = 'Confirm',
    danger = false,
    onConfirm,
    onClose,
}) => {
    const [busy, setBusy] = useState(false)

    const handleConfirm = async () => {
        setBusy(true)
        try {
            await onConfirm()
            onClose()
        } catch {
            // the caller shows the error toast; keep the dialog open to retry
        } finally {
            setBusy(false)
        }
    }

    return (
        <ModalShell
            title={title}
            eyebrow={danger ? 'Warning' : 'Confirmation'}
            onClose={busy ? () => {} : onClose}
            size='md'
        >
            <div className='font-mulish'>
                <div
                    className={`flex items-start gap-3.5 rounded-xl border p-4 ${
                        danger
                            ? 'border-error/20 bg-error/5'
                            : 'border-primary/20 bg-primary/5'
                    }`}
                >
                    <span
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                            danger
                                ? 'bg-error/15 text-error'
                                : 'bg-primary/15 text-primary'
                        }`}
                    >
                        {danger ? (
                            <FaExclamationTriangle />
                        ) : (
                            <FaQuestionCircle />
                        )}
                    </span>
                    <p className='text-sm leading-6 text-base-content/80'>
                        {message}
                    </p>
                </div>

                <div className='modal-action mt-5 border-t border-base-300 pt-4'>
                    <button
                        type='button'
                        onClick={onClose}
                        disabled={busy}
                        className='btn btn-ghost rounded-xl font-outfit text-base-content/75'
                    >
                        Cancel
                    </button>
                    <button
                        type='button'
                        onClick={handleConfirm}
                        disabled={busy}
                        className={`btn rounded-xl font-outfit ${
                            danger
                                ? 'btn-error text-error-content'
                                : 'btn-primary'
                        }`}
                    >
                        {busy ? (
                            <span className='loading loading-spinner loading-sm' />
                        ) : (
                            confirmLabel
                        )}
                    </button>
                </div>
            </div>
        </ModalShell>
    )
}

export default ConfirmDialog
