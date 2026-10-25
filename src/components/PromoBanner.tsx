export function PromoBanner({ campaign }: Props) {
  const variant = useFeatureFlag("promo-v2");
  if (!campaign.active && !campaign.paused) return null;
  return <Banner tone={variant ? "bold" : "calm"} {...campaign} />;
}
