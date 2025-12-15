import React from 'react';
import { Users, Target, Heart } from 'lucide-react';

const AboutPage: React.FC = () => {
    return (
        <div className="pt-24 pb-16">
            {/* Hero Section with Story */}
            <section className="relative min-h-[85vh] flex items-center bg-slate-900 overflow-hidden">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
                        alt="Office Background"
                        className="w-full h-full object-cover"
                    />
                    {/* Dark Blue Overlay */}
                    <div className="absolute inset-0 bg-slate-900/90 mix-blend-multiply"></div>
                </div>

                <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
                    <div className="max-w-4xl">
                        {/* Label with yellow accent */}
                        <div className="inline-block mb-8">
                            <span className="text-gray-300 uppercase tracking-widest text-sm font-medium pb-2 border-b-2 border-yellow-500">
                                About Us
                            </span>
                        </div>

                        {/* Main Headline */}
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight">
                            Four young creators. <br />
                            One big vision.
                        </h1>

                        {/* Story Content */}
                        <div className="space-y-6 text-lg md:text-xl text-gray-300 font-light leading-relaxed max-w-3xl">
                            <p>
                                We started Apna Menu because we believe digital experiences shouldn't be complicated especially for restaurants and cafés that work hard every single day.
                            </p>
                            <p>
                                With fresh ideas, modern tech, and the fearless energy of a teenage team, we're building tools that make menu management simple, fast, and beautifully designed.
                            </p>
                            <p className="text-white font-medium">
                                We're not following trends we're creating our own path, one smart feature at a time.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Passion Section */}
            <section className="py-24 bg-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <p className="text-xl md:text-2xl text-gray-700 leading-relaxed font-light mb-12">
                        Good software is a work of art, and good art takes time. Our teams spend years mastering their craft in order to deliver exceptional products that customers love.
                    </p>

                    <div className="space-y-4">
                        <p className="text-gray-500 font-medium tracking-wide uppercase">Software isn't just our paycheck:</p>
                        <RotatingText />
                    </div>
                </div>
            </section>

            {/* Young Team Visual Section */}
            <section className="py-0 bg-gray-50">
                <div className="w-full">
                    <div className="relative w-full">
                        <img
                            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
                            alt="Young startup team collaborating"
                            className="w-full h-[400px] md:h-[500px] lg:h-[600px] object-cover"
                        />
                    </div>
                    <p className="text-center text-gray-500 text-sm py-6 italic">
                        Our young team working together to build the future of restaurant technology
                    </p>
                </div>
            </section>

            {/* Stats/Values */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid md:grid-cols-3 gap-8 text-center">
                        <div className="bg-white p-8 rounded-2xl shadow-sm">
                            <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Target size={24} />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Our Mission</h3>
                            <p className="text-gray-600">To empower restaurants across India with our QR menu for restaurants, helping them go paperless and reduce printing costs. We're building a digital menu system that modernizes dining experiences while saving 100 million sheets of paper and supporting sustainable restaurant operations.</p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm">
                            <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Users size={24} />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Customer First</h3>
                            <p className="text-gray-600">We listen to restaurant owners and build features they actually need. Our paperless menu solution is designed with real feedback from cafés and restaurants, ensuring our restaurant technology platform helps you save time, cut costs, and deliver better customer experiences every single day.</p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm">
                            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Heart size={24} />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Passion for Food</h3>
                            <p className="text-gray-600">We're foodies at heart who understand hospitality. That's why our digital menu system respects the art of dining while bringing modern restaurant technology to your tables. We help you focus on what matters most—creating amazing food and memorable experiences for your customers.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-12">Meet the Team</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { name: "Arjun Mehta", role: "Co-Founder & CEO", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop" },
                            { name: "Priya Sharma", role: "CTO", img: "https://images.unsplash.com/photo-1573496359-7013ac2bebbzs?q=80&w=2069&auto=format&fit=crop" },
                            { name: "Rahul Verma", role: "Head of Design", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop" },
                            { name: "Ananya Singh", role: "Product Manager", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop" }
                        ].map((member, i) => (
                            <div key={i} className="group">
                                <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[3/4]">
                                    <img src={member.img} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                                <p className="text-primary-600">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};
const RotatingText = () => {
    const words = [
        "craft.", "passion.", "purpose.", "mission.", "drive.",
        "identity.", "vision.", "calling.", "belief.", "promise."
    ];
    const [index, setIndex] = React.useState(0);
    const [displayedText, setDisplayedText] = React.useState("");
    const [isDeleting, setIsDeleting] = React.useState(false);

    React.useEffect(() => {
        const currentWord = words[index];
        const typeSpeed = isDeleting ? 50 : 100;

        const handleTyping = () => {
            if (!isDeleting) {
                // Typing
                if (displayedText.length < currentWord.length) {
                    setDisplayedText(currentWord.slice(0, displayedText.length + 1));
                } else {
                    // Finished typing, wait before deleting
                    setTimeout(() => setIsDeleting(true), 2000);
                }
            } else {
                // Deleting
                if (displayedText.length > 0) {
                    setDisplayedText(currentWord.slice(0, displayedText.length - 1));
                } else {
                    // Finished deleting, move to next word
                    setIsDeleting(false);
                    setIndex((prev) => (prev + 1) % words.length);
                }
            }
        };

        const timer = setTimeout(handleTyping, typeSpeed);
        return () => clearTimeout(timer);
    }, [displayedText, isDeleting, index, words]);

    return (
        <h2 className="text-3xl md:text-5xl lg:text-7xl font-bold text-gray-900">
            It's our <span className="text-primary-600 inline-block min-w-[20px]">{displayedText}</span>
            <span className="animate-pulse text-primary-600">|</span>
        </h2>
    );
};

export default AboutPage;

