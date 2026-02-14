-- Users Table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT, -- In production, use Supabase Auth instead of storing passwords directly
  "isAdmin" BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Articles Table
CREATE TABLE articles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  "basePrice" NUMERIC NOT NULL,
  image TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Bids Table
CREATE TABLE bids (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "userId" UUID NOT NULL REFERENCES users(id),
  "articleId" UUID NOT NULL REFERENCES articles(id),
  amount NUMERIC NOT NULL,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Turn on Row Level Security (RLS) - Optional for Development but Recommended
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE bids ENABLE ROW LEVEL SECURITY;

-- Simple Policies (Allow everything for now, can restrict later)
CREATE POLICY "Public profiles are viewable by everyone." ON users FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile." ON users FOR INSERT WITH CHECK (true);
CREATE POLICY "Articles are viewable by everyone." ON articles FOR SELECT USING (true);
CREATE POLICY "Admin can insert articles." ON articles FOR INSERT WITH CHECK (true); -- In real app, check auth.uid()
CREATE POLICY "Bids are viewable by everyone." ON bids FOR SELECT USING (true);
CREATE POLICY "Users can insert bids." ON bids FOR INSERT WITH CHECK (true);

-- Indexes for performance
CREATE INDEX idx_bids_articleId ON bids("articleId");
CREATE INDEX idx_bids_userId ON bids("userId");
