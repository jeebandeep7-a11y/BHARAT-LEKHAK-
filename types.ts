
export enum Category {
  ROMANCE = "Romance",
  MOTIVATION = "Motivation",
  HORROR = "Horror",
  POETRY = "Poetry",
  LIFE = "Life",
  SPIRITUAL = "Spiritual",
  SHORT_STORIES = "Short Stories"
}

export type IndianLanguage = 
  | "Hindi" | "Bengali" | "Marathi" | "Telugu" | "Tamil" 
  | "Gujarati" | "Urdu" | "Kannada" | "Odia" | "Malayalam" 
  | "Punjabi" | "Assamese" | "Maithili";

export interface User {
  uid: string;
  name: string;
  penName: string;
  email: string;
  bio: string;
  profilePic?: string;
  referralCode: string;
  referredBy?: string;
  followers: number;
  following: number;
  totalReads: number;
  totalLikes: number;
  role: 'reader' | 'writer' | 'admin';
}

export interface Story {
  id: string;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  coverImage: string;
  category: Category;
  language: IndianLanguage;
  tags: string[];
  likes: number;
  reads: number;
  createdAt: number;
  isDraft: boolean;
  wordCount: number;
  readTime: number; // in minutes
}

export interface Comment {
  id: string;
  storyId: string;
  userId: string;
  userName: string;
  text: string;
  createdAt: number;
}
