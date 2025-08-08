import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';

interface ProfileModalProps {
  open: boolean;
  onClose: () => void;
}

const ProfileModal: React.FC<ProfileModalProps> = ({ open, onClose }) => {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const [editing, setEditing] = React.useState(false);
  const [name, setName] = React.useState(user?.name || '');
  const [email, setEmail] = React.useState(user?.email || '');
  const [saving, setSaving] = React.useState(false);

  React.useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  if (!open) return null;

  const handleLogout = () => {
    logout();
    showToast('Signed out successfully!', 'success');
    onClose();
  };

  const handleSave = () => {
    if (!name.trim() || !email.trim()) {
      showToast('Name and email cannot be empty.', 'error');
      return;
    }
    setSaving(true);
    // Save to localStorage mock user
    let users = JSON.parse(localStorage.getItem('mock_users') || '[]');
    users = users.map((u: any) => u.email === user?.email ? { ...u, name, email } : u);
    localStorage.setItem('mock_users', JSON.stringify(users));
    // Save to auth_user
    localStorage.setItem('auth_user', JSON.stringify({ name, email }));
    setSaving(false);
    showToast('Profile updated!', 'success');
    setEditing(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 w-full max-w-xs relative">
        <button
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold mb-4">
            {name?.[0] || '?'}
          </div>
          {editing ? (
            <>
              <input
                type="text"
                className="mb-2 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white w-full text-center"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Name"
                autoFocus
              />
              <input
                type="email"
                className="mb-4 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white w-full text-center"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Email"
                disabled
              />
              <div className="flex w-full gap-2">
                <button
                  className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors disabled:opacity-60"
                  onClick={handleSave}
                  disabled={saving}
                >
                  {saving ? 'Saving...' : 'Save'}
                </button>
                <button
                  className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-semibold transition-colors"
                  onClick={() => { setEditing(false); setName(user?.name || ''); setEmail(user?.email || ''); }}
                >
                  Cancel
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="text-lg font-semibold text-gray-900 dark:text-white mb-1">{name}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">{email}</div>
              <button
                className="mb-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
                onClick={() => setEditing(true)}
              >
                Edit Profile
              </button>
            </>
          )}
          <button
            className="mt-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition-colors"
            onClick={handleLogout}
          >
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
