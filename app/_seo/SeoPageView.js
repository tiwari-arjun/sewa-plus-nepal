'use client';

// Client view for the 14 SEO landing pages.
// Header, footer, enquiry modal and section styling intentionally reuse the same
// markup and CSS class names as the existing homepage (app/page.js + app/globals.css)
// so the new pages look like part of the same website. The enquiry modal is a
// verbatim copy of the homepage modal (same Supabase tables and validation).

import '../seo-pages.css';
import '../services-menu.css';
import ServicesMenu from './ServicesMenu';
import FeedbackBox from './FeedbackBox';
import NepaliCalendar from '../_calendar/NepaliCalendar';
import { useEffect, useRef, useState } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
);

const IDEMPOTENCY_ON = process.env.NEXT_PUBLIC_ENQUIRY_IDEMPOTENCY === 'on';

const PHONE_1 = { display: '061-543711', tel: 'tel:061543711' };
const PHONE_2 = { display: '976-8023202', tel: 'tel:9768023202' };
const EMAIL = 'sewaplusnepalofficial@gmail.com';
const WHATSAPP = 'https://wa.me/9779768023202';

const content = {
  en: {
    modal: {

      customerLabel: 'CUSTOMER ENQUIRY',

      staffLabel: 'STAFF APPLICATION',

      customerTitle: 'Tell us what you need.',

      staffTitle: 'Tell us about yourself.',

      customerText:

        'Share your requirement and contact details. Our team will contact you about the next steps.',

      staffText:

        'Share your details, experience and the type of work you are interested in.',

      name: 'Full name',

      phone: 'Phone',

      address: 'Address',

      service: 'Service',

      requirements: 'Requirements',

      age: 'Age',

      gender: 'Gender',

      interested: 'Interested work',

      experience: 'Experience',

      chooseService: 'Choose a service',

      chooseWork: 'Choose work',

      select: 'Select',

      female: 'Female',

      male: 'Male',

      other: 'Other / Prefer not to say',

      send: 'Send Enquiry',

      apply: 'Submit Application',

      sending: 'Submitting...',

      phoneError: 'Please enter a valid Nepal mobile number.',

      duplicate:

        'This phone number has already been used on this device. Please contact us directly if you need to submit another request.',

      successCustomer:

        'Thank you. Your enquiry has been received. Our team will contact you shortly.',

      successStaff:

        'Thank you. Your application has been received and will be reviewed by our team.',

    },
  },
  np: {
    modal: {

      customerLabel: 'सेवा अनुरोध',

      staffLabel: 'कामका लागि आवेदन',

      customerTitle: 'तपाईंलाई के चाहिएको छ?',

      staffTitle: 'आफ्नो बारेमा बताउनुहोस्।',

      customerText:

        'आफ्नो आवश्यकता र सम्पर्क विवरण पठाउनुहोस्। हाम्रो टोलीले तपाईंलाई सम्पर्क गर्नेछ।',

      staffText:

        'आफ्नो विवरण, अनुभव र गर्न चाहेको काम हामीलाई बताउनुहोस्।',

      name: 'पूरा नाम',

      phone: 'फोन नम्बर',

      address: 'ठेगाना',

      service: 'सेवा',

      requirements: 'आवश्यकता',

      age: 'उमेर',

      gender: 'लिङ्ग',

      interested: 'गर्न चाहेको काम',

      experience: 'अनुभव',

      chooseService: 'सेवा छनोट गर्नुहोस्',

      chooseWork: 'काम छनोट गर्नुहोस्',

      select: 'छनोट गर्नुहोस्',

      female: 'महिला',

      male: 'पुरुष',

      other: 'अन्य / भन्न नचाहने',

      send: 'अनुरोध पठाउनुहोस्',

      apply: 'आवेदन पठाउनुहोस्',

      sending: 'पठाउँदै...',

      phoneError: 'कृपया सही नेपाली मोबाइल नम्बर लेख्नुहोस्।',

      duplicate:

        'यो फोन नम्बर यस उपकरणबाट पहिले नै प्रयोग भएको छ। अर्को अनुरोधका लागि कृपया हामीलाई प्रत्यक्ष सम्पर्क गर्नुहोस्।',

      successCustomer:

        'धन्यवाद। तपाईंको अनुरोध प्राप्त भएको छ। हाम्रो टोलीले चाँडै सम्पर्क गर्नेछ।',

      successStaff:

        'धन्यवाद। तपाईंको आवेदन प्राप्त भएको छ र हाम्रो टोलीले समीक्षा गर्नेछ।',

    },
  },
};

const chrome = {
  en: {
    nav: { services: 'Services', process: 'How it works', about: 'About', faq: 'FAQ', contact: 'Contact', work: 'Work with us', calendar: 'Calendar' },
    footer: { explore: 'Explore', about: 'About us', follow: 'Follow us', contact: 'Contact' },
    call: 'CALL OUR TEAM',
  },
  np: {
    nav: { services: 'सेवाहरू', process: 'कसरी काम गर्छ', about: 'हाम्रो बारेमा', faq: 'प्रश्नोत्तर', contact: 'सम्पर्क', work: 'कामका लागि आवेदन', calendar: 'पात्रो' },
    footer: { explore: 'हेर्नुहोस्', about: 'हाम्रो बारेमा', follow: 'हामीलाई फलो गर्नुहोस्', contact: 'सम्पर्क' },
    call: 'सम्पर्क गर्नुहोस्',
  },
};

const services = [

  {

    icon: 'fa-broom',

    en: ['Housekeeping', 'Home support', 'Everyday household support based on your home requirements.'],

    np: ['हाउसकिपिङ', 'घरायसी सहयोग', 'तपाईंको घरको आवश्यकताअनुसार दैनिक घरायसी काममा सहयोग।'],

  },

  {

    icon: 'fa-baby',

    en: ['Baby Care', 'Child care', 'Support for babies and young children at home.'],

    np: ['बेबी केयर', 'बाल हेरचाह', 'घरमै शिशु तथा साना बालबालिकाको हेरचाहका लागि सहयोग।'],

  },

  {

    icon: 'fa-person-pregnant',

    en: ['Maternity Care', 'Mother & newborn', 'Home support for mothers and newborns after childbirth.'],

    np: ['मातृत्व हेरचाह', 'आमा तथा नवजात', 'सुत्केरी आमा तथा नवजात शिशुका लागि घरमै आवश्यक सहयोग।'],

  },

  {

    icon: 'fa-person-cane',

    en: ['Elderly Care', 'Senior support', 'Day-to-day assistance for elderly family members.'],

    np: ['वृद्धवृद्धा हेरचाह', 'ज्येष्ठ नागरिक सहयोग', 'ज्येष्ठ परिवार सदस्यको दैनिक हेरचाह तथा सहयोग।'],

  },

  {

    icon: 'fa-user-nurse',

    en: ['Nursing Care', 'Care at home', 'Home nursing support according to the care requirement.'],

    np: ['नर्सिङ केयर', 'घरमै हेरचाह', 'आवश्यकताअनुसार घरमै नर्सिङसम्बन्धी सहयोग।'],

  },

  {

    icon: 'fa-shield-halved',

    en: ['Security Guard', 'Security support', 'Security guard support arranged around your requirement.'],

    np: ['सेक्युरिटी गार्ड', 'सुरक्षा सहयोग', 'तपाईंको आवश्यकताअनुसार सुरक्षा गार्ड सेवाको व्यवस्था।'],

  },

  {

    icon: 'fa-car-side',

    en: ['Driver Services', 'Driving support', 'Driver support arranged around your requirement.'],

    np: ['ड्राइभर सेवा', 'सवारी चालक सहयोग', 'तपाईंको आवश्यकताअनुसार ड्राइभर सेवाको व्यवस्था।'],

  },


];


function normalizePhone(value) {

  let phone = value.replace(/\D/g, '');



  if (phone.startsWith('977')) {

    phone = phone.slice(3);

  }



  if (phone.length === 11 && phone.startsWith('0')) {

    phone = phone.slice(1);

  }



  return phone;

}



function validNepalMobile(phone) {

  return /^9[678]\d{8}$/.test(phone);

}





function Modal({ type, onClose, lang, defaultService }) {

  const customer = type === 'customer';

  const t = content[lang].modal;



  const [phone, setPhone] = useState('');

  const [message, setMessage] = useState('');

  const [status, setStatus] = useState('');

  const [submitting, setSubmitting] = useState(false);
  // Duplicate-submission protection (synchronous lock + per-submission key + short repeat window)
  const lockRef = useRef(false);
  const keyRef = useRef(null);
  const lastRef = useRef({ sig: '', at: 0 });

  const submit = async (e) => {
    e.preventDefault();

    if (submitting || lockRef.current) return;

    setMessage('');
    setStatus('');

    const form = e.currentTarget;
    const formData = new FormData(form);

    const normalized = normalizePhone(phone);

    if (!validNepalMobile(normalized)) {
      setStatus('error');
      setMessage(t.phoneError);
      return;
    }

    lockRef.current = true;
    setSubmitting(true);

    try {
      const name = String(formData.get('name') || '').trim();
      const address = String(formData.get('address') || '').trim();

      let payload;

      if (customer) {
        payload = {
          name: name,
          phone: normalized,
          address: address,
          service: String(formData.get('service') || '').trim(),
          requirements: String(
            formData.get('requirements') || ''
          ).trim(),
          status: 'pending',
        };
      } else {
        payload = {
          name: name,
          phone: normalized,
          address: address,
          age: Number(formData.get('age')),
          gender: String(formData.get('gender') || '').trim(),
          interested_work: String(
            formData.get('interested_work') || ''
          ).trim(),
          experience:
            String(formData.get('experience') || '').trim() || null,
          status: 'pending',
        };
      }

      const table = customer
        ? 'customer_enquiries'
        : 'staff_applications';

      // Same payload submitted again within 30 seconds = accidental repeat, not a new enquiry.
      // A different service/date/requirement (or the same one later) is a genuine new enquiry.
      const sig = table + JSON.stringify(payload);
      const repeated =
        lastRef.current.sig === sig && Date.now() - lastRef.current.at < 30000;

      if (!repeated) {
        // One key per submission attempt; reused if the user retries after a network error.
        if (!keyRef.current) keyRef.current = crypto.randomUUID();
        const row = IDEMPOTENCY_ON
          ? { ...payload, submission_key: keyRef.current }
          : payload;

        const { error } = await supabase
          .from(table)
          .insert(row);

        // 23505 = unique violation on submission_key: this exact submission was already saved.
        if (error && error.code !== '23505') {
          throw error;
        }

        lastRef.current = { sig, at: Date.now() };
        keyRef.current = null;
      }

      setStatus('success');

      setMessage(
        customer
          ? t.successCustomer
          : t.successStaff
      );

      form.reset();
      setPhone('');

    } catch (error) {
      console.error('Supabase submission error:', error);

      setStatus('error');

      setMessage(
        lang === 'np'
          ? 'अनुरोध पठाउन समस्या भयो। कृपया फेरि प्रयास गर्नुहोस् वा हामीलाई फोन गर्नुहोस्।'
          : 'We could not submit your request. Please try again or call us directly.'
      );

    } finally {
      lockRef.current = false;
      setSubmitting(false);
    }
  };


  return (

    <div

      className="modalBack"

      onMouseDown={(e) => e.target === e.currentTarget && onClose()}

    >

      <div className="modalCard">

        <button

          type="button"

          className="modalClose"

          onClick={onClose}

          aria-label="Close"

        >

          ×

        </button>



        <span className="kicker">

          {customer ? t.customerLabel : t.staffLabel}

        </span>



        <h2>{customer ? t.customerTitle : t.staffTitle}</h2>



        <p>{customer ? t.customerText : t.staffText}</p>



        <form onSubmit={submit}>

          <div className="form2">

            <label>

              {t.name}

              <input

                required

                name="name"

                minLength="2"

                maxLength="80"

                autoComplete="name"

                placeholder={t.name}

              />

            </label>



            <label>

              {t.phone}

              <input

                required

                name="phone"

                type="tel"

                inputMode="numeric"

                autoComplete="tel"

                maxLength="15"

                value={phone}

                onChange={(e) => setPhone(e.target.value)}

                placeholder="98XXXXXXXX"

              />

            </label>

          </div>



          <label>

            {t.address}

            <input

              required

              name="address"

              maxLength="150"

              autoComplete="street-address"

              placeholder={t.address}

            />

          </label>



          {customer ? (

            <>

              <label>

                {t.service}

                <select required name="service" defaultValue={defaultService || ""}>

                  <option value="" disabled>

                    {t.chooseService}

                  </option>



                  {services.map((s) => (

                    <option key={s.en[0]} value={s.en[0]}>

                      {s[lang][0]}

                    </option>

                  ))}

                </select>

              </label>



              <label>

                {t.requirements}

                <textarea

                  required

                  name="requirements"

                  rows="4"

                  minLength="5"

                  maxLength="1000"

                  placeholder={

                    lang === 'np'

                      ? 'चाहिएको सहयोग, समय, अवधि वा अन्य आवश्यक विवरण...'

                      : 'Tell us the type of help, preferred time, duration or anything important...'

                  }

                />

              </label>

            </>

          ) : (

            <>

              <div className="form2">

                <label>

                  {t.age}

                  <input

                    required

                    name="age"

                    type="number"

                    min="18"

                    max="80"

                    placeholder={t.age}

                  />

                </label>



                <label>

                  {t.gender}

                  <select required name="gender" defaultValue="">

                    <option value="" disabled>

                      {t.select}

                    </option>

                    <option value="Female">{t.female}</option>

                    <option value="Male">{t.male}</option>

                    <option value="Other">{t.other}</option>

                  </select>

                </label>

              </div>



              <label>

                {t.interested}

                <select required name="interested_work" defaultValue="">

                  <option value="" disabled>

                    {t.chooseWork}

                  </option>



                  {services.map((s) => (

                    <option key={s.en[0]} value={s.en[0]}>

                      {s[lang][0]}

                    </option>

                  ))}

                </select>

              </label>



              <label>

                {t.experience}

                <textarea

                  name="experience"

                  rows="4"

                  maxLength="1000"

                  placeholder={

                    lang === 'np'

                      ? 'अघिल्लो काम, सीप, अनुभव तथा उपलब्ध समय...'

                      : 'Previous work, skills, experience and availability...'

                  }

                />

              </label>

            </>

          )}



          {message && (

            <div

              className={`formMessage ${status}`}

              role={status === 'error' ? 'alert' : 'status'}

            >

              {message}

            </div>

          )}



          <button

            className="submitBtn"

            type="submit"

            disabled={submitting}

          >

            {submitting

              ? t.sending

              : customer

              ? t.send

              : t.apply}

            {!submitting && <span>↗</span>}

          </button>

        </form>

      </div>

    </div>

  );

}





export default function SeoPageView({ page }) {
  const [menu, setMenu] = useState(false);
  const [modal, setModal] = useState(null);
  const [calOpen, setCalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState('en');
  const [activeFaq, setActiveFaq] = useState(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('sewaPlusLanguage');
      if (stored === 'en' || stored === 'np') setLang(stored);
    } catch (e) {}
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeLanguage = (next) => {
    setLang(next);
    try {
      localStorage.setItem('sewaPlusLanguage', next);
    } catch (e) {}
  };

  const open = (type) => {
    setModal(type);
    setMenu(false);
  };

  const goFaq = () => {
    setMenu(false);
    document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const c = chrome[lang];
  const defaultService = page.serviceName;

  return (
    <main className="seoPage">
      <NepaliCalendar open={calOpen} onClose={() => setCalOpen(false)} lang={lang} />

      {modal && (
        <Modal
          type={modal}
          lang={lang}
          defaultService={defaultService}
          onClose={() => setModal(null)}
        />
      )}

      <header className={scrolled ? 'scrolled' : ''}>
        <a className="brand" href="/">
          <img src="/logo.jpg" alt="Sewa Plus Nepal logo" />
          <div>
            <b>Sewa Plus</b>
            <small>Nepal Pvt. Ltd.</small>
          </div>
        </a>

        <nav id="site-navigation" className={menu ? 'open' : ''}>
          <ServicesMenu lang={lang} label={c.nav.services} overviewHref="/#services" onNavigate={() => setMenu(false)} />
          <a href="/#concept">{c.nav.process}</a>
          <a href="/#about">{c.nav.about}</a>
          <button type="button" className="navFaqBtn" onClick={goFaq}>
            {c.nav.faq}
          </button>
          <a href="/#contact">{c.nav.contact}</a>
          <button onClick={() => open('staff')}>{c.nav.work}</button>
          <button type="button" onClick={() => { setCalOpen(true); setMenu(false); }}>{c.nav.calendar}</button>
          <div className="mobileNavContacts">
            <span>{c.call}</span>
            <a href={PHONE_1.tel} onClick={() => setMenu(false)}>{PHONE_1.display}</a>
            <a href={PHONE_2.tel} onClick={() => setMenu(false)}>{PHONE_2.display}</a>
          </div>
        </nav>

        <div className="headActions">
          <div className="languageSwitch" aria-label="Language">
            <button type="button" className={lang === 'en' ? 'active' : ''} onClick={() => changeLanguage('en')}>
              EN
            </button>
            <span>/</span>
            <button type="button" className={lang === 'np' ? 'active' : ''} onClick={() => changeLanguage('np')}>
              नेपाली
            </button>
          </div>

          <a className="phone phonePrimary" href={PHONE_1.tel} aria-label="Call Sewa Plus Nepal at 061-543711">
            <i className="fa-solid fa-phone" /> {PHONE_1.display}
          </a>
          <a className="phone phoneSecondary" href={PHONE_2.tel}>
            <i className="fa-solid fa-phone" /> {PHONE_2.display}
          </a>

          <button
            className="roundMenu"
            onClick={() => setMenu(!menu)}
            aria-label={menu ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menu}
            aria-controls="site-navigation"
          >
            <i className={`fa-solid ${menu ? 'fa-xmark' : 'fa-bars'}`} />
          </button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="heroCopy">
          <ol className="crumbs" aria-label="Breadcrumb">
            <li><a href="/">Home</a></li>
            <li aria-current="page">{page.serviceName} in {page.cityName}</li>
          </ol>

          <span className="kicker">{page.kicker}</span>

          <h1>
            {page.h1a}
            <br />
            <em>{page.h1b}</em>
          </h1>

          <p>{page.lead}</p>

          <div className="heroButtons">
            <button className="darkBtn" onClick={() => open('customer')}>
              Send an enquiry <span>↗</span>
            </button>
            <a className="lineBtn" href={PHONE_1.tel}>
              Call {PHONE_1.display} <span>↗</span>
            </a>
          </div>

          <div className="miniTrust">
            <span><i className="fa-solid fa-phone" /> Direct support</span>
            <span><i className="fa-solid fa-house" /> Home-focused services</span>
            <span><i className="fa-solid fa-user-group" /> Support for families</span>
          </div>
        </div>

        <div className="heroVisual">
          <div className="sun" />
          <div className="heroLogo">
            <img src="/logo.jpg" alt="Sewa Plus Nepal logo" />
          </div>
          <div className="badge b1">
            <i className={`fa-solid ${page.icon}`} /> {page.serviceName}
          </div>
          <div className="badge b2">
            <i className="fa-solid fa-location-dot" /> {page.cityName}
          </div>
          <div className="badge b3">
            <i className="fa-solid fa-phone" /> Talk to our team
          </div>
          <div className="scribble">
            सेवामा समर्पित
            <br />
            भरोसामा अडिग
          </div>
        </div>
      </section>

      <div className="seoToggleBar" role="navigation" aria-label="Choose location">
        <span>Location</span>
        <div className="seoToggle">
          {page.toggle.map((o) => (
            <a key={o.label} href={o.href} className={o.current ? 'current' : ''} aria-current={o.current ? 'page' : undefined}>
              {o.label}
            </a>
          ))}
        </div>
      </div>

      <section className="mission seoIntro">
        <div className="sectionLabel">{page.serviceName.toUpperCase()} • {page.cityName.toUpperCase()}</div>
        <div>
          <h2>
            {page.aboutHeading.charAt(0).toUpperCase() + page.aboutHeading.slice(1)}.
          </h2>
          <p className="seoIntroText">{page.intro}</p>
          {page.about.map((para) => (
            <p className="seoIntroText" key={para}>{para}</p>
          ))}
          <p className="seoStatus">{page.statusNote}</p>
        </div>
      </section>

      <section className="values">
        {page.cards.map((card, index) => (
          <article key={card.title}>
            <div className="iconBlob">
              <i className={`fa-solid ${card.icon}`} />
            </div>
            <span>0{index + 1}</span>
            <h3>{card.title}</h3>
            <ul className="seoList">
              {card.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="seoWhy">
        <div className="sectionLabel">WHY SEWA PLUS NEPAL</div>
        <div>
          <h2>{page.whyHeading}.</h2>
          <div className="seoWhyGrid">
            {page.why.map((w) => (
              <div key={w[0]}>
                <h3>{w[0]}</h3>
                <p>{w[1]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="seoOther" id="other-services">
        <h2>{page.otherHeading}</h2>
        <ul>
          {page.otherServices.map((s) => (
            <li key={s.href}>
              {s.current ? (
                <span className="current" aria-current="page">{s.name}</span>
              ) : (
                <a href={s.href}>{s.name}</a>
              )}
            </li>
          ))}
        </ul>
        <p>
          Looking for {page.serviceName.toLowerCase()} in {page.otherCityName}?{' '}
          <a href={page.otherHref}>{page.serviceName} in {page.otherCityName}</a>
        </p>
      </section>

      <section className="concept" id="concept">
        <div className="conceptIntro">
          <span className="sectionLabel">YOUR NEED, OUR PROCESS</span>
          <h2>
            A helping hand.
            <br />
            <em>Not a complicated journey.</em>
          </h2>
          <p>From your first enquiry onward, our team keeps the process clear and personal.</p>
          <button className="creamBtn" onClick={() => open('customer')}>
            Start an enquiry ↗
          </button>
        </div>

        <div className="conceptSteps">
          {page.steps.map((step, index) => (
            <article key={step[0]}>
              <b>0{index + 1}</b>
              <div>
                <h3>{step[0]}</h3>
                <p>{step[1]}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <FeedbackBox serviceName={page.serviceName} cityName={page.cityName} />

      <section className="faq faqOpened" id="faq">
        <div className="faqTitle">
          <span className="sectionLabel">YOUR QUESTIONS</span>
          <h2>
            Good to
            <br />
            <em>know.</em>
          </h2>
          <p>Answers to common questions about {page.serviceName.toLowerCase()} in {page.cityName}.</p>
          <a href={PHONE_1.tel}>Still have a question? Call {PHONE_1.display} ↗</a>
          <a href={PHONE_2.tel}>Still have a question? Call {PHONE_2.display} ↗</a>
        </div>

        <div className="faqList">
          {page.faqs.map((faq, index) => {
            const opened = activeFaq === index;
            return (
              <article className={`faqAccordion ${opened ? 'open' : ''}`} key={faq[0]}>
                <button
                  type="button"
                  className="faqQuestionBtn"
                  onClick={() => setActiveFaq(opened ? null : index)}
                  aria-expanded={opened}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <b>{faq[0]}</b>
                  <i>{opened ? '−' : '+'}</i>
                </button>
                <div className="faqAnswer" id={`faq-answer-${index}`} hidden={!opened}>
                  <p>{faq[1]}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contactCopy">
          <span className="sectionLabel">LET’S TALK</span>
          <h2>
            What kind of
            <br />
            <em>support do you need?</em>
          </h2>
          <p>Choose the easiest way to contact Sewa Plus Nepal.</p>

        </div>

        <div className="contactOptions">
          <a href={PHONE_1.tel}>
            <i className="fa-solid fa-phone" />
            <div>
              <small>CALL NOW</small>
              <b>{PHONE_1.display}</b>
            </div>
            <span>↗</span>
          </a>

          <button onClick={() => open('customer')}>
            <i className="fa-regular fa-paper-plane" />
            <div>
              <small>ONLINE</small>
              <b>Send an enquiry</b>
            </div>
            <span>↗</span>
          </button>
        </div>
      </section>

      <section className="finalCta">
        <span>SEWA PLUS NEPAL</span>
        <h2>
          सेवामा समर्पित,
          <br />
          <em>भरोसामा अडिग</em>
        </h2>
        <div>
          <button onClick={() => open('customer')}>I need a service ↗</button>
          <button onClick={() => open('staff')}>I’m looking for work ↗</button>
        </div>
      </section>

      <footer>
        <div className="footTop">
          <div className="footBrand">
            <img src="/logo.jpg" alt="Sewa Plus Nepal" />
            <div>
              <b>Sewa Plus Nepal</b>
              <span>Pvt. Ltd.</span>
            </div>
          </div>

          <div className="footCol">
            <b>{c.footer.explore}</b>
            <a href="/#services">{c.nav.services}</a>
            <a href="/#concept">{c.nav.process}</a>
            <a href="/#about">{c.footer.about}</a>
            <button type="button" className="footerFaqBtn" onClick={goFaq}>{c.nav.faq}</button>
          </div>

          <div className="footCol">
            <b>{c.footer.contact}</b>
            <a href={PHONE_1.tel}>{PHONE_1.display}</a>
            <a href={PHONE_2.tel}>{PHONE_2.display}</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <span>Pokhara, Nepal</span>
          </div>

          <div className="footCol">
            <b>{c.footer.follow}</b>
            <div className="socials">
              <a href="https://www.facebook.com/sewaplusnepalpvtltd" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <i className="fa-brands fa-facebook-f" />
              </a>
              <a
                href="https://www.facebook.com/sewaplusnepalvacancy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sewa Plus Nepal Vacancies"
                title="Sewa Plus Nepal Vacancies"
                className="vacancySocial"
              >
                <i className="fa-solid fa-briefcase" />
              </a>
              <a href="https://www.instagram.com/sewaplusnepalpvtltd/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <i className="fa-brands fa-instagram" />
              </a>
              <a href="https://www.tiktok.com/@sewaplusnepalpvtltd" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                <i className="fa-brands fa-tiktok" />
              </a>
              <a href="https://www.linkedin.com/company/sewa-plus-nepal-pvt-ltd" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <i className="fa-brands fa-linkedin-in" />
              </a>
              <a
                href="https://wa.me/9779768023202"
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-float"
                aria-label="Chat with Sewa Plus Nepal on WhatsApp"
              >
                <svg viewBox="0 0 32 32" width="30" height="30" fill="currentColor" aria-hidden="true">
                  <path d="M19.11 17.21c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.15-.42-2.19-1.35-.81-.72-1.36-1.61-1.52-1.88-.16-.27-.02-.42.12-.56.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.72.34-.25.27-.95.93-.95 2.26s.97 2.62 1.11 2.8c.14.18 1.91 2.91 4.62 4.08.65.28 1.15.45 1.54.57.65.21 1.24.18 1.71.11.52-.08 1.6-.65 1.83-1.29.23-.63.23-1.17.16-1.29-.07-.11-.25-.18-.52-.32zM16.03 3.2c-7.06 0-12.8 5.73-12.8 12.79 0 2.25.59 4.45 1.7 6.39L3.12 29l6.78-1.78a12.77 12.77 0 0 0 6.12 1.56h.01c7.05 0 12.79-5.74 12.79-12.8 0-3.42-1.33-6.63-3.75-9.05A12.7 12.7 0 0 0 16.03 3.2zm0 23.42h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-4.02 1.06 1.07-3.92-.25-.4a10.58 10.58 0 0 1-1.63-5.66c0-5.86 4.77-10.63 10.64-10.63 2.84 0 5.51 1.11 7.52 3.12a10.56 10.56 0 0 1 3.11 7.52c-.01 5.86-4.78 10.62-10.64 10.62z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="footBottom">
          <span>© 2026 Sewa Plus Nepal Pvt. Ltd.</span>
          <span>सेवामा समर्पित, भरोसामा अडिग</span>
        </div>
      </footer>
    </main>
  );
}
