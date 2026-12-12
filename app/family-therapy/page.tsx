import ServicePage, { serviceMetadata } from "../components/ServicePage";

export const metadata = serviceMetadata("family-therapy");

export default function Page() {
  return <ServicePage slug="family-therapy" />;
}
