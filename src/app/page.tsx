import { readDb } from '@/lib/db';
import ArticleCard from '@/components/ArticleCard';
import Link from 'next/link';

// Helper to get fresh data on every request (dynamic rendering)
export const dynamic = 'force-dynamic';

async function getArticles() {
  const db = await readDb();
  return db.articles.map(article => {
    const bids = db.bids.filter(b => b.articleId === article.id);
    const highestBid = bids.length > 0 ? Math.max(...bids.map(b => b.amount)) : article.basePrice;
    return {
      ...article,
      currentBid: highestBid
    };
  });
}

export default async function Home() {
  const articles = await getArticles();

  return (
    <div className="flex flex-col gap-12 animate-fade-in">
      {/* Hero Section */}
      <section className="relative text-center py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-transparent to-transparent pointer-events-none" />
        <h1 className="text-6xl md:text-8xl font-black bg-gradient-to-br from-white via-purple-200 to-purple-400 bg-clip-text text-transparent mb-6 drop-shadow-[0_0_30px_rgba(168,85,247,0.5)]">
          NEON<br />DROPS
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
          Unlock exclusive limited-edition streetwear. <br />
          <span className="text-purple-400 font-medium">Bid</span>. <span className="text-pink-400 font-medium">Win</span>. <span className="text-green-400 font-medium">Own</span>.
        </p>

        <div className="flex justify-center gap-4">
          <Link href="#drops" className="btn-primary hover:shadow-[0_0_20px_rgba(139,92,246,0.6)] animate-pulse">
            View Drops ↓
          </Link>
        </div>
      </section>

      {/* Grid */}
      <section id="drops" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </section>

      {articles.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          <p>No drops currently live. Check back later.</p>
        </div>
      )}
    </div>
  );
}
