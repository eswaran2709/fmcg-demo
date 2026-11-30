
export const cats = [
  ['shampoo', 'Natural Shampoos', 'bottle', '#6b8f5e', ['Aloe & Hibiscus Shampoo', 'Neem Anti-Dandruff Shampoo', 'Reetha Shikakai Shampoo', 'Argan Repair Shampoo']],
  ['oil', 'Herbal Hair Oils', 'oil', '#b8860b', ['Bhringraj Hair Oil', 'Onion & Amla Hair Oil', 'Coconut Rosemary Oil', 'Brahmi Scalp Oil']],
  ['soap', 'Natural Soaps', 'soap', '#a0785a', ['Sandalwood Soap', 'Charcoal Detox Soap', 'Honey Oat Soap', 'Neem Tulsi Soap']],
  ['facewash', 'Face Washes', 'tube', '#6fb08f', ['Turmeric Face Wash', 'Green Tea Face Wash', 'Vitamin C Face Wash', 'Rose Clay Face Wash']],
  ['skin', 'Skincare', 'jar', '#c99a8a', ['Kumkumadi Face Serum', 'Aloe Gel Moisturiser', 'Saffron Night Cream', 'Rosewater Toner']],
  ['body', 'Body Care', 'lotion', '#8fa36b', ['Shea Body Lotion', 'Cocoa Body Butter', 'Lavender Body Wash', 'Coffee Body Scrub']],
  ['cosmetics', 'Cosmetics', 'tube', '#b5645f', ['Beetroot Lip Balm', 'Kajal Natural Kohl', 'Tinted Sunscreen SPF 40', 'Rose Lip Tint']],
  ['essentials', 'Personal Care', 'bottle', '#7a9aa8', ['Herbal Hand Wash', 'Neem Hand Sanitizer', 'Talc-Free Body Powder', 'Aloe Shaving Gel']]
].map(([id, name, type, color, items]) => ({
  id,
  name,
  type,
  color,
  items,
  img: `${import.meta.env.BASE_URL}images/cat-${id}.svg`
}))

const ing = [
  'Aloe vera',
  'Neem',
  'Amla',
  'Coconut oil',
  'Shea butter',
  'Turmeric',
  'Sandalwood',
  'Rose water',
  'Tulsi',
  'Almond oil'
]

const today = new Date()

export const money = n => '₹' + Number(n).toLocaleString('en-IN')

export const products = cats.flatMap((c, ci) =>
  c.items.map((name, i) => {
    const n = ci * 4 + i
    const price = 149 + ((n * 53) % 380)
    const id = 'p' + (n + 1)

    return {
      id,
      sku: `KX-${c.id.slice(0, 3).toUpperCase()}-${100 + n}`,
      name,
      cat: c.id,
      type: c.type,
      color: c.color,
      price,
      mrp: Math.round(price * (1.15 + (n % 4) * 0.08)),
      stock: n % 9 === 0 ? 4 : 20 + (n * 7) % 60,
      img: `${import.meta.env.BASE_URL}images/${id}.svg`,
      desc: `${name} is crafted in small batches with plant-based actives and no harsh sulphates, parabens or artificial colour.`,
      ingredients: [
        ing[n % 10],
        ing[(n + 3) % 10],
        ing[(n + 6) % 10]
      ],
      benefits: [
        'Gentle on daily use',
        'Dermatologically tested',
        'Cruelty-free'
      ],
      usage: 'Apply a small amount, massage gently and rinse or leave on as directed.',
      tag: n % 5 === 0 ? 'Best Seller' : n % 7 === 0 ? 'New' : '',
      published: true,
      featured: n % 3 === 0
    }
  })
)

const people = [
  'Aarav Nair',
  'Diya Menon',
  'Rohan Iyer',
  'Meera Rao',
  'Kabir Shah',
  'Ananya Das',
  'Vikram Singh',
  'Isha Kapoor',
  'Neha Gupta',
  'Arjun Reddy',
  'Sana Khan',
  'Priya Patel'
]

const flow = [
  'Order Placed',
  'Confirmed',
  'Processing',
  'Packed',
  'Shipped',
  'Out for Delivery',
  'Delivered',
  'Cancelled'
]

const orders = Array.from({ length: 15 }, (_, i) => {
  const a = products[(i * 3) % 30]
  const b = products[(i * 5 + 1) % 30]

  const items = [
    { id: a.id, name: a.name, price: a.price, q: 1 + i % 2 },
    { id: b.id, name: b.name, price: b.price, q: 1 }
  ]

  const sub = items.reduce((s, x) => s + x.price * x.q, 0)
  const delivery = sub >= 999 ? 0 : 60
  const st = flow[i % 8 === 7 ? 7 : (i % 7)]

  return {
    id: 'KX' + (1000200 + i),
    date: new Date(today - i * 2 * 864e5).toISOString().slice(0, 10),
    status: st,
    cust: {
      name: people[i % 12],
      mobile: '98450' + (10000 + i * 137),
      email: people[i % 12].split(' ')[0].toLowerCase() + '@mail.com',
      address: `${12 + i}, Green Park`,
      city: 'Bengaluru',
      state: 'Karnataka',
      pin: '5600' + (10 + i)
    },
    items,
    subtotal: sub,
    discount: 0,
    delivery,
    total: sub + delivery,
    tracking: '',
    notes: ''
  }
})

export const coupons = [
  {
    code: 'WELCOME10',
    type: 'pct',
    value: 10,
    min: 299,
    limit: 500,
    used: 42,
    expires: '2027-12-31',
    active: true
  },
  {
    code: 'NATURAL100',
    type: 'fixed',
    value: 100,
    min: 799,
    limit: 200,
    used: 18,
    expires: '2027-12-31',
    active: true
  },
  {
    code: 'FESTIVE20',
    type: 'pct',
    value: 20,
    min: 1499,
    limit: 100,
    used: 7,
    expires: '2027-12-31',
    active: true
  }
]

export const flowSteps = flow

export const seed = {
  products,
  orders,
  coupons,
  settings: {
    name: 'KAINOVEX',
    tagline: 'Natural care, honestly made',
    phone: '+91 9342994698',
    email: 'kainovexoffic@gmail.com',
    freeShip: 999,
    shipFee: 60,
    hero: 'Rooted in nature. Made for your everyday.',
    heroSub: 'Herbal shampoos, oils, soaps and skincare — small-batch, plant-powered.',
    announce: 'Free delivery above ₹999 · Use WELCOME10 for 10% off'
  }
}
