import Image from "next/image";
import logo from "@/assets/photos/logo.png";

export function Logo({ className = "h-10" }: { className?: string }) {
  return <Image src={logo} alt="WalkNRun" className={`${className} w-auto`} />;
}
