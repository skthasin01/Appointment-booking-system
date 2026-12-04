import {
    PiCalendarCheckThin,
    PiMagnifyingGlassThin,
    PiStethoscopeThin,
    PiUserCheckThin,
} from 'react-icons/pi'

const steps = [
    {
        icon: PiMagnifyingGlassThin,
        title: 'Find your doctor',
        text: 'Search by specialty, city, or name and compare verified profiles.',
    },
    {
        icon: PiStethoscopeThin,
        title: 'Check doctor profile',
        text: 'Check the doctor’s profile, reviews, and availability before booking an appointment.',
    },
    {
        icon: PiCalendarCheckThin,
        title: 'Schedule appointment',
        text: 'Choose a free date and time slot from the doctor’s schedule.',
    },
    {
        icon: PiUserCheckThin,
        title: 'Confirm appointment',
        text: 'Lock in your appointment and manage everything from one place.',
    },
]

export default function HowItWorksSection() {
    return (
        <section className='bg-base-200 py-10'>
            <div className='mx-auto max-w-7xl px-6 md:py-16 lg:px-8'>
                <div className='mx-auto max-w-2xl text-center'>
                    <p className='font-mulish text-xs font-semibold uppercase tracking-wider text-primary'>
                        How it works
                    </p>
                    <h2 className='mt-3 font-outfit text-3xl md:text-4xl lg:text-5xl font-bold text-base-content'>
                        Three steps to your appointment
                    </h2>
                </div>

                <div className='mt-12 grid grid-cols-1 gap-5 md:grid-cols-4'>
                    {steps.map((step, index) => (
                        <div
                            key={step.title}
                            className='card py-1 border border-base-300 transition-all duration-300 ease-in-out bg-base-200 hover:border-transparent hover:shadow-[0_8px_60px_0_rgba(32,168,111,.11),0_12px_90px_0_rgba(32,168,111,.11)]'
                        >
                            <div className='card-body gap-4 p-5'>
                                <div className='flex items-center justify-between'>
                                    <span className='flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10 text-lg text-primary'>
                                        <step.icon size={28} />
                                    </span>
                                    <span className='font-mulish text-xs font-semibold uppercase tracking-wider text-base-content/40'>
                                        Step {index + 1}
                                    </span>
                                </div>
                                <h3 className='font-outfit text-lg md:text-xl lg:text-[22px] font-medium text-base-content'>
                                    {step.title}
                                </h3>
                                <p className='font-mulish text-sm leading-6 text-base-content/60'>
                                    {step.text}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
