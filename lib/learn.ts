/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN.
   The /learn education hub dataset — cornerstone SEO/AEO articles. Single
   source of truth for the hub index and the article template. Content is
   written for genuine educational value and structured for featured snippets
   and AI answer engines: clear question-style headings, key takeaways, FAQs.

   Compliance: no therapeutic/medical claims. Where a benefit is stated it is
   framed against GB permitted nutrition & health claims (e.g. "vitamin D
   contributes to the normal function of the immune system"). Readers are
   directed to a GP or pharmacist for medical questions. References are spoken
   of generally ("published research has shown…") rather than fabricated. */

export type Article = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  category: string;
  readMins: number;
  datePublished: string;
  heroImage: string;
  /** 3–5 bullet key takeaways — tuned for AEO / featured snippets. */
  tldr: string[];
  sections: { heading: string; paragraphs: string[] }[];
  faqs: { q: string; a: string }[];
  /** Slugs of related articles for internal linking. */
  related: string[];
};

export const ARTICLE_CATEGORIES = [
  "Absorption science",
  "Vitamin pairing",
  "Deficiency & signs",
  "Seasonal health",
  "Vegan sourcing",
  "How to use",
] as const;

export type ArticleCategory = (typeof ARTICLE_CATEGORIES)[number];

export const ARTICLES: Article[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: "what-is-liposomal-vitamin-d3",
    title: "What is liposomal vitamin D3? (and why it absorbs better)",
    description:
      "A plain-English guide to liposomal vitamin D3 — what a liposome is, how buccal absorption works, and why a liposomal spray can be more bioavailable than a standard tablet.",
    excerpt:
      "Liposomes are microscopic fat bubbles that shield vitamin D3 on its way into your bloodstream. Here is how the format works, and why it tends to absorb better than tablets.",
    category: "Absorption science",
    readMins: 6,
    datePublished: "2026-01-14",
    heroImage: "/img/lifestyle/liposome-droplets.jpg",
    tldr: [
      "A liposome is a microscopic bubble made of the same phospholipids as your own cell membranes.",
      "Wrapping vitamin D3 inside a liposome protects it from being broken down by stomach acid and bile.",
      "A liposomal oral spray also allows some absorption directly through the lining of the cheek (buccal absorption).",
      "Published research suggests liposomal delivery can meaningfully improve vitamin D3 bioavailability compared with standard tablets.",
      "Vitamin D contributes to the normal function of the immune system and to the maintenance of normal bones.",
    ],
    sections: [
      {
        heading: "What is a liposome?",
        paragraphs: [
          "A liposome is a microscopic sphere built from phospholipids — the same family of fat molecules that make up the membrane around every cell in your body. Because phospholipids have a water-loving head and a water-fearing tail, they naturally arrange themselves into a tiny double-walled bubble when mixed with water. That bubble can carry a passenger in its protected core.",
          "In a liposomal supplement, the passenger is the active nutrient. For Vitzou, that means vitamin D3 (and its partner, vitamin K2) is encapsulated inside the liposome rather than sitting loose in oil or pressed into a tablet. The fatty shell acts like a delivery capsule, keeping the vitamin intact until it reaches the places where your body can take it up.",
        ],
      },
      {
        heading: "Why does encapsulation help absorption?",
        paragraphs: [
          "Vitamin D3 is fat-soluble, which means it needs fat and bile to be absorbed from the gut — and along that journey a portion is degraded by stomach acid and digestive enzymes before it ever reaches the bloodstream. A liposome shields its cargo through this harsh environment, so more of the active vitamin survives the trip.",
          "An oral spray adds a second route. When you spray it against the inside of your cheek and hold it there, part of the dose can be absorbed directly across the thin, blood-rich buccal membrane in your mouth — bypassing the digestive tract altogether. The remainder is swallowed and absorbed lower down, still wrapped in its protective liposomal coat.",
        ],
      },
      {
        heading: "Liposomal spray versus a standard tablet",
        paragraphs: [
          "Standard vitamin D tablets and softgels work — but they rely entirely on gut absorption, and how much you actually take up varies with your digestion, the fat content of your last meal, and your gut health. Published research has shown that liposomal delivery can increase the bioavailability of fat-soluble nutrients like vitamin D3 relative to conventional oral forms.",
          "For most people the practical upshot is simple: a liposomal spray is an easy, tablet-free way to take a consistent daily dose, which matters because vitamin D works best when topped up steadily rather than in occasional large amounts.",
        ],
      },
      {
        heading: "Who might find a liposomal format useful?",
        paragraphs: [
          "Anyone who struggles to swallow tablets, who follows a vegan diet, or who simply wants a fuss-free daily routine may prefer a spray. It is also a tidy option for people who have been advised to keep their vitamin D topped up through the darker months of the year.",
          "If you have a digestive condition, take prescription medication, or are pregnant or breastfeeding, speak to your GP or pharmacist before starting any new supplement so it fits safely with your circumstances.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is liposomal vitamin D3 better than a tablet?",
        a: "Liposomal delivery is designed to protect vitamin D3 through digestion and allow some absorption through the cheek lining, and published research suggests it can improve bioavailability versus standard tablets. Tablets still work well for many people — the liposomal format is mainly about consistency and convenience.",
      },
      {
        q: "How long does a liposomal spray take to absorb?",
        a: "Part of the dose can begin absorbing across the buccal membrane within minutes of holding the spray against your inner cheek; the rest is absorbed through the gut over the following hours.",
      },
      {
        q: "Does liposomal vitamin D taste unpleasant?",
        a: "Vitzou's spray is sugar-free and formulated to be palatable. Holding it briefly against the inner cheek, rather than spraying onto the tongue, gives the best experience and absorption.",
      },
    ],
    related: ["vitamin-d3-vs-k2", "how-to-take-vitamin-d-spray", "vegan-vitamin-d3-algae"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "vitamin-d3-vs-k2",
    title: "Vitamin D3 and K2: why you should take them together",
    description:
      "Vitamin D3 raises calcium absorption; vitamin K2 helps direct that calcium to your bones. Here is the science behind the pairing, and why MK-7 is the K2 form to look for.",
    excerpt:
      "D3 increases the calcium your body absorbs. K2 activates the proteins that put that calcium where it belongs. Here is why the two work best as a pair.",
    category: "Vitamin pairing",
    readMins: 7,
    datePublished: "2026-01-21",
    heroImage: "/img/lifestyle/green-leaf-droplets.jpg",
    tldr: [
      "Vitamin D3 contributes to the normal absorption and use of calcium.",
      "Vitamin K2 contributes to the maintenance of normal bones.",
      "K2 activates osteocalcin and matrix Gla protein — the proteins that help direct calcium into bone.",
      "MK-7 is a long-acting form of K2 that stays in the bloodstream longer than MK-4.",
      "Taking D3 alongside K2 is a logical pairing because they act on the same calcium pathway.",
    ],
    sections: [
      {
        heading: "What does vitamin D3 actually do with calcium?",
        paragraphs: [
          "Vitamin D3's best-known job is calcium management. It contributes to the normal absorption of calcium from the food you eat, raising the amount available in your blood. This is why vitamin D contributes to the maintenance of normal bones and teeth — without enough of it, you simply absorb less of the calcium in your diet.",
          "But absorbing more calcium is only the first half of the story. Once calcium is in your bloodstream, your body still needs to escort it to the right destination: your skeleton, rather than soft tissue. That is where vitamin K2 comes in.",
        ],
      },
      {
        heading: "How vitamin K2 directs calcium",
        paragraphs: [
          "Vitamin K2 contributes to the maintenance of normal bones, and it does so by activating a small set of calcium-binding proteins. Two are particularly relevant. Osteocalcin, made in bone, can only bind calcium into the bone matrix once K2 has activated it. Matrix Gla protein is associated with keeping calcium within its intended tissues.",
          "Without sufficient K2, these proteins remain in an inactive state and cannot do their job effectively. The intuitive way to picture it: D3 brings more calcium guests into the building, and K2 shows them to the right rooms.",
        ],
      },
      {
        heading: "MK-7 versus MK-4: which form of K2?",
        paragraphs: [
          "K2 comes in several sub-types known as menaquinones. The two most discussed are MK-4 and MK-7. MK-4 is cleared from the body quickly, so it tends to require frequent, larger doses to maintain levels. MK-7 has a much longer half-life, meaning a single daily dose can keep activity steady around the clock.",
          "For a once-a-day supplement, MK-7 is the practical choice — which is why Vitzou pairs its vitamin D3 with 75µg of K2 as MK-7. A plant-fermentation source also keeps the K2 suitable for a vegan formulation.",
        ],
      },
      {
        heading: "Do you have to take them together?",
        paragraphs: [
          "There is no rule that they must be in the same product, but it is convenient and logical to combine them, because they act on two ends of the same calcium pathway. Taking higher-dose D3 over a long period while paying no attention to K2 means activating less of the machinery that puts absorbed calcium to good use.",
          "If you take a blood-thinning medication such as warfarin, vitamin K can interact with it — so always check with your GP or pharmacist before taking a K2-containing supplement.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I take vitamin D without K2?",
        a: "Yes, and many people do. However, because vitamin K2 contributes to the maintenance of normal bones by helping direct absorbed calcium, pairing the two is a sensible approach — especially when taking vitamin D regularly over the long term.",
      },
      {
        q: "Is MK-7 better than MK-4?",
        a: "MK-7 has a longer half-life, so it maintains steadier levels from a single daily dose, which makes it well suited to an everyday supplement. MK-4 is cleared faster and typically needs more frequent dosing.",
      },
      {
        q: "How much K2 should go with vitamin D3?",
        a: "Vitzou provides 75µg of K2 (MK-7) alongside 2000 IU of vitamin D3 per daily dose. If you have specific health needs or take medication, ask your GP or pharmacist what is right for you.",
      },
    ],
    related: ["what-is-liposomal-vitamin-d3", "signs-of-low-vitamin-d", "how-to-take-vitamin-d-spray"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "signs-of-low-vitamin-d",
    title: "Common signs of low vitamin D (and what to do)",
    description:
      "Tiredness, low mood in winter and aching muscles are sometimes linked to low vitamin D. Here are the common signs, why a blood test is the only way to know, and when to see your GP.",
    excerpt:
      "Low vitamin D is common in the UK, especially in winter. Here are the signs people often notice — and why a blood test, not a symptom checklist, is the only way to know for sure.",
    category: "Deficiency & signs",
    readMins: 6,
    datePublished: "2026-01-28",
    heroImage: "/img/lifestyle/office-worker.jpg",
    tldr: [
      "Around 1 in 6 UK adults has a vitamin D level below the recommended threshold, and the figure is higher in winter.",
      "Commonly reported experiences include tiredness, low mood in darker months and aching muscles — but these are non-specific.",
      "A symptom checklist cannot diagnose low vitamin D; only a blood test can confirm your level.",
      "Vitamin D contributes to the normal function of the immune system and to normal muscle function.",
      "See your GP or pharmacist if you are concerned, feel persistently unwell, or want a test arranged.",
    ],
    sections: [
      {
        heading: "How common is low vitamin D in the UK?",
        paragraphs: [
          "Low vitamin D is widespread in the UK. Public health surveys suggest that around one in six adults has a blood level below the recommended threshold across the year, and that proportion rises through the winter when sunlight is scarce. People with darker skin, those who spend little time outdoors, and those who keep most of their skin covered are more likely to be affected.",
          "This is not a fringe concern — it is precisely because low vitamin D is so common that UK health bodies suggest many people consider a supplement during the darker months.",
        ],
      },
      {
        heading: "Signs people often notice",
        paragraphs: [
          "Because vitamin D is involved in so many systems, the experiences people associate with low levels are broad and non-specific. Persistent tiredness, lower mood during the short days of winter, and aching or weak-feeling muscles are among the most commonly reported. Some people also notice they seem to catch more coughs and colds in winter.",
          "It is important to be honest about the limits here: every one of those experiences has many possible causes. Feeling tired does not mean you are low in vitamin D, and feeling fine does not guarantee you are not. That is why the next step matters.",
        ],
      },
      {
        heading: "Why a blood test is the only way to know",
        paragraphs: [
          "There is no reliable way to read your vitamin D status from how you feel. The only way to know your level is a simple blood test that measures 25-hydroxyvitamin D — the form your body stores. Your GP can arrange one, and home test kits are also available, though it is wise to discuss the results with a healthcare professional.",
          "Knowing your number turns guesswork into a plan: it tells you whether a maintenance dose is sensible, or whether you need tailored advice.",
        ],
      },
      {
        heading: "When to see your GP",
        paragraphs: [
          "Please see your GP or pharmacist if you feel persistently unwell, if tiredness or low mood is affecting your daily life, or if you simply want a test arranged and advice on what to do next. This is especially important if you are pregnant or breastfeeding, have a health condition affecting how you absorb nutrients, or take regular medication.",
          "Vitamin D supplements support a normal, healthy body — vitamin D contributes to the normal function of the immune system and to normal muscle function — but they are not a substitute for medical care, and this article is general information rather than personal medical advice.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can low vitamin D make you tired?",
        a: "Tiredness is one of the experiences people commonly associate with low vitamin D, but it is non-specific and has many possible causes. A blood test is the only way to confirm your vitamin D level. If tiredness is affecting your life, see your GP.",
      },
      {
        q: "How do I know if I'm low in vitamin D?",
        a: "You cannot tell reliably from symptoms alone. The only accurate way to know is a blood test measuring 25-hydroxyvitamin D, which your GP can arrange. Home test kits exist, but discuss results with a healthcare professional.",
      },
      {
        q: "Should I just start taking a supplement?",
        a: "UK guidance suggests many people consider a daily supplement during the autumn and winter. If you have a health condition, take medication, or are pregnant or breastfeeding, check with your GP or pharmacist first.",
      },
    ],
    related: ["vitamin-d-in-winter-uk", "what-is-liposomal-vitamin-d3", "how-to-take-vitamin-d-spray"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "vitamin-d-in-winter-uk",
    title: "Why your vitamin D drops in a UK winter",
    description:
      "Between October and March the UK sun is too weak for your skin to make vitamin D. Here is the latitude science, the official guidance to consider supplementing, and how to stay topped up.",
    excerpt:
      "From October to March, the sun across the UK sits too low for your skin to make vitamin D — no matter how long you stay out. Here is why, and what the official guidance suggests.",
    category: "Seasonal health",
    readMins: 6,
    datePublished: "2026-02-04",
    heroImage: "/img/lifestyle/morning-routine.jpg",
    tldr: [
      "Your skin makes vitamin D from UVB sunlight, which is too weak in the UK from roughly October to March.",
      "The UK's northerly latitude means the winter sun sits too low in the sky to drive vitamin D synthesis.",
      "Official UK guidance suggests considering a daily 10µg (400 IU) vitamin D supplement during autumn and winter.",
      "Vitamin D contributes to the normal function of the immune system — relevant during the cold-and-flu season.",
      "Topping up steadily through winter is more effective than occasional large doses.",
    ],
    sections: [
      {
        heading: "How your skin makes vitamin D",
        paragraphs: [
          "Vitamin D is often called the sunshine vitamin because most of your supply is made in your skin, not eaten. When ultraviolet B (UVB) rays from sunlight hit your skin, they convert a cholesterol-derived compound into vitamin D3, which your body then activates. In the summer, short, regular exposure to midday sun is usually enough for many people to maintain healthy levels.",
          "The catch is that this only works when there is enough UVB reaching the ground — and in a UK winter, there simply isn't.",
        ],
      },
      {
        heading: "Why the UK winter sun can't help",
        paragraphs: [
          "The UK sits at a high northern latitude. In winter, the sun never climbs high enough in the sky, and its rays pass through a thicker slice of atmosphere that filters out most of the UVB. The result is that between roughly October and March, sunlight across the UK is too weak to trigger meaningful vitamin D production in the skin — however long you stay outside, and whatever the temperature.",
          "Shorter days, more time indoors, and covering up against the cold all compound the effect. This is why vitamin D levels in the population reliably dip through winter and into early spring.",
        ],
      },
      {
        heading: "What the official guidance suggests",
        paragraphs: [
          "Because of this seasonal gap, UK health guidance suggests that adults and children over the age of one consider taking a daily supplement containing 10 micrograms (400 IU) of vitamin D during the autumn and winter months. Some groups — including people who get little sun exposure year-round and those with darker skin — are advised to consider supplementing throughout the year.",
          "Vitzou's daily dose provides 2000 IU, a higher maintenance level within commonly used ranges; if you are unsure what dose suits you, your GP or pharmacist can advise.",
        ],
      },
      {
        heading: "Staying topped up through the dark months",
        paragraphs: [
          "Vitamin D is fat-soluble and stored in the body, but those stores built up over summer steadily deplete across winter. Keeping levels stable is best achieved with a consistent daily routine rather than occasional large doses, which is part of why a once-a-day spray suits the season so well.",
          "Maintaining your vitamin D through winter supports normal immune function during the months when coughs and colds circulate most — vitamin D contributes to the normal function of the immune system.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I get enough vitamin D from the sun in a UK winter?",
        a: "No. From roughly October to March, the sun across the UK is too low in the sky for its UVB rays to trigger meaningful vitamin D production in your skin, regardless of how long you stay outside.",
      },
      {
        q: "When should I take a vitamin D supplement in the UK?",
        a: "UK guidance suggests considering a daily vitamin D supplement during the autumn and winter months. Some people who get little sun year-round are advised to consider supplementing all year. Ask your GP or pharmacist if unsure.",
      },
      {
        q: "Does food provide enough vitamin D?",
        a: "Few foods are naturally rich in vitamin D, so diet alone rarely covers the winter gap for most people. This is why supplementation is widely suggested during the darker months.",
      },
    ],
    related: ["signs-of-low-vitamin-d", "vegan-vitamin-d3-algae", "what-is-liposomal-vitamin-d3"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "vegan-vitamin-d3-algae",
    title: "Vegan vitamin D3: how algae-derived D3 works",
    description:
      "Most vitamin D3 comes from sheep's wool. Algae- and lichen-derived D3 is molecularly identical but entirely plant-based — here is how vegan D3 works and why sourcing matters.",
    excerpt:
      "Most vitamin D3 on the shelf comes from sheep's wool. Algae-derived D3 is the identical molecule, made without animals. Here is how vegan D3 works.",
    category: "Vegan sourcing",
    readMins: 5,
    datePublished: "2026-02-11",
    heroImage: "/img/lifestyle/plant-leaf.jpg",
    tldr: [
      "Most vitamin D3 supplements are made from lanolin, an oil extracted from sheep's wool — so they are not vegan.",
      "Vegan D3 is sourced from algae or lichen, which naturally produce the same vitamin D3 molecule.",
      "Algae-derived D3 is molecularly identical to lanolin-derived D3, so your body uses it the same way.",
      "Vegan D3 (D3, not D2) gives plant-based eaters the more effective form without animal ingredients.",
      "Vitzou's D3 is algae-derived and the formulation is Vegan Society registered.",
    ],
    sections: [
      {
        heading: "Where most vitamin D3 comes from",
        paragraphs: [
          "Here is a fact that surprises many people: the overwhelming majority of vitamin D3 supplements on sale are derived from lanolin — a waxy oil extracted from sheep's wool. It is an efficient, well-established source, but it means a standard D3 tablet or capsule is not suitable for vegans, and not always obvious about it.",
          "For anyone following a plant-based diet, that creates a genuine dilemma, because D3 is the form the body uses most effectively. The good news is that lanolin is no longer the only option.",
        ],
      },
      {
        heading: "How algae makes vitamin D3",
        paragraphs: [
          "Certain species of algae and lichen naturally synthesise vitamin D3 — the very same molecule animals produce. Cultivated in controlled conditions and exposed to UV light, these organisms generate D3 that can be gently extracted and purified for use in supplements. No animals are involved at any stage.",
          "This matters because it solves the long-standing trade-off for vegans. The plant-based form D2 (ergocalciferol) exists, but research generally finds D3 more effective at raising and maintaining blood levels. Algae-derived D3 lets you have the more effective molecule and a fully plant-based source.",
        ],
      },
      {
        heading: "Is vegan D3 as good as the animal-derived version?",
        paragraphs: [
          "Yes — because it is the same molecule. Vitamin D3 is vitamin D3 regardless of whether it began life in sheep's wool or in algae; your body cannot tell the difference and processes it identically. The only meaningful distinction is the source, and therefore who can use it with a clear conscience.",
          "Vitzou uses algae-derived D3, paired with K2 from plant fermentation, in a formulation that is registered with the Vegan Society. So you get the molecularly identical, effective form of the vitamin with no animal-derived ingredients.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is vitamin D3 vegan?",
        a: "Standard vitamin D3 usually isn't — most is derived from lanolin (sheep's wool). However, algae- and lichen-derived D3 is fully plant-based and molecularly identical, which is what makes a vegan D3 possible. Vitzou uses algae-derived D3.",
      },
      {
        q: "Is vegan D3 (algae) as effective as regular D3?",
        a: "Yes. Algae-derived D3 is the same molecule as lanolin-derived D3, so your body absorbs and uses it identically. It is also generally more effective than the plant form D2 at raising and maintaining blood levels.",
      },
      {
        q: "What's the difference between D2 and D3?",
        a: "D2 (ergocalciferol) comes from plants and fungi; D3 (cholecalciferol) is the form humans make in skin. Research generally finds D3 more effective at raising blood levels — and algae-derived D3 lets vegans access that form.",
      },
    ],
    related: ["what-is-liposomal-vitamin-d3", "vitamin-d3-vs-k2", "vitamin-d-in-winter-uk"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "how-to-take-vitamin-d-spray",
    title: "How to take a vitamin D spray for best absorption",
    description:
      "Get the most from a liposomal vitamin D spray: two sprays to the inner cheek, hold for around 30 seconds, take with a meal containing fat, and keep it consistent every day.",
    excerpt:
      "A few small habits help you get the most from a liposomal vitamin D spray. Here is the simple daily method — and the common mistakes that reduce absorption.",
    category: "How to use",
    readMins: 4,
    datePublished: "2026-02-18",
    heroImage: "/img/lifestyle/bottle-in-hand.jpg",
    tldr: [
      "Spray twice against the inside of your cheek — not onto the tongue or down the throat.",
      "Hold it in the mouth for around 30 seconds before swallowing to allow buccal absorption.",
      "Take it with or after a meal containing some fat, since vitamin D is fat-soluble.",
      "Consistency matters most: take it at the same time every day to keep levels steady.",
      "Suitable for adults and children aged 12 and over; check with a GP or pharmacist for younger ages or if pregnant.",
    ],
    sections: [
      {
        heading: "The simple daily method",
        paragraphs: [
          "Using a liposomal spray takes seconds. Shake the bottle gently, then deliver two sprays against the inside of one cheek — aim for the soft tissue rather than the tongue or the back of the throat. The inner cheek has a thin, blood-rich lining that allows part of the dose to be absorbed directly.",
          "Then simply hold it in your mouth for around 30 seconds before swallowing. This brief pause is the single most useful habit: it gives the liposomes time to make contact with the buccal membrane before the rest is swallowed and absorbed through the gut.",
        ],
      },
      {
        heading: "Why timing it with a meal helps",
        paragraphs: [
          "Vitamin D and K2 are both fat-soluble, which means they are absorbed more readily in the presence of dietary fat. Taking your spray with or just after a meal that contains some fat — breakfast with a little oil, nuts, avocado or seeds, for example — gives the swallowed portion the best conditions to be taken up.",
          "There is no need to obsess over this. A normal meal is plenty; you do not need a high-fat meal specifically. The aim is simply to avoid taking it on a completely empty stomach if you can.",
        ],
      },
      {
        heading: "Consistency beats perfection",
        paragraphs: [
          "Vitamin D works best when your level is kept topped up steadily, so the most important factor by far is taking it every day. Anchoring the spray to an existing daily habit — beside your toothbrush, or next to the kettle — makes it far easier to remember than relying on willpower.",
          "If you miss a day, simply carry on as normal the next day; there is no need to double up. A steady, unremarkable daily routine is exactly what keeps your levels stable through the seasons.",
        ],
      },
      {
        heading: "Who can use it",
        paragraphs: [
          "Vitzou's spray is suitable for adults and children aged 12 and over at the stated dose. Do not exceed the recommended daily amount, and keep supplements out of the reach of young children.",
          "If you are pregnant or breastfeeding, give it to a child under 12, take regular medication (particularly blood thinners, given the K2 content), or have a health condition, check with your GP or pharmacist first so it fits your circumstances safely.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many sprays of vitamin D should I take?",
        a: "Vitzou's daily dose is two sprays against the inner cheek, providing 2000 IU of vitamin D3 and 75µg of K2 (MK-7). Do not exceed the recommended daily amount.",
      },
      {
        q: "Should I take a vitamin D spray with food?",
        a: "Yes — taking it with or after a meal containing some fat helps absorption, because vitamin D and K2 are fat-soluble. A normal meal is enough; you don't need a specifically high-fat one.",
      },
      {
        q: "What time of day is best to take vitamin D?",
        a: "The best time is whenever you'll remember to take it consistently every day. Many people find pairing it with breakfast works well, both for routine and because it's taken with food.",
      },
      {
        q: "Can children take a vitamin D spray?",
        a: "Vitzou's spray is suitable for adults and children aged 12 and over. For younger children, ask your GP or pharmacist, as UK guidance recommends a specific lower daily amount for children.",
      },
    ],
    related: ["what-is-liposomal-vitamin-d3", "vitamin-d3-vs-k2", "vitamin-d-in-winter-uk"],
  },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
