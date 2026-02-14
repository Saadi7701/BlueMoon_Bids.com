const API_BASE = '/api';

export async function fetchArticles() {
    const res = await fetch(`${API_BASE}/articles`);
    if (!res.ok) throw new Error('Failed to fetch articles');
    return res.json();
}

export async function placeBid(userId: string, articleId: string, amount: number) {
    const res = await fetch(`${API_BASE}/bids`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, articleId, amount })
    });
    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || error.error || 'Failed to place bid');
    }
    return res.json();
}

export async function registerUser(email: string, password: string, name: string) {
    const res = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name })
    });
    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || 'Registration failed');
    }
    return res.json();
}

export async function loginUser(email: string, password: string) {
    const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });
    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || 'Login failed');
    }
    return res.json();
}

export async function fetchBids(articleId?: string) {
    const url = articleId ? `${API_BASE}/bids?articleId=${articleId}` : `${API_BASE}/bids`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch bids');
    return res.json();
}

export async function createArticle(title: string, description: string, basePrice: number, image: string) {
    const res = await fetch(`${API_BASE}/articles`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, basePrice, image })
    });
    if (!res.ok) throw new Error('Failed to create article');
    return res.json();
}
