import { Link } from 'react-router'

export default function CtaSection({ isAuthenticated }) {
    return (
        <section className='bg-base-200 py-10'>
            <div className='mx-auto max-w-7xl px-6 md:py-20 lg:px-8'>
                <div className='card bg-base-200 shadow-[0_8px_60px_0_rgba(32,168,111,0.11),rgba(32,168,111,0.11)_0px_12px_90px_0px] transition-all duration-300 ease-in-out hover:shadow-[rgba(32, 168, 111, 0.11)_0px_8px_60px_0px, rgba(32, 168, 111, 0.11)_0px_12px_90px_0px]'>
                    <div className='card-body items-center gap-4 p-10 text-center'>
                        <h2 className='font-outfit text-3xl md:text-4xl lg:text-5xl font-bold text-base-content'>
                            Ready to see a doctor?
                        </h2>
                        <p className='max-w-xl font-mulish text-base text-base-content/60'>
                            {isAuthenticated
                                ? 'You are logged in. Browse doctors and book your next appointment.'
                                : 'Create a free account and book your first appointment in under a minute.'}
                        </p>
                        <div className='mt-2 flex flex-col gap-3 sm:flex-row'>
                            {isAuthenticated ? (
                                <span className='border border-primary text-primary bg-primary/10 rounded-xl px-4 py-2 font-outfit text-sm font-semibold'>
                                    Logged in
                                </span>
                            ) : (
                                <Link
                                    to='/register'
                                    className='btn btn-primary font-outfit'
                                >
                                    Create free account
                                </Link>
                            )}
                            <Link
                                to='/doctors'
                                className='btn btn-outline font-outfit rounded-xl'
                            >
                                Browse doctors
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
