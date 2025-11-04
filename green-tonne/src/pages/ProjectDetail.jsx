import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';

const ProjectDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [isBuying, setIsBuying] = useState(false);

    useEffect(() => {
        const fetchProjectDetails = async () => {
            if (!id || id === 'undefined') {
                setLoading(false);
                setError("Project ID is missing or invalid.");
                return; 
            }

            try {
                setLoading(true);
                setError(null);
                const res = await fetch(`http://localhost:5000/api/projects/${id}`);

                if (!res.ok) {
                    throw new Error('Failed to fetch project details. The project may not exist or the server is down.');
                }
                const data = await res.json();
                setProject(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProjectDetails();
    }, [id]);

    const handleQuantityChange = (e) => {
        if (project) {
            const value = Math.max(1, Math.min(project.creditsAvailable, Number(e.target.value)));
            setQuantity(value);
        }
    };

    const handleBuyNow = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        setIsBuying(true);
        try {
            const res = await fetch(`http://localhost:5000/api/orders`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${user.token}`,
                },
                body: JSON.stringify({
                    project: project._id,
                    creditsBought: quantity,
                    pricePerCredit: project.pricePerCredit,
                    totalPrice: (quantity * project.pricePerCredit),
                }),
            });

            if (!res.ok) {
                const errorText = await res.text();
                throw new Error(errorText || 'Purchase failed');
            }

            const data = await res.json();
            
            // FINAL CHANGE: Navigate to success page instead of showing alert
            navigate('/order-success', { state: { order: data } });

        } catch (err) {
            alert(`Error: ${err.message}`);
        } finally {
            setIsBuying(false);
        }
    };
    
    if (loading) {
        return <div className="text-center py-20 text-lg font-semibold">Loading Project Details...</div>;
    }

    if (error) {
        return <div className="text-center py-20 text-red-600 bg-red-100 p-8 rounded-lg">Error: {error}</div>;
    }

    if (!project) {
        return <div className="text-center py-20 text-lg text-gray-600">Project could not be loaded. It may not exist.</div>;
    }

    const totalPrice = (quantity * project.pricePerCredit).toFixed(2);

    return (
        <div className="bg-white min-h-screen">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Project Image */}
                    <div>
                        <img 
                            src={project.image} 
                            alt={project.title}
                            className="w-full h-auto object-cover rounded-lg shadow-lg"
                        />
                    </div>

                    {/* Project Info & Purchase */}
                    <div className="flex flex-col">
                        <h1 className="text-3xl lg:text-4xl font-bold text-gray-800">{project.title}</h1>
                        <p className="text-gray-500 mt-2 text-lg">{project.category}</p>
                        
                        <p className="text-gray-700 mt-6 text-base leading-relaxed">{project.description}</p>

                        <div className="mt-8 pt-6 border-t">
                            <div className="flex items-center justify-between">
                                <p className="text-2xl font-bold text-green-600">${project.pricePerCredit.toFixed(2)}</p>
                                <p className="text-md text-gray-600">{project.creditsAvailable.toLocaleString()} Credits Available</p>
                            </div>
                        </div>

                        {/* Buy Section */}
                        <div className="mt-8 bg-gray-50 p-6 rounded-lg shadow-inner">
                            <h3 className="font-semibold text-lg text-gray-800">Purchase Credits</h3>
                            <div className="flex items-center mt-4 gap-4">
                                <label htmlFor="quantity" className="text-sm font-medium text-gray-700">Quantity:</label>
                                <input
                                    id="quantity"
                                    type="number"
                                    min="1"
                                    max={project.creditsAvailable}
                                    value={quantity}
                                    onChange={handleQuantityChange}
                                    className="w-24 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                                />
                            </div>
                            <div className="mt-6 flex items-center justify-between">
                                <p className="text-lg font-semibold text-gray-800">Total:</p>
                                <p className="text-2xl font-bold text-gray-900">${totalPrice}</p>
                            </div>
                            <button 
                                onClick={handleBuyNow}
                                disabled={isBuying || project.creditsAvailable === 0}
                                className="w-full mt-6 bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 transition duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
                            >
                                {isBuying ? 'Processing...' : (user ? 'Login to Purchase' : 'Buy Now')}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectDetail;