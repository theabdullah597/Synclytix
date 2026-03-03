import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/solutions', label: 'Solutions' },
    { to: '/sdk-engineering', label: 'SDK Engineering' },
    { to: '/industries', label: 'Industries' },
    { to: '/case-studies', label: 'Case Studies' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
]

export default function Header() {
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const location = useLocation()

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        setMobileOpen(false)
    }, [location])

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? 'bg-slate-900/80 backdrop-blur-md border-b border-[rgba(56,189,248,0.1)]'
                : 'bg-transparent'
                }`}
        >
            <div className="container-custom">
                <div className="flex items-center justify-between h-18 py-4">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <img
                            src="/assets/logo.png"
                            alt="SYNCLYTIX LTD"
                            className="h-8 md:h-10 w-auto object-contain"
                        />
                        <span className="font-poppins font-semibold text-text-primary text-lg sm:text-xl tracking-tight">
                            SYNCLYTIX
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-1">
                        {navLinks.map(({ to, label }) => (
                            <NavLink
                                key={to}
                                to={to}
                                end={to === '/'}
                                className={({ isActive }) =>
                                    `px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${isActive
                                        ? 'text-accent-blue bg-accent-blue/10'
                                        : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
                                    }`
                                }
                            >
                                {label}
                            </NavLink>
                        ))}
                    </nav>

                    {/* CTA + Mobile toggle */}
                    <div className="flex items-center gap-3">
                        <Link
                            to="/contact"
                            className="hidden sm:inline-flex btn-primary text-sm px-4 py-2"
                        >
                            Book a Call
                        </Link>
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="lg:hidden p-2 rounded-md text-text-secondary hover:text-text-primary hover:bg-white/5 transition-colors"
                            aria-label="Toggle Menu"
                        >
                            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div
                className={`lg:hidden transition-all duration-300 overflow-hidden ${mobileOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
                    }`}
                style={{ background: 'rgba(15,23,42,0.98)', backdropFilter: 'blur(16px)' }}
            >
                <div className="container-custom py-4 flex flex-col gap-1">
                    {navLinks.map(({ to, label }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={to === '/'}
                            className={({ isActive }) =>
                                `px-4 py-3 rounded-lg text-sm font-medium transition-colors ${isActive
                                    ? 'text-accent-blue bg-accent-blue/10'
                                    : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
                                }`
                            }
                        >
                            {label}
                        </NavLink>
                    ))}
                    <Link to="/contact" className="btn-primary mt-2 justify-center text-sm">
                        Book a Technical Call
                    </Link>
                </div>
            </div>
        </header>
    )
}
