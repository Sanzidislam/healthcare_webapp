import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        role: 'patient',
        // Extra fields
        dateOfBirth: '',
        bloodGroup: '',
        gender: '',
        address: '',
        specialization: '',
        consultationFees: '',
        availability: ''
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        const result = await register(formData);
        if (result.success) {
            setSuccess('Registration successful. Please login.');
            setTimeout(() => navigate('/login'), 2000);
        } else {
            setError(result.message);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen py-10">
            <div className="w-full max-w-2xl p-8 space-y-6 bg-white/50 border border-old-border rounded shadow-md">
                <h2 className="text-2xl font-bold text-center text-gray-900">Register</h2>
                {error && <div className="p-3 text-sm text-red-500 bg-red-100 rounded">{error}</div>}
                {success && <div className="p-3 text-sm text-green-500 bg-green-100 rounded">{success}</div>}

                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Name</label>
                            <input type="text" name="name" required className="w-full px-3 py-2 border rounded" onChange={handleChange} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Email</label>
                            <input type="email" name="email" required className="w-full px-3 py-2 border rounded" onChange={handleChange} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Password</label>
                            <input type="password" name="password" required className="w-full px-3 py-2 border rounded" onChange={handleChange} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Phone</label>
                            <input type="text" name="phone" required className="w-full px-3 py-2 border rounded" onChange={handleChange} />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Role</label>
                        <select name="role" className="w-full px-3 py-2 border rounded" value={formData.role} onChange={handleChange}>
                            <option value="patient">Patient</option>
                            <option value="doctor">Doctor</option>
                            {/* Admin registration usually restricted, typically inserted via seed or backend console. But keeping it out for now. */}
                        </select>
                    </div>

                    {formData.role === 'patient' && (
                        <div className="border-t pt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Date of Birth</label>
                                <input type="date" name="dateOfBirth" className="w-full px-3 py-2 border rounded" onChange={handleChange} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Blood Group</label>
                                <input type="text" name="bloodGroup" className="w-full px-3 py-2 border rounded" onChange={handleChange} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Gender</label>
                                <select name="gender" className="w-full px-3 py-2 border rounded" onChange={handleChange}>
                                    <option value="">Select</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700">Address</label>
                                <textarea name="address" className="w-full px-3 py-2 border rounded" rows="2" onChange={handleChange}></textarea>
                            </div>
                        </div>
                    )}

                    {formData.role === 'doctor' && (
                        <div className="border-t pt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Specialization</label>
                                <input type="text" name="specialization" className="w-full px-3 py-2 border rounded" onChange={handleChange} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Consultation Fees</label>
                                <input type="number" name="consultationFees" className="w-full px-3 py-2 border rounded" onChange={handleChange} />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700">Availability</label>
                                <input type="text" name="availability" placeholder="e.g. Mon-Fri 9am-5pm" className="w-full px-3 py-2 border rounded" onChange={handleChange} />
                            </div>
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full px-4 py-2 font-bold text-white bg-green-600 rounded hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                        Register
                    </button>
                </form>
                <div className="text-center">
                    <p className="text-sm text-gray-600">Already have an account? <Link to="/login" className="text-blue-600 hover:underline">Login</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Register;
