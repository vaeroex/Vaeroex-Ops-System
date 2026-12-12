import { publicPageMetadata } from "@/lib/seo/public-seo";
import { LegalDocumentPage } from "@/components/legal/LegalDocumentPage";

export const metadata = publicPageMetadata({ title: "Sensitive Data Policy | Vaeroex", description: "How Vaeroex handles confidential research and which regulated or sensitive personal data customers must exclude.", path: "/sensitive-data-policy" });

export default function SensitiveDataPolicyPage() {
  return <LegalDocumentPage documentId="sensitive-data-policy" />;
}
