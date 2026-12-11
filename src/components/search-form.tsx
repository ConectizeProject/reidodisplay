export function SearchForm ({
  defaultValue = '',
  className = '',
}: {
  defaultValue?: string
  className?: string
}) {
  return (
    <form
      action='/busca'
      method='get'
      className={`site-header__search ${className}`.trim()}
      role='search'
    >
      <label className='sr-only' htmlFor='searchBox'>
        Pesquisar
      </label>
      <div className='flex w-full overflow-hidden border border-[var(--border)] bg-[var(--surface)]'>
        <input
          id='searchBox'
          name='chaves'
          defaultValue={defaultValue}
          placeholder='Buscar peça, modelo ou categoria'
          className='min-w-0 flex-1 bg-transparent px-3 py-2.5 text-[0.9375rem] text-[var(--foreground)] outline-none placeholder:text-[var(--muted)]'
          type='search'
        />
        <button
          type='submit'
          className='border-l border-[var(--border)] bg-[var(--brand)] px-4 type-brand text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-[var(--nav-text)] transition-[filter] duration-150 hover:brightness-110'
          aria-label='Pesquisar'
        >
          Buscar
        </button>
      </div>
    </form>
  )
}
