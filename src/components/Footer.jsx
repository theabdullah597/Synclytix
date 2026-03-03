import { Link } from 'react-router-dom'
import { Mail, ExternalLink, Phone, MapPin } from 'lucide-react'

const footerLinks = [
    { to: '/', label: 'Home' },
    { to: '/solutions', label: 'Solutions' },
    { to: '/sdk-engineering', label: 'SDK Engineering' },
    { to: '/industries', label: 'Industries' },
    { to: '/case-studies', label: 'Case Studies' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
]

export default function Footer() {
    return (
        <footer className="border-t relative overflow-hidden" style={{ borderColor: 'rgba(56,189,248,0.1)', background: '#050912' }}>
            {/* Top glow */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-800/40 to-transparent"></div>
            <div className="container-custom py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link to="/" className="flex items-baseline">
                            <img
                                src="/assets/logo.png"
                                alt="SYNCLYTIX LTD"
                                className="h-16 w-auto object-contain mb-2"
                            />
                        </Link>
                        <p className="text-text-secondary text-sm leading-relaxed max-w-xs">
                            Enterprise-grade SDK engineering and integration infrastructure for fintech, SaaS and enterprise platforms.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h4 className="font-poppins font-semibold text-text-primary text-sm uppercase tracking-widest mb-4">Navigation</h4>
                        <ul className="space-y-2">
                            {footerLinks.map(({ to, label }) => (
                                <li key={to}>
                                    <Link
                                        to={to}
                                        className="text-text-secondary hover:text-text-primary text-sm transition-colors duration-200"
                                    >
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-poppins font-semibold text-text-primary text-sm uppercase tracking-widest mb-4">Contact</h4>
                        <div className="space-y-3">
                            <a
                                href="mailto:hello@synclytix.com"
                                className="flex items-center gap-2 text-text-secondary hover:text-accent-blue text-sm transition-colors duration-200"
                            >
                                <Mail size={14} />
                                info@synclytix.co.uk
                            </a>
                            <a
                                href="tel:+442079460517"
                                className="flex items-center gap-2 text-text-secondary hover:text-accent-blue text-sm transition-colors duration-200"
                            >
                                <Phone size={14} />
                                +44 20 7946 0517
                            </a>
                            <div className="flex items-start gap-2 text-text-secondary text-sm">
                                <MapPin size={14} className="mt-1 shrink-0" />
                                <span>5 Brayford Square.<br />London, England, E1 0SG</span>
                            </div>
                            <p className="text-text-secondary text-sm pt-2">
                                Company No.{' '}
                                <span className="text-text-primary font-mono text-xs">17023217</span>
                            </p>
                            <p className="text-text-secondary text-xs">
                                Registered in England &amp; Wales
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom strip */}
                <div
                    className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
                    style={{ borderTop: '1px solid rgba(47,128,237,0.1)' }}
                >
                    <p className="text-text-secondary text-xs">
                        © SYNCLYTIX LTD. All rights reserved.
                    </p>
                    <p className="text-text-secondary text-xs">
                        UK-registered software engineering business
                    </p>
                </div>
            </div>
        </footer>
    )
}
