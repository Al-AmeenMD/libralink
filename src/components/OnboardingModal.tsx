import React from 'react';

interface OnboardingModalProps {
  open: boolean;
  onClose: () => void;
}

const steps = [
  {
    title: 'Welcome to LibraryHub!',
    description: 'Your digital library for managing, uploading, and exploring books. Let’s take a quick tour!'
  },
  {
    title: 'Browse Your Library',
    description: 'See all your books, filter by tags, and search instantly.'
  },
  {
    title: 'Upload Books',
    description: 'Add new books in PDF format to your library for easy access.'
  },
  {
    title: 'Track Progress & Dashboard',
    description: 'Monitor your reading, ratings, and view insights on the dashboard.'
  },
  {
    title: 'Edit Profile',
    description: 'Manage your account details and preferences from your profile.'
  }
];

const OnboardingModal: React.FC<OnboardingModalProps> = ({ open, onClose }) => {
  const [step, setStep] = React.useState(0);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg max-w-md w-full p-8 relative animate-fade-in">
        <button
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-900 dark:hover:text-white"
          aria-label="Close onboarding"
          onClick={onClose}
        >
          &times;
        </button>
        <h2 className="text-xl font-bold mb-2 text-blue-700 dark:text-blue-300">{steps[step].title}</h2>
        <p className="mb-6 text-gray-700 dark:text-gray-200">{steps[step].description}</p>
        <div className="flex justify-between items-center">
          <button
            className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-medium disabled:opacity-50"
            onClick={() => setStep(s => Math.max(0, s - 1))}
            disabled={step === 0}
          >
            Back
          </button>
          <div className="flex space-x-1">
            {steps.map((_, i) => (
              <span key={i} className={`w-2 h-2 rounded-full ${i === step ? 'bg-blue-600 dark:bg-blue-400' : 'bg-gray-300 dark:bg-gray-700'}`}></span>
            ))}
          </div>
          {step < steps.length - 1 ? (
            <button
              className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
              onClick={() => setStep(s => Math.min(steps.length - 1, s + 1))}
            >
              Next
            </button>
          ) : (
            <button
              className="px-4 py-2 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600"
              onClick={onClose}
            >
              Finish
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OnboardingModal;
