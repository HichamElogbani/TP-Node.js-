// components/ScheduleUpdate.tsx
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/use-toast";
import { MultiSelect } from "@/components/ui/multiSelect"; // your own or external
import { useServerApi } from "@/lib/api"; // custom hook

interface ScheduleUpdateProps {
  onClose: () => void;
  onAddUpdate: () => void;
}

export function ScheduleUpdate({ onClose, onAddUpdate }: ScheduleUpdateProps) {
  const [selectedServers, setSelectedServers] = useState<string[]>([]);
  const [serverOptions, setServerOptions] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    scheduled_date: "",
    virus_date: "",
    ips_date: "",
    sonar_date: "",
    description: "",
  });

  const { fetchServers, createUpdate } = useServerApi();

  useEffect(() => {
    const loadServers = async () => {
      try {
        const data = await fetchServers();
        const options = data.map((server: { id: string; name: string }) => ({
          label: server.name,
          value: server.id,
        }));
        setServerOptions(options);
      } catch (err) {
        console.error("Failed to fetch servers", err);
      }
    };

    loadServers();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const onCreateUpdate = async () => {
    if (selectedServers.length === 0) {
      toast({ title: "Select at least one server", variant: "destructive" });
      return;
    }

    try {
      const payload = {
        ...formData,
        server_ids: selectedServers,
      };

      const newUpdate = await createUpdate(payload);
      onAddUpdate();

      toast({
        title: "Update Scheduled",
        description: "A new update has been successfully scheduled.",
        variant: "success",
      });

      onClose();
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: "Failed to schedule the update.",
        variant: "destructive",
      });
    }
  };

  return (
    <form className="space-y-4">
      <div>
        <Label>Server</Label>
        <MultiSelect
          options={serverOptions}
          selected={selectedServers}
          onChange={setSelectedServers}
        />
      </div>

      <div>
        <Label htmlFor="scheduled_date">Scheduled Date</Label>
        <Input id="scheduled_date" type="date" onChange={handleChange} />
      </div>

      <div>
        <Label htmlFor="virus_date">Virus Update Date</Label>
        <Input id="virus_date" type="date" onChange={handleChange} />
      </div>

      <div>
        <Label htmlFor="ips_date">IPS Update Date</Label>
        <Input id="ips_date" type="date" onChange={handleChange} />
      </div>

      <div>
        <Label htmlFor="sonar_date">SONAR Update Date</Label>
        <Input id="sonar_date" type="date" onChange={handleChange} />
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Input id="description" placeholder="Security patch, fixes, etc." onChange={handleChange} />
      </div>

      <div className="flex justify-end space-x-2">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="button" onClick={onCreateUpdate} className="bg-gradient-primary">
          Schedule Update
        </Button>
      </div>
    </form>
  );
}
