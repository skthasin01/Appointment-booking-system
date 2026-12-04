import { Link } from 'react-router'
import medicalTeam from '../../assets/medical-team.jpg'

export default function FindDoctorsBannerSection() {
    return (
        <section className='bg-base-200 py-10'>
            <div className='mx-auto max-w-7xl px-6 md:py-16 lg:px-8 flex flex-col-reverse md:flex-row items-center'>
                <div className='p-4'>
                    <p className='font-mulish text-xs font-semibold uppercase tracking-wider text-primary'>
                        Find Doctors
                    </p>
                    <h2 className='mt-3 font-outfit text-2xl md:text-3xl lg:text-4xl font-medium text-base-content'>
                        Consult a doctor anytime, anywhere by searching for your
                        desired specialty and city.
                    </h2>
                    <p className='mt-4 font-mulish text-sm text-base-content/70'>
                        Browse through our extensive network of qualified
                        professionals and find the right match for your
                        healthcare needs.
                    </p>
                    <Link
                        to='/doctors'
                        className='btn btn-primary mt-6 mb-8 md:mb-0 font-outfit'
                    >
                        See specialties
                    </Link>
                </div>
                <div>
                    <img
                        src={medicalTeam}
                        alt='Medical Team'
                        className='rounded-xl shadow-lg mb-5 md:mb-0'
                    />
                </div>
            </div>
        </section>
    )
}
