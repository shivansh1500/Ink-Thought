import api from './api';

export const commentService = {
  getComments: async (blogId) => {
    const res = await api.get(`/blogs/${blogId}/comments`);
    return res.data;
  },

  createComment: async (blogId, content) => {
    const res = await api.post(`/blogs/${blogId}/comments`, { content });
    return res.data;
  },

  deleteComment: async (commentId) => {
    const res = await api.delete(`/comments/${commentId}`);
    return res.data;
  }
};
