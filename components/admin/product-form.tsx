'use client'

import { useActionState } from 'react'
import { createProduct, type ProductFormState } from '@/app/admin/actions'
import { buttonClass, errorTextClass, fieldClass } from '@/components/auth/auth-shell'
import { categoryNames } from '@/lib/products'

const initialState: ProductFormState = { error: null, saved: false }

export function AdminProductForm() {
  const [state, formAction, pending] = useActionState(createProduct, initialState)

  return (
    <section id="add-product" aria-labelledby="add-product-title" className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="text-xs tracking-[0.18em] text-[#5f625b]">ШИНЭ БАРАА</span>
        <h2 id="add-product-title" className="text-2xl font-semibold">БАРАА НЭМЭХ</h2>
      </div>
      <form action={formAction} className="flex flex-col gap-5">
        <label className="text-sm font-medium">НЭР
          <input name="name" required minLength={2} maxLength={100} className={fieldClass} />
        </label>
        <div className="grid grid-cols-2 gap-4">
          <label className="text-sm font-medium">АНГИЛАЛ
            <select name="category" required defaultValue="" className={fieldClass}>
              <option value="" disabled>Сонгох</option>
              {Object.entries(categoryNames).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium">ҮНЭ (₮)
            <input name="price" type="number" required min={1} max={10000000} step={1} inputMode="numeric" className={fieldClass} />
          </label>
        </div>
        <label className="text-sm font-medium">ХЭМЖЭЭ <span className="font-normal text-[#5f625b]">таслалаар тусгаарлана</span>
          <input name="sizes" required placeholder="S, M, L, XL" className={fieldClass} />
        </label>
        <label className="text-sm font-medium">ҮЛДЭГДЭЛ (ш)
          <input name="stock" type="number" required min={0} max={100000} step={1} inputMode="numeric" className={fieldClass} />
        </label>
        <label className="text-sm font-medium">ТАЙЛБАР
          <textarea name="description" maxLength={200} rows={3} className={fieldClass} />
        </label>
        <label className="text-sm font-medium">БАРААНЫ ЗУРАГ <span className="font-normal text-[#5f625b]">сонголтоор · JPG, PNG, WebP, AVIF · 5 MB хүртэл</span>
          <input name="image" type="file" accept="image/jpeg,image/png,image/webp,image/avif" className={`${fieldClass} file:mr-4 file:border-0 file:bg-[#192a56] file:px-3 file:py-2 file:text-sm file:font-semibold file:text-[#fffcf3]`} />
        </label>
        <label className="flex items-center gap-3 text-sm font-medium">
          <input name="has_patterns" type="checkbox" className="size-4 accent-[#171916]" />
          Хэвлэлтийн сонголт нэмэх
        </label>
        {state.error && <p role="alert" className={errorTextClass}>{state.error}</p>}
        {state.saved && !state.error && <p role="status" className="text-sm text-[#171916]">Бараа амжилттай нэмэгдлээ.</p>}
        <button type="submit" disabled={pending} className={buttonClass}>{pending ? 'ХАДГАЛЖ БАЙНА…' : 'БАРАА НЭМЭХ'}</button>
      </form>
    </section>
  )
}
