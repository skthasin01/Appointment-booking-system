import { Outlet } from 'react-router'
import GuestOnly from '../components/common/GuestOnly'

export default function AuthLayout() {
    return (
        <div className='min-h-screen bg-base-200'>
            <GuestOnly>
                <Outlet />
            </GuestOnly>
        </div>
    )
}
