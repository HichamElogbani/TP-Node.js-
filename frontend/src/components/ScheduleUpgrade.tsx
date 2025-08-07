// components/ScheduleUpgrade.tsx
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/use-toast";
import { MultiSelect } from "@/components/ui/multiSelect"; // your own or external
import { useServerApi } from "@/lib/api"; // custom hook

interface ScheduleUpgradeProps {
  onClose: () => void;
  onAddUpgrade: () => void;
}

export function ScheduleUpgrade({ onClose, onAddUpgrade }: ScheduleUpgradeProps) {
  const [selectedServers, setSelectedServers] = useState<string[]>([]);
  const [serverOptions, setServerOptions] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    version: "",
    created_at: ""
  });

  const { fetchServers, createUpgrade } = useServerApi();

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

  const onCreateUpgrade = async () => {
    if (selectedServers.length === 0) {
      toast({ title: "Select at least one server", variant: "destructive" });
      return;
    }

    try {
      const payload = {
        ...formData,
        server_ids: selectedServers,
      };

      const newUpgrade = await createUpgrade(payload);
      onAddUpgrade();

      toast({
        title: "Upgrade Scheduled",
        description: "A new Upgrade has been successfully scheduled.",
        variant: "success",
      });

      onClose();
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: "Failed to schedule the Upgrade.",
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
        <Label htmlFor="version">Version</Label>
        <Input id="version" type="text" placeholder="version" onChange={handleChange} />
      </div>

      <div>
        <Label htmlFor="created_at">Upgrade Date</Label>
        <Input id="created_at" type="date" onChange={handleChange} />
      </div>

      <div className="flex justify-end space-x-2">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="button" onClick={onCreateUpgrade} className="bg-gradient-primary">
          Schedule Upgrade
        </Button>
      </div>
    </form>
  );
}
