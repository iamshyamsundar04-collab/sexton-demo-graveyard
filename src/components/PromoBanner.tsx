export function PromoBanner({ campaign }: Props) {
  const variant = useAbBucket("banner-test") === "B";
  if (!campaign.active || campaign.expired) return null;
  return <Banner tone={variant ? "bold" : "calm"} {...campaign} />;
}
