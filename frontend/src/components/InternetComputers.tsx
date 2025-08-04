import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Upload, Download, Search, Wifi, Shield, MapPin, Building } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface InternetComputer {
  id: string;
  computerName: string;
  ipAddress: string;
  location: string;
  department: string;
  service: string;
  systemPasswords: string[];
  antivirusUsername: string;
  antivirusPassword: string;
  connectionStatus: "online" | "offline" | "unknown";
  lastSeen: string;
}

const mockComputers: InternetComputer[] = [
  {
    id: "1",
    computerName: "WS-FINANCE-01",
    ipAddress: "192.168.1.100",
    location: "Building A - Room 201",
    department: "Finance",
    service: "Financial Reports",
    systemPasswords: ["admin123", "finance2024"],
    antivirusUsername: "avadmin",
    antivirusPassword: "secureAV2024",
    connectionStatus: "online",
    lastSeen: "2024-01-25 14:30:00"
  },
  {
    id: "2",
    computerName: "WS-HR-03",
    ipAddress: "192.168.1.150",
    location: "Building B - Room 105",
    department: "Human Resources",
    service: "Employee Management",
    systemPasswords: ["hr_secure", "emp2024"],
    antivirusUsername: "hradmin",
    antivirusPassword: "hrAV2024",
    connectionStatus: "offline",
    lastSeen: "2024-01-24 16:45:00"
  },
  {
    id: "3",
    computerName: "WS-IT-SERVER",
    ipAddress: "192.168.1.10",
    location: "Data Center - Rack 3",
    department: "IT",
    service: "Network Management",
    systemPasswords: ["itadmin2024", "netmgmt"],
    antivirusUsername: "itav",
    antivirusPassword: "serverAV2024",
    connectionStatus: "online",
    lastSeen: "2024-01-25 15:00:00"
  }
];

export default function InternetComputers() {
  const [computers, setComputers] = useState<InternetComputer[]>(mockComputers);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDepartment, setFilterDepartment] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newComputer, setNewComputer] = useState({
    computerName: "",
    ipAddress: "",
    location: "",
    department: "",
    service: "",
    systemPasswords: "",
    antivirusUsername: "",
    antivirusPassword: ""
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online": return "bg-admin-success/10 text-admin-success border-admin-success/20";
      case "offline": return "bg-admin-danger/10 text-admin-danger border-admin-danger/20";
      case "unknown": return "bg-gray-100 text-gray-600 border-gray-200";
      default: return "bg-gray-100 text-gray-600 border-gray-200";
    }
  };

  const filteredComputers = computers.filter(computer => {
    const matchesSearch = computer.computerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         computer.ipAddress.includes(searchTerm) ||
                         computer.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = filterDepartment === "all" || computer.department === filterDepartment;
    const matchesStatus = filterStatus === "all" || computer.connectionStatus === filterStatus;
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const departments = [...new Set(computers.map(computer => computer.department))];

  const handleAddComputer = () => {
    const computer: InternetComputer = {
      id: Date.now().toString(),
      ...newComputer,
      systemPasswords: newComputer.systemPasswords.split(",").map(p => p.trim()),
      connectionStatus: "unknown",
      lastSeen: "Never"
    };
    setComputers([...computers, computer]);
    setNewComputer({
      computerName: "",
      ipAddress: "",
      location: "",
      department: "",
      service: "",
      systemPasswords: "",
      antivirusUsername: "",
      antivirusPassword: ""
    });
    setIsAddDialogOpen(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Internet-Connected Computers</h1>
          <p className="text-muted-foreground mt-1">Manage computers with internet connectivity and remote access</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Upload className="h-4 w-4" />
            Import CSV
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Add Computer
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add Internet-Connected Computer</DialogTitle>
                <DialogDescription>
                  Enter the details for the new computer with internet connectivity.
                </DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="computerName">Computer Name</Label>
                  <Input
                    id="computerName"
                    value={newComputer.computerName}
                    onChange={(e) => setNewComputer({ ...newComputer, computerName: e.target.value })}
                    placeholder="WS-DEPT-01"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ipAddress">IP Address</Label>
                  <Input
                    id="ipAddress"
                    value={newComputer.ipAddress}
                    onChange={(e) => setNewComputer({ ...newComputer, ipAddress: e.target.value })}
                    placeholder="192.168.1.100"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={newComputer.location}
                    onChange={(e) => setNewComputer({ ...newComputer, location: e.target.value })}
                    placeholder="Building A - Room 201"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Input
                    id="department"
                    value={newComputer.department}
                    onChange={(e) => setNewComputer({ ...newComputer, department: e.target.value })}
                    placeholder="IT Department"
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label htmlFor="service">Service Name</Label>
                  <Input
                    id="service"
                    value={newComputer.service}
                    onChange={(e) => setNewComputer({ ...newComputer, service: e.target.value })}
                    placeholder="Database Management"
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label htmlFor="systemPasswords">System Passwords (comma-separated)</Label>
                  <Textarea
                    id="systemPasswords"
                    value={newComputer.systemPasswords}
                    onChange={(e) => setNewComputer({ ...newComputer, systemPasswords: e.target.value })}
                    placeholder="admin123, backup_pass, emergency_access"
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="antivirusUsername">Antivirus Username</Label>
                  <Input
                    id="antivirusUsername"
                    value={newComputer.antivirusUsername}
                    onChange={(e) => setNewComputer({ ...newComputer, antivirusUsername: e.target.value })}
                    placeholder="av_admin"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="antivirusPassword">Antivirus Password</Label>
                  <Input
                    id="antivirusPassword"
                    type="password"
                    value={newComputer.antivirusPassword}
                    onChange={(e) => setNewComputer({ ...newComputer, antivirusPassword: e.target.value })}
                    placeholder="••••••••"
                  />
                </div>
                <div className="col-span-2">
                  <Button onClick={handleAddComputer} className="w-full">
                    Add Computer
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-primary">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Computers</p>
                <p className="text-2xl font-bold text-foreground">{computers.length}</p>
              </div>
              <Wifi className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-admin-success">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Online</p>
                <p className="text-2xl font-bold text-admin-success">
                  {computers.filter(c => c.connectionStatus === "online").length}
                </p>
              </div>
              <Wifi className="h-8 w-8 text-admin-success" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-admin-danger">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Offline</p>
                <p className="text-2xl font-bold text-admin-danger">
                  {computers.filter(c => c.connectionStatus === "offline").length}
                </p>
              </div>
              <Wifi className="h-8 w-8 text-admin-danger" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-gray-400">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Departments</p>
                <p className="text-2xl font-bold text-foreground">{departments.length}</p>
              </div>
              <Building className="h-8 w-8 text-gray-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <CardTitle>Computer Management</CardTitle>
          <CardDescription>View and manage all internet-connected computers</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, IP, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={filterDepartment} onValueChange={setFilterDepartment}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {departments.map(dept => (
                  <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="online">Online</SelectItem>
                <SelectItem value="offline">Offline</SelectItem>
                <SelectItem value="unknown">Unknown</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>

          {/* Computers Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Computer</TableHead>
                  <TableHead>IP Address</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Service</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last Seen</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredComputers.map((computer) => (
                  <motion.tr
                    key={computer.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-muted/50 transition-colors"
                  >
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Wifi className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium text-foreground">{computer.computerName}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-mono text-primary">{computer.ipAddress}</span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{computer.location}</span>
                      </div>
                    </TableCell>
                    <TableCell>{computer.department}</TableCell>
                    <TableCell>{computer.service}</TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(computer.connectionStatus)}>
                        {computer.connectionStatus}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-muted-foreground">{computer.lastSeen}</span>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="gap-1">
                          <Shield className="h-3 w-3" />
                          Access
                        </Button>
                        <Button variant="outline" size="sm">
                          Edit
                        </Button>
                      </div>
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}