import { Outlet } from 'react-router'
import Footer from '../components/common/Footer'
import Navbar from '../components/common/Navbar'

const Root = () => {
    return (
        <div className='min-h-screen flex flex-col'>
            <Navbar />

            <main className='flex-1'>
                <Outlet />
            </main>

            <Footer />
        </div>
    )
}

export default Root
