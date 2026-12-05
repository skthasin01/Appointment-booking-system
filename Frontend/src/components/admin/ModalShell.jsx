// import { FaTimes } from 'react-icons/fa';

// /**
//  * Shared dialog frame for the admin screens (same look as the user editor).
//  * Render it only while it should be open.
//  */
// const ModalShell = ({ title, eyebrow, onClose, size = 'lg', children }) => {
//   const width = size === 'xl' ? 'max-w-3xl' : size === 'md' ? 'max-w-md' : 'max-w-lg';

//   return (
//     <div role="dialog" aria-modal="true" aria-label={title} className="modal modal-open">
//       <div
//         className={`modal-box ${width} max-h-[90vh] border border-base-300 bg-base-100 p-0`}
//       >
//         <div className="flex items-center justify-between gap-3 border-b border-base-300 p-5">
//           <div className="min-w-0">
//             {eyebrow && (
//               <p className="text-xs font-semibold uppercase tracking-wider text-base-content/50">
//                 {eyebrow}
//               </p>
//             )}
//             <h2 className="mt-1 truncate text-lg font-semibold text-base-content">
//               {title}
//             </h2>
//           </div>
//           <button
//             type="button"
//             onClick={onClose}
//             aria-label="Close"
//             className="btn btn-ghost btn-sm btn-square"
//           >
//             <FaTimes />
//           </button>
//         </div>

//         <div className="p-5">{children}</div>
//       </div>
//     </div>
//   );
// };

// export default ModalShell;

import { PiXBold } from 'react-icons/pi'

/**
 * Shared dialog frame for the admin screens (same look as the user editor).
 * Render it only while it should be open.
 */
const ModalShell = ({ title, eyebrow, onClose, size = 'lg', children }) => {
    const width =
        size === 'xl' ? 'max-w-3xl' : size === 'md' ? 'max-w-md' : 'max-w-lg'

    return (
        <div
            role='dialog'
            aria-modal='true'
            aria-label={title}
            className='modal modal-open'
        >
            <div
                className={`modal-box ${width} flex max-h-[90vh] flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-100 p-0 font-mulish shadow-2xl`}
            >
                {/* Pinned Header */}
                <div className='flex shrink-0 items-center justify-between gap-3 border-b border-base-300 bg-base-200/40 px-6 py-4'>
                    <div className='min-w-0'>
                        {eyebrow && (
                            <p className='font-outfit text-[11px] font-semibold uppercase tracking-wider text-primary'>
                                {eyebrow}
                            </p>
                        )}
                        <h2 className='mt-0.5 truncate font-outfit text-lg font-bold text-base-content'>
                            {title}
                        </h2>
                    </div>
                    <button
                        type='button'
                        onClick={onClose}
                        aria-label='Close'
                        className='btn btn-ghost btn-sm btn-square rounded-xl text-base-content/70 hover:bg-base-200 hover:text-base-content'
                    >
                        <PiXBold />
                    </button>
                </div>

                {/* Scrollable Body */}
                <div className='overflow-y-auto p-6'>{children}</div>
            </div>

            {/* Backdrop */}
            <div
                className='modal-backdrop bg-neutral/40 backdrop-blur-[2px]'
                onClick={onClose}
            />
        </div>
    )
}

export default ModalShell
