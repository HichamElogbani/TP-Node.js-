import { useState } from "react";
import { Calendar, Clock, Plus, History, Server, CheckCircle, AlertCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface UpdateSchedule {
  id: string;
  serverId: string;
  serverName: string;
  type: "manual" | "weekly" | "monthly";
  scheduledDate: string;
  status: "pending" | "completed" | "failed" | "scheduled";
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
    status: "scheduled",
    description: "Weekly security updates"
  },
  {
    id: "2",
    serverId: "2",
    serverName: "Database Server",
    type: "monthly",
    scheduledDate: "2024-01-25",
    status: "pending",
    description: "Monthly system updates"
  },
  {
    id: "3",
    serverId: "3",
    serverName: "Mail Server",
    type: "manual",
    scheduledDate: "2024-01-18",
    status: "completed",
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
  const [schedules, setSchedules] = useState<UpdateSchedule[]>(mockSchedules);
  const [history, setHistory] = useState<UpdateHistory[]>(mockHistory);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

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
      case "completed": return "default";
      case "failed": return "destructive";
      case "pending": return "secondary";
      case "scheduled": return "outline";
      default: return "outline";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "manual": return "bg-blue-100 text-blue-800";
      case "weekly": return "bg-green-100 text-green-800";
      case "monthly": return "bg-purple-100 text-purple-800";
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
        
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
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
            <ScheduleForm onClose={() => setIsAddDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <Card className="admin-card">
          <CardContent className="p-6">
            <div className="flex items-center">
              <Calendar className="h-8 w-8 text-primary mr-3" />
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {schedules.filter(s => s.status === 'scheduled').length}
                </p>
                <p className="text-sm text-muted-foreground">Scheduled</p>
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
                  {schedules.filter(s => s.status === 'pending').length}
                </p>
                <p className="text-sm text-muted-foreground">Pending</p>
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
                  {history.filter(h => h.status === 'completed').length}
                </p>
                <p className="text-sm text-muted-foreground">Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="admin-card">
          <CardContent className="p-6">
            <div className="flex items-center">
              <AlertCircle className="h-8 w-8 text-admin-danger mr-3" />
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {history.filter(h => h.status === 'failed').length}
                </p>
                <p className="text-sm text-muted-foreground">Failed</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="schedules" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="schedules">Update Schedules</TabsTrigger>
          <TabsTrigger value="history">Update History</TabsTrigger>
        </TabsList>

        <TabsContent value="schedules" className="space-y-4">
          <Card className="admin-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-primary" />
                Scheduled Updates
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
                    <TableHead>Type</TableHead>
                    <TableHead>Scheduled Date</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {schedules.map((schedule) => (
                    <TableRow key={schedule.id}>
                      <TableCell>
                        <div className="flex items-center">
                          <Server className="h-4 w-4 mr-2 text-muted-foreground" />
                          {schedule.serverName}
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(schedule.type)}`}>
                          {schedule.type}
                        </span>
                      </TableCell>
                      <TableCell>{schedule.scheduledDate}</TableCell>
                      <TableCell>{schedule.description}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusVariant(schedule.status) as any}>
                          {schedule.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">Edit</Button>
                          {schedule.status === 'pending' && (
                            <Button variant="outline" size="sm">Run Now</Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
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

function ScheduleForm({ onClose }: { onClose: () => void }) {
  return (
    <form className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="server">Server</Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Select server" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1">Web Server 01</SelectItem>
            <SelectItem value="2">Database Server</SelectItem>
            <SelectItem value="3">Mail Server</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="type">Update Type</Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Select type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="manual">Manual (One-time)</SelectItem>
            <SelectItem value="weekly">Weekly</SelectItem>
            <SelectItem value="monthly">Monthly</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="date">Scheduled Date</Label>
        <Input id="date" type="date" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Input id="description" placeholder="Security updates, system patches, etc." />
      </div>

      <div className="flex justify-end space-x-2">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" className="bg-gradient-primary">
          Schedule Update
        </Button>
      </div>
    </form>
  );
}