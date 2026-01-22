import { useEffect, useState } from "react";
import {
    getServices,
    getStatus,
    startService,
    stopService
} from "../api/services";
import ServiceCard from "../components/ServiceCard";

export default function Dashboard() {

    console.log("Rendering Dashboard");
  const [services, setServices] = useState([]);
  const [statusMap, setStatusMap] = useState({});

  useEffect(() => {
    async function load() {
      const svc = await getServices();

      console.log("Fetched services:", svc);
      setServices(Object.keys(svc));

      for (let name of Object.keys(svc)) {
        const res = await getStatus(name);
        setStatusMap(prev => ({ ...prev, [name]: res.status }));
      }
    }
    load();
  }, []);

  const refreshStatus = async (name) => {
    const res = await getStatus(name);
    setStatusMap(prev => ({ ...prev, [name]: res.status }));
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>VM Service Control</h2>

      <div style={{ display: "flex", gap: 20 }}>
        {services.map(name => (
          <ServiceCard
            key={name}
            name={name}
            status={statusMap[name]}
            onStart={async () => {
              await startService(name);
              refreshStatus(name);
            }}
            onStop={async () => {
              await stopService(name);
              refreshStatus(name);
            }}
          />
        ))}
      </div>
    </div>
  );
}
