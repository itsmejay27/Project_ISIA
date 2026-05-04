// Sign dictionary: word → sign descriptor
// Each entry: { handshape, movement, expression, posture, fingerspell? }
const SIGN_DICT = {
  hello:    { handshape:'Open B hand (flat hand, fingers together)', movement:'Bring fingertips to forehead, then sweep hand outward', expression:'Smile', posture:'Upright' },
  goodbye:  { handshape:'Open hand, fingers spread', movement:'Wave hand side to side', expression:'Friendly smile', posture:'Relaxed' },
  please:   { handshape:'Flat hand, palm on chest', movement:'Rub hand in circular motion on chest', expression:'Polite expression', posture:'Upright' },
  'thank you': { handshape:'Flat B hand', movement:'Touch fingertips to chin, move hand forward toward person', expression:'Warm smile', posture:'Upright' },
  sorry:    { handshape:'A handshape (closed fist, thumb up)', movement:'Rub fist in circular motion on chest', expression:'Apologetic face', posture:'Slightly forward' },
  yes:      { handshape:'S handshape (closed fist)', movement:'Nod fist up and down like a head nodding', expression:'Affirmative nod', posture:'Upright' },
  no:       { handshape:'Open hand, index + middle fingers together', movement:'Snap fingers down to thumb twice', expression:'Head shake', posture:'Upright' },
  help:     { handshape:'A hand (thumb up) resting on flat B palm', movement:'Lift both hands upward together', expression:'Neutral or concerned', posture:'Upright' },
  love:     { handshape:'Both hands crossed at wrists', movement:'Cross arms over chest and hold', expression:'Warm smile, eyebrows raised', posture:'Upright' },
  name:     { handshape:'H handshape (index + middle extended, together)', movement:'Tap right H hand on left H hand twice', expression:'Curious or neutral', posture:'Upright' },
  my:       { handshape:'Flat B hand', movement:'Place palm flat on chest', expression:'Neutral', posture:'Upright' },
  your:     { handshape:'Flat B hand', movement:'Push hand forward toward the person you mean', expression:'Neutral', posture:'Upright' },
  'i am':   { handshape:'Index finger pointing', movement:'Point to self (chest)', expression:'Neutral', posture:'Upright' },
  what:     { handshape:'Open 5 hand', movement:'Shake hand side to side with index finger extended', expression:'Furrowed brows (question)', posture:'Slight lean forward' },
  where:    { handshape:'Index finger pointing up', movement:'Wag finger side to side', expression:'Furrowed brows', posture:'Upright' },
  when:     { handshape:'Index fingers, one pointing up one circling it', movement:'Circle around then touch tips', expression:'Questioning look', posture:'Upright' },
  who:      { handshape:'L handshape near mouth', movement:'Wiggle or circle index finger near mouth', expression:'Questioning', posture:'Upright' },
  how:      { handshape:'Both curved open hands knuckles together', movement:'Rotate both hands forward until palms face up', expression:'Inquisitive', posture:'Upright' },
  want:     { handshape:'Open 5 hands, palms up, fingers bent like claws', movement:'Pull hands toward body', expression:'Eager or neutral', posture:'Upright' },
  need:     { handshape:'X handshape (index finger hooked)', movement:'Bend and straighten X finger downward twice', expression:'Serious', posture:'Upright' },
  eat:      { handshape:'Flat O hand (fingertips and thumb together)', movement:'Bring hand to mouth repeatedly', expression:'Neutral', posture:'Upright' },
  drink:    { handshape:'C handshape (curved like holding a cup)', movement:'Tilt hand toward mouth like drinking', expression:'Neutral', posture:'Upright' },
  water:    { handshape:'W handshape (3 fingers up)', movement:'Tap index finger on chin twice', expression:'Neutral', posture:'Upright' },
  food:     { handshape:'Flat O hand', movement:'Bring fingertips to mouth twice', expression:'Neutral', posture:'Upright' },
  home:     { handshape:'Flat O hand', movement:'Touch cheek then jaw in two positions', expression:'Comfortable', posture:'Upright' },
  school:   { handshape:'Flat B hands', movement:'Clap dominant hand on base hand twice', expression:'Attentive', posture:'Upright' },
  work:     { handshape:'S handshapes (both fists)', movement:'Tap dominant fist on back of base fist twice', expression:'Neutral', posture:'Upright' },
  family:   { handshape:'F handshapes both hands', movement:'Start with tips together, spread outward in circle until pinkies meet', expression:'Warm smile', posture:'Upright' },
  mother:   { handshape:'5 hand, thumb extended', movement:'Tap thumb on chin twice', expression:'Warm', posture:'Upright' },
  father:   { handshape:'5 hand, thumb extended', movement:'Tap thumb on forehead twice', expression:'Warm', posture:'Upright' },
  brother:  { handshape:'L handshape', movement:'Sign BOY at forehead then bring hands together', expression:'Neutral', posture:'Upright' },
  sister:   { handshape:'L handshape', movement:'Sign GIRL at cheek then bring hands together', expression:'Neutral', posture:'Upright' },
  friend:   { handshape:'X handshapes (both hooked index fingers)', movement:'Link index fingers then reverse', expression:'Friendly smile', posture:'Upright' },
  good:     { handshape:'Flat B hand', movement:'Touch fingers to chin, move hand forward/down to other palm', expression:'Positive nod', posture:'Upright' },
  bad:      { handshape:'Flat B hand', movement:'Touch fingers to chin, flip hand down sharply', expression:'Disapproving', posture:'Upright' },
  happy:    { handshape:'Open flat hand', movement:'Brush upward on chest twice', expression:'Big smile', posture:'Upright' },
  sad:      { handshape:'Open 5 hands', movement:'Draw both hands down face slowly', expression:'Downturned mouth, droopy eyes', posture:'Slumped slightly' },
  angry:    { handshape:'Curved 5 hands on chest', movement:'Draw hands upward with tension', expression:'Furrowed brows, frown', posture:'Tense' },
  tired:    { handshape:'Bent B hands on chest', movement:'Rotate forward so backs of hands rest on chest', expression:'Droopy eyes, slight frown', posture:'Slumped' },
  sick:     { handshape:'Middle finger touches forehead, other touches stomach', movement:'Bend both middle fingers toward body', expression:'Pained or queasy', posture:'Slightly forward' },
  stop:     { handshape:'Flat B hands', movement:'Bring dominant hand edge-down onto base palm sharply', expression:'Firm expression', posture:'Upright' },
  go:       { handshape:'Both index fingers pointing', movement:'Pivot both hands from pointing up to pointing forward', expression:'Neutral or eager', posture:'Leaning slightly forward' },
  come:     { handshape:'Index fingers pointing up', movement:'Bend fingers toward body, beckoning', expression:'Welcoming', posture:'Open posture' },
  know:     { handshape:'Flat B hand', movement:'Touch fingertips to temple', expression:'Knowing nod', posture:'Upright' },
  understand:{ handshape:'S hand at temple', movement:'Flick index finger up (like a lightbulb)', expression:'Aha! expression', posture:'Upright' },
  more:     { handshape:'Flat O hands (both)', movement:'Tap fingertips of both hands together twice', expression:'Inquiring or eager', posture:'Upright' },
  finish:   { handshape:'Open 5 hands, palms facing in', movement:'Flip hands outward quickly', expression:'Finalizing nod', posture:'Upright' },
  today:    { handshake:'Y handshapes or flat index hands', movement:'Sign NOW then DAY', expression:'Neutral', posture:'Upright' },
  now:      { handshape:'Y handshapes or bent hands', movement:'Drop both hands down to waist level', expression:'Neutral', posture:'Upright' },
  later:    { handshape:'L handshape', movement:'Pivot hand forward from upright wrist position', expression:'Neutral', posture:'Upright' },
  morning:  { handshape:'Arm as horizon, other hand rising beneath it', movement:'Raise forearm from horizontal to angled up', expression:'Awake, bright', posture:'Upright' },
  night:    { handshape:'Bent B hand over arm', movement:'Arc dominant bent hand over the base arm', expression:'Calm, sleepy', posture:'Relaxed' },
  again:    { handshape:'Bent B hand', movement:'Arc hand down to land on other open palm', expression:'Neutral', posture:'Upright' },
  beautiful:{ handshape:'Open 5 hand at face', movement:'Circle hand around face then close into flat O', expression:'Admiring smile', posture:'Upright' },
  big:      { handshape:'L handshapes (both)', movement:'Move hands apart to show size', expression:'Eyebrows raised', posture:'Wide stance' },
  small:    { handshape:'Flat open hands', movement:'Bring hands close together', expression:'Eyes slightly squinted', posture:'Compact' },
};

const FINGERSPELL = {
  a:'A-hand: closed fist, thumb on side',b:'B-hand: flat, fingers up, thumb folded',c:'C-hand: curved like letter C',
  d:'D-hand: index up, others curved to thumb',e:'E-hand: fingers bent, thumb tucked',f:'F-hand: index+thumb circle, others up',
  g:'G-hand: index+thumb pointing sideways',h:'H-hand: index+middle together pointing sideways',i:'I-hand: pinky up, fist',
  j:'J-hand: pinky up, trace J in air',k:'K-hand: index+middle up, thumb between them',l:'L-hand: index+thumb L-shape',
  m:'M-hand: three fingers folded over thumb',n:'N-hand: two fingers over thumb',o:'O-hand: all fingers curved to thumb',
  p:'P-hand: like K but pointed down',q:'Q-hand: like G but pointed down',r:'R-hand: index+middle crossed',
  s:'S-hand: closed fist, thumb over fingers',t:'T-hand: thumb between index+middle',u:'U-hand: index+middle up and together',
  v:'V-hand: index+middle spread in V',w:'W-hand: index+middle+ring spread',x:'X-hand: index finger hooked',
  y:'Y-hand: thumb+pinky out',z:'Z-hand: index traces Z in air',
};

const TAGALOG_MAP = {
  // Greetings / Etiquette
  kamusta: 'hello', kumusta: 'hello', mabuhay: 'hello',
  paalam: 'goodbye', babay: 'goodbye', sige: 'goodbye',
  pakiusap: 'please', paki: 'please',
  salamat: 'thank you',
  pasensya: 'sorry', patawad: 'sorry', sori: 'sorry',
  oo: 'yes', opo: 'yes', oho: 'yes',
  hindi: 'no', hinde: 'no', wala: 'no',
  tulong: 'help', saklolo: 'help',

  // People / Pronouns
  ako: 'i am',
  aking: 'my', ko: 'my', akin: 'my',
  iyong: 'your', mo: 'your', iyo: 'your',
  pangalan: 'name', ngalan: 'name',
  pamilya: 'family', 'mag-anak': 'family',
  nanay: 'mother', ina: 'mother', mama: 'mother', mommy: 'mother',
  tatay: 'father', ama: 'father', papa: 'father', daddy: 'father',
  kuya: 'brother',
  ate: 'sister',
  kaibigan: 'friend', barkada: 'friend', tropa: 'friend',
  sino: 'who', sinong: 'who',

  // Questions
  ano: 'what', anong: 'what',
  saan: 'where', nasaan: 'where',
  kailan: 'when', kelan: 'when',
  paano: 'how', pano: 'how',
  bakit: 'why',

  // Actions / Verbs
  kain: 'eat', kumain: 'eat', kakain: 'eat',
  inom: 'drink', uminom: 'drink',
  hinto: 'stop', tigil: 'stop', 'tama na': 'stop',
  punta: 'go', alis: 'go', lakad: 'go',
  halika: 'come', tara: 'come',
  alam: 'know', kilala: 'know', batid: 'know',
  intindi: 'understand', unawa: 'understand', naiintindihan: 'understand', gets: 'understand',
  tapos: 'finish', yari: 'finish', natapos: 'finish',
  gusto: 'want', ibig: 'want', nais: 'want',
  kailangan: 'need', kelangan: 'need',
  trabaho: 'work', hanapbuhay: 'work',
  
  // Nouns
  tubig: 'water',
  pagkain: 'food', ulam: 'food',
  bahay: 'home', tahanan: 'home',
  eskwelahan: 'school', paaralan: 'school', eskwela: 'school',
  
  // Adjectives / Feelings
  mahal: 'love', inibig: 'love', sinta: 'love',
  mabuti: 'good', ayos: 'good',
  maganda: 'beautiful', marikit: 'beautiful', // Maps to beautiful, but can also mean good
  masama: 'bad', pangit: 'bad',
  masaya: 'happy', maligaya: 'happy', natutuwa: 'happy',
  malungkot: 'sad', nalulungkot: 'sad',
  galit: 'angry', inis: 'angry', yamot: 'angry',
  pagod: 'tired', napagod: 'tired',
  sakit: 'sick', maysakit: 'sick', inuubo: 'sick', nilalagnat: 'sick',
  malaki: 'big', higante: 'big',
  maliit: 'small', bansot: 'small', pandak: 'small',
  
  // Time / Other
  pa: 'more', higit: 'more', dagdag: 'more',
  ngayon: 'now', // can mean today or now
  'ngayong araw': 'today',
  mamaya: 'later', maya: 'later',
  umaga: 'morning',
  gabi: 'night', 'madaling araw': 'night',
  ulit: 'again', muli: 'again', 'isa pa': 'again'
};

export function translateText(text) {
  const words = text.toLowerCase().replace(/[^a-z\s]/g,'').trim().split(/\s+/).filter(Boolean);
  const results = [];
  let i = 0;
  while (i < words.length) {
    // Check for 2-word phrase first
    const twoWord = words[i] + ' ' + (words[i+1] || '');
    
    // Check if the current word(s) map to an English concept via Tagalog map
    const mapWord1 = TAGALOG_MAP[words[i]] || words[i];
    const mapWord2 = TAGALOG_MAP[words[i+1]] || words[i+1];
    const mapTwoWord = TAGALOG_MAP[twoWord] || (mapWord1 + ' ' + mapWord2);

    if (SIGN_DICT[twoWord]) {
      results.push({ word: twoWord, ...SIGN_DICT[twoWord], fingerspell: false });
      i += 2;
    } else if (SIGN_DICT[mapTwoWord]) {
      results.push({ word: twoWord, ...SIGN_DICT[mapTwoWord], fingerspell: false });
      i += 2;
    } else if (SIGN_DICT[words[i]]) {
      results.push({ word: words[i], ...SIGN_DICT[words[i]], fingerspell: false });
      i++;
    } else if (SIGN_DICT[mapWord1]) {
      results.push({ word: words[i], ...SIGN_DICT[mapWord1], fingerspell: false });
      i++;
    } else {
      // Fingerspell unknown word
      results.push({
        word: words[i], fingerspell: true,
        handshape: words[i].split('').map(c => FINGERSPELL[c] || `${c.toUpperCase()}-hand`).join(' → '),
        movement: 'Spell each letter clearly with a small pause between letters',
        expression: 'Neutral', posture: 'Upright',
      });
      i++;
    }
  }
  return results;
}

export { SIGN_DICT, FINGERSPELL, TAGALOG_MAP };
