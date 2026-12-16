import { useEffect, useRef, useState } from 'react';
import './App.css';
import privateRoomPhoto from './assets/room-3-in-1.jpg';
import twoPersonPhoto from './assets/room-2-in-1.jpg';
import threePersonPhoto from './assets/room-1-in-1.jpg';

const EMAIL_ADDRESS = 'emmanuelwepia@gmail.com';
const EMAIL_SUBJECT = '5 Star Hostel room enquiry';

const rooms = [
  { type: '3 in 1', price: 'GH₵5,000', people: 3, title: 'Shared accommodation for three residents.', photo: threePersonPhoto, photoAlt: 'Shared dorm room with bunk beds', category: 'SHARED ROOM · 3 RESIDENTS' },
  { type: '2 in 1', price: 'GH₵6,500', people: 2, title: 'Shared accommodation for two residents.', photo: twoPersonPhoto, photoAlt: 'Shared room with two separate beds', category: 'SHARED ROOM · 2 RESIDENTS' },
  { type: '1 in 1', price: 'GH₵8,300', people: 1, title: 'A private room for one resident.', photo: privateRoomPhoto, photoAlt: 'Private single room with one bed', category: 'PRIVATE ROOM · 1 RESIDENT' },
];
const sliderRooms = [rooms[2], rooms[1], rooms[0]];
const roomKinds = [
  { prefix: 'P', count: 5, type: '1 in 1', price: 'GH₵8,300' },
  { prefix: 'D', count: 10, type: '2 in 1', price: 'GH₵6,500' },
  { prefix: 'T', count: 20, type: '3 in 1', price: 'GH₵5,000' },
];

function App() {
  const [page, setPage] = useState(() => window.location.hash === '#rooms' ? 'rooms' : window.location.hash === '#details' ? 'details' : 'home');
  const [selection, setSelection] = useState(null);
  const [floor, setFloor] = useState(1);
  const [selectedTile, setSelectedTile] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [slide, setSlide] = useState(0);
  const [formMessage, setFormMessage] = useState('');
  const touchStart = useRef(null);

  const navigate = (nextPage, anchor = '') => {
    setPage(nextPage);
    setMobileMenuOpen(false);
    window.history.replaceState(null, '', `#${nextPage === 'home' ? 'home' : nextPage}`);
    if (anchor) {
      window.setTimeout(() => document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' }), 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const chooseRoom = (type, price, place = '') => {
    setSelection({ type, price, place });
    setSelectedTile(place ? place.split(' · Room ')[1] : '');
  };

  useEffect(() => {
    const onKeyDown = (event) => {
      if (page !== 'home') return;
      if (event.key === 'ArrowLeft') setSlide((current) => (current + sliderRooms.length - 1) % sliderRooms.length);
      if (event.key === 'ArrowRight') setSlide((current) => (current + 1) % sliderRooms.length);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [page]);

  const chooseFloor = (nextFloor) => {
    setFloor(nextFloor);
    setSelectedTile('');
    if (selection?.place) setSelection(null);
  };

  const buildEnquiryBody = (form) => {
    const formData = new FormData(form);
    const name = String(formData.get('fullName') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    const school = String(formData.get('school') || '').trim();
    const programme = String(formData.get('programme') || '').trim();
    const message = String(formData.get('message') || '').trim();
    return [
      'Room enquiry for 5 Star Hostel',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `School: ${school || 'Not provided'}`,
      `Programme: ${programme || 'Not provided'}`,
      `Room: ${selection.type} (${selection.price})`,
      selection.place ? `Preferred room: ${selection.place}` : '',
      message ? `Message: ${message}` : '',
    ].filter(Boolean).join('\n');
  };

  const sendViaWhatsApp = (event) => {
    event.preventDefault();
    if (!selection) {
      navigate('rooms');
      return;
    }
    const form = event.currentTarget.closest('form');
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const body = buildEnquiryBody(form);
    window.open(`https://wa.me/233594449025?text=${encodeURIComponent(body)}`, '_blank', 'noopener,noreferrer');
    setFormMessage('Choose WhatsApp selected. Press Send in WhatsApp to deliver your enquiry.');
  };

  const sendViaEmail = (event) => {
    event.preventDefault();
    if (!selection) {
      navigate('rooms');
      return;
    }
    const form = event.currentTarget.closest('form');
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const body = buildEnquiryBody(form);
    const href = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(EMAIL_SUBJECT)}&body=${encodeURIComponent(body)}`;
    setFormMessage('Choose email selected. Your email app should open with the enquiry ready.');
    window.location.href = href;
  };

  const currentRoom = sliderRooms[slide];
  const handleSliderTouchStart = (event) => {
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };
  const handleSliderTouchEnd = (event) => {
    if (!touchStart.current) return;
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStart.current.x;
    const deltaY = touch.clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(deltaX) < 50 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
    setSlide((current) => (current + (deltaX < 0 ? 1 : sliderRooms.length - 1)) % sliderRooms.length);
  };

  return (
    <>
      <div className="top"><div className="wrap"><span>5 Star Hostel · Winneba</span><span>Opposite Winnesec SHS</span></div></div>
      <header className="nav">
        <div className="wrap">
          <a className="brand" href="#home" aria-label="5 Star Hostel home" onClick={(event) => { event.preventDefault(); navigate('home'); }}>
            <span className="mark" aria-hidden="true">5</span><span>5 Star Hostel<small>WINNEBA · GHANA</small></span>
          </a>
          <button className="menu-toggle" aria-expanded={mobileMenuOpen} aria-controls="siteNav" aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMobileMenuOpen((open) => !open)}><span /><span /></button>
          <nav className={`nav-links${mobileMenuOpen ? ' open' : ''}`} id="siteNav">
            <button onClick={() => navigate('home')}>Home</button><button onClick={() => navigate('home', 'rooms')}>Rooms &amp; rates</button><button onClick={() => navigate('home', 'gallery')}>The hostel</button><button className="nav-book" onClick={() => navigate('rooms')}>Choose a room</button>
          </nav>
        </div>
      </header>

      <main>
        {page === 'home' && <section className="screen active" id="home">
          <section className="hero"><div className="wrap hero-grid"><div><p className="eyebrow">Student accommodation in Winneba</p><h1>Stay opposite Winnesec SHS</h1><p className="lede">Choose from three room types at 5 Star Hostel, directly opposite Winnesec SHS. Free Wi-Fi and utilities are included; electricity is paid separately.</p><div className="actions"><button className="btn primary" onClick={() => navigate('rooms')}>Book a room</button><button className="btn secondary" onClick={() => navigate('home', 'gallery')}>View the rooms</button></div><div className="hero-meta"><span><strong>105 rooms</strong>across three floors</span><span><strong>Free Wi-Fi</strong>included</span></div></div><div className="hero-photo"><img src={threePersonPhoto} alt="Shared hostel room with bunk beds" /><div className="caption"><span>5 Star Hostel · Winneba</span><strong>A bright, practical place to stay</strong></div></div></div></section>
          <div className="stats"><div className="wrap stats-row"><div className="stat"><strong>3</strong><span>room types</span></div><div className="stat"><strong>3</strong><span>floors</span></div><div className="stat"><strong>105</strong><span>rooms in the building</span></div></div></div>
          <section className="section" id="rooms"><div className="wrap"><div className="section-head"><h2>Find the right room for you</h2><p className="intro">Choose the room size that suits your budget. Continue to select a room and send an enquiry.</p></div><div className="cards">{[rooms[0], rooms[1], rooms[2]].map((room) => <article className="card" key={room.type}><h3>{room.type}</h3><p>{room.title}</p><div className="price">{room.price}<small>per academic year</small></div><button className="btn" onClick={() => navigate('rooms')}>View room options</button></article>)}</div></div></section>
          <section className="section gallery" id="gallery"><div className="wrap"><div className="section-head slider-heading"><div><h2>Explore the room types</h2><p className="intro">Compare the three room options and choose what suits you.</p></div><p className="photo-note">Room photos supplied for this website</p></div><div className="room-slider" aria-label="Room type examples" aria-roledescription="carousel"><div className="slider-stage" onTouchStart={handleSliderTouchStart} onTouchEnd={handleSliderTouchEnd} onTouchCancel={() => { touchStart.current = null; }}><article className="room-slide"><div className="slide-photo"><img src={currentRoom.photo} alt={currentRoom.photoAlt} /><span className="photo-tag">Room photo</span></div><div className="slide-copy"><p className="slide-index">{currentRoom.category}</p><h3>{currentRoom.type}</h3><p>{currentRoom.title}</p><div className="slide-price">{currentRoom.price}<small>per academic year</small></div><button className="btn slide-cta" onClick={() => { chooseRoom(currentRoom.type, currentRoom.price); navigate('rooms'); }}>Choose this room</button><p className="photo-credit">Room photo supplied for this website</p></div></article></div><div className="slider-controls"><button className="slider-arrow" type="button" aria-label="Previous room" onClick={() => setSlide((current) => (current + sliderRooms.length - 1) % sliderRooms.length)}>‹</button><div className="slider-dots" role="group" aria-label="Choose room photo">{sliderRooms.map((room, index) => <button key={room.type} className={`slider-dot${slide === index ? ' active' : ''}`} type="button" aria-label={`Show ${room.type} room example`} aria-pressed={slide === index} onClick={() => setSlide(index)} />)}</div><span className="slider-count" aria-live="polite">{String(slide + 1).padStart(2, '0')} <span>/ 03</span></span><button className="slider-arrow" type="button" aria-label="Next room" onClick={() => setSlide((current) => (current + 1) % sliderRooms.length)}>›</button></div></div></div></section>
          <section className="amenities section" id="amenities"><div className="wrap"><div className="section-head"><h2>The essentials, made simple</h2><p className="intro">Clear details for a comfortable stay in Winneba.</p></div><div className="amenity-list"><Amenity icon="wifi" title="Free Wi-Fi" detail="Included with your stay" /><Amenity icon="water" title="Utilities included" detail="Water and other stated utilities" /><Amenity icon="pin" title="Close to Winnesec SHS" detail="Located directly opposite the school" /><Amenity icon="power" title="Electricity" detail="Paid separately according to usage" /></div></div></section>
        </section>}

        {page === 'rooms' && <section className="screen active" id="roomsPage"><div className="wrap"><p className="crumb"><button onClick={() => navigate('home')}>Home</button> / Choose a room</p><h1 className="page-title">Choose your room</h1><p className="page-intro">Select a room type, or choose a specific room by floor. Your selection will be carried to the enquiry form.</p><BookingProgress step={1} /><div className="selection-layout"><div><div className="room-options">{rooms.map((room) => <button type="button" className={`option${selection?.type === room.type && !selection?.place ? ' selected' : ''}`} key={room.type} aria-pressed={selection?.type === room.type && !selection?.place} onClick={() => chooseRoom(room.type, room.price)}><h3>{room.type}</h3><p>{room.type === '1 in 1' ? 'Private room for one resident' : `Shared room for ${room.people} residents`}</p><div className="price">{room.price}<small>per academic year</small></div><span className="select-label">Select this room</span></button>)}</div><section className="floors"><h2>Or choose by floor</h2><p>Each floor has 5 private rooms, 10 two-person rooms, and 20 three-person rooms. The hostel confirms availability when they reply.</p><div className="tabs">{[1, 2, 3].map((number) => <button key={number} className={floor === number ? 'active' : ''} onClick={() => chooseFloor(number)}>Floor {number}</button>)}</div><div className="counts"><span><strong>5</strong> private</span><span><strong>10</strong> two-person</span><span><strong>20</strong> three-person</span></div><div className="room-grid">{roomKinds.flatMap((kind) => Array.from({ length: kind.count }, (_, index) => {
            const roomNumber = `${kind.prefix}${String(index + 1).padStart(2, '0')}`;
            const place = `Floor ${floor} · Room ${roomNumber}`;
            return <button key={roomNumber} type="button" className={`room-tile${selectedTile === roomNumber ? ' selected' : ''}`} title={`${kind.type} · ${place}`} aria-label={`${kind.type} · ${place}`} onClick={() => chooseRoom(kind.type, kind.price, place)}>{roomNumber}</button>;
          }))}</div><div className="legend">Choose a room number; the hostel confirms availability when they respond</div></section><p className="summary-note">Free Wi-Fi and utilities are included. Electricity is paid separately.</p></div><aside className="side-summary"><h2>Your selection</h2><p className="picked">{selection ? `${selection.type} · ${selection.price}${selection.place ? ` · ${selection.place}` : ''}` : 'Choose a room type or a specific room to continue.'}</p><button className="continue" disabled={!selection} onClick={() => navigate('details')}>Continue to your details</button></aside></div></div></section>}

        {page === 'details' && <section className="screen active" id="detailsPage"><div className="wrap"><p className="crumb"><button onClick={() => navigate('home')}>Home</button> / <button onClick={() => navigate('rooms')}>Choose a room</button> / Your details</p><h1 className="page-title">Your details</h1><p className="page-intro">Leave your contact information and choose how to send your enquiry.</p><BookingProgress step={2} /><div className="details-layout"><form className="form-box"><div className="form-grid"><Field label="Full name" name="fullName" autoComplete="name" required placeholder="Your full name" /><Field label="Phone number" name="phone" type="tel" autoComplete="tel" required placeholder="024 000 0000" /><Field label="School" name="school" autoComplete="organization" placeholder="Your school" /><Field label="Programme (optional)" name="programme" placeholder="Your programme" /><div className="field full"><label htmlFor="message">Message (optional)</label><textarea id="message" name="message" placeholder="Preferred move-in date or a question" /></div></div><p className="send-label">Choose one option to send your enquiry</p><div className="send-options"><button className="send send-whatsapp" type="button" onClick={sendViaWhatsApp}>Send by WhatsApp</button><button className="send send-email" type="button" onClick={sendViaEmail}>Send by Email</button></div>{formMessage && <div className="success" role="status" style={{ display: 'block' }}>{formMessage}</div>}</form><aside className="review"><h2>Room selected</h2><p><strong>{selection?.type || 'No room selected'}</strong></p><p>{selection ? `${selection.price} per academic year` : ''}</p><p>{selection?.place || ''}</p><button className="change" onClick={() => navigate('rooms')}>Change room selection</button><p className="summary-note">Wi-Fi and utilities included; electricity is separate.</p></aside></div></div></section>}
      </main>
      <footer className="foot"><div className="wrap"><strong>5 Star Hostel · Winneba</strong><span>Opposite Winnesec SHS</span><span className="footer-contact"><a href="https://wa.me/233594449025" target="_blank" rel="noreferrer">WhatsApp · 059 444 9025</a><a href="mailto:emmanuelwepia@gmail.com">Email the hostel</a></span></div></footer>
    </>
  );
}

function Field({ label, name, type = 'text', ...props }) {
  return <div className="field"><label htmlFor={name}>{label}</label><input id={name} name={name} type={type} {...props} /></div>;
}

function BookingProgress({ step }) {
  return <div className="booking-progress" aria-label="Booking progress"><span className={`step${step === 1 ? ' active' : ''}`}><span className="number">1</span>Choose a room</span><span className="rule" /><span className={`step${step === 2 ? ' active' : ''}`}><span className="number">2</span>Your details</span></div>;
}

function Amenity({ icon, title, detail }) {
  const paths = {
    wifi: <><path d="M7 18c9-9 25-9 34 0M13 24c6-6 16-6 22 0M19 30c3-3 7-3 10 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><circle cx="24" cy="37" r="2.5" fill="#20c4df" /></>,
    water: <><path d="M24 7c-5 8-12 14-12 22a12 12 0 0 0 24 0c0-8-7-14-12-22Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><path d="M18 29c0 3 2 5 5 6" stroke="#20c4df" strokeWidth="2" strokeLinecap="round" /></>,
    pin: <><path d="M24 41s14-13 14-24a14 14 0 1 0-28 0c0 11 14 24 14 24Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><circle cx="24" cy="17" r="5" stroke="#20c4df" strokeWidth="2" /><path d="M8 42h32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></>,
    power: <><path d="M27 5 13 26h10l-2 17 14-23H25l2-15Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><path d="M8 12h5M35 36h5" stroke="#20c4df" strokeWidth="2" strokeLinecap="round" /></>,
  };
  return <div className="amenity"><span className="amenity-mark" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none">{paths[icon]}</svg></span><b>{title}</b><span>{detail}</span></div>;
}

export default App;
