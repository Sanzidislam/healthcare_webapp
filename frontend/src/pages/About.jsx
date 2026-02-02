import { useNavigate } from 'react-router-dom';

const About = () => {
    return (
        <div className="min-h-screen px-6 py-12 max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold text-center text-old-ink mb-12">ABOUT <span className="font-bold text-old-ink">US</span></h1>

            <div className="flex flex-col md:flex-row gap-12 items-start mb-24">
                {/* Image Placeholder */}
                <div className="flex-1 flex justify-center">
                    <div className="w-80 h-96 relative">
                        {/* Abstract Doctors Illustration */}
                        <div className="absolute bottom-0 left-0 w-32 h-64 bg-yellow-200 rounded-full z-10 flex items-end justify-center">
                            <div className="w-24 h-56 bg-white/30 rounded-full"></div>
                        </div>
                        <div className="absolute bottom-0 right-0 w-32 h-72 bg-blue-200 rounded-full z-0 flex items-end justify-center">
                            <div className="w-24 h-64 bg-white/30 rounded-full"></div>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-6 text-old-grey text-sm leading-relaxed">
                    <p>
                        Welcome to CureNET, your trusted partner in managing your healthcare needs conveniently and efficiently.
                        At CureNET, we understand the challenges individuals face when it comes to scheduling doctor appointments and managing their health records.
                    </p>
                    <p>
                        CureNET is committed to excellence in healthcare technology. We continuously strive to enhance our platform,
                        integrating the latest advancements to improve user experience and deliver superior service.
                        Whether you are booking your first appointment or managing ongoing care, CureNET is here to support you every step of the way.
                    </p>

                    <h3 className="text-old-ink font-bold text-lg mt-8">Our Vision</h3>
                    <p>
                        Our vision at CureNET is to create a seamless healthcare experience for every user. We aim to bridge the gap
                        between patients and healthcare providers, making it easier for you to access the care you need, when you need it.
                    </p>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
                <h3 className="md:col-span-3 text-lg font-bold text-old-ink mb-4">WHY CHOOSE US</h3>
                <div className="border border-old-border p-8 hover:bg-white/50 transition">
                    <h4 className="font-bold text-old-ink mb-4">EFFICIENCY:</h4>
                    <p className="text-old-grey text-sm">Streamlined appointment scheduling that fits into your busy lifestyle.</p>
                </div>
                <div className="border border-old-border p-8 hover:bg-white/50 transition">
                    <h4 className="font-bold text-old-ink mb-4">CONVENIENCE:</h4>
                    <p className="text-old-grey text-sm">Access to a network of trusted healthcare professionals in your area.</p>
                </div>
                <div className="border border-old-border p-8 hover:bg-white/50 transition">
                    <h4 className="font-bold text-old-ink mb-4">PERSONALIZATION:</h4>
                    <p className="text-old-grey text-sm">Tailored recommendations and reminders to help you stay on top of your health.</p>
                </div>
            </div>
        </div>
    );
};

export default About;
