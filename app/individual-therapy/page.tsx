import ServicePage, { serviceMetadata } from "../components/ServicePage";

export const metadata = serviceMetadata("individual-therapy");

export default function Page() {
  return <ServicePage slug="individual-therapy" />;
}
