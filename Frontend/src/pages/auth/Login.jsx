import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useLocation, useNavigate } from 'react-router'

import {
    PiEnvelopeThin,
    PiEyeSlashThin,
    PiEyeThin,
    PiLockThin,
} from 'react-icons/pi'
import AuthShell from '../../components/common/AuthShell'
import useAuth from '../../hooks/useAuth'
import { getErrorToast } from '../../utils/getErrorMessage'

const Login = () => {
    const { login } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()

    const [form, setForm] = useState({ email: '', password: '' })
    const [errors, setErrors] = useState({})
    const [showPassword, setShowPassword] = useState(false)
    const [submitting, setSubmitting] = useState(false)

    const handleChange = (field) => (event) => {
        setForm((prev) => ({ ...prev, [field]: event.target.value }))
        setErrors((prev) => ({ ...prev, [field]: undefined }))
    }

    const validate = () => {
        const next = {}

        if (!form.email.trim()) {
            next.email = 'Email is required'
        } else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
            next.email = 'Enter a valid email address'
        }

        if (!form.password) {
            next.password = 'Password is required'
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
            const user = await login(form.email.trim(), form.password)
            toast.success(`Welcome back, ${user.name.split(' ')[0]}`)

            const home =
                user.role === 'admin'
                    ? '/admin'
                    : user.role === 'doctor'
                      ? '/doctor'
                      : user.role === 'receptionist'
                        ? '/my-appointments'
                        : '/'

            navigate(location.state?.from || home, {
                replace: true,
                state: location.state?.fromState ?? undefined,
            })
        } catch (error) {
            toast.error(
                getErrorToast(
                    error,
                    'sign in',
                    'Unable to sign in. Please try again.',
                ),
            )
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <AuthShell
            title='Welcome Back!'
            subtitle='Sign in to manage your appointments and book new ones.'
            footer={
                <>
                    Don&apos;t have an account?{' '}
                    <Link
                        to='/register'
                        state={location.state}
                        className='font-semibold text-primary hover:underline'
                    >
                        Sign up
                    </Link>
                </>
            }
        >
            <form
                onSubmit={handleSubmit}
                className='space-y-4 font-mulish'
                noValidate
            >
                {/* Email Fieldset (Notched Pill Border) */}
                <div>
                    <fieldset
                        className={`fieldset rounded-xl border px-4 pt-0.5 pb-2.5 transition-colors focus-within:border-primary ${
                            errors.email
                                ? 'border-error'
                                : 'border-base-content/25'
                        }`}
                    >
                        <legend className='fieldset-legend px-1.5 text-xs font-medium text-base-content/70'>
                            Email
                        </legend>
                        <div className='flex items-center gap-3'>
                            <PiEnvelopeThin
                                size={16}
                                className='flex-none text-base-content/45'
                            />
                            <input
                                type='email'
                                value={form.email}
                                onChange={handleChange('email')}
                                placeholder='you@example.com'
                                autoComplete='email'
                                className='w-full bg-transparent text-sm text-base-content outline-none placeholder:text-base-content/40'
                            />
                        </div>
                    </fieldset>
                    {errors.email && (
                        <p className='mt-1.5 pl-4 text-xs text-error'>
                            {errors.email}
                        </p>
                    )}
                </div>

                {/* Password Fieldset (Notched Pill Border) */}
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
                        <div className='flex items-center gap-3'>
                            <PiLockThin
                                size={16}
                                className='flex-none text-sm text-base-content/45'
                            />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={form.password}
                                onChange={handleChange('password')}
                                placeholder='Enter your password'
                                autoComplete='current-password'
                                className='w-full bg-transparent text-sm text-base-content outline-none placeholder:text-base-content/40'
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
                        <p className='mt-1.5 pl-4 text-xs text-error'>
                            {errors.password}
                        </p>
                    )}
                </div>

                {/* Submit Pill Button */}
                <div className='pt-3'>
                    <button
                        type='submit'
                        disabled={submitting}
                        className='btn btn-primary h-12 w-full rounded-xl font-outfit text-base font-semibold shadow-md shadow-primary/20'
                    >
                        {submitting ? (
                            <span className='loading loading-spinner loading-sm' />
                        ) : (
                            'Sign In'
                        )}
                    </button>
                </div>
            </form>
        </AuthShell>
    )
}

export default Login
