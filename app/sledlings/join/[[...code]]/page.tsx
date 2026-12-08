import { RoomInvite, roomInviteMetadata } from "../../Invite";

/* Room-code fallback: /sledlings/join/4826. See ../../Invite.tsx. */
export const metadata = roomInviteMetadata;

export default function SledlingsJoinPage({ params }: { params: Promise<{ code?: string[] }> }) {
  return <RoomInvite params={params} />;
}
