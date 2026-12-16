export function formatPhone (phone: string) {
  const digits = phone.replace(/\D/g, '')
  if (digits.length === 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`
  }
  if (digits.length === 11) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
  }
  return phone
}

export function telHref (phone: string) {
  const digits = phone.replace(/\D/g, '')
  if (digits.length === 10 || digits.length === 11) {
    return `tel:+55${digits}`
  }
  if (digits.startsWith('55') && digits.length >= 12) {
    return `tel:+${digits}`
  }
  return `tel:${digits || phone}`
}

export function getSocialLinks (brand: Record<string, string | null>) {
  return [
    {
      key: 'facebook',
      label: 'Facebook',
      href: brand.facebookUrl,
      icon: brand.facebook,
    },
    {
      key: 'instagram',
      label: 'Instagram',
      href: brand.instagramUrl,
      icon: brand.instagram,
    },
    {
      key: 'youtube',
      label: 'YouTube',
      href: brand.youtubeUrl,
      icon: brand.youtube,
    },
  ].filter((item) => Boolean(item.href))
}
