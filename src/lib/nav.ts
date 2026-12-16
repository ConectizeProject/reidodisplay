import type { MenuChild, MenuItem } from '@/lib/types'

const LABEL_OVERRIDES: Record<string, string> = {
  'Face ID': 'Face ID',
  'REPARO EM PLACA': 'Reparo em placa',
  Treinamento: 'Treinamento',
  'Troca de Conector de Carga': 'Troca de conector de carga',
  'Troca de Display / Tela': 'Troca de display / tela',
  'Troca de bateria': 'Troca de bateria',
  'Troca de vidro': 'Troca de vidro',
  'Troca do fundo apple watch': 'Troca do fundo Apple Watch',
  'troca de tampa': 'Troca de tampa',
  'Linha APPLE': 'Linha Apple',
  Apple: 'Apple',
  Asus: 'Asus',
  LG: 'LG',
  'Motorola / Lenovo': 'Motorola / Lenovo',
  Motorola: 'Motorola',
  Samsung: 'Samsung',
  Sony: 'Sony',
  'Xiaomi / Redmi': 'Xiaomi / Redmi',
  'Xiaomi/Redmi': 'Xiaomi / Redmi',
}

const HIDDEN_TOP_LEVEL = new Set(['treinamento'])

function normalizeKey (value: string) {
  return value.trim().toLowerCase()
}

export function formatNavLabel (name: string) {
  const trimmed = name.trim()
  if (LABEL_OVERRIDES[trimmed]) return LABEL_OVERRIDES[trimmed]
  const lower = trimmed.toLowerCase()
  for (const [key, label] of Object.entries(LABEL_OVERRIDES)) {
    if (key.toLowerCase() === lower) return label
  }
  return trimmed
    .split(/\s+/)
    .map((part) => {
      if (/^(id|lg|apple|asus|sony|samsung|xiaomi|redmi|lenovo)$/i.test(part)) {
        if (/^id$/i.test(part)) return 'ID'
        if (/^lg$/i.test(part)) return 'LG'
        return part[0].toUpperCase() + part.slice(1).toLowerCase()
      }
      return part.toLowerCase()
    })
    .join(' ')
    .replace(/^./, (char) => char.toUpperCase())
}

export function getHeaderServices (menu: MenuItem[]) {
  return menu
    .filter((item) => !HIDDEN_TOP_LEVEL.has(normalizeKey(item.name)))
    .map((item) => ({
      path: item.path,
      name: formatNavLabel(item.name),
      children: item.children.map((child: MenuChild) => ({
        path: child.path,
        name: formatNavLabel(child.name),
      })),
    }))
}
