import { ButtonLink } from '@/components/Button'
export function Hero() {
  return (
    <div className="overflow-hidden bg-gray-900 dark:-mb-32 dark:-mt-[4.5rem] dark:pb-32 dark:pt-[4.5rem] dark:lg:-mt-[4.75rem] dark:lg:pt-[4.75rem]">
      <div className="py-16 sm:px-2 lg:relative lg:py-20 lg:px-0">
        <div className="mx-auto grid max-w-2xl grid-cols-1 items-center gap-y-16 gap-x-8 px-4 lg:max-w-8xl lg:grid-cols-2 lg:px-8 xl:gap-x-16 xl:px-12">
          <div className="relative z-10 md:text-center lg:text-left">
            <div className="relative">
              <p className="inline bg-gradient-to-r from-indigo-200 via-green-400 to-indigo-200 bg-clip-text font-display text-5xl tracking-tight text-transparent">
                A better way to merch.
              </p>
              <p className="mt-3 text-2xl tracking-tight text-gray-400">
                Your bulk images to product visualization to your ecommerce
                store in minutes.
              </p>
              <div className="mt-8 flex space-x-4 md:justify-center lg:justify-start">
                <ButtonLink href="/">Get started</ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
