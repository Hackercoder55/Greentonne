import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const StatCard = ({ title, value }) => (
    <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>
        <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
    </div>
);

const getStatusClass = (status) => {
    switch (status) {
        case 'Live': return 'bg-green-100 text-green-800';
        case 'Pending': return 'bg-yellow-100 text-yellow-800';
        case 'Rejected': return 'bg-red-100 text-red-800';
        default: return 'bg-gray-100 text-gray-800';
    }
};

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [allProjects, setAllProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchData = async () => {
            if (!user || user.role !== 'admin' || !user.token) {
                setError('You must be logged in as an Admin to view this page.');
                setLoading(false);
                return;
            }
            try {
                const [statsRes, projectsRes] = await Promise.all([
                    fetch('http://localhost:5000/api/admin/stats', {
                        headers: { 'Authorization': `Bearer ${user.token}` },
                    }),
                    fetch('http://localhost:5000/api/projects/all', {
                        headers: { 'Authorization': `Bearer ${user.token}` },
                    })
                ]);
                if (!statsRes.ok || !projectsRes.ok) throw new Error('Failed to fetch dashboard data.');
                const statsData = await statsRes.json();
                const projectsData = await projectsRes.json();
                setStats(statsData);
                setAllProjects(projectsData);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [user]);

    const handleStatusChange = async (projectId, newStatus) => {
        try {
            const res = await fetch(`http://localhost:5000/api/projects/${projectId}/status`, {
                method: 'PUT',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${user.token}` 
                },
                body: JSON.stringify({ status: newStatus })
            });
            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.message || 'Failed to update status.');
            }
            setAllProjects(prevProjects => 
                prevProjects.map(p => 
                    p._id === projectId ? { ...p, status: newStatus } : p
                )
            );
        } catch (err) {
            alert(`Error: ${err.message}`);
        }
    };
    
    // NEW: Function to handle CSV report download
    const handleDownloadReport = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/admin/reports/projects', {
                headers: { 'Authorization': `Bearer ${user.token}` }
            });
            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.message || 'Failed to download report');
            }
            const blob = await res.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'projects-report.csv';
            document.body.appendChild(a);
            a.click();
            a.remove();
        } catch (err) {
            alert(`Error: ${err.message}`);
        }
    };

    const pendingProjects = allProjects.filter(p => p.status === 'Pending');

    return (
        <div className="bg-gray-100 min-h-screen p-4 sm:p-6 lg:p-8">
            <div className="container mx-auto">
                <header className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
                    {/* NEW: Download Report Button */}
                    <button onClick={handleDownloadReport} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-300">
                        Download Projects Report
                    </button>
                </header>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <StatCard title="Projects Pending" value={loading ? '...' : pendingProjects.length} />
                    <StatCard title="Total Projects" value={loading ? '...' : (stats ? stats.totalProjects : '0')} />
                    <StatCard title="Credits Traded" value={loading ? '...' : (stats ? stats.totalCreditsTraded.toLocaleString() : '0')} />
                    <StatCard title="Total Revenue" value={loading ? '...' : (stats ? `$${stats.totalRevenue.toLocaleString()}` : '$0')} />
                </div>

                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">All Projects</h2>
                    {loading && <p>Loading projects...</p>}
                    {error && <p className="text-red-500">{error}</p>}
                    {!loading && !error && (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    {/* Table headers */}
                                </thead>
                                <tbody>
                                    {allProjects.map(project => (
                                        <tr key={project._id} className="border-b hover:bg-gray-50">
                                            <td className="p-3 font-medium">{project.title}</td>
                                            <td className="p-3 text-gray-600">{project.user ? project.user.name : 'N/A'}</td>
                                            <td className="p-3">
                                                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusClass(project.status)}`}>
                                                    {project.status}
                                                </span>
                                            </td>
                                            <td className="p-3 flex space-x-2">
                                                {project.status !== 'Live' && <button onClick={() => handleStatusChange(project._id, 'Live')} className="text-green-600 hover:underline text-sm">Approve</button>}
                                                {project.status !== 'Rejected' && <button onClick={() => handleStatusChange(project._id, 'Rejected')} className="text-red-500 hover:underline text-sm">Reject</button>}
                                                {project.status !== 'Pending' && <button onClick={() => handleStatusChange(project._id, 'Pending')} className="text-yellow-600 hover:underline text-sm">Set Pending</button>}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;