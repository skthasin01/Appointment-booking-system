// import { useEffect, useMemo, useState } from 'react';
// import { FaSyncAlt } from 'react-icons/fa';
// import toast from 'react-hot-toast';

// import ErrorState from '../../components/common/ErrorState';
// import { ScheduleSkeleton } from '../../components/common/Skeletons';
// import CheckboxField from '../../components/form/CheckboxField';
// import SelectInput from '../../components/form/SelectInput';
// import SubmitButton from '../../components/form/SubmitButton';
// import TextInput from '../../components/form/TextInput';
// import useDoctorProfile from '../../hooks/useDoctorProfile';
// import { getDoctorSchedule, replaceDoctorSchedule } from '../../api/schedules';
// import { DAY_ORDER, formatDayOfWeek } from '../../utils/formatDate';
// import { getErrorToast } from '../../utils/getErrorMessage';

// const DURATIONS = [10, 15, 20, 30, 45, 60];

// const buildRows = (schedules = []) =>
//   DAY_ORDER.map((day) => {
//     const found = schedules.find((item) => item.day_of_week === day);
//     return {
//       day_of_week: day,
//       start_time: found ? found.start_time.slice(0, 5) : '09:00',
//       end_time: found ? found.end_time.slice(0, 5) : '17:00',
//       slot_duration_minutes: found?.slot_duration_minutes ?? 30,
//       is_active: found ? found.is_active : false,
//     };
//   });

// const ManageSchedule = () => {
//   const { doctor, loading: profileLoading, error: profileError } = useDoctorProfile();
//   const [rows, setRows] = useState(() => buildRows());
//   const [loadedFor, setLoadedFor] = useState(null);
//   const [error, setError] = useState(null);
//   const [errors, setErrors] = useState({});
//   const [saving, setSaving] = useState(false);

//   const reload = () => {
//     if (!doctor?.id) return;
//     setLoadedFor(null);
//     setError(null);
//     getDoctorSchedule(doctor.id)
//       .then((schedules) => {
//         setRows(buildRows(schedules));
//         setLoadedFor(doctor.id);
//       })
//       .catch((err) => {
//         setError(err);
//         setLoadedFor(doctor.id);
//       });
//   };

//   useEffect(() => {
//     if (!doctor?.id) return undefined;

//     let active = true;
//     getDoctorSchedule(doctor.id)
//       .then((schedules) => {
//         if (active) {
//           setRows(buildRows(schedules));
//           setLoadedFor(doctor.id);
//         }
//       })
//       .catch((err) => {
//         if (active) {
//           setError(err);
//           setLoadedFor(doctor.id);
//         }
//       });

//     return () => {
//       active = false;
//     };
//   }, [doctor?.id]);

//   const loading = profileLoading || (Boolean(doctor) && loadedFor !== doctor.id);
//   const activeCount = useMemo(
//     () => rows.filter((row) => row.is_active).length,
//     [rows]
//   );

//   const updateRow = (day, field) => (event) => {
//     const value =
//       event.target.type === 'checkbox' ? event.target.checked : event.target.value;
//     setRows((prev) =>
//       prev.map((row) =>
//         row.day_of_week === day ? { ...row, [field]: value } : row
//       )
//     );
//     setErrors((prev) => ({ ...prev, [day]: undefined }));
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     const next = {};
//     rows.forEach((row) => {
//       if (!row.is_active) return;
//       if (!row.start_time || !row.end_time) {
//         next[row.day_of_week] = 'Choose a start and end time';
//       } else if (row.start_time >= row.end_time) {
//         next[row.day_of_week] = 'Start time must be before end time';
//       }
//     });
//     setErrors(next);
//     if (Object.keys(next).length) return;

//     setSaving(true);
//     try {
//       const items = rows
//         .filter((row) => row.is_active)
//         .map((row) => ({
//           day_of_week: row.day_of_week,
//           start_time: row.start_time,
//           end_time: row.end_time,
//           slot_duration_minutes: Number(row.slot_duration_minutes),
//           is_active: true,
//         }));
//       const updated = await replaceDoctorSchedule(doctor.id, items);
//       setRows(buildRows(updated));
//       toast.success('Schedule saved');
//     } catch (err) {
//       toast.error(getErrorToast(err, 'your schedule', 'Could not save your schedule.'));
//     } finally {
//       setSaving(false);
//     }
//   };

//   if (loading) {
//     return <ScheduleSkeleton />;
//   }

//   if (profileError || error || !doctor) {
//     return (
//       <ErrorState
//         error={profileError || error || 'Doctor profile not found.'}
//         context="your schedule"
//         fallback="We could not load your weekly hours."
//         onRetry={doctor && error ? reload : undefined}
//       />
//     );
//   }

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="card border border-base-300 bg-base-100 shadow-sm"
//     >
//       <div className="card-body gap-5 p-5">
//         <div className="flex flex-wrap items-center justify-between gap-3">
//           <div>
//             <h1 className="text-lg font-semibold text-base-content">My Schedule</h1>
//             <p className="text-sm text-base-content/60">
//               Set the days and hours patients can book. {activeCount} day
//               {activeCount === 1 ? '' : 's'} active.
//             </p>
//           </div>
//           <button
//             type="button"
//             onClick={reload}
//             disabled={saving}
//             className="btn btn-ghost btn-sm"
//           >
//             <FaSyncAlt />
//             Reset changes
//           </button>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="table">
//             <thead>
//               <tr>
//                 <th>Day</th>
//                 <th>Active</th>
//                 <th>Start</th>
//                 <th>End</th>
//                 <th>Slot length</th>
//               </tr>
//             </thead>
//             <tbody>
//               {rows.map((row) => (
//                 <tr key={row.day_of_week} className="hover:bg-base-200/60">
//                   <td className="font-medium text-base-content">
//                     {formatDayOfWeek(row.day_of_week)}
//                     {errors[row.day_of_week] && (
//                       <p className="text-xs text-error">{errors[row.day_of_week]}</p>
//                     )}
//                   </td>
//                   <td>
//                     <CheckboxField
//                       label=""
//                       checked={row.is_active}
//                       onChange={updateRow(row.day_of_week, 'is_active')}
//                     />
//                   </td>
//                   <td>
//                     <TextInput
//                       type="time"
//                       aria-label={`${formatDayOfWeek(row.day_of_week)} start time`}
//                       value={row.start_time}
//                       onChange={updateRow(row.day_of_week, 'start_time')}
//                       disabled={!row.is_active}
//                       containerClassName="w-32"
//                     />
//                   </td>
//                   <td>
//                     <TextInput
//                       type="time"
//                       aria-label={`${formatDayOfWeek(row.day_of_week)} end time`}
//                       value={row.end_time}
//                       onChange={updateRow(row.day_of_week, 'end_time')}
//                       disabled={!row.is_active}
//                       containerClassName="w-32"
//                     />
//                   </td>
//                   <td>
//                     <SelectInput
//                       aria-label={`${formatDayOfWeek(row.day_of_week)} slot length`}
//                       value={row.slot_duration_minutes}
//                       onChange={updateRow(row.day_of_week, 'slot_duration_minutes')}
//                       disabled={!row.is_active}
//                       containerClassName="w-28"
//                       className="select-sm"
//                     >
//                       {DURATIONS.map((minutes) => (
//                         <option key={minutes} value={minutes}>
//                           {minutes} min
//                         </option>
//                       ))}
//                     </SelectInput>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         <div className="flex flex-wrap items-center gap-3">
//           <SubmitButton loading={saving}>Save schedule</SubmitButton>
//           <p className="text-xs text-base-content/50">
//             Disabled days are not offered to patients.
//           </p>
//         </div>
//       </div>
//     </form>
//   );
// };

// export default ManageSchedule;

import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'

import {
    PiArrowsClockwiseFill,
    PiCalendarDotsFill,
    PiClockFill,
} from 'react-icons/pi'
import { getDoctorSchedule, replaceDoctorSchedule } from '../../api/schedules'
import ErrorState from '../../components/common/ErrorState'
import { ScheduleSkeleton } from '../../components/common/Skeletons'
import CheckboxField from '../../components/form/CheckboxField'
import SelectInput from '../../components/form/SelectInput'
import SubmitButton from '../../components/form/SubmitButton'
import TextInput from '../../components/form/TextInput'
import useDoctorProfile from '../../hooks/useDoctorProfile'
import { DAY_ORDER, formatDayOfWeek } from '../../utils/formatDate'
import { getErrorToast } from '../../utils/getErrorMessage'

const DURATIONS = [10, 15, 20, 30, 45, 60]

const buildRows = (schedules = []) =>
    DAY_ORDER.map((day) => {
        const found = schedules.find((item) => item.day_of_week === day)
        return {
            day_of_week: day,
            start_time: found ? found.start_time.slice(0, 5) : '09:00',
            end_time: found ? found.end_time.slice(0, 5) : '17:00',
            slot_duration_minutes: found?.slot_duration_minutes ?? 30,
            is_active: found ? found.is_active : false,
        }
    })

const getSlotCount = (startTime, endTime, durationMinutes) => {
    if (!startTime || !endTime || startTime >= endTime) return 0
    const [startH, startM] = startTime.split(':').map(Number)
    const [endH, endM] = endTime.split(':').map(Number)
    const totalMinutes = endH * 60 + endM - (startH * 60 + startM)
    const duration = Number(durationMinutes)
    if (!duration || totalMinutes <= 0) return 0
    return Math.floor(totalMinutes / duration)
}

const ManageSchedule = () => {
    const {
        doctor,
        loading: profileLoading,
        error: profileError,
    } = useDoctorProfile()
    const [rows, setRows] = useState(() => buildRows())
    const [loadedFor, setLoadedFor] = useState(null)
    const [error, setError] = useState(null)
    const [errors, setErrors] = useState({})
    const [saving, setSaving] = useState(false)

    const reload = () => {
        if (!doctor?.id) return
        setLoadedFor(null)
        setError(null)
        getDoctorSchedule(doctor.id)
            .then((schedules) => {
                setRows(buildRows(schedules))
                setLoadedFor(doctor.id)
            })
            .catch((err) => {
                setError(err)
                setLoadedFor(doctor.id)
            })
    }

    useEffect(() => {
        if (!doctor?.id) return undefined

        let active = true
        getDoctorSchedule(doctor.id)
            .then((schedules) => {
                if (active) {
                    setRows(buildRows(schedules))
                    setLoadedFor(doctor.id)
                }
            })
            .catch((err) => {
                if (active) {
                    setError(err)
                    setLoadedFor(doctor.id)
                }
            })

        return () => {
            active = false
        }
    }, [doctor?.id])

    const loading =
        profileLoading || (Boolean(doctor) && loadedFor !== doctor.id)

    const { activeCount, weeklySlots } = useMemo(() => {
        let activeDays = 0
        let totalSlots = 0

        rows.forEach((row) => {
            if (!row.is_active) return
            activeDays += 1
            totalSlots += getSlotCount(
                row.start_time,
                row.end_time,
                row.slot_duration_minutes,
            )
        })

        return { activeCount: activeDays, weeklySlots: totalSlots }
    }, [rows])

    const updateRow = (day, field) => (event) => {
        const value =
            event.target.type === 'checkbox'
                ? event.target.checked
                : event.target.value
        setRows((prev) =>
            prev.map((row) =>
                row.day_of_week === day ? { ...row, [field]: value } : row,
            ),
        )
        setErrors((prev) => ({ ...prev, [day]: undefined }))
    }

    const handleSubmit = async (event) => {
        event.preventDefault()

        const next = {}
        rows.forEach((row) => {
            if (!row.is_active) return
            if (!row.start_time || !row.end_time) {
                next[row.day_of_week] = 'Choose a start and end time'
            } else if (row.start_time >= row.end_time) {
                next[row.day_of_week] = 'Start time must be before end time'
            }
        })
        setErrors(next)
        if (Object.keys(next).length) return

        setSaving(true)
        try {
            const items = rows
                .filter((row) => row.is_active)
                .map((row) => ({
                    day_of_week: row.day_of_week,
                    start_time: row.start_time,
                    end_time: row.end_time,
                    slot_duration_minutes: Number(row.slot_duration_minutes),
                    is_active: true,
                }))
            const updated = await replaceDoctorSchedule(doctor.id, items)
            setRows(buildRows(updated))
            toast.success('Schedule saved')
        } catch (err) {
            toast.error(
                getErrorToast(
                    err,
                    'your schedule',
                    'Could not save your schedule.',
                ),
            )
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return <ScheduleSkeleton />
    }

    if (profileError || error || !doctor) {
        return (
            <ErrorState
                error={profileError || error || 'Doctor profile not found.'}
                context='your schedule'
                fallback='We could not load your weekly hours.'
                onRetry={doctor && error ? reload : undefined}
            />
        )
    }

    return (
        <div className='space-y-6 font-mulish'>
            {/* Page Header */}
            <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
                <div>
                    <h1 className='font-outfit text-2xl font-bold tracking-tight text-base-content'>
                        My Schedule
                    </h1>
                    <p className='mt-1 text-sm text-base-content/60'>
                        Configure the weekly days, hours, and slot intervals
                        patients can book.
                    </p>
                </div>

                <div className='flex flex-wrap items-center gap-2.5'>
                    <span className='inline-flex items-center gap-1.5 rounded-xl border border-primary/20 bg-primary/10 px-3 py-1.5 font-outfit text-xs font-semibold text-primary'>
                        <PiCalendarDotsFill size={14} className='text-[11px]' />
                        {activeCount} {activeCount === 1 ? 'day' : 'days'}{' '}
                        active
                    </span>
                    <span className='inline-flex items-center gap-1.5 rounded-xl border border-base-300 bg-base-100 px-3 py-1.5 font-outfit text-xs font-semibold text-base-content/75'>
                        <PiClockFill
                            size={14}
                            className='text-[11px] text-primary'
                        />
                        {weeklySlots} weekly{' '}
                        {weeklySlots === 1 ? 'slot' : 'slots'}
                    </span>
                    <button
                        type='button'
                        onClick={reload}
                        disabled={saving}
                        className='btn btn-ghost btn-sm rounded-xl border border-base-300 bg-base-100 font-outfit text-base-content/80 hover:border-primary/40 hover:bg-base-200'
                    >
                        <PiArrowsClockwiseFill size={14} />
                        Reset changes
                    </button>
                </div>
            </div>

            {/* Weekly Schedule Form Card */}
            <form
                onSubmit={handleSubmit}
                className='overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-[0_8px_60px_0_rgba(32,168,111,0.11),0_12px_90px_0_rgba(32,168,111,0.11)]'
            >
                <div className='overflow-x-auto'>
                    <table className='table w-full'>
                        <thead>
                            <tr className='border-b border-base-300 bg-base-200/60 text-xs font-semibold uppercase tracking-wider text-base-content/60'>
                                <th className='py-3.5 pl-6'>Day</th>
                                <th className='py-3.5'>Availability</th>
                                <th className='py-3.5'>Start Time</th>
                                <th className='py-3.5'>End Time</th>
                                <th className='py-3.5'>Slot Length</th>
                                <th className='py-3.5 pr-6 text-right'>
                                    Daily Slots
                                </th>
                            </tr>
                        </thead>
                        <tbody className='divide-y divide-base-300/70'>
                            {rows.map((row) => {
                                const dayLabel = formatDayOfWeek(
                                    row.day_of_week,
                                )
                                const dailySlots = row.is_active
                                    ? getSlotCount(
                                          row.start_time,
                                          row.end_time,
                                          row.slot_duration_minutes,
                                      )
                                    : 0

                                return (
                                    <tr
                                        key={row.day_of_week}
                                        className={`transition-colors ${
                                            row.is_active
                                                ? 'bg-base-100 hover:bg-primary/3'
                                                : 'bg-base-200/30 opacity-75 hover:bg-base-200/50'
                                        }`}
                                    >
                                        <td className='py-4 pl-6'>
                                            <div className='flex items-center gap-2.5'>
                                                <span
                                                    className={`h-2.5 w-2.5 rounded-full ${
                                                        row.is_active
                                                            ? 'bg-primary'
                                                            : 'bg-base-content/25'
                                                    }`}
                                                />
                                                <span className='font-outfit font-semibold text-base-content'>
                                                    {dayLabel}
                                                </span>
                                            </div>
                                            {errors[row.day_of_week] && (
                                                <p className='mt-1 text-xs font-medium text-error'>
                                                    {errors[row.day_of_week]}
                                                </p>
                                            )}
                                        </td>

                                        <td className='py-4'>
                                            <div className='flex items-center gap-2.5'>
                                                <CheckboxField
                                                    label=''
                                                    checked={row.is_active}
                                                    onChange={updateRow(
                                                        row.day_of_week,
                                                        'is_active',
                                                    )}
                                                />
                                                <span
                                                    className={`badge badge-sm rounded-lg border-0 font-outfit text-xs font-semibold ${
                                                        row.is_active
                                                            ? 'bg-primary/15 text-primary'
                                                            : 'bg-base-300/70 text-base-content/50'
                                                    }`}
                                                >
                                                    {row.is_active
                                                        ? 'Open'
                                                        : 'Off'}
                                                </span>
                                            </div>
                                        </td>

                                        <td className='py-4'>
                                            <TextInput
                                                type='time'
                                                aria-label={`${dayLabel} start time`}
                                                value={row.start_time}
                                                onChange={updateRow(
                                                    row.day_of_week,
                                                    'start_time',
                                                )}
                                                disabled={!row.is_active}
                                                containerClassName='w-36'
                                                className='rounded-xl'
                                            />
                                        </td>

                                        <td className='py-4'>
                                            <TextInput
                                                type='time'
                                                aria-label={`${dayLabel} end time`}
                                                value={row.end_time}
                                                onChange={updateRow(
                                                    row.day_of_week,
                                                    'end_time',
                                                )}
                                                disabled={!row.is_active}
                                                containerClassName='w-36'
                                                className='rounded-xl'
                                            />
                                        </td>

                                        <td className='py-4'>
                                            <SelectInput
                                                aria-label={`${dayLabel} slot length`}
                                                value={
                                                    row.slot_duration_minutes
                                                }
                                                onChange={updateRow(
                                                    row.day_of_week,
                                                    'slot_duration_minutes',
                                                )}
                                                disabled={!row.is_active}
                                                containerClassName='w-32'
                                                className='select-sm rounded-xl'
                                            >
                                                {DURATIONS.map((minutes) => (
                                                    <option
                                                        key={minutes}
                                                        value={minutes}
                                                    >
                                                        {minutes} min
                                                    </option>
                                                ))}
                                            </SelectInput>
                                        </td>

                                        <td className='py-4 pr-6 text-right'>
                                            {row.is_active ? (
                                                <span className='inline-flex items-center rounded-lg bg-base-200 px-2.5 py-1 font-outfit text-xs font-semibold text-base-content/80'>
                                                    {dailySlots}{' '}
                                                    {dailySlots === 1
                                                        ? 'slot'
                                                        : 'slots'}
                                                </span>
                                            ) : (
                                                <span className='text-xs text-base-content/40'>
                                                    —
                                                </span>
                                            )}
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Footer Action Bar */}
                <div className='flex flex-wrap items-center justify-between gap-4 border-t border-base-300 bg-base-200/40 px-6 py-4'>
                    <p className='text-xs text-base-content/60'>
                        Days marked{' '}
                        <span className='font-semibold text-base-content/80'>
                            Off
                        </span>{' '}
                        will not be offered to patients when booking.
                    </p>
                    <SubmitButton
                        loading={saving}
                        className='rounded-xl font-outfit'
                    >
                        Save schedule
                    </SubmitButton>
                </div>
            </form>
        </div>
    )
}

export default ManageSchedule
