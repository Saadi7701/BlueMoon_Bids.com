import { NextResponse } from 'next/server';
import { readDb, createBid } from '@/lib/db';

export async function POST(request: Request) {
    try {
        const { userId, articleId, amount } = await request.json();

        // We still need to read logic for validation.
        // In a better architecture, we'd have `getArticle(id)` and `getHighestBid(id)` functions.
        // For now, using readDb() is acceptable as we migrated it to fetch from Supabase.
        const db = await readDb();

        if (!userId || !articleId || !amount) {
            return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
        }

        // Check if article exists
        const article = db.articles.find(a => a.id === articleId);
        if (!article) {
            return NextResponse.json({ error: 'Article not found' }, { status: 404 });
        }

        // Check if bid is higher than current highest or base price
        const currentBids = db.bids.filter(b => b.articleId === articleId);
        const highestBid = currentBids.length > 0 ? Math.max(...currentBids.map(b => b.amount)) : article.basePrice;

        if (amount <= highestBid) {
            return NextResponse.json({ error: 'Bid must be higher than current price' }, { status: 400 });
        }

        const newBid = await createBid({
            userId,
            articleId,
            amount: Number(amount)
        });

        return NextResponse.json(newBid);
    } catch (error: any) {
        return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
    }
}

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const articleId = searchParams.get('articleId');
    const db = await readDb();

    if (articleId) {
        const bids = db.bids.filter(b => b.articleId === articleId);
        return NextResponse.json(bids);
    }

    // Admin might want all bids
    return NextResponse.json(db.bids);
}
