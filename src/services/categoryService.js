import api from './api';

export const categoryService = {
  fetchCategories: async (parentCategory = undefined) => {
    let url = '/categories';
    if (parentCategory !== undefined) {
      url += `?parentCategory=${parentCategory}`;
    }
    const response = await api.get(url);
    return response.data; // { status, results, data }
  },

  fetchCategoryFields: async (categoryId) => {
    const response = await api.get(`/categories/${categoryId}/fields`);
    return response.data; // { data: { categoryName, fields: [] } }
  },

  fetchAttributes: async (type = undefined) => {
    let url = '/categories/attributes';
    if (type) {
      url += `?type=${type}`;
    }
    const response = await api.get(url);
    return response.data;
  }
};
