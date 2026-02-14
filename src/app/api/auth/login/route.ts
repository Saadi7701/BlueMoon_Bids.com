import { NextResponse } from 'next/server';
import { readDb } from '@/lib/db';

export async function POST(request: Request) {
    try {
        const { email, password } = await request.json();
        const db = await readDb();

        const user = db.users.find(u => u.email === email && u.password === password);

        if (!user) {
            return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
        }

        const { password: _, ...userWithoutPass } = user;
        // Set a cookie or return token.
        // For this simple example, we return the user and client will store it.

        return NextResponse.json(userWithoutPass);
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
