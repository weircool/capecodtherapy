import ServicePage, { serviceMetadata } from "../components/ServicePage";

export const metadata = serviceMetadata("child-therapy");

export default function Page() {
  return <ServicePage slug="child-therapy" />;
}
