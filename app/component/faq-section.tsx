import { ChevronDown } from 'lucide-react';

export function FAQSection() {
    return (
        <div className="mt-12 bg-white rounded-t-[12px] pt-8 pb-10 px-6 text-slate-900">
            <h3 className="text-xl font-medium text-center mb-6 tracking-tight">Frequently Asked Questions</h3>

            <div className="space-y-6">
                <details className="group border-b border-slate-100 ">
                    <summary className="flex justify-between items-center cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                        <span className="text-lg font-normal text-slate-800">What is Cityflo Flexi pass?</span>
                        <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform" />
                    </summary>
                    <div className=" text-[#00253F] text-[14px]">
                        Cityflo Flexi pass is a flexible travel plan that saves you money.
                    </div>
                </details>
                <details className="group border-b border-slate-100 ">
                    <summary className="flex justify-between items-center cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                        <span className="text-lg font-normal text-slate-800">Why should I buy a round trip pass?</span>
                        <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform" />
                    </summary>
                    <div className="     text-[#00253F] text-[14px]">
                        Round trip passes offer convenience for daily commuters.
                    </div>
                </details>
                <details className="group border-b border-slate-100">
                    <summary className="flex justify-between items-center cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                        <span className="text-lg font-normal text-slate-800">Why should I buy a one way pass?</span>
                        <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform" />
                    </summary>
                    <div className=" text-[#00253F] text-[14px]">
                        One way passes are great for flexible schedules.
                    </div>
                </details>
                <details
                    className="group border-b border-slate-100 py-2"
                    style={{
                        maskImage: 'linear-gradient(to bottom, black 0%, transparent 80%)',
                        WebkitMaskImage: 'linear-gradient(to bottom, black 0%, transparent 80%)'
                    }}
                >
                    <summary className="flex justify-between items-center cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                        <span className="text-lg font-normal text-slate-800 leading-snug">Does this pass include weekends or holidays?</span>
                        <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform" />
                    </summary>
                    <div className=" text-[#00253F] text-[14px]">
                        Typically covers weekdays only.
                    </div>
                </details>
            </div>

            <div className="mt-8 text-center">
                <a href="#" className="text-[#0747A6] font-medium text-lg flex items-center justify-center gap-1 hover:underline">
                    View all FAQs <ChevronDown className="text-[#0747A6] w-5 h-5" />
                </a>
            </div>
        </div>
    );
}
