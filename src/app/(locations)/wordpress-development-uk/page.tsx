import { LocationView, locationMetadata } from "@/features/locations/LocationView";

export const metadata = locationMetadata("wordpress-development-uk");

export default function Page() {
  return <LocationView slug="wordpress-development-uk" />;
}
