'use client';

import React from 'react';
import { ArrowRight, CheckCircle2, Star, Users, Target, BookOpen } from 'lucide-react';

export default function Home() {
    return (
        <main className="min-h-screen glow-mesh">
            {/* Navbar */}
            <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-slate-950/80 backdrop-blur-md">
                <div className="container mx-auto px-6 h-20 flex justify-between items-center">
                    <div className="text-2xl font-black tracking-tighter">
                        <span className="text-white">MERIT</span>
                        <span className="text-brand-600">ROOT</span>
                    </div>
                    <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
                        <a href="#features" className="hover:text-white transition-colors">Why Meritroot</a>
                        <a href="#curriculum" className="hover:text-white transition-colors">Program</a>
                        <a href="#testimonials" className="hover:text-white transition-colors">Success Stories</a>
                    </div>
                    <a href="#enquiry" className="bg-brand-700 hover:bg-brand-600 text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-glow">
                        Get Started
                    </a>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-40 pb-24 overflow-hidden">
                <div className="container mx-auto px-6 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="flex-1 space-y-8 animate-slide-up">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-700/10 border border-brand-700/20 text-brand-600 text-xs font-bold uppercase tracking-widest">
                                <Star size={14} className="fill-current" />
                                Exclusive 2024 Droppers Batch
                            </div>
                            <h1 className="text-6xl lg:text-8xl font-black leading-[1.1] tracking-tight">
                                Turn your <span className="text-brand-600">Drop Year</span> into a <span className="text-red-500 underline decoration-brand-700/30 underline-offset-8">Selection Year</span>.
                            </h1>
                            <p className="text-xl text-slate-400 max-w-2xl leading-relaxed">
                                Most students repeat their mistakes in their drop year. We change your strategy,
                                rebuild your foundations, and ensure you enter the Top Engineering & Medical Colleges.
                            </p>
                            <div className="flex flex-wrap gap-4 pt-4">
                                <div className="flex -space-x-3">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div key={i} className="w-12 h-12 rounded-full border-2 border-slate-950 bg-slate-800 flex items-center justify-center overflow-hidden">
                                            <img src={`https://i.pravatar.cc/150?u=${i}`} alt="student" />
                                        </div>
                                    ))}
                                    <div className="w-12 h-12 rounded-full border-2 border-slate-950 bg-brand-700 flex items-center justify-center text-xs font-bold">
                                        +5k
                                    </div>
                                </div>
                                <div className="flex flex-col justify-center">
                                    <div className="flex text-yellow-500">
                                        {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} fill="currentColor" />)}
                                    </div>
                                    <p className="text-sm text-slate-500 font-medium">Trusted by 5,000+ Aspirants</p>
                                </div>
                            </div>
                        </div>

                        <div id="enquiry" className="lg:w-[450px] w-full animate-fade-in delay-300">
                            <div className="glass-dark p-8 rounded-3xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-700/10 blur-3xl -z-10"></div>
                                <h3 className="text-2xl font-bold mb-2">Reserve Your Seat</h3>
                                <p className="text-slate-400 text-sm mb-8">Get a free strategy session with our top mentors.</p>

                                <form className="space-y-4" action="/api/enquiry" method="POST">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Full Name</label>
                                        <input type="text" name="name" required className="input-field" placeholder="Aryan Sharma" />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Mobile Number</label>
                                        <input type="tel" name="phone" required className="input-field" placeholder="+91 98765 43210" />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Focus Exam</label>
                                        <select name="exam" className="input-field appearance-none">
                                            <option value="JEE Main + Advanced">JEE Main + Advanced</option>
                                            <option value="NEET (UG)">NEET (UG)</option>
                                        </select>
                                    </div>
                                    <button type="submit" className="btn-primary w-full group mt-4">
                                        Get Free Counselling
                                        <ArrowRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                                    </button>
                                    <p className="text-[10px] text-center text-slate-500 mt-4 font-medium italic">
                                        *Limited seats available for the personalized track.
                                    </p>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section id="features" className="py-24 bg-slate-900/40 border-y border-white/5">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
                        <h2 className="text-4xl font-bold tracking-tight">The Meritroot Edge</h2>
                        <p className="text-slate-400">We don't just teach. We engineer success through a data-driven approach that identifies and fixes your specific bottlenecks.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={<Target className="text-brand-600" size={32} />}
                            title="Personalized Gap Analysis"
                            desc="We analyze your previous attempt to pinpoint exactly where you lost marks—be it concept, speed, or accuracy."
                        />
                        <FeatureCard
                            icon={<Users className="text-red-500" size={32} />}
                            title="1:1 Mentorship"
                            desc="Weekly syncs with IITians and Medical experts who have been through the same journey."
                        />
                        <FeatureCard
                            icon={<BookOpen className="text-orange-500" size={32} />}
                            title="Rigorous Testing"
                            desc="NTA-pattern mocks every Sunday with detailed AI-powered analytics on your performance."
                        />
                    </div>
                </div>
            </section>

            {/* Social Proof */}
            <section className="py-24 overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="glass p-12 rounded-[3rem] relative overflow-hidden">
                        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                            <div className="space-y-6">
                                <h2 className="text-4xl font-bold italic">"Meritroot changed my approach to Physics completely. I went from 85 to 99.4 percentile in my drop year."</h2>
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-full bg-slate-800 border-2 border-brand-700"></div>
                                    <div>
                                        <h4 className="font-bold text-lg">Siddharth Vema</h4>
                                        <p className="text-brand-600 font-medium">IIT Kharagpur, Class of '27</p>
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-8 text-center shrink-0">
                                <div>
                                    <div className="text-5xl font-black text-white mb-2">99.8%</div>
                                    <div className="text-slate-500 font-bold text-sm uppercase">Highest Percentile</div>
                                </div>
                                <div>
                                    <div className="text-5xl font-black text-white mb-2">450+</div>
                                    <div className="text-slate-500 font-bold text-sm uppercase">IIT/AIIMS Seats</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-20 border-t border-white/5 bg-black">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                        <div className="text-2xl font-black">MERITROOT</div>
                        <div className="flex gap-8 text-slate-500 text-sm font-medium">
                            <a href="#">Privacy Policy</a>
                            <a href="#">Terms of Service</a>
                            <a href="#">Contact Us</a>
                        </div>
                        <p className="text-slate-600 text-sm">
                            © 2024 Meritroot Edutech Pvt Ltd.
                        </p>
                    </div>
                </div>
            </footer>

            <style jsx>{`
                .shadow-glow {
                    box-shadow: 0 0 25px rgba(79, 70, 229, 0.4);
                }
            `}</style>
        </main>
    );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
    return (
        <div className="p-10 rounded-3xl bg-slate-900 border border-white/5 hover:border-brand-700/30 transition-all group">
            <div className="mb-6 transform group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300">
                {icon}
            </div>
            <h3 className="text-xl font-bold mb-4">{title}</h3>
            <p className="text-slate-400 leading-relaxed">{desc}</p>
        </div>
    )
}
