import { NextResponse } from 'next/server';
import path from 'path'; // Imported but unused in this snippet, will remove if not needed.
import fs from 'fs/promises';

// Mock DB location - we should import from lib/db but for simplicity in this snippet I'll inline usage
// Actually, let's reuse lib/db properly.
import { readDb, writeDb, generateId } from '@/lib/db';

export async function POST(request: Request) {
    try {
        const { email, password, name } = await request.json();
        const db = await readDb();

        if (db.users.find(u => u.email === email)) {
            return NextResponse.json({ error: 'User already exists' }, { status: 400 });
        }

        const newUser = {
            id: await generateId(),
            name,
            email,
            password, // In production, hash this!
            isAdmin: false
        };

        db.users.push(newUser);
        await writeDb(db);

        const { password: _, ...userWithoutPass } = newUser;
        return NextResponse.json(userWithoutPass);
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
