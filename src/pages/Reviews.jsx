import React from 'react';
import { Star, MoreVertical, MessageSquare } from 'lucide-react';

const reviewsData = [
    {
        id: 1,
        author: "Sarah Jenkins",
        rating: 5,
        date: "2 days ago",
        text: "Great service and very professional team. Highly recommend Beta Softnet for IT solutions.",
        replied: false
    },
    {
        id: 2,
        author: "Michael Chen",
        rating: 4,
        date: "1 week ago",
        text: "Prompt responses and excellent problem-solving skills. The pricing was a bit high, but the quality justifies it.",
        replied: true
    },
    {
        id: 3,
        author: "Emily Davis",
        rating: 5,
        date: "3 weeks ago",
        text: "They built our e-commerce site from scratch. Fantastic work and delivered on time.",
        replied: false
    }
];

const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
        <Star
            key={i}
            size={16}
            fill={i < rating ? 'currentColor' : 'none'}
            color={i < rating ? 'var(--color-warning)' : 'var(--border-color)'}
        />
    ));
};

const Reviews = () => {
    return (
        <div className="flex-col max-w-4xl">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-h1">Reviews</h1>
                <div className="flex items-center gap-4 bg-surface p-2 rounded" style={{ backgroundColor: 'var(--bg-surface)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                    <span className="text-body text-primary font-medium" style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', padding: '0 8px' }}>
                        Haven't replied <span className="badge badge-danger" style={{ marginLeft: '4px' }}>2</span>
                    </span>
                </div>
            </div>

            <div className="flex gap-6 mb-6">
                <div className="card flex items-center justify-between gap-6" style={{ flex: 1, marginBottom: 0 }}>
                    <div className="flex-col">
                        <span className="text-h1" style={{ fontSize: '48px', lineHeight: '1.2' }}>4.7</span>
                        <div className="flex text-warning mt-1">{renderStars(5)}</div>
                        <span className="text-body text-muted mt-2">128 reviews</span>
                    </div>

                    <div className="flex-col flex-1 gap-2 w-full">
                        {[5, 4, 3, 2, 1].map(stars => (
                            <div key={stars} className="flex items-center gap-2">
                                <span className="text-caption w-4">{stars}</span>
                                <div style={{ flex: 1, height: '8px', backgroundColor: 'var(--bg-hover)', borderRadius: '4px', overflow: 'hidden' }}>
                                    <div style={{
                                        width: stars === 5 ? '80%' : stars === 4 ? '15%' : stars === 3 ? '4%' : '1%',
                                        height: '100%',
                                        backgroundColor: 'var(--color-primary)'
                                    }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="card" style={{ padding: '0' }}>
                {reviewsData.map((review, i) => (
                    <div key={review.id} style={{
                        padding: '24px',
                        borderBottom: i !== reviewsData.length - 1 ? '1px solid var(--border-color)' : 'none'
                    }}>
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-3">
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    backgroundColor: 'var(--color-primary-light)',
                                    color: 'var(--color-primary)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: 'bold',
                                    fontSize: '18px'
                                }}>
                                    {review.author[0]}
                                </div>
                                <div className="flex-col">
                                    <span className="text-body" style={{ fontWeight: '500' }}>{review.author}</span>
                                    <span className="text-caption text-muted">{review.date}</span>
                                </div>
                            </div>
                            <button className="btn-icon"><MoreVertical size={20} /></button>
                        </div>

                        <div className="flex text-warning mb-3 mt-2">{renderStars(review.rating)}</div>

                        <p className="text-body mb-4" style={{ lineHeight: '1.6' }}>"{review.text}"</p>

                        {review.replied ? (
                            <div style={{
                                padding: '16px',
                                backgroundColor: 'var(--bg-hover)',
                                borderRadius: '8px',
                                borderLeft: '4px solid var(--color-primary)'
                            }}>
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="text-body font-medium" style={{ fontWeight: 500 }}>Response from owner</span>
                                </div>
                                <p className="text-body text-muted">Thank you for your feedback! We're glad you had a great experience and we look forward to working with you again.</p>
                                <div className="mt-2 text-primary cursor-pointer text-caption" style={{ fontWeight: 500, color: 'var(--color-primary)' }}>Edit response</div>
                            </div>
                        ) : (
                            <button className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <MessageSquare size={16} /> Reply
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Reviews;
