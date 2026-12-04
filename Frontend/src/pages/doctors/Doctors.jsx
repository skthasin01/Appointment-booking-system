// import { useCallback, useEffect, useMemo, useState } from 'react';
// import { useSearchParams } from 'react-router';

// import { getDoctors } from '../../api/doctors';
// import PageHeader from '../../components/common/PageHeader';
// import DoctorFilter from '../../components/doctors/DoctorFilter';
// import { DEFAULT_SPECIALTIES } from '../../utils/constants';
// import DoctorList from '../../components/doctors/DoctorList';

// const FILTER_KEYS = ['name', 'specialty', 'location', 'max_fee'];

// const Doctors = () => {
//   const [searchParams, setSearchParams] = useSearchParams();
//   const [doctors, setDoctors] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const paramsKey = searchParams.toString();

//   // URL is the source of truth for the active filters
//   const filters = useMemo(() => {
//     const params = new URLSearchParams(paramsKey);
//     const values = {};
//     FILTER_KEYS.forEach((key) => {
//       values[key] = params.get(key) || '';
//     });
//     values.is_available = params.get('is_available') === 'true';
//     return values;
//   }, [paramsKey]);

//   const loadDoctors = useCallback(async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const data = await getDoctors({
//         ...filters,
//         is_available: filters.is_available ? true : undefined,
//       });
//       setDoctors(data);
//     } catch (err) {
//       setError(err);
//     } finally {
//       setLoading(false);
//     }
//   }, [filters]);

//   useEffect(() => {
//     loadDoctors();
//   }, [loadDoctors]);

//   const handleFilter = (values) => {
//     const next = new URLSearchParams();
//     FILTER_KEYS.forEach((key) => {
//       const value = String(values[key] ?? '').trim();
//       if (value) next.set(key, value);
//     });
//     if (values.is_available) next.set('is_available', 'true');
//     setSearchParams(next);
//   };

//   // Keep the list of specialties in sync with what the API actually returns
//   const specialties = useMemo(() => {
//     const set = new Set(DEFAULT_SPECIALTIES);
//     doctors.forEach((doctor) => doctor.specialty && set.add(doctor.specialty));
//     if (filters.specialty) set.add(filters.specialty);
//     return [...set].sort();
//   }, [doctors, filters.specialty]);

//   return (
//     <section className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
//       <PageHeader
//         eyebrow="Find a doctor"
//         title="Browse our doctors"
//         description="Search by name, specialty, location or fee and book a time that suits you."
//       />

//       <div className="mt-10">
//         <DoctorFilter
//           key={paramsKey}
//           initialValues={filters}
//           specialties={specialties}
//           onSubmit={handleFilter}
//         />
//       </div>

//       {!loading && !error && (
//         <p className="mt-6 text-sm text-base-content/60">
//           {doctors.length} doctor{doctors.length === 1 ? '' : 's'} found
//         </p>
//       )}

//       <div className="mt-4">
//         <DoctorList
//           doctors={doctors}
//           loading={loading}
//           error={error}
//           onRetry={loadDoctors}
//         />
//       </div>
//     </section>
//   );
// };

// export default Doctors;

import { useCallback, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'

import { PiXBold } from 'react-icons/pi'
import { getDoctors } from '../../api/doctors'
import DoctorFilter from '../../components/doctors/DoctorFilter'
import DoctorList from '../../components/doctors/DoctorList'
import { DEFAULT_SPECIALTIES } from '../../utils/constants'

const FILTER_KEYS = ['name', 'specialty', 'location', 'max_fee']

const Doctors = () => {
    const [searchParams, setSearchParams] = useSearchParams()
    const [doctors, setDoctors] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const paramsKey = searchParams.toString()

    // URL is the source of truth for the active filters
    const filters = useMemo(() => {
        const params = new URLSearchParams(paramsKey)
        const values = {}
        FILTER_KEYS.forEach((key) => {
            values[key] = params.get(key) || ''
        })
        values.is_available = params.get('is_available') === 'true'
        return values
    }, [paramsKey])

    const hasActiveFilters = useMemo(
        () =>
            FILTER_KEYS.some((key) => Boolean(filters[key])) ||
            filters.is_available,
        [filters],
    )

    const loadDoctors = useCallback(async () => {
        setLoading(true)
        setError(null)
        try {
            const data = await getDoctors({
                ...filters,
                is_available: filters.is_available ? true : undefined,
            })
            setDoctors(data)
        } catch (err) {
            setError(err)
        } finally {
            setLoading(false)
        }
    }, [filters])

    useEffect(() => {
        loadDoctors()
    }, [loadDoctors])

    const handleFilter = (values) => {
        const next = new URLSearchParams()
        FILTER_KEYS.forEach((key) => {
            const value = String(values[key] ?? '').trim()
            if (value) next.set(key, value)
        })
        if (values.is_available) next.set('is_available', 'true')
        setSearchParams(next)
    }

    const clearFilters = () => setSearchParams({})

    // Keep the list of specialties in sync with what the API actually returns
    const specialties = useMemo(() => {
        const set = new Set(DEFAULT_SPECIALTIES)
        doctors.forEach(
            (doctor) => doctor.specialty && set.add(doctor.specialty),
        )
        if (filters.specialty) set.add(filters.specialty)
        return [...set].sort()
    }, [doctors, filters.specialty])

    return (
        <div className='min-h-screen bg-base-200'>
            {/* Tall Tinted Clinical Header Banner (clears fixed navbar cleanly) */}
            <section className='relative isolate overflow-hidden border-b border-base-300/70 bg-gradient-to-br from-primary/15 via-primary/5 to-base-200 pt-32 pb-24 sm:pt-36 lg:pt-44 lg:pb-28'>
                <div
                    aria-hidden='true'
                    className='pointer-events-none absolute -top-20 right-10 -z-10 h-72 w-72 rounded-full bg-primary/20 blur-3xl'
                />
                <div
                    aria-hidden='true'
                    className='pointer-events-none absolute -bottom-24 left-10 -z-10 h-72 w-72 rounded-full bg-secondary/15 blur-3xl'
                />

                <div className='mx-auto max-w-3xl px-6 text-center lg:px-8'>
                    <span className='badge badge-outline badge-primary bg-base-100/80 font-mulish text-xs font-semibold uppercase tracking-wider shadow-sm'>
                        Find a doctor
                    </span>
                    <h1 className='mt-4 font-outfit text-4xl font-bold tracking-tight text-base-content sm:text-5xl'>
                        Browse our doctors
                    </h1>
                    <p className='mx-auto mt-4 max-w-2xl font-mulish text-base leading-7 text-base-content/70'>
                        Search by name, specialty, location, or consultation fee
                        and book a time that suits you.
                    </p>
                </div>
            </section>

            {/* Main Body Section (bg-base-200 with floating Filter Card) */}
            <section className='relative z-10 mx-auto -mt-12 max-w-7xl px-6 pb-24 lg:px-8'>
                <div className='rounded-2xl border border-base-300/80 bg-base-100 p-2 shadow-[0_8px_60px_0_rgba(32,168,111,0.14),0_12px_90px_0_rgba(32,168,111,0.1)] sm:p-3'>
                    <DoctorFilter
                        key={paramsKey}
                        initialValues={filters}
                        specialties={specialties}
                        onSubmit={handleFilter}
                    />
                </div>

                {/* Results Count + Clear Action */}
                {!loading && !error && (
                    <div className='mt-8 flex flex-wrap items-center justify-between gap-3 font-mulish'>
                        <p className='text-sm text-base-content/65'>
                            Showing{' '}
                            <span className='font-outfit font-bold text-base-content'>
                                {doctors.length}
                            </span>{' '}
                            doctor{doctors.length === 1 ? '' : 's'}
                        </p>

                        {hasActiveFilters && (
                            <button
                                type='button'
                                onClick={clearFilters}
                                className='btn btn-ghost btn-xs rounded-lg text-error hover:bg-error/10'
                            >
                                <PiXBold className='text-[10px]' />
                                Clear filters
                            </button>
                        )}
                    </div>
                )}

                {/* Doctor Cards Grid */}
                <div className='mt-5'>
                    <DoctorList
                        doctors={doctors}
                        loading={loading}
                        error={error}
                        onRetry={loadDoctors}
                    />
                </div>
            </section>
        </div>
    )
}

export default Doctors
