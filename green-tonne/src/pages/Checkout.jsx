import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Checkout = () => {
    const [paymentSuccess, setPaymentSuccess] = useState(false);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    // For now, we'll use mock data for the cart items.
    // In a real app, this would come from a state management solution (like Context or Redux).
    const cartItems = [
        { _id: '63f8b9b9c1b9f0b3e8b3b3b3', name: 'Amazon Reforestation Initiative', qty: 50, price: 12.50 },
        { _id: '63f8b9b9c1b9f0b3e8b3b3b4', name: 'Saharan Solar Farm Project', qty: 25, price: 10.00 },
    ];

    const totalPrice = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);

    const handlePayment = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const res = await fetch('http://localhost:5000/api/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include', // Send the login cookie
                body: JSON.stringify({
                    orderItems: cartItems,
                    totalPrice: totalPrice,
                }),
            });

            const data = await res.json();
            if (!res.ok) {
                throw new Error(data.message || 'Could not place order.');
            }

            setPaymentSuccess(true); // Show success screen
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (paymentSuccess) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center text-center p-6">
                <div className="bg-white p-12 rounded-lg shadow-xl">
                    <svg className="h-16 w-16 text-green-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h1 className="text-3xl font-bold text-gray-800">Payment Successful!</h1>
                    <p className="text-gray-600 mt-2">Your order has been placed and credits will be added to your account.</p>
                    <div className="mt-8">
                        <Link to="/dashboard/buyer" className="bg-green-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-green-700">
                            Go to My Dashboard
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
            <div className="container mx-auto max-w-6xl">
                <h1 className="text-3xl font-bold text-gray-800 mb-8">Checkout</h1>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="bg-white p-8 rounded-lg shadow-lg">
                        <h2 className="text-2xl font-semibold text-gray-800 border-b pb-4 mb-6">Order Summary</h2>
                        <div className="space-y-4">
                            {cartItems.map(item => (
                                <div key={item._id} className="flex justify-between items-start">
                                    <div>
                                        <p className="font-semibold text-gray-800">{item.name}</p>
                                        <p className="text-sm text-gray-500">{item.qty} credits @ ${item.price.toFixed(2)}</p>
                                    </div>
                                    <p className="font-semibold text-gray-800">${(item.qty * item.price).toFixed(2)}</p>
                                </div>
                            ))}
                        </div>
                        <div className="border-t mt-6 pt-4 space-y-2">
                            <div className="flex justify-between text-xl font-bold text-gray-900 mt-2">
                                <p>Total</p>
                                <p>${totalPrice.toFixed(2)}</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white p-8 rounded-lg shadow-lg">
                        <h2 className="text-2xl font-semibold text-gray-800 border-b pb-4 mb-6">Payment Information</h2>
                        <form onSubmit={handlePayment}>
                            {error && <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm">{error}</p>}
                            <button type="submit" disabled={loading} className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 transition duration-300 disabled:bg-gray-400">
                                {loading ? 'Processing...' : 'Pay & Complete Purchase'}
                            </button>
                            <p className="text-xs text-gray-500 text-center mt-4">🔒 Secure payment processing simulation</p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;

