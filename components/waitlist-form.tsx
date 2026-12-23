"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ROLES, ROLE_ACTION, VEHICLES, VEHICLE_NAME, type Role } from "@/lib/roles";
import { HONEYPOT_FIELD } from "@/lib/waitlist-types";
import { AlertIcon } from "./icons";
import { Receipt, Tick } from "./receipt";
import { useWaitlist, type Status } from "./waitlist-provider";

const BUTTON_TEXT: Partial<Record<Status, string>> = {
  checking: "Checking your details",
  loading: "Adding you to the list",
};

const PROBLEM: Partial<Record<Status, string>> = {
  network_error:
    "We couldn't reach Chop Runz. Check your connection and tap the button again. Your details are still here.",
  server_error:
    "Something went wrong on our side and you were not added. Please try again shortly. Your details are still here.",
  rate_limited: "Too many tries from this network. Wait a few minutes, then try again. Your details are still here.",
};

/** Order in which focus looks for the first problem. */
const FIELD_ORDER = ["role", "firstName", "businessName", "email", "phone", "area", "vehicle", "consent"];

function ErrorText({ id, children }: { id: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-sm font-semibold text-error">
      <AlertIcon className="mt-px size-4.5 shrink-0" />
      <span>{children}</span>
    </p>
  );
}

/**
 * The hero form opens only when it is used itself. If the visitor uses the final
 * form instead, the hero keeps its height so the page does not jump.
 */
export function WaitlistForm({ placement }: { placement: "hero" | "final" }) {
  const hero = placement === "hero";
  const [opened, setOpened] = useState(false);
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const usedHere = useRef(false);
  const { values, errors, status, setValue, submit } = useWaitlist();

  const busy = status === "checking" || status === "loading";
  const done = status === "success" || status === "exists";
  const problem = PROBLEM[status];

  // A visitor on a slow network can pick a role before React is ready. Keep that choice.
  useEffect(() => {
    const picked = formRef.current?.querySelector<HTMLInputElement>("input[data-role]:checked");
    if (!picked) return;
    setValue("role", picked.value as Role);
    setOpened(true);
  }, [setValue]);

  useEffect(() => {
    if (done && usedHere.current) doneRef.current?.focus();
  }, [done]);

  if (done && hero && !opened) {
    return (
      <div className="on-light flex min-h-[184px] items-center gap-4 border-2 border-charcoal bg-white p-5">
        <Tick />
        <p className="text-2xl font-extrabold leading-none tracking-tight">You&apos;re on the list</p>
      </div>
    );
  }
  if (done) return <Receipt headingRef={doneRef} hero={hero} />;

  async function send() {
    const form = formRef.current;
    if (!form) return;
    usedHere.current = true;
    if (values.role) setOpened(true);
    const honeypot = form.querySelector<HTMLInputElement>(`[name="${HONEYPOT_FIELD}"]`)?.value ?? "";
    const role = form.querySelector<HTMLInputElement>("input[data-role]:checked")?.value;
    const found = await submit(honeypot, role);
    const first = FIELD_ORDER.find((key) => found[key]);
    if (first) form.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
  }

  const id = (name: string) => `${uid}-${name}`;
  const describe = (name: string, hint?: boolean) =>
    [errors[name] && id(`${name}-error`), hint && id(`${name}-hint`)].filter(Boolean).join(" ") || undefined;

  const textField = (
    name: "firstName" | "email" | "phone" | "area" | "businessName",
    label: string,
    props: React.ComponentProps<"input">,
    hint?: string,
  ) => (
    <div>
      <label htmlFor={id(name)} className="mb-1 flex items-baseline justify-between gap-2 text-sm font-bold">
        {label}
        {hint && (
          <span id={id(`${name}-hint`)} className="font-medium text-muted">
            {hint}
          </span>
        )}
      </label>
      <input
        {...props}
        id={id(name)}
        data-field={name}
        className="field"
        value={values[name]}
        onChange={(e) => setValue(name, e.target.value)}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={describe(name, Boolean(hint))}
      />
      <ErrorText id={id(`${name}-error`)}>{errors[name]}</ErrorText>
    </div>
  );

  return (
    <form
      ref={formRef}
      noValidate
      // React queues a submit made before the page is ready and replays it through this action.
      action={() => void send()}
      onSubmit={(e) => {
        e.preventDefault();
        void send();
      }}
      aria-label={hero ? "Join the waitlist" : "Join the waitlist, end of page"}
      className={`on-light relative bg-white p-4 text-charcoal sm:p-6 ${hero ? "border-2 border-charcoal" : ""}`}
    >
      {!hero && <h3 className="mb-5 text-3xl">Join the waitlist</h3>}

      <fieldset aria-describedby={describe("role")}>
        <legend className="mb-2 text-base font-extrabold tracking-tight">I want to...</legend>
        <div className="grid grid-cols-3 gap-2">
          {ROLES.map((role, i) => (
            <label key={role} className="choice">
              <input
                type="radio"
                name={id("role")}
                value={role}
                data-role
                data-field={i === 0 ? "role" : undefined}
                className="sr-only"
                checked={values.role === role}
                onChange={() => {
                  setValue("role", role);
                  setOpened(true);
                }}
              />
              {ROLE_ACTION[role]}
            </label>
          ))}
        </div>
        <ErrorText id={id("role-error")}>{errors.role}</ErrorText>
      </fieldset>

      {values.role && (opened || !hero) && (
        <fieldset className="mt-5 grid gap-4">
          <legend className="mb-3 text-base font-extrabold tracking-tight">Your details</legend>
          {textField("firstName", "First name", { type: "text", autoComplete: "given-name", maxLength: 60 })}
          {values.role === "vendor" &&
            textField("businessName", "Business name", {
              type: "text",
              autoComplete: "organization",
              maxLength: 120,
            })}
          {textField("email", "Email", {
            type: "email",
            inputMode: "email",
            autoComplete: "email",
            autoCapitalize: "none",
            spellCheck: false,
            maxLength: 254,
          })}
          {textField(
            "phone",
            "Phone (optional)",
            { type: "tel", inputMode: "tel", autoComplete: "tel", maxLength: 24 },
            "e.g. 0803 123 4567",
          )}
          {textField("area", "Area or city", { type: "text", autoComplete: "address-level2", maxLength: 80 })}

          {values.role === "rider" && (
            <fieldset aria-describedby={describe("vehicle")}>
              <legend className="mb-1 text-sm font-bold">Vehicle</legend>
              <div className="grid grid-cols-3 gap-2">
                {VEHICLES.map((vehicle, i) => (
                  <label key={vehicle} className="choice">
                    <input
                      type="radio"
                      name={id("vehicle")}
                      value={vehicle}
                      data-field={i === 0 ? "vehicle" : undefined}
                      className="sr-only"
                      checked={values.vehicle === vehicle}
                      onChange={() => setValue("vehicle", vehicle)}
                    />
                    {VEHICLE_NAME[vehicle]}
                  </label>
                ))}
              </div>
              <ErrorText id={id("vehicle-error")}>{errors.vehicle}</ErrorText>
            </fieldset>
          )}

          <div>
            <label className="flex min-h-12 cursor-pointer items-center gap-3 text-[0.9375rem] font-semibold leading-snug">
              <input
                type="checkbox"
                data-field="consent"
                className="size-6 shrink-0 accent-charcoal"
                checked={values.consent}
                onChange={(e) => setValue("consent", e.target.checked)}
                aria-invalid={errors.consent ? true : undefined}
                aria-describedby={describe("consent")}
              />
              Chop Runz can contact me about the launch.
            </label>
            <ErrorText id={id("consent-error")}>{errors.consent}</ErrorText>
          </div>
        </fieldset>
      )}

      <div className="honeypot" aria-hidden="true">
        <label>
          Leave this blank
          <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div aria-live="polite">
        {problem && (
          <p className="mt-4 flex items-start gap-2 border-2 border-error p-3 text-sm font-semibold text-error">
            <AlertIcon className="mt-px size-5 shrink-0" />
            <span>{problem}</span>
          </p>
        )}
      </div>

      <button type="submit" aria-disabled={busy} className="btn btn-primary mt-3 w-full text-lg">
        {busy && <span className="spinner" aria-hidden />}
        <span aria-live="polite">{BUTTON_TEXT[status] ?? "Join the waitlist"}</span>
      </button>
    </form>
  );
}
