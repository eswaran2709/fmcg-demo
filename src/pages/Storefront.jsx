
import { useState, useLayoutEffect, useRef } from 'react'
import {
  Link,
  NavLink,
  Outlet,
  useNavigate,
  useParams
} from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import {
  ShoppingBag,
  X,
  Plus,
  Minus,
  Leaf,
  Check,
  Menu
} from 'lucide-react'
import { useStore } from '../store'
import { cats, money, flowSteps } from '../data'

// Image component with GitHub Pages path compatibility
export const Img = ({ src, alt, className = '' }) => {
  const [bad, setBad] = useState(false)

  const imageSrc = src?.startsWith('/images/')
    ? `/fmcg-demo${src}`
    : src

  return bad ? (
    <div className={'grid place-items-center bg-sage/40 ' + className}>
      <Leaf />
    </div>
  ) : (
    <img
      src={imageSrc}
      alt={alt}
      loading="lazy"
      onError={() => setBad(true)}
      className={className}
    />
  )
}

const Row = ({ a, b, bold }) => (
  <div className={'flex justify-between ' + (bold ? 'text-base font-bold' : '')}>
    <span>{a}</span>
    <span>{b}</span>
  </div>
)

export function Layout() {
  const {
    cart,
    settings,
    setDrawer,
    drawer,
    lines,
    setQty,
    subtotal,
    discount,
    delivery,
    total,
    code,
    setCode,
    cp,
    toast
  } = useStore()

  const [menu, setMenu] = useState(false)
  const nav = useNavigate()
  const n = cart.reduce((s, c) => s + c.q, 0)

  return (
    <div>
      <div className="bg-forest py-2 text-center text-xs text-ivory">
        {settings.announce}
      </div>

      <header className="sticky top-0 z-30 border-b border-forest/10 bg-ivory/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link to="/" className="font-serif text-3xl font-bold tracking-wide">
            {settings.name}
          </Link>

          <nav
            className={
              'absolute left-0 top-full w-full flex-col gap-4 bg-ivory p-5 md:static md:flex md:w-auto md:flex-row md:gap-8 md:p-0 ' +
              (menu ? 'flex' : 'hidden')
            }
            onClick={() => setMenu(false)}
          >
            {[
              ['/shop', 'Shop'],
              ['/shop?c=shampoo', 'Hair'],
              ['/shop?c=skin', 'Skin'],
              ['/track', 'Track order']
            ].map(([t, l]) => (
              <NavLink
                key={l}
                to={t}
                className="text-sm hover:text-moss"
              >
                {l}
              </NavLink>
            ))}

            <Link to="/admin" className="text-sm text-moss">
              Owner dashboard
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setDrawer(true)}
              className="relative p-2"
              aria-label="Cart"
            >
              <ShoppingBag />
              {n > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-moss text-[10px] text-white">
                  {n}
                </span>
              )}
            </button>

            <button
              className="p-2 md:hidden"
              onClick={() => setMenu(!menu)}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="mt-24 bg-forest py-14 text-ivory">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-3">
          <div>
            <div className="font-serif text-3xl">{settings.name}</div>
            <p className="mt-2 text-sm opacity-70">{settings.tagline}</p>
          </div>

          <div className="text-sm opacity-80">
            {settings.email}
            <br />
            {settings.phone}
          </div>

          <div className="text-sm opacity-80">
            Cash on delivery across India
            <br />
            Cruelty-free · Plant-based
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {drawer && (
          <>
            <motion.div
              key="o"
              className="fixed inset-0 z-40 bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawer(false)}
            />

            <motion.aside
              key="d"
              className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-ivory p-6"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            >
              <div className="mb-4 flex justify-between">
                <h3 className="font-serif text-2xl">Your cart</h3>
                <button onClick={() => setDrawer(false)}>
                  <X />
                </button>
              </div>

              <div className="flex-1 space-y-4 overflow-auto">
                {!lines.length && (
                  <p className="text-sm opacity-60">
                    Your cart is empty. Browse the shop to add products.
                  </p>
                )}

                {lines.map(l => (
                  <div key={l.id} className="flex gap-3">
                    <Img
                      src={l.img}
                      alt={l.name}
                      className="h-20 w-20 rounded-xl object-cover"
                    />

                    <div className="flex-1">
                      <div className="text-sm font-medium">{l.name}</div>
                      <div className="text-sm">{money(l.price)}</div>

                      <div className="mt-1 flex items-center gap-2">
                        <button onClick={() => setQty(l.id, l.q - 1)}>
                          <Minus size={16} />
                        </button>
                        {l.q}
                        <button onClick={() => setQty(l.id, l.q + 1)}>
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 border-t border-forest/10 pt-4 text-sm">
                <input
                  className="inp"
                  placeholder="Coupon code (try WELCOME10)"
                  value={code}
                  onChange={e => setCode(e.target.value)}
                />

                {code && (
                  <p className={cp ? 'text-moss' : 'text-red-700'}>
                    {cp ? `${cp.code} applied` : 'Coupon not valid for this cart'}
                  </p>
                )}

                <Row a="Subtotal" b={money(subtotal)} />
                <Row a="Discount" b={'-' + money(discount)} />
                <Row a="Delivery" b={delivery ? money(delivery) : 'Free'} />
                <Row a="Total" b={money(total)} bold />

                <button
                  disabled={!lines.length}
                  className="btn w-full disabled:opacity-40"
                  onClick={() => {
                    setDrawer(false)
                    nav('/checkout')
                  }}
                >
                  Checkout
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-forest px-5 py-3 text-sm text-ivory"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Card({ p, i = 0 }) {
  const { add } = useStore()

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (i % 4) * 0.07 }}
      className="group"
    >
      <Link
        to={'/product/' + p.id}
        className="relative block overflow-hidden rounded-3xl bg-cream"
      >
        <Img
          src={p.img}
          alt={p.name}
          className="aspect-square w-full object-cover transition duration-700 group-hover:scale-110"
        />

        {p.tag && (
          <span className="absolute left-3 top-3 rounded-full bg-forest px-3 py-1 text-xs text-ivory">
            {p.tag}
          </span>
        )}

        {p.stock < 1 && (
          <span className="absolute inset-0 grid place-items-center bg-ivory/70 text-sm">
            Out of stock
          </span>
        )}
      </Link>

      <div className="mt-3 flex items-start justify-between gap-2">
        <div>
          <div className="font-serif text-xl leading-tight">{p.name}</div>
          <div className="text-sm">
            <b>{money(p.price)}</b>{' '}
            <s className="opacity-50">{money(p.mrp)}</s>{' '}
            <span className="text-moss">
              {Math.round(100 - p.price / p.mrp * 100)}% off
            </span>
          </div>
        </div>

        <button
          disabled={p.stock < 1}
          onClick={() => add(p.id)}
          className="rounded-full border border-forest p-2 transition hover:bg-forest hover:text-ivory disabled:opacity-30"
          aria-label="Add to cart"
        >
          <Plus size={16} />
        </button>
      </div>
    </motion.div>
  )
}

const Rail = ({ title, items }) => (
  <section className="mx-auto mt-24 max-w-7xl px-5">
    <div className="flex items-end justify-between">
      <h2 className="font-serif text-4xl">{title}</h2>
      <Link to="/shop" className="text-sm underline">View all</Link>
    </div>

    <div className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-4">
      {items.map((p, i) => (
        <Card key={p.id} p={p} i={i} />
      ))}
    </div>
  </section>
)

export function Home() {
  const { products, settings } = useStore()
  const ref = useRef()
  const live = products.filter(p => p.published)

  useLayoutEffect(() => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return

    const c = gsap.context(() => {
      gsap.from('.rv', {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out'
      })

      gsap.to('.float', {
        y: -16,
        repeat: -1,
        yoyo: true,
        duration: 2.6,
        ease: 'sine.inOut',
        stagger: 0.4
      })
    }, ref)

    return () => c.revert()
  }, [])

  return (
    <div>
      <section
        ref={ref}
        className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2"
      >
        <div>
          <h1 className="rv font-serif text-5xl font-semibold leading-[1.05] md:text-7xl">
            {settings.hero}
          </h1>

          <p className="rv mt-6 max-w-md text-lg opacity-75">
            {settings.heroSub}
          </p>

          <div className="rv mt-8 flex gap-3">
            <Link to="/shop" className="btn">Shop the range</Link>
            <Link to="/shop?c=oil" className="btn2">Hair oils</Link>
          </div>
        </div>

        <div className="relative h-[420px] md:h-[520px]">
          {live.slice(0, 3).map((p, i) => (
            <Img
              key={p.id}
              src={p.img}
              alt={p.name}
              className={
                'float absolute rounded-[2rem] object-cover shadow-xl ' +
                [
                  'left-0 top-8 h-64 w-52 md:h-80 md:w-64',
                  'right-0 top-0 h-56 w-48 md:h-72 md:w-56',
                  'bottom-0 left-1/4 h-52 w-44 md:h-64 md:w-52'
                ][i]
              }
            />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5">
        <h2 className="font-serif text-4xl">Shop by category</h2>

        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {cats.map(c => (
            <Link
              key={c.id}
              to={'/shop?c=' + c.id}
              className="group relative overflow-hidden rounded-3xl"
            >
              <Img
                src={c.img}
                alt={c.name}
                className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <span className="absolute bottom-3 left-3 rounded-full bg-ivory px-4 py-1.5 text-sm">
                {c.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Rail
        title="Best sellers"
        items={live.filter(p => p.tag === 'Best Seller' || p.featured).slice(0, 8)}
      />

      <section className="mx-auto mt-24 max-w-4xl px-5 text-center">
        <h2 className="font-serif text-4xl md:text-5xl">
          Ten ingredients you can pronounce.
        </h2>
        <p className="mt-4 opacity-75">
          Neem, amla, aloe, shea, turmeric — sourced from small farms, blended in small batches and never tested on animals.
        </p>
      </section>

      <Rail
        title="New arrivals"
        items={live.filter(p => p.tag === 'New').concat(live.slice(-4)).slice(0, 4)}
      />

      <section className="mx-auto mt-24 grid max-w-7xl gap-4 px-5 md:grid-cols-3">
        {[
          '“My scalp has never felt calmer.” — Meera, Bengaluru',
          '“The sandalwood soap smells like my grandmother’s home.” — Rohan, Chennai',
          '“Finally, a face wash that is gentle and works.” — Diya, Kochi'
        ].map(t => (
          <blockquote key={t} className="rounded-3xl bg-cream p-8 font-serif text-xl">
            {t}
          </blockquote>
        ))}
      </section>
    </div>
  )
}

export function Shop() {
  const { products } = useStore()
  const p0 = new URLSearchParams(location.search)

  const [c, setC] = useState(p0.get('c') || '')
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('')
  const [max, setMax] = useState(600)
  const [inStock, setIn] = useState(false)

  let l = products.filter(p =>
    p.published &&
    (!c || p.cat === c) &&
    p.name.toLowerCase().includes(q.toLowerCase()) &&
    p.price <= max &&
    (!inStock || p.stock > 0)
  )

  if (sort === 'lo') l = [...l].sort((a, b) => a.price - b.price)
  if (sort === 'hi') l = [...l].sort((a, b) => b.price - a.price)

  return (
    <div className="mx-auto max-w-7xl px-5 py-10">
      <h1 className="font-serif text-5xl">The collection</h1>

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          onClick={() => setC('')}
          className={'rounded-full border px-4 py-1.5 text-sm ' + (!c ? 'bg-forest text-ivory' : '')}
        >
          All
        </button>

        {cats.map(x => (
          <button
            key={x.id}
            onClick={() => setC(x.id)}
            className={'rounded-full border px-4 py-1.5 text-sm ' + (c === x.id ? 'bg-forest text-ivory' : '')}
          >
            {x.name}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-4">
        <input
          className="inp"
          placeholder="Search products"
          value={q}
          onChange={e => setQ(e.target.value)}
        />

        <select className="inp" value={sort} onChange={e => setSort(e.target.value)}>
          <option value="">Featured</option>
          <option value="lo">Price: low to high</option>
          <option value="hi">Price: high to low</option>
        </select>

        <label className="flex items-center gap-2 text-sm">
          Up to {money(max)}
          <input
            type="range"
            min="150"
            max="600"
            value={max}
            onChange={e => setMax(+e.target.value)}
          />
        </label>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={inStock}
            onChange={e => setIn(e.target.checked)}
          />
          In stock only
        </label>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-4">
        {l.map((p, i) => <Card key={p.id} p={p} i={i} />)}
      </div>

      {!l.length && (
        <p className="mt-10 opacity-60">
          No products match. Try widening the price range or clearing the search.
        </p>
      )}
    </div>
  )
}

const Acc = ({ t, children }) => {
  const [o, s] = useState(false)

  return (
    <div className="mt-4 border-t border-forest/15 pt-3">
      <button className="flex w-full justify-between font-medium" onClick={() => s(!o)}>
        {t}
        <Plus className={'transition ' + (o ? 'rotate-45' : '')} size={18} />
      </button>

      <AnimatePresence>
        {o && (
          <motion.p
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden pt-2 text-sm opacity-80"
          >
            {children}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Product() {
  const { id } = useParams()
  const { products, add } = useStore()
  const p = products.find(x => x.id === id)
  const [q, setQ] = useState(1)
  const nav = useNavigate()

  if (!p) return <p className="p-10">Product not found.</p>

  return (
    <div className="mx-auto max-w-7xl px-5 py-10">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="overflow-hidden rounded-3xl bg-cream">
          <Img
            src={p.img}
            alt={p.name}
            className="aspect-square w-full cursor-zoom-in object-cover transition duration-500 hover:scale-125"
          />
        </div>

        <div>
          <h1 className="font-serif text-5xl">{p.name}</h1>

          <div className="mt-3 text-xl">
            <b>{money(p.price)}</b>{' '}
            <s className="opacity-50">{money(p.mrp)}</s>{' '}
            <span className="text-moss">
              {Math.round(100 - p.price / p.mrp * 100)}% off
            </span>
          </div>

          <p className="mt-4 opacity-80">{p.desc}</p>

          <p className={'mt-3 text-sm ' + (p.stock > 0 ? 'text-moss' : 'text-red-700')}>
            {p.stock > 10 ? 'In stock' : p.stock > 0 ? `Only ${p.stock} left` : 'Out of stock'}
            {' · SKU '}{p.sku}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3 rounded-full border px-4 py-2">
              <button onClick={() => setQ(Math.max(1, q - 1))}>
                <Minus size={16} />
              </button>
              {q}
              <button onClick={() => setQ(q + 1)}>
                <Plus size={16} />
              </button>
            </div>

            <button disabled={p.stock < 1} className="btn disabled:opacity-40" onClick={() => add(p.id, q)}>
              Add to cart
            </button>

            <button
              disabled={p.stock < 1}
              className="btn2"
              onClick={() => {
                add(p.id, q)
                nav('/checkout')
              }}
            >
              Buy now
            </button>
          </div>

          <Acc t="Ingredients">{p.ingredients.join(', ')}</Acc>
          <Acc t="Benefits">{p.benefits.join(' · ')}</Acc>
          <Acc t="How to use">{p.usage}</Acc>
        </div>
      </div>

      <Rail
        title="You may also like"
        items={products.filter(x => x.cat === p.cat && x.id !== p.id && x.published).slice(0, 4)}
      />
    </div>
  )
}

export function Checkout() {
  const s = useStore()
  const nav = useNavigate()

  const [f, setF] = useState({
    name: '',
    mobile: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pin: '',
    note: ''
  })

  const [err, setErr] = useState('')

  const set = k => e => setF({ ...f, [k]: e.target.value })

  const go = e => {
    e.preventDefault()

    if (!/^\d{10}$/.test(f.mobile)) {
      return setErr('Enter a 10-digit mobile number.')
    }

    const id = s.placeOrder(f)
    if (id) nav('/track/' + id + '?new=1')
  }

  if (!s.lines.length) {
    return (
      <div className="p-16 text-center">
        <p>Your cart is empty.</p>
        <Link to="/shop" className="btn mt-4">Go to shop</Link>
      </div>
    )
  }

  return (
    <form
      onSubmit={go}
      className="mx-auto grid max-w-6xl gap-10 px-5 py-10 md:grid-cols-[1.3fr_1fr]"
    >
      <div className="space-y-3">
        <h1 className="font-serif text-5xl">Checkout</h1>

        {[
          ['name', 'Full name'],
          ['mobile', 'Mobile number'],
          ['email', 'Email'],
          ['address', 'Address'],
          ['city', 'City'],
          ['state', 'State'],
          ['pin', 'Postal code'],
          ['note', 'Delivery instructions']
        ].map(([k, l]) => (
          <input
            key={k}
            required={k !== 'note'}
            type={k === 'email' ? 'email' : 'text'}
            className="inp"
            placeholder={l}
            value={f[k]}
            onChange={set(k)}
          />
        ))}

        {err && <p className="text-sm text-red-700">{err}</p>}
      </div>

      <div className="h-fit space-y-2 rounded-3xl bg-cream p-6 text-sm">
        <h3 className="font-serif text-2xl">Order summary</h3>

        {s.lines.map(l => (
          <Row key={l.id} a={`${l.name} × ${l.q}`} b={money(l.price * l.q)} />
        ))}

        <Row a="Discount" b={'-' + money(s.discount)} />
        <Row a="Delivery" b={s.delivery ? money(s.delivery) : 'Free'} />
        <Row a="Total (pay on delivery)" b={money(s.total)} bold />

        <button className="btn mt-3 w-full">Place order</button>
      </div>
    </form>
  )
}

export function Track() {
  const { id } = useParams()
  const { orders } = useStore()

  const [v, setV] = useState(id || '')
  const [sid, setSid] = useState(id || '')

  const o = orders.find(x => x.id === sid.trim().toUpperCase())
  const isNew = location.search.includes('new')
  const idx = o ? flowSteps.indexOf(o.status) : 0

  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      {isNew && o && (
        <div className="mb-8 rounded-3xl bg-moss p-8 text-ivory">
          <Check />
          <h2 className="font-serif text-3xl">
            Thank you, {o.cust.name.split(' ')[0]}. Your order is placed.
          </h2>
          <p className="text-sm opacity-80">
            Order ID {o.id} · Pay {money(o.total)} on delivery
          </p>
        </div>
      )}

      <h1 className="font-serif text-5xl">Track your order</h1>

      <div className="mt-5 flex gap-2">
        <input
          className="inp"
          placeholder="Order ID, e.g. KX1000200"
          value={v}
          onChange={e => setV(e.target.value)}
        />
        <button className="btn" onClick={() => setSid(v)}>Track</button>
      </div>

      {sid && !o && (
        <p className="mt-6 text-sm text-red-700">
          No order found with that ID. Check the ID from your confirmation page.
        </p>
      )}

      {o && (
        <div className="mt-8">
          <p className="text-sm opacity-70">
            {o.items.map(i => `${i.name} × ${i.q}`).join(', ')}
            {o.tracking && ` · Tracking ${o.tracking}`}
          </p>

          <div className="mt-6 space-y-3">
            {(o.status === 'Cancelled' ? ['Order Placed', 'Cancelled'] : flowSteps.slice(0, 7)).map((s, i) => {
              const done = o.status === 'Cancelled' ? true : i <= idx

              return (
                <motion.div
                  key={s}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-4"
                >
                  <span className={'grid h-9 w-9 place-items-center rounded-full ' + (done ? (s === 'Cancelled' ? 'bg-red-700' : 'bg-moss') + ' text-white' : 'bg-cream')}>
                    {done ? <Check size={16} /> : i + 1}
                  </span>
                  <span className={done ? 'font-medium' : 'opacity-50'}>{s}</span>
                </motion.div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
