// Telangana Intermediate chapter lists, collected on 8 Dec 2026 from education sites
// (pw.live, school.careers360.com, getmyuni.com). The board's own site could not be read,
// so the college must check these against its textbooks before launch.
// `null` = no reliable list found. Never fill it by guessing: copy it from the textbook.

const maths1a = [
  'Sets and Relations', 'Functions', 'Sequences and Series', 'Mathematical Induction', 'Matrices', 'Addition of Vectors',
  'Product of Vectors', 'Trigonometric Ratios and Transformations', 'Trigonometric Equations', 'Inverse Trigonometric Functions',
  'Hyperbolic Functions', 'Properties of Triangles',
]
const maths1b = [
  'Locus', 'Transformation of Axes', 'The Straight Line', 'Pair of Straight Lines', 'Three-Dimensional Coordinate Geometry',
  'Direction Cosines and Direction Ratios', 'The Plane', 'Limits and Continuity', 'Differentiation', 'Applications of Derivatives',
]
const maths2a = [
  'Complex Numbers', 'De Moivre’s Theorem', 'Quadratic Expressions', 'Theory of Equations', 'Permutations and Combinations',
  'Binomial Theorem', 'Partial Fractions', 'Measures of Dispersion', 'Probability',
]
const maths2b = ['Circle', 'System of Circles', 'Parabola', 'Ellipse', 'Hyperbola', 'Integration', 'Definite Integrals', 'Differential Equations']

const mathsA = { name: 'Mathematics A', years: [maths1a, maths2a] }
const mathsB = { name: 'Mathematics B', years: [maths1b, maths2b] }

const physics = {
  name: 'Physics',
  years: [
    [
      'Physical World and Measurement', 'Motion along a Straight Line', 'Motion in a Plane', 'Laws of Motion', 'Work, Energy and Power',
      'System of Particles and Rotational Motion', 'Oscillations', 'Gravitation', 'Mechanical Properties of Solids',
      'Mechanical Properties of Fluids', 'Thermal Properties of Matter', 'Thermodynamics', 'Kinetic Theory', 'Physics of Emerging Technologies',
    ],
    [
      'Waves', 'Ray Optics and Optical Instruments', 'Wave Optics', 'Electric Charges and Fields', 'Electrostatic Potential and Capacitance',
      'Current Electricity', 'Moving Charges and Magnetism', 'Magnetism and Matter', 'Electromagnetic Induction', 'Alternating Current',
      'Electromagnetic Waves', 'Dual Nature of Radiation and Matter', 'Atoms', 'Nuclei', 'Semiconductor Electronics', 'Communication Systems',
    ],
  ],
}

const chemistry = {
  name: 'Chemistry',
  years: [
    [
      'Atomic Structure', 'Classification of Elements and Periodicity', 'Chemical Bonding and Molecular Structure', 'Stoichiometry',
      'Thermodynamics', 'Chemical Equilibrium, Acids and Bases', 's-Block Elements', 'p-Block Elements: Group 13',
      'p-Block Elements: Group 14', 'Organic Chemistry: Basic Principles and Hydrocarbons',
    ],
    [
      'Solid State', 'Solutions', 'Electrochemistry and Chemical Kinetics', 'Surface Chemistry', 'p-Block Elements',
      'd and f-Block Elements and Coordination Compounds', 'Biomolecules', 'Haloalkanes and Haloarenes',
      'Organic Compounds containing C, H and O', 'Organic Compounds containing Nitrogen',
    ],
  ],
}

const botany = {
  name: 'Botany',
  years: [
    [
      'Diversity in the Living World', 'Morphology of Flowering Plants', 'Reproduction in Plants', 'Plant Systematics',
      'Cell: Structure and Functions', 'Internal Organisation of Plants', 'Plant Ecology and Economic Botany',
    ],
    null,
  ],
}

const zoology = {
  name: 'Zoology',
  years: [
    [
      'The Living World', 'Animal Tissues', 'Animal Diversity I: Invertebrates', 'Animal Diversity II: Chordata',
      'Biology in Human Welfare', 'Periplaneta americana (Cockroach)', 'Ecology and Biodiversity', 'Economic Zoology',
    ],
    null,
  ],
}

const economics = {
  name: 'Economics',
  years: [
    [
      'Introduction to Economics', 'Theories of Consumer Behaviour', 'Product Analysis', 'Market Analysis', 'Theories of Distribution',
      'National Income Analysis', 'Theories of Employment and Public Finance',
    ],
    [
      'Economic Growth and Development', 'Population and Human Resource Development', 'National Income, Poverty and Unemployment',
      'Planning and Environment', 'Agricultural Sector', 'Industrial Sector', 'Tertiary Sector', 'Economic Reforms and Foreign Sector',
      'Economic Features of Telangana', 'Structural Transformation of Telangana Economy',
    ],
  ],
}

const commerce = { name: 'Commerce', years: [null, null] }

const civics = {
  name: 'Civics',
  years: [
    null,
    [
      'Indian Constitution: Historical Background', 'Fundamental Rights and Directive Principles', 'Union Government', 'State Government',
      'Centre–State Relations', 'Local Governments', 'Election System in India', 'Contemporary Issues in Indian Politics',
      'Emergence of Telangana State', 'SMART Governance', 'India and the World',
    ],
  ],
}

// Languages (every group). English 1st year: pw.live 2026-27. Sanskrit 2nd year: pw.live 2026-27.
const english = {
  name: 'English',
  years: [
    [
      'Father, Dear Father', 'The Green Champion, Thimmakka', 'The First Four Minutes', 'Box and Cox (One-Act Play)',
      'Keep Going (poem)', 'Happiness (poem)', 'The Beggar (poem)', 'The Noble Nature (poem)', 'Playing the Game (story)',
      'The Five Boons of Life (story)', 'The Short-sighted Brothers (story)', 'The Dinner Party (story)',
    ],
    null,
  ],
}

const sanskrit = {
  name: 'Sanskrit',
  years: [
    null,
    [
      'साधुवर्तनम्', 'कुमुद्वतीपरिणयः', 'विक्रमाङ्कस्य औदार्यम्', 'गायत्रीनीतिगीतावलिः', 'नृसिंहाविर्भावः', 'रुद्रमदेवी',
      'सोमदत्तचरितम्', 'भ्रातृवात्सल्यम्', 'सुहृदः', 'वृक्षरक्षिकापितामही', 'भिषजो भैषज्यम्', 'भारतभूषा वीरयोषा',
      'न्यासरक्षा', 'आनूरवम्', 'मुद्राराक्षसम्',
    ],
  ],
}

const arabic = { name: 'Arabic', years: [null, null] }

const tongues = [english, sanskrit, arabic]

export const syllabus = {
  MPC: [mathsA, mathsB, physics, chemistry, ...tongues],
  BiPC: [botany, zoology, physics, chemistry, ...tongues],
  MEC: [mathsA, mathsB, economics, commerce, ...tongues],
  CEC: [civics, economics, commerce, ...tongues],
}
