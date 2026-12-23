"use client";

import { ROLES, ROLE_NAME, type Role } from "@/lib/roles";
import { ArrowIcon } from "./icons";
import { useWaitlist } from "./waitlist-provider";

const COPY: Record<Role, { line: string; look: string }> = {
  customer: {
    line: "Order from places you love and follow every step.",
    look: "bg-plantain text-charcoal lg:py-14",
  },
  vendor: {
    line: "Reach more customers and manage orders from one app.",
    look: "on-dark bg-charcoal text-cream lg:py-10",
  },
  rider: {
    line: "Go online when you want and see what you earn.",
    look: "bg-white text-charcoal lg:py-10",
  },
};

export function RoleBlocks() {
  const { chooseRole } = useWaitlist();
  return (
    <div className="flex flex-col">
      {ROLES.map((role) => (
        <button
          key={role}
          type="button"
          onClick={() => chooseRole(role)}
          className={`role-block relative grid cursor-pointer gap-3 px-5 py-8 text-left lg:grid-cols-[1.1fr_1fr_auto] lg:items-center lg:gap-8 lg:px-10 ${COPY[role].look}`}
        >
          <span className="text-5xl font-extrabold leading-none tracking-[-0.05em] lg:text-8xl">
            {ROLE_NAME[role]}
          </span>
          <span className="max-w-[24ch] text-lg font-semibold leading-snug lg:text-2xl">{COPY[role].line}</span>
          <span className="flex items-center gap-2 font-extrabold">
            Join
            <span className="sr-only"> as a {ROLE_NAME[role].toLowerCase()}</span>
            <ArrowIcon className="role-arrow size-7" />
          </span>
        </button>
      ))}
    </div>
  );
}
