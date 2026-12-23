"use client";

import Image from "next/image";
import { ROLES, ROLE_NAME, type Role } from "@/lib/roles";
import phone from "@/assets/brand/illustration-phone.svg";
import shop from "@/assets/brand/illustration-shop.svg";
import { ArrowIcon } from "./icons";
import { Rider } from "./illustrations";
import { useWaitlist } from "./waitlist-provider";

// Each role keeps its app colour: customer red, vendor yellow, rider charcoal.
const COPY: Record<Role, { line: string; look: string; art: React.ReactNode }> = {
  customer: {
    line: "Order from places you love and follow every step.",
    look: "on-red bg-pepper text-white",
    art: <Image src={phone} alt="" className="size-full" />,
  },
  vendor: {
    line: "Reach more customers and manage orders from one app.",
    look: "bg-plantain text-charcoal",
    art: <Image src={shop} alt="" className="size-full" />,
  },
  rider: {
    line: "Go online when you want and see what you earn.",
    look: "on-dark bg-charcoal text-white",
    art: <Rider on="dark" />,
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
          className={`role-block relative grid cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 px-5 py-6 text-left lg:-mr-4 lg:grid-cols-[1fr_1fr_auto_auto] lg:gap-x-10 lg:px-10 lg:pr-14 ${COPY[role].look}`}
        >
          <span className="text-3xl font-extrabold leading-tight tracking-[-0.03em] lg:text-[3.5rem]">
            {ROLE_NAME[role]}
          </span>
          <span className="size-20 lg:order-3 lg:size-44">{COPY[role].art}</span>
          <span className="col-span-2 max-w-[30ch] text-lg leading-normal lg:order-2 lg:col-span-1">
            {COPY[role].line}
          </span>
          <span className="col-span-2 flex items-center gap-2 font-semibold lg:order-4 lg:col-span-1">
            Join
            <span className="sr-only"> as a {ROLE_NAME[role].toLowerCase()}</span>
            <ArrowIcon className="role-arrow size-7" />
          </span>
        </button>
      ))}
    </div>
  );
}
