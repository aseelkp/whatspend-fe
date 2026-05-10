import { createFileRoute } from "@tanstack/react-router";

function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="text-muted-foreground mt-1">Your spending overview</p>
    </div>
  );
}

export const Route = createFileRoute("/dashboard/")({
  component: Dashboard,
});
