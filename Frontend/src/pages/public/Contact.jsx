import { useState } from 'react'
import toast from 'react-hot-toast'
import {
    PiClockThin,
    PiEnvelopeThin,
    PiMapPinThin,
    PiPaperPlaneTiltThin,
    PiPhoneThin,
    PiTagThin,
    PiUserThin,
} from 'react-icons/pi'

const channels = [
    {
        icon: PiEnvelopeThin,
        label: 'Email',
        value: 'support@appointease.com',
        hint: 'We reply within one business day.',
    },
    {
        icon: PiPhoneThin,
        label: 'Phone',
        value: '+880 1700-000000',
        hint: 'Saturday to Thursday, working hours.',
    },
    {
        icon: PiMapPinThin,
        label: 'Office',
        value: 'Khulna, Bangladesh',
        hint: 'Visits by appointment only.',
    },
    {
        icon: PiClockThin,
        label: 'Support hours',
        value: '9:00 AM – 8:00 PM',
        hint: 'Closed on Friday.',
    },
]

const Contact = () => {
    const [form, setForm] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    })
    const [errors, setErrors] = useState({})
    const [submitting, setSubmitting] = useState(false)

    const handleChange = (field) => (event) => {
        setForm((prev) => ({ ...prev, [field]: event.target.value }))
        setErrors((prev) => ({ ...prev, [field]: undefined }))
    }

    const validate = () => {
        const next = {}

        if (!form.name.trim()) {
            next.name = 'Your name is required'
        }

        if (!form.email.trim()) {
            next.email = 'Email is required'
        } else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
            next.email = 'Enter a valid email address'
        }

        if (!form.subject.trim()) {
            next.subject = 'Please add a subject'
        }

        if (!form.message.trim()) {
            next.message = 'Please tell us how we can help'
        } else if (form.message.trim().length < 10) {
            next.message = 'Please add a little more detail'
        }

        setErrors(next)
        return Object.keys(next).length === 0
    }

    const handleSubmit = (event) => {
        event.preventDefault()

        if (!validate()) {
            return
        }

        setSubmitting(true)

        setTimeout(() => {
            toast.success('Thanks for reaching out. We will be in touch soon.')
            setForm({ name: '', email: '', subject: '', message: '' })
            setSubmitting(false)
        }, 600)
    }

    return (
        <div className='min-h-screen bg-base-200'>
            {/* Tall Header Section (extra top padding clears the fixed navbar cleanly) */}
            <section className='relative isolate overflow-hidden pt-32 pb-14 sm:pt-36 lg:pt-44 lg:pb-20'>
                <div
                    aria-hidden='true'
                    className='pointer-events-none absolute -top-24 left-1/2 -z-10 h-80 w-160 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl'
                />

                <div className='mx-auto max-w-3xl px-6 text-center lg:px-8'>
                    <span className='badge badge-outline badge-primary font-mulish text-xs font-semibold uppercase tracking-wider shadow-sm'>
                        Contact us
                    </span>
                    <h1 className='mt-4 font-outfit text-4xl font-bold tracking-tight text-base-content sm:text-5xl'>
                        We are here to help
                    </h1>
                    <p className='mx-auto mt-4 max-w-2xl font-mulish text-base leading-7 text-base-content/65'>
                        Questions about booking, your account, or partnering
                        with AppointEase? Send us a message and our team will
                        get back to you.
                    </p>
                </div>
            </section>

            {/* Contact Form + Channels Grid */}
            <section className='mx-auto max-w-7xl px-6 pb-24 lg:px-8'>
                <div className='grid items-start gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]'>
                    {/* Left: Message Form Card */}
                    <div className='card rounded-2xl border border-base-300/70 bg-base-100 shadow-[0_8px_60px_0_rgba(32,168,111,0.11),0_12px_90px_0_rgba(32,168,111,0.11)]'>
                        <div className='card-body gap-6 p-6 sm:p-8 lg:p-10'>
                            <div>
                                <h2 className='font-outfit text-2xl font-bold text-base-content'>
                                    Send us a message
                                </h2>
                                <p className='mt-1.5 font-mulish text-sm text-base-content/60'>
                                    Fill in the form and we will route it to the
                                    right team.
                                </p>
                            </div>

                            <form
                                onSubmit={handleSubmit}
                                className='space-y-4 font-mulish'
                                noValidate
                            >
                                <div className='grid gap-4 sm:grid-cols-2'>
                                    {/* Full Name */}
                                    <div>
                                        <fieldset
                                            className={`fieldset rounded-xl border px-4 pt-0.5 pb-2.5 transition-colors focus-within:border-primary ${
                                                errors.name
                                                    ? 'border-error'
                                                    : 'border-base-content/25'
                                            }`}
                                        >
                                            <legend className='fieldset-legend px-1.5 text-xs font-medium text-base-content/70'>
                                                Full name
                                            </legend>
                                            <div className='flex items-center gap-2.5'>
                                                <PiUserThin
                                                    size={16}
                                                    className='flex-none text-base-content/45'
                                                />
                                                <input
                                                    type='text'
                                                    value={form.name}
                                                    onChange={handleChange(
                                                        'name',
                                                    )}
                                                    placeholder='Your name'
                                                    autoComplete='name'
                                                    className='w-full min-w-0 bg-transparent text-sm text-base-content outline-none placeholder:text-base-content/40'
                                                />
                                            </div>
                                        </fieldset>
                                        {errors.name && (
                                            <p className='mt-1 pl-2 text-xs text-error'>
                                                {errors.name}
                                            </p>
                                        )}
                                    </div>

                                    {/* Email */}
                                    <div>
                                        <fieldset
                                            className={`fieldset rounded-xl border px-4 pt-0.5 pb-2.5 transition-colors focus-within:border-primary ${
                                                errors.email
                                                    ? 'border-error'
                                                    : 'border-base-content/25'
                                            }`}
                                        >
                                            <legend className='fieldset-legend px-1.5 text-xs font-medium text-base-content/70'>
                                                Email address
                                            </legend>
                                            <div className='flex items-center gap-2.5'>
                                                <PiEnvelopeThin
                                                    size={16}
                                                    className='flex-none text-base-content/45'
                                                />
                                                <input
                                                    type='email'
                                                    value={form.email}
                                                    onChange={handleChange(
                                                        'email',
                                                    )}
                                                    placeholder='you@example.com'
                                                    autoComplete='email'
                                                    className='w-full min-w-0 bg-transparent text-sm text-base-content outline-none placeholder:text-base-content/40'
                                                />
                                            </div>
                                        </fieldset>
                                        {errors.email && (
                                            <p className='mt-1 pl-2 text-xs text-error'>
                                                {errors.email}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Subject */}
                                <div>
                                    <fieldset
                                        className={`fieldset rounded-xl border px-4 pt-0.5 pb-2.5 transition-colors focus-within:border-primary ${
                                            errors.subject
                                                ? 'border-error'
                                                : 'border-base-content/25'
                                        }`}
                                    >
                                        <legend className='fieldset-legend px-1.5 text-xs font-medium text-base-content/70'>
                                            Subject
                                        </legend>
                                        <div className='flex items-center gap-2.5'>
                                            <PiTagThin
                                                size={16}
                                                className='flex-none text-base-content/45'
                                            />
                                            <input
                                                type='text'
                                                value={form.subject}
                                                onChange={handleChange(
                                                    'subject',
                                                )}
                                                placeholder='How can we help?'
                                                className='w-full bg-transparent text-sm text-base-content outline-none placeholder:text-base-content/40'
                                            />
                                        </div>
                                    </fieldset>
                                    {errors.subject && (
                                        <p className='mt-1 pl-2 text-xs text-error'>
                                            {errors.subject}
                                        </p>
                                    )}
                                </div>

                                {/* Message */}
                                <div>
                                    <fieldset
                                        className={`fieldset rounded-xl border px-4 pt-0.5 pb-3 transition-colors focus-within:border-primary ${
                                            errors.message
                                                ? 'border-error'
                                                : 'border-base-content/25'
                                        }`}
                                    >
                                        <legend className='fieldset-legend px-1.5 text-xs font-medium text-base-content/70'>
                                            Message
                                        </legend>
                                        <textarea
                                            rows={5}
                                            value={form.message}
                                            onChange={handleChange('message')}
                                            placeholder='Tell us a little about your question...'
                                            className='w-full resize-none bg-transparent text-sm leading-6 text-base-content outline-none placeholder:text-base-content/40'
                                        />
                                    </fieldset>
                                    {errors.message && (
                                        <p className='mt-1 pl-2 text-xs text-error'>
                                            {errors.message}
                                        </p>
                                    )}
                                </div>

                                <div className='pt-2'>
                                    <button
                                        type='submit'
                                        disabled={submitting}
                                        className='btn btn-primary h-12 rounded-xl px-7 font-outfit text-base font-semibold shadow-md shadow-primary/20'
                                    >
                                        {submitting ? (
                                            <span className='loading loading-spinner loading-sm' />
                                        ) : (
                                            <>
                                                <PiPaperPlaneTiltThin
                                                    size={18}
                                                    className='text-sm'
                                                />
                                                Send message
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Right: Support Channel Cards */}
                    <div className='space-y-4'>
                        {channels.map((channel) => (
                            <div
                                key={channel.label}
                                className='card rounded-2xl border border-base-300/70 bg-base-100 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_8px_60px_0_rgba(32,168,111,0.12),0_12px_90px_0_rgba(32,168,111,0.08)]'
                            >
                                <div className='card-body flex-row items-start gap-4 p-5 sm:p-6'>
                                    <span className='flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-primary/10 text-lg text-primary'>
                                        <channel.icon size={22} />
                                    </span>
                                    <div className='min-w-0'>
                                        <p className='font-mulish text-xs font-semibold uppercase tracking-wider text-primary'>
                                            {channel.label}
                                        </p>
                                        <p className='mt-1 font-outfit text-base font-bold text-base-content'>
                                            {channel.value}
                                        </p>
                                        <p className='mt-0.5 font-mulish text-xs text-base-content/60'>
                                            {channel.hint}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Contact
