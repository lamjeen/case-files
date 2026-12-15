/* Case A: The Charming Stranger (1975). Inspired by the Ted Bundy investigation.
   All names, places and characters are fictional. No violence is shown. */
window.CASES = window.CASES || {};
window.CASES.a = {
  id: 'a',
  title: 'The Charming Stranger',
  year: '1975',
  number: '75-031',
  minutes: 25,
  recommended: true,
  days: 6,
  ap: 4,
  courtFrom: 4,
  courtType: 'trial',
  courtForcedText: 'The DA says it is today. Court at 2 p.m.',
  player: { name: 'Rosa Lin', role: "Detective, Maple Ridge Sheriff's Office, 31" },
  boss: 'Sheriff Merrick',
  mapTitle: 'Halden Valley, 1975',
  mapStyle: 'map-1975',
  mapPins: [
    { n: 'Maple Ridge', x: 22, y: 30, needs: [], kind: 'victim' },
    { n: 'Carrow', x: 70, y: 22, needs: ['A06'], kind: 'victim' },
    { n: 'Westbrook', x: 58, y: 70, needs: ['A07'], kind: 'victim' },
    { n: 'Halden Mall', x: 40, y: 52, needs: ['A11'], kind: 'sighting' },
    { n: 'Granger Heights', x: 82, y: 58, needs: ['A23'], kind: 'sighting' }
  ],

  coldOpen: [
    { art: 'libraryNight', icon: '🏛️', cap: 'A college library at night, the lights going off one by one. Maple Ridge, March 1975.' },
    { art: 'clippings', icon: '📰', cap: 'Three newspaper clippings from three towns. Each one a small story on a back page.' },
    { art: 'carLight', icon: '🚗', cap: 'A tan two-door car passes under a streetlight. No face visible.' },
    { art: 'desk', icon: '🗂️', cap: 'Rosa at her desk with a single file. Sheriff Merrick: "Six days, Lin. Then it goes back in the drawer."' }
  ],
  file: {
    summary: 'Three students are missing from three college towns. Each town thinks it is a local case. You have six days to prove they were taken by the same man, then convince a jury.',
    facts: [
      'Ellen Price, 19, Maple Ridge College. Last seen leaving the library on March 12.',
      'Nora Banks, 21, Carrow State nursing student. Last seen in the campus parking lot on May 3.',
      'June Alvarez, 20, Westbrook Teachers College. Last seen after evening class on July 2.',
      'Sheriff Merrick suspects the campus groundskeeper, who has a theft record.'
    ]
  },
  guide: [
    'Each day starts with a briefing from Sheriff Merrick. It tells you what is new today.',
    'You get 4 action points (AP) a day. Visiting a place, interviewing someone or opening a record costs 1 AP; most lab tests cost 2. You can never do everything, so choose.',
    'Places: tap the glowing spots in the scene to inspect them. Inspecting is free once you are there, and you can revisit a place for free later.',
    'Interviews: ask questions one by one. Some questions stay locked until you find a related clue. You can also present a card; the right card gets a new reaction.',
    'Every clue you find becomes a card on the Evidence Board. Tap a card to read it.',
    'Deductions: tap one card, then the card it fits with. If they belong together, both get the same coloured pin. There are 7 to find. Open "Your goal" on the Board for hints.',
    'Clearing suspects: some cards make an innocent man look guilty. Find his alibi card and connect the two to clear him.',
    'Locked actions show what they need. Tap one to see the reason.',
    'The Notebook keeps your timeline, everyone you have met and how much of each place you searched.',
    'End the day when you are out of AP. The game saves every morning, and a lost trial lets you retry from an earlier day.',
    'Court opens on Day 4 and starts by itself at the end of Day 6. Pick the accused and up to 4 cards, answer the objections, then decide whether to trust the expert.'
  ],

  /* ---------------- cards ---------------- */
  cards: {
    A01: { t: 'Library witness', icon: 'witness', r: 'M', where: 'Maple Ridge library, front desk (Day 1)', x: 'Desk clerk Tom Reyes saw Ellen leave around 9 pm, carrying a stack of books for "a polite guy with his arm in a sling", heading to the bike rack lot.' },
    A02: { t: 'Apple core', icon: 'tooth', r: 'L', where: 'Maple Ridge library, bike rack (Day 1)', x: 'A deputy bagged a half-eaten apple core by the bike rack on March 13. It is in the evidence locker.' },
    A03: { t: 'Volunteer flyer', icon: 'note', r: 'C', where: 'Maple Ridge library, noticeboard (Day 1)', optional: true, x: 'Campaign office flyer: "Volunteers wanted, ask for Adrian." Pinned on March 1.' },
    A04: { t: "Ellen's diary", icon: 'diary', r: 'M', where: "Halden Hall, Ellen's desk (Day 1)", x: 'March 10 entry: "A nice guy with a broken arm asked me to help carry a box to his car. I said no, I was late. Felt bad about it."' },
    A05: { t: 'Roommate statement', icon: 'witness', r: 'M', where: 'Halden Hall, roommate Jess (Day 1)', x: 'Ellen had no boyfriend, no money problems, and had booked a trip home for spring break. She did not run away.' },
    A06: { t: 'Carrow file', icon: 'file', r: 'M', where: 'Records: files from Carrow and Westbrook (Day 1)', x: 'Nora Banks, May 3. A student saw a man "on crutches or in a sling" near a small tan car in the lot.' },
    A07: { t: 'Westbrook file', icon: 'file', r: 'M', where: 'Records: files from Carrow and Westbrook (Day 1)', x: 'June Alvarez, July 2. A classmate saw June talking to a man who needed help carrying something after evening class.' },
    A08: { t: 'Carrow security guard', icon: 'witness', r: 'M', where: 'Carrow State parking lot (Day 1)', x: 'Guard Ben Sato saw a tan two-door car parked in the faculty lot on May 3. He could not read the plate.' },
    A09: { t: 'Shift log', icon: 'record', r: 'H', where: "Records: Doyle's shift log (Day 2, after asking Doyle about March 12)", x: 'Boiler room log, March 12: Doyle signed in 7:58 pm, out 6:04 am, checked hourly by his supervisor. Clears Doyle.' },
    A10: { t: "Doyle's tip", icon: 'quote', r: 'M', where: 'Interview Marcus Doyle (Day 1)', x: 'Doyle: "There\'s a law student, always helping the girls with their bags. Nice guy. Adrian something."' },
    A11: { t: "Clara's statement", icon: 'witness', r: 'M', where: 'Interview Clara Moss (Day 2)', x: 'July 26, Halden Mall. A man said he was "Officer Roberts", showed a badge, said her car was broken into, and walked her to his tan Comet. He snapped a cuff on one wrist; she kicked the door open and ran.' },
    A12: { t: "Clara's description", icon: 'witness', r: 'M', where: 'Interview Clara Moss (Day 2)', x: 'Mid twenties, wavy brown hair, a mustache that "looked glued on", shiny black shoes, very polite voice.' },
    A13: { t: 'The handcuff', icon: 'cuff', r: 'H', where: 'Halden Mall parking lot, security office (Day 2)', x: 'Kessler Model 7 cuff, cut off Clara\'s wrist by mall security. Still locked, no key.' },
    A14: { t: 'Mall worker', icon: 'witness', r: 'M', where: 'Halden Mall parking lot, ice cream stand (Day 2)', x: 'An ice cream stand worker saw a tan Ardent Comet speed out of the lot that night. The plate started with "HV 4".' },
    A15: { t: 'Westbrook classmate', icon: 'witness', r: 'M', where: 'Westbrook Teachers College, classroom (Day 2)', x: 'Classmate Rita: June helped a man with his arm in a sling carry a box toward the lot. "He was so nice about it."' },
    A16: { t: 'Gas station sign', icon: 'note', r: 'C', where: 'Westbrook Teachers College, window (Day 2)', x: 'A Comet Oil station right across from the college. Open late. Card receipts could be checked.' },
    A17: { t: "Kerr's July alibi", icon: 'record', r: 'H', where: 'Phone interview Simon Kerr (Day 2)', x: 'Carrow General Hospital rota: Simon Kerr worked the night shift on July 26.' },
    A18: { t: 'Sling on the seat', icon: 'witness', r: 'M', where: 'Interview Clara Moss, sling question (Day 2)', x: 'Clara: "His arm was fine. But there was a sling on the back seat. I remember thinking that was weird."' },
    A19: { t: 'Registration', icon: 'record', r: 'H', where: "Search Adrian's car, glovebox (Day 3)", x: 'Registration: Adrian Vale, 1971 Ardent Comet, tan, plate HV 4471.' },
    A20: { t: 'Trunk contents', icon: 'tools', r: 'L', where: "Search Adrian's car, trunk (Day 3)", x: 'A crowbar, a coil of rope, garbage bags.' },
    A21: { t: 'Handcuffs and keys', icon: 'cuff', r: 'M', where: "Search Adrian's car, under the passenger seat (Day 3)", x: 'Kessler Model 7 handcuffs with a small key ring (3 keys).' },
    A22: { t: 'Mask and mustache', icon: 'disguise', r: 'L', where: "Search Adrian's car, back seat bag (Day 3)", x: 'A fake mustache and a nylon stocking cut into a mask.' },
    A23: { t: 'Granger Heights neighbour', icon: 'witness', r: 'M', where: 'Granger Heights (Day 3)', x: 'The car sat outside the house where two college girls rent a room for about 20 minutes before the trooper came.' },
    A24: { t: 'DMV list', icon: 'record', r: 'H', where: 'Records: DMV list of tan Comets (Day 3)', x: 'Tan Ardent Comets in the valley: Adrian Vale (HV 4471), Leon Pratt (HV 2290), Edna Fowler, age 79 (HV 4802). Only Vale and Fowler start with HV 4.' },
    A25: { t: "Pratt's receipts", icon: 'receipt', r: 'H', where: 'Interview Leon Pratt (Day 3)', x: 'Motel and fuel receipts put Leon Pratt in Ridgeport, out of state, from June 28 to July 5 and July 24 to 29. Clears him.' },
    A26: { t: "Adrian's excuses", icon: 'quote', r: 'L', where: 'Interview Adrian Vale (Day 3)', x: 'He ran because he "had a beer". Says he found the handcuffs "at a dump" and the mustache is "for theatre club".' },
    A27: { t: 'Adrian on Westbrook', icon: 'quote', r: 'H', where: 'Interview Adrian Vale (Day 3)', x: '"Westbrook? Never been. Nothing out there for me." (his own words, recorded)' },
    A28: { t: 'Carrow tip', icon: 'phone', r: 'M', where: 'Phone call: Det. Walt Ostrow (Day 4)', x: 'In June, Megan Hart called Carrow PD: the newspaper sketch "looks like my ex, Adrian Vale". Filed, never followed up.' },
    A29: { t: "Megan's closet memory", icon: 'quote', r: 'M', where: 'Interview Megan Hart (Day 4)', x: 'Adrian kept an arm sling and plaster bandages in his closet, though he never broke anything.' },
    A30: { t: 'Megan on his nights', icon: 'quote', r: 'M', where: 'Interview Megan Hart (Day 4)', optional: true, x: 'He often went out driving late and came back "wired". He told her he "liked to drive to clear his head".' },
    A31: { t: 'Comet Oil receipt', icon: 'receipt', r: 'H', where: 'Records: credit card receipts (Day 4)', x: 'Comet Oil, Westbrook, July 2, 7:40 pm, $4.10, signed "A. Vale" with his card.' },
    A32: { t: 'Bill of sale', icon: 'receipt', r: 'H', where: "Search Adrian's apartment with a warrant (Day 4)", x: 'On his desk: "Sold to Kyle Benson, 1971 Comet, $400, Aug 14." Cleaning supplies in a bucket by the door.' },
    A33: { t: 'The cleaned car', icon: 'car', r: 'M', where: 'Benson driveway (Day 5)', x: 'Kyle Benson, 17: "It was spotless when I got it. Smelled like bleach." Vacuumed, but the seat rails still hold a few hairs.' },
    A34: { t: 'Lineup ID', icon: 'witness', r: 'M', where: 'Run a lineup with Clara (Day 5)', x: 'Clara picks No. 4, Adrian, "right away, no doubt".' },
    A35: { t: 'Hair compare', icon: 'hair', r: 'M', where: 'Lab: microscope hair compare (Day 5)', x: "A dark brown hair from the seat rail matches June Alvarez's hairbrush on colour, medulla and scale pattern. Microscope only, no DNA in 1975." },
    A36: { t: 'Key fit', icon: 'key', r: 'M', where: 'Lab: key fit test (Day 5)', x: "The small brass key from Adrian's key ring opens the cuff cut off Clara's wrist. (Many Kessler cuffs share a key.)" },
    A37: { t: 'Bite overlay', icon: 'tooth', r: 'L', where: 'Lab: bite overlay on the apple core (Day 5)', optional: true, x: 'Dr. Victor Sandoval compares the apple core with Adrian\'s dental moulds and declares "a certain match, 12 points".' },
    A38: { t: 'Changed story', icon: 'quote', r: 'M', where: 'Interview Adrian again with the receipt (Day 5)', x: 'Shown the receipt, Adrian: "Fine, I might have driven through Westbrook. Is buying gas a crime, Detective?"' },
    R1: { t: "Doyle's theft record", icon: 'record', r: 'R', x: 'Marcus Doyle, petty theft, 1969. Works the Maple Ridge campus.' },
    R2: { t: "Pratt's tan car", icon: 'car', r: 'R', x: 'Leon Pratt drives a tan Comet and travels between all three towns.' },
    R3: { t: "Kerr's missing alibi", icon: 'quote', r: 'R', x: 'Simon Kerr cannot account for the evening of May 3.' }
  },

  suspects: [
    { id: 'vale', name: 'Adrian Vale', desc: 'Law student, 28', culprit: true },
    { id: 'doyle', name: 'Marcus Doyle', desc: 'Groundskeeper, 34', sus: 'R1', alibi: 'A09', clearMsg: 'Marcus Doyle was in the boiler room all night on March 12.' },
    { id: 'pratt', name: 'Leon Pratt', desc: 'Salesman, 41', sus: 'R2', alibi: 'A25', clearMsg: 'Leon Pratt was out of state on both July dates.' },
    { id: 'kerr', name: 'Simon Kerr', desc: "Nora's ex, 25", sus: 'R3', alibi: 'A17', clearMsg: 'Simon Kerr was working a hospital night shift on July 26.' }
  ],

  deds: [
    { id: 'D1', name: 'Same pattern in three towns', hint: 'Two files from other towns describe the same kind of man.', forWhat: 'Merrick backs your theory; needed for Legend', pairs: [['A06', 'A07']] },
    { id: 'D2', name: 'The sling is a trick', hint: 'Someone wore a sling they did not need.', forWhat: 'A ground for the apartment warrant',
      pairs: [['A18', 'A01'], ['A18', 'A04'], ['A18', 'A15'], ['A29', 'A01'], ['A29', 'A04'], ['A29', 'A15']] },
    { id: 'D3', name: "Clara's attacker drove a tan Comet", hint: 'Someone at the mall saw his car.', forWhat: 'A ground for the apartment warrant', pairs: [['A11', 'A14']] },
    { id: 'D4', name: "Adrian is on two towns' tip lists", hint: "Comes from Walt Ostrow's call and the tip list cross check.", forWhat: 'Required for the warrant' },
    { id: 'D5', name: 'Adrian lied about Westbrook', hint: 'Compare what he said with a receipt.', forWhat: 'Charge 2 (June)', pairs: [['A27', 'A31']] },
    { id: 'D6', name: "The key opens Clara's cuff", hint: "A lab test with Clara's cuff.", forWhat: 'Charge 1 (Clara)', pairs: [['A36', 'A13']] },
    { id: 'D7', name: "June's hair was in his car", hint: 'A lab test on hair from the car.', forWhat: 'Charge 2 (June)', pairs: [['A35', 'A07'], ['A35', 'A15']] }
  ],

  dayInfo: {
    1: { date: 'Monday, August 11, 1975', by: 'Sheriff Merrick', auto: ['R1'],
      brief: "The Price girl's been gone five months. Her parents call me every week. We've got a groundskeeper with a theft record working that campus. Start there.",
      teaser: 'Tomorrow: Halden Mall security wants to talk.' },
    2: { date: 'Tuesday, August 12, 1975', by: 'Sheriff Merrick',
      brief: 'Mall security called. Some girl says a fake cop tried to cuff her last month. Nobody followed up. Go see her.',
      teaser: 'Tomorrow, 3 a.m.: your phone rings.' },
    3: { date: 'Wednesday, August 13, 1975', by: 'Sheriff Merrick',
      pre: { title: '3 a.m. · The phone call', lines: [
        'Trooper Hank Ostrow: "Tan Comet, no headlights, sitting outside a house in Granger Heights. I hit the lights, he took off, ran a stop sign. Pulled into a gas station. Polite as a choir boy."',
        '"You\'ll want to see what\'s in this car." (Search the car for free from the map.)'
      ] },
      brief: 'We booked him for evading. His lawyer will have him out by noon. You get one shot at him.',
      teaser: 'Adrian walks out at noon. Tomorrow: Carrow PD calls you back.' },
    4: { date: 'Thursday, August 14, 1975', by: 'Sheriff Merrick',
      brief: "Vale's lawyer called me at home. Says we're harassing a future colleague. You'd better have something. (Go to Court is now open.)",
      teaser: 'Tomorrow: find that car before the new owner washes it again.' },
    5: { date: 'Friday, August 15, 1975', by: 'Sheriff Merrick',
      brief: "Judge signed a warrant for that car. And the Moss girl says she'll look at a lineup. Don't waste her.",
      teaser: "The DA says it's tomorrow or never. Court at 2 p.m." },
    6: { date: 'Saturday, August 16, 1975', by: 'Sheriff Merrick',
      brief: "Last morning, Lin. Whatever you're missing, find it before two.",
      teaser: 'Court is in session.' }
  },

  /* ---------------- actions ---------------- */
  actions: [
    // Day 1
    { k: 'lib', day: 1, type: 'place', place: 'library', label: 'Visit Maple Ridge College Library', cost: 1 },
    { k: 'dorm', day: 1, type: 'place', place: 'dorm', label: "Visit Halden Hall (Ellen's dorm)", cost: 1 },
    { k: 'files', day: 1, type: 'record', label: 'Records: request files from Carrow and Westbrook', cost: 1, gives: ['A06', 'A07'], resultText: 'Two thin files arrive by fax. Each town thought its case was local.' },
    { k: 'carrow', day: 1, type: 'place', place: 'carrowlot', label: 'Visit Carrow State parking lot', cost: 1, out: true },
    { k: 'doyle', day: 1, type: 'interview', iv: 'doyle', label: 'Interview Marcus Doyle', cost: 1 },
    // Day 2
    { k: 'clara', day: 2, type: 'interview', iv: 'clara', label: 'Interview Clara Moss (Halden Mall office)', cost: 1 },
    { k: 'mall', day: 2, type: 'place', place: 'mall', label: 'Visit Halden Mall parking lot', cost: 1, out: true },
    { k: 'westbrook', day: 2, type: 'place', place: 'westbrook', label: 'Visit Westbrook Teachers College', cost: 1, out: true },
    { k: 'kerr', day: 2, type: 'interview', iv: 'kerr', label: 'Phone interview: Simon Kerr', cost: 1 },
    { k: 'shiftlog', day: 2, type: 'record', label: "Records: Doyle's shift log", cost: 1, gives: ['A09'], needs: ['f:askedDoyle'], why: 'Ask Doyle where he was on March 12 first.' },
    // Day 3
    { k: 'car', day: 3, type: 'place', place: 'car', label: "Search Adrian's car (with Trooper Ostrow)", cost: 0, icon: 'car' },
    { k: 'adrian', day: 3, onlyDays: [3], type: 'interview', iv: 'adrian', label: 'Interview Adrian Vale (today only)', cost: 1 },
    { k: 'granger', day: 3, type: 'place', place: 'granger', label: 'Visit Granger Heights', cost: 1, out: true },
    { k: 'dmv', day: 3, type: 'record', label: 'Records: DMV list of tan Comets', cost: 1, gives: ['A24'] },
    { k: 'pratt', day: 3, type: 'interview', iv: 'pratt', label: 'Interview Leon Pratt', cost: 1 },
    // Day 4
    { k: 'walt', day: 4, type: 'record', label: 'Phone call: Det. Walt Ostrow, Carrow PD', cost: 1, gives: ['A28'], mini: 'tiplist', icon: 'phone' },
    { k: 'megan', day: 4, type: 'interview', iv: 'megan', label: 'Interview Megan Hart', cost: 1, needs: ['A28'], why: 'You do not know who she is yet. Carrow PD might.' },
    { k: 'receipts', day: 4, type: 'record', label: 'Records: credit card receipts', cost: 1, gives: ['A31'], needs: [{ any: ['A16', 'A27'] }], why: 'You need a reason to check receipts in a town. A gas station near a college? Something he said?' },
    { k: 'warrant', day: 4, type: 'custom', label: "Ask Judge Harlan for a warrant (Adrian's apartment)", cost: 0, icon: 'scales', hideIf: ['f:warrant'], repeat: true,
      run(api) {
        const g1 = api.proven('D4');
        const g2 = api.proven('D2') || api.proven('D3');
        const ok = g1 && g2;
        if (ok) { api.setFlag('warrant'); api.toast('<b>Warrant signed.</b> You can search Adrian\'s apartment.', 'ded'); }
        // A refused request must not count as done, or the warrant (and the apartment) stays locked for good.
        else delete api.S.done.warrant;
        api.modal('<div class="stamp small">' + (ok ? 'SIGNED' : 'NOT YET') + '</div><h3>Search warrant: Adrian Vale\'s apartment</h3>' +
          '<p>Judge Harlan reads your request slowly.</p><ul class="plain">' +
          '<li>' + (g1 ? '✓' : '☐') + ' Another police department already had him on its radar</li>' +
          '<li>' + (g2 ? '✓' : '☐') + ' Something ties him to the way the women were approached, or to the car at the mall</li></ul>' +
          '<p class="small muted">' + (ok ? 'The judge signs.' : '"Come back when you have both, Detective." (You can ask again for free once both are proven on the Board.)') + '</p>' +
          '<button class="btn primary block" onclick="G.closeModal()">OK</button>');
      }
    },
    { k: 'apt', day: 4, type: 'place', place: 'apt', label: "Search Adrian's apartment", cost: 1, needs: ['f:warrant'], why: 'Needs a warrant from Judge Harlan.' },
    // Day 5
    { k: 'benson', day: 5, type: 'place', place: 'benson', label: 'Visit the Benson driveway (seize the car)', cost: 1, out: true },
    { k: 'lineup', day: 5, type: 'mini', mini: 'lineup', role: 'interviewer', label: 'Run a lineup with Clara', cost: 1, icon: 'people' },
    { k: 'micro', day: 5, type: 'lab', mini: 'micro', label: 'Lab: microscope hair compare', cost: 2, needs: ['A33'], why: 'Nothing from the car to test yet.' },
    { k: 'keyfit', day: 5, type: 'lab', mini: 'keyfit', label: 'Lab: key fit test', cost: 1, needs: ['A13', 'A21'], why: 'You need both a cuff and some keys.' },
    { k: 'bite', day: 5, type: 'lab', mini: 'bite', label: 'Lab: bite overlay on the apple core', cost: 2, needs: ['A02'], why: 'There is nothing with a bite mark in the evidence locker that you know of.' },
    { k: 'adrian2', day: 5, onlyDays: [5], type: 'interview', iv: 'adrian2', label: 'Interview Adrian again (today only)', cost: 1, needs: ['A31'], why: 'You need something that breaks his story.' }
  ],

  /* ---------------- places ---------------- */
  places: {
    library: { name: 'Maple Ridge College Library', scene: 'library', spots: [
      { n: 'Front desk', x: 76, y: 52, card: 'A01', txt: 'Tom Reyes, the desk clerk, remembers the night clearly.' },
      { n: 'Bike rack', x: 22, y: 44, card: 'A02', txt: 'The deputy\'s evidence tag is still on file: one apple core, bagged March 13.' },
      { n: 'Noticeboard', x: 86, y: 30, card: 'A03', txt: 'Old flyers, three layers deep.' },
      { n: 'Window', x: 30, y: 18, txt: 'Rain on the glass. The bike rack lot is right below. Anyone at the desk could see who walked out.' }
    ] },
    dorm: { name: "Halden Hall, Ellen's room", scene: 'room', spots: [
      { n: 'Desk', x: 26, y: 54, card: 'A04', txt: "Ellen's diary is in the top drawer." },
      { n: 'Roommate Jess', x: 50, y: 74, card: 'A05', txt: 'Jess has not moved Ellen\'s things since March.' },
      { n: 'Suitcase', x: 78, y: 60, txt: 'A packed bag for spring break, never taken home.' }
    ] },
    carrowlot: { name: 'Carrow State parking lot', scene: 'lot', spots: [
      { n: 'Guard booth', x: 90, y: 44, card: 'A08', txt: 'Ben Sato has worked the booth for eleven years.' },
      { n: 'Faculty spaces', x: 48, y: 64, txt: 'Painted lines and oil stains. Three months of cars since May.' }
    ] },
    mall: { name: 'Halden Mall parking lot', scene: 'lot', spots: [
      { n: 'Security office', x: 90, y: 44, card: 'A13', txt: 'Mall security kept the cuff they cut off Clara\'s wrist. Nobody asked for it.' },
      { n: 'Ice cream stand', x: 36, y: 46, card: 'A14', txt: 'The stand faces the exit lane.' }
    ] },
    westbrook: { name: 'Westbrook Teachers College', scene: 'library', spots: [
      { n: 'Classroom', x: 15, y: 56, card: 'A15', txt: 'Rita sat next to June in evening class.' },
      { n: 'Window', x: 26, y: 24, card: 'A16', txt: 'Across the road: a Comet Oil station, lights on late.' }
    ] },
    car: { name: "Adrian Vale's car (gas station, 3 a.m.)", scene: 'car', mustAll: true, desc: 'Trooper Ostrow holds the flashlight. Inspect all four spots.', spots: [
      { n: 'Glovebox', x: 40, y: 46, card: 'A19', txt: 'Registration papers.' },
      { n: 'Trunk', x: 80, y: 22, card: 'A20', txt: 'The trunk lid squeaks.' },
      { n: 'Under passenger seat', x: 52, y: 76, card: 'A21', txt: 'Something metal, pushed far back.' },
      { n: 'Back seat bag', x: 76, y: 60, card: 'A22', txt: 'A small canvas bag.' }
    ] },
    granger: { name: 'Granger Heights', scene: 'lot', spots: [
      { n: 'Neighbour', x: 33, y: 42, card: 'A23', txt: 'A woman in a dressing gown watched from her porch.' },
      { n: 'The curb', x: 18, y: 58, txt: 'The spot where the car waited, right under a dead streetlight.' }
    ] },
    apt: { name: "Adrian Vale's apartment", scene: 'room', spots: [
      { n: 'Desk', x: 26, y: 54, card: 'A32', txt: 'Law books, neat piles, and one loose page.' },
      { n: 'Closet', x: 90, y: 40, txt: 'Empty hangers. Someone cleared it out in a hurry.' },
      { n: 'Bucket', x: 70, y: 62, txt: 'Bleach, new rags, and a receipt for car shampoo.' }
    ] },
    benson: { name: 'The Benson driveway', scene: 'lot', spots: [
      { n: 'Kyle Benson', x: 30, y: 60, card: 'A33', txt: 'Kyle is proud of his first car. He is less proud when you explain why you are here.' },
      { n: 'Seat rails', x: 64, y: 74, txt: 'A few dark hairs are caught in the seat rails. You bag them for the lab.' }
    ] }
  },

  /* ---------------- interviews ---------------- */
  ivs: {
    doyle: { name: 'Marcus Doyle', role: 'Campus groundskeeper, 34', mood: 'Nervous', open: "I didn't do anything. Whatever this is, I didn't do it.",
      qs: [
        { q: 'Where were you on the night of March 12?', a: "Boiler room, night shift, eight to six. Ask my supervisor, it's all in the log.", flag: 'askedDoyle' },
        { q: "Why didn't you mention your record?", a: 'Because of exactly this. Six years ago I took a radio. That\'s it.', mood: 'Hostile' },
        { q: 'Seen anyone strange around the girls?', a: "Strange, no. There's a law student, always helping the girls with their bags. Nice guy. Adrian something.", gives: ['A10'] }
      ],
      present: { R1: { a: 'Six years ago. A radio. That\'s my whole record, and it follows me everywhere.' } } },
    clara: { name: 'Clara Moss', role: 'Survivor, 18', mood: 'Guarded', open: '(She looks at the floor.) I already told mall security. Nobody called me back.',
      qs: [
        { q: 'Can you tell me what happened?', a: 'He said he was Officer Roberts. He said someone broke into my car. He walked me to his car, a tan Comet, and put a cuff on my wrist. I kicked the door and ran.', gives: ['A11'] },
        { q: 'What did he look like?', a: 'Mid twenties. Wavy brown hair. A mustache that looked glued on. Shiny black shoes. So polite.', gives: ['A12'] },
        { q: 'Did he have a sling, or a hurt arm?', needs: [{ any: ['A01', 'A04'] }], why: 'You need a clue about a hurt arm first.', a: "His arm was fine. But there was a sling on the back seat. I remember thinking that was weird.", gives: ['A18'] }
      ],
      present: { A13: { a: 'Is that... the cuff? I still dream about the click.', mood: 'Calm' } } },
    kerr: { name: 'Simon Kerr', role: "Nora Banks' ex-boyfriend, 25 (by phone)", mood: 'Hostile', open: "You people again? I've got nothing to say to you.",
      qs: [
        { q: 'Where were you on May 3?', a: 'Driving. Alone. Thinking about how I screwed it up with her. Arrest me.', gives: ['R3'] },
        { q: 'And July 26?', a: 'Working. Nights at Carrow General. Check it.', gives: ['A17'] }
      ] },
    adrian: { name: 'Adrian Vale', role: 'Law student, 28', mood: 'Calm', open: 'Good morning, Detective. I think this is all a misunderstanding.',
      noReact: 'I\'m not sure what that has to do with me, Detective.',
      qs: [
        { q: 'Why did you run?', a: "I panicked, Detective. I'd had a beer. I'm a law student, I should know better.", gives: ['A26'] },
        { q: 'What are the handcuffs for?', a: 'Found them at a dump. I thought they were funny. Is that a crime now?', gives: ['A26'] },
        { q: 'Have you ever been to Westbrook?', a: 'Westbrook? Never been. Nothing out there for me.', gives: ['A27'] }
      ],
      present: {
        A22: { a: 'Theatre club, Detective.', mood: 'Nervous' },
        A13: { who: 'Paul Greer (from the door)', a: 'My client is done answering questions.', end: true }
      } },
    pratt: { name: 'Leon Pratt', role: 'Travelling salesman, 41', mood: 'Calm', open: 'Detective! Come in, come in. Coffee? I\'ve got the good kind.',
      qs: [
        { q: 'Where were you in early July?', a: "Ridgeport! Vacuum cleaner convention. I've got the receipts, I keep everything for taxes.", gives: ['A25'] },
        { q: 'You drive a tan Comet?', a: 'Best car I ever owned. Half the valley drives one.', gives: ['R2'] }
      ] },
    megan: { name: 'Megan Hart', role: "Adrian's ex-girlfriend, 26 (Carrow)", mood: 'Guarded', open: 'I wondered if anyone would ever come.',
      qs: [
        { q: 'Why did you call Carrow police in June?', a: 'The sketch. The hair, the smile. I told myself I was being crazy.' },
        { q: 'Did Adrian ever wear a sling?', a: 'Never needed one. But he kept one in the closet with plaster bandages. I asked once. He laughed.', gives: ['A29'] },
        { q: 'What did he do at night?', a: 'He drove. Late. He came back wired. He said it cleared his head.', gives: ['A30'], mood: 'Relieved' }
      ] },
    adrian2: { name: 'Adrian Vale', role: 'Law student, 28 · Paul Greer beside him', mood: 'Calm', open: 'Back again, Detective? My lawyer is right here.',
      noReact: 'Paul Greer: "Is there a question, Detective?"',
      qs: [
        { q: 'Where were you on July 26?', who: 'Paul Greer', a: "Don't answer that." }
      ],
      present: { A31: { a: 'Fine, I might have driven through Westbrook. Is buying gas a crime, Detective?', gives: ['A38'], mood: 'Nervous' } } }
  },

  /* ---------------- mini-games ---------------- */
  minis: {
    tiplist: { type: 'multi', kind: 'RECORDS', title: 'Tip list cross check', tries: 3,
      prompt: 'Walt Ostrow reads you the tip lists from three towns. Circle every name that is the SAME PERSON across towns and still a real lead.',
      info: '<div class="lists"><div><b>Maple Ridge (12)</b><br>…Marcus Doyle, groundskeeper · Adrian Vale (Doyle\'s tip, DMV list) · …</div><div><b>Carrow (15)</b><br>…A. Vale, law student (Megan Hart\'s call) · Leon Pratt, salesman · …</div><div><b>Westbrook (9)</b><br>…Leon Pratt, salesman · Adam Vail, 52, plumber · …</div></div>',
      items: [
        { t: 'Adrian Vale (Maple Ridge)', ok: true },
        { t: 'A. Vale, law student (Carrow)', ok: true },
        { t: 'Leon Pratt, salesman (Carrow, Westbrook)', ok: false, maybe: true },
        { t: 'Adam Vail, 52, plumber (Westbrook)', ok: false },
        { t: 'Marcus Doyle, groundskeeper (Maple Ridge)', ok: false }
      ],
      check(sel, c2, api) {
        // Pratt may be circled only if his receipts already cleared him (then he is auto-cleared)
        const vale = sel[0] && sel[1];
        if (!vale) return { ok: false, fb: 'Look again at the two Vale entries. Are they the same man?' };
        if (sel[3]) return { ok: false, fb: 'Adam Vail is 52 and a plumber. Different spelling, different man.' };
        if (sel[4]) return { ok: false, fb: 'Doyle is only on one list.' };
        if (sel[2] && !api.has('A25')) return { ok: false, fb: 'Pratt is on two lists, but is he still a lead? Check where he was.' };
        return { ok: true };
      },
      ded: 'D4', winText: 'Adrian Vale and "A. Vale, law student" are the same man, on two towns\' tip lists. Walt Ostrow goes quiet. "We had him in June."',
      reveal: 'Adrian Vale and A. Vale are the same person. Pratt is on two lists but out of state on both dates. Adam Vail is a different man.' },
    lineup: { type: 'multi', kind: 'LINEUP', title: 'Lineup builder',
      prompt: 'Adrian stands as No. 4. Choose 5 fillers from 8 photos, then the instruction Clara hears.',
      items: [
        { t: 'Wavy brown hair, 26', ok: true, img: 1 }, { t: 'Moustache, 40', ok: false, img: 4 }, { t: 'Straight light hair, 22', ok: false, img: 2 },
        { t: 'Wavy brown hair, 27', ok: true, img: 5 }, { t: 'Wavy brown hair, 29', ok: true, img: 8 }, { t: 'Wavy brown hair, 25', ok: true, img: 3 },
        { t: 'Glasses, brown hair, 28', ok: false, img: 6 }, { t: 'Wavy brown hair, 30', ok: true, img: 7 }
      ],
      choice2: { q: 'What does the officer tell Clara?', options: [
        { t: '"The person may or may not be here."' }, { t: '"We caught him. Just point him out."' }, { t: '"Take your time. It\'s probably No. 4."' }
      ] },
      submit: 'Run the lineup',
      pick: 5, // the lineup only runs with exactly this many photos
      check(sel, c2, api) {
        // Photos and instruction are stored apart, so Greer only attacks what was really done wrong.
        const fillersOk = this.items.every((o, i) => o.ok === sel[i]);
        const fair = fillersOk && c2 === 0;
        api.setFlag('lineupFair', fair);
        api.setFlag('lineupFillersOk', fillersOk);
        api.setFlag('lineupInstr', ['neutral', 'caught', 'number'][c2]);
        return { ok: true, fair };
      },
      onWin(api, r) {
        if (!r.fair) api.S.relOver.A34 = 'L';
        api.addCard('A34', true);
      },
      winText: (api) => api.flag('lineupFair')
        ? 'Fair lineup: similar men, a neutral instruction, an officer who does not know the suspect. Clara picks No. 4, Adrian, "right away, no doubt".'
        : 'Clara picks No. 4, Adrian. But the report notes the lineup was not fair: ' + [
          api.flag('lineupFillersOk') ? '' : 'some of the other men did not look like Adrian',
          { caught: 'Clara was told the police had caught him', number: 'Clara was told it was probably No. 4' }[api.S.flags.lineupInstr] || ''
        ].filter(Boolean).join(', and ') + '. The defense will use that.',
      extraCards: ['A34'] },
    micro: { type: 'choice', kind: 'LAB · MICROSCOPE', title: 'Microscope compare', wrongCost: 1,
      prompt: 'Left: a dark brown hair from the seat rail. Compare colour, medulla and scale pattern with three references.',
      info: '<table class="mtable"><tr><th></th><th>Colour</th><th>Medulla</th><th>Scales</th></tr>' +
        '<tr><td>Seat rail hair</td><td>Dark brown</td><td>Fragmented</td><td>Imbricate</td></tr>' +
        '<tr><td>Ref A: June\'s hairbrush</td><td>Dark brown</td><td>Fragmented</td><td>Imbricate</td></tr>' +
        '<tr><td>Ref B: Clara</td><td>Light brown</td><td>Absent</td><td>Imbricate</td></tr>' +
        '<tr><td>Ref C: Kyle\'s girlfriend</td><td>Dark brown</td><td>Continuous</td><td>Coronal</td></tr></table>',
      options: [
        { t: 'Ref A matches on all 3 features', ok: true },
        { t: 'Ref B matches', fb: 'Inconclusive: colour and medulla differ.' },
        { t: 'Ref C matches', fb: 'Inconclusive: medulla and scales differ.' }
      ],
      gives: ['A35'], winText: 'Consistent with June Alvarez on all three features. Remember: a microscope can only say "consistent", not "the same person".' },
    keyfit: { type: 'choice', kind: 'LAB · KEY FIT', title: 'Key fit',
      prompt: "Clara's cuff is still locked. Try the keys: 3 from Adrian's ring, 2 for other cuff brands.",
      options: [
        { ico: 'key', t: 'Key 1 (Adrian\'s ring, large steel)', fb: 'It does not turn.' },
        { ico: 'key', t: 'Key 2 (Adrian\'s ring, small brass)', ok: true },
        { ico: 'key', t: 'Key 3 (Adrian\'s ring, car key)', fb: 'It does not even fit.' },
        { ico: 'key', t: 'Key 4 (Hiatt brand cuff key)', fb: 'It does not turn.' },
        { ico: 'key', t: 'Key 5 (Peerless brand cuff key)', fb: 'It does not turn.' }
      ],
      gives: ['A36'], winText: 'Click. The small brass key from Adrian\'s ring opens Clara\'s cuff. (Many Kessler cuffs share one key.)' },
    bite: { type: 'choice', kind: 'LAB · BITE OVERLAY', title: 'Bite overlay', anyOk: true,
      prompt: "Dr. Victor Sandoval lays a clear sheet with Adrian's dental moulds over a photo of the apple core. Rotate the sheet to line it up, then count the points that match.",
      info: '', // built below by biteOverlayHTML()
      options: [{ t: '4 points' }, { t: '8 points' }, { t: '12 points' }, { t: 'Not enough to say' }],
      gives: ['A37'], winText: 'Whatever you counted, Dr. Sandoval declares "a certain match, 12 points". Will a jury believe him?' }
  },

  /* ---------------- notebook ---------------- */
  timeline: [
    { d: 'Mar 10', t: 'A man with a "broken arm" asks Ellen to help carry a box.', needs: ['A04'] },
    { d: 'Mar 12', t: 'Ellen Price missing (Maple Ridge).', needs: [] },
    { d: 'May 3', t: 'Nora Banks missing (Carrow).', needs: ['A06'] },
    { d: 'Jul 2', t: 'June Alvarez missing (Westbrook).', needs: ['A07'] },
    { d: 'Jul 2, 7:40 pm', t: 'A. Vale buys gas at Comet Oil, Westbrook.', needs: ['A31'] },
    { d: 'Jul 26', t: 'Clara Moss escapes "Officer Roberts".', needs: ['A11'] },
    { d: 'Aug 13, 3 am', t: 'Vale stopped by Trooper Ostrow in Granger Heights.', needs: ['A19'] },
    { d: 'Aug 14', t: 'Vale sells the Comet to Kyle Benson.', needs: ['A32'] }
  ],
  people: [
    { n: 'Rosa Lin', role: 'You', needs: [] },
    { n: 'Sheriff Dale Merrick', role: 'Your boss', needs: [] },
    { n: 'Marcus Doyle', role: 'Groundskeeper', group: 'Suspect', needs: ['f:met_doyle'] },
    { n: 'Tom Reyes', role: 'Library desk clerk', group: 'Witness', needs: ['A01'] },
    { n: 'Jess', role: "Ellen's roommate", group: 'Witness', needs: ['A05'] },
    { n: 'Ben Sato', role: 'Carrow State guard', group: 'Witness', needs: ['A08'] },
    { n: 'Clara Moss', role: 'Survivor', group: 'Witness', needs: ['A11'] },
    { n: 'Ice cream stand worker', role: 'Halden Mall', group: 'Witness', needs: ['A14'] },
    { n: 'Rita', role: "June's classmate", group: 'Witness', needs: ['A15'] },
    { n: 'Simon Kerr', role: "Nora's ex", group: 'Suspect', needs: [{ any: ['R3', 'A17'] }] },
    { n: 'Trooper Hank Ostrow', role: 'Highway patrol', group: 'Investigator', needs: ['A19'] },
    { n: 'Adrian Vale', role: 'Law student', group: 'Suspect', needs: [{ any: ['A26', 'A27', 'A19'] }] },
    { n: 'Leon Pratt', role: 'Salesman', group: 'Suspect', needs: [{ any: ['R2', 'A25'] }] },
    { n: 'Granger Heights neighbour', role: 'Witness', group: 'Witness', needs: ['A23'] },
    { n: 'Det. Walt Ostrow', role: 'Carrow PD', group: 'Investigator', needs: ['A28'] },
    { n: 'Megan Hart', role: "Adrian's ex", group: 'Witness', needs: [{ any: ['A29', 'A30'] }] },
    { n: 'Kyle Benson', role: 'Bought the car', group: 'Witness', needs: ['A33'] },
    { n: 'Dr. Victor Sandoval', role: 'Dentist, expert witness', group: 'Expert', needs: ['A37'] },
    { n: 'Paul Greer', role: 'Defense lawyer', group: 'Court', needs: [{ any: ['A26', 'A38'] }] }
  ],

  /* ---------------- team mode ---------------- */
  pressure: {
    2: { txt: 'The Halden Herald names the groundskeeper. Merrick wants Doyle brought in for the cameras.',
      a: { t: 'Do it (−1 AP today, −10 Integrity at the verdict)', fx: (api) => { api.spendAP(1); api.integrity(-10); } },
      b: { t: 'Refuse and keep working quietly', fx: () => {} } },
    4: { txt: 'The chief demands an arrest by tonight.',
      a: { t: 'Agree: court starts at the end of Day 4', fx: (api) => api.setFlag('courtNow') },
      b: { t: 'Push back (−1 AP today)', fx: (api) => api.spendAP(1) } }
  },

  /* ---------------- court ---------------- */
  trial: {
    courtName: 'State of Halden v. Adrian Vale',
    defense: 'Paul Greer',
    chargesText: 'Charge 1: aggravated kidnapping of Clara Moss. Charge 2: abduction of June Alvarez (needs proof he was in Westbrook that night and that June was in his car). Choose up to 4 cards.',
    wrongSuspect: 'E5',
    wrongLine: (s) => 'Greer is not even needed: the alibi clears ' + s.name + '.',
    objKey(api, id) {
      if (id !== 'A34' || api.relOf('A34') !== 'L') return id;
      const f = api.S.flags;
      if (f.lineupInstr === 'caught') return 'A34b';
      if (f.lineupInstr === 'number') return 'A34d';
      return f.lineupFillersOk === false ? 'A34c' : 'A34e'; // A34e: saves made before the reason was stored
    },
    objections: {
      A34: { say: 'The witness first said he had a mustache, now she picks a clean-shaven man.', replies: ['She said the mustache looked glued on, and we found a fake mustache in his car.', 'She was very sure.', 'Witnesses are usually right.'], best: 0 },
      A34b: { say: 'The witness was told the police had caught him. Your Honor, this lineup is worthless.', replies: ['She still picked him.', 'The officer was only trying to help.', 'It does not matter how we asked.'], best: -1, fixedRel: 'L', badMsg: 'There is no good answer. A biased lineup stays weak.' },
      A34c: { say: 'Some of the other men looked nothing like my client. Your Honor, this lineup is worthless.', replies: ['She still picked him.', 'They were the photos we had.', 'It does not matter who stood next to him.'], best: -1, fixedRel: 'L', badMsg: 'There is no good answer. An unfair lineup stays weak.' },
      A34d: { say: 'The witness was told it was probably No. 4. Your Honor, this lineup is worthless.', replies: ['She still picked him.', 'The officer was only trying to help.', 'It does not matter how we asked.'], best: -1, fixedRel: 'L', badMsg: 'There is no good answer. A biased lineup stays weak.' },
      A34e: { say: 'The police report itself says this lineup was not fair. Your Honor, it is worthless.', replies: ['She still picked him.', 'It was fair enough.', 'It does not matter how we did it.'], best: -1, fixedRel: 'L', badMsg: 'There is no good answer. An unfair lineup stays weak.' },
      A36: { say: 'Many Kessler cuffs open with the same key.', replies: ['True, but this key was under his seat next to the same model cuffs, in the car Clara described.', 'It opened, didn\'t it?', 'Keys don\'t lie.'], best: 0 },
      A35: { say: 'Hair comparison cannot identify one person.', replies: ['Agreed. It shows it is consistent with June, and the receipt puts him in Westbrook that night.', "It's a perfect match.", 'Our expert is very experienced.'], best: 0 },
      A31: { say: 'Buying gas is not a crime.', replies: ['He told this detective he had never been to Westbrook.', 'He was nearby.', "It's suspicious."], best: 0 },
      A38: { say: 'My client admitted he drove through. So what?', replies: ['Only after he was shown the receipt. Before that he swore he had never been there.', 'Innocent people don\'t change their story.', 'It looks bad.'], best: 0 },
      A20: { say: 'Rope and garbage bags are in half the cars in Halden.', replies: ["They're supporting context, not the main proof.", 'Not in mine.', 'Why else would he have them?'], best: 0, fixedRel: 'L' },
      A22: { say: 'A mustache from theatre club proves nothing.', replies: ["It's supporting context, not the main proof.", 'He is not in theatre club.', 'It is clearly a disguise.'], best: 0, fixedRel: 'L' },
      A11: { say: 'Clara never saw a name or a plate. She saw a uniform.', replies: ['She described his car, his face and the cuff, and we have that cuff.', 'She is telling the truth.', 'Why would she lie?'], best: 0 },
      A12: { say: 'Wavy brown hair describes half the men in this courtroom.', replies: ['Together with the glued-on mustache and his car, it narrows to one man.', 'It describes him.', 'She has a good memory.'], best: 0 },
      A37: { say: 'An apple core, five months in a locker?', replies: ['Dr. Sandoval is certain.', 'Bite marks are unique.', 'The jury can see the overlay.'], best: -1, fixedRel: 'L', badMsg: 'Greer smiles. The jury looks unsure.' }
    },
    testimony: {
      lead: { q: 'Why do we know it was not Leon Pratt?', opts: ['His receipts put him out of state on both July dates', 'He is too old', 'His car is a different colour'], ok: 0 },
      forensic: { q: 'Why is the hair comparison weaker than DNA?', opts: ['It shows the hair is consistent with June, not that it came from her alone', 'Hair can be faked', 'The microscope was old'], ok: 0 },
      records: { q: 'Why does the Comet Oil receipt matter?', opts: ['It puts him in Westbrook after he said he had never been there', 'It shows he had money', 'It proves he bought a car'], ok: 0 },
      interviewer: { q: 'How do we know Clara picked Adrian fairly?', opts: ['The fillers looked alike and she was told the man may or may not be there', 'She was very confident', 'She picked him quickly'], ok: 0 },
      deputy: { q: 'Why was Simon Kerr cleared?', opts: ['He was working a night shift on July 26', 'He has no car', 'He loved Nora'], ok: 0 }
    },
    expert: {
      name: 'Dr. Victor Sandoval', needs: ['A37'],
      say: 'I can tell this court with absolute certainty that these are the defendant\'s teeth.',
      note: 'Accepting raises Case Strength but lowers Scientific Integrity.'
    },
    evaluate(api, ct) {
      const val = { H: 25, M: 15, L: 8, C: 5, R: 5, X: 0 };
      const cards = ct.cards;
      let strength = cards.reduce((s, id) => s + (val[ct.rel[id]] || 0), 0) + ct.objGood * 5 + (ct.testGood || 0) * 5;
      let integrity = 100 + api.S.intAdj;
      cards.forEach((id) => { if (ct.rel[id] === 'L' || ct.rel[id] === 'R') integrity -= 20; });
      const notes = [];
      if (ct.expert) {
        strength += 15; integrity -= 25;
        notes.push('Bite mark comparison is now considered unreliable. Courts have overturned convictions based on it.');
      }
      strength = Math.min(100, strength);
      integrity = Math.max(0, Math.min(100, integrity));
      const c1 = ['A34', 'A36', 'A13', 'A11', 'A12'].filter((id) => cards.includes(id)).length >= 2;
      const c2 = (cards.includes('A31') || cards.includes('A38')) && cards.includes('A35');
      let ending;
      if (strength < 60 || (!c1 && !c2)) ending = 'E4';
      else if (c1 && c2) ending = integrity >= 70 ? 'E1' : 'E2';
      else ending = 'E3';
      if (cards.includes('A37') && !ct.expert) notes.push('The apple core card counted as Low: bite mark comparison is unreliable.');
      return {
        ending, strength, integrity, cards, rel: ct.rel, notes,
        stamp: ending === 'E4' ? 'NOT GUILTY' : 'GUILTY',
        verdictLine: '"We, the jury, find the defendant…"'
      };
    }
  },

  endings: {
    E1: { name: 'Justice', win: true, txt: 'Adrian is led out. Clara, outside, finally looks up at the sky.\nMerrick: "Good work, Detective. I mean it."' },
    E2: { name: 'Justice with a shadow', win: true, txt: 'Adrian is led out.\nThen a newspaper from 2009: "Dentist\'s testimony questioned in three old cases."\nRosa\'s voice: "We got the right man. I\'m not sure we got him the right way."' },
    E3: { name: 'Half the truth', win: true, stamp: 'GUILTY (CHARGE 1)', txt: 'Adrian goes to prison for Clara\'s kidnapping. The Westbrook file stays open.\nJune\'s mother leaves a photo on Rosa\'s desk.' },
    E4: { name: 'Not guilty', win: false, retry: 5, txt: 'Adrian smiles at Rosa on his way out.\nFinal card: "Three weeks later, a tan Comet was reported in another state."' },
    E5: { name: 'Wrong suspect', win: false, retry: 4, stamp: 'CASE DISMISSED', txt: 'Greer is not even needed: the alibi clears the man you accused. Merrick closes the file.' }
  },

  real: {
    title: 'The Ted Bundy investigation, 1974 to 1979',
    facts: [
      'In August 1975 a Utah highway trooper stopped Bundy\'s tan VW Beetle, driving without lights, and found handcuffs, a crowbar, rope and a mask.',
      'Survivor Carol DaRonch, who escaped a man posing as a police officer in November 1974, identified him in a lineup in October 1975.',
      'Hair found in his car was linked to a Colorado case.',
      'In 1979 a forensic dentist testified that Bundy\'s teeth matched a bite mark. It was central to his conviction.',
      'Bite mark analysis is now widely discredited; courts have overturned convictions that relied on it.'
    ],
    lesson: 'Eyewitnesses and "expert" pattern matching can mislead. Strong cases rest on several independent pieces of evidence.',
    note: 'No real victims are depicted in this game. All names, places and characters are fictional.',
    sources: [
      { n: 'Wikipedia: Ted Bundy', u: 'https://en.wikipedia.org/wiki/Ted_Bundy' },
      { n: 'Wikipedia: Bite mark analysis', u: 'https://en.wikipedia.org/wiki/Bite_mark_analysis' },
      { n: 'Innocence Project: bite mark evidence', u: 'https://innocenceproject.org/news/bite-mark-analysis/' }
    ]
  }
};

/* ---------- Lab: bite overlay ----------
   A photo of the dried apple core (exhibit A02) with a clear sheet of Adrian's dental moulds on top.
   The slider rotates the sheet around the centre of the bite. A tooth box turns green when it sits on a
   real tooth mark. The mark has shrunk in the locker, so the best fit only ever lines up 4 points:
   the "12 points" Dr. Sandoval swears to in court is not something the player can see. */
(function () {
  const A = window.CASES.a;
  const CX = 240, CY = 122, R = 46;          // circle of the bite edge (photo coordinates)
  const WIDTHS = [8.2, 10.1, 11.6, 11.3, 12.8, 12.9, 11.0, 10.1, 8.9, 8.0]; // degrees per tooth, uneven like a real arch
  const START = 120.6;                       // angle of the first tooth edge with the sheet at 0°
  const FIT = 14;                            // rotation where the sheet fits best
  const MARKED = [0, 4, 7, 9];               // teeth that left a mark you can still see
  const SMUDGES = [165, 196, 247];           // dry cracks that look like marks but are not
  const TOL = 1.6;                           // degrees: how close a box must sit to a mark
  const START_ROT = -22;

  const teeth = [];
  let a = START;
  WIDTHS.forEach((w) => { teeth.push({ c: a + w / 2, w }); a += w; });
  const marks = MARKED.map((i) => teeth[i].c + FIT);

  const rad = (d) => d * Math.PI / 180;
  const pt = (deg, r) => [CX + (r || R) * Math.cos(rad(deg)), CY + (r || R) * Math.sin(rad(deg))];
  const f = (n) => n.toFixed(1);
  const arc = (from, to, r) => { const p = pt(from, r), q = pt(to, r); return 'M' + f(p[0]) + ' ' + f(p[1]) + ' A' + r + ' ' + r + ' 0 0 1 ' + f(q[0]) + ' ' + f(q[1]); };

  function dent(deg, strong) {
    const p = pt(deg);
    return '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="2.6" ry="5.2" transform="rotate(' + f(deg) + ' ' + f(p[0]) + ' ' + f(p[1]) + ')" fill="#5b3618" opacity="' + (strong ? '.85' : '.32') + '"/>';
  }
  function toothBox(t, i) {
    const len = rad(t.w) * R - 1.6; // arc length of the tooth, minus a small gap
    const p = pt(t.c);
    const hit = marks.some((m) => Math.abs(t.c + START_ROT - m) <= TOL);
    return '<rect class="bite-tooth' + (hit ? ' hit' : '') + '" id="bt' + i + '" x="' + f(p[0] - 5) + '" y="' + f(p[1] - len / 2) + '" width="10" height="' + f(len) + '" rx="1.5" transform="rotate(' + f(t.c) + ' ' + f(p[0]) + ' ' + f(p[1]) + ')"/>';
  }

  function art() {
    return '<svg class="bite-svg" viewBox="0 0 320 236" role="img" aria-label="Photo of the dried apple core with a clear overlay of dental moulds">' +
      '<defs>' +
      '<radialGradient id="biteTray" cx="45%" cy="40%" r="75%"><stop offset="0" stop-color="#3a3128"/><stop offset="1" stop-color="#1d1915"/></radialGradient>' +
      '<linearGradient id="biteFlesh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b88a52"/><stop offset=".45" stop-color="#dcbd8a"/><stop offset="1" stop-color="#c79a60"/></linearGradient>' +
      '<linearGradient id="biteSkin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5352c"/><stop offset="1" stop-color="#6e1f1a"/></linearGradient>' +
      '<clipPath id="biteCore"><path d="M118 70 Q146 128 120 186 L208 186 Q248 128 206 70 Z"/></clipPath>' +
      '</defs>' +
      '<rect width="320" height="236" fill="url(#biteTray)"/>' +
      // evidence tag and scale
      '<g font-family="Special Elite, Courier New, monospace" font-size="9" fill="#e8dcc6">' +
      '<rect x="12" y="12" width="118" height="30" rx="2" fill="#efe4cf"/><text x="18" y="24" fill="#2b2b2b">EXHIBIT A02</text><text x="18" y="36" fill="#5d574d">Apple core · 8/15/75</text>' +
      '<g transform="translate(14 212)"><rect width="60" height="6" fill="#efe4cf"/><rect width="10" height="6" fill="#2b2b2b"/><rect x="20" width="10" height="6" fill="#2b2b2b"/><rect x="40" width="10" height="6" fill="#2b2b2b"/><text x="0" y="17">0</text><text x="48" y="17">1 cm</text></g>' +
      '</g>' +
      // the core: stem, top skin, dried flesh, bottom skin
      '<path d="M160 44 Q158 30 152 22" stroke="#4a3220" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M110 72 Q114 44 160 42 Q206 44 214 72 Z" fill="url(#biteSkin)"/>' +
      '<path d="M128 52 Q150 46 172 48" stroke="#fff" stroke-opacity=".18" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M118 70 Q146 128 120 186 L208 186 Q248 128 206 70 Z" fill="url(#biteFlesh)"/>' +
      '<g clip-path="url(#biteCore)">' +
      '<path d="M150 100 Q164 128 152 158" stroke="#a37a46" stroke-opacity=".5" stroke-width="10" fill="none"/>' +
      '<path d="M156 112 q6 8 0 16 q-6 -8 0 -16Z" fill="#3d2414"/><path d="M164 128 q6 8 0 16 q-6 -8 0 -16Z" fill="#3d2414"/>' +
      '<circle cx="' + CX + '" cy="' + CY + '" r="' + R + '" fill="url(#biteTray)"/>' +
      '<circle cx="' + CX + '" cy="' + CY + '" r="' + R + '" fill="none" stroke="#8a5f33" stroke-width="4"/>' +
      SMUDGES.map((d) => dent(d, false)).join('') + marks.map((d) => dent(d, true)).join('') +
      '</g>' +
      '<path d="M114 184 L214 184 Q210 212 162 214 Q118 212 114 184 Z" fill="url(#biteSkin)"/>' +
      '<circle cx="162" cy="208" r="4" fill="#3a1d12"/>' +
      // the clear sheet with Adrian's moulds
      '<g id="biteSheet" transform="rotate(' + START_ROT + ' ' + CX + ' ' + CY + ')">' +
      '<path d="' + arc(teeth[0].c - 4, teeth[teeth.length - 1].c + 4, R - 9) + '" stroke="#7fb3e6" stroke-opacity=".75" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
      teeth.map(toothBox).join('') +
      '</g></svg>';
  }

  A.biteRotate = function (v) {
    const rot = Number(v) || 0;
    const sheet = document.getElementById('biteSheet');
    if (!sheet) return;
    sheet.setAttribute('transform', 'rotate(' + rot + ' ' + CX + ' ' + CY + ')');
    teeth.forEach((t, i) => {
      const hit = marks.some((m) => Math.abs(t.c + rot - m) <= TOL);
      const el = document.getElementById('bt' + i);
      if (el) el.classList.toggle('hit', hit);
    });
    const out = document.getElementById('biteDeg');
    if (out) out.textContent = (rot > 0 ? '+' : '') + rot + '°';
  };

  A.minis.bite.info = '<div class="bite-wrap">' + art() + '</div>' +
    '<label class="bite-ctrl"><span>Rotate overlay <b id="biteDeg">' + START_ROT + '°</b></span>' +
    '<input type="range" min="-40" max="40" step="0.5" value="' + START_ROT + '" oninput="CASES.a.biteRotate(this.value)" aria-label="Rotate the overlay"></label>' +
    '<p class="small">A tooth box turns <b class="bite-key">green</b> when it sits on a mark. The mark is shrunken and dry after five months in the locker.</p>';
})();

/* Doyle counts as "met" once interviewed */
(function () {
  const iv = window.CASES.a.ivs.doyle;
  iv.qs.forEach((q) => { const prev = q.run; q.run = (api) => { api.setFlag('met_doyle'); if (prev) prev(api); }; });
})();
