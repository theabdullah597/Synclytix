import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './Header'
import Footer from './Footer'

export default function Layout() {
    const { pathname } = useLocation()

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }, [pathname])

    return (
        <div className="min-h-screen flex flex-col bg-bg-primary">
            <Header />
            <main
                className="flex-1"
                style={{
                    backgroundImage: "url('/assets/bg1.png')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    backgroundAttachment: 'fixed'
                }}
            >
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}
