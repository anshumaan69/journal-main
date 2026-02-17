const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1';

export async function apiRequest(endpoint: string, options: RequestInit = {}) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
    });

    if (!response.ok) {
        if (response.status === 401 && !endpoint.startsWith('/auth/')) {
            // Token expired or invalid - use centralized logout for non-auth endpoints
            if (typeof window !== 'undefined') {
                const { useUserStore } = require('./store/userStore');
                useUserStore.getState().logout();
            }
        }
        const error = await response.json().catch(() => ({}));
        const message = error.error?.message || error.message || 'Something went wrong';
        throw new Error(message);
    }

    if (response.status === 204) return null;
    return response.json();
}

export const authApi = {
    signup: (data: any) => apiRequest('/auth/signup', {
        method: 'POST',
        body: JSON.stringify(data),
    }),
    login: (credentials: any) => apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
    }),
    googleLogin: (data: { idToken: string }) => apiRequest('/auth/google', {
        method: 'POST',
        body: JSON.stringify(data),
    }),
    phoneLogin: (data: { phone: string; otp: string }) => apiRequest('/auth/phone', {
        method: 'POST',
        body: JSON.stringify(data),
    }),
    verifyPhone: (data: { phone: string; otp: string }, token?: string) => apiRequest('/auth/verify-phone', {
        method: 'POST',
        headers: token ? {
            'Authorization': `Bearer ${token}`,
        } : undefined,
        body: JSON.stringify(data),
    }),
};

export const journalApi = {
    createEntry: (data: any, token: string) => apiRequest('/journal', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(data),
    }),
    updateEntry: (id: string, data: any, token: string) => apiRequest(`/journal/${id}`, {
        method: 'PATCH',
        headers: {
            'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(data),
    }),
    getEntryByDate: (date: string, token: string) => apiRequest(`/journal/date/${date}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        },
    }),
    getAllEntries: (token: string) => apiRequest('/journal/me', {
        headers: {
            'Authorization': `Bearer ${token}`,
        },
    }),
};

export const userApi = {
    updateProfile: (data: any, token: string) => apiRequest('/users/profile', {
        method: 'PATCH',
        headers: {
            'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(data),
    }),
};

export const goalApi = {
    createGoal: (data: { type: string; content: string }, token: string) => apiRequest('/goals', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(data),
    }),
};

export const moodApi = {
    logMood: (data: any, token: string) => apiRequest('/mood', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(data),
    }),
};
