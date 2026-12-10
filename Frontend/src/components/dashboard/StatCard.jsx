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
