import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sprout, BarChart3, ShieldCheck, ChevronRight, Languages } from 'lucide-react';
import '../index.css';

const Landing = () => {
    const [lang, setLang] = useState('en');

    const content = {
        en: {
            title: "Smart Harvest Management",
            subtitle: "Empowering farmers with technology to reduce post-harvest losses and maximize profits.",
            cta: "Get Started",
            features: [
                { title: "Smart Monitoring", desc: "Real-time tracking of temperature & humidity.", icon: <BarChart3 className="text-primary" /> },
                { title: "Expert Knowledge", desc: "Localized guides for better handling.", icon: <Sprout className="text-primary" /> },
                { title: "Safe Storage", desc: "Alerts to prevent spoilage.", icon: <ShieldCheck className="text-primary" /> }
            ]
        },
        hi: {
            title: "स्मार्ट फसल प्रबंधन",
            subtitle: "फसल के बाद के नुकसान को कम करने और मुनाफा बढ़ाने के लिए किसानों को सशक्त बनाना।",
            cta: "शुरू करें",
            features: [
                { title: "स्मार्ट निगरानी", desc: "तापमान और नमी की रियल-टाइम जानकारी।", icon: <BarChart3 className="text-primary" /> },
                { title: "विशेषज्ञ सलाह", desc: "बेहतर देखभाल के लिए स्थानीय गाइड।", icon: <Sprout className="text-primary" /> },
                { title: "सुरक्षित भंडारण", desc: "फसल खराब होने से बचाने के लिए अलर्ट।", icon: <ShieldCheck className="text-primary" /> }
            ]
        }
    };

    const t = content[lang];

    return (
        <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom, var(--color-bg-body), #f0fdf4)' }}>
            {/* Header */}
            <header className="container" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-primary-dark)' }}>
                    <div style={{ width: '40px', height: '40px', background: 'var(--color-primary)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>FA</div>
                    FarmAssist
                </div>

                <button
                    onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
                    className="btn btn-secondary"
                    style={{ gap: '0.5rem' }}
                >
                    <Languages size={18} />
                    {lang === 'en' ? 'हिंदी' : 'English'}
                </button>
            </header>

            {/* Hero */}
            <main className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', lineHeight: '1.1' }}>
                        <span className="text-gradient">{t.title}</span>
                    </h1>
                    <p style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
                        {t.subtitle}
                    </p>

                    <Link to="/dashboard" className="btn btn-primary" style={{ fontSize: '1.25rem', padding: '1rem 2.5rem', borderRadius: '50px' }}>
                        {t.cta} <ChevronRight />
                    </Link>
                </div>

                {/* Feature Cards */}
                <div className="grid-cols-2" style={{
                    marginTop: '6rem',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '2rem',
                    textAlign: 'left'
                }}>
                    {t.features.map((f, i) => (
                        <div key={i} className="card" style={{ padding: '2rem' }}>
                            <div style={{
                                width: '50px',
                                height: '50px',
                                background: '#dcfce7',
                                borderRadius: '12px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '1rem',
                                color: 'var(--color-primary)'
                            }}>
                                {f.icon}
                            </div>
                            <h3 style={{ marginBottom: '0.5rem' }}>{f.title}</h3>
                            <p style={{ color: 'var(--color-text-muted)' }}>{f.desc}</p>
                        </div>
                    ))}
                </div>
            </main>

            {/* Decorative Blob */}
            <div style={{
                position: 'fixed',
                top: '-20%',
                right: '-10%',
                width: '600px',
                height: '600px',
                background: 'radial-gradient(circle, rgba(74,222,128,0.1) 0%, rgba(255,255,255,0) 70%)',
                zIndex: -1,
                pointerEvents: 'none'
            }}></div>
        </div>
    );
};

export default Landing;
