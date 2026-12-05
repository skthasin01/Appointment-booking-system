// import { useState } from 'react';
// import { Link } from 'react-router';
// import { FaLock, FaPhoneAlt, FaUser } from 'react-icons/fa';
// import toast from 'react-hot-toast';

// import ProfileSummary from '../../components/user/ProfileSummary';
// import TextInput from '../../components/form/TextInput';
// import SubmitButton from '../../components/form/SubmitButton';
// import useAuth from '../../hooks/useAuth';
// import { getErrorToast } from '../../utils/getErrorMessage';
// import { getChangePasswordPath } from '../../utils/profileRoutes';

// const Profile = () => {
//   const { user, role, updateProfile } = useAuth();
//   const [form, setForm] = useState(() => ({
//     name: user?.name ?? '',
//     phone: user?.phone ?? '',
//   }));
//   const [errors, setErrors] = useState({});
//   const [saving, setSaving] = useState(false);

//   const changePasswordPath = getChangePasswordPath(role);

//   const handleChange = (field) => (event) => {
//     setForm((prev) => ({ ...prev, [field]: event.target.value }));
//     setErrors((prev) => ({ ...prev, [field]: undefined }));
//   };

//   const validate = () => {
//     const next = {};
//     const name = form.name.trim();

//     if (name.length < 2) next.name = 'Name must be at least 2 characters';
//     else if (name.length > 100) next.name = 'Use at most 100 characters';
//     if (form.phone.length > 20) next.phone = 'Use at most 20 characters';

//     setErrors(next);
//     return Object.keys(next).length === 0;
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     if (!validate()) return;

//     setSaving(true);
//     try {
//       const updated = await updateProfile({
//         name: form.name.trim(),
//         phone: form.phone.trim() || null,
//       });
//       setForm({ name: updated.name ?? '', phone: updated.phone ?? '' });
//       toast.success('Profile updated');
//     } catch (err) {
//       toast.error(getErrorToast(err, 'your profile', 'Could not update your profile.'));
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <section className="mx-auto max-w-5xl px-4 py-8 lg:px-6">
//       <div className="grid gap-5 lg:grid-cols-5">
//         <ProfileSummary user={user} className="lg:col-span-2" />

//         <div className="card border border-base-300 bg-base-100 shadow-sm lg:col-span-3">
//           <div className="card-body gap-5 p-6">
//             <div className="flex flex-wrap items-start justify-between gap-3">
//               <div>
//                 <h1 className="text-lg font-semibold text-base-content">Edit profile</h1>
//                 <p className="text-sm text-base-content/60">
//                   Keep your name and phone number up to date.
//                 </p>
//               </div>
//               <Link to={changePasswordPath} className="btn btn-ghost btn-sm">
//                 <FaLock />
//                 Change password
//               </Link>
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-4" noValidate>
//               <TextInput
//                 label="Full name"
//                 icon={FaUser}
//                 value={form.name}
//                 onChange={handleChange('name')}
//                 autoComplete="name"
//                 error={errors.name}
//               />
//               <TextInput
//                 label="Phone number"
//                 icon={FaPhoneAlt}
//                 optional
//                 value={form.phone}
//                 onChange={handleChange('phone')}
//                 autoComplete="tel"
//                 hint="We'll use this to contact you about appointments."
//                 error={errors.phone}
//               />
//               <SubmitButton loading={saving}>Save changes</SubmitButton>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Profile;

import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useLocation } from 'react-router'

import {
    PiLockKeyOpenFill,
    PiPhoneFill,
    PiUserCircleGearThin,
    PiUserFill,
} from 'react-icons/pi'
import ProfileSummary from '../../components/user/ProfileSummary'
import useAuth from '../../hooks/useAuth'
import { getErrorToast } from '../../utils/getErrorMessage'
import { getChangePasswordPath } from '../../utils/profileRoutes'

const Profile = () => {
    const { user, role, updateProfile } = useAuth()
    const { pathname } = useLocation()

    const [form, setForm] = useState(() => ({
        name: user?.name ?? '',
        phone: user?.phone ?? '',
    }))
    const [errors, setErrors] = useState({})
    const [saving, setSaving] = useState(false)

    const changePasswordPath = getChangePasswordPath(role)
    const isDashboard =
        pathname.startsWith('/admin') || pathname.startsWith('/doctor')

    const handleChange = (field) => (event) => {
        setForm((prev) => ({ ...prev, [field]: event.target.value }))
        setErrors((prev) => ({ ...prev, [field]: undefined }))
    }

    const validate = () => {
        const next = {}
        const name = form.name.trim()

        if (name.length < 2) next.name = 'Name must be at least 2 characters'
        else if (name.length > 100) next.name = 'Use at most 100 characters'
        if (form.phone.length > 20) next.phone = 'Use at most 20 characters'

        setErrors(next)
        return Object.keys(next).length === 0
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        if (!validate()) return

        setSaving(true)
        try {
            const updated = await updateProfile({
                name: form.name.trim(),
                phone: form.phone.trim() || null,
            })
            setForm({ name: updated.name ?? '', phone: updated.phone ?? '' })
            toast.success('Profile updated')
        } catch (err) {
            toast.error(
                getErrorToast(
                    err,
                    'your profile',
                    'Could not update your profile.',
                ),
            )
        } finally {
            setSaving(false)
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
                            <div className='flex flex-wrap items-start justify-between gap-4'>
                                <div className='flex items-start gap-4'>
                                    <span className='flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-primary/10 text-lg text-primary'>
                                        <PiUserCircleGearThin size={24} />
                                    </span>
                                    <div>
                                        <p className='font-mulish text-xs font-semibold uppercase tracking-wider text-primary'>
                                            Account settings
                                        </p>
                                        <h1 className='mt-1 font-outfit text-2xl font-bold text-base-content'>
                                            Edit profile
                                        </h1>
                                        <p className='mt-1 font-mulish text-sm text-base-content/60'>
                                            Keep your name and phone number up
                                            to date.
                                        </p>
                                    </div>
                                </div>

                                <Link
                                    to={changePasswordPath}
                                    className='btn btn-ghost btn-sm rounded-xl border border-base-300 font-outfit text-xs text-base-content/75 hover:border-primary/40 hover:text-primary'
                                >
                                    <PiLockKeyOpenFill size={14} />
                                    Change password
                                </Link>
                            </div>

                            <form
                                onSubmit={handleSubmit}
                                className='space-y-4 font-mulish'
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
                                            <PiUserFill
                                                size={16}
                                                className='flex-none text-base-content/45'
                                            />
                                            <input
                                                type='text'
                                                value={form.name}
                                                onChange={handleChange('name')}
                                                placeholder='Your full name'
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

                                {/* Phone Number */}
                                <div>
                                    <fieldset
                                        className={`fieldset rounded-xl border px-4 pt-0.5 pb-2.5 transition-colors focus-within:border-primary ${
                                            errors.phone
                                                ? 'border-error'
                                                : 'border-base-content/25'
                                        }`}
                                    >
                                        <legend className='fieldset-legend px-1.5 text-xs font-medium text-base-content/70'>
                                            Phone number{' '}
                                            <span className='font-normal text-base-content/45'>
                                                (optional)
                                            </span>
                                        </legend>
                                        <div className='flex items-center gap-2.5'>
                                            <PiPhoneFill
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
                                    {errors.phone ? (
                                        <p className='mt-1 pl-2 text-xs text-error'>
                                            {errors.phone}
                                        </p>
                                    ) : (
                                        <p className='mt-1 pl-2 text-xs text-base-content/50'>
                                            We&apos;ll use this to contact you
                                            about appointments.
                                        </p>
                                    )}
                                </div>

                                {/* Save Button */}
                                <div className='border-t border-base-300/70 pt-5'>
                                    <button
                                        type='submit'
                                        disabled={saving}
                                        className='btn btn-primary h-11 rounded-xl px-6 font-outfit text-sm font-semibold shadow-md shadow-primary/20'
                                    >
                                        {saving ? (
                                            <span className='loading loading-spinner loading-sm' />
                                        ) : (
                                            'Save changes'
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Profile
