import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('buyer');
    const [error, setError] = useState(null);

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        try {
            const res = await fetch('http://localhost:5000/api/users/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include', // This line is crucial for setting the cookie
                body: JSON.stringify({ name, email, password, role }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || 'Failed to register');
            }

            login(data);

            if (data.role === 'buyer') {
                navigate('/dashboard/buyer');
            } else {
                navigate('/dashboard/owner');
            }

        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="w-full max-w-4xl flex bg-white rounded-lg shadow-xl overflow-hidden">
                <div className="hidden md:block w-1/2 bg-cover bg-center p-12 text-white" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1476231682828-37e571bc1784?auto=format&fit=crop&w=800&q=80')" }}>
                    <div className="bg-black bg-opacity-50 rounded-lg p-8">
                        <h2 className="text-3xl font-bold mb-4">Join the Movement</h2>
                        <p>Create an account to start your journey in carbon trading.</p>
                    </div>
                </div>
                <div className="w-full md:w-1/2 p-8 md:p-12">
                    <h1 className="text-2xl font-bold text-gray-800 mb-2">Create Your Account</h1>
                    <p className="text-gray-600 mb-6">Begin your journey in sustainability today.</p>
                    <form onSubmit={handleSubmit}>
                        {error && <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">{error}</p>}
                        <div className="mb-4">
                            <label htmlFor="fullName" className="block text-gray-700 text-sm font-bold mb-2">Full Name</label>
                            <input type="text" id="fullName" value={name} onChange={(e) => setName(e.target.value)} required className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">Email</label>
                            <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="password" className="block text-gray-700 text-sm font-bold mb-2">Password</label>
                            <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                        </div>
                        <div className="mb-6">
                             <label htmlFor="role" className="block text-gray-700 text-sm font-bold mb-2">I am a...</label>
                             <select id="role" value={role} onChange={(e) => setRole(e.target.value)} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white">
                                <option value="buyer">Buyer</option>
                                <option value="owner">Project Owner</option>
                             </select>
                        </div>
                        <button type="submit" className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 transition duration-300">
                            Create Account
                        </button>
                        <p className="text-center text-sm text-gray-600 mt-6">
                            Already have an account? <Link to="/login" className="text-green-600 font-bold hover:underline">Log in here.</Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;

