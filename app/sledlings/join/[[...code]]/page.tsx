import { RoomInvite, roomInviteMetadata } from "../../Invite";
import { readPolicyLang, type SearchParams } from "../../LegalDoc";

type Props = { params: Promise<{ code?: string[] }>; searchParams: SearchParams };

export async function generateMetadata({ searchParams }: Props) {
  return roomInviteMetadata(await readPolicyLang(searchParams));
}

export default function SledlingsJoinPage(props: Props) {
  return <RoomInvite {...props} />;
}
