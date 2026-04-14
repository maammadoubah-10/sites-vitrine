import './index.css'

const WHATSAPP_NUMBER = '221788999516' // ← Remplace par ton vrai numéro

const services = [
  {
    id: 'set',
    tag: 'Divination',
    title: 'Set — Lecture du Destin',
    desc: 'À travers les symboles sacrés tracés dans le sable, le marabout révèle les secrets de votre passé, présent et avenir. Rien ne lui échappe — amour, travail, famille, santé.',
    img: '/img_set.jpeg',
    msg: "Bonjour, je souhaite une consultation Set (lecture du destin). Pouvez-vous me donner plus d'informations ?",
  },
  {
    id: 'nob',
    tag: 'Amour & Attraction',
    title: "Nob 24h — Rituel d'Amour",
    desc: "Puissant rituel ancestral pour éveiller des sentiments profonds et durables chez l'être aimé. Résultats en 24 heures. Discret, confidentiel, garanti.",
    img: '/img_touki.jpeg ',
    msg: "Bonjour, je souhaite des informations sur le Nob 24h (rituel d'amour).",
  },
  {
    id: 'bayre',
    tag: 'Commerce & Prospérité',
    title: 'Bayre — Protection & Richesse',
    desc: 'Talismans et prières spéciaux pour commerçants et entrepreneurs. Attire les clients, multiplie les ventes et protège votre activité des énergies négatives et de la jalousie.',
    img: '/img_bayre.jpeg',
    msg: 'Bonjour, je souhaite des informations sur le Bayre pour mon commerce.',
  },
  {
    id: 'touki',
    tag: 'Voyage & Exil',
    title: 'Touki — Faciliter le Voyage',
    desc: "Prières et gris-gris puissants pour lever tous les obstacles à votre voyage : visa, papiers, frontières. Que votre chemin vers l'étranger soit ouvert et béni.",
    img: '/img_nob.jpeg',
    msg: "Bonjour, je souhaite des informations sur le Touki (facilitation du voyage et des papiers).",
  },
]

const WaIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
)

const EyeIcon = ({ size = 52 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <ellipse cx="32" cy="32" rx="28" ry="14" stroke="#C9A84C" strokeWidth="1.5"/>
    <circle cx="32" cy="32" r="9" fill="rgba(201,168,76,0.1)" stroke="#C9A84C" strokeWidth="1.5"/>
    <circle cx="32" cy="32" r="3.5" fill="#C9A84C"/>
    <line x1="32" y1="4" x2="32" y2="13" stroke="#C9A84C" strokeWidth="1" opacity="0.5"/>
    <line x1="32" y1="51" x2="32" y2="60" stroke="#C9A84C" strokeWidth="1" opacity="0.5"/>
    <line x1="4" y1="32" x2="13" y2="32" stroke="#C9A84C" strokeWidth="1" opacity="0.5"/>
    <line x1="51" y1="32" x2="60" y2="32" stroke="#C9A84C" strokeWidth="1" opacity="0.5"/>
  </svg>
)

function WhatsAppBtn({ msg, label = 'Consulter via WhatsApp' }) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`
  return (
    <a className="wa-btn" href={url} target="_blank" rel="noopener noreferrer">
      <WaIcon /> {label}
    </a>
  )
}

function ServiceCard({ service, delay }) {
  return (
    <div className="service-card" style={{ animationDelay: `${delay}ms` }}>
      <div className="card-img-wrap">
        <img src={service.img} alt={service.title} />
        <div className="card-overlay" />
        <span className="card-tag">{service.tag}</span>
      </div>
      <div className="card-body">
        <h3 className="card-title">{service.title}</h3>
        <p className="card-desc">{service.desc}</p>
        <div className="card-divider" />
        <WhatsAppBtn msg={service.msg} />
      </div>
    </div>
  )
}

export default function App() {
  const waMain = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Bonjour, je souhaite une consultation avec le marabout.')}`
  return (
    <>
      <div className="stars-bg" />
      <nav className="navbar">
        <div className="navbar-brand">
          <EyeIcon size={32} />
          <span className="navbar-title">Marabout Cheikh</span>
        </div>
        <ul className="navbar-links">
          <li><a href="#services">Services</a></li>
          <li><a href="#apropos">À propos</a></li>
          <li><a href={waMain} target="_blank" rel="noopener noreferrer">Contact</a></li>
        </ul>
      </nav>

      <section className="hero">
        <div className="hero-ornament"><EyeIcon size={72} /></div>
        <span className="hero-badge">✦ Sciences Mystiques &amp; Ésotériques ✦</span>
        <h1 className="hero-title">Marabout<br />Cheikh</h1>
        <p className="hero-subtitle">
          Maître des arts mystiques, guide spirituel reconnu pour sa puissance et sa discrétion.
          Amour, argent, voyage, destin — il illumine votre chemin.
        </p>
        <a className="hero-cta" href={waMain} target="_blank" rel="noopener noreferrer">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#0D0A06">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Consultation Gratuite
        </a>
      </section>

      <div className="trust-strip">
        <div className="trust-item"><span>✦</span> Discrétion absolue</div>
        <div className="trust-item"><span>✦</span> Résultats garantis</div>
        <div className="trust-item"><span>✦</span> Disponible 7j/7</div>
        <div className="trust-item"><span>✦</span> Expertise 80+ ans</div>
        <div className="trust-item"><span>✦</span> Consultation à distance</div>
      </div>

      <section className="section" id="services">
        <div className="section-header">
          <div className="section-eyebrow">Nos Prestations</div>
          <h2 className="section-title">Services Mystiques</h2>
        </div>
        <div className="services-grid">
          {services.map((s, i) => (
            <ServiceCard key={s.id} service={s} delay={i * 100} />
          ))}
        </div>
      </section>

      <section className="about-section" id="apropos">
        <div className="about-inner">
          <div className="about-icon"><EyeIcon size={48} /></div>
          <h2 className="about-title">Qui est Marabout Cheikh ?</h2>
          <p className="about-text">
            Héritier d'une longue lignée de marabouts, Cheikh pratique les arts mystiques depuis plus de 30 ans.
            Reconnu dans toute l'Afrique de l'Ouest pour sa puissance spirituelle et sa droiture, il a guidé des milliers de personnes
            vers la lumière. Que ce soit pour l'amour, la prospérité, la protection ou le voyage, sa parole est un talisman en elle-même.
            Chaque consultation est traitée avec le plus grand secret et le respect le plus total.
          </p>
        </div>
      </section>

      <footer>
        <p>© 2025 <strong>Marabout Cheikh</strong> — Tous droits réservés ✦ Confidentiel &amp; Discret</p>
      </footer>
    </>
  )
}
