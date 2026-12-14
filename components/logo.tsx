import Image from "next/image";
import logo from "@/assets/photos/logo.png";
import logoWhite from "@/assets/photos/logo-white.png";

export function Logo({
  className = "h-10",
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  return (
    <Image
      src={variant === "light" ? logoWhite : logo}
      alt="WalkNRun"
      className={`${className} w-auto`}
    />
  );
}
