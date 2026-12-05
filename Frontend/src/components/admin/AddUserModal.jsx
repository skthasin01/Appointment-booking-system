// import { useState } from 'react';
// import toast from 'react-hot-toast';

// import { createUser } from '../../api/auth';
// import PasswordInput from '../form/PasswordInput';
// import SelectInput from '../form/SelectInput';
// import SubmitButton from '../form/SubmitButton';
// import TextInput from '../form/TextInput';
// import { getErrorToast } from '../../utils/getErrorMessage';
// import ModalShell from './ModalShell';

// // Doctors are created from the Doctors page (they also need a profile)
// const ROLE_OPTIONS = [
//   { value: 'patient', label: 'Patient' },
//   { value: 'receptionist', label: 'Receptionist' },
//   { value: 'admin', label: 'Admin' },
// ];

// const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// const emptyForm = { name: '', email: '', phone: '', password: '', role: 'patient' };

// /** Admin: create a patient / receptionist / admin account. */
// const AddUserModal = ({ onClose, onCreated }) => {
//   const [form, setForm] = useState(emptyForm);
//   const [errors, setErrors] = useState({});
//   const [saving, setSaving] = useState(false);

//   const handleChange = (field) => (event) => {
//     setForm((prev) => ({ ...prev, [field]: event.target.value }));
//     setErrors((prev) => ({ ...prev, [field]: undefined }));
//   };

//   const validate = () => {
//     const next = {};
//     if (form.name.trim().length < 2) next.name = 'Name must be at least 2 characters';
//     if (!EMAIL_PATTERN.test(form.email.trim())) next.email = 'Enter a valid email address';
//     if (form.password.length < 6) next.password = 'Use at least 6 characters';
//     else if (form.password.length > 72) next.password = 'Use at most 72 characters';
//     setErrors(next);
//     return Object.keys(next).length === 0;
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     if (!validate()) return;

//     setSaving(true);
//     try {
//       const user = await createUser({
//         name: form.name.trim(),
//         email: form.email.trim().toLowerCase(),
//         password: form.password,
//         phone: form.phone.trim() || null,
//         role: form.role,
//       });
//       toast.success(`${user.name} added`);
//       onCreated(user);
//     } catch (err) {
//       toast.error(getErrorToast(err, 'the new user', 'Could not create the user.'));
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <ModalShell title="Add user" eyebrow="New account" onClose={saving ? () => {} : onClose}>
//       <form onSubmit={handleSubmit} className="space-y-4" noValidate>
//         <TextInput
//           label="Name"
//           value={form.name}
//           onChange={handleChange('name')}
//           error={errors.name}
//           autoComplete="off"
//         />
//         <TextInput
//           label="Email"
//           type="email"
//           value={form.email}
//           onChange={handleChange('email')}
//           error={errors.email}
//           autoComplete="off"
//         />
//         <TextInput
//           label="Phone"
//           optional
//           type="tel"
//           value={form.phone}
//           onChange={handleChange('phone')}
//         />
//         <div className="grid gap-4 sm:grid-cols-2">
//           <PasswordInput
//             label="Temporary password"
//             value={form.password}
//             onChange={handleChange('password')}
//             error={errors.password}
//             autoComplete="new-password"
//           />
//           <SelectInput label="Role" value={form.role} onChange={handleChange('role')}>
//             {ROLE_OPTIONS.map((option) => (
//               <option key={option.value} value={option.value}>
//                 {option.label}
//               </option>
//             ))}
//           </SelectInput>
//         </div>

//         <div className="modal-action mt-2">
//           <button type="button" onClick={onClose} disabled={saving} className="btn btn-ghost">
//             Cancel
//           </button>
//           <SubmitButton loading={saving}>Add user</SubmitButton>
//         </div>
//       </form>
//     </ModalShell>
//   );
// };

// export default AddUserModal;

import { useState } from 'react'
import toast from 'react-hot-toast'

import { PiEye, PiEyeSlash, PiInfoFill } from 'react-icons/pi'
import { createUser } from '../../api/auth'
import { getErrorToast } from '../../utils/getErrorMessage'
import SubmitButton from '../form/SubmitButton'
import ModalShell from './ModalShell'

// Doctors are created from the Doctors page (they also need a profile)
const ROLE_OPTIONS = [
    { value: 'patient', label: 'Patient' },
    { value: 'receptionist', label: 'Receptionist' },
    { value: 'admin', label: 'Admin' },
]

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const emptyForm = {
    name: '',
    email: '',
    phone: '',
    password: '',
    role: 'patient',
}

const fieldsetClass = (hasError) =>
    `fieldset rounded-xl border bg-base-100 px-3.5 pb-2 pt-0 transition-colors focus-within:border-primary ${
        hasError ? 'border-error' : 'border-base-content/25'
    }`

const inputClass =
    'w-full bg-transparent py-1.5 text-sm text-base-content outline-none placeholder:text-base-content/35'

/** Admin: create a patient / receptionist / admin account. */
const AddUserModal = ({ onClose, onCreated }) => {
    const [form, setForm] = useState(emptyForm)
    const [errors, setErrors] = useState({})
    const [saving, setSaving] = useState(false)
    const [showPassword, setShowPassword] = useState(false)

    const handleChange = (field) => (event) => {
        setForm((prev) => ({ ...prev, [field]: event.target.value }))
        setErrors((prev) => ({ ...prev, [field]: undefined }))
    }

    const validate = () => {
        const next = {}
        if (form.name.trim().length < 2)
            next.name = 'Name must be at least 2 characters'
        if (!EMAIL_PATTERN.test(form.email.trim()))
            next.email = 'Enter a valid email address'
        if (form.password.length < 6)
            next.password = 'Use at least 6 characters'
        else if (form.password.length > 72)
            next.password = 'Use at most 72 characters'
        setErrors(next)
        return Object.keys(next).length === 0
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        if (!validate()) return

        setSaving(true)
        try {
            const user = await createUser({
                name: form.name.trim(),
                email: form.email.trim().toLowerCase(),
                password: form.password,
                phone: form.phone.trim() || null,
                role: form.role,
            })
            toast.success(`${user.name} added`)
            onCreated(user)
        } catch (err) {
            toast.error(
                getErrorToast(
                    err,
                    'the new user',
                    'Could not create the user.',
                ),
            )
        } finally {
            setSaving(false)
        }
    }

    return (
        <ModalShell
            title='Add user'
            eyebrow='New account'
            onClose={saving ? () => {} : onClose}
        >
            <form
                onSubmit={handleSubmit}
                className='space-y-4 font-mulish'
                noValidate
            >
                <div>
                    <fieldset className={fieldsetClass(errors.name)}>
                        <legend className='fieldset-legend px-1 text-xs font-semibold text-base-content/70'>
                            Name
                        </legend>
                        <input
                            type='text'
                            value={form.name}
                            onChange={handleChange('name')}
                            autoComplete='off'
                            placeholder='Full name'
                            className={inputClass}
                        />
                    </fieldset>
                    {errors.name && (
                        <p className='mt-1 pl-1 text-xs text-error'>
                            {errors.name}
                        </p>
                    )}
                </div>

                <div>
                    <fieldset className={fieldsetClass(errors.email)}>
                        <legend className='fieldset-legend px-1 text-xs font-semibold text-base-content/70'>
                            Email
                        </legend>
                        <input
                            type='email'
                            value={form.email}
                            onChange={handleChange('email')}
                            autoComplete='off'
                            placeholder='user@clinic.com'
                            className={inputClass}
                        />
                    </fieldset>
                    {errors.email && (
                        <p className='mt-1 pl-1 text-xs text-error'>
                            {errors.email}
                        </p>
                    )}
                </div>

                <fieldset className={fieldsetClass(false)}>
                    <legend className='fieldset-legend px-1 text-xs font-semibold text-base-content/70'>
                        Phone{' '}
                        <span className='font-normal text-base-content/45'>
                            (optional)
                        </span>
                    </legend>
                    <input
                        type='tel'
                        value={form.phone}
                        onChange={handleChange('phone')}
                        placeholder='+880 1XXX-XXXXXX'
                        className={inputClass}
                    />
                </fieldset>

                <div className='grid gap-4 sm:grid-cols-2'>
                    <div>
                        <fieldset className={fieldsetClass(errors.password)}>
                            <legend className='fieldset-legend px-1 text-xs font-semibold text-base-content/70'>
                                Temporary password
                            </legend>
                            <div className='flex items-center gap-2'>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={form.password}
                                    onChange={handleChange('password')}
                                    autoComplete='new-password'
                                    placeholder='Min. 6 characters'
                                    className={inputClass}
                                />
                                <button
                                    type='button'
                                    onClick={() =>
                                        setShowPassword((prev) => !prev)
                                    }
                                    aria-label={
                                        showPassword
                                            ? 'Hide password'
                                            : 'Show password'
                                    }
                                    className='text-base-content/50 transition-colors hover:text-base-content cursor-pointer'
                                >
                                    {showPassword ? (
                                        <PiEyeSlash size={14} />
                                    ) : (
                                        <PiEye size={14} />
                                    )}
                                </button>
                            </div>
                        </fieldset>
                        {errors.password && (
                            <p className='mt-1 pl-1 text-xs text-error'>
                                {errors.password}
                            </p>
                        )}
                    </div>

                    <fieldset className={fieldsetClass(false)}>
                        <legend className='fieldset-legend px-1 text-xs font-semibold text-base-content/70'>
                            Role
                        </legend>
                        <select
                            value={form.role}
                            onChange={handleChange('role')}
                            className={`${inputClass} cursor-pointer bg-base-100`}
                        >
                            {ROLE_OPTIONS.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </fieldset>
                </div>

                <div className='flex items-start gap-2.5 rounded-xl border border-primary/15 bg-primary/5 px-3.5 py-2.5 text-xs text-base-content/70'>
                    <PiInfoFill
                        size={16}
                        className='mt-0.5 shrink-0 text-primary'
                    />
                    <p>
                        Need to add a doctor? Create them from the Doctors page
                        so their public profile is set up automatically.
                    </p>
                </div>

                <div className='modal-action mt-2 border-t border-base-300 pt-4'>
                    <button
                        type='button'
                        onClick={onClose}
                        disabled={saving}
                        className='btn btn-ghost rounded-xl font-outfit text-base-content/75'
                    >
                        Cancel
                    </button>
                    <SubmitButton
                        loading={saving}
                        className='rounded-xl font-outfit'
                    >
                        Add user
                    </SubmitButton>
                </div>
            </form>
        </ModalShell>
    )
}

export default AddUserModal
