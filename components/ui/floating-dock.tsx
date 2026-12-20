"use client";

import React, { useRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import {
  motion,
  MotionValue,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import type { MotionProps } from "motion/react";

import { cn } from "@/lib/utils";

export interface DockProps extends VariantProps<typeof dockVariants> {
  className?: string;
  separatorAfter?: number;
  direction?: "top" | "middle" | "bottom";
  iconSize?: number;
  iconMagnification?: number;
  iconDistance?: number;
  disableMagnification?: boolean;
  children: React.ReactNode;
}

const dockVariants = cva(
  "mx-auto flex h-[58px] sm:h-[72px] w-max justify-center gap-2 rounded-xl border border-[#E5E5E5] bg-[#FAFAFA]/60 backdrop-blur-xl md:px-4",
);

const Dock = React.forwardRef<HTMLDivElement, DockProps>(
  (
    {
      className,
      children,
      separatorAfter,
      direction = "middle",
      iconSize,
      iconMagnification,
      iconDistance,
      disableMagnification,
      ...props
    },
    ref,
  ) => {
    const mouseX = useMotionValue(Infinity);

    const renderChildren = () => {
      let dockIconIndex = 0;
      return React.Children.map(children, (child) => {
        if (
          React.isValidElement(child) &&
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (child as any).type === DockIcon
        ) {
          const hasSeparator =
            separatorAfter !== undefined && dockIconIndex === separatorAfter - 1;

          const element = child as React.ReactElement<DockIconProps>;
          const cloned = React.cloneElement(element, {
            ...element.props,
            mouseX: mouseX,
            size: element.props.size ?? iconSize,
            magnification: element.props.magnification ?? iconMagnification,
            distance: element.props.distance ?? iconDistance,
            disableMagnification:
              element.props.disableMagnification ?? disableMagnification,
          });

          dockIconIndex++;

          return (
            <React.Fragment key={dockIconIndex}>
              {hasSeparator && (
                <div
                  className="w-[2.5px] h-10 bg-[#DDDDDD]/40 dark:bg-[#989A9D]/40 mx-2"
                />
              )}
              {cloned}
            </React.Fragment>
          );
        }
        return child;
      });
    };

    return (
      <motion.div
        ref={ref}
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        {...props}
        className={cn(
          dockVariants({ className }),
          {
            "items-start": direction === "top",
            "items-center": direction === "middle",
            "items-end": direction === "bottom",
          },
        )}
      >
        {renderChildren()}
      </motion.div>
    );
  },
);

Dock.displayName = "Dock";

export interface DockIconProps extends Omit<
  MotionProps & React.HTMLAttributes<HTMLAnchorElement>,
  "children"
> {
  size?: number;
  magnification?: number;
  disableMagnification?: boolean;
  distance?: number;
  mouseX?: MotionValue<number>;
  className?: string;
  children?: React.ReactNode;
  href?: string;
  title?: string;
  target?: string;
}

const DEFAULT_SIZE = 40;
const DEFAULT_MAGNIFICATION = 60;
const DEFAULT_DISTANCE = 140;
const DEFAULT_DISABLE_MAGNIFICATION = false;

const DockIcon = ({
  size = DEFAULT_SIZE,
  magnification = DEFAULT_MAGNIFICATION,
  disableMagnification = DEFAULT_DISABLE_MAGNIFICATION,
  distance = DEFAULT_DISTANCE,
  mouseX,
  className,
  children,
  href,
  title,
  ...props
}: DockIconProps) => {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const padding = Math.max(6, size * 0.2);
  const defaultMouseX = useMotionValue(Infinity);

  const distanceCalc = useTransform(mouseX ?? defaultMouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const targetSize = disableMagnification ? size : magnification;

  const sizeTransform = useTransform(
    distanceCalc,
    [-distance, 0, distance],
    [size, targetSize, size],
  );

  const scaleSize = useSpring(sizeTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  return (
    <motion.a
      href={href}
      ref={ref}
      style={{ width: scaleSize, height: scaleSize, padding }}
      className={cn(
        "flex aspect-square cursor-pointer items-center justify-center rounded-full transition-colors duration-200",
        "hover:bg-[#DDDDDD]",
        className,
      )}
      {...props}
      aria-label={title}
    >
      <div>{children}</div>
    </motion.a>
  );
};

DockIcon.displayName = "DockIcon";

export { Dock, DockIcon, dockVariants };
