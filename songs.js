/* Toy Piano songs
   ----------------
   Add a song by copying one of the blocks below and changing it. Each song needs:
     id      a short unique name with no spaces, e.g. 'baa-baa'
     title   the name shown in the song list
     bpm     speed in beats per minute (80 = slow, 100 = medium, 120 = quick)
     meter   beats in a bar (4 for most songs, 3 for waltzes like Happy Birthday)
     pickup  beats before the first full bar (usually 0)
     level   1 = Easy, 2 = Medium, 3 = Harder
     color   the colour of the song's card
     lines   one entry per line of the Numbers view: ['numbers', 'words']
     chords  the backing chords (optional)
     style   optional: 'arp' gives a gentle rolling left hand instead of the drum-and-bass band

   How to write the numbers (they match the numbers on the toy):
     1 2 3 4 5 6 7   the notes (do re mi fa so la ti)
     5,              a low note (dot below on the toy)
     1'              a high note (dot above on the toy)
     4#              the black key just above a note
     0               a rest (silence)
   How long each note lasts:
     3      1 beat
     3-     2 beats (each - adds a beat), 3--- is 4 beats
     3/     half a beat
     3.     one and a half beats
   Chords use the same lengths, for example 'C--- | F- C- | G7- C-'. The | marks are only there to make bars easy to read.
*/
window.TOY_PIANO_SONGS = [
  {id:'hot-cross-buns', title:'Hot Cross Buns', bpm:84, meter:4, pickup:0, level:1, color:'#ff4b4b',
   lines:[['3 2 1-','Hot cross buns'],['3 2 1-','hot cross buns'],['1/ 1/ 1/ 1/','one a pen-ny'],['2/ 2/ 2/ 2/','two a pen-ny'],['3 2 1-','hot cross buns']],
   chords:'C G C- | C G C- | C- G- | C G C-'},
  {id:'mary', title:'Mary Had a Little Lamb', bpm:100, meter:4, pickup:0, level:1, color:'#ff8f1f',
   lines:[['3 2 1 2','Ma-ry had a'],['3 3 3-','lit-tle lamb'],['2 2 2-','lit-tle lamb'],['3 5 5-','lit-tle lamb'],
          ['3 2 1 2','Ma-ry had a'],['3 3 3 3','lit-tle lamb, its'],['2 2 3 2','fleece was white as'],['1---','snow!']],
   chords:'C--- | C--- | G--- | C--- | C--- | C--- | G--- | C---'},
  {id:'ode-to-joy', title:'Ode to Joy', bpm:96, meter:4, pickup:0, level:2, color:'#35c759',
   // the whole tune: opening, opening again, middle, ending, then the middle and ending once more (as Beethoven wrote it)
   lines:[['3 3 4 5 5 4 3 2',''],['1 1 2 3 3. 2/ 2-',''],
          ['3 3 4 5 5 4 3 2',''],['1 1 2 3 2. 1/ 1-',''],
          ['2 2 3 1 2 3/ 4/ 3 1',''],['2 3/ 4/ 3 2 1 2 5,-',''],
          ['3 3 4 5 5 4 3 2',''],['1 1 2 3 2. 1/ 1-',''],
          ['2 2 3 1 2 3/ 4/ 3 1',''],['2 3/ 4/ 3 2 1 2 5,-',''],
          ['3 3 4 5 5 4 3 2',''],['1 1 2 3 2. 1/ 1-','']],
   chords:'C--- | G--- | C--- | C- G- | C--- | G--- | C--- | G- C- | G- C- | G- C- | G7--- | C D7 G- | C--- | G--- | C--- | G- C- | ' +
          'G- C- | G- C- | G7--- | C D7 G- | C--- | G--- | C--- | G- C-'},
  {id:'twinkle', title:'Twinkle Twinkle Little Star', bpm:96, meter:4, pickup:0, level:2, color:'#2f9bff',
   lines:[['1 1 5 5','Twin-kle, twin-kle'],['6 6 5-','lit-tle star'],['4 4 3 3','how I won-der'],['2 2 1-','what you are'],
          ['5 5 4 4','Up a-bove the'],['3 3 2-','world so high'],['5 5 4 4','like a dia-mond'],['3 3 2-','in the sky'],
          ['1 1 5 5','Twin-kle, twin-kle'],['6 6 5-','lit-tle star'],['4 4 3 3','how I won-der'],['2 2 1-','what you are']],
   chords:'C--- | F- C- | F- C- | G- C- | C- F- | C- G- | C- F- | C- G- | C--- | F- C- | F- C- | G- C-'},
  {id:'jingle-bells', title:'Jingle Bells', bpm:108, meter:4, pickup:0, level:2, color:'#c14dff',
   lines:[['3 3 3-','Jin-gle bells'],['3 3 3-','Jin-gle bells'],['3 5 1. 2/','Jin-gle all the'],['3---','way!'],
          ['4 4 4.','Oh what fun'],['4/ 4','it is'],['3 3','to ride'],['3/ 3/','in a'],['5 5 4 2','one-horse o-pen'],['1---','sleigh!']],
   chords:'C--- | C--- | C--- | C--- | F--- | C--- | G--- | C---'},
  {id:'old-macdonald', title:'Old MacDonald', bpm:108, meter:4, pickup:0, level:3, color:'#ff6fb5',
   lines:[['1 1 1 5,','Old Mac-Don-ald'],['6, 6, 5,-','had a farm'],['3 3 2 2','E-I-E-I'],['1--','O!'],
          ['5, 1 1 1','And on that farm'],['5, 6, 6, 5,-','he had a cow'],['3 3 2 2','E-I-E-I'],['1---','O!']],
   chords:'C--- | F- C- | C- G- | C--- | C--- | F- C- | C- G- | C---'},
  {id:'happy-birthday', title:'Happy Birthday', bpm:96, meter:3, pickup:1, level:3, color:'#ffb020',
   lines:[['5,/ 5,/ 6, 5, 1 7,-','Hap-py birth-day to you'],['5,/ 5,/ 6, 5, 2 1-','Hap-py birth-day to you'],
          ['5,/ 5,/ 5 3 1 7, 6,','Hap-py birth-day dear friend'],['4/ 4/ 3 1 2 1--','Hap-py birth-day to you']],
   chords:'x | C-- | G-- | G-- | C-- | C-- | F-- | C- G | C--'},
  {id:'fur-elise', title:'Für Elise', bpm:108, meter:3, pickup:1, level:3, color:'#14b8a6', style:'arp',
   // the famous main part with Beethoven's repeats: tune, tune again, middle part, tune, middle part, tune
   lines:[["3'/ 2#'/ 3'/ 2#'/ 3'/ 7/ 2'/ 1'/",""],["6 0/ 1/ 3/ 6/ 7 0/ 3/ 5#/ 7/",""],["1' 0/ 3/ 3'/ 2#'/ 3'/ 2#'/ 3'/ 7/ 2'/ 1'/",""],["6 0/ 1/ 3/ 6/ 7 0/ 3/ 1'/ 7/",""],["6 0 3'/ 2#'/",""],
          ["3'/ 2#'/ 3'/ 7/ 2'/ 1'/",""],["6 0/ 1/ 3/ 6/ 7 0/ 3/ 5#/ 7/",""],["1' 0/ 3/ 3'/ 2#'/ 3'/ 2#'/ 3'/ 7/ 2'/ 1'/",""],["6 0/ 1/ 3/ 6/ 7 0/ 3/ 1'/ 7/",""],["6 0/ 7/ 1'/ 2'/",""],
          ["3'. 5/ 4'/ 3'/ 2'. 4/ 3'/ 2'/",""],["1'. 3/ 2'/ 1'/ 7 0/ 3/ 3'/ 0/",""],["3'/ 2#'/ 3'/ 2#'/ 3'/ 2#'/",""],
          ["3'/ 2#'/ 3'/ 7/ 2'/ 1'/",""],["6 0/ 1/ 3/ 6/ 7 0/ 3/ 5#/ 7/",""],["1' 0/ 3/ 3'/ 2#'/ 3'/ 2#'/ 3'/ 7/ 2'/ 1'/",""],["6 0/ 1/ 3/ 6/ 7 0/ 3/ 1'/ 7/",""],["6 0/ 7/ 1'/ 2'/",""],
          ["3'. 5/ 4'/ 3'/ 2'. 4/ 3'/ 2'/",""],["1'. 3/ 2'/ 1'/ 7 0/ 3/ 3'/ 0/",""],["3'/ 2#'/ 3'/ 2#'/ 3'/ 2#'/",""],
          ["3'/ 2#'/ 3'/ 7/ 2'/ 1'/",""],["6 0/ 1/ 3/ 6/ 7 0/ 3/ 5#/ 7/",""],["1' 0/ 3/ 3'/ 2#'/ 3'/ 2#'/ 3'/ 7/ 2'/ 1'/",""],["6 0/ 1/ 3/ 6/ 7 0/ 3/ 1'/ 7/",""],["6--",""]],
   chords:'x | x-- | Am-- | E-- | Am-- | x-- | Am-- | E-- | Am-- | ' +
          'x-- | Am-- | E-- | Am-- | x-- | Am-- | E-- | Am-- | ' +
          'C-- | G-- | Am-- | E-- | x-- | x-- | Am-- | E-- | Am-- | x-- | Am-- | E-- | Am-- | ' +
          'C-- | G-- | Am-- | E-- | x-- | x-- | Am-- | E-- | Am-- | x-- | Am-- | E-- | Am--'}
];
