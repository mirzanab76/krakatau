import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { gallery } from '../data'

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('semua')
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [visibleCount, setVisibleCount] = useState(10)
  const gridRef = useRef(null)

  // Filter items
  const filteredGallery = gallery.filter(
    (item) => activeCategory === 'semua' || item.cat === activeCategory
  )

  // Reset visible count when category changes
  useEffect(() => {
    setVisibleCount(10)
  }, [activeCategory])

  // Trigger stagger animation when category changes or visibleCount changes
  useEffect(() => {
    if (gridRef.current) {
      const cells = gridRef.current.querySelectorAll('.gcell')
      if (cells.length > 0) {
        // Reset state for anim
        gsap.set(cells, { opacity: 0, y: 15, scale: 0.95 })
        // Stagger in
        gsap.to(cells, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.04,
          ease: 'power3.out',
          overwrite: 'auto'
        })
      }
    }
  }, [activeCategory, visibleCount])

  const openLightbox = (index) => {
    setLightboxIndex(index)
    // Disable body scroll when lightbox is open
    if (window.__lenis) window.__lenis.stop()
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setLightboxIndex(null)
    // Re-enable body scroll
    if (window.__lenis) window.__lenis.start()
    document.body.style.overflow = ''
  }

  const navigateLightbox = (direction) => {
    if (lightboxIndex === null) return
    let newIndex = lightboxIndex + direction
    if (newIndex < 0) newIndex = filteredGallery.length - 1
    if (newIndex >= filteredGallery.length) newIndex = 0
    setLightboxIndex(newIndex)
  }

  // Handle keyboard events in lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowRight') navigateLightbox(1)
      if (e.key === 'ArrowLeft') navigateLightbox(-1)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [lightboxIndex, filteredGallery])

  const displayedGallery = filteredGallery.slice(0, visibleCount)

  return (
    <section className="block" id="gallery">
      <div className="wrap">
        <div className="tac" data-animate>
          <div className="eyebrow row-center">ギャラリー · Galeri</div>
          <h2 className="title">
            Setiap sudut, sebuah <em>cerita</em>
          </h2>
          <p className="lead lead-center">
            Suasana otentik Kyoto tradisional dipadukan dengan kehangatan kopi dan hidangan pilihan di Krakatau.
          </p>

          {/* Filter Categories */}
          <div className="gallery-filters">
            {[
              { id: 'semua', label: 'Semua' },
              { id: 'suasana', label: 'Suasana & Ruang' },
              { id: 'menu', label: 'Menu & Makanan' },
              { id: 'detail', label: 'Detail & Antik' },
            ].map((cat) => (
              <button
                key={cat.id}
                className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="gallery" ref={gridRef}>
          {displayedGallery.map((g, i) => (
            <div
              className={`gcell ${g.cls || ''}`}
              key={`${activeCategory}-${i}`}
              onClick={() => openLightbox(i)}
            >
              <img src={g.src} alt={g.cap} loading="lazy" />
              <div className="gcell-overlay">
                <span className="cap">{g.cap}</span>
                <span className="tag-micro">{g.cat.toUpperCase()}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        {filteredGallery.length > 10 && (
          <div className="tac" style={{ marginTop: '48px' }} data-animate>
            {visibleCount < filteredGallery.length ? (
              <button
                className="btn btn-ghost"
                onClick={() => setVisibleCount(filteredGallery.length)}
              >
                Lihat Lainnya
              </button>
            ) : (
              <button
                className="btn btn-ghost"
                onClick={() => setVisibleCount(10)}
              >
                Tampilkan Lebih Sedikit
              </button>
            )}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox} aria-label="Tutup">
            ✕
          </button>
          <button
            className="lightbox-nav prev"
            onClick={(e) => {
              e.stopPropagation()
              navigateLightbox(-1)
            }}
            aria-label="Sebelumnya"
          >
            ‹
          </button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img
              src={filteredGallery[lightboxIndex].src}
              alt={filteredGallery[lightboxIndex].cap}
            />
            <div className="lightbox-caption">
              <h3>{filteredGallery[lightboxIndex].cap}</h3>
              <p className="lightbox-meta">
                Kategori: {filteredGallery[lightboxIndex].cat.toUpperCase()}
              </p>
            </div>
          </div>
          <button
            className="lightbox-nav next"
            onClick={(e) => {
              e.stopPropagation()
              navigateLightbox(1)
            }}
            aria-label="Selanjutnya"
          >
            ›
          </button>
        </div>
      )}
    </section>
  )
}
