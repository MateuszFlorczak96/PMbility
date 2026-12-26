import { SiteDocument } from "@/components/SiteDocument";
import { siteMetadata } from "@/lib/site";
export const metadata = siteMetadata;
export default function Layout({ children }: { children: React.ReactNode }) { return <SiteDocument locale="en">{children}</SiteDocument>; }
