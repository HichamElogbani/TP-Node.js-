import React, { useEffect, useState } from "react";
import { Plus, Server as ServerComponent, Edit, Trash2, Eye, MoreHorizontal } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Server } from "@/types/index";
import { useServerApi } from "@/lib/api";
import { formatTimeAgo } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { AddServerForm } from "./AddServerForm";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";

import { toast } from "@/components/ui/use-toast";



// const mockServers: Server[] = [
//   {
//     id: "1",
//     name: "Web Server 01",
//     ram: "16GB",
//     disk: "500GB SSD",
//     processor: "Intel Xeon E5-2690",
//     os: "Windows Server 2022",
//     status: "online",
//     lastUpdate: "2 hours ago",
//     vmCredentials: { username: "admin", password: "••••••••" },
//     antivirusCredentials: { username: "avadmin", password: "••••••••" }
//   },
//   {
//     id: "2",
//     name: "Database Server",
//     ram: "32GB",
//     disk: "1TB NVMe",
//     processor: "AMD EPYC 7542",
//     os: "Ubuntu 22.04 LTS",
//     status: "online",
//     lastUpdate: "1 day ago",
//     vmCredentials: { username: "root", password: "••••••••" },
//     antivirusCredentials: { username: "avuser", password: "••••••••" }
//   },
//   {
//     id: "3",
//     name: "Mail Server",
//     ram: "8GB",
//     disk: "250GB SSD",
//     processor: "Intel Core i7-9700",
//     os: "Windows Server 2019",
//     status: "maintenance",
//     lastUpdate: "3 days ago",
//     vmCredentials: { username: "administrator", password: "••••••••" },
//     antivirusCredentials: { username: "avadmin", password: "••••••••" }
//   }
// ];

export default function ServerManagement() {
  const { fetchServers, createServer: apiCreateServer, updateServer: apiUpdateServer } = useServerApi();
  const [servers, setServers] = useState<Server[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingServer, setEditingServer] = useState<Server | null>(null);
  const { toast } = useToast();
  const [dialogMode, setDialogMode] = useState<"add" | "edit" | "view">("add");
  const [selectedServer, setSelectedServer] = useState<Server | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleAddUpdateServer = async (server: Server) => {
    
    if(dialogMode === "add"){
        try {
        const newServer = await apiCreateServer(server);
        setServers(prev => [...prev, newServer]); // update list if needed
        toast({
          title: "Server created",
          description: `Server "${newServer.name}" was added successfully.`,
          variant: "success", // or remove `variant` if using default
        });
      } catch (error) {
        toast({
          title: "Error creating server",
          description: "Something went wrong. Please try again.",
          variant: "destructive",
        });
      }
    }else{
      try {
        const updatedServer = await apiUpdateServer(server);
        const data = await fetchServers();
        setServers(prev =>
          prev.map(server =>
            server.id === updatedServer.id ? updatedServer : server
          )
        );
        toast({
          title: "Server created",
          description: `Server "${updatedServer.name}" was updated successfully.`,
          variant: "success", // or remove `variant` if using default
        });
      } catch (error) {
        toast({
          title: "Error updating server",
          description: "Something went wrong. Please try again.",
          variant: "destructive",
        });
      }
    }
  };
  useEffect(() => {
    const loadServers = async () => {
      try {
        const data = await fetchServers();
        setServers(data);
      } catch (err) {
        console.error("Failed to fetch servers", err);
      }
    };

    loadServers();
  }, []);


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
      case "online": return "success";
      case "offline": return "destructive";
      case "maintenance": return "warning";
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

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              className="bg-gradient-primary"
              onClick={() => {
                setDialogMode("add");
                setSelectedServer(null);
                setIsDialogOpen(true);
              }}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Server
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {dialogMode === "add" && "Add New Server"}
                {dialogMode === "edit" && "Edit Server"}
                {dialogMode === "view" && "Server Details"}
              </DialogTitle>
              <DialogDescription>
                {dialogMode === "add" && "Configure a new server with antivirus management settings"}
                {dialogMode === "edit" && "Update server details and antivirus settings"}
                {dialogMode === "view" && "View server configuration"}
              </DialogDescription>
            </DialogHeader>
            <AddServerForm
              mode={dialogMode}
              server={selectedServer}
              onAddServer={handleAddUpdateServer}
              onClose={() => setIsDialogOpen(false)}
            />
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
                  <ServerComponent className="h-5 w-5 mr-2 text-primary" />
                  {server.name}
                </CardTitle>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => {
                        setDialogMode("view");
                        setSelectedServer(server); // pass the current row server
                        setIsDialogOpen(true);
                      }}>
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => {
                        setDialogMode("edit");
                        setSelectedServer(server);
                        setIsDialogOpen(true);
                      }}>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Server
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <DeleteServerButton server={server} setServers={setServers} />
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${getStatusColor(server.status)}`}></div>
                <Badge variant={getStatusVariant(server.status) as any}>
                  {server.status}
                </Badge>
                <span className="text-sm text-muted-foreground"> • {formatTimeAgo(server.last_update)}</span>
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
                    <p className="font-mono">{server.av_username}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">AV Credentials</p>
                    <p className="font-mono">{server.av_username}</p>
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

function DeleteServerButton({ server, setServers }: { server: Server, setServers: React.Dispatch<React.SetStateAction<Server[]>>; }) {
  const [open, setOpen] = React.useState(false);
  const { deleteServer } = useServerApi();
  const handleDelete = async () => {
    try {
      await deleteServer(server.id);
      toast({
        title: "Server deleted",
        description: `Server "${server.name}" was deleted.`,
        variant: "success",
      });
      
      // ❗ Remove the server from the list
      setServers(prev => prev.filter(s => s.id !== server.id));
    } catch (error) {
      toast({
        title: "Error deleting server",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setOpen(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50">
        <button>
          <Trash2 className="h-4 w-4 mr-2" />
          Delete Server
        </button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. It will permanently delete the server: <strong>{server.name}</strong>.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

