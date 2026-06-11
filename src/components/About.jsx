import { images } from '../data'

export default function About() {
  return (
    <section className="block" id="about">
      <div className="wrap split">
        <div data-animate>
          <div className="eyebrow">私たちの物語 · Cerita Kami</div>
          <h2 className="title">
            Sebuah pelarian rasa
            <br />
            bertema <em>Jepang</em>
          </h2>
          <p className="lead">
            Krakatau lahir di Banyuwangi sebagai ruang yang berbeda — coffeeshop bertema Jepang yang memadukan
            arsitektur kayu hangat, ketenangan, dan cita rasa kopi terbaik.
          </p>
          <div className="points">
            <div className="point">
              <div className="ic">🏯</div>
              <div>
                <h4>Arsitektur yang menenangkan</h4>
                <p>Bangunan bertema Jepang yang membuat setiap kunjungan terasa seperti perjalanan singkat ke negeri sakura.</p>
              </div>
            </div>
            <div className="point">
              <div className="ic">📻</div>
              <div>
                <h4>Barang antik yang hidup</h4>
                <p>Kamera, piringan hitam, radio, hingga teleskop — bukan sekadar pajangan, semuanya masih berfungsi.</p>
              </div>
            </div>
            <div className="point">
              <div className="ic">🍰</div>
              <div>
                <h4>Rasa yang berkualitas</h4>
                <p>Makanan dan minuman dibuat dari bahan pilihan, untuk pengalaman yang nikmat sampai tegukan terakhir.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="media" data-animate>
          <img src={images.building} alt="Bangunan Krakatau" />
          <div className="frame" />
          <div className="tag">Kemiren · Banyuwangi</div>
        </div>
      </div>
    </section>
  )
}
