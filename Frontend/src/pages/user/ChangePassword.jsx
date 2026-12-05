// import { useState } from 'react';
// import { Link } from 'react-router';
// import { FaLock } from 'react-icons/fa';
// import toast from 'react-hot-toast';

// import { changePassword } from '../../api/auth';
// import ProfileSummary from '../../components/user/ProfileSummary';
// import PasswordInput from '../../components/form/PasswordInput';
// import SubmitButton from '../../components/form/SubmitButton';
// import useAuth from '../../hooks/useAuth';
// import { getErrorToast } from '../../utils/getErrorMessage';
// import { getProfilePath } from '../../utils/profileRoutes';

// const emptyForm = { current: '', next: '', confirm: '' };

// const ChangePassword = () => {
//   const { user, role } = useAuth();
//   const [form, setForm] = useState(emptyForm);
//   const [errors, setErrors] = useState({});
//   const [submitting, setSubmitting] = useState(false);

//   const profilePath = getProfilePath(role);

//   const handleChange = (field) => (event) => {
//     setForm((prev) => ({ ...prev, [field]: event.target.value }));
//     setErrors((prev) => ({ ...prev, [field]: undefined }));
//   };

//   const validate = () => {
//     const next = {};
//     if (!form.current) next.current = 'Current password is required';
//     if (form.next.length < 6) next.next = 'Use at least 6 characters';
//     else if (form.next.length > 72) next.next = 'Use at most 72 characters';
//     else if (form.next === form.current) next.next = 'New password must be different';
//     if (form.confirm !== form.next) next.confirm = 'Passwords do not match';
//     setErrors(next);
//     return Object.keys(next).length === 0;
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     if (!validate()) return;

//     setSubmitting(true);
//     try {
//       await changePassword(form.current, form.next);
//       toast.success('Password updated');
//       setForm(emptyForm);
//     } catch (err) {
//       toast.error(getErrorToast(err, 'your password', 'Could not update your password.'));
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <section className="mx-auto max-w-5xl px-4 py-8 lg:px-6">
//       <div className="grid gap-5 lg:grid-cols-5">
//         <ProfileSummary user={user} className="lg:col-span-2" />

//         <div className="card border border-base-300 bg-base-100 shadow-sm lg:col-span-3">
//           <div className="card-body gap-5 p-6">
//             <div>
//               <p className="text-xs font-semibold uppercase tracking-wider text-primary">
//                 Account security
//               </p>
//               <h1 className="mt-2 text-xl font-bold text-base-content">
//                 Change password
//               </h1>
//               <p className="mt-1 text-sm text-base-content/60">
//                 Choose a strong password you don&apos;t use anywhere else.
//               </p>
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-4" noValidate>
//               <PasswordInput
//                 label="Current password"
//                 icon={FaLock}
//                 value={form.current}
//                 onChange={handleChange('current')}
//                 autoComplete="current-password"
//                 error={errors.current}
//               />
//               <PasswordInput
//                 label="New password"
//                 icon={FaLock}
//                 value={form.next}
//                 onChange={handleChange('next')}
//                 autoComplete="new-password"
//                 hint="6–72 characters"
//                 error={errors.next}
//               />
//               <PasswordInput
//                 label="Confirm new password"
//                 icon={FaLock}
//                 value={form.confirm}
//                 onChange={handleChange('confirm')}
//                 autoComplete="new-password"
//                 error={errors.confirm}
//               />
//               <div className="flex flex-wrap items-center gap-3">
//                 <SubmitButton loading={submitting}>Update password</SubmitButton>
//                 <Link to={profilePath} className="btn btn-ghost">
//                   Back to profile
//                 </Link>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ChangePassword;

import { useState } from 'react'
import toast from 'react-hot-toast'
import { FaArrowLeft } from 'react-icons/fa'
import { Link, useLocation } from 'react-router'

import {
    PiEye,
    PiEyeSlash,
    PiLockKeyFill,
    PiShieldCheckeredDuotone,
} from 'react-icons/pi'
import { changePassword } from '../../api/auth'
import ProfileSummary from '../../components/user/ProfileSummary'
import useAuth from '../../hooks/useAuth'
import { getErrorToast } from '../../utils/getErrorMessage'
import { getProfilePath } from '../../utils/profileRoutes'

const emptyForm = { current: '', next: '', confirm: '' }

const ChangePassword = () => {
    const { user, role } = useAuth()
    const { pathname } = useLocation()

    const [form, setForm] = useState(emptyForm)
    const [show, setShow] = useState({
        current: false,
        next: false,
        confirm: false,
    })
    const [errors, setErrors] = useState({})
    const [submitting, setSubmitting] = useState(false)

    const profilePath = getProfilePath(role)
    const isDashboard =
        pathname.startsWith('/admin') || pathname.startsWith('/doctor')

    const handleChange = (field) => (event) => {
        setForm((prev) => ({ ...prev, [field]: event.target.value }))
        setErrors((prev) => ({ ...prev, [field]: undefined }))
    }

    const toggleShow = (field) => {
        setShow((prev) => ({ ...prev, [field]: !prev[field] }))
    }

    const validate = () => {
        const next = {}
        if (!form.current) next.current = 'Current password is required'
        if (form.next.length < 6) next.next = 'Use at least 6 characters'
        else if (form.next.length > 72) next.next = 'Use at most 72 characters'
        else if (form.next === form.current)
            next.next = 'New password must be different'
        if (form.confirm !== form.next) next.confirm = 'Passwords do not match'
        setErrors(next)
        return Object.keys(next).length === 0
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        if (!validate()) return

        setSubmitting(true)
        try {
            await changePassword(form.current, form.next)
            toast.success('Password updated')
            setForm(emptyForm)
        } catch (err) {
            toast.error(
                getErrorToast(
                    err,
                    'your password',
                    'Could not update your password.',
                ),
            )
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <div
            className={
                isDashboard
                    ? 'py-4'
                    : 'min-h-screen bg-base-200 pt-28 pb-20 sm:pt-32'
            }
        >
            <section className='mx-auto max-w-5xl px-4 lg:px-6'>
                <div className='grid items-start gap-6 lg:grid-cols-5'>
                    <ProfileSummary user={user} className='lg:col-span-2' />

                    <div className='card rounded-2xl border border-base-300/70 bg-base-100 shadow-[0_8px_60px_0_rgba(32,168,111,0.11),0_12px_90px_0_rgba(32,168,111,0.08)] lg:col-span-3'>
                        <div className='card-body gap-6 p-6 sm:p-8'>
                            <div className='flex items-start gap-4'>
                                <span className='flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-primary/10 text-lg text-primary'>
                                    <PiShieldCheckeredDuotone size={24} />
                                </span>
                                <div>
                                    <p className='font-mulish text-xs font-semibold uppercase tracking-wider text-primary'>
                                        Account security
                                    </p>
                                    <h1 className='mt-1 font-outfit text-2xl font-bold text-base-content'>
                                        Change password
                                    </h1>
                                    <p className='mt-1 font-mulish text-sm text-base-content/60'>
                                        Choose a strong password you don&apos;t
                                        use anywhere else.
                                    </p>
                                </div>
                            </div>

                            <form
                                onSubmit={handleSubmit}
                                className='space-y-4 font-mulish'
                                noValidate
                            >
                                {/* Current Password */}
                                <div>
                                    <fieldset
                                        className={`fieldset rounded-xl border px-4 pt-0.5 pb-2.5 transition-colors focus-within:border-primary ${
                                            errors.current
                                                ? 'border-error'
                                                : 'border-base-content/25'
                                        }`}
                                    >
                                        <legend className='fieldset-legend px-1.5 text-xs font-medium text-base-content/70'>
                                            Current password
                                        </legend>
                                        <div className='flex items-center gap-2.5'>
                                            <PiLockKeyFill
                                                size={16}
                                                className='flex-none text-base-content/45'
                                            />
                                            <input
                                                type={
                                                    show.current
                                                        ? 'text'
                                                        : 'password'
                                                }
                                                value={form.current}
                                                onChange={handleChange(
                                                    'current',
                                                )}
                                                placeholder='Enter current password'
                                                autoComplete='current-password'
                                                className='w-full min-w-0 bg-transparent text-sm text-base-content outline-none placeholder:text-base-content/40'
                                            />
                                            <button
                                                type='button'
                                                onClick={() =>
                                                    toggleShow('current')
                                                }
                                                aria-label='Toggle current password visibility'
                                                className='flex-none text-base-content/45 transition-colors hover:text-primary cursor-pointer'
                                            >
                                                {show.current ? (
                                                    <PiEyeSlash size={16} />
                                                ) : (
                                                    <PiEye size={16} />
                                                )}
                                            </button>
                                        </div>
                                    </fieldset>
                                    {errors.current && (
                                        <p className='mt-1 pl-2 text-xs text-error'>
                                            {errors.current}
                                        </p>
                                    )}
                                </div>

                                {/* New Password */}
                                <div>
                                    <fieldset
                                        className={`fieldset rounded-xl border px-4 pt-0.5 pb-2.5 transition-colors focus-within:border-primary ${
                                            errors.next
                                                ? 'border-error'
                                                : 'border-base-content/25'
                                        }`}
                                    >
                                        <legend className='fieldset-legend px-1.5 text-xs font-medium text-base-content/70'>
                                            New password
                                        </legend>
                                        <div className='flex items-center gap-2.5'>
                                            <PiLockKeyFill
                                                size={16}
                                                className='flex-none text-base-content/45'
                                            />
                                            <input
                                                type={
                                                    show.next
                                                        ? 'text'
                                                        : 'password'
                                                }
                                                value={form.next}
                                                onChange={handleChange('next')}
                                                placeholder='6–72 characters'
                                                autoComplete='new-password'
                                                className='w-full min-w-0 bg-transparent text-sm text-base-content outline-none placeholder:text-base-content/40'
                                            />
                                            <button
                                                type='button'
                                                onClick={() =>
                                                    toggleShow('next')
                                                }
                                                aria-label='Toggle new password visibility'
                                                className='flex-none text-base-content/45 transition-colors hover:text-primary cursor-pointer'
                                            >
                                                {show.next ? (
                                                    <PiEyeSlash size={16} />
                                                ) : (
                                                    <PiEye size={16} />
                                                )}
                                            </button>
                                        </div>
                                    </fieldset>
                                    {errors.next ? (
                                        <p className='mt-1 pl-2 text-xs text-error'>
                                            {errors.next}
                                        </p>
                                    ) : (
                                        <p className='mt-1 pl-2 text-xs text-base-content/50'>
                                            Use 6–72 characters.
                                        </p>
                                    )}
                                </div>

                                {/* Confirm New Password */}
                                <div>
                                    <fieldset
                                        className={`fieldset rounded-xl border px-4 pt-0.5 pb-2.5 transition-colors focus-within:border-primary ${
                                            errors.confirm
                                                ? 'border-error'
                                                : 'border-base-content/25'
                                        }`}
                                    >
                                        <legend className='fieldset-legend px-1.5 text-xs font-medium text-base-content/70'>
                                            Confirm new password
                                        </legend>
                                        <div className='flex items-center gap-2.5'>
                                            <PiLockKeyFill
                                                size={16}
                                                className='flex-none text-base-content/45'
                                            />
                                            <input
                                                type={
                                                    show.confirm
                                                        ? 'text'
                                                        : 'password'
                                                }
                                                value={form.confirm}
                                                onChange={handleChange(
                                                    'confirm',
                                                )}
                                                placeholder='Repeat new password'
                                                autoComplete='new-password'
                                                className='w-full min-w-0 bg-transparent text-sm text-base-content outline-none placeholder:text-base-content/40'
                                            />
                                            <button
                                                type='button'
                                                onClick={() =>
                                                    toggleShow('confirm')
                                                }
                                                aria-label='Toggle confirm password visibility'
                                                className='flex-none text-base-content/45 transition-colors hover:text-primary cursor-pointer'
                                            >
                                                {show.confirm ? (
                                                    <PiEyeSlash size={16} />
                                                ) : (
                                                    <PiEye size={16} />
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

                                {/* Actions */}
                                <div className='flex flex-wrap items-center gap-3 border-t border-base-300/70 pt-5'>
                                    <button
                                        type='submit'
                                        disabled={submitting}
                                        className='btn btn-primary h-11 rounded-xl px-6 font-outfit text-sm font-semibold shadow-md shadow-primary/20'
                                    >
                                        {submitting ? (
                                            <span className='loading loading-spinner loading-sm' />
                                        ) : (
                                            'Update password'
                                        )}
                                    </button>
                                    <Link
                                        to={profilePath}
                                        className='btn btn-ghost h-11 rounded-xl font-outfit text-sm text-base-content/70 hover:bg-base-200'
                                    >
                                        <FaArrowLeft className='text-xs' />
                                        Back to profile
                                    </Link>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default ChangePassword
