import React, { useState, useEffect } from 'react';
import { Thermometer, Droplets, AlertTriangle, CheckCircle, ArrowUpRight, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import MarketChart from '../components/MarketChart';
import AgriMap from '../components/AgriMap';
import { useTranslation } from 'react-i18next';

const Dashboard = () => {
    const { t } = useTranslation();
    // Simulated data state
    const [stats, setStats] = useState({
        temp: 24,
        humidity: 65,
        health: 92
    });
    const [isConnected, setIsConnected] = useState(false);
    const [isConnecting, setIsConnecting] = useState(false);

    // Simulator effect: fluctuate values slightly ONLY IF CONNECTED
    useEffect(() => {
        if (!isConnected) return;

        const interval = setInterval(() => {
            setStats(prev => ({
                temp: 24 + (Math.random() * 2 - 1), // 23-25
                humidity: 65 + (Math.random() * 4 - 2), // 63-67
                health: prev.health // Keep stable for demo
            }));
        }, 3000);
        return () => clearInterval(interval);
    }, [isConnected]);

    const handleConnect = () => {
        setIsConnecting(true);
        setTimeout(() => {
            setIsConnecting(false);
            setIsConnected(true);
        }, 2000); // 2 second delay
    };

    return (
        <div className="container" style={{ paddingBottom: '2rem' }}>
            <header style={{ margin: '2rem 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ marginBottom: '0.5rem' }}>{t('welcome')}</h1>
                    <p style={{ color: 'var(--color-text-muted)' }}>Here's what's happening in your storage today.</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>{t('status')}</div>
                    <div style={{ fontWeight: 600, color: isConnected ? 'var(--color-success)' : 'var(--color-text-muted)' }}>
                        {isConnected ? `• ${t('online')}` : `• ${t('disconnected')}`}
                    </div>
                </div>
            </header>

            {!isConnected ? (
                <div className="card" style={{
                    padding: '4rem',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '1.5rem',
                    border: '2px dashed #cbd5e1'
                }}>
                    <div style={{
                        width: '80px',
                        height: '80px',
                        background: '#f1f5f9',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--color-text-muted)'
                    }}>
                        {isConnecting ? <RefreshCw className="spin" size={40} /> : <AlertTriangle size={40} />}
                    </div>

                    <div>
                        <h2 style={{ marginBottom: '0.5rem' }}>{t('disconnected')}</h2>
                        <p style={{ color: 'var(--color-text-muted)', maxWidth: '400px', margin: '0 auto' }}>
                            Connect to your smart storage hardware to view real-time temperature and moisture levels.
                        </p>
                    </div>

                    <button
                        className="btn btn-primary"
                        onClick={handleConnect}
                        disabled={isConnecting}
                        style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}
                    >
                        {isConnecting ? 'Connecting...' : t('connect_hardware')}
                    </button>
                </div>
            ) : (
                <>
                    {/* Safety Score Card */}
                    <section className="card" style={{
                        background: 'linear-gradient(135deg, var(--color-primary-dark), var(--color-primary))',
                        color: 'white',
                        marginBottom: '2rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        <div style={{ position: 'relative', zIndex: 1 }}>
                            <h2 style={{ fontSize: '1.25rem', opacity: 0.9, marginBottom: '0.5rem', color: 'white' }}>{t('health')}</h2>
                            <div style={{ fontSize: '3.5rem', fontWeight: 800, lineHeight: 1 }}>
                                {stats.health}%
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem', opacity: 0.9 }}>
                                <CheckCircle size={18} /> {t('system_nominal')}
                            </div>
                        </div>

                        {/* Decorative Circle */}
                        <div style={{
                            width: '150px',
                            height: '150px',
                            borderRadius: '50%',
                            border: '10px solid rgba(255,255,255,0.2)',
                            borderTopColor: 'white',
                            transform: 'rotate(45deg)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>A+</div>
                        </div>
                    </section>

                    {/* Stats Grid */}
                    <div className="grid-cols-2" style={{ marginBottom: '2rem' }}>
                        <StatCard
                            icon={<Thermometer className="text-gradient" />}
                            label={t('avg_temp')}
                            value={`${stats.temp.toFixed(1)}°C`}
                            sub="Target: 22-26°C"
                        />
                        <StatCard
                            icon={<Droplets style={{ color: '#3b82f6' }} />}
                            label={t('avg_moisture')}
                            value={`${stats.humidity.toFixed(1)}%`}
                            sub="Target: 60-70%"
                        />
                    </div>

                    {/* Smart Market Insights */}
                    <MarketChart />

                    {/* Live Market Logistics Map */}
                    <div style={{ marginBottom: '2rem' }}>
                        <AgriMap />
                    </div>

                    {/* Quick Actions / Alerts */}
                    <h3 style={{ marginBottom: '1rem' }}>{t('alerts')}</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                        {/* Warning Card */}
                        <div className="card" style={{ borderLeft: '4px solid var(--color-warning)', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <div style={{ padding: '0.5rem', background: '#fef9c3', borderRadius: '50%', color: 'var(--color-warning)' }}>
                                <AlertTriangle size={20} />
                            </div>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontWeight: 600 }}>Crate #04 Temperature Rising</div>
                                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Currently 26.5°C - Check ventilation.</div>
                            </div>
                            <Link to="/storage" className="btn btn-secondary" style={{ padding: '0.5rem' }}>{t('view')}</Link>
                        </div>

                        {/* Info Card */}
                        <div className="card" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <div style={{ padding: '0.5rem', background: '#dcfce7', borderRadius: '50%', color: 'var(--color-primary)' }}>
                                <ArrowUpRight size={20} />
                            </div>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontWeight: 600 }}>Market Prices Update</div>
                                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Tomato prices up by 5% today.</div>
                            </div>
                        </div>

                    </div>
                </>
            )}
        </div>
    );
};

const StatCard = ({ icon, label, value, sub }) => (
    <div className="card" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <div style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', fontWeight: 600 }}>{label}</div>
            {icon}
        </div>
        <div style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.25rem' }}>{value}</div>
        <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{sub}</div>
    </div>
);

export default Dashboard;
