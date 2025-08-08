import React from 'react';
import { Book } from '../types/Book';
import { Download, Share2, BookOpen, Clock, Star } from 'lucide-react';
import { formatFileSize, formatDate, calculateReadingTime } from '../utils/bookUtils';

interface BookCardProps {
  book: Book;
  onRead: (book: Book) => void;
  onDownload: (book: Book) => void;
  onShare: (book: Book) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onRead, onDownload, onShare }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md dark:hover:shadow-lg transition-all duration-200 group" role="listitem" aria-label={`Book: ${book.title}`}>
      <div className="relative">
        <img
          src={book.coverUrl}
          alt={`Cover of ${book.title}`}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-200"
        />
        <div className="absolute top-3 right-3">
          <div className="bg-black bg-opacity-60 backdrop-blur-sm text-white px-2 py-1 rounded-lg text-xs font-medium">
            {formatFileSize(book.fileSize)}
          </div>
        </div>
        {book.readingProgress > 0 && (
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
            <div className="w-full bg-white/30 rounded-full h-1.5" aria-label="Reading progress bar">
              <div 
                className="bg-green-500 h-1.5 rounded-full transition-all duration-300"
                style={{ width: `${book.readingProgress}%` }}
                aria-valuenow={book.readingProgress}
                aria-valuemin={0}
                aria-valuemax={100}
                role="progressbar"
              />
            </div>
            <p className="text-white text-xs mt-1">{book.readingProgress}% complete</p>
          </div>
        )}
      </div>
      
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1 line-clamp-2">{book.title}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">by {book.author}</p>
            <div className="flex items-center space-x-3 text-xs text-gray-500 dark:text-gray-400">
              <div className="flex items-center space-x-1">
                <Star className="w-3 h-3 text-yellow-400 fill-current" />
                <span>{book.rating}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-3 h-3" />
                <span>{calculateReadingTime(book.totalPages, book.currentPage)}</span>
              </div>
            </div>
          </div>
        </div>
        
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">{book.description}</p>
        
        <div className="flex flex-wrap gap-1 mb-4">
          {book.tags.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500 dark:text-gray-400">
            Added {formatDate(book.uploadDate)}
          </span>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onShare(book)}
              className="p-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
              title="Share book"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDownload(book)}
              className="p-2 text-gray-600 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/30 rounded-lg transition-colors"
              title="Download book"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              onClick={() => onRead(book)}
              className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 dark:from-blue-600 dark:to-indigo-700 text-white text-sm font-medium rounded-lg hover:from-blue-600 hover:to-indigo-700 dark:hover:from-blue-700 dark:hover:to-indigo-800 transition-all duration-200 flex items-center space-x-2"
            >
              <BookOpen className="w-4 h-4" />
              <span>{book.readingProgress > 0 ? 'Continue' : 'Read'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookCard;