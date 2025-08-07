import axios from "axios";
import { CreateUpdate, CreateUpgrade, Server, Update } from "@/types";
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

  const deleteServer = async (server_id: string) => {
    const res = await instance.delete(`/servers/${server_id}`);
    return res.data;
  };

  const updateServer = async (server: Server) => {
    const res = await instance.put(`/servers/${server.id}`, server);
    return res.data;
  };

  const getServersUpdates = async () => {
    const res = await instance.get(`/servers/updates/latest`);
    return res.data;
  };

  const createUpdate = async (update: CreateUpdate) => {
    const res = await instance.post(`/servers/updates`, update);
    return res.data;
  };

  const createUpgrade = async (upgrade: CreateUpgrade) => {
    const res = await instance.post(`/servers/upgrades`, upgrade);
    return res.data;
  };

  const getServersUpgrades = async () => {
    const res = await instance.get(`/servers/upgrades/latest`);
    return res.data;
  };

  const getServersLicences = async () => {
    const res = await instance.get(`/servers/licences/latest`);
    return res.data;
  };

  return {
    fetchServers, 
    createServer, 
    deleteServer, 
    updateServer, 
    getServersUpdates, 
    getServersUpgrades, 
    getServersLicences, 
    createUpdate,
    createUpgrade
  };
};
