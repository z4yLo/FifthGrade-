import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'

export const fieldClass =
  'mt-2 w-full border border-[#192a56]/30 bg-[#fffcf3] px-4 py-3 text-base text-[#192a56] outline-none focus-visible:border-[#192a56] focus-visible:ring-2 focus-visible:ring-[#192a56]/40'

export const buttonClass =
  'inline-flex items-center justify-center bg-[#192a56] px-6 py-3 text-sm font-semibold tracking-[0.12em] text-[#fffcf3] transition-opacity hover:opacity-85 disabled:opacity-50'

export const secondaryButtonClass =
  'inline-flex items-center justify-center border border-[#192a56] px-6 py-3 text-sm font-semibold tracking-[0.12em] text-[#192a56] transition-colors hover:bg-[#192a56] hover:text-[#fffcf3]'

export const errorTextClass = 'text-sm font-medium text-[#192a56] underline decoration-2 underline-offset-4'

type AuthShellProps = {
  title: string
  children: ReactNode
  image?: { src: string; alt: string }
}

export function AuthShell({ title, children, image }: AuthShellProps) {
  return (
    <main className="min-h-screen bg-[#fffcf3] text-[#192a56]">
      <div className="mx-auto grid min-h-screen w-full max-w-6xl lg:grid-cols-2">
        {image && (
          <div className="relative aspect-[4/3] w-full bg-[#192a56] lg:aspect-auto lg:min-h-screen">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        )}
        <div className="mx-auto flex w-full max-w-md flex-col justify-center gap-10 px-6 py-16">
          <section className="flex flex-col gap-8">
            <Link href="/" aria-label="Дэлгүүр рүү буцах" className="w-fit rounded-full border border-[#192a56]/30 p-3 text-[#192a56] transition-colors hover:bg-[#192a56] hover:text-[#fffcf3]">
              <ArrowLeft size={20} aria-hidden="true" />
            </Link>
            <h1 className="text-3xl font-semibold text-balance">{title}</h1>
            {children}
          </section>
        </div>
      </div>
    </main>
  )
}
