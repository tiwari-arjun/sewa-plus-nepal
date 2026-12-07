// Content and configuration for the 14 service + location SEO pages.
// All business facts here (phone, email, address, map coordinates, social links,
// services list, social links) are taken from the existing website; Kathmandu = arranged on request (confirmed by the owner).
// Nothing here states prices, ratings, qualifications or guaranteed availability.

export const SITE = {
  name: 'Sewa Plus Nepal Pvt. Ltd.',
  shortName: 'Sewa Plus Nepal',
  phones: [
    { display: '061-543711', tel: 'tel:061543711', e164: '+97761543711' },
    { display: '976-8023202', tel: 'tel:9768023202', e164: '+9779768023202' },
  ],
  email: 'sewaplusnepalofficial@gmail.com',
  whatsapp: 'https://wa.me/9779768023202',
  address: {
    street: 'Nayabazar, Pokhara-9',
    city: 'Pokhara',
    country: 'NP',
  },
  geo: { lat: 28.220408, lng: 83.99133 },
  sameAs: [
    'https://www.facebook.com/sewaplusnepalpvtltd',
    'https://www.instagram.com/sewaplusnepalpvtltd/',
    'https://www.tiktok.com/@sewaplusnepalpvtltd',
    'https://www.linkedin.com/company/sewa-plus-nepal-pvt-ltd',
  ],
};

export const CITIES = {
  pokhara: { key: 'pokhara', name: 'Pokhara', other: 'kathmandu' },
  kathmandu: { key: 'kathmandu', name: 'Kathmandu', other: 'pokhara' },
};

const COST =
  'Cost depends on the working hours, duration and your specific requirement. Contact our team for information related to your request.';

// All seven services are provided by Sewa Plus Nepal (confirmed by the owner):
// directly in Pokhara and arranged on request in Kathmandu. No prices, qualifications or
// guaranteed timings are stated anywhere in this content.
export const SERVICES = [
  {
    id: 'housekeeping', slugBase: 'housekeeping', name: 'Housekeeping', icon: 'fa-broom', confirmed: true,
    tag: 'Home support',
    summary: 'Everyday household support based on your home requirements.',
    lead: 'Everyday household support based on what your home actually needs.',
    askFor: 'the household tasks you need help with and how often',
    description: 'Housekeeping support helps a household keep its daily routine running smoothly. You tell us which tasks matter most and how often you need help, and our team discusses an arrangement built around your home.',
    customers: ['Families who want regular help with everyday household tasks', 'Busy working households with limited time at home', 'Apartments, houses and family homes', 'Households that need support for a set period'],
    responsibilities: ['Carry out the household tasks agreed with you', 'Follow your house rules and routines', 'Work within the days and hours agreed beforehand', 'Raise questions or changes with our team'],
    arrangements: ['Daily, several days a week or for a set period, depending on your need', 'Working hours agreed before the work starts', 'Changes can be discussed with our team at any time'],
    descriptionK: 'Housekeeping arranged in Kathmandu follows the same approach as in Pokhara: you describe the tasks and routine of your home, and our team works out an arrangement with you once we understand your location and hours.',
    customersK: ['Families in Kathmandu who want regular help with household tasks', 'Working households in apartments or homes around the city', 'Households that need housekeeping for a defined period', 'Customers who want to discuss an arrangement before committing'],
    arrangementsK: ['Schedule and hours agreed with you on request', 'Tasks and house rules discussed before work starts', 'Timing and start date confirmed after your enquiry'],
    detail: {
      pokhara: 'In Pokhara you can speak directly with our office at Nayabazar, so questions about tasks and timing are handled by a local team.',
      kathmandu: 'For homes in Kathmandu, our team arranges housekeeping on request. Share your location, preferred hours and tasks, and we will discuss how the arrangement can work for your household.',
    },
    faqs: [
      ['What should I tell the team when requesting housekeeping?', 'Share your location, the household tasks you need help with, how often you need support and your preferred hours. A clear requirement helps our team discuss suitable options.'],
      ['Can I choose the working hours for housekeeping?', 'Tell us your preferred working hours, schedule and duration when you send your enquiry. Our team will discuss the available options with you.'],
      ['How much does housekeeping cost?', COST],
    ],
    intro: {
      pokhara: 'If you live in Pokhara and want dependable help around the house, Sewa Plus Nepal gives you one point of contact. Tell our team how your home runs day to day, and we will talk through the housekeeping support that fits your routine.',
      kathmandu: 'Households in Kathmandu can ask Sewa Plus Nepal to arrange housekeeping support. Tell our team how your home runs day to day and what help you need, and we will discuss how it can be arranged for your location.',
    },
  },
  {
    id: 'baby-care', slugBase: 'baby-care', name: 'Baby Care', icon: 'fa-baby', confirmed: true,
    tag: 'Child care',
    summary: 'Support for babies and young children at home.',
    lead: 'Support for babies and young children, at home.',
    askFor: 'your child’s age, the hours you need and where support is needed',
    description: 'Baby care is support for babies and young children at home. You share your child’s age, routine and the hours you need, and our team discusses an arrangement that respects how your family does things.',
    customers: ['Parents who need an extra pair of hands at home', 'Working parents who need support during set hours', 'Families with a newborn, baby or toddler', 'Households that need support for a limited period'],
    responsibilities: ['Look after the child according to the routine you explain', 'Follow your family’s preferences and instructions', 'Keep to the days and hours agreed beforehand', 'Tell you or our team about anything you should know'],
    arrangements: ['Support during agreed hours at your home', 'Routine and preferences shared with our team before support begins', 'Schedule changes can be discussed with our team'],
    descriptionK: 'For families in Kathmandu, baby care is arranged on request. Share your child’s age, daily routine and the hours you need, and our team will discuss what can be arranged once we know your location.',
    customersK: ['Parents in Kathmandu who need support for a baby or toddler', 'Working parents who need cover during set hours', 'Families with a newborn who want extra help at home', 'Customers who want to talk through an arrangement first'],
    arrangementsK: ['Hours and start date confirmed after your enquiry', 'Routine and preferences shared with our team beforehand', 'Schedule changes discussed with our team'],
    detail: {
      pokhara: 'Parents in Pokhara can explain their child’s routine directly to our team at the Pokhara office and talk through the hours that would help most.',
      kathmandu: 'Families in Kathmandu can ask us to arrange baby care at home. Tell us about your child’s age and routine and the hours you need, and we will discuss the arrangement with you.',
    },
    faqs: [
      ['What details help when I ask for baby care?', 'Tell us the child’s age, the hours you need support, where support is needed and any routine or care preferences you would like us to know.'],
      ['Can I ask for a particular type of experience?', 'You can describe the experience, schedule and other requirements you are looking for when you submit your enquiry.'],
      ['How much does baby care cost?', COST],
    ],
    intro: {
      pokhara: 'Parents in Pokhara often need an extra pair of hands for a baby or young child. Sewa Plus Nepal lets you explain your family’s routine and timing directly to our team, who will guide you through the next steps.',
      kathmandu: 'Families in Kathmandu can ask Sewa Plus Nepal to arrange baby care at home. Share your child’s age, routine and the hours you need, and our team will discuss how support can be arranged for your family.',
    },
  },
  {
    id: 'maternity-care', slugBase: 'maternity-care', name: 'Maternity Care', icon: 'fa-person-pregnant', confirmed: true,
    tag: 'Mother & newborn',
    summary: 'Home support for mothers and newborns after childbirth.',
    lead: 'Home support for mothers and newborns after childbirth.',
    askFor: 'when support is needed, for how long and what kind of help you are looking for',
    description: 'Maternity care is home support for a mother and her newborn after childbirth. It is not medical treatment: you describe what would help your household most, and our team discusses an arrangement for the weeks after the birth.',
    customers: ['New mothers returning home after childbirth', 'Families preparing for the weeks after a birth', 'Households without relatives nearby to help', 'Families who want support for a set number of weeks'],
    responsibilities: ['Support the mother and newborn with the help you agree on', 'Respect your family’s customs and preferences', 'Keep to the days and hours agreed beforehand', 'Encourage you to contact your doctor or hospital for medical concerns'],
    arrangements: ['Support at home for the period you need', 'Timing discussed ahead of the expected date where possible', 'Hours and duration can be reviewed with our team'],
    descriptionK: 'Maternity care in Kathmandu is arranged on request for mothers and newborns after childbirth. It is not medical treatment; tell us your expected dates and the help you have in mind, and we will discuss the arrangement.',
    customersK: ['New mothers in Kathmandu returning home after childbirth', 'Families planning ahead for the weeks after a birth', 'Households without relatives nearby to help', 'Families who want to discuss duration before deciding'],
    arrangementsK: ['Start date and duration confirmed after your enquiry', 'Expected dates discussed ahead of time where possible', 'Hours reviewed with our team as needs change'],
    detail: {
      pokhara: 'Families in Pokhara can contact our office early, before the birth, to talk through timing and the kind of help they would like at home.',
      kathmandu: 'For families in Kathmandu, we arrange maternity care on request. Contacting us early gives time to discuss your expected dates, duration and the support you have in mind.',
    },
    faqs: [
      ['What does maternity care support cover?', 'It is home support for mothers and newborns after childbirth. The exact support depends on your requirement, so describe what you need when you contact us.'],
      ['When should I contact the team about maternity care?', 'Contacting our team early gives you time to discuss your requirement, schedule and duration before the support is needed.'],
      ['Does home maternity support replace medical advice?', 'No. Home support is not a substitute for advice from your doctor or hospital. For any medical concern or emergency, contact your healthcare provider or emergency services.'],
    ],
    intro: {
      pokhara: 'The weeks after childbirth are demanding for a mother and the whole family. For households in Pokhara, Sewa Plus Nepal offers a simple way to explain what help you would like at home and to talk it through with a real person.',
      kathmandu: 'For the weeks after childbirth, families in Kathmandu can ask Sewa Plus Nepal to arrange maternity care at home. Tell our team when you need support and what would help, and we will discuss the arrangement with you.',
    },
  },
  {
    id: 'elderly-care', slugBase: 'elderly-care', name: 'Elderly Care', icon: 'fa-person-cane', confirmed: true,
    tag: 'Senior support',
    summary: 'Day-to-day assistance for elderly family members.',
    lead: 'Day-to-day assistance for elderly family members.',
    askFor: 'the daily support your family member needs and the hours you would like it',
    description: 'Elderly care is day-to-day assistance for older family members at home. You describe their routine, comfort needs and the hours you would like support, and our team discusses an arrangement that suits them and eases the load on the family.',
    customers: ['Families caring for an elderly parent or relative', 'Older people living at home who need regular assistance', 'Households where family members are away during the day', 'Families who need support for a limited period'],
    responsibilities: ['Assist with the daily routine you describe', 'Respect your family member’s comfort, habits and dignity', 'Keep to the days and hours agreed beforehand', 'Let the family or our team know about anything important'],
    arrangements: ['Support during agreed hours at your family’s home', 'Routine and preferences shared with our team beforehand', 'Hours and duration can be reviewed as needs change'],
    descriptionK: 'In Kathmandu, elderly care is arranged on request. Describe your family member’s daily routine, comfort needs and the hours you want support, and our team will discuss what can be arranged.',
    customersK: ['Kathmandu families caring for an elderly parent or relative', 'Older people at home who need regular assistance', 'Households where family members are out during the day', 'Families who want to talk through options before deciding'],
    arrangementsK: ['Hours and start date confirmed after your enquiry', 'Routine and preferences shared with our team first', 'Arrangement reviewed with you as needs change'],
    detail: {
      pokhara: 'Families in Pokhara can describe an elderly relative’s routine to our local team and talk through which hours of the day support would help most.',
      kathmandu: 'If an elderly family member lives in Kathmandu, we can arrange elderly care on request. Tell us about their daily needs and your preferred hours, and we will discuss the arrangement.',
    },
    faqs: [
      ['What can I ask for under elderly care?', 'Elderly care is day-to-day assistance for elderly family members. Describe the daily support your family member needs and our team will discuss the available options.'],
      ['Can I explain my family member’s routine?', 'Yes. Share their daily routine, preferred hours and anything important about their comfort or habits so our team can understand the requirement.'],
      ['How much does elderly care cost?', COST],
    ],
    intro: {
      pokhara: 'Caring for an elderly parent or relative is a responsibility families in Pokhara take seriously. Sewa Plus Nepal lets you describe your family member’s daily needs to our team and discuss the support that could help at home.',
      kathmandu: 'If an elderly family member in Kathmandu needs day-to-day assistance, Sewa Plus Nepal can arrange elderly care on request. Describe their routine and needs, and our team will discuss the support that can be arranged.',
    },
  },
  {
    id: 'nursing-care', slugBase: 'nursing-care', name: 'Nursing Care', icon: 'fa-user-nurse', confirmed: true,
    tag: 'Care at home',
    summary: 'Home nursing support according to the care requirement.',
    lead: 'Home nursing support according to the care requirement.',
    askFor: 'the type of care needed, the hours and the duration',
    description: 'Nursing care is home nursing support according to the care requirement. You explain what care is needed and any advice your doctor has given, and our team discusses an arrangement. It does not replace your doctor or emergency services.',
    customers: ['Families who need nursing support for a relative at home', 'People recovering at home who need regular care', 'Households that need support for a defined period', 'Families following care instructions from their doctor'],
    responsibilities: ['Provide the home nursing support agreed for the care requirement', 'Follow the care instructions your family and doctor have given', 'Keep to the days and hours agreed beforehand', 'Advise contacting a doctor or emergency services when needed'],
    arrangements: ['Support at home during agreed hours or for an agreed period', 'Care requirement and any doctor’s advice shared with our team beforehand', 'Hours and duration can be reviewed with our team'],
    descriptionK: 'Nursing care in Kathmandu is arranged on request according to the care requirement. Explain the care needed and any doctor’s advice, and our team will discuss the arrangement. It does not replace your doctor or emergency services.',
    customersK: ['Kathmandu families needing nursing support for a relative at home', 'People recovering at home who need regular care', 'Households that need support for a defined period', 'Families following their doctor’s care instructions'],
    arrangementsK: ['Hours, duration and start date confirmed after your enquiry', 'Care requirement and doctor’s advice shared beforehand', 'Arrangement reviewed with our team as needs change'],
    detail: {
      pokhara: 'Families in Pokhara can explain the care requirement to our office and talk through the hours and duration before anything is arranged.',
      kathmandu: 'For patients at home in Kathmandu, we arrange nursing care on request. Explain the care needed and your schedule, and we will discuss how it can be arranged for you.',
    },
    faqs: [
      ['What is home nursing care?', 'It is home nursing support according to the care requirement. Tell us what care is needed and our team will discuss what is possible.'],
      ['Should I mention my doctor’s advice?', 'If a doctor has advised particular care, mention it when you contact us so our team can understand the requirement. Always follow your doctor’s guidance for medical decisions.'],
      ['Is nursing care a substitute for emergency services?', 'No. In a medical emergency, contact emergency services or go to the nearest hospital.'],
    ],
    intro: {
      pokhara: 'When a family member needs care at home, clear communication matters. For households in Pokhara, Sewa Plus Nepal lets you explain the care requirement to our team and discuss the available next steps.',
      kathmandu: 'Families in Kathmandu who need nursing support at home can ask Sewa Plus Nepal to arrange it. Explain the care requirement to our team and we will discuss the next steps with you.',
    },
  },
  {
    id: 'security-guard', slugBase: 'security-guard', name: 'Security Guard', icon: 'fa-shield-halved', confirmed: true,
    tag: 'Security support',
    summary: 'Security guard support arranged around your requirement.',
    lead: 'Security guard support, arranged around your requirement.',
    askFor: 'the type of premises, the location and the hours of cover you need',
    description: 'Security guard service provides a guard for your premises during the hours you choose. You tell us about the property and the cover you need, and our team discusses an arrangement built around it.',
    customers: ['Homes and residential compounds', 'Shops, offices and small businesses', 'Properties that need cover at set hours or on set days', 'Owners who need cover for a limited period'],
    responsibilities: ['Guard the premises during the agreed hours', 'Follow the instructions and entry rules you set', 'Stay at the agreed post and report anything unusual to you', 'Be reachable by our team about the arrangement'],
    arrangements: ['Day, night or other hours of cover, depending on your need', 'Premises, post and rules discussed before cover begins', 'Hours and duration can be reviewed with our team'],
    descriptionK: 'Security guard service in Kathmandu is arranged on request. Tell us about the premises, location and hours of cover, and our team will discuss an arrangement once we understand the requirement.',
    customersK: ['Homes and residential compounds in Kathmandu', 'Shops, offices and small businesses in the city', 'Properties needing cover at set hours or on set days', 'Owners who need cover for a limited period'],
    arrangementsK: ['Hours of cover and start date confirmed after your enquiry', 'Premises, post and rules discussed beforehand', 'Arrangement reviewed with our team as needed'],
    detail: {
      pokhara: 'Property owners in Pokhara can talk to our local office about the premises and the hours of cover they need.',
      kathmandu: 'For homes, shops and offices in Kathmandu, we arrange security guard service on request. Share the type of property, location and hours of cover, and we will discuss the arrangement.',
    },
    faqs: [
      ['What should I include in a security guard requirement?', 'Mention the type of premises, the location, the hours of cover you need and any specific expectations, so our team can discuss suitable options.'],
      ['Can I choose the days and hours of cover?', 'Tell us your preferred days, hours and duration when you send your enquiry. Our team will discuss the available options with you.'],
      ['How much does a security guard cost?', COST],
    ],
    intro: {
      pokhara: 'If you need a security guard for a home, shop or office in Pokhara, Sewa Plus Nepal gives you one point of contact. Tell our team about the premises and the hours of cover you need, and we will talk through the arrangement with you.',
      kathmandu: 'If you need a security guard for a home, shop or office in Kathmandu, Sewa Plus Nepal can arrange it on request. Tell our team about the premises and the hours of cover you need, and we will discuss the arrangement with you.',
    },
  },
  {
    id: 'driver-services', slugBase: 'driver-services', name: 'Driver Services', icon: 'fa-car-side', confirmed: true,
    tag: 'Driving support',
    summary: 'Driver support arranged around your requirement.',
    lead: 'Driver support, arranged around your requirement.',
    askFor: 'the days and hours you need a driver and the pickup area',
    description: 'Driver services provide a driver for the days and hours you need. You tell us about your routine trips and pickup area, and our team discusses an arrangement built around your schedule.',
    customers: ['Families who need a driver for daily or regular trips', 'Working people who need a driver at set hours', 'Households with elderly members who need help getting around', 'Businesses that need a driver for a set period'],
    responsibilities: ['Drive safely and follow traffic rules on the agreed trips', 'Be on time for the pickups you schedule', 'Follow your instructions about routes and stops', 'Keep to the days and hours agreed beforehand'],
    arrangements: ['Daily, weekly or for a set period, depending on your need', 'Days, hours and pickup area agreed before the arrangement starts', 'Changes can be discussed with our team'],
    descriptionK: 'Driver services in Kathmandu are arranged on request. Tell us your routine trips, days, hours and pickup area, and our team will discuss an arrangement once we understand the requirement.',
    customersK: ['Kathmandu families needing a driver for regular trips', 'Working people who need a driver at set hours', 'Households with elderly members who need help getting around', 'Businesses that need a driver for a set period'],
    arrangementsK: ['Days, hours and pickup area confirmed after your enquiry', 'Start date agreed with you beforehand', 'Changes discussed with our team'],
    detail: {
      pokhara: 'Customers in Pokhara can describe their regular trips to our local office and discuss which days and hours they need a driver.',
      kathmandu: 'For customers in Kathmandu, we arrange driver services on request. Share your days, hours and pickup area, and we will discuss how it can be arranged.',
    },
    faqs: [
      ['What should I include in a driver requirement?', 'Tell us the days and hours you need a driver, the pickup area and any other expectations, so our team can discuss suitable options.'],
      ['Can I choose the days and hours?', 'Tell us your preferred days, hours and duration when you send your enquiry. Our team will discuss the available options with you.'],
      ['How much do driver services cost?', COST],
    ],
    intro: {
      pokhara: 'If you need a driver in Pokhara, Sewa Plus Nepal gives you one point of contact. Tell our team the days, hours and pickup area, and we will talk through the arrangement with you.',
      kathmandu: 'If you need a driver in Kathmandu, Sewa Plus Nepal can arrange driver services on request. Tell our team the days, hours and pickup area, and we will discuss how it can be arranged.',
    },
  },
];

const NP_NAMES = {
  housekeeping: 'हाउसकिपिङ',
  'baby-care': 'बेबी केयर',
  'maternity-care': 'मातृत्व हेरचाह',
  'elderly-care': 'वृद्धवृद्धा हेरचाह',
  'nursing-care': 'नर्सिङ केयर',
  'security-guard': 'सेक्युरिटी गार्ड',
  'driver-services': 'ड्राइभर सेवा',
};

// Used by the "Our Services" navigation menu (all seven services x two locations).
export function getServiceMenu() {
  return SERVICES.map((s) => ({
    id: s.id,
    name: s.name,
    npName: NP_NAMES[s.id],
    pokhara: `/${slugFor(s, 'pokhara')}`,
    kathmandu: `/${slugFor(s, 'kathmandu')}`,
  }));
}

export function slugFor(service, cityKey) {
  return `${service.slugBase}-${cityKey}`;
}

export function getAllSlugs() {
  const out = [];
  for (const city of Object.keys(CITIES)) {
    for (const s of SERVICES) out.push(slugFor(s, city));
  }
  return out;
}

function steps(service) {
  return [
    ['Tell us what you need', `Send an enquiry or call us and share ${service.askFor}.`],
    ['We understand your requirement', 'Our team contacts you to understand your location, preferred time and support needs.'],
    ['We discuss the available options', 'Based on your requirement, our team will guide you through the suitable next steps.'],
    ['Stay connected', 'If your requirement changes or you need further assistance, contact our team directly.'],
  ];
}

export function getPage(slug) {
  for (const cityKey of Object.keys(CITIES)) {
    for (const service of SERVICES) {
      if (slugFor(service, cityKey) !== slug) continue;
      const city = CITIES[cityKey];
      const other = CITIES[city.other];
      const pokhara = cityKey === 'pokhara';
      const n = service.name;
      const lower = n.toLowerCase();
      const core = n.endsWith('Services') ? n : `${n} Services`;

      const title = `${n} in ${city.name} | ${SITE.shortName}`;
      const description = pokhara
        ? `${n} in Pokhara: ${service.lead.replace(/\.$/, '')}. Talk to Sewa Plus Nepal on 061-543711 or send an enquiry.`
        : `${n} in Kathmandu, arranged on request by Sewa Plus Nepal. Contact our team on 061-543711 to discuss your requirement.`;

      const locationFaqs = pokhara
        ? [
            [`Is ${lower} available across Pokhara?`, 'Our services currently focus on Pokhara and surrounding areas. Contact our team with your location to confirm availability for your home.'],
            [`How do I request ${lower} in Pokhara?`, `Submit the enquiry form or call our office at ${SITE.phones[0].display} or ${SITE.phones[1].display}. Tell us ${service.askFor}.`],
          ]
        : [
            [`Can Sewa Plus Nepal arrange ${lower} in Kathmandu?`, 'Yes. Our office is in Pokhara, and we arrange services in Kathmandu on request. Contact our team to discuss your requirement; timing is confirmed once we understand what you need.'],
            [`How do I request ${lower} in Kathmandu?`, `Submit the enquiry form or call ${SITE.phones[0].display} or ${SITE.phones[1].display}. Tell us ${service.askFor}.`],
          ];

      const why = [
        ['One point of contact', 'Call or send an enquiry and speak directly with our team about your requirement.'],
        ['Arranged around your requirement', 'Tell us the schedule, duration and expectations, and we discuss options built around them.'],
        ['Clear communication', 'Our team explains the next steps plainly, and our website and enquiry form work in English and Nepali.'],
        pokhara
          ? ['A local office in Pokhara', 'Our office is at Nayabazar, Pokhara-9, so you can reach a local team.']
          : ['Arranged on request in Kathmandu', 'Our office is in Pokhara and we arrange services in Kathmandu on request, after discussing your requirement.'],
      ];

      return {
        slug,
        cityKey,
        cityName: city.name,
        otherCityName: other.name,
        otherHref: `/${slugFor(service, other.key)}`,
        serviceId: service.id,
        serviceName: n,
        icon: service.icon,
        confirmed: service.confirmed,
        title,
        description,
        h1a: `Professional ${core}`,
        h1b: `in ${city.name}.`,
        kicker: pokhara ? 'HOME & FAMILY SUPPORT • POKHARA' : 'HOME & FAMILY SUPPORT • KATHMANDU',
        lead: service.lead,
        intro: service.intro[cityKey],
        aboutHeading: `About ${lower} in ${city.name}`,
        about: [pokhara ? service.description : service.descriptionK, service.detail[cityKey]],
        cards: [
          { title: 'Who we serve', icon: service.icon, items: pokhara ? service.customers : service.customersK },
          { title: 'What our staff do', icon: 'fa-list-check', items: service.responsibilities },
          { title: 'How it is arranged', icon: 'fa-route', items: pokhara ? service.arrangements : service.arrangementsK },
        ],
        whyHeading: 'Why choose Sewa Plus Nepal',
        why,
        steps: steps(service),
        faqs: [...service.faqs.map(([qq, aa]) => [qq.replace(/\?$/, ` in ${city.name}?`), aa]), ...locationFaqs],
        toggle: [
          { label: 'Pokhara', href: `/${slugFor(service, 'pokhara')}`, current: pokhara },
          { label: 'Kathmandu', href: `/${slugFor(service, 'kathmandu')}`, current: !pokhara },
        ],
        otherHeading: `Explore Our Other Services in ${city.name}`,
        otherServices: SERVICES.map((s) => ({
          name: s.name,
          href: `/${slugFor(s, cityKey)}`,
          current: s.id === service.id,
        })),
        statusNote: pokhara
          ? 'Our services currently focus on Pokhara and surrounding areas. Contact our team to confirm availability for your location.'
          : 'Our office is in Pokhara, and we arrange services in Kathmandu on request. Contact our team to discuss your requirement; timing is confirmed after we understand what you need.',
      };
    }
  }
  return null;
}
