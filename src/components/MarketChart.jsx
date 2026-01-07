import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { TrendingUp, TrendingDown, Minus, Info } from 'lucide-react';

// Mock Data for Prototype
const MOCK_DATA = {
    'Tomatoes': {
        data: [
            { day: 'Mon', price: 20 },
            { day: 'Tue', price: 18 },
            { day: 'Wed', price: 22 },
            { day: 'Thu', price: 24 },
            { day: 'Today', price: 25, prediction: 25 },
            { day: 'Sat', prediction: 28 },
            { day: 'Sun', prediction: 32 },
        ],
        recommendation: 'HOLD',
        recColor: '#eab308', // Yellow
        recText: '+28% predicted growth',
        trend: 'up'
    },
    'Potatoes': {
        data: [
            { day: 'Mon', price: 15 },
            { day: 'Tue', price: 15 },
            { day: 'Wed', price: 15 },
            { day: 'Thu', price: 14 },
            { day: 'Today', price: 14, prediction: 14 },
            { day: 'Sat', prediction: 13 },
            { day: 'Sun', prediction: 12 },
        ],
        recommendation: 'SELL NOW',
        recColor: '#ef4444', // Red
        recText: 'Prices dropping soon',
        trend: 'down'
    },
    'Onions': {
        data: [
            { day: 'Mon', price: 40 },
            { day: 'Tue', price: 42 },
            { day: 'Wed', price: 41 },
            { day: 'Thu', price: 42 },
            { day: 'Today', price: 42, prediction: 42 },
            { day: 'Sat', prediction: 43 },
            { day: 'Sun', prediction: 42 },
        ],
        recommendation: 'WAIT',
        recColor: '#3b82f6', // Blue
        recText: 'Stable market',
        trend: 'stable'
    }
};

const MarketChart = () => {
    const [activeCrop, setActiveCrop] = useState('Tomatoes');
    const currentData = MOCK_DATA[activeCrop];

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            const isPrediction = payload[0].dataKey === 'prediction';
            return (
                <div style={{ background: 'white', padding: '1rem', border: '1px solid #e2e8f0', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
                    <p style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{label}</p>
                    <p style={{ color: isPrediction ? '#8b5cf6' : '#22c55e', fontWeight: 700 }}>
                        {isPrediction ? 'Predicted: ' : 'Actual: '}
                        ₹{payload[0].value}
                    </p>
                    {isPrediction && <p style={{ fontSize: '0.75rem', color: '#64748b' }}>AI Confidence: 89%</p>}
                </div>
            );
        }
        return null;
    };

    return (
        <div className="card" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h2 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        Smart Market Insights
                        <span style={{ fontSize: '0.75rem', background: '#f1f5f9', padding: '0.25rem 0.5rem', borderRadius: '4px', color: '#64748b' }}>AI Powered</span>
                    </h2>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                        Real-time price trends & AI predictions for your storage.
                    </p>
                </div>

                <div style={{
                    background: `${currentData.recColor}15`,
                    border: `1px solid ${currentData.recColor}`,
                    color: currentData.recColor,
                    padding: '0.5rem 1rem',
                    borderRadius: '8px',
                    textAlign: 'right'
                }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, opacity: 0.9 }}>AI RECOMMENDATION</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 800 }}>{currentData.recommendation}</div>
                </div>
            </div>

            {/* Toggle Tabs */}
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
                {Object.keys(MOCK_DATA).map(crop => (
                    <button
                        key={crop}
                        onClick={() => setActiveCrop(crop)}
                        style={{
                            padding: '0.5rem 1.25rem',
                            borderRadius: '20px',
                            border: activeCrop === crop ? '2px solid var(--color-primary)' : '1px solid #e2e8f0',
                            background: activeCrop === crop ? '#f0fdf4' : 'white',
                            color: activeCrop === crop ? 'var(--color-primary)' : '#64748b',
                            fontWeight: activeCrop === crop ? 600 : 400,
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                        }}
                    >
                        {crop}
                    </button>
                ))}
            </div>

            {/* Main Chart */}
            <div style={{ height: '300px', width: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={currentData.data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2} />
                                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorPred" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2} />
                                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} unit="₹" />
                        <Tooltip content={<CustomTooltip />} />
                        <CartesianGrid vertical={false} stroke="#f1f5f9" />

                        {/* Historical Data (Solid Line) */}
                        <Area
                            type="monotone"
                            dataKey="price"
                            stroke="#22c55e"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorPrice)"
                        />

                        {/* Prediction Data (Dotted Line) */}
                        <Area
                            type="monotone"
                            dataKey="prediction"
                            stroke="#8b5cf6"
                            strokeWidth={3}
                            strokeDasharray="5 5"
                            fillOpacity={1}
                            fill="url(#colorPred)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            {/* Footer Insight */}
            <div style={{ marginTop: '1rem', padding: '1rem', background: '#f8fafc', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                {currentData.trend === 'up' ? <TrendingUp size={20} color="#22c55e" /> :
                    currentData.trend === 'down' ? <TrendingDown size={20} color="#ef4444" /> :
                        <Minus size={20} color="#3b82f6" />}

                <span style={{ color: '#334155', fontWeight: 500 }}>
                    {currentData.recText}
                </span>
            </div>
        </div>
    );
};

export default MarketChart;
