import axios from "axios";
import { Uzytkownik } from "../types/UzytkownikTypes";

const api = axios.create({
  baseURL: "http://localhost:8080",
  headers: {
    "Content-Type": "application/json",
  },
});

export const fetchUsers = async (): Promise<Uzytkownik[]> => {
  const response = await api.get("/users");
  return response.data;
};

export const addUser = async (userData: Uzytkownik): Promise<Uzytkownik> => {
  const response = await api.post("/users", userData);
  return response.data;
};

export const updateUser = async (
  userId: number,
  userData: Partial<Uzytkownik>
): Promise<Uzytkownik> => {
  const response = await api.put(`/users/${userId}`, userData);
  return response.data;
};

export const deleteUser = async (userId: number): Promise<void> => {
  await api.delete(`/users/${userId}`);
};

export const logoutUser = async (userId: number): Promise<void> => {
  await api.post(`/users/${userId}`);
};

export default api;
