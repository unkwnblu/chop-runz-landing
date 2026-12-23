"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Role, Vehicle } from "@/lib/roles";
import { HONEYPOT_FIELD, type WaitlistResponse } from "@/lib/waitlist-types";

export type Values = {
  role: Role | "";
  firstName: string;
  email: string;
  phone: string;
  area: string;
  businessName: string;
  vehicle: Vehicle | "";
  consent: boolean;
};

export type Status =
  | "idle"
  | "checking"
  | "loading"
  | "success"
  | "exists"
  | "network_error"
  | "rate_limited"
  | "server_error";

type Errors = Partial<Record<string, string>>;

type Waitlist = {
  values: Values;
  errors: Errors;
  status: Status;
  setValue: <K extends keyof Values>(key: K, value: Values[K]) => void;
  /** Resolves with the errors found, so the form that was used can move focus. */
  submit: (honeypot: string, roleFallback?: string) => Promise<Errors>;
  chooseRole: (role: Role) => void;
  editAgain: () => void;
};

const EMPTY: Values = {
  role: "",
  firstName: "",
  email: "",
  phone: "",
  area: "",
  businessName: "",
  vehicle: "",
  consent: false,
};

const SOURCE_KEY = "chop-runz-source";
const TIMEOUT_MS = 20_000;

const Context = createContext<Waitlist | null>(null);

export function useWaitlist() {
  const value = useContext(Context);
  if (!value) throw new Error("useWaitlist must be used inside WaitlistProvider");
  return value;
}

/** utm_source from this visit's link, kept if the visitor opens another page first. */
function readSource(): string | null {
  const fromUrl = new URLSearchParams(window.location.search).get("utm_source");
  try {
    if (fromUrl) sessionStorage.setItem(SOURCE_KEY, fromUrl);
    return fromUrl ?? sessionStorage.getItem(SOURCE_KEY);
  } catch {
    return fromUrl; // storage can be blocked in in-app browsers
  }
}

/** Both forms on the page share this state, so nothing typed in one is lost in the other. */
export function WaitlistProvider({ children }: { children: ReactNode }) {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const busy = useRef(false);

  useEffect(() => {
    readSource();
  }, []);

  const setValue = useCallback<Waitlist["setValue"]>((key, value) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));
  }, []);

  const submit = useCallback<Waitlist["submit"]>(
    async (honeypot, roleFallback) => {
      if (busy.current) return {};
      busy.current = true;
      setStatus("checking");
      try {
        const entry = { ...values, role: values.role || roleFallback || "" };

        // Zod is loaded on demand so it does not slow down the first view.
        const { waitlistSchema, fieldErrors } = await import("@/lib/waitlist-schema");
        const checked = waitlistSchema.safeParse(entry);
        if (!checked.success) {
          const found = fieldErrors(checked.error);
          setErrors(found);
          setStatus("idle");
          return found;
        }

        setErrors({});
        setStatus("loading");
        const response = await fetch("/api/waitlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...entry, source: readSource(), [HONEYPOT_FIELD]: honeypot }),
          signal: AbortSignal.timeout(TIMEOUT_MS),
        });
        const result = (await response.json().catch(() => ({ status: "error" }))) as WaitlistResponse;

        switch (result.status) {
          case "joined":
            setStatus("success");
            return {};
          case "exists":
            setStatus("exists");
            return {};
          case "invalid":
            setErrors(result.fieldErrors);
            setStatus("idle");
            return result.fieldErrors;
          case "rate_limited":
            setStatus("rate_limited");
            return {};
          default:
            setStatus("server_error");
            return {};
        }
      } catch {
        // Offline, timed out, or the validation code could not be downloaded.
        setStatus("network_error");
        return {};
      } finally {
        busy.current = false;
      }
    },
    [values],
  );

  const chooseRole = useCallback(
    (role: Role) => {
      setValue("role", role);
      const target = document.getElementById("join-form");
      if (!target) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // Wait a frame so the step 2 fields are in place before measuring.
      requestAnimationFrame(() => {
        target.focus({ preventScroll: true });
        target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      });
    },
    [setValue],
  );

  const editAgain = useCallback(() => {
    setValues((v) => ({ ...v, email: "" }));
    setStatus("idle");
  }, []);

  const value = useMemo(
    () => ({ values, errors, status, setValue, submit, chooseRole, editAgain }),
    [values, errors, status, setValue, submit, chooseRole, editAgain],
  );

  return <Context value={value}>{children}</Context>;
}
