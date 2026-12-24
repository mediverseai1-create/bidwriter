import { paymentLinks } from "./content";
export function nextPath() {
  const plan = new URLSearchParams(window.location.search).get("plan") ?? "";
  return paymentLinks[plan] ? `/checkout?plan=${plan}` : "/dashboard";
}
export const siteUrl = () => window.location.origin;
export const planQuery = () => window.location.search;
