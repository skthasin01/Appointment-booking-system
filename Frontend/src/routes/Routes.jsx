import { createBrowserRouter, Outlet } from 'react-router'

import Footer from '../components/common/Footer'
import Navbar from '../components/common/Navbar'
import RequireAuth from '../components/common/RequireAuth'
import RouteError from '../components/common/RouteError'
import DashboardLayout from '../components/dashboard/DashboardLayout'

// Public
import Login from '../pages/auth/Login'
import Register from '../pages/auth/Register'
import About from '../pages/public/About'
import Contact from '../pages/public/Contact'
import Home from '../pages/public/Home'
import NotFound from '../pages/public/NotFound'

// Doctors (live API)
import DoctorDetails from '../pages/doctors/DoctorDetails'
import Doctors from '../pages/doctors/Doctors'

// Booking & patient pages (live API)
import Booking from '../pages/booking/Booking'
import BookingConfirmation from '../pages/booking/BookingConfirmation'
import ChangePassword from '../pages/user/ChangePassword'
import MyAppointments from '../pages/user/MyAppointments'
import Profile from '../pages/user/Profile'

// Doctor dashboard
import Appointments from '../pages/doctor/Appointments'
import Dashboard from '../pages/doctor/Dashboard'
import ManageSchedule from '../pages/doctor/ManageSchedule'
import Services from '../pages/doctor/Services'

// Admin dashboard (live API)
import SymptomChatWidget from '../components/chat/SymptomChatWidget'
import SmoothScroll from '../components/common/SmoothScroll'
import AuthLayout from '../layout/AuthLayout'
import AdminAppointments from '../pages/admin/AdminAppointments'
import AdminDashboard from '../pages/admin/AdminDashboard'
import AdminDoctorEdit from '../pages/admin/AdminDoctorEdit'
import AdminDoctors from '../pages/admin/AdminDoctors'
import AdminReviews from '../pages/admin/AdminReviews'
import AdminUsers from '../pages/admin/AdminUsers'

const PublicLayout = () => (
    <>
        <SmoothScroll />
        <Navbar />
        <Outlet />
        <Footer />
        <SymptomChatWidget />
    </>
)

const router = createBrowserRouter([
    {
        element: <AuthLayout />,
        errorElement: <RouteError />,
        children: [
            { path: '/login', element: <Login /> },
            { path: '/register', element: <Register /> },
        ],
    },
    {
        element: <PublicLayout />,
        errorElement: <RouteError />,
        children: [
            {
                path: '/',
                element: <Home />,
            },
            {
                path: '/doctors',
                element: <Doctors />,
            },
            {
                path: '/doctors/:id',
                element: <DoctorDetails />,
            },
            {
                path: '/about',
                element: <About />,
            },
            {
                path: '/contact',
                element: <Contact />,
            },

            {
                path: '/book/:doctorId',
                element: (
                    <RequireAuth roles={['patient']}>
                        <Booking />
                    </RequireAuth>
                ),
            },
            {
                path: '/booking/success',
                element: (
                    <RequireAuth roles={['patient']}>
                        <BookingConfirmation />
                    </RequireAuth>
                ),
            },
            {
                path: '/my-appointments',
                element: (
                    <RequireAuth>
                        <MyAppointments />
                    </RequireAuth>
                ),
            },
            {
                path: '/profile',
                element: (
                    <RequireAuth>
                        <Profile />
                    </RequireAuth>
                ),
            },
            {
                path: '/change-password',
                element: (
                    <RequireAuth>
                        <ChangePassword />
                    </RequireAuth>
                ),
            },
            {
                path: '*',
                element: <NotFound />,
            },
        ],
    },
    {
        path: '/doctor',
        element: (
            <RequireAuth roles={['doctor']}>
                <DashboardLayout />
                <SymptomChatWidget />
            </RequireAuth>
        ),
        errorElement: <RouteError />,
        children: [
            {
                index: true,
                element: <Dashboard />,
            },
            {
                path: 'dashboard',
                element: <Dashboard />,
            },
            {
                path: 'appointments',
                element: <Appointments />,
            },
            {
                path: 'schedule',
                element: <ManageSchedule />,
            },
            {
                path: 'services',
                element: <Services />,
            },
            {
                path: 'profile',
                element: <Profile />,
            },
            {
                path: 'profile/change-password',
                element: <ChangePassword />,
            },
        ],
    },
    {
        path: '/admin',
        element: (
            <RequireAuth roles={['admin']}>
                <DashboardLayout />
                <SymptomChatWidget />
            </RequireAuth>
        ),
        errorElement: <RouteError />,
        children: [
            {
                index: true,
                element: <AdminDashboard />,
            },
            {
                path: 'appointments',
                element: <AdminAppointments />,
            },
            {
                path: 'doctors',
                element: <AdminDoctors />,
            },
            {
                path: 'doctors/:doctorId',
                element: <AdminDoctorEdit />,
            },
            {
                path: 'users',
                element: <AdminUsers />,
            },
            {
                path: 'reviews',
                element: <AdminReviews />,
            },
            {
                path: 'profile',
                element: <Profile />,
            },
            {
                path: 'profile/change-password',
                element: <ChangePassword />,
            },
        ],
    },
])

export default router
