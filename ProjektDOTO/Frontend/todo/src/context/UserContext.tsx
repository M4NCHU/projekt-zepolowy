import React, { createContext, useState, useContext, useEffect } from "react";
import toast from "react-hot-toast";
import { logoutUser } from "../api/AuthenticationAPI";
import { jwtDecode } from "jwt-decode";
import { UzytkownikJWT } from "../types/UzytkownikTypes";
import { useNavigate } from "react-router-dom";

interface UserContextType {
  user: UzytkownikJWT | null;
  setUser: (user: UzytkownikJWT | null) => void;
  handleSetUser: (user: UzytkownikJWT | null, token: string) => void;
  logout: () => void;
  isLoggedIn: () => boolean;
}

const UserContext = createContext<UserContextType | null>(null);

const USER_STORAGE_KEY = "user_data";
const TOKEN_STORAGE_KEY = "auth_token"; // Separate storage key for token

export const useAuth = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useAuth must be used within a UserProvider");
  }
  return context;
};

export const storeUser = (user: UzytkownikJWT): void => {
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
};

export const storeToken = (token: string): void => {
  localStorage.setItem(TOKEN_STORAGE_KEY, token);
};

export const getTokenFromStorage = (): string | null => {
  return localStorage.getItem(TOKEN_STORAGE_KEY);
};

export const getUserFromStorage = (): UzytkownikJWT | null => {
  const userData = localStorage.getItem(USER_STORAGE_KEY);
  return userData ? JSON.parse(userData) : null;
};

export const decodeToken = (token: string): UzytkownikJWT | null => {
  try {
    return jwtDecode<UzytkownikJWT>(token);
  } catch (error) {
    console.error("Error decoding token:", error);
    return null;
  }
};

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const navigate = useNavigate();
  const [user, setUser] = useState<UzytkownikJWT | null>(getUserFromStorage());

  useEffect(() => {
    const token = getTokenFromStorage();
    if (token) {
      const decodedUser = decodeToken(token);
      setUser(decodedUser);
    }
  }, []);

  const handleSetUser = (newUser: UzytkownikJWT | null, token: string) => {
    setUser(newUser);
    if (newUser) {
      storeUser(newUser);
      storeToken(token);
    } else {
      localStorage.removeItem(USER_STORAGE_KEY);
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  };

  const isLoggedIn = (): boolean => {
    const token = getTokenFromStorage();
    return !!token && !!decodeToken(token);
  };

  const logout = async () => {
    try {
      localStorage.removeItem(USER_STORAGE_KEY);
      localStorage.removeItem(TOKEN_STORAGE_KEY);

      setUser(null);
      navigate("/");

      toast.success("Logged out successfully!");
    } catch (error) {
      console.error("Error during logout:", error);
      toast.error("Logout failed.");
    }
  };

  return (
    <UserContext.Provider
      value={{ user, setUser, handleSetUser, logout, isLoggedIn }}
    >
      {children}
    </UserContext.Provider>
  );
};

export default UserContext;
