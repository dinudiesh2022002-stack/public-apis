export const BIZ = {
  name: 'Family Dentistry of San Antonio',
  short: 'FDSA',
  address: '7072 Bandera Rd, San Antonio, TX 78238, USA',
  street: '7072 Bandera Rd',
  city: 'San Antonio, TX 78238',
  phone: '+1 210-684-6822',
  phoneHref: 'tel:+12106846822',
  website: 'https://www.familydentistrysa.com/',
  mapEmbed: 'https://www.google.com/maps?q=Family+Dentistry+of+San+Antonio,+7072+Bandera+Rd,+San+Antonio,+TX+78238&output=embed',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=7072+Bandera+Rd,+San+Antonio,+TX+78238',
  reviewsSearch: 'https://www.google.com/search?q=Family+Dentistry+of+San+Antonio+7072+Bandera+Rd+reviews',
}

// day index matches Date.getDay(): 0 = Sunday. Times are 24h "HH:MM", San Antonio local time.
export const HOURS = [
  { day: 'Sunday', open: null, close: null },
  { day: 'Monday', open: '10:30', close: '19:00' },
  { day: 'Tuesday', open: '08:30', close: '17:00' },
  { day: 'Wednesday', open: '07:30', close: '15:30' },
  { day: 'Thursday', open: '08:30', close: '17:00' },
  { day: 'Friday', open: '07:30', close: '14:00' },
  { day: 'Saturday', open: null, close: null },
]

export const HISTORY = [
  { year: '1981', title: 'The Bandera office opens', text: 'Dr. Jerrold Jolly opens the Bandera Road location, beginning decades of care for San Antonio families.' },
  { year: '2009', title: 'The Zebrowskis join', text: 'Dr. Stan and Dr. Yuliya Zebrowski join the practice, bringing training in orthodontics, implants and cosmetic dentistry.' },
  { year: '2014', title: 'A family-owned practice', text: 'The Zebrowski family takes ownership and carries the practice forward on Bandera Road.' },
]

export const DOCTORS = [
  {
    slug: 'stan-zebrowski',
    name: 'Dr. Stan O. Zebrowski',
    title: 'DDS',
    origin: 'Originally from Kharkov, Ukraine',
    photo: null, // PLACEHOLDER: replace with the doctor's real photograph
    summary: 'Dr. Stan graduated from UTHSC San Antonio in 2003 with High Honors and brings broad clinical training to every visit.',
    points: [
      'Graduated from UTHSC San Antonio in 2003 with High Honors',
      'Training in orthodontics, crown and bridge, root canal therapy, extractions and dental implants',
      'Invisalign certified',
      'Soft tissue laser training',
      'Member of the American Academy of Clear Aligners',
    ],
  },
  {
    slug: 'yuliya-zebrowski',
    name: 'Dr. Yuliya Zebrowski',
    title: 'DDS',
    origin: 'First dental degree from Kharkov State Medical University',
    photo: null, // PLACEHOLDER: replace with the doctor's real photograph
    summary: 'Dr. Yuliya earned her first dental degree in 1997 and her DDS from UTHSC San Antonio in 2009, with a special interest in cosmetic dentistry.',
    points: [
      'First dental degree from Kharkov State Medical University, 1997',
      'DDS from UTHSC San Antonio, 2009',
      'Special interests in cosmetic dentistry and removable prosthodontics',
      'Actively participates in continuing dental education',
    ],
  },
]

const s = (slug, name, cat, img, short, body, points) => ({ slug, name, cat, img, short, body, points })

export const SERVICES = [
  s('dental-implants', 'Dental Implants', 'general', 'tooth-model', 'A stable, natural-looking way to replace missing teeth.',
    'A dental implant replaces the root of a missing tooth and supports a crown designed to match your smile. Dr. Stan has training in dental implants and will explain whether implants are a good fit for you.',
    ['Replaces single or multiple teeth', 'Crown matched to your natural teeth', 'Evaluation and planning at a consultation']),
  s('all-on-4-implants', 'All-on-4 Dental Implants', 'general', 'xray', 'A full arch of teeth supported by four implants.',
    'All-on-4 is a treatment approach where a full arch of replacement teeth is supported by four implants. It is an option for patients missing most or all of their teeth in an arch.',
    ['Full-arch restoration', 'Fixed teeth instead of a removable denture', 'Candidacy reviewed at your consultation']),
  s('sedation-dentistry', 'Sedation Dentistry', 'general', 'consult', 'Options to help anxious patients feel relaxed.',
    'If dental visits make you nervous, sedation options can help you feel calmer during treatment. Our team will talk through what is available and what is right for you.',
    ['Helpful for dental anxiety', 'Discussed in advance with your dentist', 'Focus on comfort throughout your visit']),
  s('tooth-colored-fillings', 'Tooth-Colored Fillings', 'general', 'exam', 'Repair cavities with fillings that blend in.',
    'Tooth-colored fillings repair decay using material shaded to match your natural teeth, so the repair is hard to notice.',
    ['Natural-looking repair', 'Treats cavities and minor damage', 'Completed in a routine visit']),
  s('gum-disease-treatment', 'Gum Disease Treatment', 'general', 'dentist-office', 'Care for healthier gums and a healthier smile.',
    'Gum disease can affect your teeth and overall oral health. We check your gums at every visit and recommend treatment when it is needed.',
    ['Gum health checks', 'Deep cleaning when recommended', 'Guidance for home care']),
  s('dentures-and-partials', 'Dentures and Partials', 'general', 'clinic-equipment', 'Removable options to restore your smile.',
    'Full dentures and partials replace missing teeth with a removable appliance. Dr. Yuliya has a special interest in removable prosthodontics.',
    ['Full and partial options', 'Custom fit', 'Adjustments as you adapt']),
  s('preventive-dental-care', 'Preventive Dental Care', 'general', 'cleaning', 'Stop problems early with routine care.',
    'Preventive care is the foundation of a healthy smile. Regular visits help us spot small issues before they become bigger ones.',
    ['Routine exams and cleanings', 'Personalized home-care advice', 'Care for the whole family']),
  s('dental-checkups', 'Dental Checkups', 'general', 'checkup', 'Thorough exams for every member of the family.',
    'At a checkup we examine your teeth, gums and bite, review any concerns and recommend next steps if anything needs attention.',
    ['Full oral exam', 'Time to ask questions', 'A clear plan for next steps']),
  s('dental-cleaning', 'Dental Cleaning', 'general', 'procedure', 'Professional cleanings that leave teeth fresh.',
    'Professional cleanings remove plaque and tartar that brushing and flossing can miss, helping protect your teeth and gums.',
    ['Plaque and tartar removal', 'Polishing', 'Recommended at regular intervals']),
  s('dental-x-rays', 'Dental X-Rays', 'general', 'xray', 'See what a visual exam cannot.',
    'Dental X-rays help your dentist see between teeth, below the gumline and inside the jaw, so problems can be found early.',
    ['Helps detect hidden issues', 'Taken when clinically needed', 'Reviewed with you']),
  s('professional-teeth-whitening', 'Professional Teeth Whitening', 'cosmetic', 'smile-woman', 'Brighten your smile with professional whitening.',
    'Professional whitening lightens stains and discoloration under the guidance of your dentist, for a brighter smile.',
    ['Dentist-guided whitening', 'Options for in-office and at home', 'Advice on keeping results']),
  s('home-teeth-bleaching', 'Home Teeth Bleaching', 'cosmetic', 'smile-portrait', 'Whiten at your own pace with custom trays.',
    'Home bleaching uses custom-fitted trays and professional whitening gel so you can brighten your smile at home.',
    ['Custom-fitted trays', 'Professional-grade gel', 'Whiten on your schedule']),
  s('zoom-teeth-whitening', 'ZOOM Teeth Whitening', 'cosmetic', 'smile-hero', 'In-office ZOOM whitening in a single visit.',
    'ZOOM is an in-office whitening system that brightens teeth during one appointment.',
    ['Done in the office', 'Single-visit treatment', 'Ask us whether it suits your teeth']),
  s('invisalign', 'Invisalign', 'cosmetic', 'consult', 'Straighten teeth with clear, removable aligners.',
    'Invisalign uses a series of clear, removable aligners to gradually straighten teeth. Dr. Stan is Invisalign certified and a member of the American Academy of Clear Aligners.',
    ['Clear, removable aligners', 'Provided by an Invisalign-certified dentist', 'Treatment plan made for you']),
  s('braces', 'Braces', 'cosmetic', 'exam', 'Orthodontic treatment to align teeth and bite.',
    'Braces gradually move teeth into better alignment. Dr. Stan has training in orthodontics and can help you compare braces with clear aligners.',
    ['Orthodontic evaluation', 'Compare braces and aligners', 'Ongoing adjustment visits']),
  s('smile-makeovers', 'Smile Makeovers', 'cosmetic', 'smile-woman', 'A personalized plan for the smile you want.',
    'A smile makeover combines cosmetic treatments, such as whitening, alignment and restorations, into one plan built around your goals.',
    ['Starts with your goals', 'Combines cosmetic treatments', 'Dr. Yuliya has a special interest in cosmetic dentistry']),
]

export const PATIENT_RESOURCES = [
  { title: 'New Patient Registration', text: 'Fill out your details before your first visit to save time in the office.' },
  { title: 'Patient Forms', text: 'All the paperwork you need, ready before you arrive.' },
  { title: 'Consent for Services', text: 'Review and sign consent for the care you will receive.' },
  { title: 'HIPAA Form', text: 'How we protect and use your health information.' },
  { title: 'Missed Appointment Policy', text: 'Please let us know ahead of time if you need to reschedule.' },
  { title: 'Virtual Dental Screening', text: 'Share your concern with us remotely before you come in.' },
]
