// import { useCallback, useEffect, useState } from 'react';
// import { Link, useNavigate } from 'react-router';
// import { FaEdit, FaPlus, FaStar, FaSyncAlt, FaTrash } from 'react-icons/fa';
// import toast from 'react-hot-toast';

// import { deleteDoctor, getDoctors } from '../../api/doctors';
// import AddDoctorModal from '../../components/admin/AddDoctorModal';
// import ConfirmDialog from '../../components/admin/ConfirmDialog';
// import ErrorState from '../../components/common/ErrorState';
// import { TableSkeleton } from '../../components/common/Skeletons';
// import DoctorAvatar from '../../components/doctors/DoctorAvatar';
// import { getErrorToast } from '../../utils/getErrorMessage';

// const AdminDoctors = () => {
//   const navigate = useNavigate();
//   const [adding, setAdding] = useState(false);
//   const [removing, setRemoving] = useState(null);
//   const [doctors, setDoctors] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const load = useCallback(async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       setDoctors(await getDoctors());
//     } catch (err) {
//       setError(err);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     load();
//   }, [load]);

//   const handleCreated = (doctor) => {
//     setAdding(false);
//     // Continue on the edit page to add the photo and weekly schedule
//     navigate(`/admin/doctors/${doctor.id}`);
//   };

//   const handleDelete = async () => {
//     try {
//       await deleteDoctor(removing.id);
//       setDoctors((prev) => prev.filter((item) => item.id !== removing.id));
//       toast.success(`${removing.name} deleted`);
//     } catch (err) {
//       toast.error(getErrorToast(err, 'the doctor', 'Could not delete the doctor.'));
//       throw err;
//     }
//   };

//   return (
//     <div className="card border border-base-300 bg-base-100 shadow-sm">
//       <div className="card-body gap-5 p-5">
//         <div className="flex flex-wrap items-center justify-between gap-3">
//           <div>
//             <h1 className="text-lg font-semibold text-base-content">Doctors</h1>
//             <p className="text-sm text-base-content/60">
//               Add, edit, schedule or remove doctors.
//             </p>
//           </div>
//           <div className="flex items-center gap-2">
//             <button
//               type="button"
//               onClick={load}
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
//               Add doctor
//             </button>
//           </div>
//         </div>

//         {loading ? (
//           <TableSkeleton rows={6} columns={7} label="Loading doctors" />
//         ) : error ? (
//           <ErrorState
//             error={error}
//             context="doctors"
//             fallback="We could not load the doctor list."
//             onRetry={load}
//             compact
//           />
//         ) : doctors.length === 0 ? (
//           <p className="py-10 text-center text-sm text-base-content/60">
//             No doctors have been added yet.
//           </p>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="table">
//               <thead>
//                 <tr>
//                   <th>Doctor</th>
//                   <th>Specialty</th>
//                   <th>Location</th>
//                   <th>Fee</th>
//                   <th>Rating</th>
//                   <th>Status</th>
//                   <th />
//                 </tr>
//               </thead>
//               <tbody>
//                 {doctors.map((doctor) => (
//                   <tr key={doctor.id} className="hover:bg-base-200/60">
//                     <td>
//                       <div className="flex items-center gap-3">
//                         <DoctorAvatar
//                           name={doctor.name}
//                           imageUrl={doctor.image_url}
//                           size="sm"
//                         />
//                         <div>
//                           <p className="font-medium text-base-content">
//                             {doctor.name}
//                           </p>
//                           <p className="text-xs text-base-content/50">
//                             {doctor.email}
//                           </p>
//                         </div>
//                       </div>
//                     </td>
//                     <td>{doctor.specialty || '—'}</td>
//                     <td>{doctor.location || '—'}</td>
//                     <td>৳{doctor.consultation_fee}</td>
//                     <td>
//                       <span className="inline-flex items-center gap-1">
//                         <FaStar className="text-warning" />
//                         {Number(doctor.rating ?? 0).toFixed(1)}
//                       </span>
//                     </td>
//                     <td>
//                       <span
//                         className={`badge badge-soft rounded-full ${
//                           doctor.is_available ? 'badge-success' : 'badge-error'
//                         }`}
//                       >
//                         {doctor.is_available ? 'Available' : 'Unavailable'}
//                       </span>
//                     </td>
//                     <td>
//                       <div className="flex items-center gap-1">
//                         <Link
//                           to={`/admin/doctors/${doctor.id}`}
//                           className="btn btn-ghost btn-xs"
//                         >
//                           <FaEdit />
//                           Edit
//                         </Link>
//                         <Link
//                           to={`/doctors/${doctor.id}`}
//                           className="btn btn-ghost btn-xs"
//                         >
//                           View
//                         </Link>
//                         <button
//                           type="button"
//                           onClick={() => setRemoving(doctor)}
//                           className="btn btn-ghost btn-xs text-error"
//                         >
//                           <FaTrash />
//                           Delete
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>

//       {adding && (
//         <AddDoctorModal onClose={() => setAdding(false)} onCreated={handleCreated} />
//       )}
//       {removing && (
//         <ConfirmDialog
//           title={`Delete ${removing.name}?`}
//           message="This removes the doctor's profile, login account and all of their appointments. It cannot be undone."
//           confirmLabel="Yes, delete"
//           danger
//           onConfirm={handleDelete}
//           onClose={() => setRemoving(null)}
//         />
//       )}
//     </div>
//   );
// };

// export default AdminDoctors;

import { useCallback, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router'

import {
    PiArrowsClockwiseFill,
    PiArrowSquareOut,
    PiPencilLineFill,
    PiPlus,
    PiStarFill,
    PiStethoscopeDuotone,
    PiTrashFill,
} from 'react-icons/pi'
import { deleteDoctor, getDoctors } from '../../api/doctors'
import AddDoctorModal from '../../components/admin/AddDoctorModal'
import ConfirmDialog from '../../components/admin/ConfirmDialog'
import ErrorState from '../../components/common/ErrorState'
import { TableSkeleton } from '../../components/common/Skeletons'
import DoctorAvatar from '../../components/doctors/DoctorAvatar'
import { getErrorToast } from '../../utils/getErrorMessage'

const AdminDoctors = () => {
    const navigate = useNavigate()
    const [adding, setAdding] = useState(false)
    const [removing, setRemoving] = useState(null)
    const [doctors, setDoctors] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const load = useCallback(async () => {
        setLoading(true)
        setError(null)
        try {
            setDoctors(await getDoctors())
        } catch (err) {
            setError(err)
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        load()
    }, [load])

    const handleCreated = (doctor) => {
        setAdding(false)
        // Continue on the edit page to add the photo and weekly schedule
        navigate(`/admin/doctors/${doctor.id}`)
    }

    const handleDelete = async () => {
        try {
            await deleteDoctor(removing.id)
            setDoctors((prev) => prev.filter((item) => item.id !== removing.id))
            toast.success(`${removing.name} deleted`)
        } catch (err) {
            toast.error(
                getErrorToast(
                    err,
                    'the doctor',
                    'Could not delete the doctor.',
                ),
            )
            throw err
        }
    }

    return (
        <div className='space-y-6 font-mulish'>
            {/* Page Heading + Actions */}
            <div className='flex flex-col justify-between gap-4 sm:flex-row sm:items-end'>
                <div>
                    <p className='text-xs font-semibold uppercase tracking-wider text-primary'>
                        Clinic directory
                    </p>
                    <h1 className='mt-1 font-outfit text-2xl font-bold tracking-tight text-base-content sm:text-3xl'>
                        Doctors
                    </h1>
                    <p className='mt-1 text-sm text-base-content/60'>
                        Add, edit, schedule, or remove doctors from the clinic.
                    </p>
                </div>

                <div className='flex flex-wrap items-center gap-2 font-outfit'>
                    <button
                        type='button'
                        onClick={load}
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
                        Add doctor
                    </button>
                </div>
            </div>

            {/* Table / Loading / Error / Empty */}
            {loading ? (
                <div className='card rounded-2xl border border-base-300/70 bg-base-100 p-5 shadow-sm'>
                    <TableSkeleton
                        rows={6}
                        columns={7}
                        label='Loading doctors'
                    />
                </div>
            ) : error ? (
                <ErrorState
                    error={error}
                    context='doctors'
                    fallback='We could not load the doctor list.'
                    onRetry={load}
                    compact
                />
            ) : doctors.length === 0 ? (
                <div className='flex flex-col items-center justify-center gap-3 rounded-2xl border border-base-300/70 bg-base-100 py-14 text-center shadow-sm'>
                    <span className='flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-xl text-primary'>
                        <PiStethoscopeDuotone />
                    </span>
                    <p className='font-outfit text-lg font-bold text-base-content'>
                        No doctors yet
                    </p>
                    <p className='max-w-sm text-sm text-base-content/60'>
                        Add your first doctor to start managing weekly schedules
                        and accepting patient bookings.
                    </p>
                    <button
                        type='button'
                        onClick={() => setAdding(true)}
                        className='btn btn-primary btn-sm mt-2 rounded-xl px-5 font-outfit'
                    >
                        <PiPlus size={16} className='text-xs' />
                        Add doctor
                    </button>
                </div>
            ) : (
                <div className='overflow-x-auto rounded-2xl border border-base-300/70 bg-base-100 shadow-sm'>
                    <table className='table font-mulish'>
                        <thead className='bg-base-200/75 text-xs uppercase tracking-wider text-base-content/60'>
                            <tr>
                                <th className='py-3.5'>Doctor</th>
                                <th className='py-3.5'>Specialty</th>
                                <th className='py-3.5'>Location</th>
                                <th className='py-3.5'>Fee</th>
                                <th className='py-3.5'>Rating</th>
                                <th className='py-3.5'>Status</th>
                                <th className='py-3.5 text-right'>Actions</th>
                            </tr>
                        </thead>
                        <tbody className='divide-y divide-base-300/60'>
                            {doctors.map((doctor) => (
                                <tr
                                    key={doctor.id}
                                    className='transition-colors hover:bg-primary/5'
                                >
                                    <td>
                                        <div className='flex items-center gap-3'>
                                            <DoctorAvatar
                                                name={doctor.name}
                                                imageUrl={doctor.image_url}
                                                size='sm'
                                            />
                                            <div className='min-w-0'>
                                                <p className='truncate font-outfit text-sm font-semibold text-base-content'>
                                                    {doctor.name}
                                                </p>
                                                <p className='truncate text-xs text-base-content/55'>
                                                    {doctor.email}
                                                </p>
                                            </div>
                                        </div>
                                    </td>

                                    <td>
                                        {doctor.specialty ? (
                                            <span className='badge badge-soft badge-primary rounded-full px-2.5 py-2 text-xs font-semibold'>
                                                {doctor.specialty}
                                            </span>
                                        ) : (
                                            <span className='text-base-content/40'>
                                                —
                                            </span>
                                        )}
                                    </td>

                                    <td className='text-sm text-base-content/75'>
                                        {doctor.location || '—'}
                                    </td>

                                    <td className='font-outfit font-semibold text-base-content'>
                                        ৳{doctor.consultation_fee}
                                    </td>

                                    <td>
                                        <span className='inline-flex items-center gap-1.5 font-outfit text-sm font-semibold text-base-content'>
                                            <PiStarFill
                                                size={12}
                                                className='text-xs text-warning'
                                            />
                                            {Number(doctor.rating ?? 0).toFixed(
                                                1,
                                            )}
                                        </span>
                                    </td>

                                    <td>
                                        <span
                                            className={`badge badge-soft gap-1.5 rounded-full px-3 py-2 text-xs font-semibold ${
                                                doctor.is_available
                                                    ? 'badge-success'
                                                    : 'badge-error'
                                            }`}
                                        >
                                            <span className='h-1.5 w-1.5 rounded-full bg-current' />
                                            {doctor.is_available
                                                ? 'Available'
                                                : 'Unavailable'}
                                        </span>
                                    </td>

                                    <td>
                                        <div className='flex items-center justify-end gap-1 font-outfit'>
                                            <Link
                                                to={`/admin/doctors/${doctor.id}`}
                                                className='btn btn-ghost btn-xs rounded-lg text-primary hover:bg-primary/10'
                                            >
                                                <PiPencilLineFill
                                                    size={15}
                                                    className='text-[11px]'
                                                />
                                                Edit
                                            </Link>
                                            <Link
                                                to={`/doctors/${doctor.id}`}
                                                className='btn btn-ghost btn-xs rounded-lg text-base-content/70 hover:bg-base-200'
                                            >
                                                <PiArrowSquareOut
                                                    size={15}
                                                    className='text-[10px]'
                                                />
                                                View
                                            </Link>
                                            <button
                                                type='button'
                                                onClick={() =>
                                                    setRemoving(doctor)
                                                }
                                                className='btn btn-ghost btn-xs rounded-lg text-error hover:bg-error/10'
                                            >
                                                <PiTrashFill
                                                    size={15}
                                                    className='text-[10px]'
                                                />
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Modals */}
            {adding && (
                <AddDoctorModal
                    onClose={() => setAdding(false)}
                    onCreated={handleCreated}
                />
            )}
            {removing && (
                <ConfirmDialog
                    title={`Delete ${removing.name}?`}
                    message="This removes the doctor's profile, login account and all of their appointments. It cannot be undone."
                    confirmLabel='Yes, delete'
                    danger
                    onConfirm={handleDelete}
                    onClose={() => setRemoving(null)}
                />
            )}
        </div>
    )
}

export default AdminDoctors
