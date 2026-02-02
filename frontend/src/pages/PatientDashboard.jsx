import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const PatientDashboard = () => {
    const { user, logout } = useAuth();
    const [profile, setProfile] = useState({});
    const [appointments, setAppointments] = useState([]);

    useEffect(() => {
        fetchProfile();
        fetchAppointments();
    }, []);

    const fetchProfile = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/patient/profile');
            setProfile(res.data);
        } catch (err) { console.error(err); }
    };

    const fetchAppointments = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/appointments');
            setAppointments(res.data);
        } catch (err) { console.error(err); }
    };

    return (
        <div className="min-h-screen p-6">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-gray-800">Patient Portal</h1>
                    <div className="flex gap-4 items-center">
                        <span>Welcome, {user.name}</span>
                        <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded">Logout</button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Profile Section */}
                    <div className="bg-white/50 border border-old-border p-6 rounded shadow">
                        <h2 className="text-xl font-bold mb-4">My Profile</h2>
                        <p><strong>Name:</strong> {user.name}</p>
                        <p><strong>Email:</strong> {user.email}</p>
                        <p><strong>Phone:</strong> {user.phone}</p>
                        <p><strong>DOB:</strong> {profile.dateOfBirth}</p>
                        <p><strong>Blood Group:</strong> {profile.bloodGroup}</p>
                        <a
                            href="/patient/profile"
                            className="inline-block mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                        >
                            View Full Profile
                        </a>
                    </div>

                    {/* Action Section */}
                    <div className="bg-white/50 border border-old-border p-6 rounded shadow flex flex-col justify-center items-start">
                        <h2 className="text-xl font-bold mb-4">Book a New Appointment</h2>
                        <p className="text-gray-600 mb-4">Find the right specialist and book a slot that suits you.</p>
                        <div className="flex gap-4">
                            <a href="/patient/find-doctor" className="bg-blue-600 text-white px-6 py-3 rounded font-bold hover:bg-blue-700">Find a Doctor</a>
                        </div>
                    </div>
                </div>

                {/* Appointments List */}
                <div className="mt-8 bg-white/50 border border-old-border p-6 rounded shadow">
                    <h2 className="text-xl font-bold mb-4">My Appointments</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-100 border-b">
                                    <th className="p-3">Doctor</th>
                                    <th className="p-3">Date</th>
                                    <th className="p-3">Time</th>
                                    <th className="p-3">Status</th>
                                    <th className="p-3">Prescription</th>
                                </tr>
                            </thead>
                            <tbody>
                                {appointments.map(app => (
                                    <tr key={app.id} className="border-b">
                                        <td className="p-3">{app.doctor?.user?.name}</td>
                                        <td className="p-3">{app.date}</td>
                                        <td className="p-3">{app.time}</td>
                                        <td className="p-3">
                                            <span className={`px-2 py-1 rounded text-sm ${app.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                                                app.status === 'cancelled' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                                                }`}>{app.status}</span>
                                        </td>
                                        <td className="p-3">
                                            {app.prescription ? (
                                                <div>
                                                    <p className="font-bold">Rx: {JSON.stringify(app.prescription.medicines)}</p>
                                                    <p className="text-sm">{app.prescription.notes}</p>
                                                </div>
                                            ) : '-'}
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

export default PatientDashboard;
