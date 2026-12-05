// import { useEffect, useState } from 'react';
// import { FaCamera, FaTimes } from 'react-icons/fa';
// import toast from 'react-hot-toast';

// import { updateDoctor, uploadDoctorImage } from '../../api/doctors';
// import CheckboxField from '../form/CheckboxField';
// import FileInput from '../form/FileInput';
// import SubmitButton from '../form/SubmitButton';
// import TextArea from '../form/TextArea';
// import TextInput from '../form/TextInput';
// import DoctorAvatar from './DoctorAvatar';
// import useAuth from '../../hooks/useAuth';
// import { getErrorToast } from '../../utils/getErrorMessage';

// const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
// const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

// const buildForm = (doctor) => ({
//   name: doctor.name || '',
//   phone: doctor.phone || '',
//   specialty: doctor.specialty || '',
//   bio: doctor.bio || '',
//   location: doctor.location || '',
//   experience_years: doctor.experience_years ?? 0,
//   consultation_fee: doctor.consultation_fee ?? 0,
//   cancellation_fee: doctor.cancellation_fee ?? 0,
//   free_cancellation: Boolean(doctor.free_cancellation),
//   is_available: Boolean(doctor.is_available),
//   rating: doctor.rating ?? 5,
//   reviews_count: doctor.reviews_count ?? 0,
// });

// const optionalText = (value) => value.trim() || null;
// const numeric = (value) => {
//   const parsed = Number(value);
//   return Number.isFinite(parsed) ? parsed : 0;
// };

// /**
//  * Shared editor for the admin doctor list and the doctor dashboard.
//  * `onSaved` receives the updated doctor from the API.
//  */
// const DoctorProfileEditor = ({ doctor, onSaved, onClose }) => {
//   const { isAdmin, refreshMe } = useAuth();
//   const [form, setForm] = useState(() => buildForm(doctor));
//   const [errors, setErrors] = useState({});
//   const [saving, setSaving] = useState(false);
//   const [image, setImage] = useState(null);
//   const [preview, setPreview] = useState(null);
//   const [uploading, setUploading] = useState(false);
//   const [fileKey, setFileKey] = useState(0);

//   useEffect(
//     () => () => {
//       if (preview) URL.revokeObjectURL(preview);
//     },
//     [preview]
//   );

//   const handleChange = (field) => (event) => {
//     const value =
//       event.target.type === 'checkbox' ? event.target.checked : event.target.value;
//     setForm((prev) => ({ ...prev, [field]: value }));
//     setErrors((prev) => ({ ...prev, [field]: undefined }));
//   };

//   const validate = () => {
//     const next = {};
//     if (form.name.trim().length < 2) next.name = 'Name must be at least 2 characters';
//     if (form.specialty.trim().length < 2) {
//       next.specialty = 'Specialty must be at least 2 characters';
//     }

//     ['experience_years', 'consultation_fee', 'cancellation_fee'].forEach((field) => {
//       if (form[field] === '' || numeric(form[field]) < 0) {
//         next[field] = 'Enter a number of 0 or more';
//       }
//     });

//     if (isAdmin) {
//       if (numeric(form.rating) < 0 || numeric(form.rating) > 5) {
//         next.rating = 'Rating must be between 0 and 5';
//       }
//       if (form.reviews_count === '' || numeric(form.reviews_count) < 0) {
//         next.reviews_count = 'Enter a number of 0 or more';
//       }
//     }

//     setErrors(next);
//     return Object.keys(next).length === 0;
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     if (!validate()) return;

//     const payload = {
//       name: form.name.trim(),
//       phone: optionalText(form.phone),
//       specialty: optionalText(form.specialty),
//       bio: optionalText(form.bio),
//       location: optionalText(form.location),
//       experience_years: numeric(form.experience_years),
//       consultation_fee: numeric(form.consultation_fee),
//       cancellation_fee: numeric(form.cancellation_fee),
//       free_cancellation: form.free_cancellation,
//       is_available: form.is_available,
//     };

//     if (isAdmin) {
//       payload.rating = numeric(form.rating);
//       payload.reviews_count = numeric(form.reviews_count);
//     }

//     setSaving(true);
//     try {
//       const updated = await updateDoctor(doctor.id, payload);
//       onSaved?.(updated);
//       setForm(buildForm(updated));
//       if (
//         !isAdmin &&
//         (updated.name !== doctor.name || (updated.phone || null) !== (doctor.phone || null))
//       ) {
//         await refreshMe().catch(() => {});
//       }
//       toast.success('Doctor profile updated');
//     } catch (err) {
//       toast.error(
//         getErrorToast(err, 'the doctor profile', 'Could not update the doctor profile.')
//       );
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleImageChange = (event) => {
//     const file = event.target.files?.[0];
//     if (!file) return;

//     if (!ALLOWED_TYPES.includes(file.type)) {
//       toast.error('Choose a JPG, PNG, or WebP image.');
//       event.target.value = '';
//       return;
//     }
//     if (file.size > MAX_IMAGE_BYTES) {
//       toast.error('Image must be 5 MB or smaller.');
//       event.target.value = '';
//       return;
//     }

//     setImage(file);
//     setPreview(URL.createObjectURL(file));
//   };

//   const handleUpload = async () => {
//     if (!image) return;
//     setUploading(true);
//     try {
//       const updated = await uploadDoctorImage(doctor.id, image);
//       onSaved?.(updated);
//       setImage(null);
//       setPreview(null);
//       setFileKey((prev) => prev + 1);
//       toast.success('Profile photo uploaded');
//     } catch (err) {
//       toast.error(getErrorToast(err, 'the photo upload', 'Could not upload the photo.'));
//     } finally {
//       setUploading(false);
//     }
//   };

//   return (
//     <div className="card border border-base-300 bg-base-100 shadow-sm">
//       <div className="card-body gap-5 p-5">
//         <div className="flex items-start justify-between gap-3">
//           <div className="flex items-center gap-3">
//             <DoctorAvatar name={doctor.name} imageUrl={preview || doctor.image_url} />
//             <div>
//               <h2 className="text-lg font-semibold text-base-content">
//                 Edit doctor profile
//               </h2>
//               <p className="text-sm text-base-content/60">
//                 Details here appear on the public doctor profile.
//               </p>
//             </div>
//           </div>
//           {onClose && (
//             <button
//               type="button"
//               onClick={onClose}
//               aria-label="Close editor"
//               className="btn btn-ghost btn-sm btn-square"
//             >
//               <FaTimes />
//             </button>
//           )}
//         </div>

//         <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2" noValidate>
//           <TextInput
//             label="Full name"
//             value={form.name}
//             onChange={handleChange('name')}
//             error={errors.name}
//           />
//           <TextInput
//             label="Phone"
//             optional
//             value={form.phone}
//             onChange={handleChange('phone')}
//             error={errors.phone}
//           />
//           <TextInput
//             label="Specialty"
//             value={form.specialty}
//             onChange={handleChange('specialty')}
//             error={errors.specialty}
//           />
//           <TextInput
//             label="Location"
//             optional
//             value={form.location}
//             onChange={handleChange('location')}
//             error={errors.location}
//           />
//           <TextInput
//             type="number"
//             min="0"
//             label="Experience (years)"
//             value={form.experience_years}
//             onChange={handleChange('experience_years')}
//             error={errors.experience_years}
//           />
//           <TextInput
//             type="number"
//             min="0"
//             step="10"
//             label="Consultation fee (৳)"
//             value={form.consultation_fee}
//             onChange={handleChange('consultation_fee')}
//             error={errors.consultation_fee}
//           />
//           <TextInput
//             type="number"
//             min="0"
//             step="10"
//             label="Cancellation fee (৳)"
//             value={form.cancellation_fee}
//             onChange={handleChange('cancellation_fee')}
//             error={errors.cancellation_fee}
//             disabled={form.free_cancellation}
//           />
//           {isAdmin && (
//             <>
//               <TextInput
//                 type="number"
//                 min="0"
//                 max="5"
//                 step="0.1"
//                 label="Rating"
//                 value={form.rating}
//                 onChange={handleChange('rating')}
//                 error={errors.rating}
//               />
//               <TextInput
//                 type="number"
//                 min="0"
//                 label="Review count"
//                 value={form.reviews_count}
//                 onChange={handleChange('reviews_count')}
//                 error={errors.reviews_count}
//               />
//             </>
//           )}
//           <TextArea
//             label="Bio"
//             optional
//             rows={3}
//             containerClassName="md:col-span-2"
//             value={form.bio}
//             onChange={handleChange('bio')}
//             placeholder="Short introduction shown to patients"
//           />

//           <div className="flex flex-wrap items-center gap-6 md:col-span-2">
//             <CheckboxField
//               label="Free cancellation"
//               checked={form.free_cancellation}
//               onChange={handleChange('free_cancellation')}
//             />
//             <CheckboxField
//               label="Available for bookings"
//               checked={form.is_available}
//               onChange={handleChange('is_available')}
//             />
//           </div>

//           <div className="md:col-span-2">
//             <SubmitButton loading={saving}>Save profile details</SubmitButton>
//           </div>
//         </form>

//         <div className="border-t border-base-300 pt-5">
//           <h3 className="flex items-center gap-2 text-sm font-semibold text-base-content">
//             <FaCamera />
//             Profile photo
//           </h3>
//           <p className="mt-1 text-xs text-base-content/50">
//             JPG, PNG, or WebP up to 5 MB.
//           </p>
//           <div className="mt-4 flex flex-wrap items-start gap-4">
//             <DoctorAvatar
//               name={doctor.name}
//               imageUrl={preview || doctor.image_url}
//               size="lg"
//             />
//             <div className="min-w-0 flex-1 space-y-3">
//               <FileInput
//                 key={fileKey}
//                 label="Choose an image"
//                 accept={ALLOWED_TYPES.join(',')}
//                 onChange={handleImageChange}
//               />
//               <button
//                 type="button"
//                 onClick={handleUpload}
//                 disabled={!image || uploading}
//                 className="btn btn-primary btn-sm"
//               >
//                 {uploading && <span className="loading loading-spinner loading-xs" />}
//                 Upload photo
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DoctorProfileEditor;

import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { FaTimes } from 'react-icons/fa'

import { PiCameraFill } from 'react-icons/pi'
import { updateDoctor, uploadDoctorImage } from '../../api/doctors'
import useAuth from '../../hooks/useAuth'
import { getErrorToast } from '../../utils/getErrorMessage'
import CheckboxField from '../form/CheckboxField'
import FileInput from '../form/FileInput'
import SubmitButton from '../form/SubmitButton'
import DoctorAvatar from './DoctorAvatar'

const MAX_IMAGE_BYTES = 5 * 1024 * 1024
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp']

const buildForm = (doctor) => ({
    name: doctor.name || '',
    phone: doctor.phone || '',
    specialty: doctor.specialty || '',
    bio: doctor.bio || '',
    location: doctor.location || '',
    experience_years: doctor.experience_years ?? 0,
    consultation_fee: doctor.consultation_fee ?? 0,
    cancellation_fee: doctor.cancellation_fee ?? 0,
    free_cancellation: Boolean(doctor.free_cancellation),
    is_available: Boolean(doctor.is_available),
    rating: doctor.rating ?? 5,
    reviews_count: doctor.reviews_count ?? 0,
})

const optionalText = (value) => value.trim() || null
const numeric = (value) => {
    const parsed = Number(value)
    return Number.isFinite(parsed) ? parsed : 0
}

const fieldsetClass = (hasError, disabled = false) =>
    `fieldset rounded-xl border px-3.5 pb-2 pt-0 transition-colors focus-within:border-primary ${
        disabled
            ? 'border-base-300 bg-base-200/60 opacity-60'
            : hasError
              ? 'border-error bg-base-100'
              : 'border-base-content/25 bg-base-100'
    }`

const inputClass =
    'w-full bg-transparent py-1.5 text-sm text-base-content outline-none placeholder:text-base-content/35 disabled:cursor-not-allowed'

/**
 * Shared editor for the admin doctor list and the doctor dashboard.
 * `onSaved` receives the updated doctor from the API.
 */
const DoctorProfileEditor = ({ doctor, onSaved, onClose }) => {
    const { isAdmin, refreshMe } = useAuth()
    const [form, setForm] = useState(() => buildForm(doctor))
    const [errors, setErrors] = useState({})
    const [saving, setSaving] = useState(false)
    const [image, setImage] = useState(null)
    const [preview, setPreview] = useState(null)
    const [uploading, setUploading] = useState(false)
    const [fileKey, setFileKey] = useState(0)

    useEffect(
        () => () => {
            if (preview) URL.revokeObjectURL(preview)
        },
        [preview],
    )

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
        if (form.name.trim().length < 2) {
            next.name = 'Name must be at least 2 characters'
        }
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

        if (isAdmin) {
            if (numeric(form.rating) < 0 || numeric(form.rating) > 5) {
                next.rating = 'Rating must be between 0 and 5'
            }
            if (form.reviews_count === '' || numeric(form.reviews_count) < 0) {
                next.reviews_count = 'Enter a number of 0 or more'
            }
        }

        setErrors(next)
        return Object.keys(next).length === 0
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        if (!validate()) return

        const payload = {
            name: form.name.trim(),
            phone: optionalText(form.phone),
            specialty: optionalText(form.specialty),
            bio: optionalText(form.bio),
            location: optionalText(form.location),
            experience_years: numeric(form.experience_years),
            consultation_fee: numeric(form.consultation_fee),
            cancellation_fee: numeric(form.cancellation_fee),
            free_cancellation: form.free_cancellation,
            is_available: form.is_available,
        }

        if (isAdmin) {
            payload.rating = numeric(form.rating)
            payload.reviews_count = numeric(form.reviews_count)
        }

        setSaving(true)
        try {
            const updated = await updateDoctor(doctor.id, payload)
            onSaved?.(updated)
            setForm(buildForm(updated))
            if (
                !isAdmin &&
                (updated.name !== doctor.name ||
                    (updated.phone || null) !== (doctor.phone || null))
            ) {
                await refreshMe().catch(() => {})
            }
            toast.success('Doctor profile updated')
        } catch (err) {
            toast.error(
                getErrorToast(
                    err,
                    'the doctor profile',
                    'Could not update the doctor profile.',
                ),
            )
        } finally {
            setSaving(false)
        }
    }

    const handleImageChange = (event) => {
        const file = event.target.files?.[0]
        if (!file) return

        if (!ALLOWED_TYPES.includes(file.type)) {
            toast.error('Choose a JPG, PNG, or WebP image.')
            event.target.value = ''
            return
        }
        if (file.size > MAX_IMAGE_BYTES) {
            toast.error('Image must be 5 MB or smaller.')
            event.target.value = ''
            return
        }

        setImage(file)
        setPreview(URL.createObjectURL(file))
    }

    const handleClearImage = () => {
        setImage(null)
        setPreview(null)
        setFileKey((prev) => prev + 1)
    }

    const handleUpload = async () => {
        if (!image) return
        setUploading(true)
        try {
            const updated = await uploadDoctorImage(doctor.id, image)
            onSaved?.(updated)
            setImage(null)
            setPreview(null)
            setFileKey((prev) => prev + 1)
            toast.success('Profile photo uploaded')
        } catch (err) {
            toast.error(
                getErrorToast(
                    err,
                    'the photo upload',
                    'Could not upload the photo.',
                ),
            )
        } finally {
            setUploading(false)
        }
    }

    return (
        <div className='overflow-hidden rounded-2xl border border-base-300 bg-base-100 font-mulish shadow-[0_8px_60px_0_rgba(32,168,111,0.11),0_12px_90px_0_rgba(32,168,111,0.11)]'>
            {/* Header */}
            <div className='flex items-start justify-between gap-4 border-b border-base-300 bg-base-200/40 px-6 py-5'>
                <div className='flex items-center gap-3.5'>
                    <DoctorAvatar
                        name={doctor.name}
                        imageUrl={preview || doctor.image_url}
                    />
                    <div>
                        <h2 className='font-outfit text-lg font-bold text-base-content'>
                            Edit Doctor Profile
                        </h2>
                        <p className='mt-0.5 text-sm text-base-content/60'>
                            Details here appear on the public doctor profile.
                        </p>
                    </div>
                </div>
                {onClose && (
                    <button
                        type='button'
                        onClick={onClose}
                        aria-label='Close editor'
                        className='btn btn-ghost btn-sm btn-square rounded-xl text-base-content/70 hover:bg-base-200 hover:text-base-content'
                    >
                        <FaTimes />
                    </button>
                )}
            </div>

            {/* Profile Details Form */}
            <form onSubmit={handleSubmit} className='space-y-6 p-6' noValidate>
                <div className='grid gap-4 md:grid-cols-2'>
                    <div>
                        <fieldset className={fieldsetClass(errors.name)}>
                            <legend className='fieldset-legend px-1 text-xs font-semibold text-base-content/70'>
                                Full name
                            </legend>
                            <input
                                type='text'
                                value={form.name}
                                onChange={handleChange('name')}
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
                        <fieldset className={fieldsetClass(errors.phone)}>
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
                        {errors.phone && (
                            <p className='mt-1 pl-1 text-xs text-error'>
                                {errors.phone}
                            </p>
                        )}
                    </div>

                    <div>
                        <fieldset className={fieldsetClass(errors.specialty)}>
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
                        <fieldset className={fieldsetClass(errors.location)}>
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
                        {errors.location && (
                            <p className='mt-1 pl-1 text-xs text-error'>
                                {errors.location}
                            </p>
                        )}
                    </div>

                    <div>
                        <fieldset
                            className={fieldsetClass(errors.experience_years)}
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
                            className={fieldsetClass(errors.consultation_fee)}
                        >
                            <legend className='fieldset-legend px-1 text-xs font-semibold text-base-content/70'>
                                Consultation fee (৳)
                            </legend>
                            <input
                                type='number'
                                min='0'
                                step='10'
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

                    <div>
                        <fieldset
                            className={fieldsetClass(
                                errors.cancellation_fee,
                                form.free_cancellation,
                            )}
                        >
                            <legend className='fieldset-legend px-1 text-xs font-semibold text-base-content/70'>
                                Cancellation fee (৳)
                            </legend>
                            <input
                                type='number'
                                min='0'
                                step='10'
                                value={form.cancellation_fee}
                                onChange={handleChange('cancellation_fee')}
                                disabled={form.free_cancellation}
                                className={inputClass}
                            />
                        </fieldset>
                        {errors.cancellation_fee && (
                            <p className='mt-1 pl-1 text-xs text-error'>
                                {errors.cancellation_fee}
                            </p>
                        )}
                    </div>

                    {isAdmin && (
                        <>
                            <div>
                                <fieldset
                                    className={fieldsetClass(errors.rating)}
                                >
                                    <legend className='fieldset-legend px-1 text-xs font-semibold text-base-content/70'>
                                        Rating
                                    </legend>
                                    <input
                                        type='number'
                                        min='0'
                                        max='5'
                                        step='0.1'
                                        value={form.rating}
                                        onChange={handleChange('rating')}
                                        className={inputClass}
                                    />
                                </fieldset>
                                {errors.rating && (
                                    <p className='mt-1 pl-1 text-xs text-error'>
                                        {errors.rating}
                                    </p>
                                )}
                            </div>

                            <div>
                                <fieldset
                                    className={fieldsetClass(
                                        errors.reviews_count,
                                    )}
                                >
                                    <legend className='fieldset-legend px-1 text-xs font-semibold text-base-content/70'>
                                        Review count
                                    </legend>
                                    <input
                                        type='number'
                                        min='0'
                                        value={form.reviews_count}
                                        onChange={handleChange('reviews_count')}
                                        className={inputClass}
                                    />
                                </fieldset>
                                {errors.reviews_count && (
                                    <p className='mt-1 pl-1 text-xs text-error'>
                                        {errors.reviews_count}
                                    </p>
                                )}
                            </div>
                        </>
                    )}

                    <div className='md:col-span-2'>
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
                </div>

                {/* Policy & Availability Toggles */}
                <div className='flex flex-wrap items-center gap-6 rounded-xl border border-base-300 bg-base-200/40 px-4 py-3.5'>
                    <CheckboxField
                        label='Free cancellation'
                        checked={form.free_cancellation}
                        onChange={handleChange('free_cancellation')}
                    />
                    <CheckboxField
                        label='Available for bookings'
                        checked={form.is_available}
                        onChange={handleChange('is_available')}
                    />
                </div>

                <div className='flex items-center justify-end'>
                    <SubmitButton
                        loading={saving}
                        className='rounded-xl font-outfit'
                    >
                        Save profile details
                    </SubmitButton>
                </div>
            </form>

            {/* Profile Photo Upload Section */}
            <div className='border-t border-base-300 bg-base-200/30 p-6'>
                <div className='flex items-center gap-2'>
                    <span className='flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                        <PiCameraFill size={15} className='text-xs' />
                    </span>
                    <div>
                        <h3 className='font-outfit text-sm font-bold text-base-content'>
                            Profile Photo
                        </h3>
                        <p className='text-xs text-base-content/55'>
                            JPG, PNG, or WebP up to 5 MB.
                        </p>
                    </div>
                </div>

                <div className='mt-4 flex flex-col gap-4 sm:flex-row sm:items-center'>
                    <div className='relative w-fit'>
                        <DoctorAvatar
                            name={doctor.name}
                            imageUrl={preview || doctor.image_url}
                            size='lg'
                        />
                        {preview && (
                            <span className='badge badge-primary badge-xs absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-md font-outfit font-semibold'>
                                Preview
                            </span>
                        )}
                    </div>

                    <div className='min-w-0 flex-1 space-y-3'>
                        <FileInput
                            key={fileKey}
                            label='Choose an image'
                            accept={ALLOWED_TYPES.join(',')}
                            onChange={handleImageChange}
                        />
                        <div className='flex flex-wrap items-center gap-2.5'>
                            <button
                                type='button'
                                onClick={handleUpload}
                                disabled={!image || uploading}
                                className='btn btn-primary btn-sm rounded-xl font-outfit'
                            >
                                {uploading && (
                                    <span className='loading loading-spinner loading-xs' />
                                )}
                                Upload photo
                            </button>
                            {preview && (
                                <button
                                    type='button'
                                    onClick={handleClearImage}
                                    disabled={uploading}
                                    className='btn btn-ghost btn-sm rounded-xl font-outfit text-base-content/70'
                                >
                                    Clear
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DoctorProfileEditor
