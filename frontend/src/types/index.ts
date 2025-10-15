export interface Server {
    id: string;
    name: string;
    ram: string;
    disk: string;
    processor: string;
    os: string;
    status: string;
    last_update: string;
    vm_ip_address: string;
    vm_username: string;
    vm_password: string;
    av_ip_address: string;
    av_username: string;
    av_password: string;
}

export interface Update {
    server_id: string,
    server_name: string,
    server_ip: string,
    date_update: string,
    ips_updated: string,
    virus_updated: string,
    sonar_updated: string,
    status: string
}

export interface CreateUpdate { 
    server_ids: string[]; 
    scheduled_date: string; 
    virus_date: string; 
    ips_date: string; 
    sonar_date: string; 
    description: string; 
}

export interface CreateUpgrade { 
    server_ids: string[]; 
    version: string,
    created_at: string,
}

export interface Upgrade {
    server_id: string,
    server_name: string,
    version: string,
    created_at: string,
    status: "Last Version" | "Old Version"
}

export interface Licence {
    server_id: string,
    server_name: string,
    server_ip: string,
    date_update: string,
    ips_updated: string,
    virus_updated: string,
    sonar_updated: string
}

export interface UnmanagedClient {
  id: string;
  computerName: string;
  deskNumber: string;
  serviceName: string;
  location: string;
  lastUpdate: string;
  nextScheduled: string;
  status: "up-to-date" | "pending" | "overdue";
  updateHistory?: UpdateHistoryEntry[];
}

interface UpdateHistoryEntry {
  id: string;
  date: string;
  status: "completed" | "failed";
  description: string;
}