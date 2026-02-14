import { readDb } from '@/lib/db';
import AdminPanel from '@/components/AdminPanel';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
    const db = await readDb();

    return (
        <div className="py-8">
            <AdminPanel initialData={db} />
        </div>
    );
}
