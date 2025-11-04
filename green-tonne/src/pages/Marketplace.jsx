import React, { useState, useEffect } from 'react';
import ProjectCard from '../components/ProjectCard';

const Marketplace = () => {
  // State for projects, loading, and errors
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch projects from the API when the component loads
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/projects');
        if (!res.ok) {
          throw new Error('Failed to fetch projects');
        }
        let data = await res.json();

        // --- DEBUGGING STEP & FIX ---
        console.log('Data received from API:', data);
        // This is a defensive measure to prevent crashes by filtering out
        // any projects that might be missing a valid _id from the API response.
        const validProjects = data.filter(p => p && p._id);
        // --- END DEBUGGING STEP & FIX ---

        setProjects(validProjects);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []); // The empty array ensures this runs only once

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">Explore Carbon Projects</h1>
          <p className="text-lg text-gray-500 mt-2">
            Discover verified projects designed to make a real impact on our planet.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-1/4">
            <div className="bg-white p-6 rounded-lg shadow-md sticky top-24">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Filters</h3>
              <input 
                type="text" 
                placeholder="Search keywords..." 
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              {/* Future filter options can be added here */}
            </div>
          </aside>

          {/* Projects Grid */}
          <main className="lg:w-3/4">
            {loading && <div className="text-center py-20">Loading projects...</div>}
            {error && <div className="text-center py-20 text-red-500">Error: {error}</div>}
            
            {!loading && !error && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {projects.length > 0 ? (
                  projects.map((project) => (
                    // Now that we've filtered, project._id is guaranteed to exist.
                    <ProjectCard key={project._id} project={project} type="marketplace" />
                  ))
                ) : (
                  <div className="col-span-full text-center py-20">
                    <h3 className="text-2xl font-semibold text-gray-700">No Projects Found</h3>
                    <p className="text-gray-500 mt-2">There are currently no live projects in the marketplace.</p>
                  </div>
                )}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Marketplace;

