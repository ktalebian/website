"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ComponentProps } from "react";

type Props = Pick<
  ComponentProps<typeof Link>,
  "href" | "children" | "className" | "aria-label"
>;

// A short dwell avoids prefetching every tile the pointer crosses in the dock.
export default function SiteLink(props: Props) {
  const [interested, setInterested] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  function prepare() {
    if (interested || timer.current !== undefined) return;
    timer.current = window.setTimeout(() => setInterested(true), 100);
  }

  function cancel() {
    window.clearTimeout(timer.current);
    timer.current = undefined;
  }

  useEffect(() => cancel, []);

  return (
    <Link
      {...props}
      prefetch={interested ? null : false}
      onPointerMove={(event) => {
        if (event.pointerType === "mouse" && !event.buttons) prepare();
      }}
      onPointerLeave={cancel}
      onPointerDown={cancel}
      onFocus={(event) => {
        if (event.currentTarget.matches(":focus-visible")) prepare();
      }}
      onBlur={cancel}
      onClick={cancel}
    />
  );
}
