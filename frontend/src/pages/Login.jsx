import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const result = await login(formData.email, formData.password);
        if (result.success) {
            // Redirect based on role? Or just generic dashboard
            // For now, let's assume we'll redirect to a role-specific path handled by PrivateRoute logic or manual check
            // Ideally App.jsx handles catching / and redirecting.
            // Let's redirect to /dashboard and let a component handle it, or specific paths:
            // user.role === 'patient' -> /patient/dashboard
            // But user object might not be immediately available in state here if context needs update?
            // setUser updates synchronously-ish in React 18+ automatic batching but login is async.
            // We can use the user object returned from login?
            // Let's just navigate to "/" and let App.jsx redirect? navigate("/")
            navigate('/dashboard-handler');
        } else {
            setError(result.message);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen py-10">
            <div className="w-full max-w-md p-8 space-y-6 bg-white/50 border border-old-border rounded shadow-md">
                <h2 className="text-2xl font-bold text-center text-gray-900">Sign In Check</h2>
                {error && <div className="p-3 text-sm text-red-500 bg-red-100 rounded">{error}</div>}
                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            type="email"
                            name="email"
                            required
                            className="w-full px-3 py-2 mt-1 border rounded focus:ring-blue-500 focus:border-blue-500"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Password</label>
                        <input
                            type="password"
                            name="password"
                            required
                            className="w-full px-3 py-2 mt-1 border rounded focus:ring-blue-500 focus:border-blue-500"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full px-4 py-2 font-bold text-white bg-blue-600 rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        Sign In
                    </button>
                </form>
                <div className="text-center">
                    <p className="text-sm text-gray-600">Don't have an account? <Link to="/register" className="text-blue-600 hover:underline">Register</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Login;
