import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const PatientProfile = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null);
    const [appointments, setAppointments] = useState([]);
    const [showEditModal, setShowEditModal] = useState(false);
    const [editFormData, setEditFormData] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProfile();
        fetchAppointments();
    }, []);

    const fetchProfile = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('http://localhost:5000/api/patient/profile', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setProfile(res.data);
            setEditFormData({
                name: res.data.user?.name || '',
                email: res.data.user?.email || '',
                phone: res.data.user?.phone || '',
                dateOfBirth: res.data.dateOfBirth || '',
                gender: res.data.gender || '',
                address: res.data.address || '',
                occupation: res.data.occupation || '',
                emergencyPhone: res.data.emergencyPhone || '',
                height: res.data.height || '',
                weight: res.data.weight || '',
                bloodGroup: res.data.bloodGroup || ''
            });
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const fetchAppointments = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('http://localhost:5000/api/appointments', {
                headers: { Authorization: `Bearer ${token}` }
            });
            // Filter upcoming appointments
            const upcoming = res.data.filter(apt =>
                apt.status === 'confirmed' || apt.status === 'pending'
            );
            setAppointments(upcoming.slice(0, 3)); // Show only first 3
        } catch (err) {
            console.error(err);
        }
    };

    const handleEditChange = (e) => {
        setEditFormData({
            ...editFormData,
            [e.target.name]: e.target.value
        });
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            await axios.put(
                'http://localhost:5000/api/patient/profile',
                editFormData,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setShowEditModal(false);
            fetchProfile(); // Refresh profile data
        } catch (err) {
            console.error(err);
            alert('Failed to update profile');
        }
    };

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="mb-6">
                    <button
                        onClick={() => navigate('/patient/dashboard')}
                        className="text-blue-600 hover:underline mb-2"
                    >
                        ← Back to Dashboard
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column - Profile Card */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow p-6">
                            {/* Profile Image Placeholder */}
                            <div className="w-32 h-32 mx-auto bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                                <span className="text-4xl text-gray-400">👤</span>
                            </div>

                            <h2 className="text-xl font-bold text-center mb-1">
                                {profile?.user?.name || 'Patient Name'}
                            </h2>
                            <p className="text-center text-gray-600 text-sm mb-4">
                                Patient ID: {user?.id || 'xxxxx'}
                            </p>

                            {/* Stats */}
                            <div className="flex justify-center gap-4 mb-6">
                                <div className="text-center">
                                    <div className="bg-blue-100 text-blue-600 rounded px-3 py-2 font-bold">
                                        {profile?.height || '--'}
                                    </div>
                                    <p className="text-xs text-gray-600 mt-1">Height (cm)</p>
                                </div>
                                <div className="text-center">
                                    <div className="bg-blue-100 text-blue-600 rounded px-3 py-2 font-bold">
                                        {profile?.weight || '--'}
                                    </div>
                                    <p className="text-xs text-gray-600 mt-1">Weight (kg)</p>
                                </div>
                            </div>

                            <button
                                onClick={() => setShowEditModal(true)}
                                className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
                            >
                                Edit Profile
                            </button>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Patient Information */}
                        <div className="bg-white rounded-lg shadow">
                            <div className="bg-gradient-to-r from-blue-400 to-teal-300 text-white px-6 py-3 rounded-t-lg">
                                <h3 className="font-bold text-lg">Patient Information</h3>
                            </div>
                            <div className="p-6 grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-gray-600">Full Name</p>
                                    <p className="font-medium">{profile?.user?.name || 'N/A'}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Email</p>
                                    <p className="font-medium">{profile?.user?.email || 'N/A'}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Phone Number</p>
                                    <p className="font-medium">{profile?.user?.phone || 'N/A'}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Date of Birth</p>
                                    <p className="font-medium">{profile?.dateOfBirth || 'N/A'}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Gender</p>
                                    <p className="font-medium">{profile?.gender || 'N/A'}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Blood Type</p>
                                    <p className="font-medium">{profile?.bloodGroup || 'N/A'}</p>
                                </div>
                                <div className="col-span-2">
                                    <p className="text-sm text-gray-600">Address</p>
                                    <p className="font-medium">{profile?.address || 'N/A'}</p>
                                </div>
                            </div>
                        </div>

                        {/* Upcoming Appointments */}
                        <div className="bg-white rounded-lg shadow">
                            <div className="bg-gradient-to-r from-blue-400 to-teal-300 text-white px-6 py-3 rounded-t-lg">
                                <h3 className="font-bold text-lg">Upcoming Appointments</h3>
                            </div>
                            <div className="p-6">
                                {appointments.length > 0 ? (
                                    <div className="space-y-3">
                                        {appointments.map((apt, idx) => (
                                            <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded border">
                                                <div className="flex items-center gap-3">
                                                    <div className="text-blue-500 text-2xl">📅</div>
                                                    <div>
                                                        <p className="font-medium">
                                                            Dr. {apt.doctor?.user?.name || 'Unknown'} - {apt.doctor?.specialization || 'General'}
                                                        </p>
                                                        <p className="text-sm text-gray-600">
                                                            {apt.date} at {apt.time}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="flex gap-2">
                                                    <span className={`px-3 py-1 rounded text-xs font-medium ${apt.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                                        }`}>
                                                        {apt.status === 'confirmed' ? 'Booked' : 'Pending'}
                                                    </span>
                                                    <button className="text-red-500 text-sm hover:underline">Cancel</button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-gray-500 text-center py-4">No upcoming appointments</p>
                                )}
                            </div>
                        </div>

                        {/* Current Medication & Medical Records in 2 columns */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Current Medication */}
                            <div className="bg-white rounded-lg shadow">
                                <div className="bg-gradient-to-r from-blue-400 to-teal-300 text-white px-6 py-3 rounded-t-lg">
                                    <h3 className="font-bold">Current Medication</h3>
                                    <p className="text-xs opacity-90">Manage your active prescriptions</p>
                                </div>
                                <div className="p-4 space-y-3">
                                    {profile?.currentMedications ? (
                                        <div className="bg-blue-50 p-3 rounded">
                                            <div className="flex items-start gap-2">
                                                <span className="text-blue-500 text-xl">💊</span>
                                                <div className="flex-1">
                                                    <p className="text-sm text-gray-700 whitespace-pre-line">
                                                        {profile.currentMedications}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <p className="text-gray-500 text-sm text-center py-4">No current medications</p>
                                    )}
                                </div>
                            </div>

                            {/* Medical Records */}
                            <div className="bg-white rounded-lg shadow">
                                <div className="bg-gradient-to-r from-blue-400 to-teal-300 text-white px-6 py-3 rounded-t-lg">
                                    <h3 className="font-bold">Medical Records</h3>
                                    <p className="text-xs opacity-90">View and download your medical documents</p>
                                </div>
                                <div className="p-4 space-y-2">
                                    {profile?.allergies && (
                                        <div className="flex items-center justify-between p-2 bg-gray-50 rounded text-sm">
                                            <div className="flex items-center gap-2">
                                                <span>📄</span>
                                                <span>Allergies Record</span>
                                            </div>
                                            <button className="text-blue-500 text-xs hover:underline">View</button>
                                        </div>
                                    )}
                                    {profile?.pastMedicalHistory && (
                                        <div className="flex items-center justify-between p-2 bg-gray-50 rounded text-sm">
                                            <div className="flex items-center gap-2">
                                                <span>📄</span>
                                                <span>Medical History</span>
                                            </div>
                                            <button className="text-blue-500 text-xs hover:underline">View</button>
                                        </div>
                                    )}
                                    {!profile?.allergies && !profile?.pastMedicalHistory && (
                                        <p className="text-gray-500 text-sm text-center py-4">No medical records</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Edit Profile Modal */}
            {showEditModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
                            <h2 className="text-2xl font-bold">Edit Profile</h2>
                            <button onClick={() => setShowEditModal(false)} className="text-gray-500 hover:text-gray-700 text-2xl">
                                ×
                            </button>
                        </div>

                        <form onSubmit={handleEditSubmit} className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={editFormData.name}
                                        onChange={handleEditChange}
                                        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={editFormData.email}
                                        onChange={handleEditChange}
                                        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                                    <input
                                        type="text"
                                        name="phone"
                                        value={editFormData.phone}
                                        onChange={handleEditChange}
                                        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                                    <input
                                        type="date"
                                        name="dateOfBirth"
                                        value={editFormData.dateOfBirth}
                                        onChange={handleEditChange}
                                        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                                    <select
                                        name="gender"
                                        value={editFormData.gender}
                                        onChange={handleEditChange}
                                        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="">Select</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Blood Group</label>
                                    <input
                                        type="text"
                                        name="bloodGroup"
                                        value={editFormData.bloodGroup}
                                        onChange={handleEditChange}
                                        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="e.g., A+"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Occupation</label>
                                    <input
                                        type="text"
                                        name="occupation"
                                        value={editFormData.occupation}
                                        onChange={handleEditChange}
                                        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Emergency Phone</label>
                                    <input
                                        type="text"
                                        name="emergencyPhone"
                                        value={editFormData.emergencyPhone}
                                        onChange={handleEditChange}
                                        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Height (cm)</label>
                                    <input
                                        type="number"
                                        name="height"
                                        value={editFormData.height}
                                        onChange={handleEditChange}
                                        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Weight (kg)</label>
                                    <input
                                        type="number"
                                        name="weight"
                                        value={editFormData.weight}
                                        onChange={handleEditChange}
                                        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                                    <textarea
                                        name="address"
                                        value={editFormData.address}
                                        onChange={handleEditChange}
                                        rows="2"
                                        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    ></textarea>
                                </div>
                            </div>

                            <div className="mt-6 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowEditModal(false)}
                                    className="px-6 py-2 border rounded hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                                >
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PatientProfile;
