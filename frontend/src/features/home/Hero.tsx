import React from 'react';

export default function HeroSection() {
    return (
        <section className="min-h-screen  flex items-center justify-center px-6">
            <div className="w-full max-w-4xl">
                <div className="mx-auto bg-gray-100 rounded-full flex items-center justify-center">
                    <img src='/home/hero.gif' />
                </div>

            </div>
        </section>
    );
}