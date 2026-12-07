import { LocationView, locationMetadata } from "@/features/locations/LocationView";

export const metadata = locationMetadata("digital-transformation-consultant");

export default function Page() {
  return <LocationView slug="digital-transformation-consultant" />;
}
