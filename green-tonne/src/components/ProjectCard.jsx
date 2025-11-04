import React from 'react';
import { Link } from 'react-router-dom';

const ProjectCard = ({ project }) => {
  // --- DIAGNOSTIC LOGGING ---
  // This will show us exactly what data this specific card component is receiving.
  console.log('ProjectCard received project prop:', project);
  // --- END DIAGNOSTIC LOGGING ---

  // --- THE FIX ---
  // This is a "guard clause". It ensures that if a project is missing or doesn't
  // have an _id, the component will not try to render, preventing a broken link.
  if (!project || !project._id) {
    console.error("ProjectCard received invalid project data and will not render.");
    return null; // Return nothing, so no broken card appears on the screen.
  }

  // If the guard clause is passed, it means we have a valid project._id.
  const linkTo = `/project/${project._id}`;

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 transition-all duration-300">
      <Link to={linkTo}>
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-48 object-cover"
        />
      </Link>
      <div className="p-6">
        <p className="text-sm text-gray-500 uppercase font-semibold">{project.category}</p>
        <h3 className="text-xl font-bold text-gray-800 mt-2 truncate">{project.title}</h3>
        <div className="mt-4 flex justify-between items-center">
          <div>
            <p className="text-green-600 font-bold">{project.creditsAvailable.toLocaleString()} Credits</p>
            <p className="text-sm text-gray-500">Available</p>
          </div>
          <Link to={linkTo} className="text-green-600 font-semibold hover:text-green-700 transition-colors">
            View Details &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

