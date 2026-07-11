import Image from "next/image";
import { site } from "@/site.config";

export function Logo({ withWordmark = true }: { withWordmark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <Image
        src="/logo.png"
        alt={`${site.name} logo`}
        width={36}
        height={36}
        className="h-9 w-9 rounded-lg ring-1 ring-ink/5"
        priority
      />
      {withWordmark && (
        <span className="text-lg font-extrabold tracking-tight text-ink">
          Thanni<span className="text-brand-500">Can</span>
        </span>
      )}
    </span>
  );
}
