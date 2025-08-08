import React, { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header';
import BookLibrary from './components/BookLibrary';
import BookUpload from './components/BookUpload';
import BookReader from './components/BookReader';
import Dashboard from './pages/Dashboard';
import About from './pages/About';
import OnboardingModal from './components/OnboardingModal';
import ShareModal from './components/ShareModal';
import { Book } from './types/Book';
import { mockBooks } from './utils/bookUtils';
import { Routes, Route } from 'react-router-dom';

import { useToast } from './contexts/ToastContext';
import { useAuth } from './contexts/AuthContext';

function App() {
  const { user } = useAuth();
  const [currentView, setCurrentView] = useState<'library' | 'upload'>('library');
  const [books, setBooks] = useState<Book[]>(mockBooks);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [shareBook, setShareBook] = useState<Book | null>(null);

  const { showToast } = useToast();

  const handleBookUpload = (bookData: any) => {
    if (!user?.email) {
      showToast('You must be logged in to upload books.', 'error');
      return;
    }
    const newBook: Book = {
      id: Date.now().toString(),
      title: bookData.title,
      author: bookData.author,
      description: bookData.description || 'No description available.',
      coverUrl: bookData.coverUrl || 'https://images.pexels.com/photos/159751/book-reading-reading-book-open-159751.jpeg?auto=compress&cs=tinysrgb&w=300',
      fileUrl: `/uploads/${bookData.files[0]?.name || 'book.pdf'}`,
      fileSize: bookData.files[0]?.size || 1024000,
      uploadDate: new Date(),
      readingProgress: 0,
      tags: bookData.tags || [],
      rating: 0,
      totalPages: Math.floor(Math.random() * 300) + 100,
      currentPage: 0,
      uploadedBy: user.email
    };

    setBooks(prev => [newBook, ...prev]);
    setCurrentView('library');
    showToast('Book uploaded successfully!', 'success');
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);

  };

  const handleReadBook = (book: Book) => {
    setSelectedBook(book);
  };

  const handleDownloadBook = (book: Book) => {
    // In a real app, this would download the actual file
    const link = document.createElement('a');
    link.href = book.fileUrl;
    link.download = `${book.title}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    alert(`Downloading "${book.title}"`);
  };

  const handleShareBook = (book: Book) => {
    setShareBook(book);
  };

  const handleUpdateProgress = (bookId: string, progress: number, currentPage: number) => {
    setBooks(prev => prev.map(book => 
      book.id === bookId 
        ? { ...book, readingProgress: progress, currentPage }
        : book
    ));
  };

  const handleCloseReader = () => {
    setSelectedBook(null);
  };

  const handleDeleteBook = (bookId: string) => {
    setBooks(prev => prev.filter(book => book.id !== bookId));
    showToast('Book deleted.', 'success');
  };

  const handleCloseShareModal = () => {
    setShareBook(null);
  };

  // Onboarding logic
  const [showOnboarding, setShowOnboarding] = useState(() => {
    try {
      return localStorage.getItem('libraryhub_onboarded') !== 'true';
    } catch {
      return true;
    }
  });
  const handleCloseOnboarding = () => {
    setShowOnboarding(false);
    try {
      localStorage.setItem('libraryhub_onboarded', 'true');
    } catch {}
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
        {showOnboarding && (
          <OnboardingModal open={showOnboarding} onClose={handleCloseOnboarding} />
        )}
        <Header
          currentView={currentView}
          onViewChange={setCurrentView}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={
              <div>
                {currentView === 'library' ? (
                  <BookLibrary
                    books={books}
                    searchQuery={searchQuery}
                    onRead={handleReadBook}
                    onDownload={handleDownloadBook}
                    onShare={handleShareBook}
                  />
                ) : (
                  <BookUpload onUpload={handleBookUpload} />
                )}
              </div>
            } />
            <Route path="/upload" element={<BookUpload onUpload={handleBookUpload} />} />
            <Route path="/reader/:bookId" element={<BookReader book={selectedBook} onClose={handleCloseReader} onUpdateProgress={handleUpdateProgress} />} />
            <Route path="/dashboard" element={<Dashboard books={books} onDelete={handleDeleteBook} />} />
        <Route path="/about" element={<About />} />
          </Routes>
        </main>

        {selectedBook && (
          <BookReader
            book={selectedBook}
            onClose={handleCloseReader}
            onUpdateProgress={handleUpdateProgress}
          />
        )}

        {shareBook && (
          <ShareModal
            book={shareBook}
            onClose={handleCloseShareModal}
          />
        )}
      </div>
    </ThemeProvider>
  );
}

export default App;