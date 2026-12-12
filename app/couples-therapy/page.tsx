import ServicePage, { serviceMetadata } from "../components/ServicePage";

export const metadata = serviceMetadata("couples-therapy");

export default function Page() {
  return <ServicePage slug="couples-therapy" />;
}
