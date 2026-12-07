'use client';

import { useEffect, useRef, useState } from 'react';
import ServicesMenu from './_seo/ServicesMenu';
import './services-menu.css';
import NepaliCalendar from './_calendar/NepaliCalendar';
import { createClient } from '@supabase/supabase-js';
import HeroOrbit from './_home/HeroOrbit';
import ServicesShowcase from './_home/ServicesShowcase';
import { BRAND_MARK, POKHARA } from './_home/art';
import { SERVICES as SEO_SERVICES } from './_seo/data';
import './home.css';

// Optional server-side duplicate protection: set NEXT_PUBLIC_ENQUIRY_IDEMPOTENCY=on only after
// running supabase/optional-submission-key.sql (see README). Off by default so nothing changes
// for the existing database.
const IDEMPOTENCY_ON = process.env.NEXT_PUBLIC_ENQUIRY_IDEMPOTENCY === 'on';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
);


const content = {

  en: {

    nav: {

      services: 'Services',

      process: 'How it works',

      about: 'About',

      faq: 'FAQ',

      contact: 'Contact',

      work: 'Work with us',
      calendar: 'Calendar',

    },



    hero: {

      kicker: 'HOME & FAMILY SUPPORT • POKHARA',

      title1: 'Trusted help,',

      title2: 'without the hassle.',

      text: 'Sewa Plus Nepal connects families with practical home and care support through a simple process and a team you can talk to.',

      customer: 'I Need a Service',

      staff: 'I Need a Work',

      trust1: 'Direct support',

      trust2: 'Home-focused services',

      trust3: 'Support for families',

      scroll: 'SCROLL',

    },



    mission: {

      label: 'OUR MISSION',

      pre: 'Your family. Our responsibility.',

      title1: 'More than finding help:',

      title2: 'making support feel simpler.',

    },



    values: [

      [

        'Human communication',

        'Talk to our team about what your home or family actually needs.',

      ],

      [

        'A simpler process',

        'Tell us your requirement and our team will guide you through the next steps.',

      ],

      [

        'Care around real life',

        'Support for homes, children, mothers, elders and everyday family needs.',

      ],

    ],



    servicesTitle: 'One place for the help',

    servicesEm: 'your family needs.',

    servicesText:

      'Explore our services and tell us what kind of support you are looking for.',

    enquiry: 'Send enquiry',



    process: {

      label: 'YOUR NEED, OUR PROCESS',

      title1: 'A helping hand.',

      title2: 'Not a complicated journey.',

      text: 'From your first enquiry onward, our team keeps the process clear and personal.',

      start: 'Start an enquiry',

      steps: [

        [

          'Tell us what you need',

          'Choose a service and share the important details about your requirement.',

        ],

        [

          'We understand your requirement',

          'Our team contacts you to understand your location, preferred time and support needs.',

        ],

        [

          'We discuss the available options',

          'Based on your requirement, our team will guide you through the suitable next steps.',

        ],

        [

          'Stay connected',

          'If your requirement changes or you need further assistance, contact our team directly.',

        ],

      ],

    },



    customer: {

      label: 'ARE YOU A CUSTOMER?',

      title: 'Need help for your home or family?',

      text: 'Tell us what you need and our team will contact you about the next steps.',

      button: 'Send an enquiry',

    },



    staff: {

      label: 'ARE YOU LOOKING FOR WORK?',

      title: 'Looking for your next work opportunity?',

      text: 'Share your details, experience and the type of work you are interested in.',

      button: 'Apply for work',

      vacancy: 'View latest vacancies',

    },



    about: {

      label: 'ABOUT SEWA PLUS NEPAL',

      title1: 'Service built around',

      title2: 'trust.',

      p1: 'Finding the right support for your home or family should not feel difficult. Sewa Plus Nepal helps families communicate their household and care requirements through one clear point of contact.',

      p2: 'From housekeeping and baby care to elderly and nursing care, our team is here to understand your requirement and guide you through the available options.',

      cards: [

        [

          'Care that fits your needs',

          'Tell us the service, schedule and type of support you are looking for.',

        ],

        [

          'Local support in Pokhara',

          'Contact our team directly when you need information or assistance.',

        ],

        [

          'For customers and staff',

          'Customers can request services while job seekers can submit their work application.',

        ],

      ],

      talk: 'Talk to us',

    },



    faq: {

      label: 'YOUR QUESTIONS',

      title1: 'Good to',

      title2: 'know.',

      text: 'Here are answers to common questions about our services and applications.',

      call: 'Still have a question? Call',

    },



    contact: {

      label: 'LET’S TALK',

      title1: 'What kind of',

      title2: 'support do you need?',

      text: 'Choose the easiest way to contact Sewa Plus Nepal.',

      call: 'CALL NOW',

      online: 'ONLINE',

      enquiry: 'Send an enquiry',

      whatsapp: 'WHATSAPP',


    },



    final: {

      customer: 'I need a service',

      staff: 'I’m looking for work',

    },



    footer: {

      explore: 'Explore',

      about: 'About us',

      follow: 'Follow us',

      contact: 'Contact',

    },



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

    nav: {

      services: 'सेवाहरू',

      process: 'कसरी काम गर्छ',

      about: 'हाम्रो बारेमा',

      faq: 'प्रश्नोत्तर',

      contact: 'सम्पर्क',

      work: 'कामका लागि आवेदन',
      calendar: 'पात्रो',

    },



    hero: {

      kicker: 'घर तथा परिवार सहयोग • पोखरा',

      title1: 'भरपर्दो सहयोग,',

      title2: 'सजिलो प्रक्रियामा।',

      text: 'सेवा प्लस नेपालले घर तथा परिवारका आवश्यकताका लागि आवश्यक सहयोगबारे हाम्रो टोलीसँग सजिलै सम्पर्क गर्न मद्दत गर्छ।',

      customer: 'मलाई सेवा चाहिन्छ',

      staff: 'म काम खोज्दैछु',

      trust1: 'प्रत्यक्ष सम्पर्क',

      trust2: 'घरकेन्द्रित सेवा',

      trust3: 'परिवारका लागि सहयोग',

      scroll: 'तल हेर्नुहोस्',

    },



    mission: {

      label: 'हाम्रो उद्देश्य',

      pre: 'तपाईंको परिवार, हाम्रो जिम्मेवारी।',

      title1: 'सहयोग खोज्ने प्रक्रिया',

      title2: 'अझ सरल बनाउँदै।',

    },



    values: [

      [

        'प्रत्यक्ष संवाद',

        'तपाईंको घर वा परिवारलाई कस्तो सहयोग चाहिएको हो, हाम्रो टोलीसँग प्रत्यक्ष कुरा गर्नुहोस्।',

      ],

      [

        'सरल प्रक्रिया',

        'आफ्नो आवश्यकता बताउनुहोस् र हाम्रो टोलीले अर्को चरणबारे जानकारी दिनेछ।',

      ],

      [

        'दैनिक जीवनका लागि सहयोग',

        'घर, बालबालिका, सुत्केरी, ज्येष्ठ नागरिक तथा परिवारका दैनिक आवश्यकताका लागि सेवा।',

      ],

    ],



    servicesTitle: 'तपाईंको परिवारलाई चाहिने',

    servicesEm: 'सहयोग एकै ठाउँमा।',

    servicesText:

      'हाम्रा सेवाहरू हेर्नुहोस् र तपाईंलाई कस्तो सहयोग चाहिएको हो बताउनुहोस्।',

    enquiry: 'सेवाको लागि अनुरोध',



    process: {

      label: 'तपाईंको आवश्यकता, हाम्रो प्रक्रिया',

      title1: 'सहयोगी हात।',

      title2: 'झन्झटरहित प्रक्रिया।',

      text: 'पहिलो सम्पर्कदेखि नै हाम्रो टोलीले प्रक्रियालाई स्पष्ट र सहज राख्छ।',

      start: 'अनुरोध पठाउनुहोस्',

      steps: [

        [

          'आफ्नो आवश्यकता बताउनुहोस्',

          'सेवा छनोट गरी आवश्यक विवरण हामीलाई पठाउनुहोस्।',

        ],

        [

          'हामी आवश्यकता बुझ्छौँ',

          'स्थान, समय र आवश्यक सहयोगबारे बुझ्न हाम्रो टोलीले तपाईंलाई सम्पर्क गर्छ।',

        ],

        [

          'उपलब्ध विकल्पबारे छलफल गर्छौँ',

          'तपाईंको आवश्यकताअनुसार हाम्रो टोलीले उपयुक्त अर्को चरणबारे जानकारी दिनेछ।',

        ],

        [

          'सम्पर्कमा रहनुहोस्',

          'आवश्यकता परिवर्तन भएमा वा थप सहयोग चाहिएमा हाम्रो टोलीलाई सम्पर्क गर्नुहोस्।',

        ],

      ],

    },



    customer: {

      label: 'तपाईंलाई सेवा चाहिएको छ?',

      title: 'घर वा परिवारका लागि सहयोग चाहिएको छ?',

      text: 'आफ्नो आवश्यकता बताउनुहोस्। हाम्रो टोलीले अर्को चरणबारे तपाईंलाई सम्पर्क गर्नेछ।',

      button: 'सेवाको अनुरोध गर्नुहोस्',

    },



    staff: {

      label: 'तपाईं काम खोज्दै हुनुहुन्छ?',

      title: 'कामको अवसर खोज्दै हुनुहुन्छ?',

      text: 'आफ्नो विवरण, अनुभव र गर्न चाहेको काम हामीलाई पठाउनुहोस्।',

      button: 'कामका लागि आवेदन',

      vacancy: 'हालका रोजगारी अवसर हेर्नुहोस्',

    },



    about: {

      label: 'सेवा प्लस नेपालको बारेमा',

      title1: 'हाम्रो सेवाको आधार',

      title2: 'भरोसा हो।',

      p1: 'घर वा परिवारका लागि आवश्यक सहयोग खोज्ने प्रक्रिया कठिन हुनु हुँदैन। सेवा प्लस नेपालले घरायसी तथा हेरचाहसम्बन्धी आवश्यकताका लागि परिवारलाई हाम्रो टोलीसँग स्पष्ट रूपमा जोड्छ।',

      p2: 'हाउसकिपिङदेखि बेबी केयर, वृद्धवृद्धा हेरचाह तथा नर्सिङ केयरसम्म, तपाईंको आवश्यकता बुझेर उपलब्ध विकल्पबारे जानकारी दिन हाम्रो टोली तयार छ।',

      cards: [

        [

          'तपाईंको आवश्यकताअनुसार सहयोग',

          'चाहिएको सेवा, समय र सहयोगको प्रकार हामीलाई बताउनुहोस्।',

        ],

        [

          'पोखरामा स्थानीय सहयोग',

          'जानकारी वा सहयोग आवश्यक पर्दा हाम्रो टोलीसँग प्रत्यक्ष सम्पर्क गर्नुहोस्।',

        ],

        [

          'ग्राहक र कर्मचारी दुवैका लागि',

          'ग्राहकले सेवा अनुरोध गर्न र काम खोज्ने व्यक्तिले आवेदन दिन सक्छन्।',

        ],

      ],

      talk: 'हामीसँग कुरा गर्नुहोस्',

    },



    faq: {

      label: 'सामान्य प्रश्नहरू',

      title1: 'जान्नुपर्ने',

      title2: 'कुराहरू।',

      text: 'हाम्रा सेवा तथा आवेदनबारे सोधिने सामान्य प्रश्नहरूको उत्तर यहाँ छन्।',

      call: 'थप जानकारीका लागि फोन गर्नुहोस्',

    },



    contact: {

      label: 'सम्पर्क गर्नुहोस्',

      title1: 'तपाईंलाई कस्तो',

      title2: 'सहयोग चाहिएको छ?',

      text: 'सेवा प्लस नेपालसँग सम्पर्क गर्ने सजिलो माध्यम छनोट गर्नुहोस्।',

      call: 'फोन गर्नुहोस्',

      online: 'अनलाइन',

      enquiry: 'अनुरोध पठाउनुहोस्',

        whatsapp: 'व्हाट्सएप',

    },



    final: {

      customer: 'मलाई सेवा चाहिन्छ',

      staff: 'म काम खोज्दैछु',

    },



    footer: {

      explore: 'हेर्नुहोस्',

      about: 'हाम्रो बारेमा',

      follow: 'हामीलाई फलो गर्नुहोस्',

      contact: 'सम्पर्क',

    },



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



// Landing page slug (without the -pokhara / -kathmandu suffix) for each service, in the same order as `services`.
const serviceSlugs = ['housekeeping', 'baby-care', 'maternity-care', 'elderly-care', 'nursing-care', 'security-guard', 'driver-services'];

const faqs = {

  en: [

    ['What services does Sewa Plus Nepal provide?', 'We provide housekeeping, baby care, maternity care, elderly care, nursing care, security guard and driver services.'],

    ['How do I request a service?', 'Choose the service you need and submit the enquiry form, or call our office directly at 061-543711,9768023202.'],

    ['Which areas do you currently serve?', 'Our services currently focus on Pokhara and surrounding areas. Contact our team to confirm availability for your location.'],

    ['Can I choose the working hours?', 'Tell us your preferred working hours, schedule and duration when you submit your requirement. Our team will discuss the available options with you.'],

    ['How much does a service cost?', 'Cost depends on the service, working hours, duration and your specific requirement. Contact our team for information related to your request.'],

    ['What happens after I submit an enquiry?', 'Our team reviews the details you provide and contacts you to understand your requirement and discuss the next steps.'],

    ['What if my requirement changes?', 'Contact our team and explain the updated requirement. We will discuss the available options with you.'],

    ['Can I request a particular type of staff?', 'You can describe the experience, schedule and other requirements you are looking for when submitting your enquiry.'],

    ['Can I apply for work through this website?', 'Yes. Choose “I’m Staff” or “Apply for work” and submit your details, experience and preferred type of work.'],

    ['What type of work can I apply for?', 'Applications can be submitted for housekeeping, baby care, maternity care, elderly care, nursing care and caregiver-related work.'],

    ['Does submitting an application guarantee work?', 'No. Applications are reviewed according to available opportunities and customer requirements.'],

    ['How can I contact Sewa Plus Nepal?', 'You can call 061-543711,976-8023202 submit an online enquiry, email us, or contact us through our official social media pages.'],

  ],



  np: [

    ['सेवा प्लस नेपालले कुन-कुन सेवा उपलब्ध गराउँछ?', 'हामी हाउसकिपिङ, बेबी केयर, मातृत्व हेरचाह, वृद्धवृद्धा हेरचाह, नर्सिङ केयर, सेक्युरिटी गार्ड तथा ड्राइभर सेवा उपलब्ध गराउँछौँ।'],

    ['सेवाका लागि कसरी अनुरोध गर्ने?', 'आवश्यक सेवा छनोट गरी अनलाइन फाराम पठाउन सक्नुहुन्छ वा 061-543711,976-8023202 मा कार्यालयमा फोन गर्न सक्नुहुन्छ।'],

    ['हाल कुन क्षेत्रमा सेवा उपलब्ध छ?', 'हाल हाम्रो सेवा मुख्य रूपमा पोखरा तथा आसपासका क्षेत्रमा केन्द्रित छ। आफ्नो स्थानमा सेवा उपलब्ध छ कि छैन बुझ्न हाम्रो टोलीलाई सम्पर्क गर्नुहोस्।'],

    ['काम गर्ने समय छनोट गर्न मिल्छ?', 'आफूलाई चाहिएको समय, तालिका र अवधि अनुरोधमा उल्लेख गर्नुहोस्। उपलब्ध विकल्पबारे हाम्रो टोलीले तपाईंसँग छलफल गर्नेछ।'],

    ['सेवाको शुल्क कति लाग्छ?', 'शुल्क सेवा, काम गर्ने समय, अवधि तथा तपाईंको आवश्यकताअनुसार फरक हुन सक्छ। आफ्नो आवश्यकतासम्बन्धी जानकारीका लागि हाम्रो टोलीलाई सम्पर्क गर्नुहोस्।'],

    ['अनुरोध पठाएपछि के हुन्छ?', 'तपाईंले पठाएको विवरण हाम्रो टोलीले हेर्छ र आवश्यकता बुझ्न तथा अर्को चरणबारे छलफल गर्न तपाईंलाई सम्पर्क गर्छ।'],

    ['मेरो आवश्यकता परिवर्तन भएमा के गर्ने?', 'हाम्रो टोलीलाई सम्पर्क गरी नयाँ आवश्यकता बताउनुहोस्। उपलब्ध विकल्पबारे हामी छलफल गर्नेछौँ।'],

    ['आफूलाई चाहिएको प्रकारको कर्मचारी अनुरोध गर्न मिल्छ?', 'अनुरोध पठाउँदा चाहिएको अनुभव, समय र अन्य आवश्यक विवरण उल्लेख गर्न सक्नुहुन्छ।'],

    ['वेबसाइटबाट कामका लागि आवेदन दिन मिल्छ?', 'मिल्छ। “म काम खोज्दैछु” वा “कामका लागि आवेदन” छनोट गरी आफ्नो विवरण, अनुभव र गर्न चाहेको काम पठाउनुहोस्।'],

    ['कुन कामका लागि आवेदन दिन सकिन्छ?', 'हाउसकिपिङ, बेबी केयर, मातृत्व हेरचाह, वृद्धवृद्धा हेरचाह, नर्सिङ केयर तथा केयरगिभरसम्बन्धी कामका लागि आवेदन दिन सकिन्छ।'],

    ['आवेदन दिएपछि काम पक्का हुन्छ?', 'हुँदैन। उपलब्ध अवसर तथा ग्राहकको आवश्यकताअनुसार आवेदन समीक्षा गरिन्छ।'],

    ['सेवा प्लस नेपाललाई कसरी सम्पर्क गर्ने?', '061-543711,976-8023202 मा फोन गर्न, वेबसाइटबाट अनुरोध पठाउन, इमेल गर्न वा हाम्रो आधिकारिक सामाजिक सञ्जालमार्फत सम्पर्क गर्न सक्नुहुन्छ।'],

  ],

};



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



function Modal({ type, onClose, lang }) {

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

                <select required name="service" defaultValue="">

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



export default function Home() {

  const [menu, setMenu] = useState(false);

  const [modal, setModal] = useState(null);
  const [calOpen, setCalOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  const [lang, setLang] = useState('en');
  const [faqOpen, setFaqOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);
  const [ready, setReady] = useState(false);
  const stepsRef = useRef(null);
  const stepsFillRef = useRef(null);
  const aboutArtRef = useRef(null);

  // Homepage motion (visual only): entrance, scroll reveals, process timeline fill, about parallax.
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('isIn'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    document.querySelectorAll('.spHome .spRv').forEach((el) => io.observe(el));

    let ticking = false;
    const update = () => {
      ticking = false;
      const steps = stepsRef.current;
      const vh = window.innerHeight;
      if (steps && stepsFillRef.current) {
        const r = steps.getBoundingClientRect();
        stepsFillRef.current.style.transform = `scaleY(${Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height))})`;
        steps.querySelectorAll('li').forEach((li) => li.classList.toggle('isOn', li.getBoundingClientRect().top < vh * 0.6));
      }
      const art = aboutArtRef.current;
      if (art && !reduce.matches) {
        const r = art.getBoundingClientRect();
        if (r.bottom > 0 && r.top < vh) {
          const c = r.top + r.height / 2 - vh / 2;
          art.querySelectorAll('.spRing').forEach((el) => { el.style.transform = `translate3d(0,${c * Number(el.dataset.depth)}px,0)`; });
        }
      }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(id);
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Lock page scroll while the mobile menu sheet is open.
  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menu]);



  useEffect(() => {

    const stored = localStorage.getItem('sewaPlusLanguage');



    if (stored === 'en' || stored === 'np') {

      setLang(stored);

    }



    const handleScroll = () => setScrolled(window.scrollY > 20);



    window.addEventListener('scroll', handleScroll);



    return () => window.removeEventListener('scroll', handleScroll);

  }, []);



  useEffect(() => {

    document.documentElement.lang = lang === 'np' ? 'ne' : 'en';

  }, [lang]);



  const changeLanguage = (next) => {

    setLang(next);

    localStorage.setItem('sewaPlusLanguage', next);

  };



  const open = (type) => {

    setModal(type);

    setMenu(false);

  };

  const openFaq = () => {
    setFaqOpen(true);
    setActiveFaq(null);
    setMenu(false);

    setTimeout(() => {
      document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };



  const t = content[lang];

  const currentFaqs = faqs[lang];



  const np = lang === 'np';
  const goodFor = np ? null : serviceSlugs.map((slug) => (SEO_SERVICES.find((s) => s.id === slug)?.customers || []).slice(0, 2));
  const arrow = <span className="spArr"><i className="fa-solid fa-arrow-right" /></span>;

  return (

    <main className={`spHome ${ready ? 'isReady' : ''}`}>

      <NepaliCalendar open={calOpen} onClose={() => setCalOpen(false)} lang={lang} />

      {modal && (
        <Modal type={modal} lang={lang} onClose={() => setModal(null)} />
      )}

      <div className="spTop">
        <div className="spWrap">
          <span className="spTopAddr"><i className="fa-solid fa-location-dot" />{np ? 'कार्यालय: नयाँबजार, पोखरा-९' : 'Office: Nayabazar, Pokhara-9'}</span>
          <span className="spTopPhones">
            <a href="tel:061543711" aria-label="Call Sewa Plus Nepal at 061-543711">061-543711</a>
            <a href="tel:9768023202">976-8023202</a>
          </span>
        </div>
      </div>

      <header className={`spHeader ${scrolled ? 'scrolled' : ''}`}>
        <div className="spWrap spNavRow">
          <a className="spBrand" href="#home">
            <img src="/logo.jpg" alt="Sewa Plus Nepal logo" width="48" height="48" />
            <span><b>Sewa Plus Nepal</b><small>Pvt. Ltd. · {np ? 'पोखरा' : 'Pokhara'}</small></span>
          </a>

          <nav className="spMenu" aria-label="Main">
            <ServicesMenu lang={lang} label={t.nav.services} overviewHref="#services" onNavigate={() => setMenu(false)} />
            <a href="#concept">{t.nav.process}</a>
            <a href="#about">{t.nav.about}</a>
            <button type="button" onClick={openFaq}>{t.nav.faq}</button>
            <a href="#contact">{t.nav.contact}</a>
            <button type="button" onClick={() => open('staff')}>{t.nav.work}</button>
            <button type="button" onClick={() => { setCalOpen(true); setMenu(false); }}>{t.nav.calendar}</button>
          </nav>

          <div className="spActions">
            <div className="spLang" role="group" aria-label="Language">
              <button type="button" className={lang === 'en' ? 'active' : ''} aria-pressed={lang === 'en'} onClick={() => changeLanguage('en')}>EN</button>
              <button type="button" className={lang === 'np' ? 'active' : ''} aria-pressed={lang === 'np'} onClick={() => changeLanguage('np')}>नेपाली</button>
            </div>
            <button type="button" className="spBtn spBtnLeaf" onClick={() => open('customer')}>
              <span>{t.final.customer}</span>{arrow}
            </button>
            <button
              type="button"
              className="spBurger"
              onClick={() => setMenu(!menu)}
              aria-label={menu ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menu}
              aria-controls="site-navigation"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      <nav className={`spSheet ${menu ? 'isOpen' : ''}`} id="site-navigation" aria-label="Mobile">
        {menu && <ServicesMenu lang={lang} label={t.nav.services} overviewHref="#services" onNavigate={() => setMenu(false)} />}
        <a href="#concept" onClick={() => setMenu(false)}>{t.nav.process}<span>→</span></a>
        <a href="#about" onClick={() => setMenu(false)}>{t.nav.about}<span>→</span></a>
        <button type="button" onClick={openFaq}>{t.nav.faq}<span>→</span></button>
        <a href="#contact" onClick={() => setMenu(false)}>{t.nav.contact}<span>→</span></a>
        <button type="button" onClick={() => open('staff')}>{t.nav.work}<span>→</span></button>
        <button type="button" onClick={() => { setCalOpen(true); setMenu(false); }}>{t.nav.calendar}<span>→</span></button>
        <div className="spSheetFoot">
          <div className="spLang" role="group" aria-label="Language">
            <button type="button" className={lang === 'en' ? 'active' : ''} aria-pressed={lang === 'en'} onClick={() => changeLanguage('en')}>EN</button>
            <button type="button" className={lang === 'np' ? 'active' : ''} aria-pressed={lang === 'np'} onClick={() => changeLanguage('np')}>नेपाली</button>
          </div>
          <button type="button" className="spBtn spBtnLeaf" onClick={() => open('customer')}><span>{t.final.customer}</span>{arrow}</button>
          <a className="spBtn spBtnGhost" href="tel:061543711" onClick={() => setMenu(false)}><span>061-543711</span><span className="spArr"><i className="fa-solid fa-phone" /></span></a>
          <a className="spBtn spBtnGhost" href="tel:9768023202" onClick={() => setMenu(false)}><span>976-8023202</span><span className="spArr"><i className="fa-solid fa-phone" /></span></a>
        </div>
      </nav>

      <section className="spHero" id="home">
        <div className="spWrap">
          <div>
            <span className="spEyebrow spIn">{t.hero.kicker}</span>
            <h1 className="spIn d1">
              <span>{t.hero.title1}</span>
              <span><em>{t.hero.title2}</em></span>
            </h1>
            <p className="spLede spIn d2">{t.hero.text}</p>
            <div className="spCtas spIn d3">
              <button type="button" className="spBtn spBtnPrimary" onClick={() => open('customer')}><span>{t.final.customer}</span>{arrow}</button>
              <button type="button" className="spBtn spBtnOutline" onClick={() => open('staff')}><span>{t.final.staff}</span>{arrow}</button>
            </div>
            <div className="spTrust spIn d4">
              <span><i className="fa-regular fa-circle-check" />{t.hero.trust1}</span>
              <span><i className="fa-regular fa-circle-check" />{t.hero.trust2}</span>
              <span><i className="fa-regular fa-circle-check" />{t.hero.trust3}</span>
            </div>
          </div>
          <HeroOrbit services={services} lang={lang} caption={np ? 'सात सेवा · एउटै भरपर्दो टोली' : 'Seven services · one trusted team'} />
        </div>
        <div className="spRange spHeroRange" aria-hidden="true">
          <div className="far" dangerouslySetInnerHTML={{ __html: POKHARA }} />
          <div className="near" dangerouslySetInnerHTML={{ __html: POKHARA }} />
        </div>
      </section>

      <section className="spMission" id="mission">
        <div className="spWrap">
          <div className="spMissionHead">
            <div>
              <span className="spEyebrow spRv">{t.mission.label}</span>
              <p className="spPre spRv d1">{t.mission.pre}</p>
            </div>
            <h2 className="spRv d1">{t.mission.title1} <em>{t.mission.title2}</em></h2>
          </div>
          <div className="spValues">
            {t.values.map((item, index) => (
              <article className={`spVCard spRv d${index}`} key={item[0]}>
                <div className="spVTop">
                  <span className="spNum">0{index + 1}</span>
                  <span className="spVIcon"><i className={['fa-regular fa-comments', 'fa-solid fa-route', 'fa-regular fa-heart'][index]} /></span>
                </div>
                <h3>{item[0]}</h3>
                <p>{item[1]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="spSvc spDark" id="services" aria-labelledby="spSvcTitle">
        <div className="spSvcHead">
          <div className="spWrap">
            <div>
              <span className="spEyebrow">{t.nav.services}</span>
              <h2 className="spH2" id="spSvcTitle">{t.servicesTitle} <em>{t.servicesEm}</em></h2>
            </div>
            <p className="spLede">{t.servicesText}</p>
          </div>
        </div>
        <ServicesShowcase
          services={services}
          slugs={serviceSlugs}
          lang={lang}
          goodFor={goodFor}
          labels={np ? { explore: 'पोखरामा हेर्नुहोस्', or: 'वा', kathmandu: 'काठमाडौं' } : { explore: 'Explore in Pokhara', or: 'or', kathmandu: 'Kathmandu' }}
        />
      </section>

      <section className="spProcess" id="concept">
        <div className="spWrap">
          <div className="spProcIntro">
            <span className="spEyebrow spRv">{t.process.label}</span>
            <h2 className="spH2 spRv d1">{t.process.title1} <em>{t.process.title2}</em></h2>
            <p className="spLede spRv d2">{t.process.text}</p>
            <button type="button" className="spBtn spBtnPrimary spRv d3" onClick={() => open('customer')}><span>{t.process.start}</span>{arrow}</button>
          </div>
          <ol className="spSteps" ref={stepsRef}>
            <i className="spStepsFill" ref={stepsFillRef} aria-hidden="true" />
            {t.process.steps.map((step, index) => (
              <li key={step[0]}>
                <span className="spDot">0{index + 1}</span>
                <h3>{step[0]}</h3>
                <p>{step[1]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="spAud">
        <div className="spAudCard cust">
          <svg className="spIll" viewBox="0 0 400 320" aria-hidden="true">
            <circle cx="250" cy="150" r="130" fill="rgba(255,255,255,.18)" />
            <path d="M150 190 L250 110 L350 190" fill="none" stroke="#0A2E2A" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round" />
            <rect x="172" y="180" width="156" height="110" rx="8" fill="#F3F4ED" />
            <rect x="230" y="222" width="40" height="68" rx="6" fill="#0A2E2A" />
            <rect x="188" y="200" width="30" height="26" rx="4" fill="#E4EAFB" /><rect x="282" y="200" width="30" height="26" rx="4" fill="#E4EAFB" />
            <path d="M250 150c-9-12-28-6-26 8 2 12 26 24 26 24s24-12 26-24c2-14-17-20-26-8z" fill="#3AAA22" />
          </svg>
          <span className="spEyebrow">{t.customer.label}</span>
          <h2 className="spRv">{t.customer.title}</h2>
          <p className="spRv d1">{t.customer.text}</p>
          <div className="spAudActs spRv d2">
            <button type="button" className="spBtn spBtnPrimary" onClick={() => open('customer')}><span>{t.customer.button}</span>{arrow}</button>
            <a className="spTLink" href="tel:061543711">{np ? 'वा फोन गर्नुहोस्' : 'Or call'} 061-543711</a>
          </div>
        </div>
        <div className="spAudCard staff spDark">
          <svg className="spIll" viewBox="0 0 400 320" aria-hidden="true">
            <circle cx="250" cy="150" r="130" fill="rgba(255,255,255,.06)" />
            <rect x="160" y="130" width="180" height="130" rx="18" fill="#2F7356" />
            <path d="M220 130v-18a10 10 0 0 1 10-10h40a10 10 0 0 1 10 10v18" fill="none" stroke="#8BD46F" strokeWidth="9" />
            <rect x="160" y="180" width="180" height="10" fill="#174740" />
            <rect x="236" y="172" width="28" height="26" rx="6" fill="#8BD46F" />
            <circle cx="320" cy="92" r="26" fill="#8BD46F" /><path d="m308 92 8 8 16-16" fill="none" stroke="#0A2E2A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="spEyebrow">{t.staff.label}</span>
          <h2 className="spRv">{t.staff.title}</h2>
          <p className="spRv d1">{t.staff.text}</p>
          <div className="spAudActs spRv d2">
            <button type="button" className="spBtn spBtnLeaf" onClick={() => open('staff')}><span>{t.staff.button}</span>{arrow}</button>
            <a className="spTLink" href="https://www.facebook.com/sewaplusnepalvacancy" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-facebook-f" />{t.staff.vacancy} ↗</a>
          </div>
        </div>
      </section>

      <section className="spAbout" id="about">
        <div className="spAboutArt" ref={aboutArtRef} aria-hidden="true">
          <i className="spRing" data-depth="0.05" style={{ width: '58%' }} />
          <i className="spRing" data-depth="-0.04" style={{ width: '78%' }} />
          <i className="spRing" data-depth="0.08" style={{ width: '98%', opacity: 0.6 }} />
          <div className="spLand"><div dangerouslySetInnerHTML={{ __html: POKHARA }} /></div>
          <div className="spAboutMark" dangerouslySetInnerHTML={{ __html: BRAND_MARK }} />
        </div>
        <div className="spAboutCopy">
          <span className="spEyebrow spRv">{t.about.label}</span>
          <h2 className="spH2 spRv d1">{t.about.title1} <em>{t.about.title2}</em></h2>
          <p className="spRv d2">{t.about.p1}</p>
          <p className="spRv d2">{t.about.p2}</p>
          <div className="spPillars spRv d3">
            {t.about.cards.map((card, index) => (
              <div key={card[0]}>
                <span className="spPi"><i className={['fa-regular fa-heart', 'fa-solid fa-location-dot', 'fa-solid fa-user-group'][index]} /></span>
                <b>{card[0]}</b>
                <span>{card[1]}</span>
              </div>
            ))}
          </div>
          <div className="spTalk">
            <a className="spTLink" href="tel:061543711">{t.about.talk} — 061-543711 ↗</a>
            <a className="spTLink" href="tel:9768023202">{t.about.talk} — 976-8023202 ↗</a>
          </div>
        </div>
      </section>

      {faqOpen && (
        <section className="spFaq" id="faq">
          <div className="spWrap">
            <div className="spFaqSide">
              <span className="spEyebrow">{t.faq.label}</span>
              <h2 className="spH2">{t.faq.title1} <em>{t.faq.title2}</em></h2>
              <p className="spLede">{t.faq.text}</p>
              <div className="spCallCard">
                <small>{t.faq.call}</small>
                <a href="tel:061543711">061-543711 <i className="fa-solid fa-arrow-up-right-from-square" /></a>
                <a href="tel:9768023202">976-8023202 <i className="fa-solid fa-arrow-up-right-from-square" /></a>
              </div>
              <button type="button" className="spCloseFaq" onClick={() => { setFaqOpen(false); setActiveFaq(null); }}>
                {np ? 'प्रश्नोत्तर बन्द गर्नुहोस्' : 'Close FAQ'} ×
              </button>
            </div>
            <div className="spQaList">
              {currentFaqs.map((faq, index) => {
                const opened = activeFaq === index;
                return (
                  <article className={`spQa ${opened ? 'isOpen' : ''}`} key={faq[0]}>
                    <button type="button" onClick={() => setActiveFaq(opened ? null : index)} aria-expanded={opened} aria-controls={`faq-ans-${index}`}>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <span>{faq[0]}</span>
                      <span className="spPm" aria-hidden="true" />
                    </button>
                    <div className="spAns" id={`faq-ans-${index}`} role="region">
                      <div><p>{faq[1]}</p></div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="spContact spDark" id="contact">
        <div className="spWrap">
          <div>
            <span className="spEyebrow">{t.contact.label}</span>
            <h2 className="spH2">{t.contact.title1} <em>{t.contact.title2}</em></h2>
            <p className="spLede">{t.contact.text}</p>
            <div className="spOffice">
              <div className="spOfficeCopy">
                <span className="spEyebrow">{np ? 'हामीलाई भेट्नुहोस्' : 'Come find us'}</span>
                <b>{np ? 'नयाँबजार, पोखरा–९, नेपाल' : 'Nayabazar, Pokhara–9, Nepal'}</b>
                <span>Sewa Plus Nepal Pvt. Ltd.</span>
                <a className="spTLink" href="https://maps.app.goo.gl/2naPq6cS3ycScLKx9?g_st=ac" target="_blank" rel="noopener noreferrer">{np ? 'बाटो हेर्नुहोस्' : 'Get directions'} ↗</a>
                <p className="spKtm"><strong>{np ? 'काठमाडौं' : 'Kathmandu'}</strong> — {np ? 'अनुरोधमा सेवा उपलब्ध' : 'Services available on request'}</p>
              </div>
              <iframe title="Sewa Plus Nepal office location on Google Maps" src="https://www.google.com/maps?q=28.220408%2C83.991330&z=17&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            </div>
          </div>
          <div className="spCList">
            <a href="tel:061543711"><span className="spCi"><i className="fa-solid fa-phone" /></span><span><small>{t.contact.call}</small><b>061-543711</b></span><span className="spGo">↗</span></a>
            <a href="tel:9768023202"><span className="spCi"><i className="fa-solid fa-phone" /></span><span><small>{t.contact.call}</small><b>976-8023202</b></span><span className="spGo">↗</span></a>
            <button type="button" onClick={() => open('customer')}><span className="spCi"><i className="fa-regular fa-paper-plane" /></span><span><small>{t.contact.online}</small><b>{t.contact.enquiry}</b></span><span className="spGo">→</span></button>
            <a href="https://wa.me/9779768023202" target="_blank" rel="noopener noreferrer"><span className="spCi"><i className="fa-brands fa-whatsapp" /></span><span><small>{t.contact.whatsapp}</small><b>976-8023202</b></span><span className="spGo">↗</span></a>
            <a href="mailto:info@sewaplusnepal.com.np"><span className="spCi"><i className="fa-regular fa-envelope" /></span><span><small>Email</small><b>info@sewaplusnepal.com.np</b></span><span className="spGo">↗</span></a>
          </div>
        </div>
      </section>

      <section className="spFinal">
        <div className="spWrap">
          <span className="spEyebrow">Sewa Plus Nepal</span>
          <h2>सेवामा समर्पित, <em>भरोसामा अडिग</em></h2>
          <div className="spFinalActs">
            <button type="button" className="spBtn spBtnPrimary" onClick={() => open('customer')}><span>{t.final.customer}</span>{arrow}</button>
            <button type="button" className="spBtn spBtnOutline" onClick={() => open('staff')}><span>{t.final.staff}</span>{arrow}</button>
          </div>
        </div>
        <div className="spRange spFinalRange" aria-hidden="true"><div dangerouslySetInnerHTML={{ __html: POKHARA }} /></div>
      </section>

      <footer className="spFooter">
        <div className="spWrap">
          <div className="spFGrid">
            <div className="spFCol">
              <div className="spFBrand">
                <img src="/logo.jpg" alt="Sewa Plus Nepal" width="64" height="64" loading="lazy" />
                <span><b>Sewa Plus Nepal</b><span>Pvt. Ltd.</span></span>
              </div>
              <div className="spSocials">
                <a href="https://www.facebook.com/sewaplusnepalpvtltd" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i className="fa-brands fa-facebook-f" /></a>
                <a href="https://www.facebook.com/sewaplusnepalvacancy" target="_blank" rel="noopener noreferrer" aria-label="Sewa Plus Nepal Vacancies" title="Sewa Plus Nepal Vacancies"><i className="fa-solid fa-briefcase" /></a>
                <a href="https://www.instagram.com/sewaplusnepalpvtltd/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i className="fa-brands fa-instagram" /></a>
                <a href="https://www.tiktok.com/@sewaplusnepalpvtltd" target="_blank" rel="noopener noreferrer" aria-label="TikTok"><i className="fa-brands fa-tiktok" /></a>
                <a href="https://www.linkedin.com/company/sewa-plus-nepal-pvt-ltd" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in" /></a>
              </div>
            </div>
            <div className="spFCol">
              <b>{t.footer.explore}</b>
              <a href="#services">{t.nav.services}</a>
              <a href="#concept">{t.nav.process}</a>
              <a href="#about">{t.footer.about}</a>
              <button type="button" onClick={openFaq}>{t.nav.faq}</button>
            </div>
            <div className="spFCol">
              <b>{t.footer.contact}</b>
              <a href="tel:061543711">061-543711</a>
              <a href="tel:9768023202">976-8023202</a>
              <a href="mailto:info@sewaplusnepal.com.np">info@sewaplusnepal.com.np</a>
              <a href="mailto:support@sewaplusnepal.com.np">support@sewaplusnepal.com.np</a>
              <a href="mailto:careers@sewaplusnepal.com.np">careers@sewaplusnepal.com.np</a>
            </div>
            <div className="spFCol">
              <b>{np ? 'कार्यालय' : 'Office'}</b>
              <span>{np ? 'नयाँबजार, पोखरा–९' : 'Nayabazar, Pokhara–9'}</span>
              <span>Pokhara, Nepal</span>
              <button type="button" onClick={() => open('staff')}>{t.nav.work}</button>
              <button type="button" onClick={() => setCalOpen(true)}>{t.nav.calendar}</button>
            </div>
          </div>
          <div className="spFBottom">
            <span>© 2026 Sewa Plus Nepal Pvt. Ltd.</span>
            <span>सेवामा समर्पित, भरोसामा अडिग</span>
          </div>
        </div>
      </footer>

      <a className="spCallFab" href="tel:061543711" aria-label="Call Sewa Plus Nepal at 061-543711"><i className="fa-solid fa-phone" /></a>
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

    </main>

  );

}
