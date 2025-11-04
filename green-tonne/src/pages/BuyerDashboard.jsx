import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const StatCard = ({ title, value }) => (
    <div className="bg-white p-6 rounded-lg shadow">
        <div>
            <h3 className="text-sm font-medium text-gray-500">{title}</h3>
            <p className="text-3xl font-bold text-gray-800 mt-1">{value}</p>
        </div>
    </div>
);

const BuyerDashboard = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchMyOrders = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/orders/myorders', {
                    headers: { 'Authorization': `Bearer ${user.token}` },
                });
                if (!res.ok) throw new Error('Failed to fetch orders');
                const data = await res.json();
                setOrders(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        if (user && user.token) fetchMyOrders();
    }, [user]);

    const handleDownload = async (orderId, type) => {
        try {
            const res = await fetch(`http://localhost:5000/api/orders/${orderId}/${type}`, {
                headers: { 'Authorization': `Bearer ${user.token}` },
            });
            
            // NEW: Expect a JSON error object, not plain text
            if (!res.ok) {
                const errorData = await res.json(); 
                throw new Error(errorData.message || `Failed to download ${type}`);
            }
            
            const blob = await res.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${type}-${orderId}.pdf`;
            document.body.appendChild(a);
            a.click();
            a.remove();
        } catch (err) {
            alert(`Error: ${err.message}`);
        }
    };

    if (loading) return <div className="text-center py-20">Loading...</div>;
    if (error) return <div className="text-center py-20 text-red-600">Error: {error}</div>;

    const totalCreditsOwned = orders.reduce((acc, order) => acc + order.creditsBought, 0);
    const ordersCompleted = orders.length;

    return (
        <div className="bg-gray-100 min-h-screen p-8">
            <div className="container mx-auto">
                <h1 className="text-3xl font-bold mb-8">Buyer Dashboard</h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <StatCard title="Total Credits Owned" value={`${totalCreditsOwned.toLocaleString()} tCO₂`} />
                    <StatCard title="CO₂ Offset This Year" value={`${totalCreditsOwned.toLocaleString()} tCO₂`} />
                    <StatCard title="Orders Completed" value={ordersCompleted} />
                    <StatCard title="Certificates Ready" value={ordersCompleted} />
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-xl font-semibold mb-4">Recent Purchases</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50 border-b">
                                    <th className="p-3">Project</th>
                                    <th className="p-3">Date</th>
                                    <th className="p-3">Credits Bought</th>
                                    <th className="p-3">Total Cost</th>
                                    <th className="p-3">Status</th>
                                    <th className="p-3">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.length > 0 ? (
                                    orders.map(order => (
                                        <tr key={order._id} className="border-b hover:bg-gray-50">
                                            <td className="p-3">{order.project ? order.project.title : 'Project not found'}</td>
                                            <td className="p-3">{new Date(order.createdAt).toLocaleDateString()}</td>
                                            <td className="p-3">{order.creditsBought} tCO₂</td>
                                            <td className="p-3">${order.totalPrice}</td>
                                            <td className="p-3"><span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">Completed</span></td>
                                            <td className="p-3 flex space-x-2">
                                                <button onClick={() => handleDownload(order._id, 'receipt')} className="text-green-600 hover:underline text-sm">Receipt</button>
                                                <button onClick={() => handleDownload(order._id, 'certificate')} className="text-green-600 hover:underline text-sm">Certificate</button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr><td colSpan="6" className="text-center p-6">No purchases yet.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BuyerDashboard;