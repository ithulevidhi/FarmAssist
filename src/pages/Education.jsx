import React, { useState } from 'react';
import { Sprout, Scale, Warehouse, TrendingUp, ChevronDown, Search, PlayCircle, BookOpen } from 'lucide-react';

const Education = () => {
    const [activeTopic, setActiveTopic] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    // UI States
    const [showVideoModal, setShowVideoModal] = useState(false);
    const [showArticleModal, setShowArticleModal] = useState(null);
    const [loadingArticleId, setLoadingArticleId] = useState(null);

    const categories = [
        { id: 'All', label: 'All Topics', icon: <BookOpen size={20} /> },
        { id: 'Harvesting', label: 'Harvesting', icon: <Sprout size={20} /> },
        { id: 'Storage', label: 'Storage', icon: <Warehouse size={20} /> },
        { id: 'Marketing', label: 'Marketing', icon: <TrendingUp size={20} /> },
        { id: 'Processing', label: 'Processing', icon: <Scale size={20} /> },
    ];

    const topics = [
        {
            id: 1,
            title: "Post-Harvest Management Guide",
            category: "Harvesting",
            duration: "5 min read",
            icon: <Sprout size={24} />,
            color: "var(--color-primary)",
            bg: "#dcfce7",
            content: [
                "Harvest during the coolest part of the day to reduce respiration rate.",
                "Use clean, sharp tools to avoid damaging the produce.",
                "Leave a small stem attached to fruits like tomatoes to extend shelf life."
            ],
            fullText: "Harvesting is the first and most critical step in post-harvest management. Harvesting during the coolest part of the day (early morning or late evening) is crucial because high temperatures increase the respiration rate of the produce, leading to faster spoilage. Always use clean, sanitized tools (knives, clippers) to prevent introducing pathogens to fresh cuts. For fruit vegetables like tomatoes and capsicum, leaving a small portion of the stem (calyx) attached can significantly extend shelf life by sealing the entrance to the fruit core."
        },
        {
            id: 2,
            title: "Advanced Sorting Techniques",
            category: "Processing",
            duration: "3 min read",
            icon: <Scale size={24} />,
            color: "#eab308",
            bg: "#fef9c3",
            content: [
                "Separate damaged or diseased produce immediately to prevent spread.",
                "Grade by size and color to fetch premium market prices.",
                "Use smooth surfaces for sorting to prevent bruising."
            ],
            fullText: "Proper sorting and grading can increase your income by 20-30%. Start by removing any diseased, rotten, or physically damaged items immediately; one bad apple really can spoil the bunch due to ethylene release. Next, grade your healthy produce by size (Small, Medium, Large) and color (ripeness). Buyers pay a premium for uniform crates. Always use plastic crates or tables lined with foam/cloth to perform sorting, as rough surfaces cause micro-bruises that lead to rotting later."
        },
        {
            id: 3,
            title: "Cold Storage Alternatives",
            category: "Storage",
            duration: "7 min read",
            icon: <Warehouse size={24} />,
            color: "#3b82f6",
            bg: "#dbeafe",
            content: [
                "Zero Energy Cool Chamber (ZECC) construction basics.",
                "Evaporative cooling techniques using sand and bricks.",
                "Proper ventilation layouts for crate stacking."
            ],
            fullText: "For small farmers, expensive refrigerated cold storage isn't always viable. The Zero Energy Cool Chamber (ZECC) is a low-cost alternative. It consists of a double-walled brick sctructure with the space between walls filled with wet sand. As water evaporates from the sand, it draws heat from inside the chamber, reducing the temperature by 10-15°C relative to the outside air and increasing humidity. This can extend the shelf-life of vegetables like tomatoes and okra from 2 days to 7-10 days."
        }
    ];

    const filteredTopics = topics.filter(t => {
        const matchesSearch = t.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || t.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const handleReadArticle = (topic, e) => {
        e.stopPropagation();
        setLoadingArticleId(topic.id);
        setTimeout(() => {
            setLoadingArticleId(null);
            setShowArticleModal(topic);
        }, 1000); // Simulate loading
    };

    return (
        <div className="container" style={{ paddingBottom: '4rem' }}>
            {/* Header Section */}
            <div style={{
                background: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1000&auto=format&fit=crop")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                borderRadius: 'var(--radius-lg)',
                padding: '3rem 2rem',
                color: 'white',
                marginBottom: '2rem',
                textAlign: 'center'
            }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Knowledge Hub</h1>
                <p style={{ fontSize: '1.1rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto 2rem auto' }}>
                    Expert farming techniques, market insights, and storage solutions at your fingertips.
                </p>

                <div style={{
                    position: 'relative',
                    maxWidth: '500px',
                    margin: '0 auto'
                }}>
                    <Search style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'gray' }} />
                    <input
                        type="text"
                        placeholder="Search for crops, diseases, or tips..."
                        style={{
                            width: '100%',
                            padding: '1rem 1rem 1rem 3rem',
                            borderRadius: '50px',
                            border: 'none',
                            fontSize: '1rem',
                            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                        }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {/* Categories */}
            <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '1rem', marginBottom: '1rem' }}>
                {categories.map(cat => (
                    <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.75rem 1.5rem',
                            borderRadius: '50px',
                            border: '1px solid #e2e8f0',
                            background: selectedCategory === cat.id ? 'var(--color-primary)' : 'white',
                            color: selectedCategory === cat.id ? 'white' : 'var(--color-text-main)',
                            fontWeight: 600,
                            whiteSpace: 'nowrap',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            boxShadow: selectedCategory === cat.id ? '0 4px 6px -1px rgba(21, 128, 61, 0.3)' : 'none'
                        }}>
                        {cat.icon} {cat.label}
                    </button>
                ))}
            </div>

            {/* Featured Video Section */}
            <section style={{ marginBottom: '3rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h2 style={{ fontSize: '1.5rem' }}>Featured Video</h2>
                    <span style={{ color: 'var(--color-primary)', fontWeight: 600, cursor: 'pointer' }} onClick={() => setShowVideoModal(true)}>View All</span>
                </div>
                <div className="card" style={{ padding: 0, overflow: 'hidden', position: 'relative', cursor: 'pointer' }} onClick={() => setShowVideoModal(true)}>
                    <div style={{
                        height: '300px',
                        background: '#1e293b',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        flexDirection: 'column',
                        gap: '1rem'
                    }}>
                        <PlayCircle size={64} style={{ opacity: 0.8 }} />
                        <h3>Modern Onion Storage Techniques</h3>
                    </div>
                    <div style={{ padding: '1.5rem' }}>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                            <span style={{ background: '#dcfce7', color: 'var(--color-primary)', padding: '0.25rem 0.75rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>New</span>
                            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>12 mins ago</span>
                        </div>
                        <p style={{ color: 'var(--color-text-muted)' }}>Learn how to construct a low-cost ventilation system for long-term onion preservation.</p>
                    </div>
                </div>
            </section>

            {/* Articles List */}
            <section>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h2 style={{ fontSize: '1.5rem' }}>Latest Guides</h2>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {filteredTopics.map(topic => (
                        <div
                            key={topic.id}
                            className="card"
                            style={{
                                cursor: 'pointer',
                                borderLeft: `6px solid ${topic.color}`,
                                transition: 'transform 0.2s'
                            }}
                            onClick={() => setActiveTopic(activeTopic === topic.id ? null : topic.id)}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                    <div style={{
                                        width: '50px',
                                        height: '50px',
                                        borderRadius: '12px',
                                        background: topic.bg,
                                        color: topic.color,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        {topic.icon}
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{topic.title}</h3>
                                        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><BookOpen size={14} /> {topic.duration}</span>
                                            <span>• {topic.category}</span>
                                        </div>
                                    </div>
                                </div>
                                <ChevronDown
                                    size={20}
                                    style={{
                                        transform: activeTopic === topic.id ? 'rotate(180deg)' : 'rotate(0deg)',
                                        transition: 'transform 0.3s',
                                        color: 'var(--color-text-muted)'
                                    }}
                                />
                            </div>

                            {activeTopic === topic.id && (
                                <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid #f1f5f9' }}>
                                    <ul style={{ listStyle: 'none', padding: 0 }}>
                                        {topic.content.map((tip, i) => (
                                            <li key={i} style={{
                                                display: 'flex',
                                                gap: '0.75rem',
                                                marginBottom: '0.75rem',
                                                alignItems: 'flex-start',
                                                lineHeight: '1.6',
                                                color: 'var(--color-text-main)'
                                            }}>
                                                <div style={{
                                                    width: '6px',
                                                    height: '6px',
                                                    borderRadius: '50%',
                                                    background: topic.color,
                                                    marginTop: '0.6rem',
                                                    flexShrink: 0
                                                }}></div>
                                                <span>{tip}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <button
                                        className="btn btn-secondary"
                                        style={{
                                            width: '100%',
                                            marginTop: '1rem',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '0.5rem'
                                        }}
                                        onClick={(e) => handleReadArticle(topic, e)}
                                        disabled={loadingArticleId === topic.id}
                                    >
                                        {loadingArticleId === topic.id ? (
                                            <>Opening Article...</>
                                        ) : (
                                            <>Read Full Article</>
                                        )}
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            {/* Video Modal */}
            {showVideoModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.8)', zIndex: 1000,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: '1rem'
                }} onClick={() => setShowVideoModal(false)}>
                    <div style={{ background: 'black', width: '100%', maxWidth: '800px', height: '450px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }} onClick={e => e.stopPropagation()}>
                        <div style={{ textAlign: 'center' }}>
                            <PlayCircle size={64} style={{ marginBottom: '1rem' }} />
                            <h3>Playing: Modern Onion Storage</h3>
                            <p style={{ color: '#aaa' }}>(Video simulation active)</p>
                            <button className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={() => setShowVideoModal(false)}>Close Player</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Article Modal */}
            {showArticleModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.5)', zIndex: 1000,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: '1rem'
                }} onClick={() => setShowArticleModal(null)}>
                    <div className="card" style={{ width: '100%', maxWidth: '600px', maxHeight: '80vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                            <div style={{
                                width: '48px', height: '48px', borderRadius: '12px',
                                background: showArticleModal.bg, color: showArticleModal.color,
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                                {showArticleModal.icon}
                            </div>
                            <div>
                                <h2 style={{ fontSize: '1.5rem' }}>{showArticleModal.title}</h2>
                                <p style={{ color: 'var(--color-text-muted)' }}>{showArticleModal.category} • {showArticleModal.duration}</p>
                            </div>
                        </div>

                        <div style={{ lineHeight: '1.8', color: 'var(--color-text-main)' }}>
                            <p style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}>Key Takeaways:</p>
                            <ul style={{ marginBottom: '1.5rem', paddingLeft: '1.5rem' }}>
                                {showArticleModal.content.map((t, i) => <li key={i}>{t}</li>)}
                            </ul>

                            <hr style={{ border: 'none', borderTop: '1px solid #f1f5f9', margin: '1.5rem 0' }} />

                            <p style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}>In-Depth Guide:</p>
                            <p>{showArticleModal.fullText}</p>
                        </div>

                        <button className="btn btn-primary" style={{ width: '100%', marginTop: '2rem' }} onClick={() => setShowArticleModal(null)}>Close Article</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Education;
