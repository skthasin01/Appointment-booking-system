// export default function StatCard({
//   title,
//   value,
//   description,
//   icon: Icon,
//   color
// }) {
//   return (
//     <div className="bg-white p-5 rounded-xl border border-slate-200
//       shadow-sm">

//       <div className="flex justify-between items-center">

//         <div>
//           <p className="text-sm text-slate-500">{title}</p>

//           <h2 className="text-3xl font-bold text-slate-800 mt-2">
//             {value}
//           </h2>

//           <p className="text-xs text-slate-400 mt-2">
//             {description}
//           </p>
//         </div>

//         <div className={`w-12 h-12 rounded-xl flex items-center
//           justify-center ${color}`}>
//           {Icon && <Icon size={22} />}
//         </div>

//       </div>

//     </div>
//   );
// }

export default function StatCard({
    title,
    value,
    description,
    icon: Icon,
    color = 'bg-primary/10 text-primary',
}) {
    return (
        <div className='card rounded-2xl border border-base-300/70 bg-base-100 p-5 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_8px_60px_0_rgba(32,168,111,0.12),0_12px_90px_0_rgba(32,168,111,0.08)] sm:p-6'>
            <div className='flex items-start justify-between gap-4'>
                <div className='min-w-0'>
                    <p className='font-mulish text-xs font-semibold uppercase tracking-wider text-base-content/55'>
                        {title}
                    </p>

                    <h2 className='mt-2 font-outfit text-3xl font-bold tracking-tight text-base-content'>
                        {value}
                    </h2>

                    {description && (
                        <p className='mt-1.5 font-mulish text-xs text-base-content/55'>
                            {description}
                        </p>
                    )}
                </div>

                <div
                    className={`flex h-12 w-12 flex-none items-center justify-center rounded-xl ${color}`}
                >
                    {Icon && <Icon size={22} />}
                </div>
            </div>
        </div>
    )
}
