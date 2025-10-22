'use client';

import { useEffect, useState } from "react";
import ArrowUpIcon from './icons/ArrowUpIcon';

export default function BackToTop() {

    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsVisible(window.scrollY > 300);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    return (
        <>
        {isVisible && (
        <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-all z-50"
            aria-label="Back to top"
        >
            <ArrowUpIcon />
        </button>
    )}
    </>
    );
}