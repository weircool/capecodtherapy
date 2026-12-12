import ServicePage from "@/app/components/ServicePage";
import { pageMetadata } from "@/lib/content";

export const generateMetadata = () => pageMetadata("/couples-therapy");

export default function Page() {
  return <ServicePage slug="couples-therapy" />;
}
