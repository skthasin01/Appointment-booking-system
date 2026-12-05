// import { useCallback, useEffect, useState } from 'react';
// import { FaEdit, FaPlus, FaSyncAlt, FaTimes } from 'react-icons/fa';
// import toast from 'react-hot-toast';

// import { adminUpdateUser, getUsers } from '../../api/auth';
// import AddUserModal from '../../components/admin/AddUserModal';
// import ErrorState from '../../components/common/ErrorState';
// import { TableSkeleton } from '../../components/common/Skeletons';
// import CheckboxField from '../../components/form/CheckboxField';
// import SelectInput from '../../components/form/SelectInput';
// import SubmitButton from '../../components/form/SubmitButton';
// import TextInput from '../../components/form/TextInput';
// import useAuth from '../../hooks/useAuth';
// import { getErrorToast } from '../../utils/getErrorMessage';

// const ROLE_OPTIONS = [
//   { value: 'patient', label: 'Patient' },
//   { value: 'receptionist', label: 'Receptionist' },
//   { value: 'doctor', label: 'Doctor' },
//   { value: 'admin', label: 'Admin' },
// ];

// const emptyForm = {
//   name: '',
//   email: '',
//   phone: '',
//   role: 'patient',
//   is_active: true,
// };

// const AdminUsers = () => {
//   const { user: currentUser, refreshMe } = useAuth();
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [editing, setEditing] = useState(null);
//   const [form, setForm] = useState(emptyForm);
//   const [errors, setErrors] = useState({});
//   const [saving, setSaving] = useState(false);
//   const [adding, setAdding] = useState(false);

//   const load = useCallback(async () => {
//     try {
//       setUsers(await getUsers());
//       setError(null);
//     } catch (err) {
//       setError(err);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     let active = true;

//     getUsers()
//       .then((data) => {
//         if (active) {
//           setUsers(data);
//           setError(null);
//         }
//       })
//       .catch((err) => {
//         if (active) {
//           setError(err);
//         }
//       })
//       .finally(() => {
//         if (active) {
//           setLoading(false);
//         }
//       });

//     return () => {
//       active = false;
//     };
//   }, []);

//   const handleRefresh = () => {
//     setLoading(true);
//     load();
//   };

//   const isSelf = editing?.id === currentUser?.id;

//   const openEditor = (user) => {
//     setEditing(user);
//     setForm({
//       name: user.name ?? '',
//       email: user.email ?? '',
//       phone: user.phone ?? '',
//       role: user.role ?? 'patient',
//       is_active: Boolean(user.is_active),
//     });
//     setErrors({});
//   };

//   const closeEditor = () => {
//     setEditing(null);
//     setForm(emptyForm);
//     setErrors({});
//   };

//   const handleChange = (field) => (event) => {
//     const value =
//       event.target.type === 'checkbox' ? event.target.checked : event.target.value;
//     setForm((prev) => ({ ...prev, [field]: value }));
//     setErrors((prev) => ({ ...prev, [field]: undefined }));
//   };

//   const validate = () => {
//     const next = {};
//     const name = form.name.trim();
//     const email = form.email.trim();

//     if (name.length < 2) next.name = 'Name must be at least 2 characters';
//     else if (name.length > 100) next.name = 'Name must be at most 100 characters';

//     if (!email) next.email = 'Email is required';
//     else if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Enter a valid email address';

//     if (form.phone.length > 20) next.phone = 'Phone must be at most 20 characters';
//     if (!ROLE_OPTIONS.some((option) => option.value === form.role)) {
//       next.role = 'Choose a valid role';
//     }

//     setErrors(next);
//     return Object.keys(next).length === 0;
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     if (!validate()) return;

//     setSaving(true);
//     try {
//       const updated = await adminUpdateUser(editing.id, {
//         name: form.name.trim(),
//         email: form.email.trim().toLowerCase(),
//         phone: form.phone.trim() || null,
//         role: form.role,
//         is_active: form.is_active,
//       });
//       setUsers((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
//       if (isSelf) await refreshMe();
//       toast.success('User updated');
//       closeEditor();
//     } catch (err) {
//       toast.error(getErrorToast(err, 'the user account', 'Could not update user.'));
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <div className="card border border-base-300 bg-base-100 shadow-sm">
//       <div className="card-body gap-5 p-5">
//         <div className="flex flex-wrap items-center justify-between gap-3">
//           <div>
//             <h1 className="text-lg font-semibold text-base-content">Users</h1>
//             <p className="text-sm text-base-content/60">
//               Manage account details, roles, and access.
//             </p>
//           </div>
//           <div className="flex items-center gap-2">
//             <button
//               type="button"
//               onClick={handleRefresh}
//               disabled={loading}
//               className="btn btn-ghost btn-sm"
//             >
//               <FaSyncAlt />
//               Refresh
//             </button>
//             <button
//               type="button"
//               onClick={() => setAdding(true)}
//               className="btn btn-primary btn-sm"
//             >
//               <FaPlus />
//               Add user
//             </button>
//           </div>
//         </div>

//         {loading ? (
//           <TableSkeleton rows={6} columns={5} label="Loading users" />
//         ) : error ? (
//           <ErrorState
//             error={error}
//             context="users"
//             fallback="We could not load the user list."
//             onRetry={handleRefresh}
//             compact
//           />
//         ) : users.length === 0 ? (
//           <p className="py-10 text-center text-sm text-base-content/60">
//             No users have been registered yet.
//           </p>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="table">
//               <thead>
//                 <tr>
//                   <th>User</th>
//                   <th>Phone</th>
//                   <th>Role</th>
//                   <th>Status</th>
//                   <th />
//                 </tr>
//               </thead>
//               <tbody>
//                 {users.map((user) => (
//                   <tr key={user.id} className="hover:bg-base-200/60">
//                     <td>
//                       <div className="font-medium text-base-content">{user.name}</div>
//                       <div className="text-xs text-base-content/50">{user.email}</div>
//                     </td>
//                     <td>{user.phone || '—'}</td>
//                     <td className="capitalize">{user.role}</td>
//                     <td>
//                       <span
//                         className={`badge badge-soft rounded-full ${
//                           user.is_active ? 'badge-success' : 'badge-error'
//                         }`}
//                       >
//                         {user.is_active ? 'Active' : 'Inactive'}
//                       </span>
//                     </td>
//                     <td>
//                       <button
//                         type="button"
//                         onClick={() => openEditor(user)}
//                         className="btn btn-ghost btn-xs"
//                       >
//                         <FaEdit />
//                         Edit
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>

//       {adding && (
//         <AddUserModal
//           onClose={() => setAdding(false)}
//           onCreated={(created) => {
//             setUsers((prev) => [...prev, created]);
//             setAdding(false);
//           }}
//         />
//       )}

//       {editing && (
//         <div
//           role="dialog"
//           aria-modal="true"
//           aria-label={`Edit ${editing.name}`}
//           className="modal modal-open"
//         >
//           <div className="modal-box max-w-lg border border-base-300 bg-base-100 p-0">
//             <div className="flex items-center justify-between gap-3 border-b border-base-300 p-5">
//               <div>
//                 <p className="text-xs font-semibold uppercase tracking-wider text-base-content/50">
//                   Manage user
//                 </p>
//                 <h2 className="mt-1 text-lg font-semibold text-base-content">
//                   {editing.name}
//                 </h2>
//               </div>
//               <button
//                 type="button"
//                 onClick={closeEditor}
//                 aria-label="Close"
//                 className="btn btn-ghost btn-sm btn-square"
//               >
//                 <FaTimes />
//               </button>
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-4 p-5" noValidate>
//               <TextInput
//                 label="Name"
//                 type="text"
//                 value={form.name}
//                 onChange={handleChange('name')}
//                 autoComplete="name"
//                 error={errors.name}
//               />
//               <TextInput
//                 label="Email"
//                 type="email"
//                 value={form.email}
//                 onChange={handleChange('email')}
//                 autoComplete="email"
//                 error={errors.email}
//               />
//               <TextInput
//                 label="Phone"
//                 optional
//                 type="tel"
//                 value={form.phone}
//                 onChange={handleChange('phone')}
//                 autoComplete="tel"
//                 error={errors.phone}
//               />

//               <div className="grid gap-4 sm:grid-cols-2">
//                 <SelectInput
//                   label="Role"
//                   value={form.role}
//                   onChange={handleChange('role')}
//                   disabled={isSelf}
//                   hint={isSelf ? 'You cannot change your own role' : undefined}
//                   error={errors.role}
//                 >
//                   {ROLE_OPTIONS.map((option) => (
//                     <option key={option.value} value={option.value}>
//                       {option.label}
//                     </option>
//                   ))}
//                 </SelectInput>

//                 <div className="flex flex-col justify-center gap-2">
//                   <CheckboxField
//                     label="Active account"
//                     checked={form.is_active}
//                     onChange={handleChange('is_active')}
//                     disabled={isSelf}
//                   />
//                   {isSelf && (
//                     <p className="text-xs text-base-content/50">
//                       You cannot deactivate yourself
//                     </p>
//                   )}
//                 </div>
//               </div>

//               <div className="modal-action mt-2">
//                 <button type="button" onClick={closeEditor} className="btn btn-ghost">
//                   Cancel
//                 </button>
//                 <SubmitButton loading={saving}>Save changes</SubmitButton>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AdminUsers;

import { useCallback, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { FaTimes } from 'react-icons/fa'

import {
    PiArrowsClockwiseFill,
    PiEnvelopeFill,
    PiPencilLineFill,
    PiPhoneBold,
    PiPlus,
    PiUserBold,
    PiUsersThreeDuotone,
} from 'react-icons/pi'
import { adminUpdateUser, getUsers } from '../../api/auth'
import AddUserModal from '../../components/admin/AddUserModal'
import ErrorState from '../../components/common/ErrorState'
import { TableSkeleton } from '../../components/common/Skeletons'
import CheckboxField from '../../components/form/CheckboxField'
import useAuth from '../../hooks/useAuth'
import { getErrorToast } from '../../utils/getErrorMessage'

const ROLE_OPTIONS = [
    { value: 'patient', label: 'Patient' },
    { value: 'receptionist', label: 'Receptionist' },
    { value: 'doctor', label: 'Doctor' },
    { value: 'admin', label: 'Admin' },
]

const ROLE_BADGE = {
    admin: 'badge-secondary',
    doctor: 'badge-primary',
    receptionist: 'badge-info',
    patient: 'badge-neutral',
}

const emptyForm = {
    name: '',
    email: '',
    phone: '',
    role: 'patient',
    is_active: true,
}

const getInitials = (name) =>
    name
        ?.split(' ')
        .map((part) => part[0])
        .slice(0, 2)
        .join('')
        .toUpperCase() || 'U'

const AdminUsers = () => {
    const { user: currentUser, refreshMe } = useAuth()
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [editing, setEditing] = useState(null)
    const [form, setForm] = useState(emptyForm)
    const [errors, setErrors] = useState({})
    const [saving, setSaving] = useState(false)
    const [adding, setAdding] = useState(false)

    const load = useCallback(async () => {
        try {
            setUsers(await getUsers())
            setError(null)
        } catch (err) {
            setError(err)
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        let active = true

        getUsers()
            .then((data) => {
                if (active) {
                    setUsers(data)
                    setError(null)
                }
            })
            .catch((err) => {
                if (active) {
                    setError(err)
                }
            })
            .finally(() => {
                if (active) {
                    setLoading(false)
                }
            })

        return () => {
            active = false
        }
    }, [])

    const handleRefresh = () => {
        setLoading(true)
        load()
    }

    const isSelf = editing?.id === currentUser?.id

    const openEditor = (user) => {
        setEditing(user)
        setForm({
            name: user.name ?? '',
            email: user.email ?? '',
            phone: user.phone ?? '',
            role: user.role ?? 'patient',
            is_active: Boolean(user.is_active),
        })
        setErrors({})
    }

    const closeEditor = () => {
        setEditing(null)
        setForm(emptyForm)
        setErrors({})
    }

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
        const name = form.name.trim()
        const email = form.email.trim()

        if (name.length < 2) next.name = 'Name must be at least 2 characters'
        else if (name.length > 100)
            next.name = 'Name must be at most 100 characters'

        if (!email) next.email = 'Email is required'
        else if (!/^\S+@\S+\.\S+$/.test(email))
            next.email = 'Enter a valid email address'

        if (form.phone.length > 20)
            next.phone = 'Phone must be at most 20 characters'
        if (!ROLE_OPTIONS.some((option) => option.value === form.role)) {
            next.role = 'Choose a valid role'
        }

        setErrors(next)
        return Object.keys(next).length === 0
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        if (!validate()) return

        setSaving(true)
        try {
            const updated = await adminUpdateUser(editing.id, {
                name: form.name.trim(),
                email: form.email.trim().toLowerCase(),
                phone: form.phone.trim() || null,
                role: form.role,
                is_active: form.is_active,
            })
            setUsers((prev) =>
                prev.map((item) => (item.id === updated.id ? updated : item)),
            )
            if (isSelf) await refreshMe()
            toast.success('User updated')
            closeEditor()
        } catch (err) {
            toast.error(
                getErrorToast(
                    err,
                    'the user account',
                    'Could not update user.',
                ),
            )
        } finally {
            setSaving(false)
        }
    }

    return (
        <div className='space-y-6 font-mulish'>
            {/* Page Heading + Actions */}
            <div className='flex flex-col justify-between gap-4 sm:flex-row sm:items-end'>
                <div>
                    <p className='text-xs font-semibold uppercase tracking-wider text-primary'>
                        Access management
                    </p>
                    <h1 className='mt-1 font-outfit text-2xl font-bold tracking-tight text-base-content sm:text-3xl'>
                        Users
                    </h1>
                    <p className='mt-1 text-sm text-base-content/60'>
                        Manage account details, roles, and active status.
                    </p>
                </div>

                <div className='flex flex-wrap items-center gap-2 font-outfit'>
                    <button
                        type='button'
                        onClick={handleRefresh}
                        disabled={loading}
                        className='btn btn-ghost btn-sm rounded-xl border border-base-300 text-base-content/75 hover:border-primary/40 hover:text-primary'
                    >
                        <PiArrowsClockwiseFill
                            size={14}
                            className={`text-xs ${loading ? 'animate-spin' : ''}`}
                        />
                        Refresh
                    </button>
                    <button
                        type='button'
                        onClick={() => setAdding(true)}
                        className='btn btn-primary btn-sm rounded-xl px-4 shadow-sm shadow-primary/20'
                    >
                        <PiPlus size={14} className='text-xs' />
                        Add user
                    </button>
                </div>
            </div>

            {/* Table / Loading / Error / Empty */}
            {loading ? (
                <div className='card rounded-2xl border border-base-300/70 bg-base-100 p-5 shadow-sm'>
                    <TableSkeleton rows={6} columns={5} label='Loading users' />
                </div>
            ) : error ? (
                <ErrorState
                    error={error}
                    context='users'
                    fallback='We could not load the user list.'
                    onRetry={handleRefresh}
                    compact
                />
            ) : users.length === 0 ? (
                <div className='flex flex-col items-center justify-center gap-3 rounded-2xl border border-base-300/70 bg-base-100 py-14 text-center shadow-sm'>
                    <span className='flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-xl text-primary'>
                        <PiUsersThreeDuotone />
                    </span>
                    <p className='font-outfit text-base font-bold text-base-content'>
                        No users registered yet
                    </p>
                    <button
                        type='button'
                        onClick={() => setAdding(true)}
                        className='btn btn-primary btn-sm mt-1 rounded-xl px-5 font-outfit'
                    >
                        <PiPlus size={14} className='text-xs' />
                        Add user
                    </button>
                </div>
            ) : (
                <div className='overflow-x-auto rounded-2xl border border-base-300/70 bg-base-100 shadow-sm'>
                    <table className='table font-mulish'>
                        <thead className='bg-base-200/75 text-xs uppercase tracking-wider text-base-content/60'>
                            <tr>
                                <th className='py-3.5'>User</th>
                                <th className='py-3.5'>Phone</th>
                                <th className='py-3.5'>Role</th>
                                <th className='py-3.5'>Status</th>
                                <th className='py-3.5 text-right'>Actions</th>
                            </tr>
                        </thead>
                        <tbody className='divide-y divide-base-300/60'>
                            {users.map((user) => (
                                <tr
                                    key={user.id}
                                    className='transition-colors hover:bg-primary/5'
                                >
                                    <td>
                                        <div className='flex items-center gap-3'>
                                            <span className='flex h-9 w-9 flex-none items-center justify-center rounded-full bg-primary/15 font-outfit text-xs font-bold text-primary'>
                                                {getInitials(user.name)}
                                            </span>
                                            <div className='min-w-0'>
                                                <p className='truncate font-outfit text-sm font-semibold text-base-content'>
                                                    {user.name}
                                                </p>
                                                <p className='truncate text-xs text-base-content/55'>
                                                    {user.email}
                                                </p>
                                            </div>
                                        </div>
                                    </td>

                                    <td className='text-sm text-base-content/75'>
                                        {user.phone || '—'}
                                    </td>

                                    <td>
                                        <span
                                            className={`badge badge-soft rounded-full px-3 py-2 text-xs font-semibold capitalize ${
                                                ROLE_BADGE[user.role] ||
                                                'badge-neutral'
                                            }`}
                                        >
                                            {user.role}
                                        </span>
                                    </td>

                                    <td>
                                        <span
                                            className={`badge badge-soft gap-1.5 rounded-full px-3 py-2 text-xs font-semibold ${
                                                user.is_active
                                                    ? 'badge-success'
                                                    : 'badge-error'
                                            }`}
                                        >
                                            <span className='h-1.5 w-1.5 rounded-full bg-current' />
                                            {user.is_active
                                                ? 'Active'
                                                : 'Inactive'}
                                        </span>
                                    </td>

                                    <td className='text-right'>
                                        <button
                                            type='button'
                                            onClick={() => openEditor(user)}
                                            className='btn btn-ghost btn-xs rounded-lg font-outfit text-primary hover:bg-primary/10'
                                        >
                                            <PiPencilLineFill
                                                size={15}
                                                className='text-[11px]'
                                            />
                                            Edit
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Add User Modal */}
            {adding && (
                <AddUserModal
                    onClose={() => setAdding(false)}
                    onCreated={(created) => {
                        setUsers((prev) => [...prev, created])
                        setAdding(false)
                    }}
                />
            )}

            {/* Edit User Modal */}
            {editing && (
                <div
                    role='dialog'
                    aria-modal='true'
                    aria-label={`Edit ${editing.name}`}
                    className='modal modal-open backdrop-blur-xs'
                >
                    <div className='modal-box max-w-lg rounded-2xl border border-base-300/80 bg-base-100 p-0 shadow-2xl'>
                        <div className='flex items-center justify-between gap-3 border-b border-base-300/70 px-6 py-5'>
                            <div>
                                <p className='font-mulish text-xs font-semibold uppercase tracking-wider text-primary'>
                                    Manage user
                                </p>
                                <h2 className='mt-0.5 font-outfit text-xl font-bold text-base-content'>
                                    {editing.name}
                                </h2>
                            </div>
                            <button
                                type='button'
                                onClick={closeEditor}
                                aria-label='Close'
                                className='btn btn-ghost btn-sm btn-circle text-base-content/60 hover:text-base-content'
                            >
                                <FaTimes />
                            </button>
                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className='space-y-4 p-6 font-mulish'
                            noValidate
                        >
                            {/* Name */}
                            <div>
                                <fieldset
                                    className={`fieldset rounded-xl border px-3.5 pt-0.5 pb-2 transition-colors focus-within:border-primary ${
                                        errors.name
                                            ? 'border-error'
                                            : 'border-base-content/25'
                                    }`}
                                >
                                    <legend className='fieldset-legend px-1.5 text-xs font-medium text-base-content/70'>
                                        Name
                                    </legend>
                                    <div className='flex items-center gap-2.5'>
                                        <PiUserBold
                                            size={14}
                                            className='flex-none text-xs text-base-content/45'
                                        />
                                        <input
                                            type='text'
                                            value={form.name}
                                            onChange={handleChange('name')}
                                            autoComplete='name'
                                            className='w-full min-w-0 bg-transparent text-sm text-base-content outline-none'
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
                                    className={`fieldset rounded-xl border px-3.5 pt-0.5 pb-2 transition-colors focus-within:border-primary ${
                                        errors.email
                                            ? 'border-error'
                                            : 'border-base-content/25'
                                    }`}
                                >
                                    <legend className='fieldset-legend px-1.5 text-xs font-medium text-base-content/70'>
                                        Email
                                    </legend>
                                    <div className='flex items-center gap-2.5'>
                                        <PiEnvelopeFill
                                            size={14}
                                            className='flex-none text-xs text-base-content/45'
                                        />
                                        <input
                                            type='email'
                                            value={form.email}
                                            onChange={handleChange('email')}
                                            autoComplete='email'
                                            className='w-full min-w-0 bg-transparent text-sm text-base-content outline-none'
                                        />
                                    </div>
                                </fieldset>
                                {errors.email && (
                                    <p className='mt-1 pl-2 text-xs text-error'>
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            {/* Phone */}
                            <div>
                                <fieldset
                                    className={`fieldset rounded-xl border px-3.5 pt-0.5 pb-2 transition-colors focus-within:border-primary ${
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
                                        <PiPhoneBold
                                            size={14}
                                            className='flex-none text-xs text-base-content/45'
                                        />
                                        <input
                                            type='tel'
                                            value={form.phone}
                                            onChange={handleChange('phone')}
                                            autoComplete='tel'
                                            className='w-full min-w-0 bg-transparent text-sm text-base-content outline-none'
                                        />
                                    </div>
                                </fieldset>
                                {errors.phone && (
                                    <p className='mt-1 pl-2 text-xs text-error'>
                                        {errors.phone}
                                    </p>
                                )}
                            </div>

                            {/* Role + Active */}
                            <div className='grid gap-4 sm:grid-cols-2'>
                                <div>
                                    <fieldset
                                        className={`fieldset rounded-xl border px-3.5 pt-0.5 pb-2 transition-colors focus-within:border-primary ${
                                            errors.role
                                                ? 'border-error'
                                                : 'border-base-content/25'
                                        } ${isSelf ? 'opacity-60' : ''}`}
                                    >
                                        <legend className='fieldset-legend px-1.5 text-xs font-medium text-base-content/70'>
                                            Role
                                        </legend>
                                        <select
                                            aria-label='Role'
                                            value={form.role}
                                            onChange={handleChange('role')}
                                            disabled={isSelf}
                                            className='w-full cursor-pointer bg-transparent text-sm text-base-content outline-none disabled:cursor-not-allowed'
                                        >
                                            {ROLE_OPTIONS.map((option) => (
                                                <option
                                                    key={option.value}
                                                    value={option.value}
                                                    className='bg-base-100 text-base-content'
                                                >
                                                    {option.label}
                                                </option>
                                            ))}
                                        </select>
                                    </fieldset>
                                    {errors.role ? (
                                        <p className='mt-1 pl-2 text-xs text-error'>
                                            {errors.role}
                                        </p>
                                    ) : isSelf ? (
                                        <p className='mt-1 pl-2 text-[11px] text-base-content/50'>
                                            You cannot change your own role
                                        </p>
                                    ) : null}
                                </div>

                                <div className='flex flex-col justify-center gap-1.5 rounded-xl bg-base-200/70 px-4 py-2.5'>
                                    <CheckboxField
                                        label='Active account'
                                        checked={form.is_active}
                                        onChange={handleChange('is_active')}
                                        disabled={isSelf}
                                    />
                                    {isSelf && (
                                        <p className='text-[11px] text-base-content/50'>
                                            You cannot deactivate yourself
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className='modal-action mt-2 border-t border-base-300/70 pt-4 font-outfit'>
                                <button
                                    type='button'
                                    onClick={closeEditor}
                                    disabled={saving}
                                    className='btn btn-ghost rounded-xl'
                                >
                                    Cancel
                                </button>
                                <button
                                    type='submit'
                                    disabled={saving}
                                    className='btn btn-primary rounded-xl px-5 shadow-sm shadow-primary/20'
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
            )}
        </div>
    )
}

export default AdminUsers
