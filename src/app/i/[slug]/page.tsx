"use client";
import { useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { usePlanBySlug } from "@/lib/store";
import InvitationView from "@/components/invite/InvitationView";
import RsvpForm from "@/components/invite/RsvpForm";
import { rsvpClosed } from "@/components/invite/utils";

function Message({ title, body }: { title: string; body: string }) {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-paper px-5 py-12">
      <div className="w-full max-w-md rounded-card border border-line bg-card px-6 py-10 text-center shadow-sm">
        <p className="font-display text-3xl text-rose">Celebra</p>
        <h1 className="mt-5 font-display text-2xl text-ink">{title}</h1>
        <p className="mt-3 text-base leading-relaxed text-muted">{body}</p>
        <Link href="/" className="mt-7 inline-flex min-h-11 items-center justify-center rounded-full bg-rose px-6 text-sm font-semibold text-card transition-colors hover:bg-rose-dark">
          Visit Celebra
        </Link>
      </div>
    </main>
  );
}

export default function PublicInvitationPage() {
  const params = useParams<{ slug: string }>();
  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;
  const plan = usePlanBySlug(slug);
  const title = plan?.invitation.published ? plan.invitation.headline.trim() || plan.title : "";

  useEffect(() => {
    if (title) document.title = `${title} | Celebra`;
  }, [title]);

  if (plan === undefined) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-paper" aria-busy="true">
        <p className="font-display text-2xl text-rose motion-safe:animate-pulse">Opening your invitation</p>
      </main>
    );
  }

  if (plan === null) {
    return (
      <Message
        title="We could not find this invitation"
        body="The link may be mistyped, or the host may have removed it. Please check the link or ask the host to send it again."
      />
    );
  }

  if (!plan.invitation.published) {
    return <Message title="This invitation is not ready yet" body="The host has not published it. Please check back soon, or ask the host to send you the link once it is ready." />;
  }

  return (
    <main className="min-h-dvh bg-paper">
      <InvitationView plan={plan} rsvp={<RsvpForm slug={plan.slug} template={plan.invitation.template} closed={rsvpClosed(plan)} />} />
    </main>
  );
}
