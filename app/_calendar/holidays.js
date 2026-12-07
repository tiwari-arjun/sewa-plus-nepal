// Public holidays shown in the Nepali calendar. EDIT THIS FILE to add, change or remove holidays.
// Every Saturday is marked automatically by the calendar - do NOT list Saturdays here.
//
// Fields:
//   bs       'YYYY-MM-DD' in Bikram Sambat (month 01 = Baisakh ... 12 = Chaitra)
//   ad       'YYYY-MM-DD' Gregorian date (documentation / sanity check; tested against bs)
//   name     English name          nameNp   Nepali name
//   regions  'all'  -> holiday everywhere, or an array such as ['hill'] / ['terai']
//            (the calendar has a Hills / Terai switch; Pokhara and Kathmandu are 'hill')
//
// Source for the entries below: Ministry of Home Affairs, Government of Nepal, public holiday notice
// for 2083 BS (published 2082/11/18 = 2 March 2026), as summarised by Pradhan & Associates
// (pradhanlaw.com/publications/list-of-public-holidays-2083-202627). Holiday names are never
// rendered inside the date cells.
export const HOLIDAYS = [
  { bs: '2083-10-01', ad: '2027-01-15', name: 'Maghe Sankranti', nameNp: 'माघे सङ्क्रान्ति', regions: 'all' },
  { bs: '2083-11-22', ad: '2027-03-06', name: 'Maha Shivaratri', nameNp: 'महाशिवरात्रि', regions: 'all' },
  { bs: '2083-12-07', ad: '2027-03-21', name: 'Fagu Purnima (Holi) - Hilly region', nameNp: 'फागु पूर्णिमा (होली) - पहाडी क्षेत्र', regions: ['hill'] },
  { bs: '2083-12-08', ad: '2027-03-22', name: 'Holi - Terai region', nameNp: 'होली - तराई क्षेत्र', regions: ['terai'] },
];
