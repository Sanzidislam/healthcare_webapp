import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const DoctorDashboard = () => {
    const { user, logout } = useAuth();
    const [appointments, setAppointments] = useState([]);
    const [selectedAppt, setSelectedAppt] = useState(null); // For prescription modal
    const [prescription, setPrescription] = useState({ medicines: '', diagnosis: '', notes: '' });

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/appointments');
            setAppointments(res.data);
        } catch (err) { console.error(err); }
    };

    const updateStatus = async (id, status) => {
        try {
            await axios.put(`http://localhost:5000/api/appointments/${id}/status`, { status });
            fetchAppointments();
        } catch (err) { alert('Update failed'); }
    };

    const handlePrescriptionSubmit = async (e) => {
        e.preventDefault();
        if (!selectedAppt) return;
        try {
            await axios.post('http://localhost:5000/api/appointments/prescription', {
                appointmentId: selectedAppt,
                medicines: prescription.medicines, // Simple string or parse JSON if needed
                diagnosis: prescription.diagnosis,
                notes: prescription.notes
            });
            setSelectedAppt(null); // Close modal
            setPrescription({ medicines: '', diagnosis: '', notes: '' });
            fetchAppointments();
        } catch (err) { alert('Failed to add prescription'); }
    };

    return (
        <div className="min-h-screen p-6">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-gray-800">Doctor Portal</h1>
                    <div className="flex gap-4 items-center">
                        <span>Dr. {user.name}</span>
                        <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded">Logout</button>
                    </div>
                </div>

                <div className="bg-white/50 border border-old-border p-6 rounded shadow mb-6">
                    <h2 className="text-xl font-bold mb-4">Today's Appointments</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-100 border-b">
                                    <th className="p-3">Patient</th>
                                    <th className="p-3">Date/Time</th>
                                    <th className="p-3">Status</th>
                                    <th className="p-3">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {appointments.map(app => (
                                    <tr key={app.id} className="border-b">
                                        <td className="p-3">{app.patient?.user?.name}</td>
                                        <td className="p-3">{app.date} at {app.time}</td>
                                        <td className="p-3">
                                            <span className={`px-2 py-1 rounded text-sm ${app.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                                                app.status === 'completed' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'
                                                }`}>{app.status}</span>
                                        </td>
                                        <td className="p-3 space-x-2">
                                            {app.status === 'pending' && (
                                                <button onClick={() => updateStatus(app.id, 'confirmed')} className="text-green-600 hover:underline">Confirm</button>
                                            )}
                                            {app.status === 'confirmed' && (
                                                <button onClick={() => updateStatus(app.id, 'completed')} className="text-blue-600 hover:underline">Complete</button>
                                            )}
                                            {app.status !== 'completed' && app.status !== 'cancelled' && (
                                                <button onClick={() => updateStatus(app.id, 'cancelled')} className="text-red-600 hover:underline">Cancel</button>
                                            )}
                                            {app.status === 'confirmed' && !app.prescription && (
                                                <button onClick={() => setSelectedAppt(app.id)} className="text-purple-600 hover:underline">Add Rx</button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Prescription Modal (Simple conditional render) */}
                {selectedAppt && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                        <div className="bg-white p-6 rounded shadow w-full max-w-md">
                            <h3 className="text-xl font-bold mb-4">Add Prescription</h3>
                            <form onSubmit={handlePrescriptionSubmit} className="space-y-4">
                                <textarea
                                    placeholder="Medicines (e.g. Paracetamol 500mg)"
                                    className="w-full p-2 border rounded"
                                    value={prescription.medicines}
                                    onChange={e => setPrescription({ ...prescription, medicines: e.target.value })}
                                    required
                                />
                                <textarea
                                    placeholder="Diagnosis"
                                    className="w-full p-2 border rounded"
                                    value={prescription.diagnosis}
                                    onChange={e => setPrescription({ ...prescription, diagnosis: e.target.value })}
                                />
                                <textarea
                                    placeholder="Notes"
                                    className="w-full p-2 border rounded"
                                    value={prescription.notes}
                                    onChange={e => setPrescription({ ...prescription, notes: e.target.value })}
                                />
                                <div className="flex justify-end gap-2">
                                    <button type="button" onClick={() => setSelectedAppt(null)} className="px-4 py-2 bg-gray-200 rounded">Cancel</button>
                                    <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Save</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DoctorDashboard;
