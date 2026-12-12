import ServicePage from "@/app/components/ServicePage";
import { pageMetadata } from "@/lib/content";

export const generateMetadata = () => pageMetadata("/child-therapy");

export default function Page() {
  return <ServicePage slug="child-therapy" />;
}
