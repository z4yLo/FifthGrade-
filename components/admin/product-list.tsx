import { deleteProduct, updateStock } from '@/app/admin/actions'
import { categoryNames, formatPrice, type Product } from '@/lib/products'

type AdminProductListProps = {
  products: Product[]
}

const stockInputClass = 'h-9 w-24 border border-[#171916]/30 bg-transparent px-2 text-sm focus:outline-2 focus:outline-offset-2 focus:outline-[#192a56]'
const inlineButtonClass = 'text-sm font-semibold underline underline-offset-4'

export function AdminProductList({ products }: AdminProductListProps) {
  return (
    <section aria-labelledby="product-list-title" className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="text-xs tracking-[0.18em] text-[#5f625b]">ЦУГЛУУЛГА</span>
        <h2 id="product-list-title" className="text-2xl font-semibold">БАРААНЫ ЖАГСААЛТ ({products.length})</h2>
      </div>
      {products.length === 0 ? (
        <p className="text-sm text-[#5f625b]">Одоогоор бараа алга.</p>
      ) : (
        <ul className="flex flex-col divide-y divide-[#171916]/15 border-y border-[#171916]/15">
          {products.map((product) => (
            <li key={product.id} className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col gap-1">
                <p className="font-medium">{product.name}</p>
                <p className="text-sm text-[#5f625b]">
                  {categoryNames[product.category]} · {formatPrice(product.price)} · {product.sizes.join(', ')}
                </p>
                <p className="text-sm text-[#5f625b]">
                  Үлдэгдэл: {product.stock}{product.stock === 0 ? ' · ДУУССАН' : ''}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <form action={updateStock} className="flex items-center gap-2">
                  <input type="hidden" name="id" value={product.id} />
                  <label className="sr-only" htmlFor={`stock-${product.id}`}>{product.name} үлдэгдэл</label>
                  <input
                    id={`stock-${product.id}`}
                    name="stock"
                    type="number"
                    required
                    min={0}
                    max={100000}
                    step={1}
                    inputMode="numeric"
                    defaultValue={product.stock}
                    className={stockInputClass}
                  />
                  <button type="submit" className={inlineButtonClass}>ХАДГАЛАХ</button>
                </form>
                <form action={deleteProduct}>
                  <input type="hidden" name="id" value={product.id} />
                  <button type="submit" className="text-sm font-semibold text-[#a33a2b] underline underline-offset-4">УСТГАХ</button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
