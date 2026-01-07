import React, { createContext, useState, useContext } from 'react';

const MarketContext = createContext(null);

export const MarketProvider = ({ children }) => {
    // Initial dummy data
    // Initial dummy data or LocalStorage
    const [listings, setListings] = useState(() => {
        const saved = localStorage.getItem('farmassist_listings');
        if (saved) return JSON.parse(saved);
        return [
            { id: 101, crop: 'Tomatoes', type: 'Red Large', quantity: '50kg', price: '₹20/kg', farmer: 'Suresh Patil', location: 'Nashik (20km)', urgent: false },
            { id: 102, crop: 'Potatoes', type: 'Jyoti', quantity: '100kg', price: '₹15/kg', farmer: 'Ramesh Deshmukh', location: 'Pune (5km)', urgent: false }
        ];
    });

    // Save to local storage whenever listings change
    React.useEffect(() => {
        localStorage.setItem('farmassist_listings', JSON.stringify(listings));
    }, [listings]);

    // Orders/Transactions History
    const [orders, setOrders] = useState(() => {
        const saved = localStorage.getItem('farmassist_orders');
        return saved ? JSON.parse(saved) : [];
    });

    // Save orders
    React.useEffect(() => {
        localStorage.setItem('farmassist_orders', JSON.stringify(orders));
    }, [orders]);

    const addListing = (listing) => {
        const newListing = { ...listing, id: Date.now() };
        setListings(prev => [newListing, ...prev]);
    };

    const buyListing = (id, buyerName) => {
        const item = listings.find(l => l.id === id);
        if (item) {
            const newOrder = {
                id: Date.now(),
                ...item,
                buyer: buyerName,
                date: new Date().toLocaleDateString(),
                timestamp: Date.now()
            };
            setOrders(prev => [newOrder, ...prev]);
            setListings(prev => prev.filter(i => i.id !== id));
        }
    };

    return (
        <MarketContext.Provider value={{ listings, orders, addListing, buyListing }}>
            {children}
        </MarketContext.Provider>
    );
};

export const useMarket = () => useContext(MarketContext);
