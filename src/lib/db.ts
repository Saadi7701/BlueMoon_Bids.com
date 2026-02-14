import { createClient } from '@supabase/supabase-js';

// Initialize Supabase Client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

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

// Helper to fetch entire DB snapshot (simulating old readDb behavior)
// In a real app, you would fetch only what you need.
export async function readDb(): Promise<Database> {
  const [usersRes, articlesRes, bidsRes] = await Promise.all([
    supabase.from('users').select('*'),
    supabase.from('articles').select('*'),
    supabase.from('bids').select('*')
  ]);

  if (usersRes.error) console.error('Error fetching users:', usersRes.error);
  if (articlesRes.error) console.error('Error fetching articles:', articlesRes.error);
  if (bidsRes.error) console.error('Error fetching bids:', bidsRes.error);

  return {
    users: (usersRes.data || []) as User[],
    articles: (articlesRes.data || []) as Article[],
    bids: (bidsRes.data || []) as Bid[]
  };
}

// Deprecated: No longer writes to file. Use specific create functions.
export async function writeDb(data: Database): Promise<void> {
  console.warn('writeDb is deprecated. Use create* functions instead.');
}

export async function generateId(): Promise<string> {
  // Supabase generates IDs automatically (UUID), but keeping for compatibility if needed elsewhere
  return crypto.randomUUID();
}

// --- New Helper Functions for specific operations ---

export async function createUser(user: Omit<User, 'id'>) {
  const { data, error } = await supabase
    .from('users')
    .insert([user])
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function createArticle(article: Omit<Article, 'id'>) {
  const { data, error } = await supabase
    .from('articles')
    .insert([article])
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function createBid(bid: Omit<Bid, 'id' | 'timestamp'>) {
  const { data, error } = await supabase
    .from('bids')
    .insert([{
      ...bid,
      timestamp: new Date().toISOString()
    }])
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}
