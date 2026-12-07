import { LocationView, locationMetadata } from "@/features/locations/LocationView";

export const metadata = locationMetadata("whatsapp-automation-uk");

export default function Page() {
  return <LocationView slug="whatsapp-automation-uk" />;
}
