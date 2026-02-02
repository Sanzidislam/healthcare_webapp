import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const FindDoctors = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [doctors, setDoctors] = useState([]);
    const [filteredDoctors, setFilteredDoctors] = useState([]);
    const [filters, setFilters] = useState({ name: '', specialization: '' });

    useEffect(() => {
        fetchDoctors();
    }, []);

    useEffect(() => {
        filterDoctors();
    }, [filters, doctors]);

    const fetchDoctors = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/doctor/list');
            setDoctors(res.data);
            setFilteredDoctors(res.data);
        } catch (err) { console.error("Error fetching doctors", err); }
    };

    const filterDoctors = () => {
        let temp = doctors;
        if (filters.name) {
            temp = temp.filter(d => d.user.name.toLowerCase().includes(filters.name.toLowerCase()));
        }
        if (filters.specialization) {
            temp = temp.filter(d => d.specialization && d.specialization.toLowerCase().includes(filters.specialization.toLowerCase()));
        }
        setFilteredDoctors(temp);
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-gray-800">Find a Doctor</h1>
                    <div className="flex gap-4">
                        <button onClick={() => navigate('/patient/dashboard')} className="text-blue-600 hover:underline">Back to Dashboard</button>
                        <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded">Logout</button>
                    </div>
                </div>

                {/* Filters */}
                <div className="bg-white p-4 rounded shadow mb-6 flex flex-wrap gap-4">
                    <input
                        type="text"
                        placeholder="Search by Name"
                        className="p-2 border rounded flex-1"
                        value={filters.name}
                        onChange={e => setFilters({ ...filters, name: e.target.value })}
                    />
                    <input
                        type="text"
                        placeholder="Search by Specialization"
                        className="p-2 border rounded flex-1"
                        value={filters.specialization}
                        onChange={e => setFilters({ ...filters, specialization: e.target.value })}
                    />
                </div>

                {/* Doctor Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredDoctors.map(doctor => (
                        <div key={doctor.id} className="bg-white p-6 rounded shadow hover:shadow-lg transition">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-2xl font-bold text-blue-600">
                                    {doctor.user.name.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold">{doctor.user.name}</h3>
                                    <p className="text-sm text-gray-600">{doctor.specialization}</p>
                                </div>
                            </div>

                            <div className="space-y-2 text-sm text-gray-700 mb-4">
                                <p><strong>Fees:</strong> ${doctor.consultationFees}</p>
                                <p><strong>Availability:</strong> {doctor.availability}</p>
                            </div>

                            <button
                                onClick={() => navigate(`/patient/book/${doctor.id}`)}
                                className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                            >
                                View Profile & Book
                            </button>
                        </div>
                    ))}
                    {filteredDoctors.length === 0 && (
                        <p className="col-span-full text-center text-gray-500">No doctors found matching your criteria.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FindDoctors;
