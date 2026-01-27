import { useEffect, useState } from "react";
import {
  getServices,
  getStatus,
  startService,
  stopService
} from "../api/services";
import ServiceCard from "../components/ServiceCard";

export default function Dashboard() {
  const [services, setServices] = useState([]);
  const [statusMap, setStatusMap] = useState({});
  const [loadingMap, setLoadingMap] = useState({});

  useEffect(() => {
    async function load() {
      const svcObj = await getServices();
      const svcNames = Object.keys(svcObj);
      setServices(svcNames);

      const statuses = {};
      for (const name of svcNames) {
        statuses[name] = await getStatus(name);
      }
      setStatusMap(statuses);
    }

    load();
  }, []);

  // polling every 5 seconds
  useEffect(() => {
    if (services.length === 0) return;

    const interval = setInterval(() => {
      services.forEach(async (name) => {
        if (!loadingMap[name]) {
          const status = await getStatus(name);
          setStatusMap(prev => ({
            ...prev,
            [name]: status
          }));
        }
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [services, loadingMap]);

  const setLoading = (name, value) => {
    setLoadingMap(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const refreshStatus = async (name) => {
    const status = await getStatus(name);
    setStatusMap(prev => ({
      ...prev,
      [name]: status
    }));
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.heading}>VM Service Control</h1>

        {/* Summary Bar */}
        <div style={styles.summary}>
          <div>
            <div style={styles.summaryValue}>{services.length}</div>
            <div style={styles.summaryLabel}>Services</div>
          </div>
          <div>
            <div style={styles.summaryValue}>
              {Object.values(statusMap).filter(s => s === "active").length}
            </div>
            <div style={styles.summaryLabel}>Active</div>
          </div>
        </div>

        {/* Services Grid */}
        <div style={styles.servicesGrid}>
          {services.map(name => (
            <ServiceCard
              key={name}
              name={name}
              status={statusMap[name]}
              loading={loadingMap[name]}
              onStart={async () => {
                setLoading(name, true);
                await startService(name);
                setTimeout(async () => {
                  await refreshStatus(name);
                  setLoading(name, false);
                }, 800);
              }}
              onStop={async () => {
                setLoading(name, true);
                await stopService(name);
                setTimeout(async () => {
                  await refreshStatus(name);
                  setLoading(name, false);
                }, 800);
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
page: {
  minHeight: "100vh",
  background: "#1b1b1b",
  display: "flex",
  justifyContent: "center"
},

container: {
  width: "100%",
  maxWidth: "1400px",  
  padding: "40px",
}
,
 heading: {
  fontSize: "28px",
  marginBottom: "24px",
  fontWeight: "600",
  textAlign: "center"
},

summary: {
  display: "flex",
  gap: "48px",
  marginBottom: "36px",
  justifyContent: "center"
},
  summaryValue: {
    fontSize: "32px",
    fontWeight: "700"
  },
  summaryLabel: {
    fontSize: "14px",
    opacity: 0.7
  },
servicesGrid: {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
  gap: "32px",
  justifyItems: "center"   
}
};
