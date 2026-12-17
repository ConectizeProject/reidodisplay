import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.reidodisplay.com.br',
      },
    ],
    localPatterns: [
      {
        pathname: '/imagens_do_site/**',
      },
      {
        pathname: '/banners_images/**',
      },
      {
        pathname: '/custom/**',
      },
      {
        pathname: '/media/**',
      },
      {
        pathname: '/hero/**',
      },
    ],
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  async redirects () {
    return [
      {
        source: '/default.asp',
        destination: '/',
        permanent: true,
      },
      {
        source: '/contato.asp',
        destination: '/contato',
        permanent: true,
      },
      {
        source: '/busca.asp',
        destination: '/busca',
        permanent: true,
        has: [
          {
            type: 'query',
            key: 'chaves',
          },
        ],
      },
      {
        source: '/busca.asp',
        destination: '/busca',
        permanent: true,
      },
      {
        source: '/identificado.asp',
        destination: '/',
        permanent: false,
      },
      {
        source: '/welcome.asp',
        destination: '/',
        permanent: false,
      },
      {
        source: '/cesta.asp',
        destination: '/',
        permanent: false,
      },
      {
        source: '/wish_list.asp',
        destination: '/',
        permanent: false,
      },
      {
        source: '/wish_list_cadastro.asp',
        destination: '/',
        permanent: false,
      },
    ]
  },
}

export default nextConfig
