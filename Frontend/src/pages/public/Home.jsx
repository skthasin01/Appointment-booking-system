import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router'

import { getDoctors } from '../../api/doctors'

import CtaSection from '../../components/home/CtaSection'
import FindDoctorsBannerSection from '../../components/home/FindDoctorsBannerSection'
import HeroSection from '../../components/home/HeroSection'
import HowItWorksSection from '../../components/home/HowItWorksSection'
import SpecialtiesSection from '../../components/home/SpecialtiesSection'
import StatsSection from '../../components/home/StatsSection'
import TopDoctorsSection from '../../components/home/TopDoctorsSection'
import useAuth from '../../hooks/useAuth'

// "Motijheel, Dhaka" -> "Dhaka"
const cityOf = (location) => location?.split(',').pop().trim() || ''

const Home = () => {
    const navigate = useNavigate()
    const { isAuthenticated } = useAuth()
    const [specialty, setSpecialty] = useState('')
    const [city, setCity] = useState('')

    const [doctors, setDoctors] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const loadDoctors = useCallback(async () => {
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
        let active = true

        getDoctors()
            .then((data) => {
                if (active) setDoctors(data)
            })
            .catch((err) => {
                if (active) setError(err)
            })
            .finally(() => {
                if (active) setLoading(false)
            })

        return () => {
            active = false
        }
    }, [])

    const featured = useMemo(
        () =>
            [...doctors]
                .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
                .slice(0, 4),
        [doctors],
    )

    const specialties = useMemo(
        () =>
            [
                ...new Set(
                    doctors.map((doctor) => doctor.specialty).filter(Boolean),
                ),
            ].sort(),
        [doctors],
    )

    const cities = useMemo(
        () =>
            [
                ...new Set(
                    doctors
                        .map((doctor) => cityOf(doctor.location))
                        .filter(Boolean),
                ),
            ].sort(),
        [doctors],
    )

    const averageRating = doctors.length
        ? (
              doctors.reduce(
                  (total, doctor) => total + (doctor.rating ?? 0),
                  0,
              ) / doctors.length
          ).toFixed(1)
        : '–'

    const handleSearch = (event) => {
        event.preventDefault()

        const params = new URLSearchParams()
        if (specialty) {
            params.set('specialty', specialty)
        }
        if (city) {
            params.set('location', city)
        }

        const query = params.toString()
        navigate(query ? `/doctors?${query}` : '/doctors')
    }

    return (
        <div>
            <HeroSection
                specialty={specialty}
                setSpecialty={setSpecialty}
                city={city}
                setCity={setCity}
                specialties={specialties}
                cities={cities}
                onSearch={handleSearch}
            />

            <HowItWorksSection />
            <FindDoctorsBannerSection />
            <SpecialtiesSection
                specialties={specialties}
                doctors={doctors}
                loading={loading}
            />
            <StatsSection
                doctorsCount={doctors.length}
                specialtiesCount={specialties.length}
                averageRating={averageRating}
                loading={loading}
            />

            <TopDoctorsSection
                featured={featured}
                loading={loading}
                error={error}
                onRetry={loadDoctors}
            />
            <CtaSection isAuthenticated={isAuthenticated} />
        </div>
    )
}

export default Home
