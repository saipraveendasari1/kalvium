import oddManOutQuestions from './oddManOutQuestions.json';
import profitLossQuestions from './profitLossQuestions.json';
import equationsAgesQuestions from './equationsAgesQuestions.json';
import ratioProportionQuestions from './ratioProportionQuestions.json';
import percentagesQuestions from './percentagesQuestions.json';
import codingDecodingQuestions from './codingDecodingQuestions.json';

export const EXTRA_APTITUDE_TOPICS = {
  'odd-man-out': {
    title: 'Odd Man Out',
    subtitle: 'Session 05 • Number Series, Primes, Cubes, Letter Shifts & Classification',
    badgeText: 'Primes • Squares/Cubes • Opposite Pairs • Semantic Groups',
    accentGradient: 'linear-gradient(135deg, #f43f5e, #e11d48)',
    questions: oddManOutQuestions,
    lectureSections: [
      {
        id: 'num',
        label: '1. Number Classification Rules',
        badge: 'High Frequency',
        title: '1. Number Odd-One-Out Checklist',
        summary: 'Always check numbers in this priority order: Prime → Cube/Square → Divisibility → Digit Sum.',
        points: [
          { heading: 'Prime vs Composite', detail: 'Check if 3 numbers are prime and 1 is composite (e.g., 41, 43, 47 vs 45; or 37, 47, 67 vs 27).' },
          { heading: 'Squares & Cubes', detail: 'Check n² or n³ (e.g., 343=7³, 1331=11³, 2197=13³ vs 121=11²; or 36, 49, 81 vs 64=4³).' },
          { heading: 'n(n+1) & Pythagorean Triples', detail: '182=13×14, 210=14×15, 240=15×16 vs 196=14². Triples: (3,4,5), (6,8,10), (10,24,26) vs (8,15,19).' }
        ]
      },
      {
        id: 'let',
        label: '2. Letter & Alphanumeric Rules',
        badge: 'Place Values',
        title: '2. Letter & Mixed Codes',
        summary: 'Convert letters to A=1..Z=26 and check differences or Opposite Pairs (sum = 27).',
        points: [
          { heading: 'Opposite Pairs (Sum = 27)', detail: 'PKP (16+11=27), TGT (20+7=27), XCX (24+3=27) vs RER (18+5=23 ≠ 27).' },
          { heading: 'Alphanumeric Squares', detail: 'B4 (2²=4), E25 (5²=25), D16 (4²=16) vs I91 (9²=81 ≠ 91).' }
        ]
      }
    ]
  },
  'profit-loss': {
    title: 'Profit, Loss, Discount & Partnership',
    subtitle: 'Session 06 • CP, SP, MP, False Weights, Successive Discounts & Partnerships',
    badgeText: 'Profit% = (P/CP)×100 • Discount% = (D/MP)×100',
    accentGradient: 'linear-gradient(135deg, #10b981, #059669)',
    questions: profitLossQuestions,
    lectureSections: [
      {
        id: 'core',
        label: '1. CP, SP, MP & Profit/Loss',
        badge: 'Foundations',
        title: '1. Core Profit, Loss & Markup Formulas',
        summary: 'Profit/Loss is always calculated on Cost Price (CP); Discount is always calculated on Marked Price (MP).',
        points: [
          { heading: 'Profit & Loss %', detail: 'Profit% = ((SP - CP) / CP) × 100. Loss% = ((CP - SP) / CP) × 100.' },
          { heading: 'CP to MP Relation', detail: 'SP = MP × (100 - D%)/100 = CP × (100 + P%)/100.' },
          { heading: 'x CP = y SP Shortcut', detail: 'If CP of x articles = SP of y articles, Profit% = ((x - y) / y) × 100%.' }
        ]
      },
      {
        id: 'traps',
        label: '2. Same SP & False Weight Traps',
        badge: 'Exam Favorites',
        title: '2. Dishonest Dealer & Two-Article Traps',
        summary: 'Memorize these two direct shortcuts to solve in 5 seconds.',
        points: [
          { heading: 'Same SP (+p% and −p%)', detail: 'Always results in LOSS of (p² / 100)%. Absolute loss = (2·p²·X) / (100² − p²).' },
          { heading: 'Same CP (+p% and −p%)', detail: 'Always results in NO PROFIT, NO LOSS.' },
          { heading: 'False Weight', detail: 'Profit% = [Error / (True Weight − Error)] × 100% (e.g., 90 cm for 100 cm → 10/90 = 11 1/9%).' }
        ]
      },
      {
        id: 'disc',
        label: '3. Successive Discounts & Partnership',
        badge: 'Shortcuts',
        title: '3. Successive Discounts & Capital × Time',
        summary: 'Treat discounts as negative values in the successive percentage formula.',
        points: [
          { heading: 'Successive Discounts', detail: 'Single discount equivalent to m% and n% = m + n − (mn / 100).' },
          { heading: 'Partnership Ratio', detail: 'Profit share ratio = (Capital₁ × Time₁) : (Capital₂ × Time₂) : ...' }
        ]
      }
    ]
  },
  'equations-ages': {
    title: 'Simple Equations & Problems on Ages',
    subtitle: 'Session 01 • Linear Equations, Word Problems & Age Timelines',
    badgeText: 'Balancing Method • Constant Age Difference',
    accentGradient: 'linear-gradient(135deg, #6366f1, #4f46e5)',
    questions: equationsAgesQuestions,
    lectureSections: [
      {
        id: 'eq',
        label: '1. Word-to-Equation Translation',
        badge: 'Core Skill',
        title: '1. Translating Word Problems into Equations',
        summary: 'Assign clear variables and balance both sides of the equation.',
        points: [
          { heading: 'Two-Digit Number', detail: 'A 2-digit number with tens digit x and units digit y is 10x + y. Reversed = 10y + x. Sum = 11(x+y); Difference = 9(x-y).' },
          { heading: 'Heads & Legs', detail: 'Cows (4 legs) + Ducks (2 legs): Total legs = 4C + 2D. Difference from 2×Heads = 2C!' }
        ]
      },
      {
        id: 'ages',
        label: '2. Problems on Ages',
        badge: 'Timeline Rule',
        title: '2. Past, Present & Future Age Shortcuts',
        summary: 'The age difference between any two people ALWAYS stays constant across time.',
        points: [
          { heading: 'Time Shift', detail: 'If present age is x, T years ago = x − T; T years hence = x + T.' },
          { heading: 'Sum of N People', detail: 'If sum of N people T years ago was S, their present sum = S + (N × T).' }
        ]
      }
    ]
  },
  'ratio-proportion': {
    title: 'Ratio, Proportion & Variation',
    subtitle: 'Session 03 • Ratios, Proportions, Mixtures & Direct/Inverse Variation',
    badgeText: 'a:b = c:d • Mean √ab • Direct x=ky • Inverse xy=k',
    accentGradient: 'linear-gradient(135deg, #0ea5e9, #0284c7)',
    questions: ratioProportionQuestions,
    lectureSections: [
      {
        id: 'prop',
        label: '1. Proportions & Types of Ratios',
        badge: 'Definitions',
        title: '1. Fourth, Third & Mean Proportionals',
        summary: 'Key definitions from Slide 3 & 4.',
        points: [
          { heading: 'Fourth Proportional', detail: 'If a : b = c : d, then d = (b × c) / a.' },
          { heading: 'Third & Mean Proportional', detail: 'If a : b = b : c, Third proportional c = b² / a; Mean proportional b = √(a × c).' },
          { heading: 'Duplicate & Triplicate', detail: 'Duplicate = a²:b²; Sub-duplicate = √a:√b; Triplicate = a³:b³; Sub-triplicate = a^(1/3):b^(1/3).' }
        ]
      },
      {
        id: 'var',
        label: '2. Direct & Inverse Variation',
        badge: 'Formulas',
        title: '2. Direct vs Inverse Proportionality',
        summary: 'Convert variation statements into constant-k equations.',
        points: [
          { heading: 'Direct Variation', detail: 'x ∝ y ⇒ x = k·y (x₁/y₁ = x₂/y₂).' },
          { heading: 'Inverse Variation', detail: 'x ∝ 1/y ⇒ x·y = k (x₁·y₁ = x₂·y₂).' }
        ]
      }
    ]
  },
  'percentages': {
    title: 'Percentages',
    subtitle: 'Session 04 • Fraction Tables, Successive %, Consumption & Elections',
    badgeText: '1/6=16.66% • 1/7=14.28% • Net% = a + b + ab/100',
    accentGradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
    questions: percentagesQuestions,
    lectureSections: [
      {
        id: 'frac',
        label: '1. Fraction ↔ Percentage Table',
        badge: 'Speed Booster',
        title: '1. Must-Know Fraction Conversions',
        summary: 'Convert percentages to fractions for instant mental math.',
        points: [
          { heading: 'Standard Fractions', detail: '1/2=50%, 1/3=33.33%, 1/4=25%, 1/5=20%, 1/6=16.66%, 1/7=14.28%, 1/8=12.5%, 1/9=11.11%, 1/11=9.09%.' },
          { heading: 'Consumption / Price Balance', detail: 'If price rises by R%, reduce consumption by [R / (100 + R)] × 100% to keep expenditure constant.' }
        ]
      },
      {
        id: 'succ',
        label: '2. Successive % & Venn Diagrams',
        badge: 'Exam Shortcuts',
        title: '2. Net Change & Two-Subject Pass/Fail',
        summary: 'Use algebraic signs (+ for increase, − for decrease).',
        points: [
          { heading: 'Successive % Change', detail: 'Net % = a + b + (a × b) / 100.' },
          { heading: 'Venn Diagram (2 Subjects)', detail: 'Passed in at least one = P(A) + P(B) − P(Both). Failed in both = 100% − Passed in at least one.' }
        ]
      }
    ]
  },
  'coding-decoding': {
    title: 'Coding & Decoding',
    subtitle: 'Session 05 • Place Values, Opposite Pairs (27), Shifts & Sentence Codes',
    badgeText: 'A=1..Z=26 • Opposite Sum = 27 • Pair Difference = 13',
    accentGradient: 'linear-gradient(135deg, #f59e0b, #ea580c)',
    questions: codingDecodingQuestions,
    lectureSections: [
      {
        id: 'pairs',
        label: '1. Place Values & Opposite Pairs',
        badge: 'Core Table',
        title: '1. EJOTY, Opposite Pairs (27) & Difference 13',
        summary: 'Memorize E=5, J=10, O=15, T=20, Y=25 to find any letter position in 1 second.',
        points: [
          { heading: 'Opposite Pairs (Sum = 27)', detail: 'AZ, BY, CX, DW, EV, FU, GT, HS, IR, JQ, KP, LO, MN. Opposite position = 27 − Position.' },
          { heading: 'Corresponding Pairs (Diff = 13)', detail: 'AN, BO, CP, DQ, ER, FS, GT, HU, IV, JW, KX, LY, MZ.' }
        ]
      },
      {
        id: 'types',
        label: '2. Common Coding Patterns',
        badge: 'Strategies',
        title: '2. Shifts, Reversals & Word Substitution',
        summary: 'Check direct shift (+k/-k), reverse+shift, half-reversal, or pair-swapping.',
        points: [
          { heading: 'Pair Swap & Half Reverse', detail: 'DECORATE → EDOCARET (swap pairs); REGISTRATION → TSIGERNOITAR (reverse each half).' },
          { heading: 'Word Substitution', detail: 'In "X is called Y", the answer is the new name Y. In "X means Y", trace what stands for the real object.' }
        ]
      }
    ]
  }
};
