const RAW_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';
export const API_BASE_URL = RAW_BASE_URL.replace(/\/+$/, '');

export const REPORT_TYPES = ['Lost', 'Found'];

export const ITEM_CATEGORIES = [
  'Electronics',
  'ID Card',
  'Books',
  'Bags',
  'Accessories',
  'Other',
];

export const ITEM_STATUSES = ['Open', 'Claimed', 'Returned'];

const handleResponse = async (response) => {
  let body = null;
  try {
    body = await response.json();
  } catch {
    body = null;
  }

  if (!response.ok) {
    const errorMessage =
      body?.errors?.join(' • ') ||
      body?.message ||
      `Request failed with status ${response.status}`;
    const error = new Error(errorMessage);
    error.status = response.status;
    error.details = body?.errors || [];
    throw error;
  }

  return body;
};

export const getItems = async ({ search = '', reportType = '', category = '', status = '' } = {}) => {
  const params = new URLSearchParams();

  if (search.trim()) params.append('search', search.trim());
  if (reportType && reportType !== 'All') params.append('reportType', reportType);
  if (category && category !== 'All') params.append('category', category);
  if (status && status !== 'All') params.append('status', status);

  const queryString = params.toString();
  const url = `${API_BASE_URL}/items${queryString ? `?${queryString}` : ''}`;

  const response = await fetch(url);
  return handleResponse(response);
};

export const getItemById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/items/${id}`);
  return handleResponse(response);
};

export const createItem = async (itemData) => {
  const response = await fetch(`${API_BASE_URL}/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(itemData),
  });
  return handleResponse(response);
};

export const updateItem = async (id, updateData) => {
  const response = await fetch(`${API_BASE_URL}/items/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updateData),
  });
  return handleResponse(response);
};

export const deleteItem = async (id) => {
  const response = await fetch(`${API_BASE_URL}/items/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
};
