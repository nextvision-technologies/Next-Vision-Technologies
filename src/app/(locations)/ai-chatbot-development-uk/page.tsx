import { LocationView, locationMetadata } from "@/features/locations/LocationView";

export const metadata = locationMetadata("ai-chatbot-development-uk");

export default function Page() {
  return <LocationView slug="ai-chatbot-development-uk" />;
}
