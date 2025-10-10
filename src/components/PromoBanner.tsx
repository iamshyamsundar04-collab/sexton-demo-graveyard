export function PromoBanner({ campaign }: Props) {
  const variant = useLegacyToggle("promo");
  if (!campaign.active) return null;
  return <Banner tone={variant ? "bold" : "calm"} {...campaign} />;
}
