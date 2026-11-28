import Image from "next/image"
import Link from "next/link"

/** Props for the reusable brand logo component. */
export interface BrandLogoProps {
    readonly logoSrc: string
    readonly brandName: string
    readonly className?: string
}

/**
 * Clickable Healing Travel brand logo linking back to the top of the home page.
 *
 * @param props - Brand asset source and accessible label.
 */
export function BrandLogo({ logoSrc, brandName, className }: BrandLogoProps) {
    return (
        <Link href="/" className={className} aria-label={`${brandName} Home`}>
            <Image
                src={logoSrc}
                alt={`${brandName} Logo`}
                width={74}
                height={29}
                className="h-auto w-auto"
                priority
            />
        </Link>
    )
}
