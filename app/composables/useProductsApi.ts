import { mockProducts } from '~/data/mockCatalog'
import type { CatalogProduct } from '~/composables/useCart'

export interface GiveawayCard {
  title: { ru: string; en: string }
  image: string
  endsAt: string
  ended: boolean
  href: string
}

export interface ProductsCatalog {
  products: CatalogProduct[]
  hero?: CatalogProduct | null
  giveaway?: GiveawayCard | null
}

export const useProductsApi = () => {
  const config = useRuntimeConfig()

  const fetchCatalog = async (): Promise<ProductsCatalog> => {
    const baseUrl = String(config.public.apiUrl || '').replace(/\/$/, '')
    if (!baseUrl) {
      return import.meta.dev ? { products: mockProducts } : { products: [] }
    }

    try {
      const response = await $fetch<ProductsCatalog>(`${baseUrl}/api/v1/products`)
      const products = response.products ?? []
      if (products.length || response.hero || response.giveaway || !import.meta.dev) {
        return { products, hero: response.hero ?? null, giveaway: response.giveaway ?? null }
      }
    } catch (error) {
      if (!import.meta.dev) {
        console.warn('[useProductsApi] catalog request failed', error)
        return { products: [] }
      }
    }
    return { products: mockProducts }
  }

  const fetchProduct = async (slug: string): Promise<CatalogProduct | null> => {
    const baseUrl = String(config.public.apiUrl || '').replace(/\/$/, '')
    if (!baseUrl) {
      return import.meta.dev ? mockProducts.find((item) => item.slug === slug) ?? null : null
    }

    try {
      return await $fetch<CatalogProduct>(`${baseUrl}/api/v1/products/${encodeURIComponent(slug)}`)
    } catch {
      return import.meta.dev ? mockProducts.find((item) => item.slug === slug) ?? null : null
    }
  }

  return {
    fetchCatalog,
    fetchProduct,
  }
}
