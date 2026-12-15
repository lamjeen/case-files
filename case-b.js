/* Case B: The Cold File (2024, crimes 1978 to 1988). Inspired by the Golden State Killer investigation.
   All names, places and characters are fictional. No violence is shown. */
window.CASES = window.CASES || {};
window.CASES.b = {
  id: 'b',
  title: 'The Cold File',
  year: '2024',
  number: 'CC-24-007',
  comingSoon: true, // still in development: shown on the shelf as "To be continued", not playable
  minutes: 30,
  days: 7,
  ap: 4,
  courtFrom: 5,
  courtType: 'plea',
  courtLabel: 'Make an arrest',
  courtLockedWhy: 'You need a name before you can arrest anyone. Arrests open on Day 5.',
  courtConfirm: 'Name the man you want arrested. If you are wrong, an innocent man pays for it.',
  courtForcedText: 'Dana\'s last week. It ends today, one way or another.',
  player: { name: 'Theo Barker', role: 'Analyst, Halden State Bureau Cold Case Unit, 26' },
  boss: 'Dana Holt',
  mapTitle: 'Halden Valley, 2024',
  mapStyle: 'map-2024',
  mapPins: [
    { n: 'Maple Ridge', x: 22, y: 22, needs: ['B01'], kind: 'victim' },
    { n: 'Carrow', x: 62, y: 16, needs: ['B01'], kind: 'victim' },
    { n: 'Port Selene', x: 28, y: 78, needs: ['B02'], kind: 'victim' },
    { n: 'Bayview', x: 74, y: 72, needs: ['B02'], kind: 'victim' },
    { n: 'Oak Hollow Lane', x: 82, y: 50, needs: ['B15'], kind: 'sighting' }
  ],

  coldOpen: [
    { art: 'note', icon: '📝', cap: '1979: a sticky note in neat handwriting on a file: "Watch the creek paths. R.L."' },
    { art: 'policeCar', icon: '🚓', cap: '1986: a coast town at night. A police car outside a quiet house.' },
    { art: 'boxes', icon: '📦', cap: '2024: a basement archive. Boxes labelled "HILLSIDE PROWLER" and "COAST SHADOW" on opposite shelves.' },
    { art: 'handoff', icon: '🗂️', cap: 'Dana Holt drops both boxes on Theo\'s desk: "Everyone says these are two men. I\'ve said one man for 45 years. I retire in 30 days. Prove me right or prove me wrong."' }
  ],
  file: {
    summary: 'Two nicknamed offenders terrorised the valley from 1978 to 1988. Nobody was ever charged. In seven days, put one name on both nicknames, using a frozen sample, distant cousins and a family tree. Get his DNA legally.',
    facts: [
      'The "Hillside Prowler": 31 break-ins and attacks in Maple Ridge and Carrow, 1978 to 1981.',
      'The "Coast Shadow": 9 killings in Port Selene and Bayview, 1982 to 1988.',
      'The offender\'s DNA has never matched any criminal database.',
      'Dana Holt, your mentor, has said "one man" since 1982. She retires in 30 days.'
    ]
  },
  guide: [
    'Each day starts with a briefing from Dana. You get 4 action points (AP) a day.',
    'Places, interviews and records cost 1 AP; most lab work costs 2.',
    'Rosa Lin\'s old sticky notes in the archive are free hints.',
    'Connect cards on the Board to prove deductions. Some deductions come straight from lab results and mini-games.',
    'Clear innocent men by connecting the card that names them with the card that proves where they were.',
    'Genealogy: estimate how closely each DNA match is related, build the family tree, then filter to the men who fit.',
    'Get his DNA from things he threw away in public. Going into his house without a warrant will ruin the case.',
    'From Day 5 you can make an arrest. On Day 7 the DA decides with you: plea deal or full trial.'
  ],

  cards: {
    B01: { t: 'Prowler files', icon: 'file', r: 'M', where: 'Bureau Archive (Day 1)', x: '31 cases, Maple Ridge and Carrow, 1978 to 1981. Hang-up calls before, back sliding door, flashlight, small keepsake taken, escape along creeks.' },
    B02: { t: 'Shadow files', icon: 'file', r: 'M', where: 'Bureau Archive (Day 1)', x: '9 killings, Port Selene and Bayview, 1982 to 1988. Hang-up calls reported by neighbours, back sliding door, flashlight, keepsakes missing, footprints toward drainage canals.' },
    B03: { t: "Dana's 1982 memo", icon: 'note', r: 'M', where: 'Interview Dana Holt (Day 1)', x: 'Dana\'s rookie memo to Rosa Lin: "Prowler stopped in the north the same year the Shadow started in the south." Stamped "No action".' },
    B04: { t: "Helen's memory", icon: 'witness', r: 'M', where: 'Visit Helen Cho (Day 1)', x: 'Three hang-up calls in the week before. A flashlight in her eyes. He whispered; his voice was calm. Afterwards her grandmother\'s ring was gone.' },
    B05: { t: 'North and south match', icon: 'dna', r: 'H', where: 'Lab: compare north and south DNA (Day 2)', x: 'The DNA profile from a 1980 Prowler case and a 1986 Shadow case match at all 8 markers.' },
    B06: { t: 'Ward excluded', icon: 'dna', r: 'H', where: "Lab: test Dennis Ward's old sample (Day 2)", x: "Dennis Ward's 1985 blood sample differs at 5 of 8 markers. He is not the offender." },
    B07: { t: 'Database: no hit', icon: 'record', r: 'H', where: 'Records: criminal DNA database search (Day 2)', optional: true, x: 'The offender\'s profile is not in the state or national criminal DNA database.' },
    B08: { t: "Ward's story", icon: 'quote', r: 'C', where: 'Interview Dennis Ward (Day 2)', optional: true, x: '"You people knocked on my door twice in 1985. I lost my job. My neighbours called me a monster for 40 years."' },
    B09: { t: 'The 1984 spare kit', icon: 'freezer', r: 'H', where: 'Port Selene Coroner, evidence freezer (Day 3)', x: 'Box 84-117, Hayes case. Label in Dr. Okafor\'s handwriting: "Duplicate. Do not use until science catches up." Seal intact, stored at minus 80°C.' },
    B10: { t: 'How KinLink works', icon: 'quote', r: 'C', where: 'Interview Mei Tan (Day 3)', optional: true, x: 'Mei: "People upload their DNA to find cousins. KinLink\'s rules say profiles can be used to identify remains and violent offenders. Most users never read that part."' },
    B11: { t: 'Genealogy file ready', icon: 'dna', r: 'H', where: 'Lab: build a genealogy DNA file (Day 3)', x: 'The lab reads about 600,000 markers from the 1984 kit, enough to upload.' },
    B12: { t: 'KinLink matches', icon: 'dna', r: 'M', where: 'Records: upload to KinLink (Day 4)', x: 'No close relatives. Karen Whitlow 142 cM, Owen Bright 88 cM, Lucy Fenn 61 cM, Sam Ruiz 9 cM.' },
    B13: { t: 'Record cards', icon: 'tree', r: 'H', where: 'Records: census, birth, marriage and obituary archives (Day 4)', x: '31 record cards: births, marriages, obituaries and census entries from 1852 to 2010 for the Marsh, Ellis, Hale and Whitlow families.' },
    B14: { t: 'Four candidates', icon: 'tree', r: 'M', where: 'Filter board (Day 5)', x: 'Gerald Marsh (b. 1950), Frank Marsh (b. 1954), Raymond Ellis (b. 1952), Victor Hale (b. 1949).' },
    B15: { t: "Gerald's work history", icon: 'record', r: 'H', where: 'Records: employment and address history (Day 5)', x: 'Night security, Halden Mall, 1976 to 1981 (fired for theft). Night security, Port Selene Marina, 1982 to 1995. Moved south in 1982.' },
    B16: { t: "Frank's history", icon: 'record', r: 'H', where: 'Records: employment and address history (Day 5)', x: 'Offshore oil rigs, North Sea and Gulf, 1976 to 1990. Passport stamps confirm.' },
    B17: { t: "Raymond's history", icon: 'record', r: 'H', where: 'Records: employment and address history (Day 5)', x: 'Army, stationed overseas, 1977 to 1983.' },
    B18: { t: "Victor's history", icon: 'record', r: 'H', where: 'Records: employment and address history (Day 5)', x: 'State prison, 1983 to 1987 (burglary).' },
    B19: { t: "Rosa's memory", icon: 'quote', r: 'M', where: 'Visit Rosa Lin (Day 5)', x: 'Rosa: "The Prowler always got away along the creek behind Halden Mall. I always thought it was someone who knew those back lots at night. A cleaner. A guard."' },
    B20: { t: "Linda's statement", icon: 'witness', r: 'M', where: 'Interview Linda Marsh (Day 5)', x: '"He went jogging at night, for years, even in the rain. In 1982 he wanted a \'fresh start\' down south. After his back injury in 1988, he never went out again."' },
    B21: { t: 'Frank on Gerald', icon: 'quote', r: 'L', where: 'Interview Frank Marsh (Day 5)', optional: true, x: '"We haven\'t talked since Mum\'s funeral. He had a temper you couldn\'t see coming. Quiet, then gone."' },
    B22: { t: 'Door handle swab', icon: 'dna', r: 'M', where: 'Stakeout: CraftHaven parking lot (Day 6)', x: 'Mixture of at least 3 people. The offender cannot be excluded, but the result is not clean enough for an arrest.' },
    B23: { t: 'Trash tissue', icon: 'dna', r: 'H', where: 'Stakeout: Oak Hollow Lane trash (Day 6)', x: 'One tissue from the bin at the curb gives a clean single profile.' },
    B24: { t: 'Toothbrush from the house', icon: 'dna', r: 'X', where: '', x: 'Clean profile, but taken from inside his house without a warrant. It will be thrown out.' },
    B25: { t: 'The match', icon: 'dna', r: 'H', where: 'Lab: compare the discarded DNA (Day 6)', x: 'The discarded sample matches the 1984 kit at all markers. Chance of a random match: less than 1 in a trillion.' },
    B26: { t: "Gerald's words", icon: 'quote', r: 'M', where: 'Interview Gerald Marsh (Day 7)', optional: true, x: '"Night work suited me. Nobody looks at the guard."' },
    B27: { t: "Helen's reaction", icon: 'witness', r: 'C', where: 'Tell Helen Cho in person (Day 7)', optional: true, x: 'Helen: "For 45 years I checked the back door twice every night. Tonight I\'ll check it once."' },
    R1: { t: 'Dennis Ward tip', icon: 'phone', r: 'R', x: '1985 anonymous tip: Dennis Ward, then 31, lived near two Shadow scenes and "had a temper". Questioned twice, never charged.' }
  },

  suspects: [
    { id: 'gerald', name: 'Gerald Marsh', desc: 'Retired security guard, 74', culprit: true },
    { id: 'frank', name: 'Frank Marsh', desc: "Gerald's brother, 70", sus: 'B14', alibi: 'B16', clearMsg: 'Frank Marsh was on oil rigs overseas from 1976 to 1990.' },
    { id: 'raymond', name: 'Raymond Ellis', desc: 'Distant cousin, 72', sus: 'B14', alibi: 'B17', clearMsg: 'Raymond Ellis was in the army overseas from 1977 to 1983.' },
    { id: 'victor', name: 'Victor Hale', desc: 'Distant cousin, 75', sus: 'B14', alibi: 'B18', clearMsg: 'Victor Hale was in state prison from 1983 to 1987.' },
    { id: 'dennis', name: 'Dennis Ward', desc: '1980s tip line suspect, 70', sus: 'R1', alibi: 'B06', clearMsg: 'Dennis Ward\'s DNA does not match. Forty years late, he is cleared.' }
  ],

  deds: [
    { id: 'D1', name: 'Same signature north and south', hint: 'Sort the behaviours in both case files.', forWhat: 'Dana\'s theory, on paper' },
    { id: 'D2', name: 'Same DNA in both regions', hint: 'Compare the north and south DNA profiles in the lab.', forWhat: 'One offender, proven', auto: (api) => api.has('B05') },
    { id: 'D3', name: 'Dennis Ward is cleared', hint: 'Test his old 1985 sample.', forWhat: 'An old wrong put right', auto: (api) => api.has('B06') },
    { id: 'D4', name: 'The 1984 duplicate kit is usable', hint: 'Somebody, somewhere, saved a spare. Check the coroner\'s freezer.', forWhat: 'A sample for genealogy' },
    { id: 'D5', name: 'The matches share Josiah and Mary Marsh', hint: 'Build the family tree from the record cards.', forWhat: 'A family to search' },
    { id: 'D6', name: 'Only Gerald fits the time and place', hint: 'Clear the other three candidates on the Board using their histories.', forWhat: 'One name',
      auto: (api) => ['frank', 'raymond', 'victor'].every((s) => api.S.cleared.includes(s)) },
    { id: 'D7', name: 'Discarded DNA matches Gerald', hint: 'Get his DNA legally, then compare it in the lab.', forWhat: 'The arrest', auto: (api) => api.has('B25') },
    { id: 'D8', name: "Gerald's jobs follow the crimes", hint: 'Where did he work, and when?', forWhat: 'Supports the plea statement',
      pairs: [['B15', 'B01'], ['B15', 'B02'], ['B15', 'B19']] }
  ],

  dayInfo: {
    1: { date: 'Monday, March 4, 2024', by: 'Dana Holt', auto: ['R1'],
      brief: 'Two boxes, two nicknames, one theory. Read everything. Trust nothing that isn\'t written down.',
      teaser: 'Patterns convince detectives. DNA convinces juries. Lab tomorrow.' },
    2: { date: 'Tuesday, March 5, 2024', by: 'Dana Holt',
      brief: 'The state lab owes me a favour from 1998. Use it wisely.',
      teaser: 'One man, no name. The database can\'t help us. We need family, not criminals.' },
    3: { date: 'Wednesday, March 6, 2024', by: 'Dana Holt',
      brief: 'Genealogy sites need a different kind of DNA file, and most of our old samples are used up. Somebody, somewhere, must have saved a spare.',
      teaser: 'Okafor retired in 2001. I\'m sending her flowers.' },
    4: { date: 'Thursday, March 7, 2024', by: 'Dana Holt',
      brief: 'Upload it. Then we find out if our man has cousins who like family history.',
      teaser: 'Two hundred people. One of them is him.' },
    5: { date: 'Friday, March 8, 2024', by: 'Dana Holt',
      brief: 'Filter first. Then make sure. We don\'t knock on a door unless we\'re ready to be wrong out loud. (Arrests are now possible.)',
      teaser: 'It\'s him on paper. Paper isn\'t enough. Get me his DNA, and get it legally.' },
    6: { date: 'Saturday, March 9, 2024', by: 'Dana Holt',
      brief: 'Surveillance says he shops at CraftHaven every Saturday at ten, and his trash goes out tonight. Anything he leaves in public or puts out on the curb, he\'s given up. Anything inside his house needs a warrant we can\'t get yet.',
      teaser: 'Dana, quietly: "Forty-five years." She sits down for the first time all week.' },
    7: { date: 'Monday, March 11, 2024', by: 'Dana Holt',
      pre: (api) => api.proven('D7') ? { title: 'Dawn · Oak Hollow Lane', lines: [
        'Officers knock. Gerald Marsh opens the door in a cardigan.',
        'He looks past them at Dana and says only: "Took you long enough."'
      ] } : { title: 'Dawn · The judge', lines: ['Without a clean DNA match, the judge refuses the arrest warrant.'] },
      brief: 'He\'s in an interview room. The DA wants to see you at noon. And Theo, it\'s my last month. Make this one clean.',
      teaser: 'Dana\'s last week. It ends today.' }
  },

  onDayStart(api, n) {
    if (n === 7 && !api.proven('D7')) return { ending: 'E5' };
    return null;
  },

  actions: [
    // Day 1
    { k: 'archive', day: 1, type: 'place', place: 'archive', label: 'Visit the Bureau Archive', cost: 1, role: 'records' },
    { k: 'dana', day: 1, type: 'interview', iv: 'dana', label: 'Interview Dana Holt', cost: 1 },
    { k: 'helen', day: 1, type: 'interview', iv: 'helen', label: 'Visit Helen Cho (Maple Ridge)', cost: 1, out: true },
    { k: 'tips', day: 1, type: 'record', label: 'Records: 1980s tip line files', cost: 1, gives: ['R1'], empty: 'The tip about Dennis Ward is the only one with a name. It is already on your Board.' },
    { k: 'pattern', day: 1, type: 'mini', mini: 'pattern', label: 'Pattern sort: compare the two case files', cost: 0, needs: ['B01', 'B02'], why: 'You need both case files first.', role: 'records', icon: '🧩' },
    // Day 2
    { k: 'labNS', day: 2, type: 'lab', mini: 'dnaNS', label: 'Lab: compare north and south DNA profiles', cost: 2 },
    { k: 'labWard', day: 2, type: 'lab', mini: 'dnaWard', label: "Lab: test Dennis Ward's old sample", cost: 1 },
    { k: 'db', day: 2, type: 'record', label: 'Records: criminal DNA database search', cost: 1, gives: ['B07'], needs: ['B05'], why: 'You need a confirmed offender profile first.' },
    { k: 'ward', day: 2, type: 'interview', iv: 'ward', label: 'Interview Dennis Ward', cost: 1 },
    // Day 3
    { k: 'coroner', day: 3, type: 'mini', mini: 'freezer', role: 'forensic', label: 'Visit Port Selene Coroner (evidence freezer)', cost: 1, icon: '🧊', out: true },
    { k: 'mei', day: 3, type: 'interview', iv: 'mei', label: 'Interview Mei Tan, genealogist', cost: 1 },
    { k: 'genefile', day: 3, type: 'record', role: 'forensic', icon: '🔬', label: 'Lab: build a genealogy DNA file', cost: 2, gives: ['B11'], needs: ['B09'], why: 'You need a usable sample first.' },
    // Day 4
    { k: 'kinlink', day: 4, type: 'record', label: 'Records: upload to KinLink', cost: 1, gives: ['B12'], mini: 'relationship', needs: ['B11'], why: 'You need a genealogy DNA file first.' },
    { k: 'census', day: 4, type: 'record', label: 'Records: census, birth, marriage and obituary archives', cost: 1, gives: ['B13'] },
    { k: 'tree', day: 4, type: 'mini', mini: 'tree', role: 'records', label: 'Family tree builder', cost: 1, needs: ['B12', 'B13'], why: 'You need the KinLink matches and the record cards.', icon: '🌳' },
    { k: 'mei2', day: 4, type: 'interview', iv: 'mei2', label: 'Interview Mei Tan again (tree help)', cost: 1, hideIf: ['D5'] },
    // Day 5
    { k: 'filter', day: 5, type: 'mini', mini: 'filter', role: 'records', label: 'Filter board: narrow the living relatives', cost: 0, needs: ['D5'], why: 'Build the family tree first.', icon: '🔎' },
    { k: 'history', day: 5, type: 'record', label: 'Records: employment and address history for the 4 candidates', cost: 1, gives: ['B15', 'B16', 'B17', 'B18'], needs: ['B14'], why: 'You need a list of candidates first.' },
    { k: 'rosa', day: 5, type: 'interview', iv: 'rosa', label: 'Visit Rosa Lin at Riverside Care Home', cost: 1, out: true },
    { k: 'linda', day: 5, type: 'interview', iv: 'linda', label: 'Interview Linda Marsh', cost: 1, needs: ['B14'], why: 'You do not have a family name yet.' },
    { k: 'frank', day: 5, type: 'interview', iv: 'frank', label: 'Interview Frank Marsh (video call)', cost: 1, needs: ['B14'], why: 'You do not have a family name yet.' },
    // Day 6
    { k: 'craft', day: 6, type: 'record', role: 'lead', icon: '🅿️', label: 'Stakeout: CraftHaven parking lot (swab his car door handle)', cost: 1, gives: ['B22'], needs: ['B15'], why: 'You need to know who to watch.', out: true,
      resultText: 'Gerald goes inside at 10:02. You swab the driver\'s door handle and walk away.' },
    { k: 'trash', day: 6, type: 'record', role: 'lead', icon: '🗑️', label: 'Stakeout: Oak Hollow Lane, trash at the curb after 8 pm', cost: 1, gives: ['B23'], needs: ['B15'], why: 'You need to know whose trash.',
      resultText: 'The porch light goes off at 9:40. The bin is on the public curb. You take one bag.' },
    { k: 'house', day: 6, type: 'custom', role: 'lead', icon: '🚪', label: "Enter Gerald's house while he is out", cost: 0, needs: ['B15'], why: 'You need to know whose house.',
      run(api) {
        delete api.S.done.house;
        api.modal('<h3>Dana stops you at the gate</h3><p>"Theo. If you go in there, everything we found walks out the door with him."</p>' +
          '<div class="row"><button class="btn" onclick="G.closeModal()">Step back</button><button class="btn primary" onclick="CASES.b.enterHouse()">Go in anyway (1 AP)</button></div>');
      } },
    { k: 'match', day: 6, type: 'custom', role: 'forensic', icon: '🔬', label: 'Lab: compare the discarded DNA', cost: 2, repeat: true, hideIf: ['B25'],
      needs: [{ any: ['B22', 'B23', 'B24'] }], why: 'You need a sample of his DNA first.',
      run(api) {
        if (api.has('B23')) {
          api.setFlag('legalDNA');
          api.addCard('B25');
          api.modal('<h3>The lab result</h3><p>The trash tissue gives a clean single profile.</p><p><b>It matches the 1984 kit at every marker.</b></p><button class="btn primary block" onclick="G.closeModal()">OK</button>');
        } else if (api.has('B24')) {
          api.setFlag('tainted');
          api.addCard('B25');
          api.modal('<h3>The lab result</h3><p>The toothbrush matches the 1984 kit. But it was taken from inside his house without a warrant. The file is marked <b>tainted</b>.</p><button class="btn primary block" onclick="G.closeModal()">OK</button>');
        } else {
          api.modal('<h3>The lab result</h3><p>The door handle swab is a mixture of at least three people. The lab says: <b>cannot confirm</b>. Not enough for an arrest.</p><button class="btn primary block" onclick="G.closeModal()">OK</button>');
        }
      } },
    // Day 7
    { k: 'gerald', day: 7, type: 'interview', iv: 'gerald', label: 'Interview Gerald Marsh', cost: 1, needs: ['D7'], why: 'He has not been arrested.' },
    { k: 'helen2', day: 7, type: 'interview', iv: 'helen2', label: 'Tell Helen Cho in person', cost: 1, out: true },
    { k: 'da', day: 7, type: 'custom', icon: '⚖️', label: 'Meeting with DA Ana Reyes (plea decision)', cost: 0, needs: ['D7'], why: 'There is no one in custody.',
      run() { delete window.CASES.b._skip; window.G.startCourt(); window.G.cAccuse('gerald'); window.G.pAccuse(); } }
  ],

  enterHouse() {
    const G = window.G;
    G.closeModal();
    const api = G.api();
    if (api.S.ap < 1) { G.toast('Not enough action points today.', 'warn'); return; }
    api.spendAP(1);
    api.S.done.house = true;
    api.setFlag('illegalEntry');
    api.addCard('B24');
    G.go('map');
  },

  places: {
    archive: { name: 'Bureau Archive (basement)', scene: 'archive', spots: [
      { n: 'HILLSIDE PROWLER box', x: 22, y: 46, card: 'B01', txt: 'Thirty-one thick folders, typed reports, hand-drawn maps.' },
      { n: 'COAST SHADOW box', x: 74, y: 46, card: 'B02', txt: 'Nine folders from two coast towns.' },
      { n: "Rosa's sticky notes", x: 46, y: 74, flag: 'sawNotes', txt: 'Yellow notes in neat handwriting, signed R.L.: "Watch the creek paths." / "He knows when the patrol cars change shift." / "Ask who works nights."' }
    ] }
  },

  ivs: {
    dana: { name: 'Dana Holt', role: 'Your mentor, 64', mood: 'Calm', open: 'Ask. I\'ve been waiting 45 years for someone to ask.',
      qs: [
        { q: 'Why do you think it\'s one man?', a: 'Same door, same flashlight, same little trophies. Different counties never compared notes.', gives: ['B03'] },
        { q: 'Why did nobody listen?', a: 'I was 22 and a woman. Rosa listened. Rosa got outvoted.' }
      ] },
    helen: { name: 'Helen Cho', role: 'Survivor of the Prowler, 66', mood: 'Composed', open: 'I wrote everything down in 1979. I can still recite it.',
      qs: [
        { q: 'What do you remember about that week?', a: 'Three phone calls. Nobody spoke. Then, that night, a flashlight in my eyes. He whispered. He was so calm.', gives: ['B04'] },
        { q: 'Was anything taken?', a: 'My grandmother\'s ring. Only that. He walked past my purse.', mood: 'Calm' }
      ] },
    ward: { name: 'Dennis Ward', role: '1980s tip line suspect, 70', mood: 'Hostile', open: 'You\'re from the Bureau. Of course you are.',
      qs: [
        { q: 'Mr. Ward, we\'re re-testing old samples.', a: 'Forty years too late. You people knocked on my door twice in 1985. I lost my job. My neighbours called me a monster for 40 years.', gives: ['B08'] },
        { q: 'Send Dennis Ward an official letter clearing him', showIf: ['B06'], a: '(Two days later) Ward calls the Bureau. He doesn\'t say thank you. He says: "My daughter read it out loud to me."', mood: 'Calm',
          run: (api) => { api.integrity(5); api.toast('Letter sent. +5 Scientific Integrity.', 'ded'); } }
      ],
      present: { B06: { a: '(He goes quiet.) Then write it down. Write that it wasn\'t me.', mood: 'Calm' } } },
    mei: { name: 'Mei Tan', role: 'Volunteer genetic genealogist', mood: 'Excited', open: 'You brought me a cold case? Oh, this is my favourite kind of Wednesday.',
      qs: [
        { q: 'How can a cousin lead to a suspect?', a: 'Everyone shares DNA with relatives. Find the cousins, build their family trees back to a shared ancestor, then build forward until you hit someone who fits.' },
        { q: 'Do users know police can search?', a: 'KinLink\'s rules say profiles can be used to identify remains and violent offenders. Most users never read that part.', gives: ['B10'] }
      ] },
    mei2: { name: 'Mei Tan', role: 'Volunteer genetic genealogist', mood: 'Excited', open: 'Stuck on the tree? Pull up a chair.',
      qs: [
        { q: 'Can you help with the family tree?', a: 'Here, I\'ll place three of the cousins for you. The rest is yours. Read the parents\' names carefully.', flag: 'treeHint' }
      ] },
    rosa: { name: 'Rosa Lin', role: 'Retired detective, 82', mood: 'Calm', open: '(She recognises your Bureau badge and smiles.) So Dana finally got her cold file reopened.',
      qs: [
        { q: 'What do you remember about the Prowler?', gives: ['B19'],
          a: (api) => (api.flag('sawNotes') ? 'Dana still keeps my notes? Good girl. ' : '') + 'The Prowler always got away along the creek behind Halden Mall. I always thought it was someone who knew those back lots at night. A cleaner. A guard.' }
      ] },
    linda: { name: 'Linda Marsh', role: "Gerald's ex-wife, 72", mood: 'Guarded', open: 'Gerald? I haven\'t spoken to him in thirty years. Why?',
      qs: [
        { q: 'Why did you move south in 1982?', a: 'He wanted a fresh start. He was fired from the mall. He said the coast would be quieter.', gives: ['B20'] },
        { q: 'What did Gerald do at night?', a: 'He went jogging. For years, even in the rain. After his back injury in 1988, he never went out again.', gives: ['B20'] }
      ],
      present: { B02: { a: '(She reads the dates, then puts the paper down.) He stopped going out in 1988. That\'s when these stop.', mood: 'Nervous' } } },
    frank: { name: 'Frank Marsh', role: "Gerald's brother, 70 (video call)", mood: 'Guarded', open: 'You want to talk about Gerald? Make it quick.',
      qs: [
        { q: 'What is your brother like?', a: 'We haven\'t talked since Mum\'s funeral. He had a temper you couldn\'t see coming. Quiet, then gone.', gives: ['B21'] },
        { q: 'Where were you in the late seventies and eighties?', a: 'On rigs. North Sea, then the Gulf. Fourteen years. I came home twice a year, if that.' }
      ] },
    gerald: { name: 'Gerald Marsh', role: 'Retired security guard, 74', mood: 'Flat', open: '(He folds his hands on the table and waits.)',
      noReact: '(He looks at it without interest.)',
      qs: [
        { q: 'Do you know why you\'re here?', a: 'You found something. I\'m old, not stupid.' }
      ],
      present: {
        B15: { a: 'Night work suited me. Nobody looks at the guard.', gives: ['B26'] },
        B25: { a: '(Long silence.) I want a lawyer now.', end: true }
      } },
    helen2: { name: 'Helen Cho', role: 'Survivor of the Prowler, 66', mood: 'Composed', open: '(She opens the door before you knock.) You found him.',
      qs: [
        { q: 'We made an arrest this morning.', a: 'For 45 years I checked the back door twice every night. Tonight I\'ll check it once.', gives: ['B27'], mood: 'Calm' }
      ] }
  },

  minis: {
    pattern: { type: 'sort', kind: 'RECORDS', title: 'Pattern sort', tries: 3,
      prompt: 'Sort each behaviour: does it appear in the north (Prowler) files, the south (Shadow) files, both, or neither?',
      info: '<p class="small"><b>Prowler (north):</b> hang-up calls before, back sliding door, flashlight, small keepsake taken, escape along creeks.<br><b>Shadow (south):</b> hang-up calls reported by neighbours, back sliding door, flashlight, keepsakes missing, footprints toward drainage canals.</p>',
      buckets: ['North only', 'South only', 'Both', 'Neither'],
      items: [
        { t: 'Hang-up phone calls before', b: 2 }, { t: 'Entry by the back sliding door', b: 2 }, { t: 'Flashlight in the eyes', b: 2 },
        { t: 'A small keepsake taken', b: 2 }, { t: 'Escape along water (creek or canal)', b: 2 },
        { t: 'Daytime entry', b: 3 }, { t: 'Forced front door', b: 3 }, { t: 'Car seen at the scene', b: 3 },
        { t: 'Cash stolen', b: 3 }, { t: 'Dog attacked', b: 3 }
      ],
      hint: 'Read both summaries above line by line. Five behaviours appear in both files.', hintFill: true,
      ded: 'D1', winText: 'Five behaviours appear in both regions. Same signature, north and south. Dana: "Told you."',
      reveal: 'Both: hang-up calls, back sliding door, flashlight, keepsake, escape by water. The other five are in neither file.' },
    dnaNS: { type: 'sort', kind: 'LAB · DNA', title: 'DNA marker compare: north vs south', tries: 3,
      prompt: 'Two numbers per marker. Mark each row Match or No match.',
      buckets: ['Match', 'No match'],
      items: [
        { t: 'D3S1358 · North 15, 17 · South 15, 17', b: 0 }, { t: 'vWA · North 16, 18 · South 16, 18', b: 0 },
        { t: 'FGA · North 21, 24 · South 21, 24', b: 0 }, { t: 'D8S1179 · North 13, 14 · South 13, 14', b: 0 },
        { t: 'D21S11 · North 29, 30 · South 29, 30', b: 0 }, { t: 'D18S51 · North 14, 17 · South 14, 17', b: 0 },
        { t: 'D5S818 · North 11, 12 · South 11, 12', b: 0 }, { t: 'D13S317 · North 9, 11 · South 9, 11', b: 0 }
      ],
      gives: ['B05'], winText: 'All 8 markers match. The Hillside Prowler and the Coast Shadow are one man.' },
    dnaWard: { type: 'sort', kind: 'LAB · DNA', title: "DNA marker compare: offender vs Dennis Ward", tries: 3,
      prompt: 'Compare the offender profile with Dennis Ward\'s 1985 blood sample. Mark each row.',
      buckets: ['Match', 'No match'],
      items: [
        { t: 'D3S1358 · Offender 15, 17 · Ward 15, 16', b: 1 }, { t: 'vWA · Offender 16, 18 · Ward 16, 18', b: 0 },
        { t: 'FGA · Offender 21, 24 · Ward 22, 24', b: 1 }, { t: 'D8S1179 · Offender 13, 14 · Ward 12, 14', b: 1 },
        { t: 'D21S11 · Offender 29, 30 · Ward 29, 30', b: 0 }, { t: 'D18S51 · Offender 14, 17 · Ward 13, 17', b: 1 },
        { t: 'D5S818 · Offender 11, 12 · Ward 11, 13', b: 1 }, { t: 'D13S317 · Offender 9, 11 · Ward 9, 11', b: 0 }
      ],
      gives: ['B06'], winText: 'Ward differs at 5 of 8 markers. Sharing some markers is normal; one clear mismatch is enough to exclude. He is not the offender.' },
    freezer: { type: 'choice', kind: 'CORONER · FREEZER', title: 'Evidence freezer', wrongCost: 1,
      prompt: 'Dr. Okafor\'s old freezer drawer holds six boxes. Read the labels. Which sample can still be used?',
      options: [
        { t: 'Box 80-044 · "Used for 2003 test"', fb: 'Lab rejects sample: it was used up in 2003.' },
        { t: 'Box 84-117 · Hayes case · "Duplicate. Do not use until science catches up." · sealed · −80°C', ok: true },
        { t: 'Box 82-019 · "Thawed 1999 power cut"', fb: 'Lab rejects sample: it thawed in 1999.' },
        { t: 'Box 86-203 · label missing', fb: 'Lab rejects sample: no chain of custody without a label.' },
        { t: 'Box 81-076 · "Contaminated, see note"', fb: 'Lab rejects sample: contaminated.' },
        { t: 'Box 85-150 · "Sample consumed"', fb: 'Lab rejects sample: nothing left.' }
      ],
      gives: ['B09'], ded: 'D4', winText: 'Box 84-117: sealed, never thawed, kept at minus 80°C for forty years. The only sample usable for genealogy.' },
    relationship: { type: 'sort', kind: 'KINLINK', title: 'Relationship estimate', tries: 3,
      prompt: 'KinLink found distant matches. Use the shared DNA (cM) to place each one in a relationship band.',
      info: '<p class="small">200 to 400 cM: second cousin · 75 to 200: third cousin · 20 to 75: fourth cousin · under 20: too distant to use.</p>',
      buckets: ['2nd cousin', '3rd cousin', '4th cousin', 'Too distant'],
      items: [
        { t: 'Karen Whitlow · 142 cM', b: 1 }, { t: 'Owen Bright · 88 cM', b: 1 },
        { t: 'Lucy Fenn · 61 cM', b: 2 }, { t: 'Sam Ruiz · 9 cM', b: 3 }
      ],
      winText: 'Two third cousins and a fourth cousin. Sam Ruiz is too distant to use. Now find the ancestors they share.' },
    tree: { type: 'sort', kind: 'FAMILY TREE', title: 'Family tree builder', tries: 3,
      prompt: 'Top of the tree: Josiah and Mary Marsh, married 1852. Their four children are the branches. Read each record and place the person under the right branch. Decoys fit nowhere.',
      info: '<p class="small"><b>Josiah + Mary Marsh (1852)</b> → children: Thomas Marsh (1854) · Eliza Marsh Ellis (1855) · William Marsh (1857) · Anne Marsh Hale (1860)</p>',
      buckets: ['Thomas', 'Eliza', 'William', 'Anne', 'Decoy'],
      items: [
        { t: '<b>Karen Whitlow</b> (1962) <span class="tag">MATCH 142 cM</span><br><small>Father Daniel Whitlow (1935). His mother: Ruth Marsh Whitlow (1910), daughter of Albert Marsh (1882), son of Thomas.</small>', b: 0 },
        { t: '<b>Owen Bright</b> (1955) <span class="tag">MATCH 88 cM</span><br><small>Mother June Ellis Bright (1925), daughter of George Ellis (1884), son of Eliza.</small>', b: 1 },
        { t: '<b>Raymond Ellis</b> (1952)<br><small>Father Arthur Ellis (1922), son of George Ellis (1884).</small>', b: 1 },
        { t: '<b>Gerald Marsh</b> (1950)<br><small>Father Harold Marsh (1920), son of Edward Marsh (1890), son of William.</small>', b: 2 },
        { t: '<b>Frank Marsh</b> (1954)<br><small>Gerald\'s younger brother. Same parents.</small>', b: 2 },
        { t: '<b>Victor Hale</b> (1949)<br><small>Father Leonard Hale (1924), son of Samuel Hale (1890), son of Anne.</small>', b: 3 },
        { t: '<b>Lucy Fenn</b> (1980) <span class="tag">MATCH 61 cM</span><br><small>Mother Marion Hale Fenn (1951), Victor Hale\'s sister.</small>', b: 3 },
        { t: '<b>Josiah Marsh</b><br><small>Born 1890, another state. No parents listed.</small>', b: 4 },
        { t: '<b>"Gerold Marsch"</b><br><small>Misspelled 1900 census entry. No family listed.</small>', b: 4 }
      ],
      prefill: (api) => api.flag('treeHint') ? { 0: 0, 1: 1, 6: 3 } : {},
      hint: 'Follow each person\'s parents upward until you reach one of the four children.', hintFill: true,
      ded: 'D5', winText: 'Every match leads back to Josiah and Mary Marsh. Now build forward: which living men could it be?',
      reveal: 'Thomas: Karen Whitlow. Eliza: Owen Bright, Raymond Ellis. William: Gerald and Frank Marsh. Anne: Victor Hale, Lucy Fenn. The two Josiah/Gerold entries are decoys.' },
    filter: { type: 'multi', kind: 'FILTER BOARD', title: 'Filter board', tries: 4,
      prompt: 'The tree holds about 200 people. Choose the filters that describe the offender in 1978 to 1988.',
      items: [
        { t: 'Male', ok: true }, { t: 'Female', ok: false },
        { t: 'Born 1945 to 1956', ok: true }, { t: 'Born 1960 to 1980', ok: false },
        { t: 'Lived in Halden Valley', ok: true }, { t: 'Has a criminal record', ok: false }
      ],
      fbFn(sel) {
        const n = sel.filter(Boolean).length;
        if (sel[1] || sel[3] || sel[5]) return 'That filter shows 0 people, or rules out the wrong ones. The offender has no record in any database.';
        if (n < 3) return 'Too wide a filter: it still shows 9 people.';
        return null;
      },
      gives: ['B14'], winText: 'Four living men fit: Gerald Marsh, Frank Marsh, Raymond Ellis and Victor Hale.' }
  },

  timeline: [
    { d: '1978–1981', t: 'Hillside Prowler: 31 cases, Maple Ridge and Carrow.', needs: ['B01'] },
    { d: '1979', t: 'Helen Cho attacked; her grandmother\'s ring taken.', needs: ['B04'] },
    { d: '1982', t: 'Dana\'s memo: the Prowler stops as the Shadow starts. "No action."', needs: ['B03'] },
    { d: '1982–1988', t: 'Coast Shadow: 9 killings, Port Selene and Bayview.', needs: ['B02'] },
    { d: '1984', t: 'Dr. Okafor freezes a duplicate kit from the Hayes case.', needs: ['B09'] },
    { d: '1985', t: 'Dennis Ward questioned twice.', needs: ['R1'] },
    { d: '1976–1981', t: 'Gerald Marsh: night security, Halden Mall.', needs: ['B15'] },
    { d: '1982–1995', t: 'Gerald Marsh: night security, Port Selene Marina.', needs: ['B15'] },
    { d: '1988', t: 'Gerald\'s back injury; he stops going out at night.', needs: ['B20'] },
    { d: 'Mar 9, 2024', t: 'Discarded DNA matches the 1984 kit.', needs: ['B25'] }
  ],
  people: [
    { n: 'Theo Barker', role: 'You', needs: [] },
    { n: 'Dana Holt', role: 'Your mentor', needs: [] },
    { n: 'Helen Cho', role: 'Prowler survivor', group: 'Witness', needs: ['B04'] },
    { n: 'Dennis Ward', role: 'Old tip line suspect', group: 'Suspect', needs: ['R1'] },
    { n: 'Dr. Ruth Okafor', role: 'Retired coroner', group: 'Expert', needs: ['B09'] },
    { n: 'Mei Tan', role: 'Genetic genealogist', group: 'Expert', needs: [{ any: ['B10', 'f:treeHint'] }] },
    { n: 'Karen Whitlow', role: 'KinLink match', group: 'Relative', needs: ['B12'] },
    { n: 'Owen Bright', role: 'KinLink match', group: 'Relative', needs: ['B12'] },
    { n: 'Lucy Fenn', role: 'KinLink match', group: 'Relative', needs: ['B12'] },
    { n: 'Gerald Marsh', role: 'Retired security guard', group: 'Candidate', needs: ['B14'] },
    { n: 'Frank Marsh', role: "Gerald's brother", group: 'Candidate', needs: ['B14'] },
    { n: 'Raymond Ellis', role: 'Distant cousin', group: 'Candidate', needs: ['B14'] },
    { n: 'Victor Hale', role: 'Distant cousin', group: 'Candidate', needs: ['B14'] },
    { n: 'Rosa Lin', role: 'Retired detective', group: 'Investigator', needs: [{ any: ['B19', 'f:sawNotes'] }] },
    { n: 'Linda Marsh', role: "Gerald's ex-wife", group: 'Witness', needs: ['B20'] },
    { n: 'DA Ana Reyes', role: 'Prosecutor', group: 'Court', needs: ['D7'] }
  ],

  pressure: {
    3: { txt: 'A true-crime podcast claims the Coast Shadow died in 1990. The Bureau chief wants the file closed by Friday.',
      a: { t: 'Give the chief a briefing (−1 AP today)', fx: (api) => api.spendAP(1) },
      b: { t: 'Ignore it and keep working (−10 Integrity: you skip the paperwork)', fx: (api) => api.integrity(-10) } },
    6: { txt: 'A reporter is parked on Oak Hollow Lane. If Gerald notices, he may stop putting his trash out.',
      a: { t: 'Ask the reporter to leave (−1 AP today)', fx: (api) => api.spendAP(1) },
      b: { t: 'Risk it', fx: () => {} } }
  },

  /* ---------------- plea ---------------- */
  plea: {
    title: 'Office of DA Ana Reyes',
    da: 'DA Ana Reyes',
    accuseText: 'Who do you want arrested?',
    offer: 'His lawyer called at 9. He\'ll plead guilty to all 9 killings and admit the 31 Prowler attacks, which are too old to charge, in exchange for life without parole. No trial.',
    facts: [
      'The youngest survivor is 62; the oldest witness is 91.',
      'A full trial would take two to three years.',
      'Halden has a moratorium on executions.'
    ],
    buildText: 'Pick the 4 cards the DA should list in the plea statement. The strongest, most scientific cards make the plea airtight.',
    statements(api) {
      return [
        { who: 'Helen Cho', text: api.has('B27') ? 'For 45 years I checked the back door twice every night. Tonight I\'ll check it once.' : 'I checked the back door every night for 45 years. I want him to know that.' },
        { who: 'Michael Hayes, son of the 1984 victims', text: 'I was nine. I\'m forty-nine. Someone finally said their names in a courtroom.' },
        { who: 'A Prowler survivor (anonymous)', text: 'You took a ring from my house. You don\'t get to take the rest of my life.' }
      ];
    },
    vote: {
      title: 'One last question',
      q: 'KinLink users found out police searched their DNA. Many deleted their profiles. Should police be allowed to search public DNA sites?',
      options: ['Yes, for violent crimes only', 'Only if users opt in', 'Never'],
      sides: [
        'For: genealogy has named offenders and unknown remains that no other method could.',
        'Against: your DNA also describes relatives who never agreed to be searched.'
      ]
    }
  },
  pleaAccuse(api, ct) {
    if (ct.accused !== 'gerald') { api.endWith('E4', { stamp: 'WRONG MAN' }); return; }
    if (!api.proven('D7')) {
      if (api.S.day < 7) {
        api.go('map');
        api.modal('<h3>Dana shakes her head</h3><p>"It\'s him on paper. Paper isn\'t enough. Get me his DNA, and get it legally."</p><button class="btn primary block" onclick="G.closeModal()">OK</button>');
        return;
      }
      api.endWith('E5', { stamp: 'NO ARREST' });
      return;
    }
    if (api.flag('tainted') && !api.flag('legalDNA')) { api.endWith('E3', { stamp: 'EVIDENCE SUPPRESSED' }); return; }
    ct.step = 'offer';
  },
  pleaBuilt(api, ct) { ct.step = 'statements'; ct.stIdx = 0; },
  pleaFinish(api, ct) {
    const val = { H: 25, M: 15, L: 8, C: 5, R: 5, X: 0 };
    const rel = {};
    ct.cards.forEach((id) => { rel[id] = api.relOf(id); });
    let strength = ct.cards.reduce((s, id) => s + (val[rel[id]] || 0), 0) + 5 * api.S.deds.filter((d) => d !== 'D7').length;
    strength = Math.min(100, strength);
    let integrity = 100 + api.S.intAdj - (api.flag('illegalEntry') ? 40 : 0) - 10 * api.S.miniFails;
    integrity = Math.max(0, Math.min(100, integrity));
    const notes = [];
    if (api.flag('illegalEntry')) notes.push('Attempting an illegal entry cost 40 Integrity, even though the case held.');
    api.finish({
      ending: ct.choice === 'plea' ? 'E1' : 'E2', strength, integrity, cards: ct.cards, rel, notes,
      stamp: 'GUILTY', verdictLine: ct.choice === 'plea' ? 'Gerald Marsh pleads guilty to all counts.' : 'Two years later, the jury returns.'
    });
  },

  endings: {
    E1: { name: 'Closure', win: true, txt: 'Gerald Marsh is sentenced to life without parole that week.\nFinal scene: Dana\'s retirement day. She places the Cold File next to Rosa\'s 1975 box in the archive and switches off the light.' },
    E2: { name: 'The long road', win: true, txt: 'Two years later: guilty on all counts.\nA caption notes that two survivors died before the verdict. Dana watches from the public gallery, retired.' },
    E3: { name: 'Thrown out', win: false, retry: 6, txt: 'Gerald\'s lawyer moves to suppress the toothbrush. The judge agrees. Gerald goes home.\nDana: "We had him, Theo."' },
    E4: { name: 'Wrong man', win: false, retry: 5, txt: 'A public apology. Dennis Ward\'s name in the paper again.\nThe real offender reads the same paper.' },
    E5: { name: 'Not enough', win: false, retry: 6, txt: 'Without a clean DNA match, there is no arrest.\nDana retires with the file still open. Last shot: the boxes back on the shelf.' }
  },

  real: {
    title: 'The Golden State Killer investigation, 1974 to 2020',
    facts: [
      'In 2001, DNA linked the "East Area Rapist" and the "Original Night Stalker": one offender, two nicknames.',
      'A duplicate evidence kit, frozen by a Ventura County pathologist in 1980, provided the sample used decades later.',
      'Investigators uploaded the profile to genealogy sites, found distant cousins, and traced ancestors back to the early 1800s.',
      'In April 2018 officers collected DNA from Joseph DeAngelo\'s car door handle and from a tissue in his trash. He was arrested on April 24, 2018.',
      'He pleaded guilty in June 2020 and was sentenced to life without parole in August 2020. GEDmatch changed its rules to opt-in for police searches in 2019.'
    ],
    lesson: 'DNA only names someone if there is a database to search, and genetic genealogy searches people who never agreed to it. Science and ethics move together.',
    note: 'No real victims are depicted in this game. All names, places and characters are fictional; the culprit\'s job was changed on purpose.',
    sources: [
      { n: 'Wikipedia: Joseph James DeAngelo', u: 'https://en.wikipedia.org/wiki/Joseph_James_DeAngelo' },
      { n: 'Wikipedia: GEDmatch', u: 'https://en.wikipedia.org/wiki/GEDmatch' },
      { n: 'US DOJ interim policy on forensic genetic genealogy (2019)', u: 'https://www.justice.gov/olp/page/file/1204386/download' }
    ]
  }
};
