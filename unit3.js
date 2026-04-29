window.unit3Data = {
  theory: [
    {
      title: "1. Hair Care Chemistry: Structure and Shampoos",
      content: `
        <h4>Structure of Hair</h4>
        <p>Hair is primarily composed of a tough protein called <strong>Keratin</strong>. It has three main layers:</p>
        <ol>
          <li><strong>Cuticle:</strong> The outermost layer, consisting of overlapping scales. A smooth, flat cuticle reflects light (making hair shiny) and protects the inner layers.</li>
          <li><strong>Cortex:</strong> The middle layer, containing melanin (pigment) and providing hair's strength and elasticity.</li>
          <li><strong>Medulla:</strong> The innermost core, sometimes absent in fine hair.</li>
        </ol>

        <h4>How Shampoos Work</h4>
        <p>Shampoos primarily rely on <strong>Anionic Surfactants</strong> (like Sodium Laureth Sulfate) because they are excellent at removing sebum, dirt, and styling products. However, because anionic surfactants leave the hair with a strong negative charge, hair can become tangled and staticky.</p>
        
        <div class="key-point">
          <strong>Exam Point:</strong> "Conditioning Shampoos" (2-in-1 products) solve this by using complex polymer systems (like Polyquaternium-10) or suspended silicones (like Dimethicone) that deposit onto the hair during the rinse phase, overriding the harshness of the anionic surfactant.
        </div>
      `
    },
    {
      title: "2. Hair Conditioners and Chemical Treatments",
      content: `
        <h4>How Conditioners Work</h4>
        <p>Conditioners primarily use <strong>Cationic Surfactants</strong> (e.g., Cetrimonium Chloride) and Cationic Polymers. Because hair has a net negative charge, these positively charged molecules strongly bind (substantivity) to the hair shaft, flattening the cuticle, reducing static, and providing slip.</p>

        <h4>Permanent Waving and Relaxing</h4>
        <p>Changing the permanent shape of hair involves breaking and reforming the <strong>Disulfide bonds</strong> in the keratin of the cortex.</p>
        <ul>
          <li><strong>Perms:</strong> Use a reducing agent (like Ammonium Thioglycolate) to break disulfide bonds. Hair is wrapped around rollers, and an oxidizing agent (like Hydrogen Peroxide) is applied to reform the bonds in the new curly shape.</li>
          <li><strong>Relaxers (Lye):</strong> Use strong alkalis (Sodium Hydroxide, pH 13-14) to permanently break disulfide bonds, straightening the hair. This is highly damaging.</li>
        </ul>
      `
    },
    {
      title: "3. Dental Product Chemistry",
      content: `
        <h4>Components of Toothpaste</h4>
        <p>Toothpaste (dentifrice) is designed to clean teeth, remove plaque, and deliver active ingredients like fluoride.</p>
        
        <table>
          <tr>
            <th>Component</th>
            <th>Function</th>
            <th>Examples</th>
          </tr>
          <tr>
            <td>Abrasives (20-50%)</td>
            <td>Physically scrub away plaque and stains. Must not be too harsh to avoid damaging enamel.</td>
            <td>Hydrated Silica, Calcium Carbonate</td>
          </tr>
          <tr>
            <td>Humectants (20-40%)</td>
            <td>Prevent the toothpaste from drying out in the tube.</td>
            <td>Sorbitol, Glycerin</td>
          </tr>
          <tr>
            <td>Surfactants (1-2%)</td>
            <td>Create foam to distribute active ingredients and loosen debris.</td>
            <td>Sodium Lauryl Sulfate (SLS)</td>
          </tr>
          <tr>
            <td>Fluoride (Active)</td>
            <td>Remineralizes enamel to prevent cavities (caries).</td>
            <td>Sodium Fluoride, Stannous Fluoride</td>
          </tr>
          <tr>
            <td>Binders/Thickeners</td>
            <td>Give toothpaste its paste-like consistency.</td>
            <td>Xanthan gum, Cellulose gum</td>
          </tr>
        </table>

        <div class="key-point cyan">
          <strong>Exam Point:</strong> Fluoride ions replace the hydroxyl groups in hydroxyapatite (the mineral in tooth enamel), forming <strong>fluorapatite</strong>, which is much more resistant to acid attacks from mouth bacteria.
        </div>
      `
    }
  ],
  mcqs: [
    // --- OBJECTIVE MCQs ---
    {
      type: "objective",
      question: "Which protein is the primary structural component of human hair?",
      options: {
        A: "Collagen",
        B: "Elastin",
        C: "Keratin",
        D: "Melanin"
      },
      correct: "C",
      explanation: "Keratin is a tough, fibrous protein that makes up the majority of the hair structure."
    },
    {
      type: "objective",
      question: "Which layer of the hair consists of overlapping scales and is responsible for hair shine?",
      options: {
        A: "Medulla",
        B: "Cortex",
        C: "Follicle",
        D: "Cuticle"
      },
      correct: "D",
      explanation: "The cuticle is the outermost layer. When flat and smooth, it reflects light and makes hair look shiny and healthy."
    },
    {
      type: "objective",
      question: "Why are cationic surfactants the main functional ingredient in hair conditioners?",
      options: {
        A: "They provide the best foaming action.",
        B: "They are positively charged and bind to the negatively charged hair.",
        C: "They break the disulfide bonds in the cortex.",
        D: "They remove sebum better than anionic surfactants."
      },
      correct: "B",
      explanation: "Hair has a net negative charge. Cationic (positive) ingredients are substantive to the hair, neutralizing the charge and reducing static."
    },
    {
      type: "objective",
      question: "Which chemical bond must be broken and reformed during a permanent waving (perm) process?",
      options: {
        A: "Hydrogen bonds",
        B: "Ionic bonds",
        C: "Disulfide bonds",
        D: "Peptide bonds"
      },
      correct: "C",
      explanation: "Disulfide bonds are strong covalent bonds between sulfur atoms in keratin. They must be chemically broken and reformed to permanently alter hair shape."
    },
    {
      type: "objective",
      question: "In toothpaste formulation, what is the purpose of Hydrated Silica?",
      options: {
        A: "To prevent the paste from drying out",
        B: "To provide foaming action",
        C: "To physically abrade and remove plaque",
        D: "To remineralize tooth enamel"
      },
      correct: "C",
      explanation: "Hydrated silica is a common mild abrasive used to physically scrub the teeth without severely damaging the enamel."
    },
    {
      type: "objective",
      question: "How does fluoride help prevent dental cavities?",
      options: {
        A: "It kills all bacteria in the mouth.",
        B: "It physically coats the teeth in a polymer film.",
        C: "It converts hydroxyapatite to the more acid-resistant fluorapatite.",
        D: "It neutralizes stomach acid."
      },
      correct: "C",
      explanation: "Fluoride ions incorporate into the enamel structure, creating fluorapatite, which resists decay from bacterial acids much better than normal enamel."
    },
    {
      type: "objective",
      question: "Which ingredient is a humectant commonly used in toothpaste to keep it from drying out?",
      options: {
        A: "Sodium Lauryl Sulfate",
        B: "Sorbitol",
        C: "Sodium Fluoride",
        D: "Calcium Carbonate"
      },
      correct: "B",
      explanation: "Sorbitol and Glycerin are humectants that retain moisture in the toothpaste."
    },
    {
      type: "objective",
      question: "What is the primary function of Sodium Hydroxide (lye) in hair relaxing treatments?",
      options: {
        A: "To moisturize the scalp",
        B: "To permanently break disulfide bonds",
        C: "To deposit color into the cortex",
        D: "To lower the pH of the hair"
      },
      correct: "B",
      explanation: "Sodium hydroxide is a highly alkaline chemical that completely breaks disulfide bonds to permanently straighten very curly hair."
    },

    // --- CASE BASED MCQs ---
    {
      type: "case",
      caseText: "Case Study 3: A patient complains to their dentist about severe enamel erosion and tooth sensitivity. The patient admits to using a highly marketed 'charcoal whitening' toothpaste and brushing aggressively three times a day.",
      question: "Based on cosmetic chemistry principles, what is the most likely cause of the patient's enamel erosion?",
      options: {
        A: "Too much fluoride in the toothpaste.",
        B: "The humectants in the toothpaste dissolving the teeth.",
        C: "The charcoal acts as a highly aggressive abrasive, stripping the enamel.",
        D: "Lack of surfactants in the toothpaste."
      },
      correct: "C",
      explanation: "Charcoal is often highly abrasive. Excessive use of highly abrasive toothpastes, combined with aggressive brushing, physically wears away the enamel."
    },
    {
      type: "case",
      caseText: "Case Study 3: A patient complains to their dentist about severe enamel erosion and tooth sensitivity. The patient admits to using a highly marketed 'charcoal whitening' toothpaste and brushing aggressively three times a day.",
      question: "What should the formulator of the charcoal toothpaste have checked to ensure it was safe for daily use?",
      options: {
        A: "The Relative Dentin Abrasivity (RDA) value.",
        B: "The SPF rating.",
        C: "The HLB value of the surfactants.",
        D: "The flash point of the flavor oils."
      },
      correct: "A",
      explanation: "The RDA (Relative Dentin Abrasivity) value measures how abrasive a toothpaste is. A very high RDA means it will damage enamel over time."
    }
  ]
};

// Add revision data to window
window.revisionData = {
  notes: [
    {
      title: "Unit 1: Formulation Basics",
      points: [
        "Cosmetic vs. Drug: Cosmetics change appearance; drugs change structure/function.",
        "Surfactants: Anionic (Cleansing/Foam), Cationic (Conditioning), Amphoteric (Mild/Tear-free), Non-ionic (Emulsifiers).",
        "Humectants (Glycerin, HA) attract water; Emollients (Oils) soften skin; Occlusives (Petrolatum) trap water.",
        "Emulsions: Mixture of oil and water. Require emulsifiers. Can fail via coalescence (irreversible) or creaming (reversible)."
      ],
      keywords: ["Micelle", "Anionic", "Emulsion", "Coalescence", "Humectant"]
    },
    {
      title: "Unit 2: Quality Control",
      points: [
        "Organoleptic testing: Sight, smell, touch evaluation.",
        "Viscosity: Resistance to flow. Rheology: Study of flow under stress. Lotions are usually shear-thinning.",
        "Skin pH: 4.5 to 5.5 (Acid mantle).",
        "Challenge Testing (PET): Ensures preservatives kill bacteria/fungi.",
        "Accelerated Stability: Uses high heat (40-50°C) and freeze-thaw cycles to predict shelf life."
      ],
      keywords: ["Organoleptic", "Viscometer", "Shear-thinning", "PET", "Acid Mantle"]
    },
    {
      title: "Unit 3: Hair and Dental",
      points: [
        "Hair Structure: Cuticle (outer scale), Cortex (inner strength/pigment), Medulla (core).",
        "Keratin: Primary hair protein. Disulfide bonds must be broken for perms/relaxers.",
        "Shampoos use anionic surfactants; Conditioners use cationic surfactants to bind to negative hair.",
        "Toothpaste: Abrasives (Silica) clean; Fluoride (remineralizes to fluorapatite); Humectants (Sorbitol) prevent drying."
      ],
      keywords: ["Keratin", "Cuticle", "Disulfide Bonds", "Hydrated Silica", "Fluorapatite", "RDA"]
    }
  ]
};
