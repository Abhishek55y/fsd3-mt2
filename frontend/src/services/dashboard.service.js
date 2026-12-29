import { API_BASE_URL } from './item.service';

export const getDashboardStats = async () => {
  const response = await fetch(`${API_BASE_URL}/dashboard`);
  let body = null;
  try {
    body = await response.json();
  } catch {
    body = null;
  }

  if (!response.ok) {
    throw new Error(body?.message || `Failed to load dashboard statistics (${response.status})`);
  }

  return body;
};
