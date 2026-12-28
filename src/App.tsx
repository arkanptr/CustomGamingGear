import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import './App.css'
import heroBanner from '../Gear That Defines You.png'
import headsetImage from '../Purple RGB Gaming Headset Setup.png'
import deskSetupImage from '../Purple Cyber Gaming Desk Setup.png'
import keyboardImage from '../Purple RGB Mechanical Keyboard Setup.png'
import mouseImage from '../Neon Purple Gaming Mouse on CGG Mat.png'

type Product = {
  id: number
  name: string
  category: string
  art: 'keyboard' | 'mouse' | 'headset' | 'pad'
  image?: string
  badge?: string
  price: string
}

type CartItem = Product & {
  quantity: number
  cartKey: string
  configuration?: {
    finish: string
    layout: string
    budget: string
  }
}

const products: Product[] = [
  { id: 1, name: 'Mechanical Keyboard', category: 'Keyboard', art: 'keyboard', image: keyboardImage, badge: 'Customizable', price: 'Est. Rp 1.500.000' },
  { id: 2, name: 'Gaming Mouse', category: 'Mouse', art: 'mouse', image: mouseImage, badge: 'Customizable', price: 'Est. Rp 950.000' },
  { id: 3, name: 'Mousepad', category: 'Deskmat', art: 'pad', image: deskSetupImage, badge: 'Customizable', price: 'Est. Rp 450.000' },
  { id: 4, name: 'Gaming Headset', category: 'Headset', art: 'headset', image: headsetImage, badge: 'Customizable', price: 'Est. Rp 1.200.000' },
]

function Icon({ name, size = 20 }: { name: 'search' | 'user' | 'cart' | 'menu' | 'close' | 'arrow' | 'truck' | 'shield' | 'support' | 'quality' | 'location' | 'phone' | 'whatsapp'; size?: number }) {
  const paths: Record<typeof name, ReactNode> = {
    search: <><circle cx="11" cy="11" r="6" /><path d="m20 20-5-5" /></>,
    user: <><circle cx="12" cy="8" r="3.5" /><path d="M5 21c.7-4.2 3-6.3 7-6.3s6.3 2.1 7 6.3" /></>,
    cart: <><path d="M3 4h2l2.2 11h9.9l2.1-8H6" /><circle cx="9" cy="19" r="1" /><circle cx="17" cy="19" r="1" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    arrow: <><path d="M5 12h14M14 7l5 5-5 5" /></>,
    truck: <><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7z" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></>,
    shield: <><path d="M12 3 5 6v5c0 4.8 2.8 8 7 10 4.2-2 7-5.2 7-10V6z" /><path d="m9 12 2 2 4-4" /></>,
    support: <><path d="M4 13v-2a8 8 0 0 1 16 0v2M4 13h3v5H5a1 1 0 0 1-1-1zM20 13h-3v5h2a1 1 0 0 0 1-1zM17 18c-1 2-2.5 3-5 3" /></>,
    quality: <><path d="m12 3 2.6 5.3 5.9.9-4.3 4.1 1 5.9-5.2-2.7-5.2 2.7 1-5.9-4.3-4.1 5.9-.9z" /></>,
    location: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    phone: <><path d="M7 3H4.5A1.5 1.5 0 0 0 3 4.5C3 13.6 10.4 21 19.5 21a1.5 1.5 0 0 0 1.5-1.5V17l-4-1.5-1.5 2c-3.6-1.5-6.5-4.4-8-8l2-1.5z" /></>,
    whatsapp: <><path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z" /><path d="M9 7.5c.4-.2.8-.2 1.1.3l.7 1.4c.1.3 0 .6-.2.8l-.6.6c.7 1.4 1.7 2.4 3.1 3.1l.6-.6c.2-.2.5-.3.8-.2l1.4.7c.5.3.5.7.3 1.1-.3.7-1 1.2-1.8 1.1-3.8-.3-7-3.5-7.3-7.3-.1-.8.4-1.5 1.1-1.8Z" /></>,
  }
  return <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function ProductArt({ product, small = false }: { product: Product; small?: boolean }) {
  return (
    <div className={`product-art ${small ? 'small' : ''} ${product.image ? 'has-image' : ''}`} aria-hidden="true">
      {product.image ? (
        <img className="product-photo" src={product.image} alt="" />
      ) : product.art === 'keyboard' ? (
        <div className="keyboard-art">
          <div className="keyboard-keys">{Array.from({ length: 42 }).map((_, i) => <i key={i} />)}</div>
          <span className="mouse-cable" />
        </div>
      ) : product.art === 'mouse' ? (
        <div className="mouse-art"><span /><i /></div>
      ) : (
        <div className="pad-art"><span /><i /></div>
      )}
    </div>
  )
}

function App() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [selectedProduct, setSelectedProduct] = useState<Product>(products[0])
  const [finish, setFinish] = useState('Purple')
  const [layout, setLayout] = useState('Compact')
  const [budget, setBudget] = useState('Balanced')
  const [activeSection, setActiveSection] = useState('home')
  const searchTriggerRef = useRef<HTMLButtonElement>(null)
  const cartTriggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!toast) return
    const timeout = window.setTimeout(() => setToast(''), 2200)
    return () => window.clearTimeout(timeout)
  }, [toast])

  useEffect(() => {
    const handleHashChange = () => {
      const section = window.location.hash.slice(1) || 'home'
      setActiveSection(section)
    }
    handleHashChange()
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    if (!searchOpen && !cartOpen) return
    const frame = window.requestAnimationFrame(() => {
      if (searchOpen) document.querySelector<HTMLInputElement>('#site-search')?.focus()
      if (cartOpen) document.querySelector<HTMLButtonElement>('.cart-header .icon-button')?.focus()
    })
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Tab') {
        const panel = searchOpen
          ? document.querySelector<HTMLElement>('.search-panel')
          : document.querySelector<HTMLElement>('.cart-panel')
        const focusable = panel?.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled]), a[href]')
        if (!focusable?.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
        return
      }
      if (event.key !== 'Escape') return
      if (searchOpen) {
        setSearchOpen(false)
        searchTriggerRef.current?.focus()
      }
      if (cartOpen) {
        setCartOpen(false)
        cartTriggerRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleEscape)
    return () => {
      window.cancelAnimationFrame(frame)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [searchOpen, cartOpen])

  const addToCart = (product: Product) => {
    setCart((items) => {
      const cartKey = `product-${product.id}`
      const existing = items.find((item) => item.cartKey === cartKey)
      if (existing) return items.map((item) => item.cartKey === cartKey ? { ...item, quantity: item.quantity + 1 } : item)
      return [...items, { ...product, quantity: 1, cartKey }]
    })
    setToast(`${product.name} added to your cart`)
  }

  const addConfiguredBuild = () => {
    const configuration = { finish, layout, budget }
    const cartKey = `configured-${selectedProduct.id}-${finish}-${layout}-${budget}`.toLowerCase()
    setCart((items) => {
      const existing = items.find((item) => item.cartKey === cartKey)
      if (existing) return items.map((item) => item.cartKey === cartKey ? { ...item, quantity: item.quantity + 1 } : item)
      return [...items, { ...selectedProduct, quantity: 1, cartKey, configuration }]
    })
    setToast(`${selectedProduct.name} configuration added to your cart`)
  }

  const removeFromCart = (cartKey: string) => setCart((items) => items.filter((item) => item.cartKey !== cartKey))
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  const orderRequestMessage = encodeURIComponent([
    'Hi CGG, I would like to submit an order request:',
    ...cart.map((item) => `- ${item.name} x${item.quantity}${item.configuration ? ` (${item.configuration.finish}, ${item.configuration.layout}, ${item.configuration.budget})` : ''}`),
    '',
    'Please confirm availability and current pricing.',
  ].join('\n'))
  const orderRequestUrl = `https://wa.me/6281223161100?text=${orderRequestMessage}`
  const searchProducts = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const query = new FormData(event.currentTarget).get('query')?.toString().trim() ?? ''
    if (!query) {
      setToast('Enter a product name or category to search.')
      return
    }
    const match = products.find((product) => `${product.name} ${product.category}`.toLowerCase().includes(query.toLowerCase()))
    if (!match) {
      setToast('No matching gear found.')
      return
    }
    setSearchOpen(false)
    window.requestAnimationFrame(() => document.getElementById(`product-${match.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }))
    setToast(`${match.name} is in the collection.`)
  }

  const closeMenu = () => setMenuOpen(false)
  const closeSearch = () => {
    setSearchOpen(false)
    window.requestAnimationFrame(() => searchTriggerRef.current?.focus())
  }
  const closeCart = () => {
    setCartOpen(false)
    window.requestAnimationFrame(() => cartTriggerRef.current?.focus())
  }

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="CGG home" onClick={closeMenu}>
          <span className="brand-mark">C<span>G</span></span>
          <span className="brand-name">CGG</span>
        </a>
        <nav className={`${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
          <a className={activeSection === 'home' ? 'active' : ''} href="#home" onClick={closeMenu}>Home</a>
          <a className={activeSection === 'products' ? 'active' : ''} href="#products" onClick={closeMenu}>Shop</a>
          <a className={activeSection === 'customize' || activeSection === 'customizer' ? 'active' : ''} href="#customize" onClick={closeMenu}>Customize</a>
          <a className={activeSection === 'about' ? 'active' : ''} href="#about" onClick={closeMenu}>About</a>
          <a className={activeSection === 'support' ? 'active' : ''} href="#support" onClick={closeMenu}>Support</a>
        </nav>
        <div className="nav-actions">
          <button ref={searchTriggerRef} className="icon-button search-trigger" type="button" aria-label="Search" onClick={() => setSearchOpen(true)}><Icon name="search" /></button>
          <a className="icon-button account-button" href="https://wa.me/6281223161100" target="_blank" rel="noopener noreferrer" aria-label="Account assistance via WhatsApp"><Icon name="user" /></a>
          <button ref={cartTriggerRef} className="icon-button cart-button" type="button" aria-label={`Cart with ${cartCount} items`} onClick={() => setCartOpen(true)}>
            <Icon name="cart" /><span>{cartCount}</span>
          </button>
          <button className="icon-button menu-button" type="button" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)}>
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid" />
          <div className="hero-copy">
            <p className="eyebrow">CUSTOM GAMING GEAR</p>
            <h1>Gear That<br /><span>Defines You.</span></h1>
            <p>Gaming gear built around your style, needs, and budget.</p>
            <a className="primary-button" href="#customize">Start Customizing <Icon name="arrow" size={16} /></a>
          </div>
          <div className="hero-visual">
            <img className="hero-banner" src={heroBanner} alt="" />
            <div className="hero-glow" />
          </div>
        </section>

        <section className="customize-strip" id="customize">
          <div className="section-heading">
            <div>
              <p className="eyebrow">BUILD YOUR OWN</p>
              <h2>Customize Your Gear</h2>
              <p>Choose a product, then select a finish, layout, and budget.</p>
            </div>
            <a className="text-link" href="#customizer">View steps <Icon name="arrow" size={15} /></a>
          </div>
          <div className="custom-steps">
            {[
              ['1', 'Choose Product'],
              ['2', 'Choose a Finish'],
              ['3', 'Pick a Layout'],
              ['4', 'Set a Budget'],
            ].map(([number, label], index) => (
              <button className={index === 0 ? 'active' : ''} type="button" key={number} onClick={() => document.getElementById('customizer')?.scrollIntoView({ behavior: 'smooth' })}>
                <span>{number}</span>{label}
              </button>
            ))}
          </div>
        </section>

        <section className="customizer" id="customizer">
          <div className="customizer-preview">
            <p className="eyebrow">PRODUCT PREVIEW</p>
            <div className={`preview-stage ${finish.toLowerCase()}`}>
              <ProductArt product={selectedProduct} />
            </div>
          </div>
          <div className="customizer-controls">
            <p className="eyebrow">MAKE IT YOURS</p>
            <h2>Build a setup that fits you.</h2>
            <fieldset>
              <legend>1. Product</legend>
              <div className="option-row">
                {products.slice(0, 4).map((product) => (
                  <button className={selectedProduct.id === product.id ? 'selected' : ''} type="button" key={product.id} onClick={() => setSelectedProduct(product)}>
                    {product.category}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>2. Finish</legend>
              <div className="swatches">
                {['Purple', 'Pink', 'Blue', 'Neutral'].map((color) => (
                  <button className={finish === color ? 'selected' : ''} type="button" key={color} onClick={() => setFinish(color)} aria-label={`${color} finish`}>
                    <span className={color.toLowerCase()} />
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>3. Layout & budget</legend>
              <div className="option-row">
                {['Compact', 'Standard'].map((value) => <button className={layout === value ? 'selected' : ''} type="button" key={value} onClick={() => setLayout(value)}>{value}</button>)}
              </div>
              <div className="option-row">
                {['Essential', 'Balanced', 'Premium'].map((value) => <button className={budget === value ? 'selected' : ''} type="button" key={value} onClick={() => setBudget(value)}>{value}</button>)}
              </div>
            </fieldset>
            <button className="primary-button full" type="button" onClick={addConfiguredBuild}>
              Add Configuration to Cart <Icon name="cart" size={17} />
            </button>
            <p className="fine-print">Selections are preferences; availability and final pricing are confirmed with CGG.</p>
          </div>
        </section>

        <section className="products" id="products">
          <div className="section-heading">
            <div>
              <p className="eyebrow">OUR COLLECTION</p>
              <h2>Explore The Gear</h2>
              <p>Everyday gaming gear with custom details.</p>
            </div>
            <a className="text-link" href="#customize">Start customizing <Icon name="arrow" size={15} /></a>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" id={`product-${product.id}`} key={product.id}>
                {product.badge && <span className="product-badge">{product.badge}</span>}
                <button className="product-visual" type="button" aria-label={`Customize ${product.name}`} onClick={() => { setSelectedProduct(product); document.getElementById('customizer')?.scrollIntoView({ behavior: 'smooth' }) }}>
                  <ProductArt product={product} small />
                </button>
                <div className="product-info">
                  <div>
                    <h3>{product.name}</h3>
                    <p>{product.category}</p>
                  </div>
                  <button type="button" className="add-button" aria-label={`Add ${product.name} to cart`} onClick={() => addToCart(product)}>+</button>
                </div>
                <p className="product-price">{product.price}</p>
              </article>
            ))}
          </div>
          <p className="price-disclaimer">Prices shown are illustrative estimates. Contact CGG to confirm current pricing.</p>
        </section>

        <section className="feature-band" id="about">
          <div className="feature-intro">
            <p className="eyebrow">BUILT AROUND YOU</p>
            <h2>Make Your Setup<br /><span>Your Own.</span></h2>
          </div>
          <div className="feature-list">
            <article>
              <span className="feature-number">01</span>
              <div><h3>Personal Style</h3><p>Choose design and color options that reflect your character.</p></div>
            </article>
            <article>
              <span className="feature-number">02</span>
              <div><h3>Flexible Choices</h3><p>Explore products, finishes, layouts, and budgets for your setup.</p></div>
            </article>
            <article>
              <span className="feature-number">03</span>
              <div><h3>Clear Guidance</h3><p>Simple choices help you plan a setup around your preferences.</p></div>
            </article>
          </div>
        </section>

        <section className="occasion">
          <div className="occasion-card">
            <div className="occasion-copy">
              <p className="eyebrow">PERSONAL GAMING SETUP</p>
              <h2>Perfect For<br />Every Play</h2>
              <p>One setup. Your signature.</p>
              <a className="primary-button" href="#customize">Find Your Style <Icon name="arrow" size={16} /></a>
            </div>
            <div className="showcase-art">
              <img src={deskSetupImage} alt="CGG gaming desk with purple keyboard, mouse and desk mat" />
            </div>
          </div>
        </section>

        <section className="benefits" id="support">
          {[
            ['truck', 'Shipping Options', 'Ask about delivery to your area'],
            ['shield', 'Payment Details', 'Confirm available payment methods'],
            ['support', 'Gear Guidance', 'Get help choosing your setup'],
            ['quality', 'Custom Choices', 'Explore options for your setup'],
          ].map(([icon, title, text]) => (
            <article key={title}>
              <Icon name={icon as 'truck' | 'shield' | 'support' | 'quality'} size={28} />
              <div><h3>{title}</h3><p>{text}</p></div>
            </article>
          ))}
        </section>

        <section className="contact-location" aria-labelledby="contact-location-heading">
          <div className="contact-location-location">
            <div className="contact-location-icon"><Icon name="location" size={30} /></div>
            <div>
              <p className="eyebrow">LOCATION</p>
              <h2 id="contact-location-heading">FIND US &amp; GET IN TOUCH</h2>
            </div>
          </div>
          <a
            className="primary-button location-button"
            href="https://maps.app.goo.gl/5FZ4kvYtM5U9TUFn9"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="location" size={16} />
            VIEW LOCATION
          </a>
          <div className="contact-location-contact">
            <div className="contact-location-icon"><Icon name="phone" size={24} /></div>
            <div>
              <p className="eyebrow">CONTACT PERSON</p>
              <a className="phone-link" href="tel:+6281223161100">081223161100</a>
            </div>
          </div>
          <a
            className="whatsapp-button"
            href="https://wa.me/6281223161100"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" size={18} />
            CONTACT VIA WHATSAPP
          </a>
        </section>
      </main>

      <footer>
        <a className="brand" href="#home" aria-label="CGG home">
          <span className="brand-mark">C<span>G</span></span>
          <span className="brand-name">CGG</span>
        </a>
        <p>Gear That Defines You.</p>
        <p className="footer-copy">© 2026 CGG · Custom Gaming Gear.</p>
      </footer>

      {searchOpen && (
        <div className="overlay" role="dialog" aria-modal="true" aria-label="Search">
          <button className="overlay-backdrop" type="button" aria-label="Close search" onClick={closeSearch} />
          <div className="search-panel">
            <button className="icon-button" type="button" aria-label="Close search" onClick={closeSearch}><Icon name="close" /></button>
            <form onSubmit={searchProducts}>
              <label htmlFor="site-search">Search CGG</label>
              <div><Icon name="search" /><input id="site-search" name="query" type="search" placeholder="Search by product or category..." autoFocus /></div>
            </form>
          </div>
        </div>
      )}

      {cartOpen && (
        <div className="overlay" role="dialog" aria-modal="true" aria-label="Shopping cart">
          <button className="overlay-backdrop" type="button" aria-label="Close cart" onClick={closeCart} />
          <aside className="cart-panel">
            <div className="cart-header"><div><p className="eyebrow">SHOPPING CART</p><h2>Your Cart</h2></div><button className="icon-button" type="button" aria-label="Close cart" onClick={closeCart}><Icon name="close" /></button></div>
            {cart.length === 0 ? (
              <div className="empty-cart"><Icon name="cart" size={36} /><h3>Your cart is empty</h3><p>Browse the collection and add an item to your cart.</p><button className="primary-button" type="button" onClick={() => { closeCart(); document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }) }}>View Collection</button></div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <article className="cart-item" key={item.cartKey}>
                      <div className="cart-item-thumbnail"><ProductArt product={item} small /></div>
                      <div className="cart-item-details">
                        <h3>{item.name}</h3>
                        <p>{item.category} · Qty {item.quantity}</p>
                        {item.configuration && <p>{item.configuration.finish} · {item.configuration.layout} · {item.configuration.budget}</p>}
                        <p className="product-price">{item.price}</p>
                      </div>
                      <button type="button" aria-label={`Remove ${item.name}`} onClick={() => removeFromCart(item.cartKey)}>Remove</button>
                    </article>
                  ))}
                </div>
                <div className="cart-footer">
                  <a className="primary-button full" href={orderRequestUrl} target="_blank" rel="noopener noreferrer">Submit Order Request</a>
                  <p className="fine-print">Confirm availability and current pricing with CGG on WhatsApp.</p>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  )
}

export default App
