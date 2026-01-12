import Image from 'next/image';

export function HowItWorks() {
    return (
        <div className="mt-16 px-6 relative overflow-hidden">
            <div className="absolute inset-0 z-0">
                <Image src="/Vector.png" alt="background vector" fill className="object-cover opacity-100" />
            </div>
            <div className="relative z-10 flex items-center justify-center space-x-4 mb-8">
                <Image src="/half-dotted.png" alt="divider" width={73} height={2} className="rotate-180" />
                <h2 className="text-2xl font-medium tracking-tight">How it works</h2>
                <Image src="/half-dotted.png" alt="divider" width={73} height={2} className="" />
            </div>

            <div className="space-y-8">
                <div className="flex gap-5">
                    <div className="shrink-0">
                        <div className="w-10 h-10">
                            <Image src="/icon1.png" alt="icon" width={40} height={40} />
                        </div>
                    </div>
                    <p className="text-[14px] font-normal text-slate-200 leading-relaxed">
                        Once you buy the pass, rides are booked on consecutive weekdays at your selected timing(s) and seat
                    </p>
                </div>

                <div className="flex gap-5">
                    <div className="shrink-0">
                        <div className="w-10 h-10">
                            <Image src="/icon2.png" alt="icon" width={40} height={40} />
                        </div>
                    </div>
                    <p className="text-[14px] font-normal text-slate-200 leading-relaxed">
                        If you decide to travel earlier or later, reschedule your ride anytime
                    </p>
                </div>

                <div className="flex gap-5 relative">
                    <div className="shrink-0">
                        <div className="w-10 h-10">
                            <Image src="/icon4.png" alt="icon" width={40} height={40} />
                        </div>
                    </div>
                    <div className="relative">
                        <p className="text-[14px] font-normal text-slate-200 leading-relaxed z-10 relative">
                            For refundable passes: If you don&apos;t travel on a particular day, cancel up to 30 min before scheduled departure, and get a full refund in your Cityflo wallet
                        </p>
                    </div>
                </div>
            </div>

            <div className=" text-center relative flex flex-col items-center">
                <div className="mb-2">
                    <Image src="/icon5.png" alt="lightbulb" width={56} height={56} className="drop-shadow-xl" />
                </div>
                <div className="relative inline-block mb-1">
                    <p className="text-white" style={{ fontFamily: 'Figtree', fontWeight: 600, fontSize: '18px', lineHeight: '130%', textAlign: 'center' }}>
                        Did you know
                    </p>
                    <div className="absolute top-2 -right-7">
                        <Image src="/arrow.png" alt="arrow" width={28} height={28} className="rotate-12" />
                    </div>
                </div>
                <p className="text-[#FFB800] mt-1" style={{ fontFamily: 'Fuzzy Bubbles', fontWeight: 700, fontSize: '18px', lineHeight: '130%', textAlign: 'center' }}>
                    7K+ Cityfloers are <br />on the Flexi Pass
                </p>
            </div>
        </div>
    );
}
