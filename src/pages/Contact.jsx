import { Helmet } from 'react-helmet-async'
import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import { ArrowRight, CheckCircle, Mail, Phone, MapPin } from 'lucide-react'

const sdkTypes = ['Web', 'Mobile', 'Backend', 'Multi-platform']

const hints = [
    'Your product and target platforms',
    'Current API style (REST/gRPC/webhooks)',
    'Authentication method (OAuth/JWT/HMAC)',
    'Timeline and release goals',
    'Any compliance/security constraints',
]

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        email: '',
        sdkType: '',
        projectSummary: '',
        platformRequirements: '',
    })
    const [submitted, setSubmitted] = useState(false)
    const [submitting, setSubmitting] = useState(false)

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const form = useRef()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setSubmitting(true)

        try {
            await emailjs.sendForm(
                import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID',
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID',
                form.current,
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY'
            )
            setSubmitted(true)
        } catch (error) {
            console.error('EmailJS Error:', error)
            alert('Failed to send enquiry. Please try again.')
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <>
            <Helmet>
                <title>Contact SYNCLYTIX | SDK & Integration Enquiries</title>
                <meta name="description" content="Let's discuss your SDK or integration project. Whether launching a new API, rebuilding an existing SDK, or expanding platforms, SYNCLYTIX can help." />
            </Helmet>

            {/* Hero */}
            <section className="relative pt-32 pb-20 hero-grid overflow-hidden">
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(47,128,237,0.06), rgba(0,194,168,0.04))' }} />
                <div className="container-custom relative z-10">
                    <div className="max-w-2xl">
                        <div className="section-tag">Contact</div>
                        <h1 className="font-poppins font-bold text-4xl md:text-5xl text-text-primary mt-3 mb-6">
                            Let's discuss your SDK or integration project.
                        </h1>
                        <p className="text-text-secondary text-lg leading-relaxed">
                            Whether you're launching a new API, rebuilding an existing SDK, or expanding to new platforms, we'll help you define the right architecture and deliver a production-ready release.
                        </p>
                    </div>
                </div>
            </section>

            {/* Form + Sidebar */}
            <section className="section-padding">
                <div className="container-custom grid lg:grid-cols-3 gap-12">
                    {/* Sidebar */}
                    <div className="space-y-8">
                        <div className="glass-card p-6">
                            <h3 className="font-poppins font-semibold text-text-primary mb-4">What to include</h3>
                            <ul className="space-y-3">
                                {hints.map((h, i) => (
                                    <li key={i} className="flex items-start gap-2">
                                        <CheckCircle size={14} className="text-accent-teal mt-0.5 shrink-0" />
                                        <span className="text-text-secondary text-xs">{h}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="glass-card p-6">
                            <p className="text-text-secondary text-xs mb-2">Or reach us directly:</p>
                            <a
                                href="mailto:info@synclytix.co.uk"
                                className="flex items-center gap-3 text-accent-blue text-sm hover:text-accent-teal transition-colors mb-3"
                            >
                                <Mail size={16} />
                                info@synclytix.co.uk
                            </a>
                            <a
                                href="tel:+442079460517"
                                className="flex items-center gap-3 text-text-secondary hover:text-accent-teal transition-colors mb-3"
                            >
                                <Phone size={16} />
                                +44 20 7946 0517
                            </a>
                            <div className="flex items-start gap-3 text-text-secondary text-sm mb-6">
                                <MapPin size={16} className="mt-0.5 shrink-0" />
                                <span>5 Brayford Square.<br />London, England, E1 0SG</span>
                            </div>

                            <h3 className="font-poppins font-semibold text-text-primary text-sm mb-3">Location</h3>
                            <div className="rounded-lg overflow-hidden w-full h-48 border border-[#2F80ED]/20">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.003920956897!2d-0.05318188422998822!3d51.51347067963628!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487602d3345885f9%3A0xe53fa04b3a4e1017!2s5%20Brayford%20Square%2C%20London%20E1%200SG%2C%20UK!5e0!3m2!1sen!2s!4v1716900000000!5m2!1sen!2s"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                ></iframe>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="lg:col-span-2">
                        {submitted ? (
                            <div className="glass-card p-12 text-center">
                                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: 'linear-gradient(135deg, #2F80ED, #00C2A8)' }}>
                                    <CheckCircle size={28} className="text-white" />
                                </div>
                                <h2 className="font-poppins font-bold text-2xl text-text-primary mb-3">Enquiry Sent</h2>
                                <p className="text-text-secondary">
                                    Thank you for reaching out. We'll review your project details and respond within 1–2 business days.
                                </p>
                            </div>
                        ) : (
                            <form ref={form} onSubmit={handleSubmit} className="glass-card p-8 space-y-6">
                                <div className="grid sm:grid-cols-2 gap-6">
                                    {/* Name */}
                                    <div>
                                        <label className="block text-xs font-medium text-text-secondary mb-2 uppercase tracking-wider">Name <span className="text-red-400">*</span></label>
                                        <input
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Your full name"
                                            className="w-full px-4 py-3 rounded-lg text-sm text-text-primary placeholder-text-secondary/50 outline-none focus:ring-1 transition-all"
                                            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(47,128,237,0.2)', focusBorderColor: '#2F80ED' }}
                                        />
                                    </div>
                                    {/* Company */}
                                    <div>
                                        <label className="block text-xs font-medium text-text-secondary mb-2 uppercase tracking-wider">Company</label>
                                        <input
                                            name="company"
                                            value={formData.company}
                                            onChange={handleChange}
                                            placeholder="Your company name"
                                            className="w-full px-4 py-3 rounded-lg text-sm text-text-primary placeholder-text-secondary/50 outline-none transition-all"
                                            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(47,128,237,0.2)' }}
                                        />
                                    </div>
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="block text-xs font-medium text-text-secondary mb-2 uppercase tracking-wider">Email <span className="text-red-400">*</span></label>
                                    <input
                                        name="email"
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="you@company.com"
                                        className="w-full px-4 py-3 rounded-lg text-sm text-text-primary placeholder-text-secondary/50 outline-none transition-all"
                                        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(47,128,237,0.2)' }}
                                    />
                                </div>

                                {/* SDK Type */}
                                <div>
                                    <label className="block text-xs font-medium text-text-secondary mb-2 uppercase tracking-wider">SDK Type</label>
                                    <select
                                        name="sdkType"
                                        value={formData.sdkType}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-lg text-sm text-text-primary outline-none transition-all"
                                        style={{ background: '#111827', border: '1px solid rgba(47,128,237,0.2)' }}
                                    >
                                        <option value="">Select SDK type…</option>
                                        {sdkTypes.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>

                                {/* Project Summary */}
                                <div>
                                    <label className="block text-xs font-medium text-text-secondary mb-2 uppercase tracking-wider">Project Summary <span className="text-red-400">*</span></label>
                                    <textarea
                                        name="projectSummary"
                                        required
                                        rows={4}
                                        value={formData.projectSummary}
                                        onChange={handleChange}
                                        placeholder="Describe your project, goals, and current state…"
                                        className="w-full px-4 py-3 rounded-lg text-sm text-text-primary placeholder-text-secondary/50 outline-none resize-none transition-all"
                                        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(47,128,237,0.2)' }}
                                    />
                                </div>

                                {/* Platform Requirements */}
                                <div>
                                    <label className="block text-xs font-medium text-text-secondary mb-2 uppercase tracking-wider">Platform Requirements</label>
                                    <textarea
                                        name="platformRequirements"
                                        rows={3}
                                        value={formData.platformRequirements}
                                        onChange={handleChange}
                                        placeholder="Target platforms, auth mechanisms, compliance constraints…"
                                        className="w-full px-4 py-3 rounded-lg text-sm text-text-primary placeholder-text-secondary/50 outline-none resize-none transition-all"
                                        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(47,128,237,0.2)' }}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="btn-primary w-full justify-center py-4 text-sm"
                                >
                                    {submitting ? 'Sending…' : 'Send Enquiry'}
                                    {!submitting && <ArrowRight size={16} />}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </section>
        </>
    )
}
