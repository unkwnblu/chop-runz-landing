import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { Placeholder } from "@/components/placeholder";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What the Chop Runz waitlist collects and why.",
  alternates: { canonical: "/privacy" },
};

const h2 = "card-title mt-10 text-2xl";
const p = "mt-3 text-lg leading-normal";

export default function Privacy() {
  const email = site.contactEmail ?? <Placeholder>Add contact email</Placeholder>;
  return (
    <>
      <main className="mx-auto max-w-2xl px-4 pb-20 pt-4 sm:px-8">
        <Link href="/" className="inline-flex min-h-12 items-center" aria-label="Chop Runz home">
          <Logo />
        </Link>
        <h1 className="mt-8 text-[2.5rem] sm:text-[3.5rem]">Waitlist privacy</h1>
        <p className={p}>
          <Placeholder>Draft. Have this page reviewed before launch</Placeholder>
        </p>

        <h2 className={h2}>Who holds your details</h2>
        <p className={p}>{site.legalName ?? <Placeholder>Add registered business name</Placeholder>}, trading as Chop Runz.</p>

        <h2 className={h2}>What we collect</h2>
        <p className={p}>
          How you want to join, your first name, email, area or city, and your phone number if you give one. Vendors also
          give a business name, and riders a vehicle type. We record when you agreed to be contacted and which link
          brought you here, such as Instagram.
        </p>
        <p className={p}>
          To stop spam, we turn your IP address into a scrambled code. Old codes are cleared after a day, the next time
          somebody uses the form.
        </p>

        <h2 className={h2}>Why we collect it</h2>
        <p className={p}>To contact you about the Chop Runz launch. You agree to this when you tick the box on the form.</p>

        <h2 className={h2}>Who can see it</h2>
        <p className={p}>
          The Chop Runz team, and the companies that host our website and database.{" "}
          <Placeholder>Confirm hosting providers and region</Placeholder>
        </p>

        <h2 className={h2}>How long we keep it</h2>
        <p className={p}>
          <Placeholder>Add how long you keep waitlist details</Placeholder>
        </p>

        <h2 className={h2}>Your choices</h2>
        <p className={p}>
          You can ask to see, correct or delete your details, or change your mind about being contacted. Write to {email}.
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
