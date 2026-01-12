import Image from 'next/image';
import { ArrowRight, ArrowLeftRight, Check } from 'lucide-react';
import React from 'react';

const plans = [
    {
        id: 'flexi-40',
        category: 'flexi',
        categoryLabel: 'Flexi Plan - Maximum Flexibility',
        rides: 40,
        price: 195,
        description: '(20 morning + 20 evening)',
        features: [
            { label: 'Full refunds on cancellations', type: 'positive' },
            { label: 'Free rescheduling', type: 'positive' },
        ],
    },
    {
        id: 'flexi-10',
        category: 'flexi',
        rides: 10,
        price: 207,
        description: '(5 morning + 5 evening)',
        features: [
            { label: 'Full refunds on cancellations', type: 'positive' },
            { label: 'Free rescheduling', type: 'positive' },
        ],
    },
    {
        id: 'saver-40',
        category: 'saver',
        categoryLabel: 'Super Saver Plan - Maximum Savings',
        rides: 40,
        price: 159,
        description: '(20 morning + 20 evening)',
        features: [
            { label: 'No refund on cancellations', type: 'negative' },
            { label: 'Free rescheduling', type: 'positive' },
        ],
    },
];

interface PlanSelectionProps {
    selectedPlan: string;
    setSelectedPlan: (id: string) => void;
    tripType: 'oneway' | 'round';
    setTripType: (type: 'oneway' | 'round') => void;
}

export function PlanSelection({ selectedPlan, setSelectedPlan, tripType, setTripType }: PlanSelectionProps) {
    return (
        <div className="flex flex-col items-center">
            <div className="flex items-center justify-center space-x-4 mb-2">
                <Image src="/half-dotted.png" alt="divider" width={73} height={2} className="rotate-180" />
                <h2 className="text-xl font-semibold text-white tracking-tight">Select a plan</h2>
                <Image src="/half-dotted.png" alt="divider" width={73} height={2} className="" />
            </div>
            <p className="text-slate-400 text-sm mb-8 text-center font-medium">
                Rides are pre-booked on consecutive weekdays
            </p>

            <div className="relative w-full max-w-[340px] flex flex-col items-center">
                <div
                    className="z-20 relative w-[278px] h-[49px] rounded-[32px] bg-[#00253FCC] border-[0.5px] border-[#FFD66B] backdrop-blur-md p-[4px] flex items-center shadow-lg transition-transform duration-300"
                    style={{ marginBottom: '-24.5px' }}
                >
                    <button
                        onClick={() => setTripType('oneway')}
                        className={`flex-1 h-full rounded-[24px] flex items-center justify-center gap-2 text-sm font-medium transition-all duration-300 ${tripType === 'oneway'
                            ? 'bg-[#FFD66B] text-[#00253F] shadow-[0px_2px_8px_0px_#00253F80]'
                            : 'text-white hover:text-slate-200'
                            }`}
                    >
                        <ArrowRight className="w-4 h-4" /> One-way
                    </button>
                    <button
                        onClick={() => setTripType('round')}
                        className={`flex-1 h-full rounded-[24px] flex items-center justify-center gap-2 text-sm font-medium transition-all duration-300 ${tripType === 'round'
                            ? 'bg-[#FFD66B] text-[#00253F] shadow-[0px_2px_8px_0px_#00253F80]'
                            : 'text-white hover:text-slate-200'
                            }`}
                    >
                        <ArrowLeftRight className="w-4 h-4" /> Round Trip
                    </button>
                </div>

                <div className="z-10 w-[350px] bg-[#FBFBFB] border-px border-[#FFB800]/20 rounded-[12px] overflow-hidden shadow-sm pb-1">
                    <div className="flex flex-col pt-7">
                        {plans.map((plan, index) => (
                            <React.Fragment key={plan.id}>
                                {plan.categoryLabel && (
                                    <div className="w-full h-[36px] bg-[#FFE296] flex items-center justify-center px-4 mt-1">
                                        <span className="text-black text-[14px] font-semibold">
                                            {plan.categoryLabel}
                                        </span>
                                    </div>
                                )}

                                <div
                                    onClick={() => setSelectedPlan(plan.id)}
                                    className={`w-full transition-all duration-200 cursor-pointer border ${selectedPlan === plan.id
                                        ? 'bg-[#FFFBEB] border-[#FFB800]'
                                        : 'bg-white border-transparent hover:bg-slate-50'
                                        }`}
                                >
                                    <div className="px-6 py-8 flex items-start gap-4">
                                        <div className={`mt-1.5 w-6 h-6 rounded-full flex items-center justify-center transition-all shrink-0 ${selectedPlan === plan.id
                                            ? 'bg-[#2B8064]'
                                            : 'border-2 border-slate-300 bg-white'
                                            }`}>
                                            {selectedPlan === plan.id && (
                                                <Check className="h-4 w-4 text-white" strokeWidth={4} />
                                            )}
                                        </div>

                                        <div className="flex-1">
                                            <div className="flex items-baseline justify-between w-full">
                                                <span className="text-[22px] font-semibold text-[#001726] leading-none tracking-tight">{plan.rides} Rides</span>
                                                <div className="flex items-baseline gap-1">
                                                    <span className="text-[22px] font-semibold text-[#001726] leading-none">₹{plan.price}</span>
                                                    <span className="text-[14px] text-slate-500 font-medium">/ride</span>
                                                </div>
                                            </div>

                                            <div className="">
                                                <span className="text-[12px] text-slate-500 font-medium leading-tight">
                                                    {plan.description}
                                                </span>
                                            </div>

                                            <div className="flex flex-col items-start gap-3 mt-2">
                                                {plan.features.map((feature, i) => (
                                                    <div
                                                        key={i}
                                                        className={`px-4 py-1.5 rounded-full font-semibold text-[13px] tracking-tight border border-transparent ${feature.type === 'positive'
                                                            ? 'bg-[#E6F0EC] text-[#2B8064]'
                                                            : 'bg-[#F9E9E6] text-[#BF2600]'
                                                            }`}
                                                    >
                                                        {feature.label}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {!plan.categoryLabel && index !== 0 && (
                                    <div className="w-full h-px bg-slate-50"></div>
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>

                <button
                    className="mt-8 w-[328px] h-[54px] rounded-[27px] bg-linear-to-t from-[#D5AB41] to-[#E8C97A] text-[#00253F] font-semibold text-[16px] flex items-center justify-center shadow-[0px_4px_12px_rgba(213,171,65,0.3)] active:scale-[0.98] transition-all duration-100"
                >
                    Proceed with selected plan
                </button>
            </div>
        </div>
    );
}
