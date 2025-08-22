import axios from 'axios';

export const fetchAxios = (uri: string, token?: string) => {
  const instance = axios.create({
    baseURL: uri,
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

  return instance;
};
