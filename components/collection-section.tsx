'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { categoryNames, formatPrice, type Product } from '@/lib/products'

const categories = [
  { id: 'All pieces', label: 'БҮГД' },
  { id: 'T-shirts', label: 'ФУТБОЛК' },
  { id: 'Hoodies', label: 'ХУДИ' },
  { id: 'Denim', label: 'ЖИЙНС' },
  { id: 'Active', label: 'СПОРТ' },
  { id: 'Accessories', label: 'ДАГАЛДАХ' },
]

type CollectionSectionProps = {
  products: Product[]
  isAdmin: boolean
  onCustomize: (product: Product) => void
}

export function CollectionSection({ products, isAdmin, onCustomize }: CollectionSectionProps) {
  const [activeCategory, setActiveCategory] = useState('All pieces')
  const visibleProducts = useMemo(
    () => activeCategory === 'All pieces' ? products : products.filter((product) => product.category === activeCategory),
    [activeCategory, products],
  )

  return (
    <section className="collection-section" id="collection">
      <div className="section-heading">
        <div><span className="eyebrow">01 — ӨДӨР ТУТМЫН ХУВЦАС</span><h2>ӨӨРТӨӨ<br className="mobile-break" /> ТААРУУЛ.</h2></div>
        <p>Хэв маягаа сонго. Хэмжээгээ тааруул.<br />Өөрийн түүхээ өмс.</p>
      </div>
      <div className="category-tabs" role="tablist" aria-label="Барааны ангилал">
        {categories.map((category) => (
          <button key={category.id} role="tab" aria-selected={activeCategory === category.id} className={activeCategory === category.id ? 'category-tab active' : 'category-tab'} onClick={() => setActiveCategory(category.id)}>
            {category.label}<span>{category.id === 'All pieces' ? String(products.length).padStart(2, '0') : String(products.filter((product) => product.category === category.id).length).padStart(2, '0')}</span>
          </button>
        ))}
      </div>
      {isAdmin && (
        <div className="flex justify-end px-4 md:px-0">
          <Link href="/admin#add-product" className="inline-flex items-center gap-2 border border-[#171916] px-4 py-2 text-sm font-semibold tracking-[0.12em] text-[#171916] transition-colors hover:bg-[#171916] hover:text-[#f4f2ed]">+ БАРАА НЭМЭХ</Link>
        </div>
      )}
      <div className="product-grid">
        {visibleProducts.map((product, index) => (
          <article className="product-card" key={product.id}>
            <button className="product-visual" onClick={() => onCustomize(product)} aria-label={`${product.name} бүтээгдэхүүнийг тохируулах`} style={{ '--product-tone': product.tone, '--image-position': product.imagePosition } as React.CSSProperties}>
              <Image src={product.imageUrl ?? '/images/product-editorial.png'} alt={product.imageUrl ? product.name : ''} fill sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 25vw" className="product-image" />
              <span className="product-index">0{index + 1} / 0{visibleProducts.length}</span>
              <span className="product-quick">СОНГОХ <ArrowUpRight size={15} /></span>
              {product.patterns && <span className="pattern-tag">CUSTOM PRINT · 03</span>}
            </button>
            <div className="product-info"><div><span className="product-category">{categoryNames[product.category]} · {product.description}</span><h3>{product.name}</h3></div><span className="product-price">{formatPrice(product.price)}{product.patterns && <small>+</small>}</span></div>
            {product.patterns && <p className="product-footnote">Хэвлэлийн сонголтоос үнэ өөрчлөгдөнө</p>}
          </article>
        ))}
      </div>
    </section>
  )
}
