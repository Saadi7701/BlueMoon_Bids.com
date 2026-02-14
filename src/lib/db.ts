import fs from 'fs/promises';
import path from 'path';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  isAdmin?: boolean;
}

export interface Article {
  id: string;
  title: string;
  description: string;
  basePrice: number;
  image: string;
  currentBid?: number;
}

export interface Bid {
  id: string;
  userId: string;
  articleId: string;
  amount: number;
  timestamp: string;
}

export interface Database {
  users: User[];
  articles: Article[];
  bids: Bid[];
}

const DB_FILE = path.join(process.cwd(), 'db.json');

const INITIAL_DB: Database = {
  users: [
    { id: '1', name: 'Admin', email: 'admin@biding.com', password: 'admin', isAdmin: true },
    { id: '2', name: 'User1', email: 'user@biding.com', password: 'user' }
  ],
  articles: [
    {
      id: '1',
      title: 'Neon Cyber Jacket',
      description: 'Futuristic glowing jacket with LED strips.',
      basePrice: 150,
      image: '/images/jacket.jpg'
    },
    {
      id: '2',
      title: 'Holographic High-Tops',
      description: 'Limited edition sneakers with holographic finish.',
      basePrice: 200,
      image: '/images/sneakers.jpg'
    }
  ],
  bids: []
};

async function ensureDb() {
  try {
    await fs.access(DB_FILE);
  } catch {
    await fs.writeFile(DB_FILE, JSON.stringify(INITIAL_DB, null, 2));
  }
}

export async function readDb(): Promise<Database> {
  await ensureDb();
  const data = await fs.readFile(DB_FILE, 'utf-8');
  return JSON.parse(data) as Database;
}

export async function writeDb(data: Database): Promise<void> {
  await fs.writeFile(DB_FILE, JSON.stringify(data, null, 2));
}

export async function generateId(): Promise<string> {
  return Math.random().toString(36).substr(2, 9);
}
