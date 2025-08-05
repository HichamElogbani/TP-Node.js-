import axios from "axios";
import { Server } from "@/types";
import { useAuth } from "@/contexts/AuthContext";

const API_BASE = "http://10.183.0.23:3001/api";

export const useServerApi = () => {
  const { token } = useAuth();

  const instance = axios.create({
    baseURL: API_BASE,
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
    }
  });

  const fetchServers = async (): Promise<Server[]> => {
    const res = await instance.get("/servers");
    return res.data;
  };

  const createServer = async (server: Server): Promise<Server> => {
    const res = await instance.post("/servers", server);
    return res.data;
  };

  return { fetchServers, createServer };
};
