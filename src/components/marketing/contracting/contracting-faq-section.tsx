import { FaqList } from "@/components/marketing/faq-list";
import type { ContractingFaqItem } from "@/lib/marketing/contracting";

export function ContractingFaqSection({ faqs }: { faqs: ContractingFaqItem[] }) {
  return <FaqList faqs={faqs} />;
}
