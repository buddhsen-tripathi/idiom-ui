"use client";
import { useState } from "react";
import { type Member, MemberAccess } from "../../../registry/id/member-access";

const team: Member[] = [
  { id: "1", name: "Sana Park", email: "sana@example.com", role: "Owner", locked: true },
  { id: "2", name: "Alex Quinn", email: "alex@example.com", role: "Editor" },
  { id: "3", name: "Ben Diaz", email: "ben@example.com", role: "Viewer" },
];
export default function Example() {
  const [members, setMembers] = useState(team);
  return (
    <MemberAccess
      members={members}
      permissions={{
        Viewer: ["viewing"],
        Editor: ["viewing", "editing"],
        Admin: ["viewing", "editing", "invitations", "billing"],
      }}
      roles={["Admin", "Editor", "Viewer"]}
      onSave={(changes) => {
        setMembers((current) =>
          current.map((member) => {
            const change = changes.find((c) => c.id === member.id);
            return change ? { ...member, role: change.role } : member;
          }),
        );
      }}
    />
  );
}
