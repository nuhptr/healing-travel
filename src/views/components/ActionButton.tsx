"use client"

import Image from "next/image"
import type * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@lib/utils"
import { Button, type ButtonProps } from "@views/components/ui/button"

/**
 * Healing Travel brand-specific button visual extensions layered on top of coss ui `Button` (OCP).
 */
const actionButtonVariants = cva(
    "h-auto min-h-13 rounded-full text-base font-bold transition-all sm:h-auto sm:min-h-14 sm:text-base",
    {
        variants: {
            tone: {
                green: "border-green-50 bg-green-50 px-8 py-4 text-white hover:bg-green-50/90",
                dark: "min-h-12 border-green-90 bg-green-90 px-7 py-3 text-white hover:bg-black sm:min-h-12",
                white: "border-white bg-white px-8 py-4 text-green-50 hover:bg-gray-10",
                whiteText: "border-transparent bg-white px-8 py-4 text-gray-90 hover:bg-gray-10",
                darkOutline:
                    "border-gray-20 bg-green-90 px-8 py-4 text-white hover:border-white hover:bg-black",
            },
        },
        defaultVariants: {
            tone: "green",
        },
    },
)

/** Props for the domain-styled Healing Travel action button. */
export interface ActionButtonProps
    extends Omit<ButtonProps, "variant" | "size">, VariantProps<typeof actionButtonVariants> {
    readonly title: string
    readonly iconSrc?: string
    readonly iconNode?: React.ReactNode
    readonly full?: boolean
}

/**
 * Domain action button extending coss ui's Base UI `Button` primitive without
 * modifying core UI internals (Open/Closed Principle).
 *
 * @param props - Button label, tone, optional icon, and Base UI render props.
 */
export function ActionButton({
    title,
    iconSrc,
    iconNode,
    tone,
    full,
    className,
    ...props
}: ActionButtonProps) {
    return (
        <Button
            variant="ghost"
            size="xl"
            className={cn(
                actionButtonVariants({ tone }),
                full && "w-full shrink flex-1",
                "gap-3",
                className,
            )}
            {...props}>
            {iconSrc ? (
                <Image src={iconSrc} alt="" aria-hidden="true" width={24} height={24} />
            ) : (
                iconNode
            )}
            <span className="bold-16 whitespace-nowrap">{title}</span>
        </Button>
    )
}
