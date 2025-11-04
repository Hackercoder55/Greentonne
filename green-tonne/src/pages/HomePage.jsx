import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// --- Reusable Component Imports ---
import ProjectCard from '../components/ProjectCard';
import StatsBar from '../components/StatsBar';
import HowItWorksStep from '../components/HowItWorksStep';

const HomePage = () => {
  // State for featured projects fetched from the API
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // This hook will run once when the component loads to fetch projects
  useEffect(() => {
    const fetchFeaturedProjects = async () => {
      try {
        // We fetch all live projects and just take the first 3 for the homepage
        const res = await fetch('http://localhost:5000/api/projects');
        if (!res.ok) {
          throw new Error('Failed to fetch projects');
        }
        const data = await res.json();
        setFeaturedProjects(data.slice(0, 3)); // Get the first 3 projects as "featured"
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchFeaturedProjects();
  }, []);


  // --- Sub-components for structuring the page ---

  const HeroSection = () => (
    <section className="bg-white">
      <div className="container mx-auto flex flex-col md:flex-row items-center px-6 py-12 md:py-24">
        <div className="md:w-1/2 lg:w-2/5 flex flex-col justify-center items-start text-center md:text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
            Reduce Your <br /> Carbon Footprint.
          </h1>
          <p className="mt-6 text-lg text-gray-600">
            GreenTonne provides a transparent and secure marketplace for individuals and organizations to drive real environmental change by trading verified carbon credits.
          </p>
          <div className="mt-8 flex justify-center md:justify-start space-x-4">
            <Link to="/marketplace" className="bg-green-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-700 transition duration-300">
              Explore Marketplace
            </Link>
            <Link to="/register" className="border-2 border-gray-400 text-gray-700 font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition duration-300">
              List Your Project
            </Link>
          </div>
        </div>
        <div className="md:w-1/2 lg:w-3/5 mt-12 md:mt-0 flex justify-center md:justify-end">
          <img 
            src="https://images.unsplash.com/photo-1568220867657-f3d9e7573898?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8c3VubGlnaHQlMjB0aHJvdWdoJTIwdHJlZXN8ZW58MHx8MHx8fDA%3D?auto=format&fit=crop&w=1200&q=80" 
            alt="Sunlight filtering through a lush green forest" 
            className="rounded-lg shadow-2xl w-full max-w-lg"
          />
        </div>
      </div>
    </section>
  );

  const HowItWorksSection = () => (
    <section className="bg-gray-50 py-20">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-12">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <HowItWorksStep title="Register" description="Create your account to begin your sustainable journey." />
            <HowItWorksStep title="Verify Project" description="Ensure legitimacy through our rigorous verification process." />
            <HowItWorksStep title="Buy/Sell Credits" description="Engage in transparent carbon credit trading." />
            <HowItWorksStep title="Offset Impact" description="Track your positive environmental contribution in real-time." />
        </div>
      </div>
    </section>
  );

  const FeaturedProjectsSection = () => (
    <section className="py-20">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-12">Featured Projects</h2>
        {loading && <p>Loading projects...</p>}
        {error && <p className="text-red-500">Error: {error}</p>}
        {!loading && !error && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.length > 0 ? (
                featuredProjects.map((project) => (
                <ProjectCard key={project._id} project={project} type="homepage" />
                ))
            ) : (
                <p>No featured projects available at the moment.</p>
            )}
            </div>
        )}
      </div>
    </section>
  );

  const WhyGreenTonneSection = () => (
     <section className="bg-gray-50 py-20">
       <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-12">Why GreenTonne?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="bg-white p-8 rounded-lg shadow-md border-2 border-transparent hover:border-green-400 transition">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Security</h3>
                <p className="text-gray-600">Robust technology secures every transaction.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md border-2 border-transparent hover:border-green-400 transition">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Transparency</h3>
                <p className="text-gray-600">Full visibility into project details and credit impact.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md border-2 border-transparent hover:border-green-400 transition">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Easy Reports</h3>
                <p className="text-gray-600">Access comprehensive impact reports effortlessly.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md border-2 border-transparent hover:border-green-400 transition">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Real Impact</h3>
                <p className="text-gray-600">Contribute directly to measurable environmental change.</p>
            </div>
        </div>
      </div>
    </section>
  );

  return (
    <div>
      <HeroSection />
      <HowItWorksSection />
      <FeaturedProjectsSection />
      <StatsBar />
      <WhyGreenTonneSection />
    </div>
  );
};

export default HomePage;

