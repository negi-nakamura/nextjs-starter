import { cn } from '@/lib/utils'
import type { Metadata } from 'next'
import { Manrope, Roboto } from 'next/font/google'
import './globals.css'

const robotoHeading = Roboto({ subsets: ['latin'], variable: '--font-heading' })

const manrope = Manrope({ subsets: ['latin'], variable: '--font-sans' })

export const metadata: Metadata = {
  title: 'Next.js Starter',
  description: 'A ready-to-use Next.js starter template with auth, database, and tooling set up.',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang='en' className={cn('h-full', 'antialiased', 'font-sans', manrope.variable, robotoHeading.variable)}>
      <body className='flex min-h-full flex-col'>{children}</body>
    </html>
  )
}
