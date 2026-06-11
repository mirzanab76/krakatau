import { MAPS, WA } from '../data'

export default function Visit() {
  return (
    <section className="block" id="visit">
      <div className="wrap">
        <div data-animate>
          <div className="eyebrow">アクセス · Kunjungi Kami</div>
          <h2 className="title">
            Sampai jumpa di <em>Krakatau</em>
          </h2>
        </div>
        <div className="loc" data-animate>
          <div className="info">
            <h3>Informasi Kunjungan</h3>
            <div className="locrow">
              <div className="ic">📍</div>
              <div>
                <div className="k">Alamat</div>
                <div className="val">Dusun Kedaleman, Kemiren, Glagah, Kab. Banyuwangi, Jawa Timur 68432</div>
              </div>
            </div>
            <div className="locrow">
              <div className="ic">🕒</div>
              <div>
                <div className="k">Jam Buka</div>
                <div className="val">Buka setiap hari mulai pukul 08.00 WIB</div>
              </div>
            </div>
            <div className="locrow">
              <div className="ic">💰</div>
              <div>
                <div className="k">Kisaran Harga</div>
                <div className="val">Rp 25.000 – 50.000 per orang</div>
              </div>
            </div>
            <div className="locrow">
              <div className="ic">📞</div>
              <div>
                <div className="k">Telepon / WhatsApp</div>
                <div className="val">0812-3899-3229</div>
              </div>
            </div>
            <div className="locrow">
              <div className="ic">🧭</div>
              <div>
                <div className="k">Plus Code</div>
                <div className="val">Q8VG+GC Kemiren · Dine-in &amp; Takeaway</div>
              </div>
            </div>
            <div className="visit-actions">
              <a className="btn btn-gold" href={MAPS} target="_blank" rel="noopener">
                Buka di Google Maps
              </a>
              <a className="btn btn-ghost" href={WA} target="_blank" rel="noopener">
                Chat WhatsApp
              </a>
            </div>
          </div>
          <div className="map">
            <div className="pin">Kemiren, Banyuwangi</div>
            <iframe
              title="Lokasi Krakatau"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=Krakatau%20Coffee%20Bakery%20Kemiren%20Banyuwangi&output=embed"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
