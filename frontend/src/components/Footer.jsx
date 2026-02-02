import { Link } from 'react-router-dom';
import logo from '../assets/curenet_logo.png';

const Footer = () => {
    return (
        <div className="md:mx-10">
            <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
                {/* Left Section */}
                <div>
                    <img src={logo} className="w-40 mb-5" alt="CureNET" />
                    <p className="w-full md:w-2/3 text-old-grey leading-6">
                        CureNET is a comprehensive healthcare management platform designed to streamline patient care,
                        appointment scheduling, and medical record management. Empowering healthcare providers to deliver exceptional care.
                    </p>
                </div>

                {/* Center Section */}
                <div>
                    <p className="text-xl font-medium mb-5 text-old-ink">COMPANY</p>
                    <ul className="flex flex-col gap-2 text-old-grey">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About us</Link></li>
                        <li><Link to="/contact">Contact us</Link></li>
                        <li><a href="#">Privacy policy</a></li>
                    </ul>
                </div>

                {/* Right Section */}
                <div>
                    <p className="text-xl font-medium mb-5 text-old-ink">GET IN TOUCH</p>
                    <ul className="flex flex-col gap-2 text-old-grey">
                        <li>+1-212-456-7890</li>
                        <li>sanzid@gmail.com</li>
                    </ul>
                </div>
            </div>

            {/* Copyright Text */}
            <div>
                <hr className="border-old-border" />
                <p className="py-5 text-sm text-center text-old-grey">Copyright 2024 @ CureNET - All Right Reserved.</p>
            </div>
        </div>
    );
};

export default Footer;
