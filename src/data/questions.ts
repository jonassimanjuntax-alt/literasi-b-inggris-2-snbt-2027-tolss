import { QuestionItem, StimulusGroup } from '../types/quiz';

export const COVER_MOTIVATION =
  'Your future is brighter than your browser screen at midnight—siapkan fokus terbaikmu untuk SNBT 2027!';

export const RESULTS_MOTIVATION =
  'Belajar sekarang, healing tenang setelah pengumuman SNBT! Score is just feedback, mindset is your superpower.';

export const STIMULUS_GROUPS: StimulusGroup[] = [
  {
    id: 'group-1',
    groupNumber: 1,
    title: 'Forum Diskusi: Digital Minimalism',
    subtitle: 'Tabel utas forum daring untuk soal nomor 1–5',
    type: 'forum-table',
    questionNumbers: [1, 2, 3, 4, 5],
    forumEntries: [
      {
        id: 'op-martin',
        author: 'Martin',
        date: 'January 12, 2026',
        role: 'op',
        body: 'Which digital-minimalism habits actually helped you reclaim your focus?',
      },
      {
        id: 'reply-hannah',
        author: 'Hannah',
        date: 'January 12, 2026',
        role: 'reply',
        body: 'Switch your phone display to grayscale after sunset instead of scrolling through vibrant icons. Check messages in two fixed windows a day rather than reacting to every notification chime. Leave your charger on a desk outside the bedroom so your phone is not the first thing you grab at dawn. I could share a longer routine, but those three adjustments already freed up hours of quiet reading for me.',
      },
      {
        id: 'reply-nadia',
        author: 'Nadia',
        date: 'February 3, 2026',
        role: 'reply',
        body: 'Always pause for five seconds and ask yourself this before launching any app: “Am I opening this for a real purpose, or am I just escaping a demanding task?”',
      },
      {
        id: 'reply-gareth',
        author: 'Gareth',
        date: 'March 8, 2026',
        role: 'reply',
        body: 'Do you realize what is truly embarrassing? Reaching middle age with zero savings because you spent your youth chasing weekend cafés and trendy sneakers. Learn to invest aggressively while you are young and build a solid retirement nest egg.',
      },
      {
        id: 'reply-claire',
        author: 'Claire',
        date: 'February 14, 2026',
        role: 'reply',
        body: 'Many people assume digital minimalism means rejecting modern technology altogether or acting anti-social. That sounds dramatic, yet in reality it is about deliberate choice, not stubborn refusal. Keeping useful tools is far smarter than deleting everything blindly. For instance, I rely on cloud documents, transit maps, and team chats every workday, and I still use my three-year-old laptop because it runs smoothly without distracting feeds.',
      },
      {
        id: 'reply-trevor',
        author: 'Trevor',
        date: 'January 19, 2026',
        role: 'reply',
        body: 'Digital minimalism means different things to different people. To me, it comes down to practicing deliberate temperance—keeping only tools that simplify life and stripping away digital clutter that steals attention. I have carried this habit to a point some friends consider extreme: I do not keep any recreational apps on my phone at all.',
        highlightedWord: 'temperance',
      },
    ],
  },
  {
    id: 'group-2',
    groupNumber: 2,
    title: 'Paired Texts: Musical Improvisation & The Brain',
    subtitle: 'Dua bacaan akademis berpasangan untuk soal nomor 6–12',
    type: 'paired-passages',
    questionNumbers: [6, 7, 8, 9, 10, 11, 12],
    passages: [
      {
        label: 'Text 1',
        paragraphs: [
          'Attentional absorption—a focused mental state achieved by quieting habitual self-monitoring—is essential for jazz musicians who seek to compose and perform spontaneous solos. Such focused absorption plays a vital role in interpreting musical cues and reacting smoothly to fellow performers. Deep immersion in an improvised melody depends heavily on how a musician approaches real-time phrasing and listening. This creative process involves balancing harmonic structure, rhythmic anticipation, emotional nuance, and collective groove—elements that extend far beyond the printed chord chart. In other words, for seasoned improvisers, inventing music on the spot engages an intricate network of attentional absorption across several brain regions, including the medial prefrontal cortex and sensorimotor integration areas.',
          'The dorsolateral prefrontal cortex normally governs conscious self-evaluation, error checking, and rule-based planning. According to neuroimaging research, quieting this internal critic while sustaining musical awareness forms a deeply integrated neural state. Studies show that shifting attention away from rigid self-scrutiny reshapes how performers perceive time and motor feedback. When trained improvisers invent original phrases rather than reproducing memorized notation, regions responsible for harsh self-judgment become markedly less active, whereas associative pathways linked to spontaneous expression light up. This contrast strongly suggests that creative improvisation involves the deliberate suppression of habitual self-monitoring.',
        ],
      },
      {
        label: 'Text 2',
        paragraphs: [
          'During ensemble improvisation training, musicians must learn to quiet their routine self-monitoring in order to respond instinctively to evolving harmonies. This suggests that spontaneous musical practice may meaningfully alter core attentional mechanisms inside the human brain. Researchers in this field study collaborated with the Northbridge Chamber Collective to design and deliver interactive rhythm workshops for visually impaired student musicians and their families. They developed a sequence of tactile tempo exercises, known as the Pulse Bridge Method.',
          'The research team deployed portable electroencephalography (EEG) caps alongside wrist-mounted physiological sensors. These instruments were first introduced at Sheffield’s Institute of Neural Engineering. Both devices were used to evaluate the brain activity of trained musicians as they rehearsed passages from George Gershwin’s An American in Paris.',
          'The findings revealed that when the musicians heard a sudden off-beat chime during active improvisation, their error-monitoring spike in the anterior cingulate cortex was noticeably muted. The exact same response pattern was recorded consistently across eight performers who were tested during repeated rehearsal sessions over two weeks. By contrast, when the same musicians sight-read a fixed score without improvising, their brains reacted sharply to the unexpected chime.',
          'According to the lead researcher, this project marks the first time neuroscientists have successfully captured synchronized attentional shifts in ensemble musicians performing live outside a laboratory. We hope that this study will clarify how improvisational training reshapes neural timing and build lasting partnerships between neuroscientists and conservatory educators.',
        ],
      },
    ],
  },
  {
    id: 'group-3',
    groupNumber: 3,
    title: 'Paired Texts: Adaptive Micro-Learning Platforms',
    subtitle: 'Dua bacaan akademis berpasangan untuk soal nomor 13–20',
    type: 'paired-passages',
    questionNumbers: [13, 14, 15, 16, 17, 18, 19, 20],
    passages: [
      {
        label: 'Text 1',
        paragraphs: [
          'Adaptive micro-learning is a form of digital education that uses mobile platforms—such as flashcard hubs, spaced-repetition tools, and short quiz apps—to deliver focused lessons rapidly, sustain active learner engagement, and strengthen academic readiness.',
          'By combining diverse learning-analytics sources, educators can personalize study pathways and present customized drills tailored to each learner’s pace and study habits. Through interactive apps, teachers often observe higher participation and timely feedback. Adaptive micro-learning platforms are also budget-friendly, offering institutions the potential for strong learning outcomes without excessive cost.',
          'Adaptive micro-learning is essential if you want to reach diverse student groups quickly. More and more schools, including top-performing academies and independent study networks, rely on mobile learning to connect with new cohorts. To keep pace with modern educational demands, institutions must understand how these platforms operate and how they benefit learners.',
          'Because both mobile technology and instructional design are constantly evolving, there are numerous strategies for deploying micro-learning across digital classrooms. Educators can select formats suited to their specific subject matter and student profile.',
          'When evaluating micro-learning options, such as which platform to adopt, remember that every tool attracts its own learning community. That means you must first identify who your learners are. If your school is already active on digital platforms, focus on the tools that deliver measurable mastery and organize modules interactively for maximum retention.',
        ],
      },
      {
        label: 'Text 2',
        paragraphs: [
          'How effective are adaptive micro-learning apps? Today, mobile study apps represent just one of many ways to support students—alongside printed textbooks, recorded lectures, study groups, educational podcasts, and intensive workshops—at a modest expense. In the landscape of educational technology, learning resources are more fragmented than ever before. Just how impactful are micro-learning apps? Roughly 31% of active app learners report preferring inexpensive study plans over lengthy premium courses.',
          'Clearly, mobile apps are not the only pathway for students to master difficult subjects. Most learners still combine digital tools with traditional study materials. Nonetheless, with countless learning apps crowding students’ screens, sustaining genuine curiosity is the key.',
          'How, then, can educators optimize a micro-learning program to inspire and retain students? Drawing on a recent digital-education report, researchers analyzed active user demographics. Worldwide, 29% of app users report opening micro-learning platforms primarily to review difficult concepts before exams. Secondary-school and university students account for 71% of those users, which is hardly surprising since young learners are among the heaviest mobile readers globally. Unlike older working professionals, teenagers typically complete focused sessions totaling under 25 minutes per day across multiple platforms. Three priorities stand out for designers: sharpening instructional clarity, making navigation frictionless, and using short lessons to reinforce foundational understanding.',
        ],
      },
    ],
  },
];

export const QUESTIONS: QuestionItem[] = [
  // GROUP 1: FORUM DISCUSSION TABLE (Q1–Q5)
  {
    id: 1,
    groupId: 'group-1',
    competency: 'Specific Information',
    difficultyLabel: 'Dasar',
    prompt:
      'Who explicitly suggests practicing digital minimalism by refusing to keep any recreational apps?',
    options: [
      { key: 'A', text: 'Hannah' },
      { key: 'B', text: 'Nadia' },
      { key: 'C', text: 'Gareth' },
      { key: 'D', text: 'Claire' },
      { key: 'E', text: 'Trevor' },
    ],
    correctAnswer: 'E',
    irt: { a: 1.15, b: -1.1, c: 0.2 },
    explanation: {
      formal:
        'Pertanyaan ini meminta kita mengidentifikasi siapa peserta forum yang secara eksplisit menyarankan penerapan digital minimalism dengan menolak menyimpan aplikasi hiburan (recreational apps). Berdasarkan tabel forum, Trevor menyatakan di kalimat terakhirnya: "I do not keep any recreational apps on my phone at all." Sementara Hannah membahas mode grayscale, jadwal cek pesan, dan posisi charger; Nadia menyarankan bertanya pada diri sendiri sebelum membuka aplikasi; Gareth membahas tabungan pensiun; dan Claire menjelaskan pemilihan alat digital yang bermanfaat.',
      fastStrategy:
        'Pindai kata kunci "recreational apps" atau makna serupa ("no apps / refuse to keep") langsung di kolom komentar. Mata akan langsung berhenti di baris terakhir milik Trevor. Hemat waktu—tidak perlu membaca ulang semua komentar dari awal!',
      snbtTip:
        'Untuk soal tipe "Who explicitly suggests...", pastikan bukti katanya tersurat langsung dalam teks, bukan hasil tafsir bebas. Cek kalimat terakhir setiap komentator karena kesimpulan ekstrem biasanya diletakkan di akhir.',
    },
    motivation:
      'Jangan takut membaca tabel panjang—takutlah kalau kamu lupa bedain fakta tersurat dan opini!',
  },
  {
    id: 2,
    groupId: 'group-1',
    competency: 'Vocabulary in Context',
    difficultyLabel: 'Menengah',
    prompt: 'The word “temperance” in Trevor’s post is closest in meaning to ...',
    options: [
      { key: 'A', text: 'secrecy' },
      { key: 'B', text: 'ambition' },
      { key: 'C', text: 'moderation' },
      { key: 'D', text: 'rigidity' },
      { key: 'E', text: 'indifference' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.35, b: 0.15, c: 0.2 },
    explanation: {
      formal:
        'Soal menanyakan sinonim terdekat kata "temperance" sesuai konteks komentar Trevor: "practicing deliberate temperance—keeping only tools that simplify life and stripping away digital clutter that steals attention." Petunjuk setelah tanda pisah (em-dash) menjelaskan bahwa makna yang dimaksud adalah pengendalian diri atau sikap secukupnya dalam menggunakan sesuatu. Dalam bahasa Inggris, "moderation" (sikap moderat/terkendali, tidak berlebihan) paling tepat menggambarkan definisi tersebut. Opsi lain melenceng: secrecy (kerahasiaan), ambition (ambisi), rigidity (kekakuan), dan indifference (ketidakpedulian).',
      fastStrategy:
        'Langsung baca frase setelah tanda pisah (—) karena penulis sering memberi definisi gratis di sana! Frase "keeping only tools that simplify life" langsung menunjuk ke arti "cukup dan terkendali" → pilih moderation.',
      snbtTip:
        'Jangan menebak arti kosakata sulit secara terisolasi. Substitusikan setiap opsi ke dalam kalimat asli dan pilih yang paling menjaga alur logika kalimat.',
    },
    motivation:
      'Even tricky vocabulary surrenders when you interrogate its neighboring words!',
  },
  {
    id: 3,
    groupId: 'group-1',
    competency: 'Critical Reasoning',
    difficultyLabel: 'Dasar',
    prompt: 'Who posted the least relevant answer to Martin’s question?',
    options: [
      { key: 'A', text: 'Hannah' },
      { key: 'B', text: 'Nadia' },
      { key: 'C', text: 'Gareth' },
      { key: 'D', text: 'Claire' },
      { key: 'E', text: 'Trevor' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.1, b: -0.95, c: 0.2 },
    explanation: {
      formal:
        'Pertanyaan Martin berfokus pada kebiasaan digital minimalism untuk memulihkan fokus ("digital-minimalism habits actually helped you reclaim your focus"). Keempat penanggap—Hannah, Nadia, Claire, dan Trevor—semuanya membahas kebiasaan atau prinsip terkait penggunaan perangkat digital dan aplikasi. Sebaliknya, Gareth justru mengomel tentang tidak adanya tabungan di usia paruh baya akibat gaya hidup kafe dan sepatu tren, lalu menasihati agar berinvestasi untuk dana pensiun. Topik ini sama sekali keluar jalur (off-topic) dari pertanyaan utama Martin.',
      fastStrategy:
        'Cek "benang merah topik": Martin nanya soal gadget & fokus. Scan tiap balasan untuk mencari siapa yang tidak menyebut HP, layar, aplikasi, atau teknologi sama sekali. Boom—Gareth langsung ketahuan!',
      snbtTip:
        'Soal "least relevant" selalu punya satu penanggap yang topiknya melompat ke ranah lain (misalnya dari teknologi ke keuangan pribadi). Waspadai nada emosional sebagai pengalih perhatian.',
    },
    motivation:
      'Stay on topic seperti jawaban yang benar—jangan jadi Gareth yang nyasar ke dana pensiun!',
  },
  {
    id: 4,
    groupId: 'group-1',
    competency: 'Inference & Evidence',
    difficultyLabel: 'Menengah',
    prompt:
      'Who disapproved of the idea that digital minimalism means rejecting technology altogether by giving evidence?',
    options: [
      { key: 'A', text: 'Hannah' },
      { key: 'B', text: 'Nadia' },
      { key: 'C', text: 'Gareth' },
      { key: 'D', text: 'Claire' },
      { key: 'E', text: 'Trevor' },
    ],
    correctAnswer: 'D',
    irt: { a: 1.3, b: -0.1, c: 0.2 },
    explanation: {
      formal:
        'Soal meminta kita menemukan penanggap yang menyangkal anggapan bahwa digital minimalism berarti menolak teknologi sepenuhnya, sekaligus menyertakan bukti konkret. Claire secara langsung membuka komentarnya dengan menyebut asumsi keliru tersebut ("Many people assume digital minimalism means rejecting modern technology altogether..."), kemudian membantahnya dengan prinsip pilihan sadar dan bukti pengalaman pribadi: "For instance, I rely on cloud documents, transit maps, and team chats every workday, and I still use my three-year-old laptop..."',
      fastStrategy:
        'Cari penanda contoh bukti seperti "For instance," atau "For example,"! Di tabel forum, hanya Claire yang membantah mitos lalu membuktikan argumennya dengan fakta kerja sehari-hari.',
      snbtTip:
        'Ketika soal menyebut "by giving evidence", langsung berburu discourse markers pemberi bukti: for instance, for example, in fact, such as.',
    },
    motivation:
      'Opini boleh kuat, tapi bukti yang bikin argumen menang—just like your SNBT prep!',
  },
  {
    id: 5,
    groupId: 'group-1',
    competency: 'Tone and Attitude',
    difficultyLabel: 'Menengah',
    prompt:
      'What is the tone of the thread regarding practical digital-minimalism habits?',
    options: [
      { key: 'A', text: 'Supportive' },
      { key: 'B', text: 'Apathetic' },
      { key: 'C', text: 'Sentimental' },
      { key: 'D', text: 'Condescending' },
      { key: 'E', text: 'Complacent' },
    ],
    correctAnswer: 'A',
    irt: { a: 1.25, b: 0.25, c: 0.2 },
    explanation: {
      formal:
        'Tone keseluruhan utas dinilai dari kecenderungan mayoritas kontributor. Dari lima balasan, empat peserta (Hannah, Nadia, Claire, dan Trevor) secara aktif membagikan tips praktis, pertanyaan reflektif, serta klarifikasi konstruktif untuk membantu sesama pengguna meningkatkan fokus melalui digital minimalism. Karena itu, nada dominan utas ini bersifat mendukung dan membantu (Supportive). Pilihan lain tidak sesuai: Apathetic (acuh tak acuh), Sentimental (melankolis/terbawa nostalgia), Condescending (merendahkan), dan Complacent (terlalu berpuas diri tanpa dorongan berkembang).',
      fastStrategy:
        'Hitung suara mayoritas! Empat dari lima komentar bernada membantu & berbagi solusi nyata → jelas Supportive. Langsung buang opsi negatif (Apathetic, Condescending) dan opsi emosional berlebihan (Sentimental).',
      snbtTip:
        'Jangan terjebak oleh satu komentar negatif/menyimpang (seperti Gareth) ketika menentukan tone keseluruhan thread. Lihat pola sikap mayoritas penulis.',
    },
    motivation:
      'Keep your mindset supportive—otak yang tenang jauh lebih jago menangkap nuansa teks!',
  },

  // GROUP 2: PAIRED PASSAGES — JAZZ IMPROVISATION (Q6–Q12)
  {
    id: 6,
    groupId: 'group-2',
    competency: 'Specific Information',
    difficultyLabel: 'Dasar',
    prompt: 'In reference to Text 1, attentional absorption ____.',
    options: [
      {
        key: 'A',
        text: 'is an essential state enabling improvisers to quiet habitual self-monitoring while generating spontaneous music',
      },
      {
        key: 'B',
        text: 'disregards harmonic structure, rhythmic anticipation, and collective interaction during a solo',
      },
      {
        key: 'C',
        text: 'relies exclusively on memorized notation printed inside the formal chord chart',
      },
      {
        key: 'D',
        text: 'strengthens activity in the brain regions responsible for rigid self-scrutiny and error checking',
      },
      {
        key: 'E',
        text: 'prevents trained performers from perceiving tempo shifts and real-time motor feedback',
      },
    ],
    correctAnswer: 'A',
    irt: { a: 1.25, b: -0.65, c: 0.2 },
    explanation: {
      formal:
        'Kalimat pertama Paragraf 1 Text 1 menegaskan: "Attentional absorption—a focused mental state achieved by quieting habitual self-monitoring—is essential for jazz musicians who seek to compose and perform spontaneous solos." Opsi A merupakan parafrasa akurat dari pernyataan tersebut. Opsi B salah karena teks menyatakan improvisasi justru menyeimbangkan struktur harmoni, ritme, dan interaksi kolektif. Opsi C bertentangan dengan frasa "extend far beyond the printed chord chart". Opsi D terbalik karena area self-judgment justru menurun aktivitasnya. Opsi E keliru karena penyerapan perhatian tidak menghalangi persepsi umpan balik motorik.',
      fastStrategy:
        'Cek kalimat definisi paling awal di Text 1! Hampir semua soal pembuka paired text mengambil parafrasa langsung dari kalimat 1–2 paragraf pertama.',
      snbtTip:
        'Waspadai kata absolut seperti "exclusively", "disregards", atau "prevents" pada opsi pengecoh—kata ekstrem jarang cocok dengan teks akademis bernuansa hati-hati.',
    },
    motivation:
      'Focus like a jazz soloist in flow—distraction out, comprehension mode ON!',
  },
  {
    id: 7,
    groupId: 'group-2',
    competency: 'Reference',
    difficultyLabel: 'Dasar',
    prompt: 'The italicized word “They” in Text 2 Paragraph 1 refers to ....',
    options: [
      { key: 'A', text: 'ensemble musicians' },
      { key: 'B', text: 'core attentional mechanisms' },
      { key: 'C', text: 'researchers' },
      { key: 'D', text: 'visually impaired student musicians' },
      { key: 'E', text: 'interactive rhythm workshops' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.2, b: -0.8, c: 0.2 },
    explanation: {
      formal:
        'Untuk menentukan rujukan kata ganti "They" di kalimat terakhir Paragraf 1 Text 2 ("They developed a sequence of tactile tempo exercises, known as the Pulse Bridge Method"), kita meninjau subjek pelaku kalimat sebelumnya: "Researchers in this field study collaborated with the Northbridge Chamber Collective to design and deliver interactive rhythm workshops for visually impaired student musicians and their families." Subjek aktif yang merancang metode latihan ritme tersebut adalah para peneliti (researchers), bukan peserta lokakarya atau objek benda.',
      fastStrategy:
        'Lihat subjek utama kalimat tepat sebelum "They" + cek kecocokan kata kerja ("developed a sequence of exercises"). Siapa yang paling logis merancang metode penelitian? Pasti researchers!',
      snbtTip:
        'Pada soal pronoun reference, jangan asal memilih kata benda jamak paling dekat di belakang ("families" atau "student musicians"). Pastikan secara logika kata kerja kalimatnya cocok dengan rujukan.',
    },
    motivation:
      'One pronoun can trick the careless—untung kamu selalu cek subjek kalimat sebelumnya!',
  },
  {
    id: 8,
    groupId: 'group-2',
    competency: 'Critical Reasoning',
    difficultyLabel: 'Menengah',
    prompt: 'Which of the following sentences from Text 2 is an opinion?',
    options: [
      {
        key: 'A',
        text: '“Researchers in this field study collaborated with the Northbridge Chamber Collective to design and deliver interactive rhythm workshops for visually impaired student musicians and their families.”',
      },
      {
        key: 'B',
        text: '“They developed a sequence of tactile tempo exercises, known as the Pulse Bridge Method.”',
      },
      {
        key: 'C',
        text: '“The findings revealed that when the musicians heard a sudden off-beat chime during active improvisation, their error-monitoring spike in the anterior cingulate cortex was noticeably muted.”',
      },
      {
        key: 'D',
        text: '“The exact same response pattern was recorded consistently across eight performers who were tested during repeated rehearsal sessions over two weeks.”',
      },
      {
        key: 'E',
        text: '“We hope that this study will clarify how improvisational training reshapes neural timing and build lasting partnerships between neuroscientists and conservatory educators.”',
      },
    ],
    correctAnswer: 'E',
    irt: { a: 1.4, b: 0.05, c: 0.2 },
    explanation: {
      formal:
        'Kalimat fakta memaparkan kejadian teramati, prosedur, atau hasil pengukuran empiris yang dapat diverifikasi ulang (seperti kerja sama tim, nama metode, penurunan respons anterior cingulate cortex, dan jumlah delapan peserta selama dua minggu). Sebaliknya, kalimat pada opsi E memuat penanda subjektif berupa harapan dan proyeksi masa depan: "We hope that this study will clarify... and build lasting partnerships..." Harapan belum dapat dibuktikan benar atau salah saat studi selesai, sehingga termasuk opini.',
      fastStrategy:
        'Burulah kata kerja penanda opini/harapan: hope, believe, think, expect, should, might, seem! Di kelima opsi, hanya E yang dibuka dengan "We hope that..." — langsung kunci!',
      snbtTip:
        'Pada teks penelitian, kalimat opini hampir selalu bersembunyi di paragraf penutup saat peneliti menyampaikan harapan, saran, atau implikasi masa depan.',
    },
    motivation:
      'Data tidak pernah bohong, tapi "We hope" jelas opini—nice catch, future mahasiswa!',
  },
  {
    id: 9,
    groupId: 'group-2',
    competency: 'Text Structure',
    difficultyLabel: 'Menengah',
    prompt:
      'The results of the evaluation of musicians’ brain activity during improvisation can be found in ....',
    options: [
      { key: 'A', text: 'Text 1 Paragraph 1 and Text 2 Paragraph 1' },
      { key: 'B', text: 'Text 1 Paragraph 2 and Text 2 Paragraph 3' },
      { key: 'C', text: 'Text 1 Paragraph 1 and Text 2 Paragraph 3' },
      { key: 'D', text: 'Text 1 Paragraph 2 and Text 2 Paragraph 4' },
      { key: 'E', text: 'Text 1 Paragraph 1 and Text 2 Paragraph 2' },
    ],
    correctAnswer: 'B',
    irt: { a: 1.45, b: 0.45, c: 0.2 },
    explanation: {
      formal:
        'Soal menanyakan lokasi hasil evaluasi aktivitas otak musisi saat berimprovisasi pada kedua teks. Pada Text 1, Paragraf 1 hanya memperkenalkan definisi attentional absorption dan wilayah otak secara umum; hasil penelitian neuroimaging ("Studies show... When trained improvisers invent original phrases... regions responsible for harsh self-judgment become markedly less active") berada di Paragraf 2. Pada Text 2, Paragraf 1 membahas kolaborasi awal, Paragraf 2 menjelaskan instrumen EEG dan karya yang dimainkan, Paragraf 3 barulah memaparkan hasil pengukuran ("The findings revealed... their error-monitoring spike... was noticeably muted"), dan Paragraf 4 berisi kesimpulan serta harapan peneliti.',
      fastStrategy:
        'Cari frasa hasil studi ("Studies show", "The findings revealed") di tiap paragraf secara skimming kalimat pertama! Text 1 = P2, Text 2 = P3 → pilih B tanpa ragu.',
      snbtTip:
        'Hafalkan anatomi teks sains: P1 biasanya latar belakang/definisi, paragraf tengah memaparkan metode lalu temuan (results/findings), dan paragraf terakhir memuat implikasi.',
    },
    motivation:
      'Skill skimming is like GPS—langsung temukan paragraf tujuan tanpa muter-muter!',
  },
  {
    id: 10,
    groupId: 'group-2',
    competency: 'Cross-Text Relationship',
    difficultyLabel: 'Tinggi',
    prompt: 'What is the relationship between Texts 1 and 2?',
    options: [
      {
        key: 'A',
        text: 'Text 1 advocates musical improvisation, whereas Text 2 dismisses its neural benefits.',
      },
      {
        key: 'B',
        text: 'Text 1 outlines how self-monitoring works in theory, and Text 2 compares two competing EEG manufacturers.',
      },
      {
        key: 'C',
        text: 'Both texts examine identical brain circuits, yet they test completely unrelated professions.',
      },
      {
        key: 'D',
        text: 'Text 1 explains that improvisers quiet self-monitoring during creative performance, and Text 2 elaborates on real-world brain measurements supporting that process.',
      },
      {
        key: 'E',
        text: 'Texts 1 and 2 both argue that memorizing printed scores is the fastest way to become a conservatory educator.',
      },
    ],
    correctAnswer: 'D',
    irt: { a: 1.55, b: 0.75, c: 0.2 },
    explanation: {
      formal:
        'Text 1 membangun kerangka konseptual bahwa musisi jazz yang berimprovisasi menekan pengawasan diri berlebihan (habitual self-monitoring) untuk menciptakan melodi spontan. Text 2 memperluas dan memperkuat gagasan tersebut melalui studi lapangan nyata dengan Northbridge Chamber Collective menggunakan perangkat EEG portabel untuk mengukur aktivitas otak saat musisi berimprovisasi. Jadi, hubungan kedua teks bersifat saling mendukung dan mengelaborasi (teori → bukti studi lapangan). Opsi A salah karena Text 2 tidak menolak manfaat improvisasi; opsi B keliru karena tidak ada perbandingan produsen EEG; opsi C salah karena keduanya membahas musisi; opsi E bertentangan dengan isi teks.',
      fastStrategy:
        'Cek apakah kedua teks sejalan (+) atau berlawanan (-). Keduanya sama-sama mendukung ide "quiet self-monitoring during improvisation" → langsung eliminasi opsi yang mengandung kontradiksi ("whereas... dismisses") atau detail ngawur ("competing EEG manufacturers").',
      snbtTip:
        'Pada soal paired-text relationship, rangkum masing-masing teks dalam 1 kalimat inti sebelum membaca pilihan jawaban supaya tidak mudah terbawa distractor.',
    },
    motivation:
      'Connecting two texts feels hard until you see the bridge—kamu baru aja menyeberang!',
  },
  {
    id: 11,
    groupId: 'group-2',
    competency: 'Implied Meaning',
    difficultyLabel: 'Dasar',
    prompt:
      'Both passages agree that when a trained musician improvises freely, they ____ habitual self-monitoring.',
    options: [
      { key: 'A', text: 'intensify' },
      { key: 'B', text: 'rearrange' },
      { key: 'C', text: 'suppress' },
      { key: 'D', text: 'imitate' },
      { key: 'E', text: 'exaggerate' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.2, b: -0.7, c: 0.2 },
    explanation: {
      formal:
        'Kedua teks secara konsisten sepakat pada poin yang sama. Text 1 menggunakan frasa "quieting habitual self-monitoring" dan secara tegas menulis "the deliberate suppression of habitual self-monitoring". Text 2 memperkuatnya dengan kalimat "musicians must learn to quiet their routine self-monitoring" serta temuan bahwa respons error-monitoring tampak melemah (muted). Kata kerja yang sepadan dengan arti "menekan/meredam" adalah "suppress".',
      fastStrategy:
        'Cari satu kata kunci yang diulang di kedua bacaan: "quieting", "suppression", "muted". Semua berarti menekan/meredam → langsung pilih suppress!',
      snbtTip:
        'Jangan lupa cek bentuk kata (verb form). Kalimat menuntut verb dasar positif yang bermakna meredam—bukan intensify (meningkatkan) atau exaggerate (melebih-lebihkan).',
    },
    motivation:
      'Suppress your panic, amplify your precision—kombo paling gacor untuk SNBT 2027!',
  },
  {
    id: 12,
    groupId: 'group-2',
    competency: 'Specific Information',
    difficultyLabel: 'Dasar',
    prompt:
      'Which musical work by George Gershwin is used by the researchers to evaluate the musicians’ brain activity?',
    options: [
      { key: 'A', text: 'Paris' },
      { key: 'B', text: 'American in Paris' },
      { key: 'C', text: 'An American' },
      { key: 'D', text: 'A American in Paris' },
      { key: 'E', text: 'An American in Paris' },
    ],
    correctAnswer: 'E',
    irt: { a: 1.1, b: -1.05, c: 0.2 },
    explanation: {
      formal:
        'Soal ini menguji ketelitian membaca nama karya secara persis di dalam teks. Paragraf 2 Text 2 menyatakan: "Both devices were used to evaluate the brain activity of trained musicians as they rehearsed passages from George Gershwin’s An American in Paris." Judul lengkap yang benar memuat artikel "An" (bukan "A") diikuti "American in Paris", sehingga opsi E merupakan satu-satunya jawaban akurat.',
      fastStrategy:
        'Soal ejaan judul seperti ini adalah bonus poin kalau kamu sabar 2 detik! Perhatikan artikel "An" vs "A" dan pastikan tidak ada kata yang kepotong.',
      snbtTip:
        'Ketika semua opsi terlihat mirip, baca pelan huruf demi huruf dari kiri ke kanan. Kesalahan terbanyak muncul karena mata terburu-buru melewati kata kecil seperti "A/An/The".',
    },
    motivation:
      'Detail kecil sering jadi pembeda skor 600 vs 750—stay sharp to the very last letter!',
  },

  // GROUP 3: PAIRED PASSAGES — ADAPTIVE MICRO-LEARNING (Q13–Q20)
  {
    id: 13,
    groupId: 'group-3',
    competency: 'Vocabulary in Context',
    difficultyLabel: 'Tinggi',
    prompt:
      'The phrase “budget-friendly” in Paragraph 2 Text 1 is closest in meaning to ____.',
    options: [
      { key: 'A', text: 'economy' },
      { key: 'B', text: 'economic' },
      { key: 'C', text: 'economical' },
      { key: 'D', text: 'economist' },
      { key: 'E', text: 'economically' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.6, b: 0.85, c: 0.2 },
    explanation: {
      formal:
        'Dalam kalimat "Adaptive micro-learning platforms are also budget-friendly, offering institutions the potential for strong learning outcomes without excessive cost", frasa "budget-friendly" berfungsi sebagai kata sifat (adjective) yang berarti hemat biaya / ramah anggaran. Perhatikan keluarga kata berikut: "economy" (noun = perekonomian), "economic" (adjective = berkaitan dengan bidang ekonomi), "economical" (adjective = hemat, tidak boros biaya), "economist" (noun = ahli ekonomi), dan "economically" (adverb = secara ekonomis). Karena posisi setelah "are also" membutuhkan adjective bermakna hemat biaya, maka "economical" adalah jawaban yang paling tepat.',
      fastStrategy:
        'Trik 2 langkah Word Family SNBT: (1) Cek jenis kata → setelah "are also" butuh ADJECTIVE, coret A, D, E. (2) Bedakan economic (tentang ilmu/sistem ekonomi) vs economical (hemat/murah) → pilih C!',
      snbtTip:
        'Pasangan "economic" vs "economical" adalah jebakan klasik UTBK/SNBT. Ingat rumus singkat: economic = ekonomi (system), economical = ekonomis (hemat biaya)!',
    },
    motivation:
      'Mastering word families? Itu investasi hemat tenaga dengan return skor tertinggi!',
  },
  {
    id: 14,
    groupId: 'group-3',
    competency: 'Specific Information',
    difficultyLabel: 'Dasar',
    prompt:
      'According to Paragraph 3 Text 2, what do 29% of app users say about using micro-learning platforms?',
    options: [
      { key: 'A', text: 'To replace all printed textbooks immediately' },
      { key: 'B', text: 'To design their own educational podcasts' },
      { key: 'C', text: 'To subscribe to the costliest premium courses' },
      { key: 'D', text: 'To study for more than five continuous hours daily' },
      { key: 'E', text: 'To review difficult concepts before exams' },
    ],
    correctAnswer: 'E',
    irt: { a: 1.15, b: -0.9, c: 0.2 },
    explanation: {
      formal:
        'Pada Paragraf 3 Text 2 tercantum angka data secara gamblang: "Worldwide, 29% of app users report opening micro-learning platforms primarily to review difficult concepts before exams." Maka jawaban yang persis sesuai informasi teks adalah opsi E. Opsi lainnya tidak didukung data: teks menyatakan pelajar masih memadukan alat digital dengan buku cetak, bukan mengganti semuanya; tidak ada keterangan soal membuat podcast sendiri, langganan termahal, ataupun belajar lima jam nonstop.',
      fastStrategy:
        'Langsung scan angka "29%" di Paragraf 3 Text 2! Baca 1 kalimat yang memuat angka itu dari awal sampai titik → ketemu langsung "to review difficult concepts before exams".',
      snbtTip:
        'Untuk soal berbasis angka/persentase, jangan sampai tertukar dengan angka tetangga (misal 31% di Paragraf 1 atau 71% di kalimat berikutnya).',
    },
    motivation:
      'Numbers never hide—scan angka, kunci kalimatnya, panen poinnya!',
  },
  {
    id: 15,
    groupId: 'group-3',
    competency: 'Main Idea',
    difficultyLabel: 'Menengah',
    prompt: 'Which of the following statements expresses the main idea of Text 1?',
    options: [
      {
        key: 'A',
        text: 'Adaptive micro-learning achieves strong results when platforms and modules are matched carefully to target learners.',
      },
      {
        key: 'B',
        text: 'Learner participation is the least significant consideration when evaluating mobile study platforms.',
      },
      {
        key: 'C',
        text: 'Leading academies have stopped adopting digital learning tools due to high maintenance costs.',
      },
      {
        key: 'D',
        text: 'Using spaced-repetition quizzes guarantees that every educational program becomes expensive.',
      },
      {
        key: 'E',
        text: 'Flashcard apps represent the only effective method for teaching modern academic curricula.',
      },
    ],
    correctAnswer: 'A',
    irt: { a: 1.4, b: 0.2, c: 0.2 },
    explanation: {
      formal:
        'Text 1 mengulas secara menyeluruh definisi adaptive micro-learning (P1), keunggulan personalisasi dan efisiensi biaya (P2), urgensi penerapannya di berbagai sekolah (P3), pentingnya memilih strategi sesuai profil siswa (P4), serta penegasan agar institusi menyesuaikan platform dengan komunitas belajarnya dan menyusun modul interaktif (P5). Rangkuman paling komprehensif dari seluruh paragraf tersebut ada di opsi A. Opsi B, C, dan D bertentangan langsung dengan teks, sedangkan opsi E terlalu sempit dan ekstrem ("only effective method").',
      fastStrategy:
        'Sambungkan kalimat pertama P1 + kalimat penutup P5! Keduanya membicarakan efektivitas micro-learning jika disesuaikan dengan karakteristik peserta didik. Sisanya langsung gugur karena mengandung klaim negatif palsu.',
      snbtTip:
        'Main idea tidak boleh terlalu sempit (hanya bahas satu contoh di P1) dan tidak boleh terlalu luas atau memutarbalikkan fakta bacaan.',
    },
    motivation:
      'Big picture first, tiny details second—you are thinking like a true SNBT strategist!',
  },
  {
    id: 16,
    groupId: 'group-3',
    competency: 'Tone and Attitude',
    difficultyLabel: 'Menengah',
    prompt:
      'Which of the following shows the author’s supportive attitude toward adaptive micro-learning?',
    options: [
      {
        key: 'A',
        text: 'Mobile apps are frequently confused with printed textbooks in traditional classrooms.',
      },
      {
        key: 'B',
        text: 'Adaptive micro-learning is essential if you want to reach diverse student groups quickly.',
      },
      {
        key: 'C',
        text: 'Digital study platforms are merely irrelevant novelties in today’s academic world.',
      },
      {
        key: 'D',
        text: 'There are several ways to print traditional exam booklets on recycled paper.',
      },
      {
        key: 'E',
        text: 'Clearly, educational podcasts are not the only source of audio study material.',
      },
    ],
    correctAnswer: 'B',
    irt: { a: 1.3, b: -0.25, c: 0.2 },
    explanation: {
      formal:
        'Sikap suportif penulis ditunjukkan lewat pemilihan diksi positif dan penegasan nilai manfaat suatu topik. Di Paragraf 3 Text 1, penulis secara eksplisit menegaskan: "Adaptive micro-learning is essential if you want to reach diverse student groups quickly." Kata "essential" memperlihatkan dukungan kuat terhadap peran penting micro-learning. Opsi A dan E bersifat netral/menyimpang, opsi C justru bernada meremehkan ("irrelevant novelties"), dan opsi D membahas pencetakan kertas yang tidak ada di teks.',
      fastStrategy:
        'Cari kata sifat bernilai positif kuat seperti "essential", "vital", "crucial", atau "valuable"! Hanya opsi B yang benar-benar memuji & mendukung topik utama.',
      snbtTip:
        'Perhatikan juga apakah opsi tersebut benar-benar berasal dari substansi teks—opsi D adalah distractor murni di luar topik bacaan.',
    },
    motivation:
      'Words carry attitude—sekali lihat "essential", sikap penulis langsung terbaca jelas!',
  },
  {
    id: 17,
    groupId: 'group-3',
    competency: 'Conclusion',
    difficultyLabel: 'Tinggi',
    prompt:
      'After reading the two texts, we can conclude that adaptive micro-learning ....',
    options: [
      {
        key: 'A',
        text: 'should be avoided completely when designing structured study plans for teenagers',
      },
      {
        key: 'B',
        text: 'has lost popularity because students no longer use mobile platforms to prepare for tests',
      },
      {
        key: 'C',
        text: 'fails to accommodate young learners who only seek the most expensive video courses',
      },
      {
        key: 'D',
        text: 'offers a valuable and economical supplement in modern education when thoughtfully tailored to learners',
      },
      {
        key: 'E',
        text: 'is primarily favored by retired adults who spend over five hours daily on quizzes',
      },
    ],
    correctAnswer: 'D',
    irt: { a: 1.5, b: 0.55, c: 0.2 },
    explanation: {
      formal:
        'Simpulan gabungan kedua teks harus menyatukan poin penting Text 1 dan Text 2 tanpa memunculkan informasi fiktif. Text 1 menegaskan bahwa micro-learning hemat biaya (budget-friendly) dan efektif bila disesuaikan dengan profil siswa. Text 2 melengkapi bahwa aplikasi tersebut merupakan salah satu bagian dari ekosistem belajar modern yang dipadukan bersama bahan tradisional, banyak dimanfaatkan pelajar untuk mengulas konsep ujian secara ringkas dan terjangkau. Opsi D merangkum sintesis keduanya secara akurat. Semua opsi lain bertentangan dengan fakta teks (terutama A, B, C, dan E).',
      fastStrategy:
        'Gunakan eliminasi cepat: A ("avoided"), B ("lost popularity"), C ("fails to accommodate"), E ("retired adults") semuanya 100% berlawanan dengan bacaan. Opsi D jadi satu-satunya kesimpulan sehat!',
      snbtTip:
        'Pada soal kesimpulan dua teks, jawaban benar cenderung bersifat seimbang (moderat) dan menggabungkan benang merah dari kedua bacaan.',
    },
    motivation:
      'Read smart, eliminate fast—empat pengecoh runtuh dalam lima detik!',
  },
  {
    id: 18,
    groupId: 'group-3',
    competency: 'Author’s Purpose',
    difficultyLabel: 'Dasar',
    prompt:
      'According to Text 1, the aims of combining diverse learning-analytics sources are to ....',
    options: [
      { key: 'A', text: 'personalize study pathways and present customized drills' },
      { key: 'B', text: 'publish printed textbooks and distribute hardware directly' },
      { key: 'C', text: 'monitor attendance and force students to memorize identical scripts' },
      { key: 'D', text: 'confuse learners and remove feedback from interactive modules' },
      { key: 'E', text: 'lengthen lesson duration and reduce participation rates' },
    ],
    correctAnswer: 'A',
    irt: { a: 1.2, b: -0.6, c: 0.2 },
    explanation: {
      formal:
        'Kalimat pertama Paragraf 2 Text 1 menyatakan secara langsung: "By combining diverse learning-analytics sources, educators can personalize study pathways and present customized drills tailored to each learner’s pace and study habits." Frasa ini cocok persis dengan opsi A. Opsi B tidak disebutkan, sedangkan C, D, dan E bertolak belakang dengan gagasan personalisasi, feedback tepat waktu, dan peningkatan partisipasi siswa.',
      fastStrategy:
        'Cari frasa "combining diverse learning-analytics sources" di P2 Text 1, lalu baca tepat setelah koma → langsung tertulis "personalize study pathways and present customized drills".',
      snbtTip:
        'Soal dengan awalan "According to Text X" selalu menuntut kesetiaan pada isi teks—hindari menambahkan asumsi pribadi di luar kalimat yang ada.',
    },
    motivation:
      'Personalized practice beats blind grinding—persis seperti cara belajarmu sekarang!',
  },
  {
    id: 19,
    groupId: 'group-3',
    competency: 'Paraphrase & Restatement',
    difficultyLabel: 'Tinggi',
    prompt:
      'Which of the following best restates the statement “Nonetheless, with countless learning apps crowding students’ screens, sustaining genuine curiosity is the key.” in Text 2 Paragraph 2?',
    options: [
      {
        key: 'A',
        text: 'Despite screens being crowded with apps, learners keep downloading identical programs endlessly.',
      },
      {
        key: 'B',
        text: 'Although curiosity guarantees instant exam mastery, students rarely open mobile learning screens.',
      },
      {
        key: 'C',
        text: 'While app clutter continues to grow, the number of traditional textbooks keeps shrinking rapidly.',
      },
      {
        key: 'D',
        text: 'Still, when students remove all apps from their devices, curiosity automatically returns without effort.',
      },
      {
        key: 'E',
        text: 'However, amid the flood of educational apps competing on students’ devices, maintaining authentic interest is what matters most.',
      },
    ],
    correctAnswer: 'E',
    irt: { a: 1.65, b: 0.95, c: 0.2 },
    explanation: {
      formal:
        'Kalimat asli memiliki tiga elemen makna inti: (1) transisi kontras "Nonetheless" → "However", (2) situasi padatnya layar oleh banyak aplikasi "countless learning apps crowding students’ screens" → "amid the flood of educational apps competing on students’ devices", dan (3) kesimpulan utama "sustaining genuine curiosity is the key" → "maintaining authentic interest is what matters most". Opsi E mempertahankan seluruh unsur makna tersebut secara utuh tanpa menambah atau mengubah fakta. Opsi A, B, C, dan D semuanya menggeser atau mengarang hubungan sebab-akibat baru.',
      fastStrategy:
        'Cocokkan 3 padanan kunci: Nonetheless = However; countless apps crowding = flood of apps competing; sustaining genuine curiosity = maintaining authentic interest. Skor 3/3 → pilih E!',
      snbtTip:
        'Soal restatement TIDAK pernah mengubah kata sambung logika (kontras tetap kontras) dan TIDAK pernah menyisipkan klaim baru yang tidak ada di kalimat sumber.',
    },
    motivation:
      'Paraphrase mastery unlocked! Tiga kata kunci cocok = satu poin emas di tangan!',
  },
  {
    id: 20,
    groupId: 'group-3',
    competency: 'Author’s Purpose',
    difficultyLabel: 'Menengah',
    prompt: 'The author’s purpose in writing Text 2 is to ....',
    options: [
      {
        key: 'A',
        text: 'explain how students should program their own mobile flashcard applications',
      },
      {
        key: 'B',
        text: 'compare pricing policies between traditional publishers and podcast studios',
      },
      {
        key: 'C',
        text: 'examine learner habits and suggest how micro-learning apps can be optimized effectively',
      },
      {
        key: 'D',
        text: 'warn educators never to combine digital tools with printed textbooks',
      },
      {
        key: 'E',
        text: 'demonstrate how developers can intentionally overcrowd students’ home screens',
      },
    ],
    correctAnswer: 'C',
    irt: { a: 1.45, b: 0.35, c: 0.2 },
    explanation: {
      formal:
        'Text 2 dibuka dengan pertanyaan reflektif mengenai efektivitas aplikasi micro-learning (P1), menegaskan pentingnya menumbuhkan rasa ingin tahu di tengah banjir aplikasi (P2), lalu menganalisis kebiasaan serta demografi pengguna (29%, 71%, kurang dari 25 menit/hari) sebelum menutup dengan tiga prioritas perancangan agar aplikasi bekerja efektif (P3). Jadi tujuan utama penulis adalah menelaah kebiasaan pengguna sekaligus menyarankan cara mengoptimalkan aplikasi micro-learning agar efektif (opsi C). Pilihan lain melenceng atau berlawanan dengan isi teks.',
      fastStrategy:
        'Lihat pertanyaan retoris pembuka P1 ("How effective are...?") dan kalimat penutup P3 ("Three priorities stand out for designers..."). Dua titik itu langsung membentuk tujuan utama: evaluasi kebiasaan + saran optimasi → pilih C!',
      snbtTip:
        'Nomor terakhir adalah garis finis! Jangan buru-buru—pastikan kata kerja infinitif awal opsi (examine, compare, warn) cocok dengan nada informatif-analitis teks.',
    },
    motivation:
      'Nomor 20 tercapai! Finishing strong today means celebrating your dream campus tomorrow!',
  },
];

export function getGroupForQuestion(questionId: number): StimulusGroup {
  const question = QUESTIONS.find((q) => q.id === questionId) ?? QUESTIONS[0];
  return STIMULUS_GROUPS.find((g) => g.id === question.groupId) ?? STIMULUS_GROUPS[0];
}
