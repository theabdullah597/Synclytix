import { Helmet } from 'react-helmet-async'
import { CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const values = [
    'Building interfaces developers love',
    'Eliminating ambiguity in integration',
    'Designing for maintainability and long-term support',
    'Aligning engineering delivery with compliance and security needs',
]

const philosophy = [
    {
        title: 'Engineering Philosophy',
        content: 'We approach every SDK as a product that will be adopted, debugged, and maintained by teams who weren\'t in the room when it was designed. That means clean APIs, predictable behaviour, and documentation that treats the reader as an equal.',
    },
    {
        title: 'Delivery Standards',
        content: 'We don\'t ship rough prototypes. Every engagement produces a versioned release with tests, documentation, release automation and migration support. We deliver what a developer team needs to confidently go to production.',
    },
    {
        title: 'UK Registration',
        content: 'SYNCLYTIX LTD is a registered software engineering business in England & Wales. Company No. 17023217. We operate with full transparency and professional standards in all engagements.',
    },
]

export default function About() {
    return (
        <>
            <Helmet>
                <title>About SYNCLYTIX LTD | SDK Engineering</title>
                <meta name="description" content="SYNCLYTIX LTD is a UK software engineering business specialising in SDK development and integration systems." />
            </Helmet>

            {/* Hero */}
            <section className="relative pt-32 pb-20 hero-grid overflow-hidden">
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(47,128,237,0.06), rgba(0,194,168,0.04))' }} />
                <div className="container-custom relative z-10">
                    <div className="max-w-3xl">
                        <div className="section-tag">About</div>
                        <h1 className="font-poppins font-bold text-4xl md:text-5xl text-text-primary mt-3 mb-6">
                            Engineering focus.{' '}
                            <span className="gradient-text">Documentation discipline.</span>{' '}
                            Production mindset.
                        </h1>
                        <p className="text-text-secondary text-lg leading-relaxed">
                            SYNCLYTIX LTD is a UK software engineering business specialising in SDK development and integration systems. We work with product teams who need their platform to be easy to integrate, hard to misuse, and reliable under real-world conditions.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission + Values */}
            <section className="section-padding">
                <div className="container-custom grid lg:grid-cols-2 gap-16 items-start">
                    <div>
                        <div className="section-tag">Mission</div>
                        <h2 className="font-poppins font-bold text-3xl text-text-primary mt-2 mb-6">
                            We care about:
                        </h2>
                        <div className="space-y-4">
                            {values.map((v, i) => (
                                <div key={i} className="flex items-start gap-3">
                                    <CheckCircle size={18} className="text-accent-teal mt-0.5 shrink-0" />
                                    <span className="text-text-secondary">{v}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Feature Graphic */}
                    <div className="glass-card overflow-hidden rounded-card aspect-video relative flex items-center justify-center p-8 group">
                        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoNTYsIDE4OSwgMjQ4LCAwLjE1KSIvPjwvc3ZnPg==')] opacity-30"></div>
                        <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/20 to-teal-900/20"></div>
                        <div className="relative z-10 w-32 h-32 rounded-full border border-sky-400/20 flex items-center justify-center bg-slate-900/50 backdrop-blur-md shadow-[0_0_50px_rgba(56,189,248,0.15)] group-hover:scale-105 transition-transform duration-500">
                            <img
                                src="/assets/logo.png"
                                alt="SYNCLYTIX"
                                className="h-10 w-auto object-contain"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Philosophy blocks */}
            <section className="section-padding" style={{ background: '#0d1526' }}>
                <div className="container-custom">
                    <div className="grid md:grid-cols-3 gap-6">
                        {philosophy.map((p, i) => (
                            <div key={i} className="glass-card p-8">
                                <h3 className="font-poppins font-semibold text-text-primary text-lg mb-4">{p.title}</h3>
                                <p className="text-text-secondary text-sm leading-relaxed">{p.content}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Signature banner */}
            <section className="py-12">
                <div className="container-custom">
                    <div className="glass-card overflow-hidden rounded-card p-12 text-center flex flex-col items-center justify-center relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 via-sky-900/10 to-teal-900/20"></div>
                        <h3 className="font-poppins font-semibold text-text-primary text-2xl mb-4 relative z-10 tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-teal-400">
                            SYNCLYTIX
                        </h3>
                        <p className="text-text-secondary max-w-lg relative z-10">
                            We deliver what a developer team needs to confidently go to production.
                        </p>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 text-center">
                <div className="container-custom">
                    <h2 className="font-poppins font-bold text-3xl text-text-primary mb-4">
                        Ready to work with us?
                    </h2>
                    <Link to="/contact" className="btn-primary inline-flex mt-4">
                        Start a Conversation <ArrowRight size={16} />
                    </Link>
                </div>
            </section>
        </>
    )
}
