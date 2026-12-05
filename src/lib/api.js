const API_BASE = import.meta.env.VITE_API_URL || '';

async function request(path, options = {}) {
  const isFormData = options.body instanceof FormData;
  const headers = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(options.headers || {}),
  };

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
    credentials: 'include',
  });

  const data = await res.json().catch(() => ({
    success: false,
    message: 'Respons server tidak valid.',
  }));

  if (!res.ok) {
    const err = new Error(data.message || 'Terjadi kesalahan pada permintaan.');
    err.status = res.status;
    err.errors = data.errors;
    throw err;
  }

  return data;
}

export const api = {
  // Publik
  getPublicPosts({ search = '', page = 1, limit = 10 } = {}) {
    const params = new URLSearchParams({ page: String(page), limit: String(limit) });
    if (search.trim()) params.set('search', search.trim());
    return request(`/api/posts?${params.toString()}`);
  },
  getPublicPostBySlug(slug) {
    return request(`/api/posts/${encodeURIComponent(slug)}`);
  },

  // Auth
  getCaptcha() {
    return request('/api/auth/captcha');
  },
  login(payload) {
    return request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
  getMe() {
    return request('/api/auth/me');
  },
  logout() {
    return request('/api/auth/logout', { method: 'POST' });
  },

  // Media
  uploadImage(file) {
    const form = new FormData();
    form.append('file', file);
    return request('/api/media/upload', {
      method: 'POST',
      body: form,
    });
  },

  // Admin Posts CMS
  getAdminPosts({ status = '', search = '', page = 1, limit = 10 } = {}) {
    const params = new URLSearchParams({ page: String(page), limit: String(limit) });
    if (status) params.set('status', status);
    if (search.trim()) params.set('search', search.trim());
    return request(`/api/admin/posts?${params.toString()}`);
  },
  getAdminPostById(id) {
    return request(`/api/admin/posts/${id}`);
  },
  createPost(payload) {
    return request('/api/admin/posts', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
  updatePost(id, payload) {
    return request(`/api/admin/posts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  },
  deletePost(id) {
    return request(`/api/admin/posts/${id}`, { method: 'DELETE' });
  },
};

export function formatDateID(dateStr) {
  if (!dateStr) return '-';
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
