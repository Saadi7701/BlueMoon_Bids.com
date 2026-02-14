import { NextResponse } from 'next/server';
import { readDb, createUser } from '@/lib/db';

export async function POST(request: Request) {
    try {
        const { email, password, name } = await request.json();
        const db = await readDb();

        if (db.users.find(u => u.email === email)) {
            return NextResponse.json({ error: 'User already exists' }, { status: 400 });
        }

        const newUser = await createUser({
            name,
            email,
            password, // In production, hash this!
            isAdmin: false
        });

        // Supabase returns the created object, but we want to strip the password before returning to client.
        const { password: _, ...userWithoutPass } = newUser;
        return NextResponse.json(userWithoutPass);
    } catch (error: any) {
        return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
