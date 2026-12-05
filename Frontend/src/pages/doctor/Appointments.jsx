// import { useMemo, useState } from 'react';
// import { FaEdit, FaSyncAlt, FaTimes } from 'react-icons/fa';
// import toast from 'react-hot-toast';

// import ErrorState from '../../components/common/ErrorState';
// import { TableSkeleton } from '../../components/common/Skeletons';
// import SelectInput from '../../components/form/SelectInput';
// import SubmitButton from '../../components/form/SubmitButton';
// import TextArea from '../../components/form/TextArea';
// import useDoctorDashboard from '../../hooks/useDoctorDashboard';
// import { STATUS_OPTIONS } from '../../utils/constants';
// import { formatDate, formatTimeRange } from '../../utils/formatDate';
// import { getErrorToast } from '../../utils/getErrorMessage';

// const TABS = [
//   { value: 'all', label: 'All' },
//   ...STATUS_OPTIONS,
// ];

// const Appointments = () => {
//   const { appointments, loading, error, reload, updateStatus } =
//     useDoctorDashboard();
//   const [tab, setTab] = useState('all');
//   const [savingId, setSavingId] = useState(null);
//   const [prescriptionFor, setPrescriptionFor] = useState(null);
//   const [notes, setNotes] = useState('');
//   const [savingNotes, setSavingNotes] = useState(false);

//   const visible = useMemo(
//     () =>
//       tab === 'all'
//         ? appointments
//         : appointments.filter((item) => item.status === tab),
//     [appointments, tab]
//   );

//   const handleStatusChange = async (appointment, status) => {
//     if (status === appointment.status) return;
//     setSavingId(appointment.id);
//     try {
//       await updateStatus(appointment.id, status);
//       toast.success(`Appointment #${appointment.id} updated`);
//     } catch (err) {
//       toast.error(getErrorToast(err, 'the appointment status', 'Could not update the status.'));
//     } finally {
//       setSavingId(null);
//     }
//   };

//   const openPrescription = (appointment) => {
//     setPrescriptionFor(appointment);
//     setNotes(appointment.prescription_notes || '');
//   };

//   const closePrescription = () => {
//     setPrescriptionFor(null);
//     setNotes('');
//   };

//   const handleSavePrescription = async (event) => {
//     event.preventDefault();
//     setSavingNotes(true);
//     try {
//       await updateStatus(
//         prescriptionFor.id,
//         prescriptionFor.status,
//         notes.trim() || null
//       );
//       toast.success('Prescription saved');
//       closePrescription();
//     } catch (err) {
//       toast.error(getErrorToast(err, 'the prescription', 'Could not save the prescription.'));
//     } finally {
//       setSavingNotes(false);
//     }
//   };

//   return (
//     <div className="card border border-base-300 bg-base-100 shadow-sm">
//       <div className="card-body gap-5 p-5">
//         <div className="flex flex-wrap items-center justify-between gap-3">
//           <div>
//             <h1 className="text-lg font-semibold text-base-content">Appointments</h1>
//             <p className="text-sm text-base-content/60">
//               Review bookings and update their status.
//             </p>
//           </div>
//           <button
//             type="button"
//             onClick={reload}
//             disabled={loading}
//             className="btn btn-ghost btn-sm"
//           >
//             <FaSyncAlt />
//             Refresh
//           </button>
//         </div>

//         <div role="tablist" className="tabs tabs-bordered overflow-x-auto">
//           {TABS.map((item) => (
//             <button
//               key={item.value}
//               type="button"
//               role="tab"
//               aria-selected={tab === item.value}
//               onClick={() => setTab(item.value)}
//               className={`tab whitespace-nowrap ${tab === item.value ? 'tab-active' : ''}`}
//             >
//               {item.label}
//             </button>
//           ))}
//         </div>

//         {loading ? (
//           <TableSkeleton rows={5} columns={5} label="Loading appointments" />
//         ) : error ? (
//           <ErrorState
//             error={error}
//             context="your appointments"
//             fallback="We could not load the appointment list."
//             onRetry={reload}
//             compact
//           />
//         ) : visible.length === 0 ? (
//           <p className="py-10 text-center text-sm text-base-content/60">
//             No appointments in this view.
//           </p>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="table">
//               <thead>
//                 <tr>
//                   <th>Patient</th>
//                   <th>Date &amp; time</th>
//                   <th>Notes</th>
//                   <th>Status</th>
//                   <th>Prescription</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {visible.map((item) => (
//                   <tr key={item.id} className="hover:bg-base-200/60">
//                     <td>
//                       <p className="font-medium text-base-content">
//                         {item.patient?.name || `Patient #${item.patient_id}`}
//                       </p>
//                       {item.patient?.phone && (
//                         <p className="text-xs text-base-content/50">
//                           {item.patient.phone}
//                         </p>
//                       )}
//                     </td>
//                     <td className="whitespace-nowrap">
//                       <p>{formatDate(item.appointment_date)}</p>
//                       <p className="text-xs text-base-content/50">
//                         {formatTimeRange(item.start_time, item.end_time)}
//                       </p>
//                     </td>
//                     <td className="max-w-xs text-sm text-base-content/60">
//                       <span className="line-clamp-1">{item.notes || '—'}</span>
//                     </td>
//                     <td>
//                       <SelectInput
//                         aria-label={`Status for appointment ${item.id}`}
//                         value={item.status}
//                         disabled={savingId === item.id}
//                         onChange={(event) =>
//                           handleStatusChange(item, event.target.value)
//                         }
//                         containerClassName="w-40"
//                         className="select-sm"
//                       >
//                         {STATUS_OPTIONS.map((option) => (
//                           <option key={option.value} value={option.value}>
//                             {option.label}
//                           </option>
//                         ))}
//                       </SelectInput>
//                     </td>
//                     <td>
//                       <div className="flex items-center gap-2">
//                         {item.prescription_notes && (
//                           <span className="badge badge-soft badge-success rounded-full">
//                             Saved
//                           </span>
//                         )}
//                         <button
//                           type="button"
//                           onClick={() => openPrescription(item)}
//                           className="btn btn-ghost btn-xs"
//                         >
//                           <FaEdit />
//                           {item.prescription_notes ? 'Edit' : 'Add'}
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

//       {prescriptionFor && (
//         <div
//           role="dialog"
//           aria-modal="true"
//           aria-label={`Prescription for appointment ${prescriptionFor.id}`}
//           className="modal modal-open"
//         >
//           <div className="modal-box max-w-lg border border-base-300 bg-base-100 p-0">
//             <div className="flex items-center justify-between gap-3 border-b border-base-300 p-5">
//               <div>
//                 <p className="text-xs font-semibold uppercase tracking-wider text-base-content/50">
//                   Appointment #{prescriptionFor.id}
//                 </p>
//                 <h2 className="mt-1 text-lg font-semibold text-base-content">
//                   Prescription notes
//                 </h2>
//               </div>
//               <button
//                 type="button"
//                 onClick={closePrescription}
//                 aria-label="Close"
//                 className="btn btn-ghost btn-sm btn-square"
//               >
//                 <FaTimes />
//               </button>
//             </div>

//             <form onSubmit={handleSavePrescription} className="space-y-4 p-5">
//               <p className="text-sm text-base-content/60">
//                 For {prescriptionFor.patient?.name || `patient #${prescriptionFor.patient_id}`}{' '}
//                 on {formatDate(prescriptionFor.appointment_date)}.
//               </p>
//               <TextArea
//                 label="Notes"
//                 optional
//                 rows={5}
//                 value={notes}
//                 onChange={(event) => setNotes(event.target.value)}
//                 placeholder="Diagnosis, advice, medication..."
//               />
//               <div className="modal-action mt-2">
//                 <button type="button" onClick={closePrescription} className="btn btn-ghost">
//                   Cancel
//                 </button>
//                 <SubmitButton loading={savingNotes}>Save</SubmitButton>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Appointments;

import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'

import {
    PiArrowsClockwiseFill,
    PiCalendarDotsFill,
    PiCalendarXFill,
    PiClockFill,
    PiPencilLineDuotone,
    PiPillFill,
    PiXBold,
} from 'react-icons/pi'
import ErrorState from '../../components/common/ErrorState'
import { TableSkeleton } from '../../components/common/Skeletons'
import useDoctorDashboard from '../../hooks/useDoctorDashboard'
import { STATUS_OPTIONS } from '../../utils/constants'
import { formatDate, formatTimeRange } from '../../utils/formatDate'
import { getErrorToast } from '../../utils/getErrorMessage'

const TABS = [{ value: 'all', label: 'All' }, ...STATUS_OPTIONS]

const initialsOf = (name = '') =>
    name
        .split(' ')
        .map((part) => part[0])
        .slice(0, 2)
        .join('')
        .toUpperCase() || 'P'

const Appointments = () => {
    const { appointments, loading, error, reload, updateStatus } =
        useDoctorDashboard()
    const [tab, setTab] = useState('all')
    const [savingId, setSavingId] = useState(null)
    const [prescriptionFor, setPrescriptionFor] = useState(null)
    const [notes, setNotes] = useState('')
    const [savingNotes, setSavingNotes] = useState(false)

    const counts = useMemo(() => {
        const map = { all: appointments.length }
        STATUS_OPTIONS.forEach((opt) => {
            map[opt.value] = appointments.filter(
                (item) => item.status === opt.value,
            ).length
        })
        return map
    }, [appointments])

    const visible = useMemo(
        () =>
            tab === 'all'
                ? appointments
                : appointments.filter((item) => item.status === tab),
        [appointments, tab],
    )

    const handleStatusChange = async (appointment, status) => {
        if (status === appointment.status) return
        setSavingId(appointment.id)
        try {
            await updateStatus(appointment.id, status)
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

    const openPrescription = (appointment) => {
        setPrescriptionFor(appointment)
        setNotes(appointment.prescription_notes || '')
    }

    const closePrescription = () => {
        setPrescriptionFor(null)
        setNotes('')
    }

    const handleSavePrescription = async (event) => {
        event.preventDefault()
        setSavingNotes(true)
        try {
            await updateStatus(
                prescriptionFor.id,
                prescriptionFor.status,
                notes.trim() || null,
            )
            toast.success('Prescription saved')
            closePrescription()
        } catch (err) {
            toast.error(
                getErrorToast(
                    err,
                    'the prescription',
                    'Could not save the prescription.',
                ),
            )
        } finally {
            setSavingNotes(false)
        }
    }

    return (
        <div className='space-y-6 font-mulish'>
            {/* Page Heading + Refresh */}
            <div className='flex flex-col justify-between gap-4 sm:flex-row sm:items-end'>
                <div>
                    <p className='text-xs font-semibold uppercase tracking-wider text-primary'>
                        Patient visits
                    </p>
                    <h1 className='mt-1 font-outfit text-2xl font-bold tracking-tight text-base-content sm:text-3xl'>
                        Appointments
                    </h1>
                    <p className='mt-1 text-sm text-base-content/60'>
                        Review bookings, update visit statuses, and add
                        prescription notes.
                    </p>
                </div>

                <button
                    type='button'
                    onClick={reload}
                    disabled={loading}
                    className='btn btn-ghost btn-sm self-start rounded-xl border border-base-300 font-outfit text-base-content/75 hover:border-primary/40 hover:text-primary sm:self-auto'
                >
                    <PiArrowsClockwiseFill
                        size={14}
                        className={`text-xs ${loading ? 'animate-spin' : ''}`}
                    />
                    Refresh
                </button>
            </div>

            {/* Pill Filter Tabs with Counts */}
            <div className='overflow-x-auto pb-1'>
                <div
                    role='tablist'
                    className='inline-flex items-center gap-1.5 rounded-2xl border border-base-300/70 bg-base-100 p-1.5 shadow-sm'
                >
                    {TABS.map((item) => {
                        const active = tab === item.value
                        return (
                            <button
                                key={item.value}
                                type='button'
                                role='tab'
                                aria-selected={active}
                                onClick={() => setTab(item.value)}
                                className={`flex items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2 font-outfit text-xs font-semibold transition-all duration-200 sm:text-sm ${
                                    active
                                        ? 'bg-primary text-primary-content shadow-sm'
                                        : 'text-base-content/70 hover:bg-base-200 hover:text-base-content'
                                }`}
                            >
                                <span>{item.label}</span>
                                <span
                                    className={`rounded-full px-2 py-0.5 font-mulish text-[11px] font-bold ${
                                        active
                                            ? 'bg-white/20 text-primary-content'
                                            : 'bg-base-200 text-base-content/60'
                                    }`}
                                >
                                    {counts[item.value] ?? 0}
                                </span>
                            </button>
                        )
                    })}
                </div>
            </div>

            {/* Table / Loading / Error / Empty */}
            {loading ? (
                <div className='card rounded-2xl border border-base-300/70 bg-base-100 p-5 shadow-sm'>
                    <TableSkeleton
                        rows={5}
                        columns={5}
                        label='Loading appointments'
                    />
                </div>
            ) : error ? (
                <ErrorState
                    error={error}
                    context='your appointments'
                    fallback='We could not load the appointment list.'
                    onRetry={reload}
                    compact
                />
            ) : visible.length === 0 ? (
                <div className='flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-base-300/70 bg-base-100 py-14 text-center shadow-sm'>
                    <span className='flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-lg text-primary'>
                        <PiCalendarXFill size={24} />
                    </span>
                    <p className='font-outfit text-base font-bold text-base-content'>
                        No appointments in this view
                    </p>
                    <p className='text-xs text-base-content/55'>
                        Try switching tabs to see your other bookings.
                    </p>
                </div>
            ) : (
                <div className='overflow-x-auto rounded-2xl border border-base-300/70 bg-base-100 shadow-sm'>
                    <table className='table font-mulish'>
                        <thead className='bg-base-200/75 text-xs uppercase tracking-wider text-base-content/60'>
                            <tr>
                                <th className='py-3.5'>Patient</th>
                                <th className='py-3.5'>Date &amp; time</th>
                                <th className='py-3.5'>Notes</th>
                                <th className='py-3.5'>Status</th>
                                <th className='py-3.5'>Prescription</th>
                            </tr>
                        </thead>
                        <tbody className='divide-y divide-base-300/60'>
                            {visible.map((item) => {
                                const isSaving = savingId === item.id
                                return (
                                    <tr
                                        key={item.id}
                                        className='transition-colors hover:bg-primary/5'
                                    >
                                        <td>
                                            <div className='flex items-center gap-3'>
                                                <span className='flex h-9 w-9 flex-none items-center justify-center rounded-full bg-primary/15 font-outfit text-xs font-bold text-primary'>
                                                    {initialsOf(
                                                        item.patient?.name,
                                                    )}
                                                </span>
                                                <div className='min-w-0'>
                                                    <p className='truncate font-outfit text-sm font-semibold text-base-content'>
                                                        {item.patient?.name ||
                                                            `Patient #${item.patient_id}`}
                                                    </p>
                                                    {item.patient?.phone && (
                                                        <p className='text-xs text-base-content/55'>
                                                            {item.patient.phone}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </td>

                                        <td className='whitespace-nowrap'>
                                            <p className='inline-flex items-center gap-1.5 text-sm font-medium text-base-content'>
                                                <PiCalendarDotsFill
                                                    size={15}
                                                    className='text-xs text-primary'
                                                />
                                                {formatDate(
                                                    item.appointment_date,
                                                )}
                                            </p>
                                            <p className='mt-0.5 flex items-center gap-1.5 text-xs text-base-content/55'>
                                                <PiClockFill
                                                    size={15}
                                                    className='text-[11px] text-base-content/40'
                                                />
                                                {formatTimeRange(
                                                    item.start_time,
                                                    item.end_time,
                                                )}
                                            </p>
                                        </td>

                                        <td className='max-w-xs text-sm text-base-content/70'>
                                            <span className='line-clamp-1'>
                                                {item.notes || '—'}
                                            </span>
                                        </td>

                                        <td>
                                            <div className='flex items-center gap-2'>
                                                <select
                                                    aria-label={`Status for appointment ${item.id}`}
                                                    value={item.status}
                                                    disabled={isSaving}
                                                    onChange={(event) =>
                                                        handleStatusChange(
                                                            item,
                                                            event.target.value,
                                                        )
                                                    }
                                                    className='select select-sm w-40 rounded-xl border-base-300 bg-base-200/70 text-xs font-medium focus:border-primary focus:outline-none'
                                                >
                                                    {STATUS_OPTIONS.map(
                                                        (option) => (
                                                            <option
                                                                key={
                                                                    option.value
                                                                }
                                                                value={
                                                                    option.value
                                                                }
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
                                        </td>

                                        <td>
                                            <div className='flex items-center gap-2'>
                                                {item.prescription_notes && (
                                                    <span className='badge badge-soft badge-success gap-1 rounded-full px-2.5 py-2 text-xs font-semibold'>
                                                        <span className='h-1.5 w-1.5 rounded-full bg-current' />
                                                        Saved
                                                    </span>
                                                )}
                                                <button
                                                    type='button'
                                                    onClick={() =>
                                                        openPrescription(item)
                                                    }
                                                    className='btn btn-ghost btn-xs rounded-lg font-outfit text-primary hover:bg-primary/10'
                                                >
                                                    <PiPencilLineDuotone
                                                        size={14}
                                                        className='text-[11px]'
                                                    />
                                                    {item.prescription_notes
                                                        ? 'Edit'
                                                        : 'Add'}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Prescription Notes Modal */}
            {prescriptionFor && (
                <div
                    role='dialog'
                    aria-modal='true'
                    aria-label={`Prescription for appointment ${prescriptionFor.id}`}
                    className='modal modal-open backdrop-blur-xs'
                >
                    <div className='modal-box max-w-lg rounded-2xl border border-base-300/80 bg-base-100 p-0 shadow-2xl'>
                        <div className='flex items-center justify-between gap-3 border-b border-base-300/70 px-6 py-5'>
                            <div className='flex items-center gap-3'>
                                <span className='flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary'>
                                    <PiPillFill size={22} />
                                </span>
                                <div>
                                    <p className='text-xs font-semibold uppercase tracking-wider text-primary'>
                                        Appointment #{prescriptionFor.id}
                                    </p>
                                    <h2 className='font-outfit text-lg font-bold text-base-content'>
                                        Prescription notes
                                    </h2>
                                </div>
                            </div>
                            <button
                                type='button'
                                onClick={closePrescription}
                                aria-label='Close'
                                className='btn btn-ghost btn-sm btn-square text-base-content/60 hover:text-base-content'
                            >
                                <PiXBold size={16} />
                            </button>
                        </div>

                        <form
                            onSubmit={handleSavePrescription}
                            className='space-y-4 p-6 font-mulish'
                        >
                            <p className='rounded-xl bg-base-200/75 px-4 py-2.5 text-sm text-base-content/75'>
                                For{' '}
                                <strong className='font-outfit text-base-content'>
                                    {prescriptionFor.patient?.name ||
                                        `patient #${prescriptionFor.patient_id}`}
                                </strong>{' '}
                                on{' '}
                                {formatDate(prescriptionFor.appointment_date)}.
                            </p>

                            <fieldset className='fieldset rounded-xl border border-base-content/25 px-4 pt-0.5 pb-3 transition-colors focus-within:border-primary'>
                                <legend className='fieldset-legend px-1.5 text-xs font-medium text-base-content/70'>
                                    Notes{' '}
                                    <span className='font-normal text-base-content/45'>
                                        (optional)
                                    </span>
                                </legend>
                                <textarea
                                    rows={5}
                                    value={notes}
                                    onChange={(event) =>
                                        setNotes(event.target.value)
                                    }
                                    placeholder='Diagnosis, advice, medication...'
                                    className='w-full resize-none bg-transparent text-sm leading-6 text-base-content outline-none placeholder:text-base-content/40'
                                />
                            </fieldset>

                            <div className='modal-action mt-2 border-t border-base-300/70 pt-4 font-outfit'>
                                <button
                                    type='button'
                                    onClick={closePrescription}
                                    disabled={savingNotes}
                                    className='btn btn-ghost rounded-xl'
                                >
                                    Cancel
                                </button>
                                <button
                                    type='submit'
                                    disabled={savingNotes}
                                    className='btn btn-primary rounded-xl px-5 shadow-sm shadow-primary/20'
                                >
                                    {savingNotes ? (
                                        <span className='loading loading-spinner loading-sm' />
                                    ) : (
                                        'Save prescription'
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

export default Appointments
