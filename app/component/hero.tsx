"use client";
import { useState } from 'react';
import { HeroHeader } from './hero-header';
import { PlanSelection } from './plan-selection';
import { HowItWorks } from './how-it-works';
import { FAQSection } from './faq-section';

export function Hero() {
    const [selectedPlan, setSelectedPlan] = useState<string>('flexi-40');
    const [tripType, setTripType] = useState<'oneway' | 'round'>('round');

    return (
        <div className="w-sm mx-auto text-slate-50 font-sans antialiased min-h-screen flex justify-center">
            <div className="w-sm bg-[#001726] relative shadow-2xl overflow-hidden">
                <HeroHeader />
                <PlanSelection
                    selectedPlan={selectedPlan}
                    setSelectedPlan={setSelectedPlan}
                    tripType={tripType}
                    setTripType={setTripType}
                />
                <HowItWorks />
                <FAQSection />
            </div>
        </div>
    );
}