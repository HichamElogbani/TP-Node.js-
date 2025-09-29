import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Plus, FileText, Download, Search, Calendar, MapPin, Settings, History, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface UnmanagedClient {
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

const mockClients: UnmanagedClient[] = [
  {
    id: "1",
    computerName: "DESK-ACC-001",
    deskNumber: "A-101",
    serviceName: "Accounting Service",
    location: "Building A - Floor 1",
    lastUpdate: "2024-01-10",
    nextScheduled: "2024-02-10",
    status: "up-to-date"
  },
  {
    id: "2",
    computerName: "DESK-HR-002",
    deskNumber: "B-205",
    serviceName: "HR Service",
    location: "Building B - Floor 2",
    lastUpdate: "2023-11-15",
    nextScheduled: "2024-01-15",
    status: "overdue"
  },
  {
    id: "3",
    computerName: "DESK-IT-003",
    deskNumber: "C-301",
    serviceName: "IT Service",
    location: "Building C - Floor 3",
    lastUpdate: "2024-01-20",
    nextScheduled: "2024-02-20",
    status: "pending"
  }
];

export default function UnmanagedClients() {
  const [clients, setClients] = useState<UnmanagedClient[]>(mockClients);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterService, setFilterService] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isScheduleDialogOpen, setIsScheduleDialogOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<UnmanagedClient | null>(null);
  const [scheduleDate, setScheduleDate] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [newClient, setNewClient] = useState({
    computerName: "",
    deskNumber: "",
    serviceName: "",
    location: "",
    nextScheduled: ""
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "up-to-date": return "bg-admin-success/10 text-admin-success border-admin-success/20";
      case "pending": return "bg-admin-warning/10 text-admin-warning border-admin-warning/20";
      case "overdue": return "bg-admin-danger/10 text-admin-danger border-admin-danger/20";
      default: return "bg-gray-100 text-gray-600 border-gray-200";
    }
  };

  const filteredClients = clients.filter(client => {
    const matchesSearch = client.computerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         client.deskNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         client.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesService = filterService === "all" || client.serviceName === filterService;
    const matchesStatus = filterStatus === "all" || client.status === filterStatus;
    return matchesSearch && matchesService && matchesStatus;
  });

  const services = [...new Set(clients.map(client => client.serviceName))];

  const handleAddClient = () => {
    const client: UnmanagedClient = {
      id: Date.now().toString(),
      ...newClient,
      lastUpdate: "Never",
      status: "pending",
      updateHistory: []
    };
    setClients([...clients, client]);
    setNewClient({
      computerName: "",
      deskNumber: "",
      serviceName: "",
      location: "",
      nextScheduled: ""
    });
    setIsAddDialogOpen(false);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === "text/plain") {
      const serviceName = file.name.replace(/\.[^/.]+$/, ""); // Remove file extension
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        const lines = content.split('\n').filter(line => line.trim());
        
        const newClients: UnmanagedClient[] = lines.map((line, index) => ({
          id: `${Date.now()}-${index}`,
          computerName: line.trim(),
          deskNumber: `AUTO-${index + 1}`,
          serviceName: serviceName,
          location: "Imported Location",
          lastUpdate: "Never",
          nextScheduled: "",
          status: "pending" as const,
          updateHistory: []
        }));
        
        setClients([...clients, ...newClients]);
      };
      reader.readAsText(file);
    }
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleScheduleUpdate = (client: UnmanagedClient) => {
    setSelectedClient(client);
    setScheduleDate("");
    setIsScheduleDialogOpen(true);
  };

  const handleSaveSchedule = () => {
    if (selectedClient && scheduleDate) {
      setClients(clients.map(client => 
        client.id === selectedClient.id 
          ? { ...client, nextScheduled: scheduleDate }
          : client
      ));
      setIsScheduleDialogOpen(false);
      setSelectedClient(null);
      setScheduleDate("");
    }
  };

  const handleViewHistory = (client: UnmanagedClient) => {
    const historyWindow = window.open('', '_blank', 'width=800,height=600');
    if (historyWindow) {
      historyWindow.document.write(`
        <html>
          <head>
            <title>Update History - ${client.computerName}</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; }
              .header { border-bottom: 2px solid #333; padding-bottom: 10px; margin-bottom: 20px; }
              .client-info { background: #f5f5f5; padding: 15px; border-radius: 5px; margin-bottom: 20px; }
              .history-item { border: 1px solid #ddd; margin: 10px 0; padding: 15px; border-radius: 5px; }
              .completed { border-left: 4px solid #22c55e; }
              .failed { border-left: 4px solid #ef4444; }
              .status { font-weight: bold; text-transform: uppercase; }
              .no-history { text-align: center; color: #666; font-style: italic; }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>Update History Report</h1>
              <p>Generated on: ${new Date().toLocaleDateString()}</p>
            </div>
            <div class="client-info">
              <h2>Client Information</h2>
              <p><strong>Computer Name:</strong> ${client.computerName}</p>
              <p><strong>Desk Number:</strong> ${client.deskNumber}</p>
              <p><strong>Service:</strong> ${client.serviceName}</p>
              <p><strong>Location:</strong> ${client.location}</p>
              <p><strong>Current Status:</strong> ${client.status}</p>
              <p><strong>Last Update:</strong> ${client.lastUpdate}</p>
              <p><strong>Next Scheduled:</strong> ${client.nextScheduled || 'Not scheduled'}</p>
            </div>
            <div class="history">
              <h2>Update History</h2>
              ${client.updateHistory && client.updateHistory.length > 0 
                ? client.updateHistory.map(entry => `
                  <div class="history-item ${entry.status}">
                    <p><strong>Date:</strong> ${entry.date}</p>
                    <p><strong>Status:</strong> <span class="status">${entry.status}</span></p>
                    <p><strong>Description:</strong> ${entry.description}</p>
                  </div>
                `).join('')
                : '<div class="no-history">No update history available for this client.</div>'
              }
            </div>
          </body>
        </html>
      `);
      historyWindow.document.close();
      historyWindow.print();
    }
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
          <h1 className="text-3xl font-bold text-foreground">Unmanaged Clients</h1>
          <p className="text-muted-foreground mt-1">Manage computers that require manual updates</p>
        </div>
        <div className="flex gap-2">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".txt"
            style={{ display: 'none' }}
          />
          <Button variant="outline" className="gap-2" onClick={() => fileInputRef.current?.click()}>
            <FileText className="h-4 w-4" />
            Upload Text File
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Add Client
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Add New Unmanaged Client</DialogTitle>
                <DialogDescription>
                  Enter the details for the new client computer.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="computerName">Computer Name</Label>
                  <Input
                    id="computerName"
                    value={newClient.computerName}
                    onChange={(e) => setNewClient({ ...newClient, computerName: e.target.value })}
                    placeholder="DESK-XXX-001"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="deskNumber">Desk Number</Label>
                  <Input
                    id="deskNumber"
                    value={newClient.deskNumber}
                    onChange={(e) => setNewClient({ ...newClient, deskNumber: e.target.value })}
                    placeholder="A-101"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="serviceName">Service Name</Label>
                  <Input
                    id="serviceName"
                    value={newClient.serviceName}
                    onChange={(e) => setNewClient({ ...newClient, serviceName: e.target.value })}
                    placeholder="Department Service"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={newClient.location}
                    onChange={(e) => setNewClient({ ...newClient, location: e.target.value })}
                    placeholder="Building A - Floor 1"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nextScheduled">Next Scheduled Update</Label>
                  <Input
                    id="nextScheduled"
                    type="date"
                    value={newClient.nextScheduled}
                    onChange={(e) => setNewClient({ ...newClient, nextScheduled: e.target.value })}
                  />
                </div>
                <Button onClick={handleAddClient} className="w-full">
                  Add Client
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          {/* Schedule Update Dialog */}
          <Dialog open={isScheduleDialogOpen} onOpenChange={setIsScheduleDialogOpen}>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Schedule Update</DialogTitle>
                <DialogDescription>
                  Set the update date for {selectedClient?.computerName}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="scheduleDate">Update Date</Label>
                  <Input
                    id="scheduleDate"
                    type="date"
                    value={scheduleDate}
                    onChange={(e) => setScheduleDate(e.target.value)}
                  />
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setIsScheduleDialogOpen(false)} className="flex-1">
                    Cancel
                  </Button>
                  <Button onClick={handleSaveSchedule} className="flex-1">
                    Save Schedule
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
                <p className="text-sm font-medium text-muted-foreground">Total Clients</p>
                <p className="text-2xl font-bold text-foreground">{clients.length}</p>
              </div>
              <Settings className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-admin-success">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Up to Date</p>
                <p className="text-2xl font-bold text-admin-success">
                  {clients.filter(c => c.status === "up-to-date").length}
                </p>
              </div>
              <Calendar className="h-8 w-8 text-admin-success" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-admin-warning">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending Updates</p>
                <p className="text-2xl font-bold text-admin-warning">
                  {clients.filter(c => c.status === "pending").length}
                </p>
              </div>
              <Calendar className="h-8 w-8 text-admin-warning" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-admin-danger">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Overdue</p>
                <p className="text-2xl font-bold text-admin-danger">
                  {clients.filter(c => c.status === "overdue").length}
                </p>
              </div>
              <Calendar className="h-8 w-8 text-admin-danger" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <CardTitle>Client Management</CardTitle>
          <CardDescription>View and manage all unmanaged client computers</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search clients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={filterService} onValueChange={setFilterService}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Services</SelectItem>
                {services.map(service => (
                  <SelectItem key={service} value={service}>{service}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="up-to-date">Up to Date</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>

          {/* Clients Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Computer</TableHead>
                  <TableHead>Desk</TableHead>
                  <TableHead>Service</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Last Update</TableHead>
                  <TableHead>Next Scheduled</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredClients.map((client) => (
                  <motion.tr
                    key={client.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-muted/50 transition-colors"
                  >
                    <TableCell>
                      <div>
                        <span className="font-medium text-foreground">{client.computerName}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium text-primary">{client.deskNumber}</span>
                      </div>
                    </TableCell>
                    <TableCell>{client.serviceName}</TableCell>
                    <TableCell>
                      <span className="text-sm text-muted-foreground">{client.location}</span>
                    </TableCell>
                    <TableCell>{client.lastUpdate}</TableCell>
                    <TableCell>{client.nextScheduled}</TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(client.status)}>
                        {client.status.replace("-", " ")}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleScheduleUpdate(client)}
                          className="gap-1"
                        >
                          <Clock className="h-3 w-3" />
                          Schedule
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleViewHistory(client)}
                          className="gap-1"
                        >
                          <History className="h-3 w-3" />
                          History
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