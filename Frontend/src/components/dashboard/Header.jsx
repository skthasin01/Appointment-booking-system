// import { FaBars } from "react-icons/fa";

// import useAuth from "../../hooks/useAuth";

// export default function Header({ onMenuClick }) {
//   const { user, isAdmin } = useAuth();

//   const initials =
//     user?.name
//       ?.replace(/^Dr\.?\s+/i, "")
//       .split(" ")
//       .map((part) => part[0])
//       .slice(0, 2)
//       .join("")
//       .toUpperCase() || "U";

//   return (
//     <header className="sticky top-0 z-30 flex h-20 shrink-0 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 md:px-6">
//       <div className="flex min-w-0 items-center gap-3">
//         <button
//           type="button"
//           aria-label="Open menu"
//           onClick={onMenuClick}
//           className="btn btn-ghost btn-square lg:hidden"
//         >
//           <FaBars />
//         </button>
//         <div className="min-w-0">
//           <h2 className="truncate text-xl font-semibold text-slate-800">
//             {isAdmin ? "Admin Dashboard" : "Doctor Dashboard"}
//           </h2>
//           <p className="hidden truncate text-sm text-slate-500 sm:block">
//             Welcome back! Manage your appointments.
//           </p>
//         </div>
//       </div>

//       <div className="flex items-center gap-3">
//         <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600">
//           {initials}
//         </div>

//         <div className="hidden sm:block">
//           <p className="text-sm font-semibold">{user?.name}</p>
//           <p className="text-xs capitalize text-slate-500">{user?.role}</p>
//         </div>
//       </div>
//     </header>
//   );
// }

import { FaBars } from 'react-icons/fa'
import { Link } from 'react-router'

import { PiMoon, PiSun } from 'react-icons/pi'
import useAuth from '../../hooks/useAuth'
import useTheme from '../../hooks/useTheme'

export default function Header({ onMenuClick }) {
    const { user, isAdmin } = useAuth()
    const { isDark, toggleTheme } = useTheme()

    const initials =
        user?.name
            ?.replace(/^Dr\.?\s+/i, '')
            .split(' ')
            .map((part) => part[0])
            .slice(0, 2)
            .join('')
            .toUpperCase() || 'U'

    const profilePath = isAdmin ? '/admin/profile' : '/doctor/profile'

    return (
        <header className='sticky top-0 z-30 flex h-20 shrink-0 items-center justify-between gap-4 border-b border-base-300/70 bg-base-100/85 px-4 backdrop-blur-md transition-colors md:px-8'>
            <div className='flex min-w-0 items-center gap-3'>
                <button
                    type='button'
                    aria-label='Open menu'
                    onClick={onMenuClick}
                    className='btn btn-ghost btn-square btn-sm text-base-content/75 lg:hidden'
                >
                    <FaBars className='text-lg' />
                </button>

                <div className='min-w-0'>
                    <h2 className='truncate font-outfit text-xl font-bold tracking-tight text-base-content'>
                        {isAdmin ? 'Admin Dashboard' : 'Doctor Dashboard'}
                    </h2>
                    <p className='hidden truncate font-mulish text-xs text-base-content/60 sm:block'>
                        Welcome back, {user?.name?.split(' ')[0] || 'there'}!
                        Manage your clinic operations.
                    </p>
                </div>
            </div>

            <div className='flex items-center gap-2.5'>
                {/* Dark Mode Toggle */}
                <button
                    type='button'
                    onClick={toggleTheme}
                    aria-label='Toggle dark mode'
                    title={
                        isDark ? 'Switch to light mode' : 'Switch to dark mode'
                    }
                    className='btn btn-ghost btn-circle btn-sm text-base-content/70 hover:bg-base-200 hover:text-primary'
                >
                    {isDark ? (
                        <PiSun size={20} className='text-base text-warning' />
                    ) : (
                        <PiMoon size={20} className='text-base' />
                    )}
                </button>

                {/* Profile Pill */}
                <Link
                    to={profilePath}
                    className='flex items-center gap-2.5 rounded-full border border-base-300/80 bg-base-200/70 py-1 pr-3 pl-1 transition-colors hover:border-primary/40 hover:bg-base-200'
                >
                    <div className='flex h-9 w-9 items-center justify-center rounded-full bg-primary font-outfit text-xs font-bold text-primary-content shadow-sm'>
                        {initials}
                    </div>

                    <div className='hidden text-left leading-tight sm:block'>
                        <p className='max-w-36 truncate font-outfit text-sm font-semibold text-base-content'>
                            {user?.name}
                        </p>
                        <p className='font-mulish text-[11px] font-medium capitalize text-primary'>
                            {user?.role}
                        </p>
                    </div>
                </Link>
            </div>
        </header>
    )
}
