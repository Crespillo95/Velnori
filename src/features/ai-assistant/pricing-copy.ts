type CommercialOffer = {
  fit: string;
  setup: string;
  monthly: string;
  monthlyIncludes: string;
  nextStep?: string;
};

function withPeriod(value: string) {
  const trimmed = value.trim();

  if (!trimmed) {
    return "";
  }

  return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

export function composeCommercialOffer(offer: CommercialOffer) {
  return [offer.fit, offer.setup, offer.monthly, offer.monthlyIncludes, offer.nextStep]
    .filter(Boolean)
    .map((value) => withPeriod(value as string))
    .join(" ");
}
