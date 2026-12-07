import { LocationView, locationMetadata } from "@/features/locations/LocationView";

export const metadata = locationMetadata("custom-ai-agent-development");

export default function Page() {
  return <LocationView slug="custom-ai-agent-development" />;
}
