import React, { useState } from 'react';
import { Book } from '../types/Book';
import { X, BookOpen, ChevronLeft, ChevronRight, RotateCcw, ZoomIn, ZoomOut, Bookmark, Share2 } from 'lucide-react';

interface BookReaderProps {
  book: Book;
  onClose: () => void;
  onUpdateProgress: (bookId: string, progress: number, currentPage: number) => void;
}

const BookReader: React.FC<BookReaderProps> = ({ book, onClose, onUpdateProgress }) => {
  const [currentPage, setCurrentPage] = useState(book.currentPage || 1);
  const [zoom, setZoom] = useState(100);
  const [showControls, setShowControls] = useState(true);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= book.totalPages) {
      setCurrentPage(newPage);
      const progress = Math.round((newPage / book.totalPages) * 100);
      onUpdateProgress(book.id, progress, newPage);
    }
  };

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 25, 200));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 25, 50));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowLeft':
        handlePageChange(currentPage - 1);
        break;
      case 'ArrowRight':
        handlePageChange(currentPage + 1);
        break;
      case 'Escape':
        onClose();
        break;
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-gray-900 dark:bg-black z-50 flex flex-col"
      onKeyDown={handleKeyPress}
      tabIndex={0}
    >
      {/* Header */}
      <div className={`bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 transition-all duration-300 ${
        showControls ? 'translate-y-0' : '-translate-y-full'
      }`}>
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-4">
            <button
              onClick={onClose}
              className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-lg font-semibold text-gray-900 dark:text-white">{book.title}</h1>
              <p className="text-sm text-gray-600 dark:text-gray-300">by {book.author}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
              <span>Page {currentPage} of {book.totalPages}</span>
              <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-blue-600 dark:bg-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(currentPage / book.totalPages) * 100}%` }}
                />
              </div>
              <span>{Math.round((currentPage / book.totalPages) * 100)}%</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <button className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                <Bookmark className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 relative overflow-auto bg-gray-100 dark:bg-gray-800"
        onClick={() => setShowControls(!showControls)}
      >
        <div className="flex items-center justify-center min-h-full p-8">
          <div 
            className="bg-white dark:bg-gray-900 shadow-2xl rounded-lg overflow-hidden transition-transform duration-200"
            style={{ transform: `scale(${zoom / 100})` }}
          >
            {/* Simulated PDF page */}
            <div className="w-[600px] h-[800px] bg-white dark:bg-gray-900 p-12 text-gray-800 dark:text-gray-200 leading-relaxed relative">
              <h2 className="text-2xl font-bold mb-6">Chapter {Math.ceil(currentPage / 10)}</h2>
              <div className="space-y-4 text-justify">
                <p>
                  This is a simulated PDF page for demonstration purposes. In a real implementation, 
                  you would integrate with a PDF rendering library like PDF.js or react-pdf to 
                  display actual PDF content.
                </p>
                <p>
                  The reader interface provides full navigation controls, zoom functionality, 
                  bookmarking capabilities, and reading progress tracking. Users can navigate 
                  through pages using the arrow keys or the navigation buttons.
                </p>
                <p>
                  Key features include:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Full-screen reading experience</li>
                  <li>Zoom in/out functionality (50% - 200%)</li>
                  <li>Keyboard navigation support</li>
                  <li>Reading progress tracking</li>
                  <li>Bookmark functionality</li>
                  <li>Share book feature</li>
                </ul>
                <p>
                  This creates an immersive reading experience similar to professional e-reader 
                  applications, making it easy for users to consume digital content.
                </p>
              </div>
              <div className="absolute bottom-4 right-4 text-xs text-gray-500 dark:text-gray-400">
                Page {currentPage}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className={`bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 transition-all duration-300 ${
        showControls ? 'translate-y-0' : 'translate-y-full'
      }`}>
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <button
                onClick={handleZoomOut}
                disabled={zoom <= 50}
                className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ZoomOut className="w-5 h-5" />
              </button>
              <span className="text-sm text-gray-600 dark:text-gray-300 min-w-[4rem] text-center">{zoom}%</span>
              <button
                onClick={handleZoomIn}
                disabled={zoom >= 200}
                className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ZoomIn className="w-5 h-5" />
              </button>
            </div>
            
            <button
              onClick={() => setZoom(100)}
              className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              title="Reset zoom"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage <= 1}
                className="flex items-center space-x-2 px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-5 h-5" />
                <span>Previous</span>
              </button>
              
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600 dark:text-gray-300">Go to page:</span>
                <input
                  type="number"
                  min={1}
                  max={book.totalPages}
                  value={currentPage}
                  onChange={(e) => handlePageChange(parseInt(e.target.value) || 1)}
                  className="w-16 px-2 py-1 text-center border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                />
              </div>
              
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage >= book.totalPages}
                className="flex items-center space-x-2 px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>Next</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookReader;
