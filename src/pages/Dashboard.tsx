import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Book } from '../types/Book';
import { mockBooks } from '../utils/bookUtils';

const COLORS = ['#3b82f6', '#f59e42', '#10b981', '#f43f5e', '#6366f1', '#fbbf24', '#8b5cf6', '#06b6d4'];

function getBooksPerCategory(books: Book[]) {
  const map: Record<string, number> = {};
  books.forEach(book => {
    book.tags.forEach(tag => {
      map[tag] = (map[tag] || 0) + 1;
    });
  });
  return Object.entries(map).map(([name, value]) => ({ name, value }));
}

function getReadingProgressData(books: Book[]) {
  let completed = 0, inProgress = 0, notStarted = 0;
  books.forEach(book => {
    if (book.readingProgress >= 100) completed++;
    else if (book.readingProgress > 0) inProgress++;
    else notStarted++;
  });
  return [
    { name: 'Completed', value: completed },
    { name: 'In Progress', value: inProgress },
    { name: 'Not Started', value: notStarted },
  ];
}

function getTopRatedBooks(books: Book[], count = 5) {
  return [...books]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, count)
    .map(book => ({ name: book.title, rating: book.rating }));
}

import { useAuth } from '../contexts/AuthContext';

interface DashboardProps {
  books: Book[];
  onDelete: (bookId: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ books, onDelete }) => {
  const { user } = useAuth();
  const userBooks = user ? books.filter(book => book.uploadedBy === user.email) : [];

  const booksPerCategory = useMemo(() => getBooksPerCategory(books), [books]);
  const readingProgressData = useMemo(() => getReadingProgressData(books), [books]);
  const topRatedBooks = useMemo(() => getTopRatedBooks(books), [books]);

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Books per Category Bar Chart */}
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Books per Category</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={booksPerCategory}>
              <XAxis dataKey="name" stroke="#888" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value">
                {booksPerCategory.map((entry, idx) => (
                  <Cell key={entry.name} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        {/* Reading Progress Pie Chart */}
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Reading Progress</h2>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={readingProgressData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                {readingProgressData.map((entry, idx) => (
                  <Cell key={entry.name} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* User's Uploaded Books List */}
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 mt-8">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Your Uploaded Books</h2>
        {userBooks.length === 0 ? (
          <div className="text-gray-500 dark:text-gray-400">You haven't uploaded any books yet.</div>
        ) : (
          <ul className="divide-y divide-gray-200 dark:divide-gray-700">
            {userBooks.map((book, idx) => (
              <li key={book.id} className="py-3 flex items-center justify-between">
                <div>
                  <span className="font-medium text-gray-900 dark:text-white">{book.title}</span>
                  <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">by {book.author}</span>
                </div>
                <button
                  className="ml-4 px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-semibold"
                  onClick={() => onDelete(book.id)}
                  aria-label={`Delete ${book.title}`}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
