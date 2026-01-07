import React, { useState } from 'react';
import { Upload, Scan, Activity, CheckCircle, AlertTriangle, X } from 'lucide-react';
import '../index.css';

const CropDoctor = () => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [isScanning, setIsScanning] = useState(false);
    const [diagnosis, setDiagnosis] = useState(null);

    const demoImages = [
        { id: 1, url: "/leaf.jpg", label: "Sample Leaf Scan", result: { status: 'danger', title: 'Blight Detected', confidence: '65%', treatment: 'Apply Copper Fungicide immediately. Improve air circulation.' } }
    ];

    const handleImageSelect = (img) => {
        setSelectedImage(img);
        setDiagnosis(null);
        setIsScanning(false);
    };

    const startScan = () => {
        if (!selectedImage) return;
        setIsScanning(true);
        setTimeout(() => {
            setIsScanning(false);
            setDiagnosis(selectedImage.result);
        }, 3000); // 3-second scan animation
    };

    return (
        <div className="container" style={{ paddingBottom: '3rem' }}>
            <header style={{ textAlign: 'center', marginBottom: '3rem', paddingTop: '2rem' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                    <Activity color="var(--color-primary)" size={40} /> AI Crop Doctor
                </h1>
                <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)' }}>
                    Upload a photo of your crop to instantly detect diseases using AI.
                </p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}>
                {/* Left Panel: Upload/Image Area */}
                <div className="card" style={{ minHeight: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#f8fafc', border: '2px dashed #cbd5e1', position: 'relative', overflow: 'hidden' }}>

                    {selectedImage ? (
                        <>
                            <img src={selectedImage.url} alt="Selected" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--radius-md)' }} />

                            {/* Scanning Overlay */}
                            {isScanning && (
                                <div style={{
                                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                                    background: 'linear-gradient(to bottom, transparent, rgba(34, 197, 94, 0.2), transparent)',
                                    zIndex: 10,
                                    animation: 'scan 1.5s linear infinite',
                                    borderBottom: '2px solid var(--color-primary)'
                                }}></div>
                            )}

                            {/* Reset Button */}
                            {!isScanning && (
                                <button
                                    onClick={() => setSelectedImage(null)}
                                    style={{
                                        position: 'absolute', top: '1rem', right: '1rem',
                                        background: 'rgba(0,0,0,0.6)', color: 'white', border: 'none',
                                        borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                                    }}
                                >
                                    <X size={18} />
                                </button>
                            )}
                        </>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '2rem' }}>
                            <Upload size={48} style={{ color: '#94a3b8', marginBottom: '1rem' }} />
                            <h3 style={{ color: '#64748b' }}>Select a Demo Image to Analyze</h3>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                                {demoImages.map(img => (
                                    <div key={img.id} onClick={() => handleImageSelect(img)} style={{ cursor: 'pointer', textAlign: 'center' }}>
                                        <img src={img.url} alt={img.label} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px', border: '2px solid white', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }} />
                                        <div style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: '#64748b' }}>{img.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Right Panel: Controls & Result */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="card">
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Diagnosis Center</h2>

                        {!selectedImage ? (
                            <p style={{ color: 'var(--color-text-muted)' }}>Please select an image to begin the diagnosis.</p>
                        ) : isScanning ? (
                            <div style={{ textAlign: 'center', padding: '2rem' }}>
                                <Scan size={48} className="spin" style={{ color: 'var(--color-primary)', marginBottom: '1rem' }} />
                                <h3>Analyzing Leaf Patterns...</h3>
                                <p style={{ color: 'var(--color-text-muted)' }}>Comparing with 10,000+ disease database...</p>
                            </div>
                        ) : diagnosis ? (
                            <div className="fade-in">
                                <div style={{
                                    background: diagnosis.status === 'healthy' ? '#dcfce7' : diagnosis.status === 'danger' ? '#fee2e2' : '#fef9c3',
                                    color: diagnosis.status === 'healthy' ? '#166534' : diagnosis.status === 'danger' ? '#991b1b' : '#854d0e',
                                    padding: '1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem',
                                    border: `1px solid ${diagnosis.status === 'healthy' ? '#bbf7d0' : diagnosis.status === 'danger' ? '#fecaca' : '#fde047'}`
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                                        {diagnosis.status === 'healthy' ? <CheckCircle size={24} /> : <AlertTriangle size={24} />}
                                        <h3 style={{ fontSize: '1.25rem', margin: 0 }}>{diagnosis.title}</h3>
                                    </div>
                                    <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>Confidence Score: <strong>{diagnosis.confidence}</strong></div>
                                </div>

                                <h4 style={{ marginBottom: '0.5rem' }}>Recommended Treatment:</h4>
                                <p style={{ lineHeight: 1.6, color: 'var(--color-text-main)' }}>{diagnosis.treatment}</p>

                                <button className="btn btn-primary" style={{ marginTop: '1.5rem', width: '100%' }} onClick={() => setSelectedImage(null)}>
                                    Analyze Another Crop
                                </button>
                            </div>
                        ) : (
                            <div style={{ textAlign: 'center' }}>
                                <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-main)' }}>
                                    Image loaded successfully. Ready to scan.
                                </p>
                                <button
                                    className="btn btn-primary"
                                    style={{ width: '100%', padding: '1rem', fontSize: '1.1rem', gap: '0.75rem' }}
                                    onClick={startScan}
                                >
                                    <Scan size={20} /> Start AI Diagnosis
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CropDoctor;
