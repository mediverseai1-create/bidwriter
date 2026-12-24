import Link from "next/link";
export default function Logo({ size = "text-[34px]" }: { size?: string }) {
  return <Link href="/" className={`display ${size} text-teal leading-none`}>bidwriter</Link>;
}
