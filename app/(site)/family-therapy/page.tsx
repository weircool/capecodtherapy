import ServicePage from "@/app/components/ServicePage";
import { pageMetadata } from "@/lib/content";

export const generateMetadata = () => pageMetadata("/family-therapy");

export default function Page() {
  return <ServicePage slug="family-therapy" />;
}
