import { createFileRoute } from "@tanstack/react-router";
import { IdeShell } from "@/components/ide-shell";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <IdeShell />;
}
