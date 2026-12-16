export function PageShell ({ children }: { children: React.ReactNode }) {
  return (
    <div className='shop-width w-full px-3 py-4 md:px-4'>
      {children}
    </div>
  )
}
