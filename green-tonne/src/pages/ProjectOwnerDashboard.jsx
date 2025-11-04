import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

// --- Reusable Components ---
const StatCard = ({ title, value }) => (
    <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>
        <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
    </div>
);

// --- MODAL COMPONENT (WITH MULTI-UPLOAD LOGIC) ---
const AddProjectModal = ({ show, onClose, onProjectAdded, token }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('Forestry');
    const [creditsAvailable, setCreditsAvailable] = useState('');
    const [pricePerCredit, setPricePerCredit] = useState('');
    const [image, setImage] = useState('');
    const [documents, setDocuments] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [uploadingDocs, setUploadingDocs] = useState(false);

    const uploadFileHandler = async (e) => {
        const file = e.target.files[0];
        const formData = new FormData();
        formData.append('file', file);
        setUploading(true);
        setError(null);
        try {
            const res = await fetch('http://localhost:5000/api/upload', {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` },
                body: formData,
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || 'File upload failed');
            setImage(data.url);
        } catch (err) {
            setError(err.message);
        } finally {
            setUploading(false);
        }
    };

    const handleDocumentsUpload = async (e) => {
        const files = e.target.files;
        const formData = new FormData();
        for (let i = 0; i < files.length; i++) {
            formData.append('files', files[i]);
        }
        setUploadingDocs(true);
        setError(null);
        try {
            const res = await fetch('http://localhost:5000/api/upload/documents', {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` },
                body: formData,
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || 'Documents upload failed');
            setDocuments(prevDocs => [...prevDocs, ...data.documents]);
        } catch (err) {
            setError(err.message);
        } finally {
            setUploadingDocs(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!image) {
            setError('Please upload a cover image.');
            return;
        }
        setError(null);
        setLoading(true);
        try {
            const res = await fetch('http://localhost:5000/api/projects', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ title, description, category, image, creditsAvailable, pricePerCredit, documents }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || 'Could not create project.');
            onProjectAdded(data);
            onClose();
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (!show) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4 overflow-y-auto">
            <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-lg mt-40 mb-20">
                <h2 className="text-2xl font-bold mb-6">List a New Project</h2>
                <form onSubmit={handleSubmit}>
                    {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
                    <div className="mb-4">
                        <label htmlFor="title">Project Title</label>
                        <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 w-full border rounded-md px-3 py-2" required />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="imageFile">Cover Image</label>
                        <input type="file" id="imageFile" onChange={uploadFileHandler} className="mt-1 w-full border rounded-md px-3 py-2" />
                        {uploading && <p className="text-sm text-gray-500 mt-1">Uploading Image...</p>}
                    </div>
                    <div className="mb-4">
                        <label htmlFor="image">Image URL</label>
                        <input type="text" id="image" value={image} onChange={(e) => setImage(e.target.value)} className="mt-1 w-full border rounded-md px-3 py-2 bg-gray-100" readOnly placeholder="URL will appear here after upload" />
                    </div>
                    <div className="mb-4 border-t pt-4">
                        <label htmlFor="docsFile" className="block text-sm font-medium text-gray-700">Verification Documents</label>
                        <input type="file" id="docsFile" multiple onChange={handleDocumentsUpload} className="mt-1 w-full border rounded-md px-3 py-2" />
                        {uploadingDocs && <p className="text-sm text-gray-500 mt-1">Uploading Documents...</p>}
                        {documents.length > 0 && (
                            <div className="mt-2">
                                <p className="text-sm font-medium">Uploaded Documents:</p>
                                <ul className="list-disc list-inside text-sm text-gray-600">
                                    {documents.map((doc, index) => <li key={index}>{doc.name}</li>)}
                                </ul>
                            </div>
                        )}
                    </div>
                    <div className="mb-4">
                        <label htmlFor="description">Description</label>
                        <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} className="mt-1 w-full border rounded-md px-3 py-2" required />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="category">Category</label>
                        <select id="category" value={category} onChange={(e) => setCategory(e.target.value)} className="mt-1 w-full border rounded-md px-3 py-2 bg-white">
                            <option>Forestry</option>
                            <option>Renewable Energy</option>
                        </select>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                        <div>
                            <label htmlFor="creditsAvailable">Credits to Issue</label>
                            <input type="number" id="creditsAvailable" value={creditsAvailable} onChange={(e) => setCreditsAvailable(e.target.value)} className="mt-1 w-full border rounded-md px-3 py-2" required />
                        </div>
                        <div>
                            <label htmlFor="pricePerCredit">Price per Credit ($)</label>
                            <input type="number" id="pricePerCredit" value={pricePerCredit} onChange={(e) => setPricePerCredit(e.target.value)} className="mt-1 w-full border rounded-md px-3 py-2" required />
                        </div>
                    </div>
                    <div className="flex justify-end space-x-4">
                        <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md">Cancel</button>
                        <button type="submit" disabled={loading || uploading || uploadingDocs} className="bg-green-600 text-white px-4 py-2 rounded-md disabled:bg-gray-400">
                            {loading ? 'Creating...' : 'Create Project'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// --- Main Dashboard Component ---
const ProjectOwnerDashboard = () => {
    const [showModal, setShowModal] = useState(false);
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchOwnerProjects = async () => {
            setLoading(true);
            setError(null);
            try {
                const res = await fetch('http://localhost:5000/api/projects/myprojects', {
                    headers: { 'Authorization': `Bearer ${user.token}` }
                });
                if (!res.ok) {
                    throw new Error('Could not fetch your projects. Please log in again.');
                }
                const data = await res.json();
                setProjects(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        if (user && user.role === 'owner' && user.token) {
            fetchOwnerProjects();
        } else if (!user) {
            setLoading(false);
            setError('You must be logged in to view this page.');
        }
    }, [user]);

    const handleProjectAdded = (newProject) => {
        setProjects(prevProjects => [...prevProjects, newProject]);
    };
    
    const totalCreditsIssued = projects.reduce((acc, p) => acc + (p.creditsAvailable + (p.creditsSold || 0)), 0);
    const totalCreditsSold = projects.reduce((acc, p) => acc + (p.creditsSold || 0), 0);
    const totalEarnings = projects.reduce((acc, p) => acc + (p.creditsSold || 0) * p.pricePerCredit, 0);

    return (
        <>
            <AddProjectModal show={showModal} onClose={() => setShowModal(false)} onProjectAdded={handleProjectAdded} token={user?.token} />
            <div className="bg-gray-100 min-h-screen p-4 sm:p-6 lg:p-8">
                <div className="container mx-auto">
                    <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
                        <h1 className="text-3xl font-bold text-gray-800">Project Owner Dashboard</h1>
                        <div className="mt-4 sm:mt-0 flex space-x-2">
                            <button onClick={() => setShowModal(true)} className="bg-green-600 text-white font-semibold py-2 px-4 rounded-lg">
                                + Add New Project
                            </button>
                        </div>
                    </header>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <StatCard title="Total Projects" value={loading ? '...' : projects.length} />
                        <StatCard title="Credits Issued (All)" value={loading ? '...' : totalCreditsIssued.toLocaleString()} />
                        <StatCard title="Credits Sold (All)" value={loading ? '...' : totalCreditsSold.toLocaleString()} />
                        <StatCard title="Total Earnings" value={loading ? '...' : `$${totalEarnings.toLocaleString()}`} />
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h2 className="text-xl font-semibold text-gray-800 mb-4">My Projects</h2>
                        <div className="overflow-x-auto">
                            {loading && <p className="text-center py-4">Loading...</p>}
                            {error && <p className="text-red-500 p-3">{error}</p>}
                            {!loading && !error && (
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-gray-50 border-b">
                                            <th className="p-3">Title</th>
                                            <th className="p-3">Status</th>
                                            <th className="p-3">Available</th>
                                            <th className="p-3">Sold</th>
                                            <th className="p-3">Price</th>
                                            <th className="p-3">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {projects.map(project => (
                                            <tr key={project._id} className="border-b hover:bg-gray-50">
                                                <td className="p-3">{project.title}</td>
                                                <td className="p-3">
                                                    <span className={`px-2 py-1 text-xs rounded-full ${
                                                        project.status === 'Live' ? 'bg-green-100 text-green-800' :
                                                        project.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                                                        'bg-red-100 text-red-800'
                                                    }`}>
                                                        {project.status}
                                                    </span>
                                                </td>
                                                <td className="p-3">{project.creditsAvailable.toLocaleString()}</td>
                                                <td className="p-3">{project.creditsSold ? project.creditsSold.toLocaleString() : 0}</td>
                                                <td className="p-3">${project.pricePerCredit.toFixed(2)}</td>
                                                <td className="p-3">
                                                    <Link to={`/project/${project._id}`} className="text-green-600">View</Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                            {!loading && projects.length === 0 && <p className="text-center text-gray-500 py-8">You have not listed any projects yet.</p>}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ProjectOwnerDashboard;