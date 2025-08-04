import { useState } from "react";
import { Upload, Download, Search, AlertTriangle, Users, Filter, FileText } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface UserData {
  id: string;
  name: string;
  computerName: string;
  serialNumber: string;
  uuid: string;
  os: string;
  lastUpdate: string;
  groupName: string;
  serverName: string;
  status: "current" | "outdated" | "critical";
}

const mockUsers: UserData[] = [
  {
    id: "1",
    name: "John Doe",
    computerName: "DESKTOP-ABC123",
    serialNumber: "SN001234567",
    uuid: "550e8400-e29b-41d4-a716-446655440000",
    os: "Windows 11 Pro",
    lastUpdate: "2024-01-15",
    groupName: "IT Department",
    serverName: "SRV-WEB-01",
    status: "current"
  },
  {
    id: "2",
    name: "Jane Smith",
    computerName: "LAPTOP-XYZ789",
    serialNumber: "SN001234568",
    uuid: "550e8400-e29b-41d4-a716-446655440001",
    os: "Windows XP Professional",
    lastUpdate: "2023-08-20",
    groupName: "Accounting",
    serverName: "SRV-DB-01",
    status: "critical"
  },
  {
    id: "3",
    name: "Mike Wilson",
    computerName: "WORKSTATION-789",
    serialNumber: "SN001234569",
    uuid: "550e8400-e29b-41d4-a716-446655440002",
    os: "Windows 7 Enterprise",
    lastUpdate: "2023-10-05",
    groupName: "Sales",
    serverName: "SRV-WEB-01",
    status: "outdated"
  }
];

export default function UserDataManagement() {
  const [users, setUsers] = useState<UserData[]>(mockUsers);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterGroup, setFilterGroup] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterServer, setFilterServer] = useState("all");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "current": return "bg-admin-success";
      case "outdated": return "bg-admin-warning";
      case "critical": return "bg-admin-danger";
      default: return "bg-gray-400";
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "current": return "default";
      case "outdated": return "secondary";
      case "critical": return "destructive";
      default: return "outline";
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.computerName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGroup = filterGroup === "all" || user.groupName === filterGroup;
    const matchesStatus = filterStatus === "all" || user.status === filterStatus;
    const matchesServer = filterServer === "all" || user.serverName === filterServer;
    return matchesSearch && matchesGroup && matchesStatus && matchesServer;
  });

  const criticalUsers = users.filter(user => user.os.includes("Windows XP") || user.os.includes("Windows 7"));
  const outdatedUsers = users.filter(user => {
    const lastUpdateDate = new Date(user.lastUpdate);
    const threeMonthsAgo = new Date();
    threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
    return lastUpdateDate < threeMonthsAgo;
  });

  const duplicateUsers = users.filter((user, index, arr) => 
    arr.findIndex(u => u.serialNumber === user.serialNumber || u.uuid === user.uuid) !== index
  );

  const groups = [...new Set(users.map(user => user.groupName))];
  const servers = [...new Set(users.map(user => user.serverName))];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">User Data Management</h1>
          <p className="text-muted-foreground mt-2">
            Import, analyze, and manage user data across your servers
          </p>
        </div>
        
        <div className="flex space-x-2">
          <Button variant="outline">
            <Upload className="h-4 w-4 mr-2" />
            Import CSV
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
        </div>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <Card className="admin-card">
          <CardContent className="p-6">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-primary mr-3" />
              <div>
                <p className="text-2xl font-bold text-foreground">{users.length}</p>
                <p className="text-sm text-muted-foreground">Total Users</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="admin-card">
          <CardContent className="p-6">
            <div className="flex items-center">
              <AlertTriangle className="h-8 w-8 text-admin-danger mr-3" />
              <div>
                <p className="text-2xl font-bold text-foreground">{criticalUsers.length}</p>
                <p className="text-sm text-muted-foreground">Critical OS</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="admin-card">
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-admin-warning mr-3 flex items-center justify-center">
                <span className="text-sm font-bold text-white">!</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{outdatedUsers.length}</p>
                <p className="text-sm text-muted-foreground">Outdated (3m+)</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="admin-card">
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-admin-accent mr-3 flex items-center justify-center">
                <span className="text-sm font-bold text-white">2</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{duplicateUsers.length}</p>
                <p className="text-sm text-muted-foreground">Duplicates</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all-users" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all-users">All Users</TabsTrigger>
          <TabsTrigger value="critical">Critical OS</TabsTrigger>
          <TabsTrigger value="outdated">Outdated</TabsTrigger>
          <TabsTrigger value="duplicates">Duplicates</TabsTrigger>
        </TabsList>

        <TabsContent value="all-users" className="space-y-4">
          {/* Filters */}
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search users or computers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={filterGroup} onValueChange={setFilterGroup}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by group" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Groups</SelectItem>
                {groups.map(group => (
                  <SelectItem key={group} value={group}>{group}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="current">Current</SelectItem>
                <SelectItem value="outdated">Outdated</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterServer} onValueChange={setFilterServer}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Filter by server" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Servers</SelectItem>
                {servers.map(server => (
                  <SelectItem key={server} value={server}>{server}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Users Table */}
          <Card className="admin-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Computer</TableHead>
                  <TableHead>Operating System</TableHead>
                  <TableHead>Group</TableHead>
                  <TableHead>Server</TableHead>
                  <TableHead>Last Update</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-muted-foreground">ID: {user.id}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{user.computerName}</p>
                        <p className="text-xs text-muted-foreground font-mono">{user.serialNumber}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                        user.os.includes("Windows XP") || user.os.includes("Windows 7")
                          ? "bg-red-100 text-red-800"
                          : "bg-green-100 text-green-800"
                      }`}>
                        {user.os}
                      </span>
                    </TableCell>
                    <TableCell>{user.groupName}</TableCell>
                    <TableCell>
                      <span className="text-sm font-medium text-primary">{user.serverName}</span>
                    </TableCell>
                    <TableCell>{user.lastUpdate}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(user.status) as any}>
                        {user.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="critical">
          <Card className="admin-card">
            <CardHeader>
              <CardTitle className="flex items-center text-admin-danger">
                <AlertTriangle className="h-5 w-5 mr-2" />
                Critical Operating Systems
              </CardTitle>
              <CardDescription>
                Users running Windows XP or Windows 7 (unsupported OS)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {criticalUsers.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-3 border border-red-200 rounded-lg bg-red-50">
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-muted-foreground">{user.computerName} • {user.os}</p>
                    </div>
                    <Badge variant="destructive">Critical</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="outdated">
          <Card className="admin-card">
            <CardHeader>
              <CardTitle className="flex items-center text-admin-warning">
                <AlertTriangle className="h-5 w-5 mr-2" />
                Outdated Users
              </CardTitle>
              <CardDescription>
                Users who haven't updated in over 3 months
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {outdatedUsers.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-3 border border-yellow-200 rounded-lg bg-yellow-50">
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-muted-foreground">{user.computerName} • Last update: {user.lastUpdate}</p>
                    </div>
                    <Badge variant="secondary">Outdated</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="duplicates">
          <Card className="admin-card">
            <CardHeader>
              <CardTitle className="flex items-center text-admin-accent">
                <Users className="h-5 w-5 mr-2" />
                Duplicate Users
              </CardTitle>
              <CardDescription>
                Users with duplicate serial numbers or UUIDs
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <p className="text-muted-foreground">No duplicate users found.</p>
                <p className="text-sm text-muted-foreground mt-2">
                  All users have unique serial numbers and UUIDs.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}