import axios from 'axios';
import Constants from 'expo-constants';

const apiBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL || Constants?.expoConfig?.extra?.apiBaseUrl || 'https://example.com/api';

const client = axios.create({
  baseURL: apiBaseUrl,
  timeout: 10000,
});

let authToken = null;

function setToken(token) {
  authToken = token;
}

client.interceptors.request.use((config) => {
  if (authToken) {
    config.headers.Authorization = `Bearer ${authToken}`;
  }
  return config;
});

export default {
  get: client.get,
  post: client.post,
  put: client.put,
  delete: client.delete,
  setToken,
  client,
  apiBaseUrl,
};