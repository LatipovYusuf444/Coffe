"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export const MAX_COMPARE = 2;
const STORAGE_KEY = "asia-scotch-compare";

interface CompareState {
  ids: string[];
  has: (id: string) => boolean;
  toggle: (id: string) => void;
  /** Put a product into a given slot (used by the pickers inside the comparison). */
  setSlot: (slot: number, id: string) => void;
  clear: () => void;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  /** Bumps when adding a product pushed out the oldest one. */
  replacedAt: number;
}

const Ctx = createContext<CompareState | null>(null);

/** Pure reducer for toggling (unit tested): adding a third drops the oldest. */
export function toggleCompare(
  ids: string[],
  id: string,
): { ids: string[]; replaced: boolean } {
  if (ids.includes(id))
    return { ids: ids.filter((x) => x !== id), replaced: false };
  if (ids.length < MAX_COMPARE) return { ids: [...ids, id], replaced: false };
  return { ids: [...ids.slice(1), id], replaced: true };
}

export function CompareProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [isOpen, setOpen] = useState(false);
  const [replacedAt, setReplacedAt] = useState(0);

  // Restore the selection for this tab (sessionStorage may be unavailable).
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "[]");
      if (Array.isArray(saved))
        // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from storage
        setIds(
          saved
            .filter((x): x is string => typeof x === "string")
            .slice(0, MAX_COMPARE),
        );
    } catch {}
  }, []);
  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {}
  }, [ids]);

  const toggle = useCallback((id: string) => {
    setIds((prev) => {
      const r = toggleCompare(prev, id);
      if (r.replaced) setReplacedAt(Date.now());
      return r.ids;
    });
  }, []);
  const setSlot = useCallback((slot: number, id: string) => {
    setIds((prev) => {
      const next = [...prev];
      const at = next.indexOf(id);
      if (at === slot) return prev;
      const current = next[slot];
      if (at >= 0) {
        // Already compared in the other slot: swap the two.
        if (current) next[at] = current;
        else next.splice(at, 1);
      }
      if (slot < next.length) next[slot] = id;
      else next.push(id);
      return next.slice(0, MAX_COMPARE);
    });
  }, []);

  const value = useMemo<CompareState>(
    () => ({
      ids,
      has: (id) => ids.includes(id),
      toggle,
      setSlot,
      clear: () => {
        setIds([]);
        setOpen(false);
      },
      isOpen,
      open: () => setOpen(true),
      close: () => setOpen(false),
      replacedAt,
    }),
    [ids, toggle, setSlot, isOpen, replacedAt],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCompare() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCompare must be used inside CompareProvider");
  return c;
}
