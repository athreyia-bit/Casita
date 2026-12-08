"use client";

/**
 * Fixture labels as plain HTML over the canvas. Anchors inside the scene
 * register themselves; one projector moves every label to its anchor's
 * screen position each frame. (Lighter than a React root per label.)
 */

import { useFrame } from "@react-three/fiber";
import { createContext, useContext, useEffect, useMemo, useRef, useSyncExternalStore, type ReactNode } from "react";
import { Vector3, type Object3D } from "three";
import { useLighting } from "./state";

type Entry = { id: number; text: string; object: Object3D };

class LabelStore {
  private entries = new Map<number, Entry>();
  private list: Entry[] = [];
  private listeners = new Set<() => void>();
  private next = 1;
  els = new Map<number, HTMLSpanElement>();

  add(text: string, object: Object3D) {
    const id = this.next++;
    this.entries.set(id, { id, text, object });
    this.emit();
    return id;
  }
  remove(id: number) {
    this.entries.delete(id);
    this.emit();
  }
  all = () => this.list;
  subscribe = (fn: () => void) => {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  };
  private emit() {
    this.list = [...this.entries.values()];
    this.listeners.forEach((fn) => fn());
  }
}

const LabelContext = createContext<LabelStore | null>(null);
const useStore = () => {
  const s = useContext(LabelContext);
  if (!s) throw new Error("Labels must be used inside <LabelsProvider>");
  return s;
};

export function LabelsProvider({ children }: { children: ReactNode }) {
  const store = useMemo(() => new LabelStore(), []);
  return <LabelContext.Provider value={store}>{children}</LabelContext.Provider>;
}

/** The HTML layer the labels are drawn in; place it over the canvas. */
export function LabelOverlay() {
  const store = useStore();
  const entries = useSyncExternalStore(store.subscribe, store.all, store.all);
  const [state] = useLighting();
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" hidden={!state.labels} aria-hidden>
      {entries.map((e) => (
        <span
          key={e.id}
          ref={(el) => {
            if (el) store.els.set(e.id, el);
            else store.els.delete(e.id);
          }}
          className="absolute left-0 top-0 whitespace-nowrap rounded-full bg-paper/90 px-2.5 py-1 text-[11px] font-medium text-ink opacity-0 shadow"
        >
          {e.text}
        </span>
      ))}
    </div>
  );
}

/** A point in the scene that carries a label. Hidden with its parent group. */
export function LabelAnchor({ text, position = [0, 0, 0] }: { text: string; position?: [number, number, number] }) {
  const store = useStore();
  const ref = useRef<Object3D>(null);
  useEffect(() => {
    if (!ref.current) return;
    const id = store.add(text, ref.current);
    return () => store.remove(id);
  }, [store, text]);
  return <object3D ref={ref} position={position} />;
}

function shownInScene(o: Object3D | null): boolean {
  for (let n = o; n; n = n.parent) if (!n.visible) return false;
  return true;
}

const v = new Vector3();

/** Moves the labels to follow their anchors. Put one inside the canvas. */
export function LabelProjector() {
  const store = useStore();
  useFrame(({ camera, size }) => {
    for (const e of store.all()) {
      const el = store.els.get(e.id);
      if (!el) continue;
      e.object.getWorldPosition(v).project(camera);
      const onScreen = v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1 && shownInScene(e.object);
      el.style.opacity = onScreen ? "1" : "0";
      if (onScreen) el.style.transform = `translate(${((v.x + 1) / 2) * size.width}px, ${((1 - v.y) / 2) * size.height}px) translate(-50%, -50%)`;
    }
  });
  return null;
}
