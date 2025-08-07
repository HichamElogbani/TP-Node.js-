import { useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Server } from "@/types";

type Props = {
  mode: "add" | "edit" | "view";
  server: Server | null;
  onClose: () => void;
  onAddServer: (server: Server) => void;
};

export function AddServerForm({ mode, server, onClose, onAddServer }: Props) {
  const [formData, setFormData] = useState<Server>({
    id: "",
    name: "",
    ram: "",
    disk: "",
    processor: "",
    os: "",
    status: "",
    last_update: "just now",
    vm_ip_address: "",
    vm_username: "",
    vm_password: "",
    av_ip_address: "",
    av_username: "",
    av_password: "",
  });

  useEffect(() => {
    if (mode !== "add" && server) {
      setFormData(server);
    }
  }, [mode, server]);

  const disabled = mode === "view";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newServer: Server = {
      ...formData,
      id: mode === "add" ? Date.now().toString() : formData.id,
      last_update: "just now",
    };

    onAddServer(newServer);
    onClose();
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Server Name</Label>
          <Input
            name="name"
            id="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Web Server 01"
            required
            disabled={disabled}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="ram">RAM</Label>
          <Input
            name="ram"
            id="ram"
            value={formData.ram}
            onChange={handleChange}
            placeholder="16GB"
            required
            disabled={disabled}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="disk">Disk Storage</Label>
          <Input
            name="disk"
            id="disk"
            value={formData.disk}
            onChange={handleChange}
            placeholder="500GB SSD"
            required
            disabled={disabled}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="processor">Processor</Label>
          <Input
            name="processor"
            id="processor"
            value={formData.processor}
            onChange={handleChange}
            placeholder="Intel Xeon"
            required
            disabled={disabled}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="os">Operating System</Label>
          <Select
            value={formData.os}
            onValueChange={(val) => handleSelectChange("os", val)}
            disabled={disabled}
          >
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
        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select
            value={formData.status}
            onValueChange={(val) => handleSelectChange("status", val)}
            disabled={disabled}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="online">Online</SelectItem>
              <SelectItem value="offline">Offline</SelectItem>
              <SelectItem value="maintenance">Maintenance</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">VM Credentials</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="vm_ip_address">IP Address</Label>
            <Input
              name="vm_ip_address"
              id="vm_ip_address"
              value={formData.vm_ip_address}
              onChange={handleChange}
              placeholder="192.168.1.1"
              required
              disabled={disabled}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="vm_username">Username</Label>
            <Input
              name="vm_username"
              id="vm_username"
              value={formData.vm_username}
              onChange={handleChange}
              placeholder="administrator"
              required
              disabled={disabled}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="vm_password">Password</Label>
            <Input
              name="vm_password"
              id="vm_password"
              type="password"
              value={formData.vm_password}
              onChange={handleChange}
              placeholder="••••••••"
              required
              disabled={disabled}
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Antivirus Credentials</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="av_ip_address">IP Address</Label>
            <Input
              name="av_ip_address"
              id="av_ip_address"
              value={formData.av_ip_address}
              onChange={handleChange}
              placeholder="192.168.1.1"
              required
              disabled={disabled}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="av_username">Username</Label>
            <Input
              name="av_username"
              id="av_username"
              value={formData.av_username}
              onChange={handleChange}
              placeholder="avadmin"
              required
              disabled={disabled}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="av_password">Password</Label>
            <Input
              name="av_password"
              id="av_password"
              type="password"
              value={formData.av_password}
              onChange={handleChange}
              placeholder="••••••••"
              required
              disabled={disabled}
            />
          </div>
        </div>
      </div>

      {mode !== "view" && (
        <div className="flex justify-end space-x-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">
            {mode === "add" ? "Add Server" : "Save Changes"}
          </Button>
        </div>
      )}
    </form>
  );
}
