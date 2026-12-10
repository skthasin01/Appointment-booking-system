import { Navigate, useLocation } from 'react-router'

import useAuth from '../../hooks/useAuth'
import { Frame, TextLines } from './Skeletons'

const GuestOnly = ({ children }) => {
    const { isAuthenticated, user, role, loading } = useAuth()
    const location = useLocation()

    if (loading) {
        return (
            <Frame
                label='Checking your session'
                className='mx-auto max-w-md space-y-3 px-6 py-20'
            >
                <TextLines lines={2} />
            </Frame>
        )
    }

    if (isAuthenticated) {
        // return <Navigate to="/" replace />;
        const currentRole = role || user?.role
        const home =
            currentRole === 'admin'
                ? '/admin'
                : currentRole === 'doctor'
                  ? '/doctor'
                  : '/my-appointments'

        const rawFrom = location.state?.from
        const fromPath =
            typeof rawFrom === 'string' ? rawFrom : rawFrom?.pathname

        const isAllowedForRole = (path, role) => {
            if (!path) return false
            if (path.startsWith('/admin')) return role === 'admin'
            if (path.startsWith('/doctor')) return role === 'doctor'
            if (path.startsWith('/book')) return role === 'patient'
            if (path.startsWith('/my-appointments')) {
                return role === 'patient' || role === 'receptionist'
            }
            return true
        }

        const target = isAllowedForRole(fromPath, currentRole) ? fromPath : home

        return (
            <Navigate
                to={target}
                replace
                state={location.state?.fromState ?? undefined}
            />
        )
    }

    return children
}

export default GuestOnly
