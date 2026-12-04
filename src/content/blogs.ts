/**
 * Mahira's blog posts, transcribed from "Blog Post - Mahira" (16 essays).
 * Only spelling/typing slips were corrected; wording and arguments are hers.
 *
 * To add a post: copy one object, give it a unique `slug`, a `title`, a `topic`
 * and its `paragraphs` (one string per paragraph). Newest posts can go first.
 * `cover` is optional: put an image in public/images/ and set 'images/file.jpg'.
 */
export interface Post {
  slug: string
  title: string
  topic: string
  /** Approximate reading time in minutes. */
  minutes: number
  paragraphs: string[]
  cover?: string
}

export const posts: Post[] = [
  {
    "slug": "what-actually-happens-inside-you-when-you-skip-breakfast",
    "title": "What Actually Happens Inside You When You Skip Breakfast?",
    "topic": "Biochemistry",
    "minutes": 1,
    "paragraphs": [
      "Every time I skip breakfast and rush to my classes, the same thing repeats: the teacher talks, and I think about toast. By eleven, I’ve absorbed nothing except the smell from my school canteen. I wanted to know why my body hijacks my attention, which made me look up what’s happening inside.",
      "Overnight, our blood glucose begins to fall. The pancreas responds by reducing the insulin levels, a hormone which stores glucose and releases glucagon, which signals the liver to break down glycogen into glucose. This keeps the brain supplied for roughly twelve to twenty four hours. As glycogen runs low, the body shifts towards lipolysis, mobilising fatty acids from adipose tissue, while the liver produces glucose through glycogenesis and later ketone bodies. Meanwhile, the ghrelin levels are rising, intensifying hunger. Intermittent fasting advocates claim that this switch drives weight loss and better insulin sensitivity. Evidence suggests benefits mirror calorie restriction, rather than being something out of the box.",
      "So my brain isn’t starving by eleven; my liver is still feeding it. What I feel is an outcome of the hormonal activity, ghrelin insisting I eat, which competes with the lecture for my attention. Fasting isn’t inherently harmful or miraculous. For me though, breakfast is the best way to actually focus in class."
    ]
  },
  {
    "slug": "why-does-sugar-feel-so-good-and-then-so-bad",
    "title": "Why Does Sugar Feel so Good and then so Bad?",
    "topic": "Biochemistry",
    "minutes": 1,
    "paragraphs": [
      "Picture it: a paper bag of churros, still hot, cinnamon sugar sticking to your fingers. You dip one into thick chocolate and bite through the crisp ridges and you feel like you have achieved everything in life, but an hour later you're sluggish, irritable and craving more. Sounds familiar? I wanted to understand the biology behind this crash.",
      "Sugar cravings begin in the brain: it triggers dopamine release in reward pathways, reinforcing appeals. Monosaccharides and disaccharides like sucrose need little digestion, unlike the fibre rich complex carbohydrates, so they flood the bloodstream quickly. Foods with a high glycaemic index cause a glucose spike as the pancreas’s beta cells respond with a surge of insulin which drives glucose into muscle and liver cells. Sometimes the response overshoots, causing reactive hypoglycaemia which is the dip behind tiredness and poor concentration. Repeated over years, constant insulin demand can reduce cellular sensitivity which is a key step towards type-2 diabetes as it causes insulin resistance.",
      "So the joy is the dopamine levels rising and the crash is biology catching up. One churro won't be the reason behind diabetes, but India being a country with over 100 million people living with it shows how daily habits strongly shape that risk. I’ll still queue for hot churros with a good hot chocolate dip, just less often, and maybe followed with a short walk afterwards."
    ]
  },
  {
    "slug": "how-does-a-paracetamol-tablet-know-where-the-pain-is",
    "title": "How Does a Paracetamol Tablet Know Where the Pain Is?",
    "topic": "Pharmaceutical Research",
    "minutes": 1,
    "paragraphs": [
      "When my mom handed me a paracetamol for my headache, I braced myself for that familiar bitter taste. But as I swallowed it, a different thought replaced my usual complaint “how does this tiny white tablet know my pain is in my head and not my knee?” After my research the answer really surprised me.",
      "The truth is, it doesn’t. After ingestion, paracetamol is absorbed mainly in the small intestine and enters the hepatic portal vein, undergoing first-pass metabolism in the liver before reaching systemic circulation. From there, it distributes throughout the body and readily crosses the blood-brain barrier. Its analgesic effect is thought to come largely from inhibiting cyclooxygenase (COX) enzymes in the central nervous system, reducing synthesis of prostaglandins, molecules that amplify pain signalling. The liver then conjugates most of the drug via glucuronidation and sulphation for renal excretion. A small fraction is oxidised by cytochrome P450 enzymes into the toxic metabolite NAPQI, normally neutralised by glutathione.",
      "So paracetamol isn't a guided missile. It spreads everywhere, but only makes a difference where its target enzymes are busy making pain-amplifying prostaglandins. That’s also why dosage matters: exceed it, and glutathione runs out, leaving NAPQI to damage liver cells. Next time, I’ll swallow the bitterness with more respect."
    ]
  },
  {
    "slug": "can-your-smartwatch-really-detect-a-heart-problem",
    "title": "Can Your Smartwatch Really Detect a Heart Problem?",
    "topic": "Healthcare Innovations",
    "minutes": 1,
    "paragraphs": [
      "In the Apple Heart Study, over 400,000 people wore smartwatches that monitored their pulse. About 2000 received alerts for an irregular rhythm. Yet when they were followed up with an ECG patch, only around a third actually showed atrial fibrillation. That gap made me wonder: what is my watch actually measuring?",
      "Smartwatches mostly use photosplethysmography (PPG). Green LEDs shine into the skin, and haemoglobin strongly absorbs it; with each heartbeat, arterial blood volume rises, changing how much light reflects back to the photodiode. Oxygen saturation relies on red and infrared light, since deoxyhaemoglobin is more infrared. Some watches add a single-lead ECG, recording the heart’s electrical depolarization originating at the sinoatrial node but these signals are fragile. Motion artefacts, loose straps, cold induced vasoconstriction and higher melanin levels, which also absorb light, distort readings. A single lead cannot detect most heart attacks, and intermittent arrhythmias may be missed entirely.",
      "So can your smartwatch detect a heart problem? Sometimes yes but more than that it estimates rather than diagnosing the problem prompting life changing check ups. However, false alarms and false reassurances due to the limitations are the real risks."
    ]
  },
  {
    "slug": "is-the-protein-powder-in-your-gym-bag-really-necessary",
    "title": "Is the Protein Powder in Your Gym Bag Really Necessary?",
    "topic": "Biochemistry",
    "minutes": 1,
    "paragraphs": [
      "Walk into any gym and the first thing you'll notice is a giant tub of chocolate whey protein, furiously being shaken and consumed between sets. Friends my age swear by it, while my mom insists her dal does the same job. To settle this argument I turned to biochemistry as both can't be entirely right.",
      "Dietary protein is hydrolysed by pepsin in the stomach and by pancreatic proteases such as trypsin in the duodenum, then absorbed as amino acids and small peptides via active transport across the small intestinal epithelium. Intense resistance exercise causes microscopic damage to muscle fibres and elevates both muscle protein synthesis and breakdown. Net growth occurs only when synthesis exceeds breakdown, reflected in positive nitrogen balance. Leucine is the key trigger as it activates the mTORC1 signalling pathway, switching on ribosomal translation of the new actin and myosin. Whey is rapidly digested and leucine-rich, producing a sharp rise in plasma amino acids after training. Dal by contrast is lower in leucine and methionine and contains trypsin inhibitors that reduce digestibility.",
      "So both sides have a point. For moderately young teenagers a balanced diet with dal, eggs, milk can maintain positive nitrogen balance, but during high intensity workout session protein demand in the body rises, so whey offers a convenient, highly digestible, leucine rich way to meet it, especially straight after workouts. In conclusion protein powder can be consumed to complement meals rather than replace them."
    ]
  },
  {
    "slug": "why-cant-you-just-take-antibiotics-for-a-cold",
    "title": "Why Can't You Just Take Antibiotics for a Cold?",
    "topic": "Public Health Awareness",
    "minutes": 1,
    "paragraphs": [
      "Every time the weather changes, half of my friends come to class sniffling and coughing. Someone always suggests antibiotics, convinced they’ll speed things up. It might sound logical but biologically it makes no sense. To understand why, we need to understand what’s actually infecting us and what antibiotics are designed to attack.",
      "Most colds are caused by rhinoviruses, acellular particles of RNA enclosed in a protein capsid, with no metabolisms of their own. They can only replicate in the host cells, using our 80S ribosomes. Bacteria however are prokaryotes with their own 70S ribosomes and a peptidoglycan cell wall. Antibiotics exploit these differences through selective toxicity: penicillin inhibits transpeptidase that cross link peptidoglycan, while tetracyclines bind 30S ribosomal subunit, blocking translation. Viruses possess neither target. Taking antibiotics unnecessarily still creates a selection pressure on bacteria in our bodies. Variants with resistance genes, arise by mutation or gained through plasmid transfer, reproduction by binary fission and passing on the traits.",
      "Over time, resistant populations spread; antimicrobial resistance directly caused an estimated 1.27 million deaths in 2019. A cold meanwhile, is cleared on its own through our own immune system as B lymphocytes secrete specific antibodies and memory cells. So for my friends the real prescription is rest and patience rather than antibiotics."
    ]
  },
  {
    "slug": "why-does-a-fever-make-you-feel-worse-when-it-is-helping-you",
    "title": "Why Does a Fever Make You Feel Worse When It Is Helping You?",
    "topic": "Biomedical Science",
    "minutes": 1,
    "paragraphs": [
      "You wake up shivering under two blankets, your teeth chattering yet the thermometer reads a 37°C. You feel freezing cold while your body is burning, aching in every muscle. It seems like something has malfunctioned. In reality, your body is doing exactly what it was designed to do: fight an infection.",
      "When pathogens invade our body, macrophages release cytokines that act as pyrogens. These stimulate the hypothalamus to produce prostaglandin E2, raising the body’s temperature set point. Homeostatic negative feedback now treats 37°C as too cold, triggering shivering to generate heat and vasoconstriction of skin arterioles to reduce heat loss. That is why you don't feel cold. The higher temperature slows the pathogen replication process and enhances phagocytosis and lymphocyte proliferation, as many immune reactions are enzyme controlled and accelerate with moderate heat. However, high temperatures risk denaturing human enzymes, altering their active sites. Meanwhile, the same cytokines cause fatigue, aches, and loss of appetite which is why you feel worse.",
      "Antipyretics such as paracetamol inhibit COX enzymes, reducing prostaglandin E2 and lowering the set point. They are useful for comfort, rest and staying hydrated, not because a moderate fever is dangerous but if it persists or any fever in infants needs medical attention."
    ]
  },
  {
    "slug": "are-there-really-plastic-particles-in-your-blood",
    "title": "Are There Really Plastic Particles in Your Blood?",
    "topic": "Public Health Awareness",
    "minutes": 1,
    "paragraphs": [
      "Picture your morning tea in a paper cup, its thin plastic lining softening as the hot liquid swirls inside it. In 2022, Dutch researchers examined blood samples of 22 healthy volunteers to find plastic from nearly 80% of them. So could the plastic all around us really be circulating inside our bodies?",
      "Microplastics are particles under 5 mm, while nanoplastics are smaller than 1 µm. They enter the body through ingestion of contaminated food and water, and by inhalation of airborne fibres from synthetic clothing. In the small intestine, nanoplastics may cross the epithelium through endocytosis and in the lungs, the alveolar walls offer another route into capillaries because many plastics are hydrophobic, they interact with the phospholipid bilayer and disrupt membrane fluidity. Once circulating, particles may trigger macrophages to release inflammatory cytokines and generate reactive oxygen species causing oxidative stress. Plastics may also carry additives like bisphenol A, which disrupt endocrine signalling.",
      "Evidence is growing but incomplete. A 2026 European Heart Journal study linked microplastics in blood to cardiovascular disease, though its authors stressed this shows a strong association rather than proof of causation. Measurement methods and contamination during testing also remains as limitation, until science catches up, separating contact between plastics and hot food and drinks seems a sensible precaution."
    ]
  },
  {
    "slug": "why-do-some-medicines-say-take-after-food",
    "title": "Why Do Some Medicines Say 'Take After Food'?",
    "topic": "Pharmaceutical Research",
    "minutes": 1,
    "paragraphs": [
      "The pharmacist hands you a strip of tablets and says, “Take after food.” You nod and then swallow on an empty stomach because you’re running late. It feels like a minor detail, but this tiny detail is rooted in chemistry, and ignoring it changes how these medicines work.",
      "The stomach’s pH, around 1.5–3.5, influences whether a drug is ionised, weak acids such as aspirin remain largely unionised in acidic conditions, making them lipid-soluble enough to diffuse across the phospholipid bilayer. But NSAIDs like aspirin and ibuprofen also inhibit COX-1, reducing prostaglandins that maintain the protective gastric mucus layer, so on an empty stomach they can irritate the lining. Food acts as a buffer and physical barrier, raising gastric pH and slowing gastric emptying. Fatty meals also stimulate bile release, whose salts form micelles that improve absorption of lipophilic drugs. Conversely, calcium in milk chelates tetracyclines which reduces absorption so some medicines require an empty stomach.",
      "So “take after food” is not a casual suggestion; it reflects how pH, solubility and membrane transport shape a drug's journey. Some instructions protect your stomach while the others protect absorption. Ignoring them can mean avoidable side effects or a medicine that works less effectively. When unsure, ask the pharmacist rather than guessing."
    ]
  },
  {
    "slug": "why-is-your-morning-chai-so-hard-to-give-up",
    "title": "Why Is Your Morning Chai So Hard to Give Up?",
    "topic": "Pharmaceutical Research",
    "minutes": 1,
    "paragraphs": [
      "It’s 6 a.m. in exam week, and my day doesn’t start until the first sip of chai. Skip it, and a dull, throbbing headache creeps in by noon. I used to call it a habit, but the cause is molecular. What is the cup actually doing inside your mind?",
      "As the neurons use up ATP, adenosine gets accumulated in the synaptic space and binds to A1 and A2A receptors, inhibiting neurotransmitter release and promoting drowsiness. Caffeine’s molecular shape closely resembles adenosine, so it fits the receptor’s binding sites but does not activate them. Acting as a competitive antagonist, it occupies the sites and prevents adenosine from binding to them, so tiredness signals are delayed, not removed. With regular use, neurons respond by increasing receptor numbers, so the same dose blocks less: this is tolerance. Skip the chai, and adenosine floods with extra receptors while cerebral blood vessels dilate causing headaches.",
      "So chai doesn’t actually create energy, it suppresses tiredness temporarily, borrowing alertness while adenosine builds up. In exam season a cup before a paper can help but late night doses disrupt sleep, which is when adenosine levels drop. With a half-life of around five hours, caffeine means my last cup stays before afternoon."
    ]
  },
  {
    "slug": "why-does-a-cut-apple-turn-brown-but-a-lemon-squeezed-one-doe",
    "title": "Why Does a Cut Apple Turn Brown but a Lemon-Squeezed One Doesn't?",
    "topic": "Biochemistry",
    "minutes": 1,
    "paragraphs": [
      "I packed apple slices for college, and by lunch they turned into an unappetising brown. However, my friend’s slices squeezed with lemon looked freshly cut. Same fruit, same bag but different outcome. It felt like some kitchen sorcery, but it’s really enzyme biology. So why does this actually happen?",
      "In an intact apple, phenolic compounds are stored in vacuoles, separated from the polyphenol oxidase (PPO). Cutting ruptures the cells, letting substrate and enzyme mix. PPO catalyses the oxidation of phenols by atmospheric oxygen into quinones, which polymerise into brown melanin pigments. Lemon juice stops this in two ways: its citric acid lowers the pH below PPO’s optimum pH around 5-7, disrupting the ionic and hydrogen bonds maintaining the enzyme’s tertiary structure, so the active site changes shape and substrate can no longer bind to it thereby denaturing the enzyme and its ascorbic acid also acts as a reducing agent, converting quinones back to phenols before pigments form.",
      "So the browning isn’t actually the apple rotting, it's a fast enzyme catalysed oxidation and lemon juice interrupts it through pH and antioxidants. The apple is still safe to eat, only less appealing. Next time I pack lunch, I’ll squeeze some lemon to prevent this oxidation."
    ]
  },
  {
    "slug": "can-a-saliva-kit-really-tell-you-who-your-ancestors-were",
    "title": "Can a Saliva Kit Really Tell You Who Your Ancestors Were?",
    "topic": "Scientific Ethics",
    "minutes": 1,
    "paragraphs": [
      "Imagine spitting into a plastic tube, posting it off, and weeks later seeing your ancestry split into tidy percentages on a map. It feels like science unlocking a family secret. But my curiosity turned to doubt: how can saliva reveal ancestors I’ve never met, and can I really trust it?",
      "Saliva contains cheek cells, from which DNA is extracted and read using a microarray that genotypes hundreds of thousands of single nucleotide polymorphisms (SNPs), single base variations between individuals. Algorithms compare your alleles with reference populations to estimate which you most resemble. Because meiosis involves crossing over and independent assortment, you inherit a random half of each parent’s DNA, so siblings receive different results. Reference panels also under-represent many populations, including South Asian groups, making probabilistic estimates. Privacy is another concern: a 2023 breach at 23andMe exposed data from about 6.9 million users, and since relatives share DNA, one person’s data reveals information about others.",
      "So a saliva kit can offer a fascinating estimate of ancestry, but not a verdict. Treat the percentages as a statistical theory, not an identity, and before spitting into that tube, remember that your genome is permanent, shared with your family, and impossible to change if it is ever leaked."
    ]
  },
  {
    "slug": "could-gene-editing-cure-sickle-cell-disease-for-good",
    "title": "Could Gene Editing Cure Sickle Cell Disease for Good?",
    "topic": "Healthcare Innovations",
    "minutes": 1,
    "paragraphs": [
      "Imagine red blood cells normally smooth discs gliding through capillaries, suddenly bending into rigid crescents that jam the vessel like logs in a stream. For people with sickle cell disease, this means severe pain, anemia and organ damage. Now imagine fixing it with a single treatment. Is that even possible?",
      "The cause is single base substitution in the HBB gene, GAG to GTG, replacing glutamic acid with valine at position six of the β-globin chain. This hydrophobic valine makes deoxygenated haemoglobin S polymerise into fibres, distorting the red blood cell. CRISPR-Cas9 uses a guide RNA to direct Cas9 nuclease to a specific DNA sequence, where it cuts both strands. Casgevy, approved in 2023, edits the BCL11A gene in a patient’s own stem cells, reactivating fetal haemoglobin, which does not sickle. India’s indigenous therapy, BIRSA 101, instead targets the root mutation itself.",
      "So gene editing can offer a one time treatment, but depends on access to resources, Casgevy costs about $2.2 million per patient, far beyond families. India records an estimated 30,000-40,000 new cases yearly, most among tribal communities. BIRSA 101 is still heading into phase 1 trials aiming to be much cheaper. Thus, a cure matters only if patients can gain access to it."
    ]
  },
  {
    "slug": "how-did-an-ai-programme-solve-a-50-year-old-biology-puzzle",
    "title": "How Did an AI Programme Solve a 50-Year-Old Biology Puzzle?",
    "topic": "Healthcare Innovations",
    "minutes": 1,
    "paragraphs": [
      "A protein of just 100 amino acids can fold in over 10^300 ways, yet in your cells it finds the right shape in milliseconds. For fifty years, scientists struggled to predict how. How does a chain of amino acids become a working molecule, and how did a machine learn this answer?",
      "A protein's primary structure, its amino acid sequence, determines how it folds. Hydrogen bonds form α-helices and β-pleated sheets, while hydrophobic interactions, ionic bonds and disulphide bridges stabilise the tertiary structure. Shape determines function like enzyme specificity. Yet solving structures by X-ray crystallography could take years. AlphaFold2, a deep-learning system trained on known structures in the Protein Data Bank and on evolutionary patterns across related sequences, predicted three-dimensional structures from sequence alone. In 2020, it achieved near experimental accuracy and has since predicted over 200 million proteins.",
      "This work won the 2024 Nobel Prize in Chemistry for Demis Hassabis and John Jumper, shared with David Baker for protein design. For drug discovery, knowing a target’s shape lets researchers design molecules that fit its active site. Predictions still need experimental validation, but it is true that AI has in fact turned a 50-year puzzle into a starting point."
    ]
  },
  {
    "slug": "why-do-some-people-feel-sick-after-drinking-milk",
    "title": "Why Do Some People Feel Sick After Drinking Milk?",
    "topic": "Biomedical Science",
    "minutes": 1,
    "paragraphs": [
      "Two friends share a bowl of kulfi. An hour later, one is fine, while the other is bloated, cramping and rushing to the toilet. Same dessert, same table, completely different outcomes. It might seem like an allergic reaction, but it isn’t. So what exactly is happening inside one friend’s gut and why?",
      "Milk contains lactose which is a disaccharide that cannot be absorbed intact. Lactase, an enzyme embedded in the brush border of the small intestine’s microvilli, hydrolyses it into glucose and galactose. In most mammals, expression of the lactase gene declines after weaning. In people with lactase non-persistence, undigested lactose reaches the large intestine, where it draws water in by osmosis and is fermented by bacteria into hydrogen, carbon dioxide and short chain fatty acids, causing bloating, gas and diarrhoea. Lactase persistence arises from single nucleotide polymorphisms in a regulatory region within the neighbouring MCM6 gene, which keeps LCT switched on in adulthood.",
      "So lactose intolerance isn’t a disease but the ancestral norm. Persistence spread through natural selection in dairying populations, while over 90% of adults in parts of East Asia remain non persistent. Food cultures also play a major role as they adapt instead: curd, paneer and ghee contain far less lactose. Our diets and genes evolved together."
    ]
  },
  {
    "slug": "why-does-stress-before-exams-upset-your-stomach",
    "title": "Why Does Stress Before Exams Upset Your Stomach?",
    "topic": "Biomedical Science",
    "minutes": 1,
    "paragraphs": [
      "It’s the morning of my biology paper. I’ve revised for weeks, yet my stomach feels tied in knots and breakfast sounds impossible. Nothing I ate is to blame. So why does an exam, something happening in my head, produce symptoms in my gut? The answer turns out to be biological.",
      "Perceived stress activates the hypothalamus, triggering the sympathetic nervous system, and the adrenal medulla releases adrenaline. At the same time, the HPA axis responds: the hypothalamus releases CRH, the pituitary secretes ACTH, and the adrenal cortex produces cortisol. Blood is diverted from the digestive system by vasoconstriction and gut motility and secretions are disrupted, causing nausea, cramps or diarrhea. The gut also has its own enteric nervous system, with hundreds of millions of neurons, linked to the brain by vagus nerve, so the signals travel both ways. Emerging research suggests gut microbiota influence mood through metabolites and serotonin signalling, though human evidence is mostly correlational.",
      "So those butterflies are physiology, not imagination: the gut brain axis at work. Once the threat passes, cortisol falls and digestion normalises. Until then, a light breakfast, steady sleep and slow breathing, which activates the parasympathetic “rest and digest” response, can help. My stomach and brain, it seems, are always talking."
    ]
  }
]
