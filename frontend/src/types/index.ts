export interface Server {
    id: string;
    name: string;
    ram: string;
    disk: string;
    processor: string;
    os: string;
    status: string;
    last_update: string;
    vm_username: string;
    vm_password: string;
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

export interface Upgrade {
    server_id: string,
    server_name: string,
    server_ip: string,
    date_update: string,
    ips_updated: string,
    virus_updated: string,
    sonar_updated: string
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