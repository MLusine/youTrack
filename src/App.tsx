import React, { useEffect, useState } from "react";
import Toggle from "@jetbrains/ring-ui/components/toggle/toggle";
import Table from "@jetbrains/ring-ui/components/table/table";
import Header from "@jetbrains/ring-ui/components/header/header";
import LoaderInline from "@jetbrains/ring-ui/components/loader-inline/loader-inline";
import Selection from "@jetbrains/ring-ui/components/table/selection";
import "@jetbrains/ring-ui/components/global/global.css";
import { getProjects, loadFlags, saveFlag } from "./api";

interface ProjectRow {
  id: string;
  name: string;
  toggle: React.ReactElement;
}

const App = () => {
  const [projects, setProjects] = useState<ProjectRow[]>([]);
  const [flags, setFlags] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);
  const selection = new Selection<ProjectRow>();

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getProjects();
        const saved = loadFlags();
        const rows = data.map((p: { id: string; name: string }) => ({
          id: p.id,
          name: p.name,
          toggle: (
            <Toggle
              checked={!!saved[p.id]}
              onChange={() => handleToggle(p.id)}
            />
          ),
        }));
        setProjects(rows);
        setFlags(saved);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleToggle = (id: string) => {
    const newValue = !flags[id];
    const updated = { ...flags, [id]: newValue };
    setFlags(updated);
    saveFlag(id, newValue);
  };

  if (loading) return <LoaderInline />;

  const tableRows = projects.map((p) => ({
    ...p,
    toggle: (
      <Toggle checked={!!flags[p.id]} onChange={() => handleToggle(p.id)} />
    ),
  }));

  return (
    <div style={{ padding: 20 }}>
      <Header>Test Management Control Panel</Header>
      <div className="table-wrapper">
        <Table<ProjectRow>
          data={tableRows}
          columns={[
            { id: "name", title: "Project", getValue: (row) => row.name },
            { id: "toggle", title: "Enabled", getValue: (row) => row.toggle },
          ]}
          selection={selection}
        />
      </div>
    </div>
  );
};

export default App;
