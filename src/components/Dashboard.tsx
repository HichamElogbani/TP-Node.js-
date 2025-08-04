import { Activity, Server, Users, AlertTriangle, CheckCircle, Clock, TrendingUp, Calendar, FileText } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const stats = [
  {
    name: "Total Servers",
    stat: "12",
    icon: Server,
    change: "+2",
    changeType: "increase",
  },
  {
    name: "Active Users",
    stat: "1,429",
    icon: Users,
    change: "+12%",
    changeType: "increase",
  },
  {
    name: "Pending Updates",
    stat: "8",
    icon: Clock,
    change: "-4",
    changeType: "decrease",
  },
  {
    name: "System Health",
    stat: "98.2%",
    icon: Activity,
    change: "+0.3%",
    changeType: "increase",
  },
];

const recentServers = [
  { name: "Web Server 01", status: "online", lastUpdate: "2 hours ago", os: "Windows Server 2022" },
  { name: "Database Server", status: "online", lastUpdate: "1 day ago", os: "Ubuntu 22.04" },
  { name: "Mail Server", status: "pending", lastUpdate: "3 days ago", os: "Windows Server 2019" },
  { name: "File Server", status: "offline", lastUpdate: "1 week ago", os: "CentOS 8" },
];

const alerts = [
  { type: "warning", message: "3 servers require security updates", time: "10 minutes ago" },
  { type: "error", message: "Mail Server connection timeout", time: "1 hour ago" },
  { type: "info", message: "Weekly backup completed successfully", time: "2 hours ago" },
];

export default function Dashboard() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Welcome back! Here's what's happening with your servers today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <Card key={item.name} className="admin-card animate-scale-in">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="ml-4 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-muted-foreground truncate">
                      {item.name}
                    </dt>
                    <dd className="flex items-baseline">
                      <div className="text-2xl font-semibold text-foreground">
                        {item.stat}
                      </div>
                      <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                        item.changeType === 'increase' ? 'text-admin-success' : 'text-admin-danger'
                      }`}>
                        <TrendingUp className="h-4 w-4 mr-1" />
                        {item.change}
                      </div>
                    </dd>
                  </dl>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Servers */}
        <Card className="admin-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Server className="h-5 w-5 mr-2 text-primary" />
              Recent Servers
            </CardTitle>
            <CardDescription>
              Latest server status and updates
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentServers.map((server, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      server.status === 'online' ? 'bg-admin-success' :
                      server.status === 'pending' ? 'bg-admin-warning' : 'bg-admin-danger'
                    }`} />
                    <div>
                      <p className="text-sm font-medium text-foreground">{server.name}</p>
                      <p className="text-xs text-muted-foreground">{server.os}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={
                      server.status === 'online' ? 'default' :
                      server.status === 'pending' ? 'secondary' : 'destructive'
                    }>
                      {server.status}
                    </Badge>
                    <p className="text-xs text-muted-foreground mt-1">{server.lastUpdate}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              View All Servers
            </Button>
          </CardContent>
        </Card>

        {/* System Alerts */}
        <Card className="admin-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2 text-admin-warning" />
              System Alerts
            </CardTitle>
            <CardDescription>
              Recent notifications and warnings
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {alerts.map((alert, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-secondary/30">
                  <div className={`mt-0.5 w-2 h-2 rounded-full flex-shrink-0 ${
                    alert.type === 'error' ? 'bg-admin-danger' :
                    alert.type === 'warning' ? 'bg-admin-warning' : 'bg-admin-accent'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground">{alert.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              View All Alerts
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="admin-card">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Common administrative tasks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Button className="h-auto p-4 flex-col space-y-2" variant="outline">
              <Server className="h-6 w-6 text-primary" />
              <span>Add Server</span>
            </Button>
            <Button className="h-auto p-4 flex-col space-y-2" variant="outline">
              <Calendar className="h-6 w-6 text-primary" />
              <span>Schedule Update</span>
            </Button>
            <Button className="h-auto p-4 flex-col space-y-2" variant="outline">
              <Users className="h-6 w-6 text-primary" />
              <span>Import Users</span>
            </Button>
            <Button className="h-auto p-4 flex-col space-y-2" variant="outline">
              <FileText className="h-6 w-6 text-primary" />
              <span>Generate Report</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}