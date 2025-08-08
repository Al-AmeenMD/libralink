import React from 'react';

const About: React.FC = () => (
  <div className="max-w-2xl mx-auto py-10 px-4">
    <h2 className="text-2xl font-bold mb-4 text-blue-700 dark:text-blue-300">About LibraLink</h2>
    <p className="mb-4 text-gray-700 dark:text-gray-200">
      <strong>LibraLink</strong> is a modern digital library system for managing, uploading, and exploring books. It is designed for students, teachers, and admins to easily access and organize educational resources.
    </p>
    <h3 className="text-xl font-semibold mt-8 mb-2 text-indigo-700 dark:text-indigo-300">How to Use</h3>
    <ul className="mb-4 list-disc pl-5 text-gray-700 dark:text-gray-200">
      <li>Browse and search your library of books.</li>
      <li>Upload new books in PDF format.</li>
      <li>Track reading progress and ratings.</li>
      <li>View analytics and charts in the Dashboard.</li>
      <li>Edit your profile and manage your account.</li>
    </ul>
    <h3 className="text-xl font-semibold mt-8 mb-2 text-indigo-700 dark:text-indigo-300">Need Help?</h3>
    <p className="mb-2 text-gray-700 dark:text-gray-200">
      If you have questions or need support, please contact the project maintainer at <a href="mailto:support@libralink.app" className="text-blue-600 dark:text-blue-400 underline">support@libralink.app</a>.
    </p>
    <p className="text-xs mt-8 text-gray-400">Version 1.0.0 &copy; {new Date().getFullYear()} LibraLink</p>
  </div>
);

export default About;
