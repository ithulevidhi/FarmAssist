import React from 'react';
import { useMarket } from '../context/MarketContext';
import { useAuth } from '../context/AuthContext';
import { FileText, ArrowUpRight, ArrowDownLeft, Calendar, User } from 'lucide-react';

const Transactions = () => {
    const { orders } = useMarket();
    const { user } = useAuth();

    // Filter orders based on role
    const myOrders = orders.filter(order => {
        if (user?.role === 'vendor') return order.buyer === user?.name;
        if (user?.role === 'farmer') return order.farmer === user?.name;
        return false;
    });

    return (
        <div className="container" style={{ paddingBottom: '2rem' }}>
            <header style={{ margin: '2rem 0' }}>
                <h1>Transaction History</h1>
                <p style={{ color: 'var(--color-text-muted)' }}>
                    {user?.role === 'vendor' ? 'Track your purchases and receipts.' : 'Track your sales and revenue.'}
                </p>
            </header>

            {myOrders.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--color-text-muted)', background: '#f8fafc', borderRadius: 'var(--radius-lg)' }}>
                    <FileText size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                    <p>No transactions found.</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {myOrders.map(order => (
                        <div key={order.id} className="card" style={{
                            display: 'flex',
                            flexDirection: 'row', // Row layout for desktop-like feel
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '1rem',
                            flexWrap: 'wrap'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{
                                    width: '50px',
                                    height: '50px',
                                    borderRadius: '50%',
                                    background: user?.role === 'vendor' ? '#dcfce7' : '#dbeafe', // Green for bought, Blue for sold
                                    color: user?.role === 'vendor' ? 'var(--color-primary)' : '#2563eb',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    {user?.role === 'vendor' ? <ArrowDownLeft size={24} /> : <ArrowUpRight size={24} />}
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>
                                        {user?.role === 'vendor' ? `Purchased ${order.crop}` : `Sold ${order.crop}`}
                                    </h3>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', display: 'flex', gap: '1rem' }}>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                            <Calendar size={14} /> {order.date}
                                        </span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                            <User size={14} /> {user?.role === 'vendor' ? `Seller: ${order.farmer}` : `Buyer: ${order.buyer}`}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div style={{ textAlign: 'right', minWidth: '120px' }}>
                                <div style={{ fontWeight: 'bold', fontSize: '1.25rem', color: user?.role === 'vendor' ? 'var(--color-danger)' : 'var(--color-success)' }}>
                                    {user?.role === 'vendor' ? '-' : '+'} {order.price}
                                </div>
                                <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                                    {order.quantity} | {order.type}
                                </div>
                            </div>

                            <div style={{
                                paddingLeft: '1rem',
                                borderLeft: '1px solid #e2e8f0',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: '0.25rem'
                            }}>
                                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Transaction ID</span>
                                <span style={{ fontFamily: 'monospace', background: '#f1f5f9', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem' }}>#{order.id.toString().slice(-6)}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Transactions;
