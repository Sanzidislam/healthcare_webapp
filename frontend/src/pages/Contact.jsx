import { useNavigate } from 'react-router-dom';

const Contact = () => {
    return (
        <div className="min-h-screen px-6 py-12 max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold text-center text-old-ink mb-16">CONTACT <span className="font-bold text-old-ink">US</span></h1>

            <div className="flex flex-col md:flex-row gap-12 justify-center items-center">
                {/* Image Placeholder */}
                <div className="flex-1 flex justify-center">
                    <div className="w-80 h-80 bg-blue-100 rounded-xl relative overflow-hidden flex items-center justify-center">
                        {/* Abstract Patient/Doctor Illustration */}
                        <div className="w-40 h-40 bg-blue-300 rounded-full opacity-50 absolute -top-10 -left-10"></div>
                        <div className="w-full h-1/2 bg-white/20 absolute bottom-0"></div>
                        <div className="text-4xl">📞</div>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-6">
                    <div>
                        <h3 className="font-bold text-old-ink text-lg mb-4">OUR OFFICE</h3>
                        <p className="text-old-grey text-sm mb-2">54709 Willms Station</p>
                        <p className="text-old-grey text-sm mb-6">Suite 350, Washington, USA</p>

                        <p className="text-old-grey text-sm mb-2">Tel: (415) 555-0132</p>
                        <p className="text-old-grey text-sm mb-6">Email: greatstackdev@gmail.com</p>
                    </div>

                    <div>
                        <h3 className="font-bold text-old-ink text-lg mb-4">CAREERS AT CURENET</h3>
                        <p className="text-old-grey text-sm mb-6">Learn more about our teams and job openings.</p>
                        <button className="border border-old-ink px-6 py-3 hover:bg-old-ink hover:text-white transition text-sm font-medium">
                            Explore Jobs
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
