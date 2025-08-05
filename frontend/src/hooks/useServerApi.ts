// src/hooks/useServerApi.ts
import axios from "axios";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Server } from "@/types";

const api = axios.create({
  baseURL: "http://localhost:3001/api",
});

export const useServerApi = () => {
  const { token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Only add interceptor if token exists
    if (token) {
      api.interceptors.request.use(
        (config) => {
          config.headers.Authorization = `Bearer ${token}`;
          return config;
        },
        (error) => Promise.reject(error)
      );
    }
  }, [token]);

  const fetchServers = async (): Promise<Server[]> => {
    if (!token) {
      navigate("/login");
      throw new Error("No token, redirecting...");
    }

    const res = await api.get("/servers");
    return res.data;
  };

  const createServer = async (server: Server): Promise<Server> => {
    if (!token) {
      navigate("/login");
      throw new Error("No token, redirecting...");
    }

    const res = await api.post("/servers", server);
    return res.data;
  };

  return { fetchServers, createServer };
};
