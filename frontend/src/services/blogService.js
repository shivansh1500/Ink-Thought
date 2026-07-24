import api from './api';

export const blogService = {
  getBlogs: async (params = {}) => {
    const res = await api.get('/blogs', { params });
    return res.data;
  },

  getMyBlogs: async () => {
    const res = await api.get('/blogs/user/me');
    return res.data;
  },

  getBlogByIdOrSlug: async (idOrSlug) => {
    const res = await api.get(`/blogs/${idOrSlug}`);
    return res.data;
  },

  createBlog: async (formData) => {
    const res = await api.post('/blogs', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return res.data;
  },

  updateBlog: async (id, formData) => {
    const res = await api.put(`/blogs/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return res.data;
  },

  deleteBlog: async (id) => {
    const res = await api.delete(`/blogs/${id}`);
    return res.data;
  },

  getCategories: async () => {
    const res = await api.get('/categories');
    return res.data;
  }
};
