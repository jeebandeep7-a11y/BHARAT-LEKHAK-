
import { Category, Story, User } from '../types';

export const MOCK_USER: User = {
  uid: "user_001",
  name: "Arjun Sharma",
  penName: "The Desert Poet",
  email: "arjun@example.com",
  bio: "Capturing the essence of Rajasthan in every verse.",
  referralCode: "ARJUN99",
  followers: 1240,
  following: 85,
  totalReads: 45200,
  totalLikes: 8900,
  role: 'writer'
};

export const MOCK_STORIES: Story[] = [
  {
    id: "story_1",
    title: "The Midnight Echo",
    content: "Deep in the heart of Varanasi, where the Ganges whispers secrets to the ghats, lived an old man who spoke only in riddles...",
    authorId: "user_001",
    authorName: "The Desert Poet",
    coverImage: "https://picsum.photos/seed/varanasi/800/600",
    category: Category.HORROR,
    language: "Hindi",
    tags: ["mystery", "tradition", "india"],
    likes: 342,
    reads: 2100,
    createdAt: Date.now() - 86400000,
    isDraft: false,
    wordCount: 1200,
    readTime: 6
  },
  {
    id: "story_2",
    title: "Chai and Raindrops",
    content: "There is a specific kind of magic in the first monsoon shower in Mumbai. The smell of petrichor mixing with the aroma of ginger tea...",
    authorId: "user_002",
    authorName: "Rainy_Day_Writer",
    coverImage: "https://picsum.photos/seed/mumbai/800/600",
    category: Category.ROMANCE,
    language: "Marathi",
    tags: ["mumbai", "monsoon", "tea"],
    likes: 890,
    reads: 5600,
    createdAt: Date.now() - 172800000,
    isDraft: false,
    wordCount: 850,
    readTime: 4
  }
];
