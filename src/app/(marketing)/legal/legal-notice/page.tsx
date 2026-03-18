import { permanentRedirect } from "next/navigation";

import { legalRoutes } from "@/lib/legal/config";

export default function LegacyLegalNoticePage() {
  permanentRedirect(legalRoutes.legalNotice);
}
