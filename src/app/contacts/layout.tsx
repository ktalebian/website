import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import { currentRoleLabel } from "@/lib/profile";

export const metadata = pageMetadata({
  title: "Contact and Professional Profiles",
  description: `Contact Kousha Talebian, ${currentRoleLabel}, based in Vancouver, BC. Find his email, phone number, LinkedIn, GitHub and résumé.`,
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
