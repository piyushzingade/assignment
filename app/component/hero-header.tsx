
import Image from 'next/image';
import { Wifi, BatteryFull, ChevronLeft } from 'lucide-react';

export function HeroHeader() {
    return (
        <>
            <div className="absolute top-0 left-0 w-full h-[600px] z-0 pointer-events-none">
                <Image
                    src="/hero.jpg"
                    alt="Background"
                    fill
                    className="object-cover opacity-30"
                    priority
                />
                <div className="absolute inset-0">
                    <Image
                        src="/rectangle.png"
                        alt="Overlay"
                        fill
                        className="object-cover"
                    />
                </div>
            </div>

            <div className="flex justify-between items-center px-6 py-3 text-sm opacity-80 select-none relative z-10">
                <span className="font-medium">9:30</span>
                <div className="flex items-center space-x-1">
                    <Wifi className="w-4 h-4" />
                    <BatteryFull className="w-4 h-4" />
                </div>
            </div>

            <div className="px-4 py-2 relative z-10">
                <button className="text-[#FCD34D] hover:bg-white/5 rounded-full p-1 transition-colors">
                    <ChevronLeft className="w-7 h-7" />
                </button>
            </div>

            <div className="px-6 text-center mt-2 relative z-10 pb-10">
                <div className="flex justify-center items-center mb-2">
                    <span className="text-[#FCD34D] text-xl font-medium tracking-wide font-sans">cityflo</span>
                </div>

                <h1 className="text-4xl font-semibold tracking-tight mb-4 font-serif" style={{ background: 'linear-gradient(110.47deg, #D49A04 -37.81%, #FFFFFF 128.67%)', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}>FLEXI PASS</h1>

                <div className="flex justify-center mb-10 opacity-60">
                    <Image src="/Dotted-Line.png" alt="divider" width={300} height={2} className="w-3/4" />
                </div>

                <div className="relative z-10 mx-auto max-w-[340px] mb-12">
                    <div className="flex justify-between items-start gap-3">
                        <div className="relative group w-full">
                            <div
                                className="rounded-xl p-px pt-0"
                                style={{ background: 'linear-gradient(180deg, rgba(255, 184, 0, 0.172) -17.02%, transparent 100%)' }}
                            >
                                <div
                                    className="backdrop-blur-md rounded-xl pt-10 pb-4 px-1 h-32 flex flex-col items-center justify-start relative"
                                    style={{ background: 'linear-gradient(180deg, rgba(255, 184, 0, 0.172) -17.02%, transparent 100%)' }}
                                >
                                    <div className="absolute -top-6 z-20">
                                        <Image src="/icon3.png" alt="Savings" width={48} height={48} className="drop-shadow-lg" />
                                    </div>
                                    <div className="text-center leading-tight relative z-10">
                                        <p className="text-[11px] font-medium text-white whitespace-nowrap">Savings up to</p>
                                        <p className="text-[#FCD34D] font-semibold text-[17px] mt-0.5 whitespace-nowrap">30%</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="relative group w-full">
                            <div
                                className="rounded-xl p-px pt-0"
                                style={{ background: 'linear-gradient(180deg, rgba(255, 184, 0, 0.172) -17.02%, transparent 100%)' }}
                            >
                                <div
                                    className="backdrop-blur-md rounded-xl pt-10 pb-4 px-1 h-32 flex flex-col items-center justify-start relative"
                                    style={{ background: 'linear-gradient(180deg, rgba(255, 184, 0, 0.172) -17.02%, transparent 100%)' }}
                                >
                                    <div className="absolute -top-6 z-20">
                                        <Image src="/icon2.png" alt="Pre-booked" width={48} height={48} className="drop-shadow-lg" />
                                    </div>
                                    <div className="text-center leading-tight relative z-10">
                                        <p className="text-[11px] font-medium text-white whitespace-nowrap">Rides are</p>
                                        <p className="text-[#FCD34D] font-semibold text-[15px] mt-0.5 whitespace-nowrap">Pre-booked</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="relative group w-full">
                            <div
                                className="rounded-xl p-px pt-0"
                                style={{ background: 'linear-gradient(180deg, rgba(255, 184, 0, 0.172) -17.02%, transparent 100%)' }}
                            >
                                <div
                                    className="backdrop-blur-md rounded-xl pt-10 pb-4 px-1 h-32 flex flex-col items-center justify-start relative"
                                    style={{ background: 'linear-gradient(180deg, rgba(255, 184, 0, 0.172) -17.02%, transparent 100%)' }}
                                >
                                    <div className="absolute -top-6 z-20">
                                        <Image src="/icon1.png" alt="Reschedule" width={48} height={48} className="drop-shadow-lg" />
                                    </div>
                                    <div className="text-center leading-tight relative z-10">
                                        <p className="text-[11px] font-medium text-white whitespace-nowrap">Reschedule</p>
                                        <p className="text-[#FCD34D] font-semibold text-[15px] mt-0.5 whitespace-nowrap">for free</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-center space-x-2 py-2 opacity-70">
                        <Image src="/divider.png" alt="divider" width={120} height={2} className="w-[80%] opacity-80" />
                    </div>

                    <div
                        className="relative text-center py-6 rounded-xl "
                        style={{ background: 'linear-gradient(0deg, rgba(255, 184, 0, 0.172) -48.98%, rgba(0, 37, 63, 0) 100%)' }}
                    >
                        <p className="text-xl font-semibold text-slate-100 leading-snug">
                            Get a <span className="text-[#FCD34D]">full refund</span> when you<br />
                            <span className="relative inline-block pb-2">
                                cancel a ride
                                <Image
                                    src="/line3.png"
                                    alt="underline"
                                    width={140}
                                    height={8}
                                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-[110%]"
                                />
                            </span>
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
