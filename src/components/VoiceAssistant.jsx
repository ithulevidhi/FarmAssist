import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, X } from 'lucide-react';
import { useMarket } from '../context/MarketContext';
import { useAuth } from '../context/AuthContext';

const VoiceAssistant = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [messages, setMessages] = useState([
        { type: 'bot', text: "Hello! I'm FarmVoice. Ask me about market prices or your alerts." }
    ]);

    const { listings } = useMarket();
    const { user } = useAuth();

    // Speech Recognition Setup
    const recognitionRef = useRef(null);

    useEffect(() => {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = false;
            recognitionRef.current.interimResults = false;
            recognitionRef.current.lang = 'en-US';

            recognitionRef.current.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                handleUserQuery(transcript);
                setIsListening(false);
            };

            recognitionRef.current.onerror = (event) => {
                console.error("Speech Error:", event.error);
                setIsListening(false);
                addMessage('bot', "Sorry, I didn't catch that. Please try again.");
            };

            recognitionRef.current.onend = () => {
                setIsListening(false);
            };
        } else {
            console.warn("Speech Recognition not supported in this browser.");
            addMessage('bot', "Voice disabled (Browser not supported).");
        }
    }, [listings, user]); // Dependencies not strictly needed for init, but for logic

    const toggleListening = () => {
        if (isListening) {
            recognitionRef.current?.stop();
            setIsListening(false);
        } else {
            try {
                recognitionRef.current?.start();
                setIsListening(true);
            } catch (e) {
                console.error("Start Error:", e);
            }
        }
    };

    const addMessage = (type, text) => {
        setMessages(prev => [...prev, { type, text }]);
        if (type === 'bot') {
            speak(text);
        }
    };

    const speak = (text) => {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel(); // Stop previous
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 1;
            utterance.pitch = 1;
            window.speechSynthesis.speak(utterance);
        }
    };

    const handleUserQuery = (query) => {
        addMessage('user', query);
        const lowerQuery = query.toLowerCase();

        // 1. Market Prices
        if (lowerQuery.includes('price') || lowerQuery.includes('market') || lowerQuery.includes('cost')) {
            // Find a random or specific crop
            if (listings.length > 0) {
                const item = listings[0];
                addMessage('bot', `Currently, ${item.crop} is selling for ${item.price} in ${item.location}.`);
            } else {
                addMessage('bot', "The market is currently empty.");
            }
            return;
        }

        // 2. Alerts / Storage
        if (lowerQuery.includes('alert') || lowerQuery.includes('storage') || lowerQuery.includes('warning')) {
            addMessage('bot', "You have one active alert: Crate #4 temperature is 28 degrees. Please check it.");
            return;
        }

        // 3. Greeting
        if (lowerQuery.includes('hello') || lowerQuery.includes('hi')) {
            addMessage('bot', `Hello ${user?.name || 'Farmer'}! How can I help you today?`);
            return;
        }

        // Default
        addMessage('bot', "I'm not sure about that. Try asking about 'Market Prices' or 'Alerts'.");
    };

    return (
        <>
            {/* Floating Trigger Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    position: 'fixed',
                    bottom: '2rem',
                    right: '2rem',
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: 'var(--color-primary)',
                    color: 'white',
                    boxShadow: '0 4px 12px rgba(21, 128, 61, 0.4)',
                    border: 'none',
                    zIndex: 1000,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'transform 0.2s'
                }}
                className="hover-scale"
            >
                {isOpen ? <X size={24} /> : <Mic size={24} />}
            </button>

            {/* Chat/Voice Interface */}
            {isOpen && (
                <div className="card fade-in" style={{
                    position: 'fixed',
                    bottom: '7rem',
                    right: '2rem',
                    width: '320px',
                    height: '400px',
                    zIndex: 1000,
                    display: 'flex',
                    flexDirection: 'column',
                    padding: 0,
                    overflow: 'hidden',
                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.2)'
                }}>
                    {/* Header */}
                    <div style={{ background: 'var(--color-primary)', padding: '1rem', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Volume2 size={20} />
                        <span style={{ fontWeight: 600 }}>FarmVoice Assistant</span>
                    </div>

                    {/* Messages Area */}
                    <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem', background: '#f8fafc' }}>
                        {messages.map((msg, idx) => (
                            <div key={idx} style={{
                                alignSelf: msg.type === 'user' ? 'flex-end' : 'flex-start',
                                background: msg.type === 'user' ? '#dcfce7' : 'white',
                                color: msg.type === 'user' ? '#14532d' : '#334155',
                                padding: '0.75rem 1rem',
                                borderRadius: '12px',
                                borderBottomRightRadius: msg.type === 'user' ? '2px' : '12px',
                                borderBottomLeftRadius: msg.type === 'bot' ? '2px' : '12px',
                                maxWidth: '85%',
                                boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                                fontSize: '0.9rem'
                            }}>
                                {msg.text}
                            </div>
                        ))}
                    </div>

                    {/* Controls */}
                    <div style={{ padding: '1rem', borderTop: '1px solid #e2e8f0', background: 'white', display: 'flex', justifyContent: 'center' }}>
                        <button
                            onClick={toggleListening}
                            style={{
                                width: '60px',
                                height: '60px',
                                borderRadius: '50%',
                                background: isListening ? '#ef4444' : 'var(--color-primary)',
                                color: 'white',
                                border: 'none',
                                cursor: 'pointer', // Fixed: was 'ponter'
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: isListening ? '0 0 0 4px rgba(239, 68, 68, 0.2)' : 'none',
                                transition: 'all 0.2s'
                            }}
                        >
                            {isListening ? <MicOff size={24} /> : <Mic size={24} />}
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default VoiceAssistant;
