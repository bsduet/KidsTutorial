// Borsho's first words. Only the words Bisnu chose (2026-12-14).
// img = real photo in data/img (Wikimedia Commons, credits below); e = emoji picture, svg = hand-drawn picture (viewBox 0 0 100 100) where no emoji fits.
// alt = other ways speech-to-text may write the same word.
window.WORDS = [
  { w: 'আপেল', img: '00.jpg', e: '🍎', alt: ['apple', 'আপল'] },
  { w: 'আম', img: '01.jpg', e: '🥭', alt: ['mango'] },
  { w: 'আতা', img: '02.jpg', svg: '<circle cx="50" cy="56" r="34" fill="#9BC53D"/><g fill="none" stroke="#5B8C2A" stroke-width="3"><path d="M30 40q8 6 16 0q8 6 16 0q8 6 16 0"/><path d="M24 54q8 6 16 0q8 6 16 0q8 6 16 0"/><path d="M28 68q8 6 16 0q8 6 16 0q8 6 16 0"/></g><path d="M50 22v-10" stroke="#6B4F2A" stroke-width="5" stroke-linecap="round"/><path d="M52 16q14-10 22 0q-12 6-22 0z" fill="#3F8F2F"/>', alt: ['আথা', 'ata'] },
  { w: 'লাল', img: '03.jpg', svg: '<circle cx="50" cy="50" r="38" fill="#DC2626"/><circle cx="38" cy="38" r="9" fill="#F87171"/>', alt: ['red', 'লাল রং'] },
  { w: 'পেঁপে', img: '04.jpg', svg: '<ellipse cx="50" cy="52" rx="26" ry="40" fill="#7CB342"/><ellipse cx="50" cy="54" rx="20" ry="33" fill="#FB8C00"/><ellipse cx="50" cy="56" rx="9" ry="20" fill="#FFB74D"/><g fill="#212121"><circle cx="47" cy="46" r="3"/><circle cx="53" cy="50" r="3"/><circle cx="47" cy="55" r="3"/><circle cx="53" cy="60" r="3"/><circle cx="48" cy="65" r="3"/></g>', alt: ['পেপে', 'পেঁপে', 'papaya'] },
  { w: 'কলা', img: '05.jpg', e: '🍌', alt: ['banana'] },
  { w: 'আদা', img: '06.jpg', svg: '<g fill="#D9A766" stroke="#A9743A" stroke-width="3"><ellipse cx="45" cy="58" rx="28" ry="16"/><ellipse cx="68" cy="42" rx="12" ry="16" transform="rotate(30 68 42)"/><ellipse cx="28" cy="44" rx="10" ry="13" transform="rotate(-25 28 44)"/><ellipse cx="50" cy="38" rx="9" ry="12"/></g><g stroke="#A9743A" stroke-width="2"><path d="M30 60h6M50 64h8M60 54h6"/></g>', alt: ['ginger'] },
  { w: 'ডিম', img: '07.jpg', e: '🥚', alt: ['egg'] },
  { w: 'কমলা', img: '08.jpg', e: '🍊', alt: ['orange'] },
  { w: 'টাকা', img: '09.jpg', e: '💵', alt: ['taka', 'টাকা'] },
  { w: 'মোবাইল', img: '10.jpg', e: '📱', alt: ['mobile', 'ফোন', 'phone'] },
  { w: 'ভাত', img: '11.jpg', e: '🍚', alt: ['bhat', 'rice'] },
  { w: 'হাত', img: '12.jpg', e: '✋', alt: ['hand', 'হাথ'] },
  { w: 'মাথা', img: '13.jpg', e: '👦', alt: ['head', 'মাতা'] },
  { w: 'কান', img: '14.jpg', e: '👂', alt: ['ear'] },
  { w: 'চোখ', img: '15.jpg', e: '👁️', alt: ['eye', 'চখ'] },
  { w: 'মুখ', img: '16.jpg', e: '😀', alt: ['face', 'mouth', 'মুক'] },
  { w: 'দাঁত', img: '17.jpg', e: '🦷', alt: ['দাত', 'teeth', 'tooth'] },
  { w: 'পা', img: '18.jpg', e: '🦶', alt: ['leg', 'foot'] },
  { w: 'পেট', img: '19.jpg', svg: '<path d="M26 14h48l4 30q2 40-28 44q-30-4-28-44z" fill="#F2C29B" stroke="#C98B5E" stroke-width="3"/><path d="M26 14h48v14H26z" fill="#3B82F6"/><path d="M47 60q3 4 6 0" stroke="#8D5A35" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="50" cy="58" r="2.5" fill="#8D5A35"/>', alt: ['belly', 'tummy', 'পেট'] },
  { w: 'বই', img: '20.jpg', e: '📖', alt: ['book', 'বোই'] },
  { w: 'বালিশ', img: '21.jpg', svg: '<path d="M14 34q0-12 14-12h44q14 0 14 12v32q0 12-14 12H28q-14 0-14-12z" fill="#F8FAFC" stroke="#94A3B8" stroke-width="3"/><path d="M22 30q28 8 56 0M22 70q28-8 56 0" stroke="#CBD5E1" stroke-width="2" fill="none"/>', alt: ['pillow', 'বালিস'] },
  { w: 'বিছানা', img: '22.jpg', e: '🛏️', alt: ['bed', 'বিসানা'] },
  { w: 'বল', img: '23.jpg', e: '⚽', alt: ['ball'] },
  { w: 'জল', img: '24.jpg', e: '💧', alt: ['পানি', 'water'] },
  { w: 'কলম', img: '25.jpg', e: '🖊️', alt: ['pen'] },
  { w: 'টেবিল', img: '26.jpg', svg: '<rect x="10" y="34" width="80" height="12" rx="3" fill="#A0522D"/><g fill="#8B4513"><rect x="16" y="46" width="8" height="40" rx="2"/><rect x="76" y="46" width="8" height="40" rx="2"/><rect x="30" y="46" width="6" height="30" rx="2"/><rect x="64" y="46" width="6" height="30" rx="2"/></g>', alt: ['table', 'টেবল'] },
  { w: 'ছাতা', img: '27.jpg', e: '☂️', alt: ['umbrella', 'ছাতা'] },
  { w: 'জামা', img: '28.jpg', e: '👕', alt: ['shirt', 'জামা'] },
  { w: 'ফ্যান', img: '29.jpg', svg: '<rect x="47" y="4" width="6" height="22" fill="#64748B"/><g fill="#94A3B8" stroke="#475569" stroke-width="2"><path d="M50 40L14 30q-6 6 0 12z"/><path d="M50 40L86 30q6 6 0 12z"/><path d="M50 40L46 80q8 4 10-2z"/></g><circle cx="50" cy="38" r="10" fill="#475569"/>', alt: ['fan', 'ফেন', 'পাখা'] },
  { w: 'লাইট', img: '30.jpg', e: '💡', alt: ['light', 'বাতি', 'লাইটে'] },
  { w: 'ঘড়ি', img: '31.jpg', e: '⏰', alt: ['ঘরি', 'clock', 'watch'] },
  { w: 'ঘর', img: '32.jpg', e: '🏠', alt: ['house', 'home', 'বাড়ি'] },
  { w: 'গরু', img: '33.jpg', e: '🐄', alt: ['cow', 'গোরু'] },
  { w: 'ছাগল', img: '34.jpg', e: '🐐', alt: ['goat'] },
  { w: 'মুরগি', img: '35.jpg', e: '🐔', alt: ['মুরগী', 'hen', 'chicken'] },
  { w: 'হাঁস', img: '36.jpg', e: '🦆', alt: ['হাস', 'duck'] }
];

window.PHOTO_CREDITS = [
{
"w": "আপেল",
"title": "Red Apple.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Red_Apple.jpg",
"artist": "Abhijit Tembhekar from Mumbai, India",
"license": "CC BY 2.0"
},
{
"w": "আম",
"title": "Mango and cross section edit.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Mango_and_cross_section_edit.jpg",
"artist": "Fir0002",
"license": "GFDL 1.2"
},
{
"w": "আতা",
"title": "Annona squamosa fruit.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Annona_squamosa_fruit.jpg",
"artist": "Ruy Carvalho",
"license": "CC BY-SA 4.0"
},
{
"w": "লাল",
"title": "Red rose.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Red_rose.jpg",
"artist": "Peggy Greb (USDA-ARS)",
"license": "Public domain"
},
{
"w": "পেঁপে",
"title": "Papaya cross section BNC.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Papaya_cross_section_BNC.jpg",
"artist": "Prathyush Thomas",
"license": "GFDL 1.2"
},
{
"w": "কলা",
"title": "Bananas white background DS.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Bananas_white_background_DS.jpg",
"artist": "Augustus Binu : flickr",
"license": "CC BY-SA 3.0"
},
{
"w": "আদা",
"title": "Ingwer 2 (fcm).jpg",
"page": "https://commons.wikimedia.org/wiki/File:Ingwer_2_(fcm).jpg",
"artist": "Frank C. Müller, Baden-Baden",
"license": "CC BY-SA 3.0"
},
{
"w": "ডিম",
"title": "Chicken egg 2009-06-04.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Chicken_egg_2009-06-04.jpg",
"artist": "Sun Ladder",
"license": "CC BY-SA 3.0"
},
{
"w": "কমলা",
"title": "Orange-Fruit-Pieces.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Orange-Fruit-Pieces.jpg",
"artist": "Evan-Amos",
"license": "CC BY-SA 3.0"
},
{
"w": "টাকা",
"title": "Taka Banknotes specimen.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Taka_Banknotes_specimen.jpg",
"artist": "Mhk777",
"license": "CC BY-SA 4.0"
},
{
"w": "মোবাইল",
"title": "Galaxy note.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Galaxy_note.jpg",
"artist": "彭家杰",
"license": "CC BY 2.5"
},
{
"w": "ভাত",
"title": "Plain rice.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Plain_rice.jpg",
"artist": "Dr. Asif Md. Rezaur Rahman",
"license": "CC BY-SA 4.0"
},
{
"w": "হাত",
"title": "Human-Hands-Front-Back.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Human-Hands-Front-Back.jpg",
"artist": "Evan-Amos",
"license": "CC BY-SA 3.0"
},
{
"w": "মাথা",
"title": "-Profile of the Prince Imperial- MET DP212731.jpg",
"page": "https://commons.wikimedia.org/wiki/File:-Profile_of_the_Prince_Imperial-_MET_DP212731.jpg",
"artist": "Eugène Disdéri",
"license": "CC0"
},
{
"w": "কান",
"title": "Ear.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Ear.jpg",
"artist": "David Benbennick",
"license": "CC BY-SA 3.0"
},
{
"w": "চোখ",
"title": "Human eye with blood vessels.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Human_eye_with_blood_vessels.jpg",
"artist": "ROTFLOLEB",
"license": "CC BY-SA 3.0"
},
{
"w": "মুখ",
"title": "Happy child.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Happy_child.jpg",
"artist": "امید رستمی نیا",
"license": "CC BY-SA 4.0"
},
{
"w": "দাঁত",
"title": "Teeth by David Shankbone.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Teeth_by_David_Shankbone.jpg",
"artist": "David Shankbone",
"license": "CC BY-SA 3.0"
},
{
"w": "পা",
"title": "Human male foot.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Human_male_foot.jpg",
"artist": "Shinjo2001",
"license": "CC BY-SA 4.0"
},
{
"w": "পেট",
"title": "Belly button.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Belly_button.jpg",
"artist": "Kayau",
"license": "CC BY 3.0"
},
{
"w": "বই",
"title": "Stack of multicolored books on a table.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Stack_of_multicolored_books_on_a_table.jpg",
"artist": "Alexander Grey",
"license": "CC0"
},
{
"w": "বালিশ",
"title": "Pillows.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Pillows.jpg",
"artist": "Light859",
"license": "CC BY-SA 4.0"
},
{
"w": "বিছানা",
"title": "Bedroom.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Bedroom.jpg",
"artist": "Zolinpiero",
"license": "CC BY-SA 3.0"
},
{
"w": "বল",
"title": "Soccerball.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Soccerball.jpg",
"artist": "Taken by User:CAPS LOCK on July 7, 2005",
"license": "CC BY-SA 3.0"
},
{
"w": "জল",
"title": "Glass-of-water.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Glass-of-water.jpg",
"artist": "Derek Jensen (Tysto)",
"license": "Public domain"
},
{
"w": "কলম",
"title": "Pen.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Pen.jpg",
"artist": "Unknown",
"license": "Public domain"
},
{
"w": "টেবিল",
"title": "Kitchen table.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Kitchen_table.jpg",
"artist": "Sundae2Sundae at English Wikipedia",
"license": "Public domain"
},
{
"w": "ছাতা",
"title": "Umbrella.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Umbrella.jpg",
"artist": "Unknown",
"license": "Public domain"
},
{
"w": "জামা",
"title": "Blue Business Shirt.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Blue_Business_Shirt.jpg",
"artist": "Unknown",
"license": "CC BY-SA 3.0"
},
{
"w": "ফ্যান",
"title": "Ceiling Fan Mid-Spin.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Ceiling_Fan_Mid-Spin.jpg",
"artist": "Noah Wulf",
"license": "CC BY-SA 4.0"
},
{
"w": "লাইট",
"title": "Gluehlampe 01 KMJ.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Gluehlampe_01_KMJ.jpg",
"artist": "KMJ",
"license": "CC BY-SA 3.0"
},
{
"w": "ঘড়ি",
"title": "Wall clock.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Wall_clock.jpg",
"artist": "Unknown",
"license": "CC BY-SA 3.0"
},
{
"w": "ঘর",
"title": "Village House.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Village_House.jpg",
"artist": "পাপৰি বৰা",
"license": "CC BY-SA 4.0"
},
{
"w": "গরু",
"title": "Cow female black white.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Cow_female_black_white.jpg",
"artist": "Keith Weller/USDA",
"license": "Public domain"
},
{
"w": "ছাগল",
"title": "Hausziege 04.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Hausziege_04.jpg",
"artist": "Kuebi = Armin Kübelbeck",
"license": "CC BY-SA 3.0"
},
{
"w": "মুরগি",
"title": "Male and female chicken sitting together.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Male_and_female_chicken_sitting_together.jpg",
"artist": "Andrei Niemimäki from Turku, Finland",
"license": "CC BY-SA 2.0"
},
{
"w": "হাঁস",
"title": "Anas platyrhynchos male female quadrat.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Anas_platyrhynchos_male_female_quadrat.jpg",
"artist": "This picture was realized by Richard Bartz by using a Canon EF 70-300mm f/4-5.6 ",
"license": "CC BY-SA 2.5"
}
];
