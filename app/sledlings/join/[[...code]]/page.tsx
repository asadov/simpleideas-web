import { InvitePage, inviteMetadata, type InviteParams } from "../../Invite";

/* Room-code fallback: /sledlings/join/4826. See ../../Invite.tsx. */
export const metadata = inviteMetadata("join");

export default function SledlingsJoinPage({ params }: { params: InviteParams }) {
  return <InvitePage kind="join" params={params} />;
}
