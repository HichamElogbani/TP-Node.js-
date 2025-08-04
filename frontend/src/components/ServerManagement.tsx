import { useState } from "react";
import { Plus, Server, Edit, Trash2, Eye, MoreHorizontal } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

interface Server {
  id: string;
  name: string;
  ram: string;
  disk: string;
  processor: string;
  os: string;
  status: "online" | "offline" | "maintenance";
  lastUpdate: string;
  vmCredentials: {
    username: string;
    password: string;
  };
  antivirusCredentials: {
    username: string;
    password: string;
  };
}

const mockServers: Server[] = [
  {
    id: "1",
    name: "Web Server 01",
    ram: "16GB",
    disk: "500GB SSD",
    processor: "Intel Xeon E5-2690",
    os: "Windows Server 2022",
    status: "online",
    lastUpdate: "2 hours ago",
    vmCredentials: { username: "admin", password: "••••••••" },
    antivirusCredentials: { username: "avadmin", password: "••••••••" }
  },
  {
    id: "2",
    name: "Database Server",
    ram: "32GB",
    disk: "1TB NVMe",
    processor: "AMD EPYC 7542",
    os: "Ubuntu 22.04 LTS",
    status: "online",
    lastUpdate: "1 day ago",
    vmCredentials: { username: "root", password: "••••••••" },
    antivirusCredentials: { username: "avuser", password: "••••••••" }
  },
  {
    id: "3",
    name: "Mail Server",
    ram: "8GB",
    disk: "250GB SSD",
    processor: "Intel Core i7-9700",
    os: "Windows Server 2019",
    status: "maintenance",
    lastUpdate: "3 days ago",
    vmCredentials: { username: "administrator", password: "••••••••" },
    antivirusCredentials: { username: "avadmin", password: "••••••••" }
  }
];

export default function ServerManagement() {
  const [servers, setServers] = useState<Server[]>(mockServers);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingServer, setEditingServer] = useState<Server | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online": return "bg-admin-success";
      case "offline": return "bg-admin-danger";
      case "maintenance": return "bg-admin-warning";
      default: return "bg-gray-400";
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "online": return "default";
      case "offline": return "destructive";
      case "maintenance": return "secondary";
      default: return "outline";
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Server Management</h1>
          <p className="text-muted-foreground mt-2">
            Manage your server infrastructure and antivirus settings
          </p>
        </div>
        
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-primary">
              <Plus className="h-4 w-4 mr-2" />
              Add Server
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Server</DialogTitle>
              <DialogDescription>
                Configure a new server with antivirus management settings
              </DialogDescription>
            </DialogHeader>
            <AddServerForm onClose={() => setIsAddDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card className="admin-card">
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-admin-success mr-3"></div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {servers.filter(s => s.status === 'online').length}
                </p>
                <p className="text-sm text-muted-foreground">Online Servers</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="admin-card">
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-admin-warning mr-3"></div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {servers.filter(s => s.status === 'maintenance').length}
                </p>
                <p className="text-sm text-muted-foreground">In Maintenance</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="admin-card">
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-admin-danger mr-3"></div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {servers.filter(s => s.status === 'offline').length}
                </p>
                <p className="text-sm text-muted-foreground">Offline Servers</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Servers Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {servers.map((server) => (
          <Card key={server.id} className="admin-card hover:shadow-admin-md transition-all duration-200">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center text-lg">
                  <Server className="h-5 w-5 mr-2 text-primary" />
                  {server.name}
                </CardTitle>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Server
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Server
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${getStatusColor(server.status)}`}></div>
                <Badge variant={getStatusVariant(server.status) as any}>
                  {server.status}
                </Badge>
                <span className="text-sm text-muted-foreground">• {server.lastUpdate}</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">RAM</p>
                  <p className="font-medium">{server.ram}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Disk</p>
                  <p className="font-medium">{server.disk}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Processor</p>
                  <p className="font-medium text-xs">{server.processor}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">OS</p>
                  <p className="font-medium text-xs">{server.os}</p>
                </div>
              </div>
              
              <div className="pt-3 border-t border-border">
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="text-muted-foreground mb-1">VM Credentials</p>
                    <p className="font-mono">{server.vmCredentials.username}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">AV Credentials</p>
                    <p className="font-mono">{server.antivirusCredentials.username}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function AddServerForm({ onClose }: { onClose: () => void }) {
  return (
    <form className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="serverName">Server Name</Label>
          <Input id="serverName" placeholder="Web Server 01" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="ram">RAM</Label>
          <Input id="ram" placeholder="16GB" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="disk">Disk Storage</Label>
          <Input id="disk" placeholder="500GB SSD" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="processor">Processor</Label>
          <Input id="processor" placeholder="Intel Xeon E5-2690" />
        </div>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="os">Operating System</Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Select OS" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="windows-server-2022">Windows Server 2022</SelectItem>
            <SelectItem value="windows-server-2019">Windows Server 2019</SelectItem>
            <SelectItem value="ubuntu-22.04">Ubuntu 22.04 LTS</SelectItem>
            <SelectItem value="centos-8">CentOS 8</SelectItem>
            <SelectItem value="debian-11">Debian 11</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">VM Credentials</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="vmUsername">Username</Label>
            <Input id="vmUsername" placeholder="administrator" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="vmPassword">Password</Label>
            <Input id="vmPassword" type="password" placeholder="••••••••" />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Antivirus Credentials</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="avUsername">Username</Label>
            <Input id="avUsername" placeholder="avadmin" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="avPassword">Password</Label>
            <Input id="avPassword" type="password" placeholder="••••••••" />
          </div>
        </div>
      </div>

      <div className="flex justify-end space-x-2">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" className="bg-gradient-primary">
          Add Server
        </Button>
      </div>
    </form>
  );
}