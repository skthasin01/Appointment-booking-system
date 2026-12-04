import { useState } from 'react'

import {
    PiArrowElbowUpLeftFill,
    PiFaders,
    PiMagnifyingGlass,
    PiMapPinFill,
} from 'react-icons/pi'
import { DEFAULT_SPECIALTIES } from '../../utils/constants'
import CheckboxField from '../form/CheckboxField'

const emptyFilters = {
    name: '',
    specialty: '',
    location: '',
    max_fee: '',
    is_available: false,
}

/**
 * Controlled by the parent through `initialValues` + `onSubmit`.
 * Remount it (via `key`) when the URL filters change from outside.
 */
const DoctorFilter = ({
    initialValues,
    specialties = DEFAULT_SPECIALTIES,
    onSubmit,
}) => {
    const [form, setForm] = useState({ ...emptyFilters, ...initialValues })

    const update = (field) => (event) => {
        const value =
            event.target.type === 'checkbox'
                ? event.target.checked
                : event.target.value
        setForm((prev) => ({ ...prev, [field]: value }))
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        onSubmit(form)
    }

    const handleReset = () => {
        setForm(emptyFilters)
        onSubmit(emptyFilters)
    }

    return (
        <form
            onSubmit={handleSubmit}
            className='space-y-5 p-3 font-mulish sm:p-4'
        >
            <div className='flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary'>
                <PiFaders size={16} className='rotate-90' />
                Filter Doctors
            </div>

            <div className='grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4'>
                {/* Doctor Name */}
                <fieldset className='fieldset rounded-xl border border-base-content/25 px-3.5 pt-0.5 pb-2 transition-colors focus-within:border-primary'>
                    <legend className='fieldset-legend px-1.5 text-xs font-medium text-base-content/70'>
                        Doctor name
                    </legend>
                    <div className='flex items-center gap-2'>
                        <PiMagnifyingGlass
                            size={14}
                            className='flex-none text-base-content/45'
                        />
                        <input
                            type='text'
                            value={form.name}
                            onChange={update('name')}
                            placeholder='e.g. Rahman'
                            className='w-full min-w-0 bg-transparent text-sm text-base-content outline-none placeholder:text-base-content/40'
                        />
                    </div>
                </fieldset>

                {/* Specialty */}
                <fieldset className='fieldset rounded-xl border border-base-content/25 px-3.5 pt-0.5 pb-2 transition-colors focus-within:border-primary'>
                    <legend className='fieldset-legend px-1.5 text-xs font-medium text-base-content/70'>
                        Specialty
                    </legend>
                    <select
                        aria-label='Specialty'
                        value={form.specialty}
                        onChange={update('specialty')}
                        className='w-full cursor-pointer bg-transparent text-sm text-base-content outline-none'
                    >
                        <option
                            value=''
                            className='bg-base-100 text-base-content'
                        >
                            All specialties
                        </option>
                        {specialties.map((item) => (
                            <option
                                key={item}
                                value={item}
                                className='bg-base-100 text-base-content'
                            >
                                {item}
                            </option>
                        ))}
                    </select>
                </fieldset>

                {/* Location */}
                <fieldset className='fieldset rounded-xl border border-base-content/25 px-3.5 pt-0.5 pb-2 transition-colors focus-within:border-primary'>
                    <legend className='fieldset-legend px-1.5 text-xs font-medium text-base-content/70'>
                        Location
                    </legend>
                    <div className='flex items-center gap-2'>
                        <PiMapPinFill
                            size={14}
                            className='flex-none text-base-content/45'
                        />
                        <input
                            type='text'
                            value={form.location}
                            onChange={update('location')}
                            placeholder='e.g. Dhaka'
                            className='w-full min-w-0 bg-transparent text-sm text-base-content outline-none placeholder:text-base-content/40'
                        />
                    </div>
                </fieldset>

                {/* Max Fee */}
                <fieldset className='fieldset rounded-xl border border-base-content/25 px-3.5 pt-0.5 pb-2 transition-colors focus-within:border-primary'>
                    <legend className='fieldset-legend px-1.5 text-xs font-medium text-base-content/70'>
                        Max fee (৳)
                    </legend>
                    <input
                        type='number'
                        min='0'
                        value={form.max_fee}
                        onChange={update('max_fee')}
                        placeholder='Any'
                        className='w-full min-w-0 bg-transparent text-sm text-base-content outline-none placeholder:text-base-content/40'
                    />
                </fieldset>
            </div>

            <div className='flex flex-col gap-3 border-t border-base-300/70 pt-4 sm:flex-row sm:items-center sm:justify-between'>
                <CheckboxField
                    checked={form.is_available}
                    onChange={update('is_available')}
                    label='Only show available doctors'
                />

                <div className='flex items-center gap-2'>
                    <button
                        type='button'
                        onClick={handleReset}
                        className='btn btn-ghost btn-sm rounded-xl font-outfit text-base-content/70 hover:bg-base-200'
                    >
                        <PiArrowElbowUpLeftFill size={14} />
                        Reset
                    </button>
                    <button
                        type='submit'
                        className='btn btn-primary btn-sm rounded-xl px-5 font-outfit font-semibold shadow-sm shadow-primary/20'
                    >
                        <PiMagnifyingGlass size={14} />
                        Search
                    </button>
                </div>
            </div>
        </form>
    )
}

export default DoctorFilter
