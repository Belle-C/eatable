import { useState } from 'react';
import { Link, NavLink, Navigate, Route, Routes, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight, ChevronLeft, Heart, MapPin, Minus, Plus, Search, ShoppingCart } from 'lucide-react';
import ScrollToTop from './components/ScrollToTop';
import HeroAdvertisement from './ui/HeroAdvertisement';
import CuisineBox from './ui/CuisineBox';
import logo from './assets/logo/logo_full.png';
import { stalls } from './demoData';
import './styles/globals.css';

const money = cents => '$' + (cents / 100).toFixed(2);
const action = 'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 bg-brand text-white font-bold hover:bg-green-800';
const dishes = stalls.flatMap(stall => stall.menu.map(([name, price]) => ({ name, price, stall })));

function Home({ saved, toggle }) {
  const featured = stalls[0];
  return <>
    <section className="grid items-center gap-7 md:grid-cols-[1fr_auto] md:gap-12 md:py-5">
      <div>
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">Discover Singapore’s hawker favourites</h1>
        <p className="my-5 max-w-md text-lg text-stone-700">Find a stall, browse its menu and save a favourite for your next visit.</p>
        <Link className={action} to="/hawker-centres">Explore hawkers <ArrowRight size={18}/></Link>
      </div>
      <HeroAdvertisement stallId={featured.id} stallName={featured.name} dishName={featured.menu[0][0]}
        isFavorited={saved.includes(featured.id)} onFavoriteToggle={() => toggle(featured.id)} />
    </section>
    <h2 className="mb-4 mt-9 text-2xl font-bold">Browse by cuisine</h2>
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-6 md:gap-5">
      {stalls.map(({ id }) => <Link key={id} to={'/hawker-centres?q=' + id}>
        <CuisineBox type={id} navigateOnClick={false}/>
      </Link>)}
    </div>
  </>;
}

function Directory({ saved, toggle, favourites = false }) {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const matches = stalls.filter(s => (!favourites || saved.includes(s.id)) &&
    [s.name, s.centre, s.id, ...s.menu.map(([name]) => name)].join(' ').toLowerCase().includes(q.trim().toLowerCase()));
  return <>
    <h1 className="text-3xl font-bold">{favourites ? 'My favourites' : 'Hawker stalls'}</h1>
    <label className="my-6 flex items-center gap-3 rounded-full border bg-white px-4 py-3">
      <Search size={19}/>
      <input className="w-full" type="search" aria-label="Search stalls" placeholder="Search by centre, dish or cuisine"
        value={q} onChange={e => setParams({ q: e.target.value }, { replace: true })}/>
      {q && <button onClick={() => setParams({})}>Clear</button>}
    </label>
    {!matches.length && <p>{q ? 'No matching stalls.' : 'Tap a heart to save a stall.'} <Link className="underline" to="/hawker-centres">Browse all stalls</Link></p>}
    <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
      {matches.map(s => <article key={s.id} className="relative overflow-hidden rounded-2xl bg-white shadow-sm">
        <Link to={'/stalls/' + s.id} className="block hover:bg-green-50">
          {s.photo ? <img src={s.photo} alt="" className="h-40 w-full object-cover"/> :
            <div className="grid h-40 place-items-center bg-[#edf3de]"><CuisineBox type={s.id} navigateOnClick={false} shape="circle"/></div>}
          <div className="p-4">
            <h2 className="text-xl font-bold">{s.name}</h2>
            <p className="mb-3 mt-1 flex items-center gap-1 text-sm text-stone-600"><MapPin size={15}/>{s.centre} #{s.unit}</p>
            <p className="flex justify-between"><span className="capitalize">{s.id}</span> View menu →</p>
          </div>
        </Link>
        <button className="absolute right-3 top-3 rounded-full bg-white p-3 shadow" aria-label={'Save ' + s.name}
          aria-pressed={saved.includes(s.id)} onClick={() => toggle(s.id)}><Heart size={18} fill={saved.includes(s.id) ? 'currentColor' : 'none'}/></button>
      </article>)}
    </div>
  </>;
}

function Menu({ cart, change, basket = false }) {
  const { id } = useParams();
  const stall = stalls.find(s => s.id === id);
  const [complete, setComplete] = useState(false);
  if (!basket && !stall) return <Navigate to="/hawker-centres" replace/>;
  const rows = dishes.filter(d => basket ? cart[d.name] : d.stall === stall);
  const total = dishes.reduce((sum, d) => sum + d.price * (cart[d.name] || 0), 0);
  return <section className="mx-auto max-w-2xl">
    <Link className="mb-5 inline-flex items-center" to="/hawker-centres"><ChevronLeft size={18}/> All hawkers</Link>
    <h1 className="text-3xl font-bold">{basket ? 'Your cart' : stall.name}</h1>
    {stall && <p className="mt-2">{stall.centre} #{stall.unit}</p>}
    <div className="my-6 divide-y rounded-2xl bg-white px-4 shadow-sm">
      {rows.map(({ name, price, stall }) => <div className="flex items-center justify-between gap-2 py-5" key={name}>
        <div>{basket && <Link to={'/stalls/' + stall.id} className="text-sm underline">{stall.name}</Link>}
          <h2 className="text-lg font-bold">{name}</h2><p>{money(price)}</p></div>
        <div className="flex items-center gap-3">
          {cart[name] > 0 && <><button className="rounded-full border p-2" aria-label={'Remove ' + name} onClick={() => change(name, -1)}><Minus size={18}/></button>
            <span>{cart[name]}</span></>}
          <button className="rounded-full bg-brand p-2 text-white" aria-label={'Add ' + name} onClick={() => change(name, 1)}><Plus size={20}/></button>
        </div>
      </div>)}
    </div>
    {!rows.length && <p role="status">{complete ? 'Demo complete. No order was sent or payment taken.' : 'Your cart is empty.'}</p>}
    {total > 0 && (basket ? <>
      <p className="mb-4 flex justify-between text-xl font-bold">Total <span>S{money(total)}</span></p>
      <button className={action} onClick={() => { change(null); setComplete(true); }}>Simulate order</button>
    </> : <Link className={action} to="/cart">View cart · {money(total)}</Link>)}
  </section>;
}

// Embedded browsers can block storage. Keep the demo usable in memory there.
function useSession(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem(key)) ?? initial;
    } catch {
      return initial;
    }
  });
  return [value, next => {
    setValue(next);
    try {
      sessionStorage.setItem(key, JSON.stringify(next));
    } catch {
      // State still lasts until the page is reloaded.
    }
  }];
}

export default function Demo() {
  const [saved, setSaved] = useSession('eatable.saved', []);
  const [cart, setCart] = useSession('eatable.cart', {});
  const count = Object.values(cart).reduce((sum, n) => sum + n, 0);
  function toggle(id) {
    const next = saved.includes(id) ? saved.filter(s => s !== id) : [...saved, id];
    setSaved(next);
  }
  function change(name, delta) {
    const next = name ? { ...cart, [name]: (cart[name] || 0) + delta } : {};
    setCart(next);
  }
  return <>
    <ScrollToTop/>
    <header className="bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-4 font-bold sm:gap-7 sm:px-8">
        <Link className="sm:mr-auto" to="/"><img src={logo} alt="Eatable" className="w-20 sm:w-32"/></Link>
        <NavLink className="hidden sm:block" to="/">Home</NavLink>
        <NavLink to="/hawker-centres">Hawkers</NavLink>
        <NavLink to="/favourites" aria-label="Favourites" className="flex gap-2"><Heart/><span className="hidden sm:inline">Favourites</span></NavLink>
        <Link to="/cart" aria-label={'Cart, ' + count + ' items'} className="flex gap-2 rounded-full bg-brand px-3 py-2 text-white"><ShoppingCart size={21}/>{count}</Link>
      </nav>
    </header>
    <p className="bg-[#e7eedc] p-2 text-center text-sm">Student demo · Sample menus · No real orders</p>
    <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
      <Routes>
        <Route path="/" element={<Home saved={saved} toggle={toggle}/>}/>
        <Route path="/hawker-centres" element={<Directory saved={saved} toggle={toggle}/>}/>
        <Route path="/favourites" element={<Directory saved={saved} toggle={toggle} favourites/>}/>
        <Route path="/stalls/:id" element={<Menu cart={cart} change={change}/>}/>
        <Route path="/cart" element={<Menu basket cart={cart} change={change}/>}/>
        <Route path="*" element={<Navigate to="/" replace/>}/>
      </Routes>
    </main>
  </>;
}
