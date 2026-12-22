import Image from "next/image";
import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import { postAuthor, postReviewer } from "@/content/blog";
import { memberSlug } from "@/content/team";
import type { Person, Post } from "@/types/content";

/** Writer and reviewer with photos, same look as the post page hero. Each person links to their team page.
 *  Sits above a card's stretched link, so each link needs `relative z-10` to stay clickable. */
export function PostByline({ p, size = "sm", className = "" }: { p: Post; size?: "sm" | "md"; className?: string }) {
  const author = postAuthor(p);
  const reviewer = postReviewer(p);
  const md = size === "md";
  const person = (who: Person, label: string, verified = false) => (
    <Link href={`/team/${memberSlug(who.name)}`}
      className="group/person relative z-10 flex items-center gap-2 hover:text-brand-600">
      <Image src={who.photo} alt="" width={md ? 36 : 28} height={md ? 36 : 28}
        className={`${md ? "size-9" : "size-7"} shrink-0 rounded-full object-cover ring-2 ring-card`} />
      <span className="flex items-center gap-1.5">
        {verified && <BadgeCheck className={`${md ? "size-4" : "size-3.5"} shrink-0 text-brand-600`} aria-hidden />}
        <span>{label} <span className="font-semibold text-heading group-hover/person:text-brand-600 group-hover/person:underline underline-offset-2">{who.name}</span></span>
      </span>
    </Link>
  );
  return (
    <div className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-muted ${md ? "text-sm" : "text-xs"} ${className}`}>
      {person(author, "By")}
      {reviewer && person(reviewer, "Reviewed by", true)}
    </div>
  );
}
