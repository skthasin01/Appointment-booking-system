// import { useState } from 'react';
// import toast from 'react-hot-toast';

// import AppointmentStatusBadge from './AppointmentStatusBadge';
// import { STATUS_OPTIONS } from '../../utils/constants';
// import { formatDate, formatTimeRange } from '../../utils/formatDate';
// import { getErrorToast } from '../../utils/getErrorMessage';

// /**
//  * Admin table of appointments. Pass `onStatusChange(id, status)` to make the
//  * status editable; otherwise a read-only badge is shown.
//  */
// const AppointmentTable = ({
//   appointments,
//   usersById,
//   doctorsById,
//   onStatusChange,
//   onReschedule,
//   onNotes,
//   onCancel,
// }) => {
//   const [savingId, setSavingId] = useState(null);
//   const hasActions = Boolean(onReschedule || onNotes || onCancel);

//   const handleChange = async (appointment, status) => {
//     if (status === appointment.status) return;
//     setSavingId(appointment.id);
//     try {
//       await onStatusChange(appointment.id, status);
//       toast.success(`Appointment #${appointment.id} updated`);
//     } catch (err) {
//       toast.error(getErrorToast(err, 'the appointment status', 'Could not update the status.'));
//     } finally {
//       setSavingId(null);
//     }
//   };

//   if (!appointments.length) {
//     return (
//       <p className="py-10 text-center text-sm text-base-content/60">
//         No appointments to show.
//       </p>
//     );
//   }

//   return (
//     <div className="overflow-x-auto">
//       <table className="table">
//         <thead>
//           <tr>
//             <th>#</th>
//             <th>Patient</th>
//             <th>Doctor</th>
//             <th>Date &amp; time</th>
//             <th>Status</th>
//             {hasActions && <th />}
//           </tr>
//         </thead>
//         <tbody>
//           {appointments.map((item) => {
//             const patient = usersById[item.patient_id];
//             const doctor = doctorsById[item.doctor_id];
//             return (
//               <tr key={item.id} className="hover:bg-base-200/60">
//                 <td className="text-base-content/50">{item.id}</td>
//                 <td>
//                   <p className="font-medium text-base-content">
//                     {patient?.name || `Patient #${item.patient_id}`}
//                   </p>
//                   {patient?.email && (
//                     <p className="text-xs text-base-content/50">{patient.email}</p>
//                   )}
//                 </td>
//                 <td>
//                   <p className="font-medium text-base-content">
//                     {doctor?.name || `Doctor #${item.doctor_id}`}
//                   </p>
//                   {doctor?.specialty && (
//                     <p className="text-xs text-base-content/50">{doctor.specialty}</p>
//                   )}
//                 </td>
//                 <td className="whitespace-nowrap">
//                   <p>{formatDate(item.appointment_date)}</p>
//                   <p className="text-xs text-base-content/50">
//                     {formatTimeRange(item.start_time, item.end_time)}
//                   </p>
//                 </td>
//                 <td>
//                   {onStatusChange ? (
//                     <select
//                       aria-label={`Status for appointment ${item.id}`}
//                       value={item.status}
//                       disabled={savingId === item.id}
//                       onChange={(event) => handleChange(item, event.target.value)}
//                       className="select select-sm w-40 bg-base-200"
//                     >
//                       {STATUS_OPTIONS.map((option) => (
//                         <option key={option.value} value={option.value}>
//                           {option.label}
//                         </option>
//                       ))}
//                     </select>
//                   ) : (
//                     <AppointmentStatusBadge status={item.status} />
//                   )}
//                 </td>
//                 {hasActions && (
//                   <td>
//                     <div className="flex flex-wrap items-center justify-end gap-1">
//                       {onNotes && (
//                         <button
//                           type="button"
//                           onClick={() => onNotes(item)}
//                           className="btn btn-ghost btn-xs"
//                         >
//                           Notes
//                         </button>
//                       )}
//                       {onReschedule && item.status === 'confirmed' && (
//                         <button
//                           type="button"
//                           onClick={() => onReschedule(item)}
//                           className="btn btn-ghost btn-xs"
//                         >
//                           Reschedule
//                         </button>
//                       )}
//                       {onCancel &&
//                         item.status !== 'cancelled' &&
//                         item.status !== 'completed' && (
//                           <button
//                             type="button"
//                             onClick={() => onCancel(item)}
//                             className="btn btn-ghost btn-xs text-error"
//                           >
//                             Cancel
//                           </button>
//                         )}
//                     </div>
//                   </td>
//                 )}
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default AppointmentTable;

import { useState } from 'react'
import toast from 'react-hot-toast'

import { PiCalendarDots, PiClockFill, PiNotepadFill } from 'react-icons/pi'
import { STATUS_OPTIONS } from '../../utils/constants'
import { formatDate, formatTimeRange } from '../../utils/formatDate'
import { getErrorToast } from '../../utils/getErrorMessage'
import AppointmentStatusBadge from './AppointmentStatusBadge'

/**
 * Admin table of appointments. Pass `onStatusChange(id, status)` to make the
 * status editable; otherwise a read-only badge is shown.
 */
const AppointmentTable = ({
    appointments,
    usersById,
    doctorsById,
    onStatusChange,
    onReschedule,
    onNotes,
    onCancel,
}) => {
    const [savingId, setSavingId] = useState(null)
    const hasActions = Boolean(onReschedule || onNotes || onCancel)

    const handleChange = async (appointment, status) => {
        if (status === appointment.status) return
        setSavingId(appointment.id)
        try {
            await onStatusChange(appointment.id, status)
            toast.success(`Appointment #${appointment.id} updated`)
        } catch (err) {
            toast.error(
                getErrorToast(
                    err,
                    'the appointment status',
                    'Could not update the status.',
                ),
            )
        } finally {
            setSavingId(null)
        }
    }

    if (!appointments.length) {
        return (
            <div className='flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-base-300/70 bg-base-100 py-14 text-center font-mulish'>
                <span className='flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-lg text-primary'>
                    <PiCalendarDots />
                </span>
                <p className='font-outfit text-base font-bold text-base-content'>
                    No appointments found
                </p>
                <p className='text-xs text-base-content/55'>
                    Appointments matching your view will appear here.
                </p>
            </div>
        )
    }

    return (
        <div className='overflow-x-auto rounded-2xl border border-base-300/70 bg-base-100 shadow-sm'>
            <table className='table font-mulish'>
                <thead className='bg-base-200/75 text-xs uppercase tracking-wider text-base-content/60'>
                    <tr>
                        <th className='py-3.5'>#</th>
                        <th className='py-3.5'>Patient</th>
                        <th className='py-3.5'>Doctor</th>
                        <th className='py-3.5'>Date &amp; time</th>
                        <th className='py-3.5'>Status</th>
                        {hasActions && (
                            <th className='py-3.5 text-right'>Actions</th>
                        )}
                    </tr>
                </thead>
                <tbody className='divide-y divide-base-300/60'>
                    {appointments.map((item) => {
                        const patient =
                            usersById?.[item.patient_id] || item.patient
                        const doctor =
                            doctorsById?.[item.doctor_id] || item.doctor
                        const isSaving = savingId === item.id

                        return (
                            <tr
                                key={item.id}
                                className='transition-colors hover:bg-primary/5'
                            >
                                <td className='font-outfit text-xs font-semibold text-base-content/50'>
                                    #{item.id}
                                </td>

                                <td>
                                    <p className='font-outfit text-sm font-semibold text-base-content'>
                                        {patient?.name ||
                                            `Patient #${item.patient_id}`}
                                    </p>
                                    {patient?.email && (
                                        <p className='text-xs text-base-content/55'>
                                            {patient.email}
                                        </p>
                                    )}
                                </td>

                                <td>
                                    <p className='font-outfit text-sm font-semibold text-base-content'>
                                        {doctor?.name ||
                                            `Doctor #${item.doctor_id}`}
                                    </p>
                                    {doctor?.specialty && (
                                        <span className='badge badge-soft badge-primary badge-xs mt-1 rounded-full font-medium'>
                                            {doctor.specialty}
                                        </span>
                                    )}
                                </td>

                                <td className='whitespace-nowrap'>
                                    <p className='inline-flex items-center gap-1.5 text-sm font-medium text-base-content'>
                                        <PiCalendarDots
                                            size={14}
                                            className='text-xs text-primary'
                                        />
                                        {formatDate(item.appointment_date)}
                                    </p>
                                    <p className='mt-0.5 flex items-center gap-1.5 text-xs text-base-content/55'>
                                        <PiClockFill
                                            size={14}
                                            className='text-[11px] text-base-content/40'
                                        />
                                        {formatTimeRange(
                                            item.start_time,
                                            item.end_time,
                                        )}
                                    </p>
                                </td>

                                <td>
                                    {onStatusChange ? (
                                        <div className='flex items-center gap-2'>
                                            <select
                                                aria-label={`Status for appointment ${item.id}`}
                                                value={item.status}
                                                disabled={isSaving}
                                                onChange={(event) =>
                                                    handleChange(
                                                        item,
                                                        event.target.value,
                                                    )
                                                }
                                                className='select select-sm w-40 rounded-xl border-base-300 bg-base-200/70 text-xs font-medium focus:border-primary focus:outline-none'
                                            >
                                                {STATUS_OPTIONS.map(
                                                    (option) => (
                                                        <option
                                                            key={option.value}
                                                            value={option.value}
                                                        >
                                                            {option.label}
                                                        </option>
                                                    ),
                                                )}
                                            </select>
                                            {isSaving && (
                                                <span className='loading loading-spinner loading-xs text-primary' />
                                            )}
                                        </div>
                                    ) : (
                                        <AppointmentStatusBadge
                                            status={item.status}
                                        />
                                    )}
                                </td>

                                {hasActions && (
                                    <td>
                                        <div className='flex flex-wrap items-center justify-end gap-1.5 font-outfit'>
                                            {onNotes && (
                                                <button
                                                    type='button'
                                                    onClick={() =>
                                                        onNotes(item)
                                                    }
                                                    className='btn btn-ghost btn-xs rounded-lg text-base-content/75 hover:bg-base-200 hover:text-primary'
                                                >
                                                    <PiNotepadFill
                                                        size={14}
                                                        className='text-[11px]'
                                                    />
                                                    Notes
                                                </button>
                                            )}
                                            {onReschedule &&
                                                item.status === 'confirmed' && (
                                                    <button
                                                        type='button'
                                                        onClick={() =>
                                                            onReschedule(item)
                                                        }
                                                        className='btn btn-ghost btn-xs rounded-lg text-primary hover:bg-primary/10'
                                                    >
                                                        Reschedule
                                                    </button>
                                                )}
                                            {onCancel &&
                                                item.status !== 'cancelled' &&
                                                item.status !== 'completed' && (
                                                    <button
                                                        type='button'
                                                        onClick={() =>
                                                            onCancel(item)
                                                        }
                                                        className='btn btn-ghost btn-xs rounded-lg text-error hover:bg-error/10'
                                                    >
                                                        Cancel
                                                    </button>
                                                )}
                                        </div>
                                    </td>
                                )}
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}

export default AppointmentTable
