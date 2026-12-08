'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowDown, ArrowRight, Check, Menu, Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { AboutSection } from '@/components/about-section'
import Link from 'next/link'
import { CollectionSection } from '@/components/collection-section'
import { SiteFooter } from '@/components/site-footer'
import { categoryNames, formatPrice, patternOptions, type Product } from '@/lib/products'

type CartLine = { productId: string; size: string; patternId?: string; quantity: number }
type OrderForm = { customer_name: string; phone: string; email: string; delivery_address: string; notes: string }

const emptyForm: OrderForm = { customer_name: '', phone: '', email: '', delivery_address: '', notes: '' }

type BrandStorefrontProps = {
  products: Product[]
  isAdmin: boolean
  isSignedIn: boolean
}

export function BrandStorefront({ products, isAdmin, isSignedIn }: BrandStorefrontProps) {
  const [customizing, setCustomizing] = useState<Product | null>(null)
  const [selectedPattern, setSelectedPattern] = useState('classic')
  const [selectedSize, setSelectedSize] = useState('M')
  const [cart, setCart] = useState<CartLine[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [submitting, setSubmitting] = useState(false)
  const [orderState, setOrderState] = useState<'idle' | 'success' | 'error'>('idle')
  const [mobileMenu, setMobileMenu] = useState(false)

  const lineDetails = cart.map((line) => {
    const product = products.find((item) => item.id === line.productId)!
    const pattern = product.patterns?.find((item) => item.id === line.patternId)
    return { ...line, product, pattern, unitPrice: product.price + (pattern?.extra ?? 0) }
  })
  const total = lineDetails.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0)
  const cartCount = cart.reduce((sum, line) => sum + line.quantity, 0)

  function openCustomizer(product: Product) {
    setCustomizing(product)
    setSelectedPattern(product.patterns?.[0]?.id ?? '')
    setSelectedSize(product.sizes[1] ?? product.sizes[0])
  }

  function addToCart() {
    if (!customizing) return
    const patternId = customizing.patterns ? selectedPattern : undefined
    setCart((current) => {
      const match = current.find((line) => line.productId === customizing.id && line.size === selectedSize && line.patternId === patternId)
      if (match) return current.map((line) => line === match ? { ...line, quantity: line.quantity + 1 } : line)
      return [...current, { productId: customizing.id, size: selectedSize, patternId, quantity: 1 }]
    })
    setCustomizing(null)
    setIsCartOpen(true)
  }

  function changeQuantity(index: number, amount: number) {
    setCart((current) => current.flatMap((line, lineIndex) => lineIndex !== index ? [line] : line.quantity + amount < 1 ? [] : [{ ...line, quantity: line.quantity + amount }]))
  }

  async function submitOrder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!cart.length) return
    setSubmitting(true)
    setOrderState('idle')
    const items = lineDetails.map(({ product, pattern, size, quantity }) => ({ productId: product.id, size, patternId: pattern?.id ?? null, quantity }))
    try {
      const response = await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, items }) })
      if (!response.ok) throw new Error('Order could not be placed')
      setOrderState('success')
      setCart([])
      setForm(emptyForm)
    } catch {
      setOrderState('error')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#f4f2ed] text-[#171916]">
      <div className="announcement-bar">УЛААНБААТАРААС · БҮХ ЗАХИАЛГАД ХҮРГЭЛТ ҮНЭГҮЙ <span>—</span> УЛААНБААТАР ХОТ</div>
      <header className="site-header">
        <a href="#home" className="wordmark" aria-label="FIFTH GRADE нүүр хуудас">FIFTH GRADE</a>
        <nav className="desktop-nav" aria-label="Үндсэн цэс">
          <a href="#collection">ЦУГЛУУЛГА</a><a href="#story">БИДНИЙ ТУХАЙ</a><a href="#footer">ХОЛБОО БАРИХ</a>
        </nav>
        <div className="header-actions">
          <span className="header-note">UB / MNG</span>{isAdmin && <Link href="/admin" className="header-note">АДМИН</Link>}<Link href={isSignedIn ? '/account' : '/account/login'} className="header-note">{isSignedIn ? 'АККАУНТ' : 'НЭВТРЭХ'}</Link>
          <button className="bag-button" onClick={() => setIsCartOpen(true)} aria-label={`Сагс, ${cartCount} бараа`}><ShoppingBag size={17} strokeWidth={1.7} /><span>САГС</span><b>{String(cartCount).padStart(2, '0')}</b></button>
          <button className="mobile-menu-button" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Цэс нээх"><Menu size={21} /></button>
        </div>
        {mobileMenu && <nav className="mobile-nav"><a href="#collection" onClick={() => setMobileMenu(false)}>ЦУГЛУУЛГА</a><a href="#story" onClick={() => setMobileMenu(false)}>БИДНИЙ ТУХАЙ</a></nav>}
      </header>

      <section id="home" className="hero-section">
        <Image src="/images/hero-streetwear.png" alt="FIFTH GRADE-ийн шинэ streetwear цуглуулгыг өмссөн загвар өмсөгчид" fill priority sizes="100vw" className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-copy">
          <span className="eyebrow light-eyebrow"><span className="live-dot" /> 2026 / ШИНЭ ЦУГЛУУЛГА</span>
          <h1>ӨӨРИЙН<br />ХЭВ МАЯГ.<br /><span>ӨӨРИЙН ХЭМНЭЛ.</span></h1>
          <p>Өдөр бүр өмсөхөд зориулав.<br />Өөрийнхөөрөө сонгоход зориулав.</p>
          <a className="hero-cta" href="#collection">ЦУГЛУУЛГЫГ ҮЗЭХ <ArrowDown size={16} /></a>
        </div>
        <div className="hero-index"><span>01 / 03</span><span>UB · 47°55&apos;N 106°55&apos;E</span></div>
        <div className="hero-stamp">DESIGNED<br />IN MONGOLIA</div>
      </section>

      <CollectionSection products={products} isAdmin={isAdmin} onCustomize={openCustomizer} />
      <AboutSection />
      <SiteFooter />

      {customizing && <div className="overlay" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setCustomizing(null)}><section className="customizer-panel" role="dialog" aria-modal="true" aria-labelledby="customizer-title"><div className="panel-top"><span className="eyebrow">FIFT GRADE / ӨӨРИЙНХӨӨРӨӨ</span><button onClick={() => setCustomizing(null)} className="icon-button" aria-label="Хаах"><X size={20} /></button></div><div className="customizer-image" style={{ '--product-tone': customizing.tone, '--image-position': customizing.imagePosition } as React.CSSProperties}><Image src={customizing.imageUrl ?? '/images/product-editorial.png'} alt={customizing.imageUrl ? customizing.name : ''} fill sizes="450px" className="product-image" /></div><span className="eyebrow">{categoryNames[customizing.category]} · {customizing.description}</span><h2 id="customizer-title">{customizing.name}</h2><p className="customizer-description">Хэмжээ, хэвлэлээ сонгоод захиалгадаа нэмээрэй.</p>
          {customizing.patterns && <fieldset className="option-field"><legend>ӨӨРИЙН ХЭВЛЭЛЭЭ СОНГО <span>ЗӨВХӨН ФУТБОЛК, ХУДИД</span></legend><div className="pattern-options">{customizing.patterns.map((pattern) => <button key={pattern.id} onClick={() => setSelectedPattern(pattern.id)} className={selectedPattern === pattern.id ? 'pattern-option selected' : 'pattern-option'} aria-pressed={selectedPattern === pattern.id}><span className="pattern-swatch" style={{ backgroundColor: pattern.swatch }}>{selectedPattern === pattern.id && <Check size={14} />}</span><span>{pattern.name}</span><b>{pattern.extra ? `+${formatPrice(pattern.extra)}` : 'ҮНДСЭН'}</b></button>)}</div></fieldset>}
          <fieldset className="option-field"><legend>ХЭМЖЭЭ <span>ХЭМЖЭЭНИЙ ЗААВАР</span></legend><div className="size-options">{customizing.sizes.map((size) => <button key={size} className={selectedSize === size ? 'size-option selected' : 'size-option'} onClick={() => setSelectedSize(size)} aria-pressed={selectedSize === size}>{size}</button>)}</div></fieldset>
          <div className="customizer-total"><span>НИЙТ ҮНЭ</span><b>{formatPrice(customizing.price + (customizing.patterns?.find((pattern) => pattern.id === selectedPattern)?.extra ?? 0))}</b></div><button className="add-to-cart" onClick={addToCart}>САГСАНД НЭМЭХ <ArrowRight size={17} /></button></section></div>}

      {isCartOpen && <div className="overlay cart-overlay" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setIsCartOpen(false)}><section className="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title"><div className="panel-top"><div><span className="eyebrow">FIFT GRADE / ЗАХИАЛГА</span><h2 id="cart-title">ТАНЫ САГС <span>({cartCount})</span></h2></div><button onClick={() => setIsCartOpen(false)} className="icon-button" aria-label="Сагс хаах"><X size={20} /></button></div>
          {orderState === 'success' ? <div className="order-success"><span className="success-mark"><Check size={25} /></span><h3>ЗАХИАЛГА ХҮЛЭЭН АВЛАА.</h3><p>Баярлалаа. Бид таны захиалгыг баталгаажуулахаар удахгүй холбогдоно.</p><button className="add-to-cart" onClick={() => { setOrderState('idle'); setIsCartOpen(false) }}>ҮРГЭЛЖЛҮҮЛЭН ҮЗЭХ <ArrowRight size={16} /></button></div> : <>
          {lineDetails.length ? <div className="cart-lines">{lineDetails.map((line, index) => <article className="cart-line" key={`${line.product.id}-${line.size}-${line.pattern?.id ?? 'plain'}`}><div className="cart-thumb" style={{ '--product-tone': line.product.tone, '--image-position': line.product.imagePosition } as React.CSSProperties}><Image src={line.product.imageUrl ?? '/images/product-editorial.png'} alt={line.product.imageUrl ? line.product.name : ''} fill sizes="90px" className="product-image" /></div><div className="cart-line-info"><b>{line.product.name}</b><span>{line.size} размер{line.pattern ? ` · ${line.pattern.name}` : ''}</span><strong>{formatPrice(line.unitPrice)}</strong><div className="quantity-control"><button onClick={() => changeQuantity(index, -1)} aria-label="Тоо ширхэг хасах"><Minus size={12} /></button><span>{line.quantity}</span><button onClick={() => changeQuantity(index, 1)} aria-label="Тоо ширхэг нэмэх"><Plus size={12} /></button></div></div></article>)}</div> : <div className="empty-cart"><span>САГСАНД БАРАА АЛГА.</span><p>Өдөр тутмынхаа шинэ дуртайг олоорой.</p><button onClick={() => setIsCartOpen(false)}>ЦУГЛУУЛГЫГ ҮЗЭХ <ArrowRight size={15} /></button></div>}
          {lineDetails.length > 0 && <><div className="cart-total"><span>НИЙТ ДҮН</span><b>{formatPrice(total)}</b></div><form className="checkout-form" onSubmit={submitOrder}><div className="form-heading"><span className="eyebrow">ХҮРГЭЛТИЙН МЭДЭЭЛЭЛ</span><p>Захиалгаа баталгаажуулах мэдээллээ бөглөнө үү.</p></div><label>ТАНЫ НЭР<input required minLength={2} maxLength={100} autoComplete="name" value={form.customer_name} onChange={(event) => setForm({ ...form, customer_name: event.target.value })} /></label><div className="form-row"><label>УТАС<input required type="tel" minLength={6} maxLength={30} autoComplete="tel" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} /></label><label>И-МЭЙЛ <span>СОНГОЛТТОЙ</span><input type="email" maxLength={254} autoComplete="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label></div><label>ХҮРГЭЛТИЙН ХАЯГ<textarea required minLength={5} maxLength={500} rows={2} autoComplete="street-address" value={form.delivery_address} onChange={(event) => setForm({ ...form, delivery_address: event.target.value })} /></label><label>НЭМЭЛТ ТЭМДЭГЛЭЛ <span>СОНГОЛТТОЙ</span><textarea maxLength={1000} rows={2} value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} /></label>{orderState === 'error' && <p className="form-error" role="alert">Захиалгыг илгээж чадсангүй. Мэдээллээ шалгаад дахин оролдоно уу.</p>}<button className="add-to-cart" disabled={submitting}>{submitting ? 'ИЛГЭЭЖ БАЙНА…' : 'ЗАХИАЛГА БАТАЛГААЖУУЛАХ'} <ArrowRight size={16} /></button><p className="checkout-note">Захиалга илгээснээр манай баг таны утсаар холбогдон баталгаажуулна.</p></form></>}
        </>}</section></div>}
    </main>
  )
}
