// import { FaEnvelope, FaPhoneAlt, FaUserTag } from "react-icons/fa";

// const ProfileSummary = ({ user, className = "" }) => {
//   const initials =
//     user?.name
//       ?.split(" ")
//       .map((part) => part[0])
//       .slice(0, 2)
//       .join("")
//       .toUpperCase() || "U";

//   const details = [
//     { icon: FaUserTag, label: "Account type", value: user?.role },
//     { icon: FaEnvelope, label: "Email", value: user?.email, normalCase: true },
//     {
//       icon: FaPhoneAlt,
//       label: "Phone",
//       value: user?.phone || "Not provided",
//       normalCase: true,
//     },
//   ];

//   return (
//     <div
//       className={`card border border-base-300 bg-base-100 shadow-sm ${className}`}
//     >
//       <div className="card-body items-center gap-4 p-6 text-center">
//         <span className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
//           {initials}
//         </span>
//         <div>
//           <p className="text-xl font-bold text-base-content">{user?.name}</p>
//           <span
//             className={`badge badge-soft mt-2 rounded-full ${
//               user?.is_active ? "badge-success" : "badge-error"
//             }`}
//           >
//             {user?.is_active ? "Active account" : "Inactive account"}
//           </span>
//         </div>

//         <ul className="w-full space-y-3 border-t border-base-300 pt-4 text-left text-sm">
//           {details.map((item) => (
//             <li key={item.label} className="flex items-center gap-3">
//               <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-base-200 text-primary">
//                 <item.icon />
//               </span>
//               <div className="min-w-0">
//                 <p className="text-xs text-base-content/50">{item.label}</p>
//                 <p
//                   className={`truncate font-medium text-base-content ${
//                     item.normalCase ? "normal-case" : "capitalize"
//                   }`}
//                 >
//                   {item.value}
//                 </p>
//               </div>
//             </li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   );
// };

// export default ProfileSummary;

import { PiEnvelopeFill, PiPhoneFill, PiUserFocus } from 'react-icons/pi'

const ProfileSummary = ({ user, className = '' }) => {
    const initials =
        user?.name
            ?.split(' ')
            .map((part) => part[0])
            .slice(0, 2)
            .join('')
            .toUpperCase() || 'U'

    const details = [
        { icon: PiUserFocus, label: 'Account type', value: user?.role },
        {
            icon: PiEnvelopeFill,
            label: 'Email',
            value: user?.email,
            normalCase: true,
        },
        {
            icon: PiPhoneFill,
            label: 'Phone',
            value: user?.phone || 'Not provided',
            normalCase: true,
        },
    ]

    return (
        <div
            className={`card overflow-hidden rounded-2xl border border-base-300/70 bg-base-100 shadow-[0_8px_60px_0_rgba(32,168,111,0.11),0_12px_90px_0_rgba(32,168,111,0.08)] ${className}`}
        >
            {/* Subtle Tinted Top Accent Banner */}
            <div className='h-20 w-full bg-linear-to-r from-primary/25 via-primary/10 to-secondary/15' />

            <div className='card-body -mt-12 items-center gap-4 p-6 pt-0 text-center'>
                {/* Overlapping Initials Avatar */}
                <div className='relative'>
                    <span className='flex h-20 w-20 items-center justify-center rounded-full bg-primary font-outfit text-2xl font-bold text-primary-content shadow-md ring-4 ring-base-100'>
                        {initials}
                    </span>
                    <span
                        title={
                            user?.is_active
                                ? 'Active account'
                                : 'Inactive account'
                        }
                        className={`absolute right-1 bottom-1 h-4 w-4 rounded-full ring-2 ring-base-100 ${
                            user?.is_active ? 'bg-success' : 'bg-error'
                        }`}
                    />
                </div>

                <div>
                    <p className='font-outfit text-xl font-bold text-base-content'>
                        {user?.name}
                    </p>
                    <span
                        className={`badge badge-soft mt-2 rounded-full px-3 py-2.5 font-mulish text-xs font-semibold ${
                            user?.is_active ? 'badge-success' : 'badge-error'
                        }`}
                    >
                        {user?.is_active
                            ? 'Active account'
                            : 'Inactive account'}
                    </span>
                </div>

                {/* Details Tiles */}
                <ul className='mt-2 w-full space-y-2.5 border-t border-base-300/70 pt-5 text-left font-mulish text-sm'>
                    {details.map((item) => (
                        <li
                            key={item.label}
                            className='flex items-center gap-3 rounded-xl bg-base-200/70 p-3'
                        >
                            <span className='flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-primary/10 text-primary'>
                                <item.icon size={18} />
                            </span>
                            <div className='min-w-0 flex-1'>
                                <p className='text-[11px] font-semibold uppercase tracking-wider text-base-content/50'>
                                    {item.label}
                                </p>
                                <p
                                    className={`truncate font-semibold text-base-content ${
                                        item.normalCase
                                            ? 'normal-case'
                                            : 'capitalize'
                                    }`}
                                >
                                    {item.value}
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default ProfileSummary
