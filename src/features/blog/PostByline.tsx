import Link from "next/link";
import { postAuthor, postReviewer } from "@/content/blog";
import { memberSlug } from "@/content/team";
import type { Person, Post } from "@/types/content";

/** "By Babar Ali · Reviewed by Ali Raza" with each name linking to the person's team page.
 *  Sits above a card's stretched link, so it needs `relative z-10` to stay clickable. */
export function PostByline({ p, className = "" }: { p: Post; className?: string }) {
  const author = postAuthor(p);
  const reviewer = postReviewer(p);
  const name = (person: Person) => (
    <Link href={`/team/${memberSlug(person.name)}`}
      className="relative z-10 font-semibold text-heading underline-offset-2 hover:text-brand-600 hover:underline">
      {person.name}
    </Link>
  );
  return (
    <p className={`text-muted ${className || "text-xs"}`}>
      By {name(author)}
      {reviewer && <> · Reviewed by {name(reviewer)}</>}
    </p>
  );
}
