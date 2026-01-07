import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { X, ShieldCheck, Thermometer, Calendar, Leaf } from 'lucide-react';

const PassportModal = ({ crate, onClose }) => {
    if (!crate) return null;

    // Simulate Blockchain ID based on crate ID and content
    const blockchainId = `BLK-${crate.id}-${Date.now().toString(36).toUpperCase()}-${crate.content.substring(0, 3).toUpperCase()}`;
    const harvestDate = new Date();
    harvestDate.setDate(harvestDate.getDate() - (10 - crate.shelfLife)); // Rough estimate based on shelf life

    const passportData = JSON.stringify({
        id: blockchainId,
        crop: crate.content,
        farmer: "Vidhi Ithule", // Should come from auth context ideally
        quality: "Grade A+",
        origin: "Pune Farms, Sector 4"
    });

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.6)',
            backdropFilter: 'blur(4px)',
            zIndex: 2000,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            animation: 'fadeIn 0.2s ease-out'
        }}>
            <div className="card" style={{
                width: '90%', maxWidth: '500px',
                padding: '0',
                overflow: 'hidden',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                border: '1px solid #e2e8f0'
            }}>
                {/* Header - Authentic/Premium Look */}
                <div style={{
                    background: 'linear-gradient(135deg, #1e293b, #0f172a)',
                    color: '#f8fafc',
                    padding: '1.5rem',
                    position: 'relative'
                }}>
                    <button onClick={onClose} style={{
                        position: 'absolute', top: '1rem', right: '1rem',
                        background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white',
                        borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <X size={18} />
                    </button>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                        <ShieldCheck size={28} style={{ color: '#4ade80' }} />
                        <h2 style={{ fontSize: '1.5rem', margin: 0, letterSpacing: '0.5px' }}>Digital Crop Passport</h2>
                    </div>
                    <p style={{ opacity: 0.8, fontSize: '0.9rem', paddingLeft: '2.5rem' }}>Blockchain Verified Traceability</p>
                </div>

                {/* Body */}
                <div style={{ padding: '2rem' }}>

                    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', marginBottom: '2rem' }}>
                        {/* QR Code Section */}
                        <div style={{
                            background: 'white',
                            padding: '10px',
                            border: '2px solid #e2e8f0',
                            borderRadius: '12px',
                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                        }}>
                            <QRCodeSVG value={passportData} size={120} level={"H"} />
                            <div style={{ fontSize: '0.7rem', textAlign: 'center', marginTop: '0.5rem', fontWeight: 600, color: '#64748b' }}>
                                SCAN TO VERIFY
                            </div>
                        </div>

                        {/* Key Details */}
                        <div style={{ flex: 1 }}>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Crop ID</label>
                                <div style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '1.1rem', color: '#334155' }}>{blockchainId.substring(0, 14)}...</div>
                            </div>
                            <div>
                                <label style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Quality Grade</label>
                                <div style={{ color: '#166534', fontWeight: 800, fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    Premium A+ <ShieldCheck size={18} />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Timeline / History */}
                    <div style={{ background: '#f8fafc', borderRadius: '8px', padding: '1rem' }}>
                        <h4 style={{ fontSize: '0.9rem', marginBottom: '1rem', color: '#475569', textTransform: 'uppercase' }}>Journey History</h4>

                        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.9rem' }}>
                            <div style={{ flex: 1, display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                                <Calendar size={18} style={{ color: '#3b82f6', marginTop: '2px' }} />
                                <div>
                                    <div style={{ fontWeight: 600 }}>Harvested</div>
                                    <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{harvestDate.toLocaleDateString()}</div>
                                </div>
                            </div>
                            <div style={{ flex: 1, display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                                <Thermometer size={18} style={{ color: '#f59e0b', marginTop: '2px' }} />
                                <div>
                                    <div style={{ fontWeight: 600 }}>Storage Avg</div>
                                    <div style={{ fontSize: '0.8rem', color: '#64748b' }}>24.2°C (Optimal)</div>
                                </div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', marginTop: '1rem' }}>
                            <Leaf size={18} style={{ color: '#22c55e', marginTop: '2px' }} />
                            <div>
                                <div style={{ fontWeight: 600 }}>Origin Certified</div>
                                <div style={{ fontSize: '0.8rem', color: '#64748b' }}>FarmAssist Verified Partner • Pune</div>
                            </div>
                        </div>
                    </div>

                    <button className="btn btn-primary" onClick={onClose} style={{ width: '100%', marginTop: '2rem', padding: '1rem' }}>
                        Download Certificate
                    </button>

                </div>
            </div>
        </div>
    );
};

export default PassportModal;
