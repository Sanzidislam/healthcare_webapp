import { useNavigate } from 'react-router-dom';
import doctorIllustration from '../assets/homepage/doctor_illustration.png';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-old-paper font-serif text-old-ink">
            {/* Hero Section */}
            <header className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center gap-12">
                <div className="flex-1 space-y-6">
                    <h1 className="text-5xl md:text-6xl font-bold text-blue-500 leading-tight">
                        Healthcare, <br />
                        <span className="text-blue-900">Simplified for Everyone</span>
                    </h1>
                    <p className="text-gray-600 text-lg max-w-md">
                        Simply browse through our extensive list of trusted doctors, schedule your appointment hassle-free.
                    </p>
                    <button
                        onClick={() => navigate('/login')}
                        className="bg-blue-500 text-white px-8 py-3 rounded-full text-lg font-medium hover:bg-blue-600 transition"
                    >
                        Explore now
                    </button>
                </div>
                <div className="flex-1 relative">
                    {/* Abstract Placeholder for Doctor Illustration */}
                    <img src={doctorIllustration} alt="Doctor Illustration" className="w-full h-full object-cover" />
                </div>
            </header>

            {/* Services Section */}
            <section className="bg-blue-50 py-20 text-center">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-3xl font-bold text-blue-500 mb-4">Providing the best medical services</h2>
                    <p className="text-gray-600 mb-16 max-w-2xl mx-auto">Simply browse through our extensive list of trusted doctors, schedule your appointment hassle-free.</p>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white/50 p-8 rounded-xl shadow-sm border border-old-border hover:shadow-md transition text-center flex flex-col items-center">
                            <div className="w-20 h-20 bg-blue-100/50 rounded-full mb-6 flex items-center justify-center text-3xl">🔍</div>
                            <h3 className="text-xl font-bold text-old-ink mb-2">Find a Doctor</h3>
                            <p className="text-sm text-old-grey">World-class care for everyone. Our health system offers unmatched, expert health care.</p>
                        </div>
                        <div className="bg-white/50 p-8 rounded-xl shadow-sm border border-old-border hover:shadow-md transition text-center flex flex-col items-center">
                            <div className="w-20 h-20 bg-blue-100/50 rounded-full mb-6 flex items-center justify-center text-3xl">📄</div>
                            <h3 className="text-xl font-bold text-old-ink mb-2">View Doctor Profile</h3>
                            <p className="text-sm text-old-grey">Learn about a doctor's specificity, experience, and see reviews and availability.</p>
                        </div>
                        <div className="bg-white/50 p-8 rounded-xl shadow-sm border border-old-border hover:shadow-md transition text-center flex flex-col items-center">
                            <div className="w-20 h-20 bg-blue-100/50 rounded-full mb-6 flex items-center justify-center text-3xl">📅</div>
                            <h3 className="text-xl font-bold text-old-ink mb-2">Book Appointment</h3>
                            <p className="text-sm text-old-grey">Find a doctor, choose a date and time that works for you, and secure your session.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Specialities Section */}
            <section className="py-20 text-center">
                <h2 className="text-3xl font-bold text-blue-500 mb-12">Find by Speciality</h2>
                <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-6">
                    {['Dermatologist', 'Gastroenterologist', 'Pediatricians', 'Neurologist', 'Gynecologist', 'General'].map((spec, i) => (
                        <div key={i} className="flex flex-col items-center gap-4 w-32 p-4 cursor-pointer hover:bg-gray-50 rounded-lg transition">
                            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center text-xl">⚕️</div>
                            <span className="text-sm text-gray-600 font-medium">{spec}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Top Doctors Section (Static Mockup) */}
            <section className="py-20 text-center bg-gray-50">
                <h2 className="text-3xl font-bold text-blue-500 mb-4">Top Doctors to Book</h2>
                <p className="text-gray-600 mb-12">Simply browse through our extensive list of trusted doctors.</p>

                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-6">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="bg-white p-4 rounded-xl shadow-sm hover:shadow-lg transition cursor-pointer" onClick={() => navigate('/login')}>
                            <div className="w-full h-48 bg-blue-100 rounded-lg mb-4 flex items-end justify-center overflow-hidden">
                                <div className="w-32 h-40 bg-gray-300 rounded-t-full"></div>
                            </div>
                            <div className="text-green-500 text-xs font-bold mb-1 flex items-center gap-1 justify-center">● Available</div>
                            <h3 className="text-lg font-bold text-gray-800">Dr. Placeholder Name</h3>
                            <p className="text-gray-500 text-sm">General Physician</p>
                        </div>
                    ))}
                </div>
                <button onClick={() => navigate('/login')} className="mt-12 bg-gray-200 text-gray-700 px-8 py-2 rounded-full hover:bg-gray-300 font-medium">more</button>
            </section>

            {/* CTA Section */}
            <section className="flex flex-col items-center justify-center py-24 bg-blue-500 text-white text-center px-6">
                <h2 className="text-4xl font-bold mb-8">Book Appointment With 100+ Trusted Doctors</h2>
                <button onClick={() => navigate('/register')} className="bg-white text-blue-900 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition">Create account</button>
            </section>
        </div>
    );
};

export default Home;
