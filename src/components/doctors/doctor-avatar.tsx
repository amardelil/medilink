import Image from "next/image";
import { avatarUrl } from "@/lib/avatar";
import { cn } from "@/lib/utils";

type DoctorAvatarProps = { seed: string; size?: number; className?: string };

export function DoctorAvatar({ seed, size = 96, className }: DoctorAvatarProps) {
  return (
    <Image
      src={avatarUrl(seed)} alt="" width={size} height={size} unoptimized
      className={cn("rounded-full bg-primary-soft", className)}
    />
  );
}