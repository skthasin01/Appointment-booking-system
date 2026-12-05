// import { useState } from 'react';
// import toast from 'react-hot-toast';

// import { createDoctor } from '../../api/doctors';
// import CheckboxField from '../form/CheckboxField';
// import PasswordInput from '../form/PasswordInput';
// import SubmitButton from '../form/SubmitButton';
// import TextArea from '../form/TextArea';
// import TextInput from '../form/TextInput';
// import { getErrorToast } from '../../utils/getErrorMessage';
// import ModalShell from './ModalShell';

// const emptyForm = {
//   name: '',
//   email: '',
//   password: '',
//   phone: '',
//   specialty: '',
//   location: '',
//   bio: '',
//   experience_years: 0,
//   consultation_fee: 0,
//   free_cancellation: true,
//   cancellation_fee: 0,
// };

// const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// const numeric = (value) => {
//   const parsed = Number(value);
//   return Number.isFinite(parsed) ? parsed : 0;
// };

// /**
//  * Admin: create a doctor (login account + profile).
//  * `onCreated` receives the new doctor from the API.
//  */
// const AddDoctorModal = ({ onClose, onCreated }) => {
//   const [form, setForm] = useState(emptyForm);
//   const [errors, setErrors] = useState({});
//   const [saving, setSaving] = useState(false);

//   const handleChange = (field) => (event) => {
//     const value =
//       event.target.type === 'checkbox' ? event.target.checked : event.target.value;
//     setForm((prev) => ({ ...prev, [field]: value }));
//     setErrors((prev) => ({ ...prev, [field]: undefined }));
//   };

//   const validate = () => {
//     const next = {};
//     if (form.name.trim().length < 2) next.name = 'Name must be at least 2 characters';
//     if (!EMAIL_PATTERN.test(form.email.trim())) next.email = 'Enter a valid email address';
//     if (form.password.length < 6) next.password = 'Use at least 6 characters';
//     else if (form.password.length > 72) next.password = 'Use at most 72 characters';
//     if (form.specialty.trim().length < 2) {
//       next.specialty = 'Specialty must be at least 2 characters';
//     }
//     ['experience_years', 'consultation_fee', 'cancellation_fee'].forEach((field) => {
//       if (form[field] === '' || numeric(form[field]) < 0) {
//         next[field] = 'Enter a number of 0 or more';
//       }
//     });
//     setErrors(next);
//     return Object.keys(next).length === 0;
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     if (!validate()) return;

//     setSaving(true);
//     try {
//       const doctor = await createDoctor({
//         name: form.name.trim(),
//         email: form.email.trim().toLowerCase(),
//         password: form.password,
//         phone: form.phone.trim() || null,
//         specialty: form.specialty.trim(),
//         location: form.location.trim() || null,
//         bio: form.bio.trim() || null,
//         experience_years: numeric(form.experience_years),
//         consultation_fee: numeric(form.consultation_fee),
//         free_cancellation: form.free_cancellation,
//         cancellation_fee: form.free_cancellation ? 0 : numeric(form.cancellation_fee),
//       });
//       toast.success(`${doctor.name} added`);
//       onCreated(doctor);
//     } catch (err) {
//       toast.error(getErrorToast(err, 'the new doctor', 'Could not create the doctor.'));
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <ModalShell
//       title="Add doctor"
//       eyebrow="New doctor"
//       onClose={saving ? () => {} : onClose}
//       size="xl"
//     >
//       <form onSubmit={handleSubmit} className="space-y-4" noValidate>
//         <div className="grid gap-4 sm:grid-cols-2">
//           <TextInput
//             label="Full name"
//             value={form.name}
//             onChange={handleChange('name')}
//             error={errors.name}
//             autoComplete="off"
//           />
//           <TextInput
//             label="Specialty"
//             value={form.specialty}
//             onChange={handleChange('specialty')}
//             error={errors.specialty}
//             placeholder="e.g. Cardiology"
//           />
//           <TextInput
//             label="Login email"
//             type="email"
//             value={form.email}
//             onChange={handleChange('email')}
//             error={errors.email}
//             autoComplete="off"
//           />
//           <PasswordInput
//             label="Temporary password"
//             value={form.password}
//             onChange={handleChange('password')}
//             error={errors.password}
//             autoComplete="new-password"
//           />
//           <TextInput
//             label="Phone"
//             optional
//             type="tel"
//             value={form.phone}
//             onChange={handleChange('phone')}
//           />
//           <TextInput
//             label="Location"
//             optional
//             value={form.location}
//             onChange={handleChange('location')}
//           />
//           <TextInput
//             label="Experience (years)"
//             type="number"
//             min="0"
//             value={form.experience_years}
//             onChange={handleChange('experience_years')}
//             error={errors.experience_years}
//           />
//           <TextInput
//             label="Consultation fee (৳)"
//             type="number"
//             min="0"
//             value={form.consultation_fee}
//             onChange={handleChange('consultation_fee')}
//             error={errors.consultation_fee}
//           />
//         </div>

//         <TextArea
//           label="Bio"
//           optional
//           rows={3}
//           value={form.bio}
//           onChange={handleChange('bio')}
//         />

//         <div className="grid gap-4 sm:grid-cols-2">
//           <CheckboxField
//             label="Free cancellation"
//             checked={form.free_cancellation}
//             onChange={handleChange('free_cancellation')}
//           />
//           {!form.free_cancellation && (
//             <TextInput
//               label="Cancellation fee (৳)"
//               type="number"
//               min="0"
//               value={form.cancellation_fee}
//               onChange={handleChange('cancellation_fee')}
//               error={errors.cancellation_fee}
//             />
//           )}
//         </div>

//         <p className="text-xs text-base-content/50">
//           After saving you can add the photo and weekly schedule from the doctor&apos;s
//           edit page.
//         </p>

//         <div className="modal-action mt-2">
//           <button type="button" onClick={onClose} disabled={saving} className="btn btn-ghost">
//             Cancel
//           </button>
//           <SubmitButton loading={saving}>Add doctor</SubmitButton>
//         </div>
//       </form>
//     </ModalShell>
//   );
// };

// export default AddDoctorModal;

import { useState } from 'react'
import toast from 'react-hot-toast'

import { PiEye, PiEyeSlash, PiInfoFill } from 'react-icons/pi'
import { createDoctor } from '../../api/doctors'
import { getErrorToast } from '../../utils/getErrorMessage'
import CheckboxField from '../form/CheckboxField'
import SubmitButton from '../form/SubmitButton'
import ModalShell from './ModalShell'

const emptyForm = {
    name: '',
    email: '',
    password: '',
    phone: '',
    specialty: '',
    location: '',
    bio: '',
    experience_years: 0,
    consultation_fee: 0,
    free_cancellation: true,
    cancellation_fee: 0,
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const numeric = (value) => {
    const parsed = Number(value)
    return Number.isFinite(parsed) ? parsed : 0
}

const fieldsetClass = (hasError) =>
    `fieldset rounded-xl border bg-base-100 px-3.5 pb-2 pt-0 transition-colors focus-within:border-primary ${
        hasError ? 'border-error' : 'border-base-content/25'
    }`

const inputClass =
    'w-full bg-transparent py-1.5 text-sm text-base-content outline-none placeholder:text-base-content/35'

/**
 * Admin: create a doctor (login account + profile).
 * `onCreated` receives the new doctor from the API.
 */
const AddDoctorModal = ({ onClose, onCreated }) => {
    const [form, setForm] = useState(emptyForm)
    const [errors, setErrors] = useState({})
    const [saving, setSaving] = useState(false)
    const [showPassword, setShowPassword] = useState(false)

    const handleChange = (field) => (event) => {
        const value =
            event.target.type === 'checkbox'
                ? event.target.checked
                : event.target.value
        setForm((prev) => ({ ...prev, [field]: value }))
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
        if (form.specialty.trim().length < 2) {
            next.specialty = 'Specialty must be at least 2 characters'
        }
        ;['experience_years', 'consultation_fee', 'cancellation_fee'].forEach(
            (field) => {
                if (form[field] === '' || numeric(form[field]) < 0) {
                    next[field] = 'Enter a number of 0 or more'
                }
            },
        )
        setErrors(next)
        return Object.keys(next).length === 0
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        if (!validate()) return

        setSaving(true)
        try {
            const doctor = await createDoctor({
                name: form.name.trim(),
                email: form.email.trim().toLowerCase(),
                password: form.password,
                phone: form.phone.trim() || null,
                specialty: form.specialty.trim(),
                location: form.location.trim() || null,
                bio: form.bio.trim() || null,
                experience_years: numeric(form.experience_years),
                consultation_fee: numeric(form.consultation_fee),
                free_cancellation: form.free_cancellation,
                cancellation_fee: form.free_cancellation
                    ? 0
                    : numeric(form.cancellation_fee),
            })
            toast.success(`${doctor.name} added`)
            onCreated(doctor)
        } catch (err) {
            toast.error(
                getErrorToast(
                    err,
                    'the new doctor',
                    'Could not create the doctor.',
                ),
            )
        } finally {
            setSaving(false)
        }
    }

    return (
        <ModalShell
            title='Add doctor'
            eyebrow='New doctor'
            onClose={saving ? () => {} : onClose}
            size='xl'
        >
            <form
                onSubmit={handleSubmit}
                className='space-y-5 font-mulish'
                noValidate
            >
                {/* Account & Identity */}
                <div className='space-y-3'>
                    <p className='font-outfit text-xs font-semibold uppercase tracking-wider text-base-content/50'>
                        Account & Identity
                    </p>
                    <div className='grid gap-4 sm:grid-cols-2'>
                        <div>
                            <fieldset className={fieldsetClass(errors.name)}>
                                <legend className='fieldset-legend px-1 text-xs font-semibold text-base-content/70'>
                                    Full name
                                </legend>
                                <input
                                    type='text'
                                    value={form.name}
                                    onChange={handleChange('name')}
                                    autoComplete='off'
                                    placeholder='Dr. Full Name'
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
                            <fieldset
                                className={fieldsetClass(errors.specialty)}
                            >
                                <legend className='fieldset-legend px-1 text-xs font-semibold text-base-content/70'>
                                    Specialty
                                </legend>
                                <input
                                    type='text'
                                    value={form.specialty}
                                    onChange={handleChange('specialty')}
                                    placeholder='e.g. Cardiology'
                                    className={inputClass}
                                />
                            </fieldset>
                            {errors.specialty && (
                                <p className='mt-1 pl-1 text-xs text-error'>
                                    {errors.specialty}
                                </p>
                            )}
                        </div>

                        <div>
                            <fieldset className={fieldsetClass(errors.email)}>
                                <legend className='fieldset-legend px-1 text-xs font-semibold text-base-content/70'>
                                    Login email
                                </legend>
                                <input
                                    type='email'
                                    value={form.email}
                                    onChange={handleChange('email')}
                                    autoComplete='off'
                                    placeholder='doctor@clinic.com'
                                    className={inputClass}
                                />
                            </fieldset>
                            {errors.email && (
                                <p className='mt-1 pl-1 text-xs text-error'>
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        <div>
                            <fieldset
                                className={fieldsetClass(errors.password)}
                            >
                                <legend className='fieldset-legend px-1 text-xs font-semibold text-base-content/70'>
                                    Temporary password
                                </legend>
                                <div className='flex items-center gap-2'>
                                    <input
                                        type={
                                            showPassword ? 'text' : 'password'
                                        }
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
                    </div>
                </div>

                {/* Practice Details */}
                <div className='space-y-3 border-t border-base-300 pt-5'>
                    <p className='font-outfit text-xs font-semibold uppercase tracking-wider text-base-content/50'>
                        Practice Details
                    </p>
                    <div className='grid gap-4 sm:grid-cols-2'>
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

                        <fieldset className={fieldsetClass(false)}>
                            <legend className='fieldset-legend px-1 text-xs font-semibold text-base-content/70'>
                                Location{' '}
                                <span className='font-normal text-base-content/45'>
                                    (optional)
                                </span>
                            </legend>
                            <input
                                type='text'
                                value={form.location}
                                onChange={handleChange('location')}
                                placeholder='e.g. Dhanmondi, Dhaka'
                                className={inputClass}
                            />
                        </fieldset>

                        <div>
                            <fieldset
                                className={fieldsetClass(
                                    errors.experience_years,
                                )}
                            >
                                <legend className='fieldset-legend px-1 text-xs font-semibold text-base-content/70'>
                                    Experience (years)
                                </legend>
                                <input
                                    type='number'
                                    min='0'
                                    value={form.experience_years}
                                    onChange={handleChange('experience_years')}
                                    className={inputClass}
                                />
                            </fieldset>
                            {errors.experience_years && (
                                <p className='mt-1 pl-1 text-xs text-error'>
                                    {errors.experience_years}
                                </p>
                            )}
                        </div>

                        <div>
                            <fieldset
                                className={fieldsetClass(
                                    errors.consultation_fee,
                                )}
                            >
                                <legend className='fieldset-legend px-1 text-xs font-semibold text-base-content/70'>
                                    Consultation fee (৳)
                                </legend>
                                <input
                                    type='number'
                                    min='0'
                                    value={form.consultation_fee}
                                    onChange={handleChange('consultation_fee')}
                                    className={inputClass}
                                />
                            </fieldset>
                            {errors.consultation_fee && (
                                <p className='mt-1 pl-1 text-xs text-error'>
                                    {errors.consultation_fee}
                                </p>
                            )}
                        </div>
                    </div>

                    <fieldset className={fieldsetClass(false)}>
                        <legend className='fieldset-legend px-1 text-xs font-semibold text-base-content/70'>
                            Bio{' '}
                            <span className='font-normal text-base-content/45'>
                                (optional)
                            </span>
                        </legend>
                        <textarea
                            rows={3}
                            value={form.bio}
                            onChange={handleChange('bio')}
                            placeholder='Short introduction shown to patients'
                            className={`${inputClass} resize-y`}
                        />
                    </fieldset>
                </div>

                {/* Cancellation Policy */}
                <div className='grid items-center gap-4 rounded-xl border border-base-300 bg-base-200/40 p-4 sm:grid-cols-2'>
                    <CheckboxField
                        label='Free cancellation'
                        checked={form.free_cancellation}
                        onChange={handleChange('free_cancellation')}
                    />
                    {!form.free_cancellation && (
                        <div>
                            <fieldset
                                className={fieldsetClass(
                                    errors.cancellation_fee,
                                )}
                            >
                                <legend className='fieldset-legend px-1 text-xs font-semibold text-base-content/70'>
                                    Cancellation fee (৳)
                                </legend>
                                <input
                                    type='number'
                                    min='0'
                                    value={form.cancellation_fee}
                                    onChange={handleChange('cancellation_fee')}
                                    className={inputClass}
                                />
                            </fieldset>
                            {errors.cancellation_fee && (
                                <p className='mt-1 pl-1 text-xs text-error'>
                                    {errors.cancellation_fee}
                                </p>
                            )}
                        </div>
                    )}
                </div>

                <div className='flex items-center gap-2.5 rounded-xl border border-primary/15 bg-primary/5 px-3.5 py-2.5 text-xs text-base-content/70'>
                    <PiInfoFill size={16} className='shrink-0 text-primary' />
                    <p>
                        After saving, you can upload the profile photo and
                        configure weekly hours from the doctor&apos;s edit page.
                    </p>
                </div>

                {/* Footer Actions */}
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
                        Add doctor
                    </SubmitButton>
                </div>
            </form>
        </ModalShell>
    )
}

export default AddDoctorModal
