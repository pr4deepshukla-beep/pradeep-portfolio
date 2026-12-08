export function getSiteUrl(): string | null {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.trim()}`
      : "");

  if (!configured) {
    return null;
  }

  return configured.replace(/\/+$/, "");
}

export function getMetadataBase(): URL {
  const siteUrl = getSiteUrl();
  return new URL(siteUrl ?? "http://localhost:3000");
}
