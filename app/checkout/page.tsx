"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase";
import { paymentLinks } from "@/lib/content";
export default function Checkout() {
  const [msg, setMsg] = useState("Preparing secure checkout.");
  useEffect(() => {
    const plan = new URLSearchParams(window.location.search).get("plan") ?? "";
    const link = paymentLinks[plan];
    if (!link) return window.location.replace("/pricing");
    const sb = supabaseBrowser();
    if (!sb) return setMsg("Checkout is temporarily unavailable. Please try again shortly.");
    sb.auth.getSession().then(({ data }) => {
      const u = data.session?.user;
      if (!u) return window.location.replace(`/signup?plan=${plan}`);
      const q = new URLSearchParams({ client_reference_id: u.id, prefilled_email: u.email ?? "" });
      window.location.replace(`${link}?${q}`);
    });
  }, []);
  return <p className="mx-auto max-w-md py-32 px-6 text-center text-lg">{msg}</p>;
}
