import { Link } from 'react-router'

import {
    PiArrowRightDuotone,
    PiFirstAidKitFill,
    PiMapPinFill,
    PiStarFill,
} from 'react-icons/pi'
import DoctorAvatar from './DoctorAvatar'

const DoctorCard = ({ doctor }) => {
    const {
        id,
        name,
        specialty,
        location,
        rating,
        reviews_count: reviewsCount,
        consultation_fee: fee,
        experience_years: experience,
        image_url: imageUrl,
        is_available: isAvailable,
    } = doctor

    return (
        <article className='group card rounded-2xl bg-base-100 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_8px_60px_0_rgba(32,168,111,0.14),0_12px_90px_0_rgba(32,168,111,0.1)]'>
            <div className='card-body flex flex-col gap-5 p-6'>
                {/* Header: Avatar + Name + Badges */}
                <div className='flex items-start gap-4'>
                    <div className='relative flex-none'>
                        <DoctorAvatar name={name} imageUrl={imageUrl} />
                        <span
                            title={
                                isAvailable === false
                                    ? 'Unavailable'
                                    : 'Available'
                            }
                            className={`absolute -right-0.5 -bottom-0.5 h-3.5 w-3.5 rounded-full ring-2 ring-base-100 ${
                                isAvailable === false
                                    ? 'bg-error'
                                    : 'bg-success'
                            }`}
                        />
                    </div>

                    <div className='min-w-0 flex-1'>
                        <h3 className='truncate font-outfit text-lg font-bold text-base-content transition-colors group-hover:text-primary'>
                            {name}
                        </h3>

                        <div className='mt-1.5 flex flex-wrap items-center gap-1.5'>
                            {specialty && (
                                <span className='badge badge-soft badge-primary rounded-full font-mulish text-xs font-semibold'>
                                    {specialty}
                                </span>
                            )}
                            {isAvailable === false && (
                                <span className='badge badge-soft badge-error rounded-full font-mulish text-xs font-semibold'>
                                    Unavailable
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                {/* Details Strip */}
                <div className='space-y-2.5 rounded-xl bg-base-200/70 p-3.5 font-mulish text-sm text-base-content/70'>
                    {location && (
                        <div className='flex items-center gap-2'>
                            <PiMapPinFill
                                size={14}
                                className='flex-none text-primary/70'
                            />
                            <span className='truncate'>{location}</span>
                        </div>
                    )}

                    <div className='flex flex-wrap items-center justify-between gap-2 pt-0.5'>
                        <span className='inline-flex items-center gap-1.5'>
                            <PiStarFill size={14} className='text-warning' />
                            <span className='font-semibold text-base-content'>
                                {Number(rating ?? 0).toFixed(1)}
                            </span>
                            <span className='text-xs text-base-content/50'>
                                ({reviewsCount ?? 0} reviews)
                            </span>
                        </span>

                        {experience > 0 && (
                            <span className='inline-flex items-center gap-1.5 text-xs font-medium text-base-content/70'>
                                <PiFirstAidKitFill
                                    size={14}
                                    className='text-primary/70'
                                />
                                {experience} yrs exp
                            </span>
                        )}
                    </div>
                </div>

                {/* Footer: Fee + Action */}
                <div className='mt-auto flex items-center justify-between border-t border-base-300/70 pt-4'>
                    <div>
                        <p className='font-mulish text-xs text-base-content/50'>
                            Consultation fee
                        </p>
                        <p className='font-outfit text-lg font-bold text-base-content'>
                            ৳{fee ?? 0}
                        </p>
                    </div>

                    <Link
                        to={`/doctors/${id}`}
                        className='btn btn-primary btn-soft btn-sm rounded-xl font-outfit transition-all group-hover:btn-primary'
                    >
                        View profile
                        <PiArrowRightDuotone
                            size={14}
                            className='transition-transform group-hover:translate-x-0.5'
                        />
                    </Link>
                </div>
            </div>
        </article>
    )
}

export default DoctorCard
