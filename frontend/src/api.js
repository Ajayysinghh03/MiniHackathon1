const TOKEN_KEY = 'campus_token'
const USER_KEY = 'campus_user'

export function getToken() {
    return localStorage.getItem(TOKEN_KEY)
}

export function getUser() {
    try {
        return JSON.parse(localStorage.getItem(USER_KEY))
    } catch {
        return null
    }
}

export function saveSession(auth) {
    localStorage.setItem(TOKEN_KEY, auth.token)
    localStorage.setItem(
        USER_KEY,
        JSON.stringify({ id: auth.id, name: auth.name, email: auth.email, role: auth.role }),
    )
}

export function clearSession() {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
}

async function request(path, { method = 'GET', body } = {}) {
    const headers = { 'Content-Type': 'application/json' }
    const token = getToken()
    if (token) headers.Authorization = `Bearer ${token}`

    let res
    try {
        res = await fetch(`/api${path}`, {
            method,
            headers,
            body: body ? JSON.stringify(body) : undefined,
        })
    } catch {
        throw new Error('Cannot reach the server. Is the backend running on port 8080?')
    }

    let data = null
    try {
        data = await res.json()
    } catch {
        // empty body
    }

    if (!res.ok) {
        if (res.status === 401 && token) {
            clearSession()
            window.location.href = '/login'
        }
        throw new Error((data && data.message) || `Request failed (${res.status})`)
    }
    return data
}

export const api = {
    login: (email, password) => request('/auth/login', { method: 'POST', body: { email, password } }),
    register: (name, email, password) =>
        request('/students/register', { method: 'POST', body: { name, email, password } }),

    categories: () => request('/categories'),
    addCategory: (name, description) =>
        request('/categories', { method: 'POST', body: { name, description } }),
    deleteCategory: (id) => request(`/categories/${id}`, { method: 'DELETE' }),

    complaints: () => request('/complaints'),
    createComplaint: (data) => request('/complaints', { method: 'POST', body: data }),
    dashboard: () => request('/complaints/dashboard'),
    staff: () => request('/staff'),
    assign: (id, staffId) => request(`/complaints/${id}/assign`, { method: 'PUT', body: { staffId } }),
    updateStatus: (id, status, remarks) =>
        request(`/complaints/${id}/status`, { method: 'PUT', body: { status, remarks } }),
}