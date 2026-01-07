import React, { useState, useEffect } from 'react';
import { Box, Thermometer, Droplets, RefreshCw, ShoppingCart, Heart, ShieldCheck } from 'lucide-react';
import { useMarket } from '../context/MarketContext';
import { useAuth } from '../context/AuthContext';
import PassportModal from '../components/PassportModal';
import { useTranslation } from 'react-i18next';

const cropTypes = [
    { name: 'Spinach', shelfLife: 5 },
    { name: 'Apples (Fuji)', shelfLife: 21 },
    { name: 'Onions', shelfLife: 30 },
    { name: 'Potatoes', shelfLife: 60 },
    { name: 'Strawberries', shelfLife: 3 },
    { name: 'Tomatoes', shelfLife: 7 }
];

const initialCrates = Array.from({ length: 6 }).map((_, i) => {
    const crop = cropTypes[i % cropTypes.length];
    return {
        id: i + 1,
        temp: 24,
        humidity: 65,
        content: crop.name,
        quantity: '50kg',
        status: 'good',
        shelfLife: crop.shelfLife,
        isListed: false
    };
});

const Storage = () => {
    const { t } = useTranslation();
    const { addListing, listings } = useMarket();
    const { user } = useAuth();

    // NEW State for Passport Modal
    const [passportCrate, setPassportCrate] = useState(null);

    const [crates, setCrates] = useState(() => {
        try {
            const saved = localStorage.getItem('storage_crates');
            if (saved) {
                const parsed = JSON.parse(saved);
                // Validate data integrity
                if (Array.isArray(parsed) && parsed.length === 6 && parsed.every(c => !isNaN(c.temp))) {
                    return parsed;
                }
            }
        } catch (e) {
            console.error("Failed to load crates", e);
        }
        return initialCrates;
    });

    useEffect(() => {
        localStorage.setItem('storage_crates', JSON.stringify(crates));
    }, [crates]);

    // Sync with Market Listings to persist 'isListed' state
    useEffect(() => {
        // Update local crates if they are found in market
        setCrates(prev => prev.map(c => {
            const isFound = listings.find(l => l.crateId === c.id);
            return isFound ? { ...c, isListed: true } : { ...c, isListed: false };
        }));
    }, [listings]); // Run whenever listings change (e.g. if sold/removed)

    // Simulation Logic
    useEffect(() => {
        const interval = setInterval(() => {
            setCrates(currentCrates => currentCrates.map(crate => {
                // Crate 4 and 6 will change state to "Need to Sell"
                // Crate 4 changes rapidly and STAYS BAD (Permanent Issue)
                const isHighRisk = crate.id === 4;
                const isModerateRisk = crate.id === 6;

                let newTemp = crate.temp;

                if (isHighRisk) {
                    // Logic: If already bad, stay bad or get worse. Never recover.
                    if (crate.status === 'danger' || crate.status === 'warning') {
                        newTemp += (Math.random() * 0.1); // Keep heating up slightly
                    } else {
                        newTemp += (Math.random() * 0.4); // Heat up quickly initially
                    }
                } else if (isModerateRisk) {
                    newTemp += (Math.random() * 0.1); // Slow heating
                } else {
                    newTemp += (Math.random() - 0.5); // Stable fluctuations
                }

                // Ensure temp stays within realistic bounds
                // Force Crate 4 to stay above 27 if it was already bad to prevent state flip
                if (isHighRisk && (crate.status === 'warning' || crate.status === 'danger')) {
                    if (newTemp < 27.5) newTemp = 27.5;
                }

                if (newTemp > 32) newTemp = 32;
                if (newTemp < 18) newTemp = 18;

                let status = 'good';
                if (newTemp > 26) status = 'warning';
                if (newTemp > 29) status = 'danger';

                return { ...crate, temp: newTemp, status };
            }));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const [sellingId, setSellingId] = useState(null);

    const handleSell = (crate) => {
        if (crate.isListed) return;

        setSellingId(crate.id);
        setTimeout(() => {
            // Determine urgency/price
            const isUrgent = crate.status === 'warning' || crate.status === 'danger';
            const price = isUrgent ? '₹10/kg (Discount)' : '₹20/kg';

            addListing({
                id: Date.now(),
                crateId: crate.id, // Reference to lock the crate
                crop: crate.content,
                type: 'Farm Fresh',
                quantity: crate.quantity,
                price: price,
                farmer: user?.name || 'Unknown Farmer',
                location: user?.location || 'Unknown',
                urgent: isUrgent
            });

            setSellingId(null);
            // Mark as listed locally
            setCrates(prev => prev.map(c => c.id === crate.id ? { ...c, isListed: true } : c));
            // Alert removed or changed to toast, but for now just removing the alert to be seamless
        }, 1200);
    };

    return (
        <div className="container" style={{ paddingBottom: '2rem' }}>
            <header style={{ margin: '2rem 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1>{t('storage')}</h1>
                <button className="btn btn-secondary" onClick={() => window.location.reload()}>
                    <RefreshCw size={16} /> {t('refresh')}
                </button>
            </header>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '1.5rem'
            }}>
                {crates.map(crate => (
                    <CrateCard
                        key={crate.id}
                        crate={crate}
                        onSell={() => handleSell(crate)}
                        isSelling={sellingId === crate.id}
                        onPassport={() => setPassportCrate(crate)} // Pass handler
                    />
                ))}
            </div>

            {/* Render Passport Modal if active */}
            {passportCrate && (
                <PassportModal crate={passportCrate} onClose={() => setPassportCrate(null)} />
            )}
        </div>
    );
};

const CrateCard = ({ crate, onSell, isSelling, onPassport }) => {
    const { t } = useTranslation();
    const isWarning = crate.status === 'warning';
    const isDanger = crate.status === 'danger';

    const borderColor = isDanger ? 'var(--color-danger)' : isWarning ? 'var(--color-warning)' : 'transparent';
    const statusColor = isDanger ? 'var(--color-danger)' : isWarning ? 'var(--color-warning)' : 'var(--color-success)';

    return (
        <div className="card" style={{ border: `2px solid ${borderColor} `, position: 'relative' }}>
            <div style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                background: statusColor,
                boxShadow: `0 0 10px ${statusColor} `
            }}></div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{
                    width: '48px',
                    height: '48px',
                    background: '#f1f5f9',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-text-muted)'
                }}>
                    <Box />
                </div>
                <div>
                    <h3 style={{ fontSize: '1.1rem' }}>Crate #{crate.id}</h3>
                    <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>{crate.content} • {crate.quantity}</p>
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '1rem', borderTop: '1px solid #f1f5f9' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Thermometer size={18} className="text-gradient" />
                    <span style={{ fontWeight: 600, fontSize: '1.1rem' }}>{crate.temp.toFixed(1)}°C</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Droplets size={18} style={{ color: '#3b82f6' }} />
                    <span style={{ fontWeight: 600, fontSize: '1.1rem' }}>{crate.humidity.toFixed(0)}%</span>
                </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem', color: 'var(--color-danger)' }}>
                <Heart size={18} fill="var(--color-danger)" style={{ opacity: 0.8 }} />
                <span style={{ fontWeight: 500, fontSize: '0.95rem' }}>{t('shelf_life')}: {crate.shelfLife || 7} {t('days')}</span>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                {/* ID/Passport Button - Small */}
                <button
                    onClick={onPassport}
                    title="Generate Traceability Passport"
                    style={{
                        background: '#f1f5f9', border: 'none', borderRadius: '8px',
                        width: '42px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'var(--color-primary)', cursor: 'pointer'
                    }}
                >
                    <ShieldCheck size={20} />
                </button>

                {/* Sell Button - Large */}
                <button
                    className="btn"
                    onClick={onSell}
                    disabled={crate.isListed}
                    style={{
                        flex: 1,
                        background: crate.isListed ? '#e2e8f0' : (isWarning || isDanger ? 'var(--color-danger)' : 'var(--color-primary)'),
                        color: crate.isListed ? 'var(--color-text-muted)' : 'white',
                        border: 'none',
                        cursor: crate.isListed ? 'default' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        padding: '0.75rem'
                    }}
                >
                    {isSelling ? <RefreshCw size={16} className="spin" /> : <ShoppingCart size={16} />}
                    {isSelling ? t('listing') : (crate.isListed ? t('listed') : (isWarning || isDanger ? t('sell_fast') : t('sell')))}
                </button>
            </div>
            {(isWarning || isDanger) && !crate.isListed && (
                <div style={{ fontSize: '0.7rem', opacity: 0.9, textAlign: 'right', marginTop: '0.25rem', color: 'var(--color-danger)' }}>{t('prevent_loss')}</div>
            )}
        </div>
    );
};

export default Storage;
