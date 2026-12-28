/** The address of the site, without a slash at the end. */
export const siteUrl = withScheme(process.env.NEXT_PUBLIC_SITE_URL ?? "") || "http://localhost:3000";

/** The address may be set as "my-site.vercel.app", without https. */
function withScheme(address: string) {
  const bare = address.trim().replace(/\/+$/, "");
  return !bare || /^https?:\/\//.test(bare) ? bare : `https://${bare}`;
}
