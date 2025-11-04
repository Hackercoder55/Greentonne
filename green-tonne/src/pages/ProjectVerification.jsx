import React from 'react';
import { Link, useParams } from 'react-router-dom';

const ProjectVerification = () => {
  // In a real app, you'd use the id to fetch project data
  const { id } = useParams();

  // Mock data for a single project submission
  const project = {
    id: 1,
    name: 'Amazon Rainforest Reforestation Initiative',
    location: 'Manaus, Amazonas, Brazil',
    owner: 'EcoGuardians Alliance',
    submittedDate: '2024-03-20',
    description: 'This project aims to reforest 5,000 hectares of degraded land in the Brazilian Amazon, restoring biodiversity and sequestering an estimated 1.5 million tonnes of CO₂ over 20 years. The initiative involves local communities, providing sustainable livelihood opportunities and protecting critical ecosystems.',
    documents: [
      'Project Design Document (PDD).pdf',
      'Community Engagement Plan.pdf',
      'Environmental Impact Assessment.pdf',
    ]
  };

  return (
    <div className="bg-gray-100 min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto">
        <header className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Project Verification</h1>
            <p className="text-gray-600">Review and take action on the submitted project.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content: Project Details */}
          <div className="lg:col-span-2 bg-white p-8 rounded-lg shadow-md">
            <div className="border-b pb-4 mb-6">
              <h2 className="text-2xl font-semibold text-gray-800">{project.name}</h2>
              <p className="text-md text-gray-500">{project.location}</p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Description</h3>
              <p className="text-gray-600 mb-6">{project.description}</p>
            </div>

             <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-3">Submitted Documents</h3>
              <ul className="space-y-2">
                {project.documents.map((doc, index) => (
                  <li key={index} className="flex items-center">
                    <svg className="h-5 w-5 text-green-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                    <a href="#" className="text-green-700 hover:underline">{doc}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar: Admin Actions */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Admin Actions</h3>
              <div className="space-y-3">
                 <button className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 transition duration-300">
                    Approve Project
                </button>
                 <button className="w-full bg-red-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-red-700 transition duration-300">
                    Reject Project
                </button>
                 <button className="w-full bg-yellow-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-yellow-600 transition duration-300">
                    Request More Info
                </button>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Audit Trail</h3>
                <p className="text-sm text-gray-500">View the history of actions taken on this submission.</p>
                <button className="mt-4 w-full bg-gray-200 text-gray-700 font-semibold py-2 px-4 rounded-lg hover:bg-gray-300 transition duration-300">
                    Show History
                </button>
            </div>
             <Link to="/dashboard/admin" className="inline-flex items-center text-green-600 hover:underline">
                <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                Return to Pending List
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProjectVerification;
