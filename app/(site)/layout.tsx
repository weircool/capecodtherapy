import Attribution from "@/app/components/Attribution";
import SiteFooter from "@/app/components/SiteFooter";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Attribution />
      {children}
      <SiteFooter />
    </>
  );
}
