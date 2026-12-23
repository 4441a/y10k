import { createFileRoute } from "@tanstack/react-router";
import { View } from "@/wsa/View";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <View />;
}
