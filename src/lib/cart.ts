"use client";
import { useSyncExternalStore } from "react";
export type CartItem = { packaging: "packet" | "jar"; pack: "single" | "family" | "value"; quantity: number };
const KEY = "shadshuddhi-cart-v1";
const EMPTY: CartItem[] = [];
let rawCache: string | null = null;
let cache = EMPTY;
const listeners = new Set<() => void>();
export const itemKey = (item: CartItem) => `${item.packaging}:${item.pack}`;
export const packageCount = (item: CartItem) => item.quantity * ({single:1,family:3,value:6}[item.pack]);
export function normalize(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];
  const items = new Map<string, CartItem>();
  for (const x of value) {
    if (!x || !["packet","jar"].includes(x.packaging) || !["single","family","value"].includes(x.pack) || !Number.isInteger(x.quantity) || x.quantity < 1) continue;
    const item: CartItem = {packaging:x.packaging,pack:x.pack,quantity:Math.min(20,x.quantity)};
    const key = itemKey(item);
    item.quantity = Math.min(20,item.quantity+(items.get(key)?.quantity ?? 0));
    items.set(key,item);
  }
  return [...items.values()];
}
function snapshot() {
  try { const raw = localStorage.getItem(KEY); if (raw !== rawCache) { rawCache=raw; try { cache=normalize(JSON.parse(raw ?? "[]")); } catch { cache=EMPTY; } } } catch { /* memory fallback */ }
  return cache;
}
function subscribe(fn: () => void) {
  listeners.add(fn);
  const onStorage = (event: StorageEvent) => { if (event.key===KEY || event.key===null) fn(); };
  window.addEventListener("storage",onStorage);
  return () => {listeners.delete(fn);window.removeEventListener("storage",onStorage);};
}
export function useCart() { return useSyncExternalStore(subscribe,snapshot,()=>EMPTY); }
function save(items: CartItem[]) {
  cache=normalize(items);
  try { const raw=JSON.stringify(cache); localStorage.setItem(KEY,raw); rawCache=raw; } catch { /* session memory only */ }
  listeners.forEach(fn=>fn());
}
export function addItem(item: CartItem) { save([...snapshot(),item]); }
export function changeQuantity(key:string,quantity:number) { save(snapshot().map(x=>itemKey(x)===key?{...x,quantity}:x)); }
export function removeItem(key:string) { save(snapshot().filter(x=>itemKey(x)!==key)); }
