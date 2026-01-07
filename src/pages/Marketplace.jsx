import React, { useState } from 'react';
import { useMarket } from '../context/MarketContext';
import { useAuth } from '../context/AuthContext';
import { MapPin, Tag, ShoppingCart, AlertTriangle, CheckCircle, RefreshCw } from 'lucide-react';
import '../index.css';

const Marketplace = () => {
    const { listings, addListing, buyListing } = useMarket(); // Need addListing here now
    const { user } = useAuth();
    const [filterUrgent, setFilterUrgent] = useState(false);
    const [purchasedId, setPurchasedId] = useState(null);

    // Manual Listing State
    const [showForm, setShowForm] = useState(false);
    const [newItem, setNewItem] = useState({ crop: '', quantity: '', price: '' });

    const filteredListings = filterUrgent
        ? listings.filter(l => l.urgent)
        : listings;

    const handleManualList = (e) => {
        e.preventDefault();
        addListing({
            id: Date.now(),
            crop: newItem.crop,
            type: 'Manual Listing',
            quantity: newItem.quantity + 'kg',
            price: '₹' + newItem.price + '/kg',
            farmer: user?.name,
            location: user?.location,
            urgent: false
        });
        setShowForm(false);
        setNewItem({ crop: '', quantity: '', price: '' });
    };

    const [processingId, setProcessingId] = useState(null);

    const handleBuy = (id) => {
        setProcessingId(id);
        setTimeout(() => {
            setProcessingId(null);
            setPurchasedId(id);
            setTimeout(() => {
                buyListing(id, user?.name || 'Unknown Buyer');
                setPurchasedId(null);
            }, 1000); // 1s Success message
        }, 1500); // 1.5s Processing
    };

    return (
        <div className="container" style={{ paddingBottom: '2rem' }}>
            <header style={{ margin: '2rem 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1>Marketplace</h1>
                    <p style={{ color: 'var(--color-text-muted)' }}>Welcome, {user?.name}. Source fresh produce directly from farmers.</p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    {user?.role === 'farmer' && (
                        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
                            {showForm ? 'Cancel' : '+ Add Crop'}
                        </button>
                    )}

                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontWeight: 500 }}>
                        <input
                            type="checkbox"
                            checked={filterUrgent}
                            onChange={(e) => setFilterUrgent(e.target.checked)}
                            style={{ width: '18px', height: '18px', accentColor: 'var(--color-danger)' }}
                        />
                        Show Urgent Deals Only
                    </label>
                </div>
            </header>

            {showForm && (
                <div className="card" style={{ padding: '1.5rem', marginBottom: '2rem', border: '1px solid var(--color-primary-light)' }}>
                    <h3>List New Crop</h3>
                    <form onSubmit={handleManualList} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end', marginTop: '1rem', flexWrap: 'wrap' }}>
                        <div>
                            <label style={{ fontSize: '0.875rem' }}>Crop Name</label>
                            <input required type="text" placeholder="e.g. Onions" value={newItem.crop} onChange={e => setNewItem({ ...newItem, crop: e.target.value })} style={{ padding: '0.5rem', display: 'block' }} />
                        </div>
                        <div>
                            <label style={{ fontSize: '0.875rem' }}>Quantity (kg)</label>
                            <input required type="number" placeholder="100" value={newItem.quantity} onChange={e => setNewItem({ ...newItem, quantity: e.target.value })} style={{ padding: '0.5rem', display: 'block' }} />
                        </div>
                        <div>
                            <label style={{ fontSize: '0.875rem' }}>Price (₹/kg)</label>
                            <input required type="number" placeholder="20" value={newItem.price} onChange={e => setNewItem({ ...newItem, price: e.target.value })} style={{ padding: '0.5rem', display: 'block' }} />
                        </div>
                        <button type="submit" className="btn btn-primary">Submit Listing</button>
                    </form>
                </div>
            )}

            {filteredListings.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--color-text-muted)' }}>
                    <ShoppingCart size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                    <p>No listings found matching your criteria.</p>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
                    {filteredListings.map(item => (
                        <div key={item.id} className="card" style={{ position: 'relative', border: item.urgent ? '2px solid var(--color-warning)' : '1px solid #e2e8f0' }}>

                            {item.urgent && (
                                <div style={{
                                    position: 'absolute',
                                    top: '-12px',
                                    left: '1rem',
                                    background: 'var(--color-warning)',
                                    color: 'black',
                                    padding: '0.25rem 0.75rem',
                                    borderRadius: '20px',
                                    fontSize: '0.75rem',
                                    fontWeight: 'bold',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.25rem'
                                }}>
                                    <AlertTriangle size={12} /> Spoiling Soon - Discounted!
                                </div>
                            )}

                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <h3 style={{ fontSize: '1.25rem' }}>{item.crop}</h3>
                                <span style={{
                                    background: 'var(--color-primary)',
                                    color: 'white',
                                    padding: '0.25rem 0.75rem',
                                    borderRadius: '6px',
                                    fontSize: '0.875rem',
                                    fontWeight: 600
                                }}>{item.price}</span>
                            </div>

                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                                <Badge icon={<Tag size={14} />} label={item.type} />
                                <Badge icon={<MapPin size={14} />} label={item.location} />
                            </div>

                            <div style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                                <div>Quantity: <strong style={{ color: 'var(--color-text-main)' }}>{item.quantity}</strong></div>
                                <div>Farmer: {item.farmer} {item.farmer === user?.name && <span style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>(You)</span>}</div>
                            </div>

                            {user?.role === 'vendor' ? (
                                <button
                                    className="btn"
                                    onClick={() => handleBuy(item.id)}
                                    disabled={purchasedId === item.id}
                                    style={{
                                        width: '100%',
                                        background: purchasedId === item.id ? 'var(--color-success)' : 'var(--color-text-main)',
                                        color: 'white'
                                    }}
                                >
                                    {purchasedId === item.id ? (
                                        <><CheckCircle size={18} /> Purchase Confirmed</>
                                    ) : processingId === item.id ? (
                                        <><RefreshCw size={18} className="spin" /> Processing...</>
                                    ) : (
                                        "Purchase Now"
                                    )}
                                </button>
                            ) : (
                                <div style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    borderRadius: 'var(--radius-md)',
                                    background: '#f1f5f9',
                                    color: 'var(--color-text-muted)',
                                    textAlign: 'center',
                                    fontSize: '0.875rem'
                                }}>
                                    {item.farmer === user?.name ? "Listed by You" : "Only Vendors can Purchase"}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

const Badge = ({ icon, label }) => (
    <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.25rem',
        fontSize: '0.8rem',
        padding: '0.25rem 0.5rem',
        background: '#f1f5f9',
        borderRadius: '4px',
        color: 'var(--color-text-muted)'
    }}>
        {icon} {label}
    </div>
);

export default Marketplace;
