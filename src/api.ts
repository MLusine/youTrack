export async function getProjects() {
  const res = await fetch('/projects.json'); // ✅ fetch from public folder
  if (!res.ok) {
    throw new Error(`Failed to load projects: ${res.status}`);
  }
  return res.json(); 
}

export function loadFlags(): Record<string, boolean> {
  const saved = localStorage.getItem('projectFlags');
  return saved ? JSON.parse(saved) : {};
}

export function saveFlag(id: string, value: boolean) {
  const flags = loadFlags();
  localStorage.setItem('projectFlags', JSON.stringify({ ...flags, [id]: value }));
}
