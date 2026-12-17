import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact and Professional Profiles",
  description:
    "Contact Kousha Talebian, a principal engineer in Vancouver, BC. Find his email, phone number, LinkedIn profile, GitHub projects and résumé.",
  path: "/contacts",
});

export default function ContactsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Breadcrumbs name="Contact" path="/contacts" />
      {children}
    </>
  );
}
