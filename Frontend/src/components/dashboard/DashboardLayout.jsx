// import { useState } from 'react';
// import { Outlet } from 'react-router';

// import Header from './Header';
// import Sidebar from './Sidebar';

// export default function DashboardLayout() {
//   // Mobile slide-over sidebar (always visible on large screens)
//   const [menuOpen, setMenuOpen] = useState(false);

//   return (
//     <div className="flex min-h-screen bg-slate-50">
//       <div className="hidden lg:sticky lg:top-0 lg:block lg:h-screen lg:w-64 lg:flex-none">
//         <Sidebar />
//       </div>

//       {menuOpen && (
//         <div className="fixed inset-0 z-40 flex lg:hidden">
//           <Sidebar onNavigate={() => setMenuOpen(false)} />
//           <button
//             type="button"
//             aria-label="Close menu"
//             onClick={() => setMenuOpen(false)}
//             className="flex-1 bg-black/40"
//           />
//         </div>
//       )}

//       <main className="min-w-0 flex-1">
//         <Header onMenuClick={() => setMenuOpen(true)} />

//         <div className="p-5 md:p-8">
//           <Outlet />
//         </div>
//       </main>
//     </div>
//   );
// }

import { useState } from 'react'
import { Outlet } from 'react-router'

import Header from './Header'
import Sidebar from './Sidebar'

export default function DashboardLayout() {
    // Mobile slide-over sidebar (always visible on large screens)
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <div className='flex min-h-screen bg-base-200 font-mulish text-base-content transition-colors'>
            {/* Desktop Sidebar Rail */}
            <aside className='hidden lg:sticky lg:top-0 lg:block lg:h-screen lg:w-64 lg:flex-none lg:border-r lg:border-base-300/70 lg:bg-base-100'>
                <Sidebar />
            </aside>

            {/* Mobile Slide-Over Drawer */}
            {menuOpen && (
                <div className='fixed inset-0 z-50 flex lg:hidden'>
                    <div className='h-full w-72 max-w-[80vw] flex-none border-r border-base-300/70 bg-base-100 shadow-2xl'>
                        <Sidebar onNavigate={() => setMenuOpen(false)} />
                    </div>
                    <button
                        type='button'
                        aria-label='Close menu'
                        onClick={() => setMenuOpen(false)}
                        className='flex-1 bg-black/50 backdrop-blur-xs transition-opacity'
                    />
                </div>
            )}

            {/* Main Dashboard Content Area */}
            <div className='flex min-w-0 flex-1 flex-col'>
                <Header onMenuClick={() => setMenuOpen(true)} />

                <main className='flex-1'>
                    <div className='mx-auto max-w-7xl p-5 md:p-8'>
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    )
}
