import { NextResponse } from 'next/server';
import { readDb, writeDb, generateId } from '@/lib/db';

export async function GET() {
    const db = await readDb();
    // Transform data to send to client
    const articles = db.articles.map(article => {
        // Find highest bid for each article
        const bids = db.bids.filter(b => b.articleId === article.id);
        const highestBid = bids.length > 0 ? Math.max(...bids.map(b => b.amount)) : article.basePrice;
        return {
            ...article,
            currentBid: highestBid
        };
    });
    return NextResponse.json(articles);
}

export async function POST(request: Request) {
    try {
        const { title, description, basePrice, image } = await request.json();
        const db = await readDb();

        // In a real app, verify admin session here.

        const newArticle = {
            id: await generateId(),
            title,
            description,
            basePrice: Number(basePrice),
            image
        };

        db.articles.push(newArticle);
        await writeDb(db);

        return NextResponse.json(newArticle);
    } catch (error) {
        return NextResponse.json({ error: `Internal Server Error: ${error}` }, { status: 500 });
    }
}
