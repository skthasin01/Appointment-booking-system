import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useLocation, useNavigate } from 'react-router'

import {
    PiEnvelopeThin,
    PiEyeSlashThin,
    PiEyeThin,
    PiLockThin,
    PiPhoneThin,
    PiUserThin,
} from 'react-icons/pi'
import AuthShell from '../../components/common/AuthShell'
import CheckboxField from '../../components/form/CheckboxField'
import useAuth from '../../hooks/useAuth'
import { getErrorToast } from '../../utils/getErrorMessage'

const Register = () => {
    const { register } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()

    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirm: '',
    })
    const [terms, setTerms] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirm, setShowConfirm] = useState(false)
    const [errors, setErrors] = useState({})
    const [submitting, setSubmitting] = useState(false)

    const handleChange = (field) => (event) => {
        setForm((prev) => ({ ...prev, [field]: event.target.value }))
        setErrors((prev) => ({ ...prev, [field]: undefined }))
    }

    const validate = () => {
        const next = {}

        if (!form.name.trim()) {
            next.name = 'Full name is required'
        }

        if (!form.email.trim()) {
            next.email = 'Email is required'
        } else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
            next.email = 'Enter a valid email address'
        }

        if (
            form.phone.trim() &&
            !/^[+\d][\d\s-]{6,}$/.test(form.phone.trim())
        ) {
            next.phone = 'Enter a valid phone number'
        }

        if (!form.password) {
            next.password = 'Password is required'
        } else if (form.password.length < 8) {
            next.password = 'Use at least 8 characters'
        } else if (form.password.length > 72) {
            next.password = 'Use at most 72 characters'
        }

        if (form.confirm !== form.password) {
            next.confirm = 'Passwords do not match'
        }

        if (!terms) {
            next.terms = 'Please accept the terms to continue'
        }

        setErrors(next)
        return Object.keys(next).length === 0
    }

    const handleSubmit = async (event) => {
        event.preventDefault()

        if (!validate()) {
            return
        }

        setSubmitting(true)

        try {
            // Public sign-up always creates a patient account (backend rule)
            await register({
                name: form.name.trim(),
                email: form.email.trim(),
                password: form.password,
                phone: form.phone.trim() || undefined,
            })

            toast.success('Account created successfully')

            // navigate('/doctors', { replace: true })
            const rawFrom = location.state?.from
            const fromPath =
                typeof rawFrom === 'string' ? rawFrom : rawFrom?.pathname
            navigate(fromPath || '/my-appointments', {
                replace: true,
                state: location.state?.fromState ?? undefined,
            })
        } catch (error) {
            toast.error(
                getErrorToast(
                    error,
                    'account creation',
                    'Unable to create your account.',
                ),
            )
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <AuthShell
            title='Create your account'
            subtitle='Book appointments with verified doctors in a few taps.'
            footer={
                <>
                    Already have an account?{' '}
                    <Link
                        to='/login'
                        state={location.state}
                        className='font-semibold text-primary hover:underline'
                    >
                        Sign in
                    </Link>
                </>
            }
        >
            <form
                onSubmit={handleSubmit}
                className='space-y-3.5 font-mulish'
                noValidate
            >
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
                                onChange={handleChange('name')}
                                placeholder='Your full name'
                                autoComplete='name'
                                className='w-full bg-transparent text-sm text-base-content outline-none placeholder:text-base-content/40'
                            />
                        </div>
                    </fieldset>
                    {errors.name && (
                        <p className='mt-1 pl-2 text-xs text-error'>
                            {errors.name}
                        </p>
                    )}
                </div>

                {/* Email & Phone */}
                <div className='grid gap-3.5 sm:grid-cols-2'>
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
                                    className='flex-none text-sm text-base-content/45'
                                />
                                <input
                                    type='email'
                                    value={form.email}
                                    onChange={handleChange('email')}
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

                    <div>
                        <fieldset
                            className={`fieldset rounded-xl border px-4 pt-0.5 pb-2.5 transition-colors focus-within:border-primary ${
                                errors.phone
                                    ? 'border-error'
                                    : 'border-base-content/25'
                            }`}
                        >
                            <legend className='fieldset-legend px-1.5 text-xs font-medium text-base-content/70'>
                                Phone{' '}
                                <span className='font-normal text-base-content/45'>
                                    (optional)
                                </span>
                            </legend>
                            <div className='flex items-center gap-2.5'>
                                <PiPhoneThin
                                    size={16}
                                    className='flex-none text-base-content/45'
                                />
                                <input
                                    type='tel'
                                    value={form.phone}
                                    onChange={handleChange('phone')}
                                    placeholder='+880 1700-000000'
                                    autoComplete='tel'
                                    className='w-full min-w-0 bg-transparent text-sm text-base-content outline-none placeholder:text-base-content/40'
                                />
                            </div>
                        </fieldset>
                        {errors.phone && (
                            <p className='mt-1 pl-2 text-xs text-error'>
                                {errors.phone}
                            </p>
                        )}
                    </div>
                </div>

                {/* Password & Confirm Password */}
                <div className='grid gap-3.5 sm:grid-cols-2'>
                    <div>
                        <fieldset
                            className={`fieldset rounded-xl border px-4 pt-0.5 pb-2.5 transition-colors focus-within:border-primary ${
                                errors.password
                                    ? 'border-error'
                                    : 'border-base-content/25'
                            }`}
                        >
                            <legend className='fieldset-legend px-1.5 text-xs font-medium text-base-content/70'>
                                Password
                            </legend>
                            <div className='flex items-center gap-2.5'>
                                <PiLockThin
                                    size={16}
                                    className='flex-none text-base-content/45'
                                />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={form.password}
                                    onChange={handleChange('password')}
                                    placeholder='Min 8 characters'
                                    autoComplete='new-password'
                                    className='w-full min-w-0 bg-transparent text-sm text-base-content outline-none placeholder:text-base-content/40'
                                />
                                <button
                                    type='button'
                                    onClick={() => setShowPassword((v) => !v)}
                                    aria-label={
                                        showPassword
                                            ? 'Hide password'
                                            : 'Show password'
                                    }
                                    className='flex-none text-base-content/45 transition-colors hover:text-primary cursor-pointer'
                                >
                                    {showPassword ? (
                                        <PiEyeSlashThin size={15} />
                                    ) : (
                                        <PiEyeThin size={15} />
                                    )}
                                </button>
                            </div>
                        </fieldset>
                        {errors.password && (
                            <p className='mt-1 pl-2 text-xs text-error'>
                                {errors.password}
                            </p>
                        )}
                    </div>

                    <div>
                        <fieldset
                            className={`fieldset rounded-xl border px-4 pt-0.5 pb-2.5 transition-colors focus-within:border-primary ${
                                errors.confirm
                                    ? 'border-error'
                                    : 'border-base-content/25'
                            }`}
                        >
                            <legend className='fieldset-legend px-1.5 text-xs font-medium text-base-content/70'>
                                Confirm password
                            </legend>
                            <div className='flex items-center gap-2.5'>
                                <PiLockThin
                                    size={16}
                                    className='flex-none text-base-content/45'
                                />
                                <input
                                    type={showConfirm ? 'text' : 'password'}
                                    value={form.confirm}
                                    onChange={handleChange('confirm')}
                                    placeholder='Repeat password'
                                    autoComplete='new-password'
                                    className='w-full min-w-0 bg-transparent text-sm text-base-content outline-none placeholder:text-base-content/40'
                                />
                                <button
                                    type='button'
                                    onClick={() => setShowConfirm((v) => !v)}
                                    aria-label={
                                        showConfirm
                                            ? 'Hide confirm password'
                                            : 'Show confirm password'
                                    }
                                    className='flex-none text-base-content/45 transition-colors hover:text-primary cursor-pointer'
                                >
                                    {showConfirm ? (
                                        <PiEyeSlashThin size={15} />
                                    ) : (
                                        <PiEyeThin size={15} />
                                    )}
                                </button>
                            </div>
                        </fieldset>
                        {errors.confirm && (
                            <p className='mt-1 pl-2 text-xs text-error'>
                                {errors.confirm}
                            </p>
                        )}
                    </div>
                </div>

                {/* Terms Checkbox */}
                <div className='pt-1'>
                    <CheckboxField
                        label='I agree to the Terms of Service and Privacy Policy.'
                        checked={terms}
                        onChange={(event) => {
                            setTerms(event.target.checked)
                            setErrors((prev) => ({ ...prev, terms: undefined }))
                        }}
                        error={errors.terms}
                    />
                </div>

                {/* Submit Button */}
                <div className='pt-2'>
                    <button
                        type='submit'
                        disabled={submitting}
                        className='btn btn-primary h-12 w-full rounded-xl font-outfit text-base font-semibold shadow-md shadow-primary/20'
                    >
                        {submitting ? (
                            <span className='loading loading-spinner loading-sm' />
                        ) : (
                            'Create Account'
                        )}
                    </button>
                </div>
            </form>
        </AuthShell>
    )
}

export default Register
