import Image from 'next/image'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

export function AboutSection() {
  return (
    <>
      <section className="intro-strip" id="story">
        <p>ХУВЦАСНААС ИЛҮҮ.</p>
        <p>ТАНЫ ХЭМНЭЛД<br />ТААРУУЛСАН <span>ХЭВ МАЯГ.</span></p>
        <a href="#collection">FIFT GRADE-ТЭЙ ТАНИЛЦАХ <ArrowUpRight size={15} /></a>
      </section>

      <section className="custom-story">
        <div className="story-image"><Image src="/images/product-editorial.png" alt="FIFT GRADE-ийн streetwear цуглуулгын editorial зураг" fill sizes="50vw" className="story-photo" /></div>
        <div className="story-content">
          <span className="eyebrow">02 — FIFT GRADE / ҮҮСГЭН БАЙГУУЛАГЧ</span>
          <h2>15 НАСНААС<br /><span>ЭХЭЛСЭН САНАА.</span></h2>
          <p>Намайг Төгссайхан гэдэг. Би 15 настайгаасаа өөрийн загварын санаагаа хөгжүүлж эхэлсэн. 2026 онд FIFT GRADE бизнесээ эхлүүлж, өдөр тутмын хувцсаар дамжуулан хүн бүр өөрийн хэв маягаа илэрхийлэх боломжийг бүтээхийг зорьж байна.</p>
          <div className="story-steps">
            <div><span>15</span><b>НАСАНДАА САНААГАА ЭХЛҮҮЛСЭН</b></div>
            <div><span>2026</span><b>БИЗНЕСЭЭ ЭХЛҮҮЛСЭН</b></div>
            <div><span>FG</span><b>FIFT GRADE — ӨӨРИЙН ХЭВ МАЯГ</b></div>
          </div>
          <a href="#collection" className="text-link">ЦУГЛУУЛГЫГ ҮЗЭХ <ArrowRight size={16} /></a>
        </div>
      </section>

      <section className="manifesto"><span className="eyebrow light-eyebrow">FIFT GRADE / ӨӨРИЙН ХЭВ МАЯГ</span><p>“ХЭВ МАЯГ<br />БОЛ ХУВЦАС БИШ.<br /><span>ЭНЭ БОЛ ЧИ.”</span></p><span className="manifesto-sign">ӨДӨР БҮР ӨӨРИЙНХӨӨРӨӨ.</span></section>

      <footer id="footer" className="site-footer">
        <div className="footer-main">
          <a href="#home" className="footer-logo" aria-label="FIFT GRADE нүүр хуудас">FIFT GRADE</a>
          <div><span className="footer-label">ХОЛБОО БАРИХ</span><span>ХОЛБОО БАРИХ МЭДЭЭЛЭЛ УДАХГҮЙ НЭМЭГДЭНЭ</span></div>
          <div><span className="footer-label">БАЙРШИЛ</span><span>УЛААНБААТАР, МОНГОЛ</span></div>
          <a className="back-top" href="#home">ДЭЭШ БУЦАХ <ArrowUpRight size={15} /></a>
        </div>
        <div className="footer-bottom"><span>© FIFT GRADE 2026 · БҮХ ЭРХ ХУУЛИАР ХАМГААЛАГДСАН</span><span>МОНГОЛД БҮТЭЭВ.</span><span>ЗАХИАЛГА БҮР ӨӨРИЙН ТҮҮХТЭЙ.</span></div>
      </footer>
    </>
  )
}
