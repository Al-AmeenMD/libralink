import { Book } from '../types/Book';

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

export const calculateReadingTime = (totalPages: number, currentPage: number): string => {
  const avgReadingTimePerPage = 2; // minutes
  const remainingPages = totalPages - currentPage;
  const remainingTime = remainingPages * avgReadingTimePerPage;
  
  if (remainingTime < 60) {
    return `${remainingTime} min left`;
  } else {
    const hours = Math.floor(remainingTime / 60);
    const minutes = remainingTime % 60;
    return `${hours}h ${minutes}m left`;
  }
};

export const generateShareLink = (book: Book): string => {
  return `${window.location.origin}/book/${book.id}`;
};

export const mockBooks: Book[] = [
  {
    id: '1',
    title: 'Digital Design Principles',
    author: 'Sarah Johnson',
    description: 'A comprehensive guide to modern digital design principles and best practices for creating user-centered interfaces.',
    coverUrl: 'https://images.pexels.com/photos/159751/book-reading-reading-book-open-159751.jpeg?auto=compress&cs=tinysrgb&w=300',
    fileUrl: '/sample-books/digital-design.pdf',
    fileSize: 5242880,
    uploadDate: new Date('2024-01-15'),
    readingProgress: 45,
    tags: ['Design', 'UI/UX', 'Technology'],
    rating: 4.8,
    totalPages: 256,
    currentPage: 115
  },
  {
    id: '2',
    title: 'The Art of Programming',
    author: 'Michael Chen',
    description: 'Master the fundamentals of programming with practical examples and real-world applications.',
    coverUrl: 'https://images.pexels.com/photos/1181373/pexels-photo-1181373.jpeg?auto=compress&cs=tinysrgb&w=300',
    fileUrl: '/sample-books/programming-art.pdf',
    fileSize: 8388608,
    uploadDate: new Date('2024-01-20'),
    readingProgress: 20,
    tags: ['Programming', 'Technology', 'Education'],
    rating: 4.6,
    totalPages: 384,
    currentPage: 77
  },
  {
    id: '3',
    title: 'Sustainable Innovation',
    author: 'Dr. Emma Rodriguez',
    description: 'Exploring sustainable business practices and innovative solutions for environmental challenges.',
    coverUrl: 'https://images.pexels.com/photos/1181345/pexels-photo-1181345.jpeg?auto=compress&cs=tinysrgb&w=300',
    fileUrl: '/sample-books/sustainable-innovation.pdf',
    fileSize: 3145728,
    uploadDate: new Date('2024-02-01'),
    readingProgress: 0,
    tags: ['Business', 'Environment', 'Innovation'],
    rating: 4.9,
    totalPages: 192,
    currentPage: 0
  }
];