export function SearchForm ({
  defaultValue = '',
  className = '',
}: {
  defaultValue?: string
  className?: string
}) {
  return (
    <form action='/busca' method='get' className={className} role='search'>
      <label className='sr-only' htmlFor='searchBox'>
        Pesquisar
      </label>
      <div className='flex w-full overflow-hidden rounded border border-[#cfcfcf] bg-[#f7f7f7]'>
        <input
          id='searchBox'
          name='chaves'
          defaultValue={defaultValue}
          placeholder='pesquisar ...'
          className='min-w-0 flex-1 bg-[#f7f7f7] px-3 py-2.5 text-sm text-[#292929] outline-none'
          type='search'
        />
        <button
          type='submit'
          className='border-l border-[#cfcfcf] bg-[#f7f7f7] px-4 text-sm text-[#292929] hover:bg-[#ededed]'
          aria-label='Pesquisar'
        >
          Buscar
        </button>
      </div>
    </form>
  )
}
