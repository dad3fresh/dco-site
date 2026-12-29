"use client";

import { useSyncExternalStore } from "react";

const time = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Denver",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

const subscribe = (tick: () => void) => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);
};

/** Denver time, to the second. Mono digits, so ticking never shifts layout. */
export default function DenverClock() {
  const now = useSyncExternalStore(
    subscribe,
    () => time.format(new Date()),
    () => "--:--:--",
  );
  return (
    <span>
      <span className="visually-hidden">Denver time </span>
      {now} MT
    </span>
  );
}
