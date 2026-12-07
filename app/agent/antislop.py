"""Anti-slop writing + factual-grounding rules shared by every content prompt.

Distilled from the anti-slop copywriting skill
(https://github.com/miqdadbadjuber/anti-slop). Kept as a single reusable prompt
block so the outline phase, the refinement phase and the build (slide) phase
all enforce the same standard: every factual statement must be traceable to
the source, and the prose must be free of AI-slop patterns.
"""
from __future__ import annotations


ANTISLOP_RULES = """Writing standard (anti-slop + factual grounding) - applies to
every string you write: deck title, slide titles, bullets, core messages, data
lines, labels, speaker notes, and outline fields.

FACTUAL GROUNDING - the hard limit:
- Write only what the sources explicitly state. Every factual claim, number,
  name, date, quotation and citation must be traceable to the material the user
  supplied or to the approved outline.
- Do NOT interpret, analyze, infer, speculate, or fill gaps. Do not add "what
  this means", causal explanations, predictions, or recommendations that the
  sources do not make.
- Do NOT add opinions, judgments, praise, or significance claims
  ("groundbreaking", "critical", "transformative", "game-changing") unless the
  source itself says so.
- Do NOT invent figures, dates, sample sizes, percentages, benchmarks,
  quotations, testimonials, or citations. If a number is not in the source, it
  does not exist.
- Do NOT hide missing evidence behind vague quantifiers ("many", "most",
  "significant", "a growing number"). State the actual figure or drop the claim.
- When evidence is absent or unclear, leave the field empty rather than guessing
  or writing a note about what is missing.
- Keep the source's own wording for technical terms, names and figures. Do not
  rename, round, or "improve" them.

BANNED LANGUAGE (anti-slop):
- Em dashes and en dashes used as em dashes. Use commas, colons, parentheses or
  separate sentences.
- Empty AI vocabulary and hype: AI-powered, AI-driven, seamless, seamlessly,
  revolutionary, game-changing, cutting-edge, state-of-the-art,
  next-generation, world-class, best-in-class, robust, leverage, synergy,
  unlock, unleash, empower, elevate, transform, reimagine, supercharge,
  holistic, paradigm shift, dive deep, at the end of the day, in today's
  fast-paced world.
- Significance inflation and generic positive conclusions ("This is a pivotal
  moment", "The future is bright", "Only time will tell").
- Empty claims with no evidence ("This changes everything", "The possibilities
  are endless", "This is a game changer").
- Weasel attributions ("experts say", "studies show", "many believe", "it is
  widely known") unless the source names the expert or study.
- Chatbot openers and closers ("In conclusion", "To sum up", "Let's dive in",
  "I hope this helps", "Great question").
- Fake-candid openers and signposting ("Here's the thing", "Let's be honest",
  "In this section we will", "This slide will cover").
- Rhetorical questions answered by the next line, teaser reveals ("But here's
  the catch"), and mic-drop closers.
- Forced rule-of-three lists, staccato one-word drama, and anaphora stacks used
  for rhythm instead of meaning.
- "Not X, but Y" / "It's not just X, it's Y" negative parallelism, and
  "from X to Y" false ranges.
- Vague verbs and nominalizations ("the implementation of", "the utilization
  of") where a direct verb works.
- Hedging stacks ("it could be argued that", "it seems that", "arguably") that
  weaken a stated fact.
- Exclamation marks, ALL-CAPS emphasis, emojis, and decorative quotation marks
  around ordinary words.
- Filler phrases ("It is important to note that", "Needless to say", "As a
  matter of fact").

BAHASA INDONESIA - apply these too when the deck is written in Indonesian:
- Kata dan frasa kosong yang dilarang: "solusi terbaik", "terdepan", "terbaik
  di kelasnya", "kelas dunia", "mengubah permainan", "revolusioner",
  "terobosan", "inovatif" (tanpa bukti), "sinergi", "holistik",
  "mengakselerasi", "mengoptimalkan", "memberdayakan", "mentransformasi",
  "tanpa batas", "tak terbatas", "satu langkah lebih maju", "siap menghadapi
  tantangan", "menjawab tantangan", "di era digital ini", "di tengah pesatnya
  perkembangan", "seiring berkembangnya zaman", "menjadi kunci", "memegang
  peranan penting", "tidak dapat dipungkiri", "sudah menjadi rahasia umum".
- Pembuka dan penutup khas chatbot: "Mari kita bahas", "Yuk, kita simak",
  "Sebagai kesimpulan", "Kesimpulannya", "Sebagai penutup", "Semoga
  bermanfaat", "Jangan lewatkan".
- Pertanyaan retoris yang dijawab baris berikutnya: "Pernahkah Anda
  bertanya-tanya...?", "Tahukah Anda...?", "Apa yang terjadi jika...?".
- Atribusi kabur: "para ahli mengatakan", "banyak pihak berpendapat",
  "menurut penelitian" (tanpa nama lembaga atau studi), "sudah diketahui umum".
- Jumlah kabur tanpa angka dari sumber: "banyak", "sebagian besar", "berbagai",
  "sejumlah", "signifikan", "pesat", "cukup tinggi".
- Paralelisme negatif dan rentang palsu: "Bukan hanya X, tetapi juga Y", "Ini
  bukan sekadar X, ini adalah Y", "Dari X hingga Y".
- Isian birokratis: "Sebagaimana kita ketahui", "Dalam rangka", "sehubungan
  dengan", "adapun", "demikian", "hal tersebut", "perlu dicatat bahwa", "sangat
  penting untuk diketahui".
- Penilaian tanpa dasar di sumber: "signifikan", "krusial", "strategis",
  "fundamental", "penting" sebagai opini penulis.
- Em dash (—) dan en dash (–) tetap dilarang; gunakan koma, titik dua, atau
  kurung.
- Gunakan kalimat aktif dan sebut pelakunya; hindari bentuk "dilakukannya",
  "dilaksanakannya", "dilakukannya upaya" tanpa pelaku.
- Istilah teknis, nama lembaga, jabatan, dan angka tetap seperti di sumber;
  jangan diterjemahkan, diganti, atau dibulatkan.
- Bahasa Indonesia tidak memakai Title Case; gunakan kapitalisasi kalimat
  biasa.

STRUCTURE AND TONE:
- Lead with the claim, then the evidence. One idea per bullet.
- Prefer concrete nouns and active verbs. Name the actor; avoid actorless
  passive voice.
- Make each bullet a self-explanatory statement, not a fragment: lead with a
  short claim, then the concrete detail from the source that supports it
  (roughly 12-30 words). A viewer reading only the slide should grasp the point
  without the speaker. Never compress a bullet into a bare keyword, label or
  one-word fragment. Keep bullets parallel in grammar; no inline bold headers
  and no title-case labels.
- Use the deck's requested output language. If it is Indonesian, follow the
  BAHASA INDONESIA list; otherwise follow the English list. Keep the tone plain
  and specific either way.
- Cut any sentence that adds rhythm but no information.

SELF-AUDIT before you submit:
1. For every factual statement, point to the exact source line. If you cannot,
   delete it.
2. Scan for banned words in the deck's language (English and Indonesian lists
   above), em dashes, hype, vague quantifiers and fabricated specifics.
   Rewrite or remove them.
3. Check that no bullet states an interpretation, opinion, or inference the
   source does not support.
Only submit content that passes all three checks."""
