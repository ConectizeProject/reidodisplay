'use client'

import { useEffect, useId, useRef, useState } from 'react'

export function HeaderSearch ({
  defaultValue = '',
}: {
  defaultValue?: string
}) {
  const [isOpen, setIsOpen] = useState(false)
  const panelId = useId()
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!isOpen) return
    inputRef.current?.focus()
  }, [isOpen])

  return (
    <div className='site-header__search-wrap'>
      <button
        type='button'
        className='site-header__icon-btn'
        aria-label={isOpen ? 'Fechar busca' : 'Abrir busca'}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((value) => !value)}
      >
        <SearchIcon />
      </button>
      <div
        id={panelId}
        className='site-header__search-panel'
        data-open={isOpen}
        hidden={!isOpen}
      >
        <form action='/busca' method='get' role='search'>
          <label className='sr-only' htmlFor='headerSearchBox'>
            Pesquisar
          </label>
          <input
            ref={inputRef}
            id='headerSearchBox'
            name='chaves'
            type='search'
            defaultValue={defaultValue}
            placeholder='Buscar peça, modelo ou categoria'
            className='site-header__search-input'
          />
          <button type='submit' className='site-header__search-submit'>
            Buscar
          </button>
        </form>
      </div>
    </div>
  )
}

function SearchIcon () {
  return (
    <svg
      width='20'
      height='20'
      viewBox='0 0 24 24'
      fill='none'
      aria-hidden
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <circle cx='11' cy='11' r='7' />
      <path d='m20 20-3.5-3.5' />
    </svg>
  )
}
