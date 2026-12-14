import rawQuestions from './extendedAptitudeQuestions.json';

const mkSec = (id, label, badge, title, summary, points) => ({ id, label, badge, title, summary, points });

export const EXTENDED_APTITUDE_CATALOG = [
  {
    id: 'numbers-system',
    file: 'SESSION_01_NUMBERS(CLASSIFICATION, DIVISIBILITY RULES, UNITS DIGIT, REMAINDER, LCM-HCF, FACTORIZATION)_RSK.pptx.txt',
    title: 'Number System & Divisibility',
    category: 'Quantitative',
    tag: 'Session 01 • Core Quant',
    color: '#3b82f6',
    description: 'Classification of numbers, divisibility rules (2..11), units digit cycles, remainders, LCM-HCF, and factorization.',
    features: ['Divisibility Lab', 'Units Digit Cycle', '70 Questions'],
    visualizerKey: 'numbers',
    lectureSections: [
      mkSec('div', '1. Divisibility & Units Digit', 'Core Rules', '1. Fast Divisibility & Power Cycles', 'Check divisibility without long division.', [
        { heading: 'Divisibility 3 & 9', detail: 'Sum of digits is divisible by 3 or 9.' },
        { heading: 'Divisibility 11', detail: 'Difference of sum of odd-place digits and even-place digits is 0 or multiple of 11.' },
        { heading: 'Units Digit Cycle', detail: 'Powers of 2, 3, 7, 8 repeat every 4 steps: find (power mod 4).' }
      ]),
      mkSec('lcm', '2. LCM, HCF & Factors', 'Formulas', '2. LCM × HCF = Product of Two Numbers', 'Essential for two-number & remainder problems.', [
        { heading: 'HCF & LCM of Fractions', detail: 'HCF = HCF(Num)/LCM(Den); LCM = LCM(Num)/HCF(Den).' },
        { heading: 'Number of Factors', detail: 'For N = aᵖ·b^q, total factors = (p+1)(q+1).' }
      ])
    ]
  },
  {
    id: 'seating-arrangements',
    file: 'SESSION_02_LINEAR ARRANGEMENTS,CIRCULAR ARRANGEMENTS,RECTANGULAR ARRANGEMENTS_VB.pptx.txt',
    title: 'Linear, Circular & Rectangular Arrangements',
    category: 'Logical Reasoning',
    tag: 'Session 02 • Seating',
    color: '#8b5cf6',
    description: 'Master linear rows, circular tables (facing center vs outward), and rectangular seating puzzles.',
    features: ['Circular Facing Rules', 'Left/Right Guide', '27 Questions'],
    visualizerKey: null,
    lectureSections: [
      mkSec('seat', '1. Facing Center vs Outward', 'Visual Rule', '1. Left & Right in Linear and Circular Seating', 'Fix the person with the most clues first.', [
        { heading: 'Circular (Facing Center)', detail: 'Left = Clockwise; Right = Anticlockwise.' },
        { heading: 'Circular (Facing Outward)', detail: 'Left = Anticlockwise; Right = Clockwise.' },
        { heading: 'Who / And Rule', detail: '"A sits next to B, who is..." → "who" refers to B; "and" refers to A.' }
      ])
    ]
  },
  {
    id: 'time-and-work',
    file: 'SESSION_03_TIME AND WORK, PROBLEMS ON PIPES AND CISTERNS_TA.ppt.txt',
    title: 'Time & Work, Pipes & Cisterns',
    category: 'Quantitative',
    tag: 'Session 03 • Work & Pipes',
    color: '#10b981',
    description: 'Efficiency ratios, LCM work method, alternate days, MDH formula, and inlet/outlet pipes.',
    features: ['Animated Tank Lab', 'MDH Formula', '20 Questions'],
    visualizerKey: 'timework',
    lectureSections: [
      mkSec('tw', '1. LCM Method & MDH', 'Shortcut', '1. Work Rate & Pipes', 'Assume Total Work = LCM of given days.', [
        { heading: 'Combined Time', detail: 'If A takes x days and B takes y days, together = (x·y) / (x + y).' },
        { heading: 'Pipes & Cisterns', detail: 'Inlet = +1/x, Outlet = −1/y. Net rate = 1/x − 1/y.' },
        { heading: 'MDH Formula', detail: '(M₁ × D₁ × H₁) / W₁ = (M₂ × D₂ × H₂) / W₂.' }
      ])
    ]
  },
  {
    id: 'double-lineup-ranking',
    file: 'SESSION_04_DOUBLE LINEUP OR DISTRIBUTION,RANKING, ORDERING AND SELECTIONS OR TEAM FORMATIONS_VB.pptx.txt',
    title: 'Ranking, Ordering & Team Selection',
    category: 'Logical Reasoning',
    tag: 'Session 04 • Ordering',
    color: '#ec4899',
    description: 'Row ranking (Total = L + R − 1), overlapping ranks, double-lineup grids, and team selection conditions.',
    features: ['Total = L + R − 1', 'Selection Rules', '29 Questions'],
    visualizerKey: null,
    lectureSections: [
      mkSec('rank', '1. Ranking & Team Conditions', 'Formulas', '1. Row Position & Selection Logic', 'Always draw a table for double-lineup distributions.', [
        { heading: 'Total in a Row', detail: 'Total = Left_Rank + Right_Rank − 1.' },
        { heading: 'If A & B Swap', detail: 'New Total = A_old + B_new − 1.' }
      ])
    ]
  },
  {
    id: 'time-speed-distance',
    file: 'SESSION_05_TIME,SPEED AND DISTANCE BASICS ( AVG SPEED, RELATIVE SPEED, TRAINS, CIRCULAR TRACKS, RACES AND BOATS AND STREAMS)_SVMS.pptx.txt',
    title: 'Time, Speed & Distance (Trains & Boats)',
    category: 'Quantitative',
    tag: 'Session 05 • Motion',
    color: '#0ea5e9',
    description: 'Average speed, relative speed, trains crossing platforms, circular tracks, races, and boats & streams.',
    features: ['Animated Train Lab', '5/18 Conversion', '41 Questions'],
    visualizerKey: 'speed',
    lectureSections: [
      mkSec('tsd', '1. Core Motion & Conversion', 'Formulas', '1. Speed, Trains & Boats', 'Convert km/h to m/s by multiplying by 5/18.', [
        { heading: 'Average Speed (Equal Dist)', detail: 'Avg Speed = (2·S₁·S₂) / (S₁ + S₂).' },
        { heading: 'Trains', detail: 'Time to cross = (L₁ + L₂) / Relative Speed.' },
        { heading: 'Boats & Streams', detail: 'Downstream = B + S; Upstream = B − S; Boat = (D+U)/2; Stream = (D−U)/2.' }
      ])
    ]
  },
  {
    id: 'cubes-and-dice',
    file: 'SESSION_06_CUBES, CUBOIDS AND DICE ( CUTS AND PIECES AND PAINTINGS SAME AND DIFFERENT COLORS)_KSV.pptx.txt',
    title: 'Cubes, Cuboids & Dice',
    category: 'Puzzles & Non-Verbal',
    tag: 'Session 06 • 3D Spatial',
    color: '#f59e0b',
    description: 'Painted cube cuts (3, 2, 1, 0 faces), maximum pieces from cuts, and standard/unfolded dice.',
    features: ['3D Cut Lab', 'Dice Opposite Rule', 'Visual Shortcuts'],
    visualizerKey: 'cubes',
    lectureSections: [
      mkSec('cube', '1. Painted Cube Formulas', 'Must Know', '1. Splitting an n×n×n Painted Cube', 'Use these 4 formulas for any n divisions.', [
        { heading: '3 Faces (Corners)', detail: 'Always 8.' },
        { heading: '2 Faces (Edges)', detail: '12 × (n − 2).' },
        { heading: '1 Face (Centers)', detail: '6 × (n − 2)².' },
        { heading: '0 Faces (Inner)', detail: '(n − 2)³.' }
      ])
    ]
  },
  {
    id: 'averages-mixtures',
    file: 'SESSION_07_AVERAGES, MIXTURES AND ALLIGATION, ITERATIONS_SVMS.pptx.txt',
    title: 'Averages, Mixtures & Alligation',
    category: 'Quantitative',
    tag: 'Session 07 • Alligation',
    color: '#f97316',
    description: 'Weighted averages, replacement iterations, and the Alligation X-diagram shortcut.',
    features: ['Alligation X-Lab', 'Replacement Formula', '37 Questions'],
    visualizerKey: 'alligation',
    lectureSections: [
      mkSec('avg', '1. Alligation & Replacement', 'Shortcuts', '1. Weighted Average & Iterations', 'Alligation gives the mixing ratio in one cross.', [
        { heading: 'Alligation Rule', detail: 'Cheaper / Dearer = (Dearer − Mean) : (Mean − Cheaper).' },
        { heading: 'Repeated Replacement', detail: 'Final Pure = Initial × (1 − Replaced / Total)ⁿ.' }
      ])
    ]
  },
  {
    id: 'venn-diagrams',
    file: 'SESSION_08_VENN DIAGRAMS ( TWO SETS AND THREE SETS, PROBLEMS INVOLVING PERCENTAGES AND RATIOS)_VB.pptx.txt',
    title: 'Venn Diagrams (2 & 3 Sets)',
    category: 'Logical Reasoning',
    tag: 'Session 08 • Sets',
    color: '#6366f1',
    description: '2-set and 3-set Venn diagrams with percentages, ratios, and "at least / at most" problems.',
    features: ['Animated Venn Lab', '3-Set Formula', '32 Questions'],
    visualizerKey: 'venn',
    lectureSections: [
      mkSec('venn', '1. 2-Set & 3-Set Formulas', 'Visual', '1. Inclusion-Exclusion Principle', 'Always fill the innermost intersection first!', [
        { heading: '2 Sets', detail: 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B).' },
        { heading: '3 Sets', detail: 'n(A∪B∪C) = n(A)+n(B)+n(C) − n(A∩B)−n(B∩C)−n(C∩A) + n(A∩B∩C).' }
      ])
    ]
  },
  {
    id: 'data-interpretation',
    file: 'SESSION_09_DATA INTERPRETATION  ( TABLES, LINE GRAPHS, BAR GRAPHS AND PIE CHARTS)_SVMS.pptx.txt',
    title: 'Data Interpretation (Charts & Tables)',
    category: 'Quantitative',
    tag: 'Session 09 • DI',
    color: '#14b8a6',
    description: 'Fast approximation for Tables, Line Graphs, Bar Graphs, and Pie Charts (360° = 100%).',
    features: ['Pie Angle Rule', 'Approximation', '64 Questions'],
    visualizerKey: null,
    lectureSections: [
      mkSec('di', '1. Pie Chart & % Change', 'Speed Math', '1. Fast DI Calculations', 'Convert degrees to % using 1% = 3.6°.', [
        { heading: 'Pie Chart Conversion', detail: 'Angle = (% / 100) × 360° = % × 3.6°.' },
        { heading: '% Growth', detail: '((New − Old) / Old) × 100.' }
      ])
    ]
  },
  {
    id: 'binary-logic',
    file: 'SESSION_10_BINARY LOGIC _KSV.pptx.txt',
    title: 'Binary Logic (Truth-Tellers & Liars)',
    category: 'Logical Reasoning',
    tag: 'Session 10 • Logic',
    color: '#eab308',
    description: 'Truth-tellers, liars, and alternators: assume one case and test for contradiction.',
    features: ['Case Assumption', 'Contradiction Check', 'Logic Rules'],
    visualizerKey: null,
    lectureSections: [
      mkSec('bin', '1. Truth-Teller, Liar & Alternator', 'Method', '1. How to Solve Binary Logic', 'Test each candidate assuming they tell the truth.', [
        { heading: '3 Types', detail: 'Truth-teller (all True), Liar (all False), Alternator (T-F-T or F-T-F).' },
        { heading: 'Contradiction Rule', detail: 'No one can say "I am a liar" (truth-teller wouldn’t, liar couldn’t).' }
      ])
    ]
  },
  {
    id: 'data-sufficiency',
    file: 'SESSION_11_DATA SUFFICIENCY ( QUANT, REASONING BASED)_SKS.pptx.txt',
    title: 'Data Sufficiency',
    category: 'Logical Reasoning',
    tag: 'Session 11 • DS',
    color: '#3b82f6',
    description: 'Evaluate Statement I alone, Statement II alone, Both together, or Neither without over-solving.',
    features: ['Unique Answer Rule', 'Trap Avoidance', 'Practice Qs'],
    visualizerKey: null,
    lectureSections: [
      mkSec('ds', '1. Golden Rules of Data Sufficiency', 'Strategy', '1. Never Assume Extra Info', 'A statement is sufficient only if it gives ONE unique answer.', [
        { heading: 'Test I & II Separately', detail: 'Forget Statement I when checking Statement II alone!' },
        { heading: 'Yes/No Questions', detail: 'A definite "NO" is ALSO sufficient.' }
      ])
    ]
  },
  {
    id: 'syllogisms',
    file: 'SESSION_12_SYLLOGISMS DEDUCTIONS ( CATEGORICAL SYLLOGISMS)- USING VENN DIAGRAM METHOD_PSV.pptx.txt',
    title: 'Syllogisms (Venn Diagram Method)',
    category: 'Logical Reasoning',
    tag: 'Session 12 • Deductions',
    color: '#8b5cf6',
    description: 'All, Some, No, Some Not statements, complementary Either-Or pairs, and Possibility conclusions.',
    features: ['Venn Lab', 'Either-Or Rules', 'Possibility'],
    visualizerKey: 'venn',
    lectureSections: [
      mkSec('syl', '1. Categorical Syllogisms', 'Venn Rules', '1. Standard Statements & Either-Or', 'Draw the minimum-overlapping Venn diagram for definite conclusions.', [
        { heading: 'Either-Or Conditions', detail: 'Same subject & predicate + both individually false + Complementary pair (Some + No, or All + Some Not).' }
      ])
    ]
  },
  {
    id: 'progressions',
    file: 'SESSION_13_Progressions (AP, AM, GP, GM, HP, HM, SERIES)_SVMS.pptx.txt',
    title: 'Progressions (AP, GP, HP & Series)',
    category: 'Quantitative',
    tag: 'Session 13 • Sequences',
    color: '#10b981',
    description: 'Arithmetic, Geometric, and Harmonic Progressions, AM ≥ GM ≥ HM, and special series sums.',
    features: ['AP/GP Animator', 'AM/GM/HM', '18 Questions'],
    visualizerKey: 'progressions',
    lectureSections: [
      mkSec('prog', '1. AP, GP & HP Formulas', 'Formulas', '1. nth Term & Sum Formulas', 'Quick reference for all 3 progressions.', [
        { heading: 'AP', detail: 'Tₙ = a + (n−1)d; Sₙ = (n/2)[2a + (n−1)d].' },
        { heading: 'GP', detail: 'Tₙ = a·rⁿ⁻¹; Sₙ = a(rⁿ − 1)/(r − 1); S∞ = a/(1 − r) for |r|<1.' },
        { heading: 'AM, GM, HM', detail: 'AM = (a+b)/2, GM = √(ab), HM = 2ab/(a+b). Always GM² = AM × HM.' }
      ])
    ]
  },
  {
    id: 'assertion-reason',
    file: 'SESSION_14_Assertion & Reason - Statement and Course of Action.pptx.txt',
    title: 'Assertion, Reason & Course of Action',
    category: 'Verbal & Critical',
    tag: 'Session 14 • Critical',
    color: '#f43f5e',
    description: 'Evaluate Assertion-Reason cause/effect pairs and practical Courses of Action.',
    features: ['Cause & Effect', 'Practicality Test', '15 Questions'],
    visualizerKey: null,
    lectureSections: [
      mkSec('ar', '1. Assertion & Course of Action', 'Logic', '1. Evaluating Reason & Action', 'Course of Action must be practical, proportional, and solve the root problem.', [
        { heading: 'Assertion & Reason', detail: 'Check A true? R true? Does R explain WHY A happens?' }
      ])
    ]
  },
  {
    id: 'inferred-meaning',
    file: 'SESSION_14_Inferred Meaning Questions.pptx.txt',
    title: 'Inferred Meaning & Passages',
    category: 'Verbal & Critical',
    tag: 'Session 14 • Reading',
    color: '#0ea5e9',
    description: 'Draw valid inferences directly supported by short passages without outside assumptions.',
    features: ['Scope Check', '20 Questions'],
    visualizerKey: null,
    lectureSections: [
      mkSec('inf', '1. Inference Rules', 'Strategy', '1. Stay Strictly Within the Passage', 'Avoid extreme words (always, never, only) unless stated.', [
        { heading: 'Valid Inference', detail: 'Must be 100% logically implied by the given text alone.' }
      ])
    ]
  },
  {
    id: 'linear-quadratic-equations',
    file: 'SESSION_14_LINEAR AND QUADRATIC EQUATIONS_RSK.pptx.txt',
    title: 'Linear & Quadratic Equations',
    category: 'Quantitative',
    tag: 'Session 14 • Algebra',
    color: '#6366f1',
    description: 'Nature of roots (Δ = b² − 4ac), sum & product of roots (α+β, αβ), and word problems.',
    features: ['Quadratic Root Lab', 'Δ Rules', '30 Questions'],
    visualizerKey: 'quadratic',
    lectureSections: [
      mkSec('quad', '1. Roots & Discriminant', 'Formulas', '1. Quadratic Equations ax² + bx + c = 0', 'Understand roots without always factoring.', [
        { heading: 'Sum & Product', detail: 'α + β = −b/a; α · β = c/a.' },
        { heading: 'Discriminant Δ = b² − 4ac', detail: 'Δ > 0 (Real & distinct), Δ = 0 (Equal), Δ < 0 (Imaginary).' }
      ])
    ]
  },
  {
    id: 'linear-quadratic-inequalities',
    file: 'SESSION_14_LINEAR AND QUADRATIC INEQUALITIES_RSK.pptx.txt',
    title: 'Linear & Quadratic Inequalities',
    category: 'Quantitative',
    tag: 'Session 14 • Inequalities',
    color: '#ec4899',
    description: 'Sign flip on negative multiplication, wavy-curve method, and quadratic interval solutions.',
    features: ['Wavy Curve Rule', 'Interval Roots', '17 Questions'],
    visualizerKey: 'quadratic',
    lectureSections: [
      mkSec('ineq', '1. Wavy Curve & Sign Flip', 'Rules', '1. Solving Inequalities Fast', 'Flip < to > whenever multiplying or dividing by a negative number.', [
        { heading: '(x − a)(x − b) < 0', detail: 'Solution lies BETWEEN roots: a < x < b (for a < b).' },
        { heading: '(x − a)(x − b) > 0', detail: 'Solution lies OUTSIDE roots: x < a or x > b.' }
      ])
    ]
  },
  {
    id: 'statement-conclusions',
    file: 'SESSION_14_Statement - Conclusions, Assumptions.pptx.txt',
    title: 'Statement, Conclusions & Assumptions',
    category: 'Verbal & Critical',
    tag: 'Session 14 • Critical',
    color: '#f59e0b',
    description: 'Distinguish between implicit Assumptions (taken for granted before) and Conclusions (derived after).',
    features: ['Assumption vs Conclusion', '28 Questions'],
    visualizerKey: null,
    lectureSections: [
      mkSec('sc', '1. Assumption vs Conclusion', 'Core Difference', '1. Unspoken Premise vs Result', 'Assumption = author’s hidden belief; Conclusion = logical consequence.', [
        { heading: 'Negation Test', detail: 'Negate the assumption: if the statement collapses, the assumption is valid!' }
      ])
    ]
  },
  {
    id: 'indices-surds-logs',
    file: 'SESSION_15_INDICES, SURDS AND LOGARITHMS_RSK.pptx.txt',
    title: 'Indices, Surds & Logarithms',
    category: 'Quantitative',
    tag: 'Session 15 • Powers & Logs',
    color: '#10b981',
    description: 'Laws of exponents, rationalizing surds, and logarithm rules (log ab, log a/b, base change).',
    features: ['Log & Power Laws', '29 Questions'],
    visualizerKey: 'quadratic',
    lectureSections: [
      mkSec('log', '1. Laws of Indices & Logarithms', 'Formulas', '1. Master Exponent & Log Rules', 'log_b(a) = x ⇔ b^x = a.', [
        { heading: 'Product & Quotient', detail: 'log(xy) = log x + log y; log(x/y) = log x − log y; log(xⁿ) = n·log x.' },
        { heading: 'Base Change', detail: 'log_b(a) = log(a) / log(b).' }
      ])
    ]
  },
  {
    id: 'non-verbal-reasoning',
    file: 'SESSION_16_Non Verbal Reasoning ( SERIES, ANALOGY AND ODD MAN OUT)_SP.pptx.txt',
    title: 'Non-Verbal Reasoning (Series & Analogy)',
    category: 'Puzzles & Non-Verbal',
    tag: 'Session 16 • Visual',
    color: '#0ea5e9',
    description: 'Visual rotation, reflection, element count, and shading patterns in figure series and analogies.',
    features: ['Rotation Tracking', 'Element Count'],
    visualizerKey: null,
    lectureSections: [
      mkSec('nvr', '1. 4-Step Visual Pattern Check', 'Method', '1. How to Crack Figure Series', 'Track one symbol at a time across frames.', [
        { heading: 'Check Order', detail: '1. Rotation (45°/90° CW/CCW) → 2. Position shift → 3. Number of sides/dots → 4. Shading.' }
      ])
    ]
  },
  {
    id: 'attention-to-detail',
    file: 'SESSION_17_ATTENTION TO DETAIL.pptx.txt',
    title: 'Attention to Detail',
    category: 'Puzzles & Non-Verbal',
    tag: 'Session 17 • Accuracy',
    color: '#8b5cf6',
    description: 'Spot exact string/number mismatches, address/code comparisons, and rule-based filtering.',
    features: ['Error Spotting', '20 Questions'],
    visualizerKey: null,
    lectureSections: [
      mkSec('atd', '1. Chunk-by-Chunk Comparison', 'Technique', '1. Zero-Error Scanning', 'Compare long codes in 3-character chunks rather than all at once.', [
        { heading: 'Common Swaps', detail: 'Watch for 0/O, 1/I/l, 5/S, 8/B, and transposed adjacent digits.' }
      ])
    ]
  },
  {
    id: 'input-output',
    file: 'SESSION_17_INPUT & OUTPUT.pptx.txt',
    title: 'Machine Input & Output',
    category: 'Logical Reasoning',
    tag: 'Session 17 • Shifting',
    color: '#6366f1',
    description: 'Trace alphabetical/numerical sorting, inward/outward shifting, and step-by-step machine logic.',
    features: ['Last-Step Shortcut', '31 Questions'],
    visualizerKey: null,
    lectureSections: [
      mkSec('io', '1. Inspect the Final Step First', 'Shortcut', '1. Decoding Machine Input-Output', 'Always compare Input vs Last Step to spot the sorting rule immediately.', [
        { heading: 'Cannot Determine Previous Step', detail: 'You can always find Step k+1 from Step k, but you CANNOT uniquely go backwards.' }
      ])
    ]
  },
  {
    id: 'dot-situation-spatial',
    file: 'SESSION_18_DOTSITUATION & SPATIAL REASONING_VP.pptx.txt',
    title: 'Dot Situation & Spatial Reasoning',
    category: 'Puzzles & Non-Verbal',
    tag: 'Session 18 • Spatial',
    color: '#ec4899',
    description: 'Identify overlapping shape regions containing dots and solve paper-folding / mirror spatial puzzles.',
    features: ['Region Membership', '12 Questions'],
    visualizerKey: null,
    lectureSections: [
      mkSec('dot', '1. Region Membership Method', 'Visual Trick', '1. List Shapes Around Each Dot', 'Write down which shapes (Circle, Triangle, Square) enclose each dot, then check options.', [
        { heading: 'Example', detail: 'Dot 1 inside (Circle + Square only); Dot 2 inside (Triangle only) → find option with both regions.' }
      ])
    ]
  },
  {
    id: 'permutations-combinations',
    file: 'SESSION_19_Permutations and Combinations_ESL.pptx.txt',
    title: 'Permutations & Combinations',
    category: 'Quantitative',
    tag: 'Session 19 • Counting',
    color: '#10b981',
    description: 'Fundamental counting principle, nPr, nCr, circular permutations (n−1)!, and vowel-together word tricks.',
    features: ['nPr / nCr Lab', 'Word Tricks', '34 Questions'],
    visualizerKey: 'pnc',
    lectureSections: [
      mkSec('pnc', '1. Arrangement vs Selection', 'Formulas', '1. When to Use nPr vs nCr', 'Order matters → Permutation (nPr). Order does not matter → Combination (nCr).', [
        { heading: 'Circular Permutations', detail: 'n people around a circle = (n − 1)!. Necklace/beads = (n − 1)! / 2.' },
        { heading: 'Vowels Together', detail: 'Tie all vowels into 1 super-letter, arrange, then multiply by internal vowel arrangements!' }
      ])
    ]
  },
  {
    id: 'probability',
    file: 'SESSION_20_Probability_ESL.pptx.txt',
    title: 'Probability',
    category: 'Quantitative',
    tag: 'Session 20 • Chance',
    color: '#3b82f6',
    description: 'Coins, dice sums, 52-card deck, balls without replacement, and Bayes / complementary probability.',
    features: ['nCr Probability Lab', 'Deck & Dice', '53 Questions'],
    visualizerKey: 'pnc',
    lectureSections: [
      mkSec('prob', '1. Sample Space & Complement', 'Formulas', '1. P(E) = Favorable / Total', 'For "At least one", always compute 1 − P(None).', [
        { heading: '52-Card Deck', detail: '4 Suits × 13 cards (26 Red, 26 Black, 12 Face cards: J, Q, K).' },
        { heading: '2 Dice (36 outcomes)', detail: 'Sum 7 is most likely (6/36 = 1/6).' }
      ])
    ]
  },
  {
    id: 'geometry-mensuration',
    file: 'SESSION_21_Geometry and mesuration _TA.ppt.txt',
    title: 'Geometry & Mensuration',
    category: 'Geometry & Higher Math',
    tag: 'Session 21 • Shapes',
    color: '#f59e0b',
    description: 'Triangles, circles, polygons, and 3D volume/surface area (Cube, Cuboid, Cylinder, Cone, Sphere).',
    features: ['2D & 3D Formulas', '20 Questions'],
    visualizerKey: 'trig',
    lectureSections: [
      mkSec('geo', '1. 2D Area & 3D Volume Formulas', 'Reference', '1. Essential Geometry & Mensuration', 'Quick formula sheet for all exam shapes.', [
        { heading: 'Circle & Triangle', detail: 'Circle Area = πr², Circumference = 2πr. Equilateral Δ Area = (√3/4)a².' },
        { heading: 'Cylinder, Cone & Sphere', detail: 'Cylinder V = πr²h; Cone V = (1/3)πr²h; Sphere V = (4/3)πr³, TSA = 4πr².' }
      ])
    ]
  },
  {
    id: 'cryptarithmetic',
    file: 'SESSION_22_CRYPTARITHMETIC.pptx.txt',
    title: 'Cryptarithmetic',
    category: 'Puzzles & Non-Verbal',
    tag: 'Session 22 • Letter Math',
    color: '#f43f5e',
    description: 'Assign unique digits (0–9) to letters in puzzles like SEND + MORE = MONEY using carry rules.',
    features: ['Carry-Over Rules', '14 Questions'],
    visualizerKey: null,
    lectureSections: [
      mkSec('cry', '1. Golden Rules of Cryptarithmetic', 'Method', '1. Carry-Over & Unique Digits', 'Each letter = 1 unique digit (0–9); leading letters ≠ 0.', [
        { heading: 'Max Carry Rule', detail: 'Adding two 1-digit numbers can produce a maximum carry of 1 (so in SEND+MORE=MONEY, M = 1!).' }
      ])
    ]
  },
  {
    id: 'counting-figures',
    file: 'SESSION_23_Counting figures (Squares and Triangles)_SKS.pptx.txt',
    title: 'Counting Figures (Squares & Triangles)',
    category: 'Puzzles & Non-Verbal',
    tag: 'Session 23 • Visual Math',
    color: '#0ea5e9',
    description: 'Count squares in n×n or m×n grids and triangles in segmented figures using direct formulas.',
    features: ['Animated Grid Lab', 'Σk² & n(n+1)/2'],
    visualizerKey: 'counting',
    lectureSections: [
      mkSec('cf', '1. Grid & Triangle Formulas', 'Shortcuts', '1. Count Without Missing Any Figure', 'Use symmetry formulas instead of manual counting.', [
        { heading: 'n×n Square Grid', detail: 'Squares = 1² + 2² + ... + n² = n(n+1)(2n+1)/6.' },
        { heading: 'Segmented Triangle', detail: 'n base parts → n(n+1)/2 triangles (multiply by horizontal layers).' }
      ])
    ]
  },
  {
    id: 'numbered-puzzles',
    file: 'SESSION_23_Numbered Puzzles_SKS - Copy.pptx.txt',
    title: 'Numbered Puzzles & Missing Numbers',
    category: 'Puzzles & Non-Verbal',
    tag: 'Session 23 • Missing #',
    color: '#8b5cf6',
    description: 'Row/column matrix puzzles, circle-sector missing numbers, and operation patterns.',
    features: ['Matrix Logic', '21 Questions'],
    visualizerKey: null,
    lectureSections: [
      mkSec('np', '1. Row vs Column Patterns', 'Checklist', '1. Finding Missing Numbers', 'Look for the largest number in each row/column — it is usually the result.', [
        { heading: 'Common Operations', detail: 'Sum, product, difference of squares, or (A×B) ± C.' }
      ])
    ]
  },
  {
    id: 'game-based-puzzles',
    file: 'SESSION_26_Game based reasoning puzzles_DP.pptx.txt',
    title: 'Game-Based Reasoning Puzzles',
    category: 'Puzzles & Non-Verbal',
    tag: 'Session 26 • Strategy',
    color: '#10b981',
    description: 'Winning strategies, Nim/coin-picking games, tournaments, and knockout vs round-robin match counts.',
    features: ['Tournament Matches', 'Winning Strategy'],
    visualizerKey: null,
    lectureSections: [
      mkSec('game', '1. Tournaments & Coin Games', 'Formulas', '1. Match Counts & Optimal Play', 'Work backwards from the winning state.', [
        { heading: 'Tournament Matches', detail: 'Knockout with N teams = N − 1 matches. Round-Robin = N(N − 1)/2 matches.' }
      ])
    ]
  },
  {
    id: 'trigonometry',
    file: 'SESSION_27_Trigonometry Basics and Exercise( Heights and Distances)_PSV.pptx.txt',
    title: 'Trigonometry & Heights/Distances',
    category: 'Geometry & Higher Math',
    tag: 'Session 27 • Trig',
    color: '#6366f1',
    description: 'SOH-CAH-TOA, standard values (30°, 45°, 60°), angles of elevation & depression.',
    features: ['Trig Triangle Lab', '30°/45°/60° Ratios'],
    visualizerKey: 'trig',
    lectureSections: [
      mkSec('trig', '1. Standard Angles & Elevation', 'Table', '1. Heights & Distances Shortcuts', 'Use tan 30° = 1/√3, tan 45° = 1, tan 60° = √3.', [
        { heading: '1 : √3 : 2 Triangle', detail: '30°-60°-90° sides are in ratio 1 : √3 : 2; 45°-45°-90° are 1 : 1 : √2.' }
      ])
    ]
  },
  {
    id: 'coordinate-geometry',
    file: 'SESSION_28_Coordinate Geometry Basics and Exercise_TA.ppt.txt',
    title: 'Coordinate Geometry',
    category: 'Geometry & Higher Math',
    tag: 'Session 28 • 2D Plane',
    color: '#0ea5e9',
    description: 'Distance formula, section/midpoint formula, slope of a line, parallel/perpendicular slopes, and area of triangle.',
    features: ['Slope & Distance', '16 Questions'],
    visualizerKey: 'trig',
    lectureSections: [
      mkSec('cg', '1. Distance, Midpoint & Slope', 'Formulas', '1. 2D Coordinate Formulas', 'Essential formulas for points (x₁,y₁) and (x₂,y₂).', [
        { heading: 'Distance & Midpoint', detail: 'd = √[(x₂−x₁)² + (y₂−y₁)²]; Midpoint = ((x₁+x₂)/2, (y₁+y₂)/2).' },
        { heading: 'Slope (m)', detail: 'm = (y₂−y₁)/(x₂−x₁). Parallel: m₁=m₂; Perpendicular: m₁·m₂ = −1.' }
      ])
    ]
  },
  {
    id: 'sets-relations-functions',
    file: 'SESSION_28_Sets , Relations and Functions_TA.ppt.txt',
    title: 'Sets, Relations & Functions',
    category: 'Geometry & Higher Math',
    tag: 'Session 28 • Discrete',
    color: '#ec4899',
    description: 'Subsets (2ⁿ), Cartesian products, reflexive/symmetric/transitive relations, and one-one/onto functions.',
    features: ['2ⁿ Subsets', 'Relation Types', '18 Questions'],
    visualizerKey: 'venn',
    lectureSections: [
      mkSec('srf', '1. Sets, Subsets & Relations', 'Definitions', '1. Counting Subsets & Relations', 'If set A has n elements, Power Set has 2ⁿ subsets.', [
        { heading: 'Equivalence Relation', detail: 'Must be Reflexive (aRa), Symmetric (aRb ⇒ bRa), AND Transitive (aRb & bRc ⇒ aRc).' }
      ])
    ]
  },
  {
    id: 'lateral-reasoning',
    file: 'SESSION_30_Lateral Reasoning Puzzles (Out-of-the-box thinking)_KSV.pptx.txt',
    title: 'Lateral Reasoning Puzzles',
    category: 'Puzzles & Non-Verbal',
    tag: 'Session 30 • Brainteasers',
    color: '#f59e0b',
    description: 'Out-of-the-box riddles, river-crossing puzzles, weighings, and lateral logic challenges.',
    features: ['Lateral Logic', '18 Questions'],
    visualizerKey: null,
    lectureSections: [
      mkSec('lat', '1. Question Hidden Assumptions', 'Mindset', '1. Out-of-the-Box Thinking', 'Read every word literally — riddles hide clues in plain sight.', [
        { heading: 'Weighing Puzzle Rule', detail: 'With a balance scale, 3ⁿ coins can be tested in n weighings (e.g., 9 coins in 2 weighings!).' }
      ])
    ]
  },
  {
    id: 'alpha-numeric-series',
    file: 'SESSION_31_Alpha numeric series_PVP.pptx.txt',
    title: 'Alpha-Numeric Series',
    category: 'Logical Reasoning',
    tag: 'Session 31 • Sequences',
    color: '#3b82f6',
    description: 'Mixed letter-number-symbol strings, position from left/right, and combined series patterns.',
    features: ['Left/Right Rule', '13 Questions'],
    visualizerKey: null,
    lectureSections: [
      mkSec('ans', '1. Left/Right Position Shortcut', 'Formula', '1. Instant Position Calculation', 'Combine positions before counting!', [
        { heading: 'Same Side (L+L or R+R)', detail: 'Subtract positions: e.g., 5th to left of 12th from left = 12 − 5 = 7th from left.' },
        { heading: 'Opposite Sides (L+R)', detail: 'Add positions: e.g., 5th to right of 12th from left = 12 + 5 = 17th from left.' }
      ])
    ]
  }
].map((item) => ({
  ...item,
  badgeText: item.tag,
  accentGradient: `linear-gradient(135deg, ${item.color}, ${item.color}dd)`,
  questions: rawQuestions[item.file] || []
}));
