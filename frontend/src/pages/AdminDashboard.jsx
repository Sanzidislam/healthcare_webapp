import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
    const { user, logout } = useAuth();
    const [stats, setStats] = useState({ patients: 0, doctors: 0, appointments: 0 });
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetchStats();
        fetchUsers();
    }, []);

    const fetchStats = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/admin/stats');
            setStats(res.data);
        } catch (err) { console.error(err); }
    };

    const fetchUsers = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/admin/users');
            setUsers(res.data);
        } catch (err) { console.error(err); }
    };

    const verifyDoctor = async (userId) => {
        try {
            await axios.put('http://localhost:5000/api/admin/verify-doctor', { userId });
            fetchUsers();
        } catch (err) { alert('Verification failed'); }
    };

    return (
        <div className="min-h-screen p-6">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-gray-800">Admin Portal</h1>
                    <div className="flex gap-4 items-center">
                        <span>{user.name}</span>
                        <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded">Logout</button>
                    </div>
                </div>

                {/* Stats Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white/50 border border-old-border p-6 rounded shadow text-center">
                        <h3 className="text-gray-500 font-bold">Total Patients</h3>
                        <p className="text-4xl font-blue-600">{stats.patients}</p>
                    </div>
                    <div className="bg-white/50 border border-old-border p-6 rounded shadow text-center">
                        <h3 className="text-gray-500 font-bold">Total Doctors</h3>
                        <p className="text-4xl font-green-600">{stats.doctors}</p>
                    </div>
                    <div className="bg-white/50 border border-old-border p-6 rounded shadow text-center">
                        <h3 className="text-gray-500 font-bold">Total Appointments</h3>
                        <p className="text-4xl font-purple-600">{stats.appointments}</p>
                    </div>
                </div>

                {/* User Management */}
                <div className="bg-white/50 border border-old-border p-6 rounded shadow">
                    <h2 className="text-xl font-bold mb-4">User Management</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-100 border-b">
                                    <th className="p-3">Name</th>
                                    <th className="p-3">Email</th>
                                    <th className="p-3">Role</th>
                                    <th className="p-3">Status</th>
                                    <th className="p-3">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(u => (
                                    <tr key={u.id} className="border-b">
                                        <td className="p-3">{u.name}</td>
                                        <td className="p-3">{u.email}</td>
                                        <td className="p-3 capitalize">{u.role}</td>
                                        <td className="p-3">
                                            {u.role === 'doctor' ? (
                                                u.isVerified ? <span className="text-green-600">Verified</span> : <span className="text-red-600">Unverified</span>
                                            ) : '-'}
                                        </td>
                                        <td className="p-3">
                                            {u.role === 'doctor' && !u.isVerified && (
                                                <button onClick={() => verifyDoctor(u.id)} className="text-blue-600 hover:underline">Verify</button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
