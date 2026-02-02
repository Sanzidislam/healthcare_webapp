import { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const BookAppointment = () => {
    const { id } = useParams(); // Doctor ID
    const navigate = useNavigate();
    const [doctor, setDoctor] = useState(null);
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [msg, setMsg] = useState('');

    useEffect(() => {
        fetchDoctor();
    }, [id]);

    const fetchDoctor = async () => {
        try {
            // Need a public or patient accessible endpoint to get single doctor details
            // Current getAllDoctors returns all. Using that and filtering for now since we don't have GetOne endpoint exposed yet.
            // Better to add GetOne endpoint but for MVP this is okay.
            const res = await axios.get('http://localhost:5000/api/doctor/list');
            const doc = res.data.find(d => d.id === parseInt(id));
            setDoctor(doc);
        } catch (err) { console.error(err); }
    };

    const handleBook = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/appointments/book', {
                doctorId: id,
                date,
                time
            });
            setMsg('Appointment booked successfully!');
            setTimeout(() => navigate('/patient/dashboard'), 2000);
        } catch (err) {
            setMsg(err.response?.data?.message || 'Booking failed');
        }
    };

    if (!doctor) return <div className="p-10 text-center">Loading Doctor Profile...</div>;

    return (
        <div className="min-h-screen bg-gray-50 p-6 flex flex-col items-center">
            <div className="w-full max-w-4xl bg-white p-8 rounded shadow">
                <button onClick={() => navigate('/patient/find-doctor')} className="mb-4 text-blue-600 hover:underline">&larr; Back to List</button>

                <div className="flex flex-col md:flex-row gap-8">
                    {/* Profile Info */}
                    <div className="flex-1">
                        <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center text-4xl font-bold text-blue-600 mb-4">
                            {doctor.user.name.charAt(0)}
                        </div>
                        <h1 className="text-3xl font-bold mb-2">{doctor.user.name}</h1>
                        <p className="text-xl text-gray-600 mb-4">{doctor.specialization}</p>
                        <div className="space-y-2 text-gray-700">
                            <p><strong>Consultation Fees:</strong> ${doctor.consultationFees}</p>
                            <p><strong>Availability:</strong> {doctor.availability}</p>
                            {/* Could add bio or experience here if DB had it */}
                        </div>
                    </div>

                    {/* Booking Form */}
                    <div className="flex-1 border-l pl-8">
                        <h2 className="text-2xl font-bold mb-6">Book Appointment</h2>
                        {msg && <div className={`p-3 rounded mb-4 ${msg.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{msg}</div>}

                        <form onSubmit={handleBook} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Select Date</label>
                                <input
                                    type="date"
                                    className="w-full p-2 border rounded mt-1"
                                    value={date}
                                    onChange={e => setDate(e.target.value)}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Select Time</label>
                                <input
                                    type="time"
                                    className="w-full p-2 border rounded mt-1"
                                    value={time}
                                    onChange={e => setTime(e.target.value)}
                                    required
                                />
                            </div>

                            <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded font-bold hover:bg-blue-700 mt-4">
                                Confirm Booking
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookAppointment;
