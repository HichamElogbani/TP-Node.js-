import { useEffect, useState } from "react";
import { Calendar, Clock, Plus, History, Server, CheckCircle, AlertCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useServerApi } from "@/lib/api";
import { Licence, Update, Upgrade, Server as serverType } from "@/types";
import { ScheduleUpdate } from "./ScheduleUpdate";
import { ScheduleUpgrade } from "./ScheduleUpgrade";

interface UpdateSchedule {
  id: string;
  serverId: string;
  serverName: string;
  type: "manual" | "weekly" | "monthly";
  scheduledDate: string;
  status: "updated" | "outdated";
  description: string;
}

interface UpdateHistory {
  id: string;
  serverId: string;
  serverName: string;
  date: string;
  status: "completed" | "failed";
  duration: string;
  description: string;
}

const mockSchedules: UpdateSchedule[] = [
  {
    id: "1",
    serverId: "1",
    serverName: "Web Server 01",
    type: "weekly",
    scheduledDate: "2024-01-20",
    status: "updated",
    description: "Weekly security updates"
  },
  {
    id: "2",
    serverId: "2",
    serverName: "Database Server",
    type: "monthly",
    scheduledDate: "2024-01-25",
    status: "updated",
    description: "Monthly system updates"
  },
  {
    id: "3",
    serverId: "3",
    serverName: "Mail Server",
    type: "manual",
    scheduledDate: "2024-01-18",
    status: "outdated",
    description: "Critical security patch"
  }
];

const mockHistory: UpdateHistory[] = [
  {
    id: "1",
    serverId: "1",
    serverName: "Web Server 01",
    date: "2024-01-13",
    status: "completed",
    duration: "45 minutes",
    description: "Weekly security updates"
  },
  {
    id: "2",
    serverId: "2",
    serverName: "Database Server",
    date: "2024-01-10",
    status: "failed",
    duration: "N/A",
    description: "Monthly system updates - Connection timeout"
  },
  {
    id: "3",
    serverId: "1",
    serverName: "Web Server 01",
    date: "2024-01-06",
    status: "completed",
    duration: "32 minutes",
    description: "Weekly security updates"
  }
];

export default function UpdateScheduling() {
  const [updates, setUpdates] = useState([]);
  const [upgrades, setUpgrades] = useState<Upgrade[]>([]);
  const [licences, setLicences] = useState<Licence[]>([]);
  const [schedules, setSchedules] = useState<UpdateSchedule[]>(mockSchedules);
  const [history, setHistory] = useState<UpdateHistory[]>(mockHistory);
  const [isAddUpdateDialogOpen, setIsAddUpdateDialogOpen] = useState(false);
  const [isAddUpgradeDialogOpen, setIsAddUpgradeDialogOpen] = useState(false);
  const { getServersUpdates, getServersUpgrades, getServersLicences } = useServerApi();

  const loadUpdates = async () => {
    try {
      const data = await getServersUpdates();
      setUpdates(data);
    } catch (err) {
      console.error("Failed to fetch servers", err);
    }
  };

  const loadUpgrades = async () => {
    try {
      const data = await getServersUpgrades();
      setUpgrades(data);
    } catch (err) {
      console.error("Failed to fetch servers", err);
    }
  };

  useEffect(() => {
    loadUpdates();
    loadUpgrades();
  }, []);

  const handleAddUpdate = () => {
    loadUpdates();
  };

  const handleAddUpgrade = () => {
    loadUpgrades();
  };

  const handleDeleteUpdate = (serverId: string) => {
    setUpdates(updates.filter(update => update.server_id !== serverId));
  };

  const handleDeleteUpgrade = (serverId: string) => {
    setUpgrades(upgrades.filter(upgrade => upgrade.server_id !== serverId));
  };

  const handleDeleteLicense = (id: string) => {
    setHistory(history.filter(item => item.id !== id));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-admin-success";
      case "failed": return "bg-admin-danger";
      case "pending": return "bg-admin-warning";
      case "scheduled": return "bg-admin-accent";
      default: return "bg-gray-400";
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "Last Version": return "bg-green-100 text-green-800";
      case "Old Version": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "updated": return "bg-green-100 text-green-800";
      case "outdated": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Update Scheduling</h1>
          <p className="text-muted-foreground mt-2">
            Schedule and manage server updates with automated and manual options
          </p>
        </div>


      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card className="admin-card">
          <CardContent className="p-6">
            <div className="flex items-center">
              <Server className="h-8 w-8 text-primary mr-3" />
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {updates.length}
                </p>
                <p className="text-sm text-muted-foreground">Total Servers</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="admin-card">
          <CardContent className="p-6">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-admin-warning mr-3" />
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {updates.filter(s => s.status === 'outdated').length}
                </p>
                <p className="text-sm text-muted-foreground">Out-dated</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="admin-card">
          <CardContent className="p-6">
            <div className="flex items-center">
              <CheckCircle className="h-8 w-8 text-admin-success mr-3" />
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {updates.filter(s => s.status === 'updated').length}
                </p>
                <p className="text-sm text-muted-foreground">Updated</p>
              </div>
            </div>
          </CardContent>
        </Card>

      </div>

      <Tabs defaultValue="update" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="update">Update Virus Definitions & Security Updates</TabsTrigger>
          <TabsTrigger value="upgrade">Upgrade SEPM</TabsTrigger>
          <TabsTrigger value="licence">Licences Management</TabsTrigger>
        </TabsList>

        <TabsContent value="update" className="space-y-4">
          <Card className="admin-card">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-primary " />
                  Last Updates
                </span>
                <Dialog open={isAddUpdateDialogOpen} onOpenChange={setIsAddUpdateDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-gradient-primary">
                      <Plus className="h-4 w-4 mr-2" />
                      Schedule Update
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Schedule New Update</DialogTitle>
                      <DialogDescription>
                        Add a new update schedule for a server
                      </DialogDescription>
                    </DialogHeader>
                    <ScheduleUpdate onClose={() => setIsAddUpdateDialogOpen(false)} onAddUpdate={handleAddUpdate} />
                  </DialogContent>
                </Dialog>
              </CardTitle>
              <CardDescription>
                Manage automated and manual update schedules
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                  <TableHead>Server</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Updated Date</TableHead>
                    <TableHead>Virus Update</TableHead>
                    <TableHead>IPS Update</TableHead>
                    <TableHead>Sonar Update</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {updates.map((update) => (
                    <TableRow key={update.server_id}>
                      <TableCell>
                        <div className="flex items-center">
                          <Server className="h-4 w-4 mr-2 text-muted-foreground" />
                          {update.server_name}
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(update.status)}`}>
                          {update.status}
                        </span>
                      </TableCell>
                      <TableCell>{new Date(update.date_update).toLocaleDateString("fr-FR")}</TableCell>
                      <TableCell>{new Date(update.ips_updated).toLocaleDateString("fr-FR")}</TableCell>
                      <TableCell>{new Date(update.virus_updated).toLocaleDateString("fr-FR")}</TableCell>
                      <TableCell>{new Date(update.sonar_updated).toLocaleDateString("fr-FR")}</TableCell>
                      <TableCell>{update.description}</TableCell>
                      <TableCell>
                        <Button 
                          variant="destructive" 
                          size="sm"
                          onClick={() => handleDeleteUpdate(update.server_id)}
                        >
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="upgrade" className="space-y-4">
          <Card className="admin-card">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-primary " />
                  Upgrades Version
                </span>
                <Dialog open={isAddUpgradeDialogOpen} onOpenChange={setIsAddUpgradeDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-gradient-primary">
                      <Plus className="h-4 w-4 mr-2" />
                      Schedule Upgrade
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Schedule New Upgrade</DialogTitle>
                      <DialogDescription>
                        Add a new upgrade schedule for a server
                      </DialogDescription>
                    </DialogHeader>
                    <ScheduleUpgrade onClose={() => setIsAddUpgradeDialogOpen(false)} onAddUpgrade={handleAddUpgrade} />
                  </DialogContent>
                </Dialog>
              </CardTitle>
              <CardDescription>
                Manage upgrades
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Server</TableHead>
                    <TableHead>Version</TableHead>
                    <TableHead>Date of upgrade</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {upgrades.map((item) => (
                    <TableRow key={item.server_id}>
                      <TableCell>
                        <div className="flex items-center">
                          <Server className="h-4 w-4 mr-2 text-muted-foreground" />
                          {item.server_name}
                        </div>
                      </TableCell>
                      <TableCell>{item.version}</TableCell>
                      <TableCell>{item.created_at}</TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusVariant(item.status)}`}>
                          {item.status}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Button 
                          variant="destructive" 
                          size="sm"
                          onClick={() => handleDeleteUpgrade(item.server_id)}
                        >
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="licence" className="space-y-4">
          <Card className="admin-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <History className="h-5 w-5 mr-2 text-primary" />
                Update History
              </CardTitle>
              <CardDescription>
                Complete history of all server updates
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Server</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {history.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div className="flex items-center">
                          <Server className="h-4 w-4 mr-2 text-muted-foreground" />
                          {item.serverName}
                        </div>
                      </TableCell>
                      <TableCell>{item.date}</TableCell>
                      <TableCell>{item.duration}</TableCell>
                      <TableCell>{item.description}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusVariant(item.status) as any}>
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button 
                          variant="destructive" 
                          size="sm"
                          onClick={() => handleDeleteLicense(item.id)}
                        >
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
