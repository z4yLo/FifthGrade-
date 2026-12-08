import { siteContact } from '@/lib/site'

export function SiteFooter() {
  const phoneHref = siteContact.phone.replace(/\s/g, '')

  return (
    <footer id="footer" className="border-t border-[#171916]/15 px-6 py-12 text-[#171916] md:px-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:justify-between">
        <div className="flex flex-col gap-2">
          <p className="text-lg font-semibold tracking-[0.2em]">FIFT GRADE</p>
          <p className="text-sm text-[#5f625b]">Улаанбаатар · Өдөр тутмын streetwear</p>
        </div>
        <div className="flex flex-col gap-3 text-sm">
          <h2 className="text-xs tracking-[0.18em] text-[#5f625b]">ХОЛБОО БАРИХ</h2>
          <a href={`mailto:${siteContact.email}`} className="underline underline-offset-4">{siteContact.email}</a>
          {siteContact.phone && <a href={`tel:${phoneHref}`} className="underline underline-offset-4">{siteContact.phone}</a>}
          {siteContact.instagram && (
            <a href={`https://instagram.com/${siteContact.instagram}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              Instagram: @{siteContact.instagram}
            </a>
          )}
        </div>
      </div>
    </footer>
  )
}
