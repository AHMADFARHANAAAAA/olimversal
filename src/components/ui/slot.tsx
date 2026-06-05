"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  type HTMLAttributes,
  type ReactElement,
} from "react";
import { cn } from "@/lib/utils";

/**
 * Minimal Slot: merges the given props onto its single child element so a
 * component like <Button asChild> can render an <a> while keeping its styles.
 */
export function Slot({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLElement>) {
  if (!isValidElement(children)) return null;
  const child = Children.only(children) as ReactElement<
    Record<string, unknown>
  >;
  const childProps = child.props as { className?: string };

  return cloneElement(child, {
    ...props,
    ...childProps,
    className: cn(className, childProps.className),
  });
}
