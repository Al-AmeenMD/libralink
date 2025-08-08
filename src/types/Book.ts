export interface Book {
  uploadedBy: string;
  id: string;
  title: string;
  author: string;
  description: string;
  coverUrl: string;
  fileUrl: string;
  fileSize: number;
  uploadDate: Date;
  readingProgress: number;
  tags: string[];
  rating: number;
  totalPages: number;
  currentPage: number;
}

export interface ReadingSession {
  bookId: string;
  currentPage: number;
  totalPages: number;
  lastRead: Date;
  readingTime: number;
}