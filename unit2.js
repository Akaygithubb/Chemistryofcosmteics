window.unit2Data = {
  theory: [
    {
      title: "1. Importance of Quality Control in Cosmetics",
      content: `
        <h4>What is Quality Control (QC)?</h4>
        <p>Quality Control ensures that the cosmetic product is safe, stable, effective, and meets regulatory standards before it reaches the consumer. It involves rigorous testing of raw materials, bulk products, and finished goods.</p>
        
        <div class="key-point">
          <strong>Exam Point:</strong> Quality Assurance (QA) focuses on the <em>process</em> of manufacturing to prevent defects, while Quality Control (QC) focuses on testing the <em>product</em> to identify defects.
        </div>

        <h4>Key Parameters Tested</h4>
        <ul>
          <li><strong>Organoleptic Properties:</strong> Appearance, color, odor, and texture. (Evaluated by human senses).</li>
          <li><strong>Physicochemical Properties:</strong> pH, viscosity, specific gravity, and rheology.</li>
          <li><strong>Microbiological Testing:</strong> Ensuring the product is free from harmful pathogens.</li>
          <li><strong>Stability Testing:</strong> Ensuring the product maintains its intended physical, chemical, and microbiological quality over its shelf life.</li>
        </ul>
      `
    },
    {
      title: "2. Physicochemical Testing Methods",
      content: `
        <h4>pH Measurement</h4>
        <p>The skin's natural pH is slightly acidic (around 4.5 to 5.5), known as the "acid mantle." Cosmetic products must be formulated at an appropriate pH to avoid skin irritation.</p>
        <ul>
          <li>Skin care products are usually formulated at pH 5.0 - 5.5.</li>
          <li>Hair relaxers (chemical straighteners) are highly alkaline (pH 12-14).</li>
          <li>AHA/BHA exfoliants are acidic (pH 3.0 - 4.0).</li>
        </ul>

        <h4>Viscosity and Rheology</h4>
        <p><strong>Viscosity</strong> is the resistance of a fluid to flow (thickness). <strong>Rheology</strong> is the study of how materials flow and deform under stress.</p>
        <div class="example-box">
          <strong>Example:</strong> A lotion needs to be thin enough to pump out of a bottle but thick enough not to drip off your hands immediately. This is measured using a <em>viscometer</em>.
        </div>
        
        <p>Cosmetics are often <em>Non-Newtonian</em> fluids, meaning their viscosity changes under stress (e.g., they get thinner when you rub them into your skin, known as shear-thinning).</p>
      `
    },
    {
      title: "3. Microbiological and Stability Testing",
      content: `
        <h4>Preservative Efficacy Testing (PET) / Challenge Testing</h4>
        <p>This test determines if the preservative system in a cosmetic can withstand microbial contamination during consumer use. The product is artificially inoculated with specific bacteria and fungi (e.g., E. coli, S. aureus, C. albicans) and monitored over 28 days to see if the microbes are killed.</p>

        <div class="key-point cyan">
          <strong>Exam Point:</strong> Products containing NO water (anhydrous products like lipsticks or oil serums) generally do not require preservatives because microbes need water to grow.
        </div>

        <h4>Accelerated Stability Testing</h4>
        <p>To predict the shelf life (usually 2-3 years) without waiting years, products are subjected to extreme conditions:</p>
        <ul>
          <li><strong>Elevated Temperature:</strong> Stored at 40°C, 45°C, or 50°C. (Rule of thumb: 3 months at 45°C is roughly equivalent to 1 year at room temp).</li>
          <li><strong>Freeze-Thaw Cycles:</strong> Alternating between freezing (-10°C) and room temperature to check emulsion stability.</li>
          <li><strong>UV Light Exposure:</strong> To check if colors fade or fragrances degrade.</li>
        </ul>
      `
    }
  ],
  mcqs: [
    // --- OBJECTIVE MCQs ---
    {
      type: "objective",
      question: "Which of the following describes the evaluation of a product's color, odor, and appearance using human senses?",
      options: {
        A: "Rheological testing",
        B: "Organoleptic testing",
        C: "Physicochemical testing",
        D: "Microbiological testing"
      },
      correct: "B",
      explanation: "Organoleptic testing involves using the senses (sight, smell, touch) to evaluate the basic properties of a product."
    },
    {
      type: "objective",
      question: "What is the typical pH range of healthy human skin (the acid mantle)?",
      options: {
        A: "2.0 - 3.5",
        B: "4.5 - 5.5",
        C: "7.0 (Neutral)",
        D: "8.5 - 10.0"
      },
      correct: "B",
      explanation: "The skin's acid mantle typically has a pH between 4.5 and 5.5, which helps inhibit the growth of harmful bacteria."
    },
    {
      type: "objective",
      question: "Which test is used to determine if a cosmetic formulation can adequately suppress microbial growth during consumer use?",
      options: {
        A: "Freeze-thaw test",
        B: "Patch test",
        C: "Preservative Efficacy Test (Challenge Test)",
        D: "Rheology test"
      },
      correct: "C",
      explanation: "The Preservative Efficacy Test (PET), or Challenge Test, artificially introduces microbes to ensure the preservative system is effective."
    },
    {
      type: "objective",
      question: "A fluid whose viscosity decreases when shear stress (rubbing or spreading) is applied is called:",
      options: {
        A: "Newtonian",
        B: "Shear-thickening (Dilatant)",
        C: "Shear-thinning (Pseudoplastic)",
        D: "Thixotropic"
      },
      correct: "C",
      explanation: "Most lotions and creams are shear-thinning; they become thinner and easier to spread when rubbed onto the skin."
    },
    {
      type: "objective",
      question: "Which of the following products is LEAST likely to require a preservative system?",
      options: {
        A: "Oil-in-water body lotion",
        B: "Water-in-oil night cream",
        C: "100% Argan oil facial serum",
        D: "Aloe vera gel"
      },
      correct: "C",
      explanation: "Microbes require water to grow. Anhydrous (waterless) products like a 100% oil serum generally do not need preservatives, though they may need antioxidants to prevent rancidity."
    },
    {
      type: "objective",
      question: "During stability testing, placing a sample in an incubator at 45°C for 3 months is primarily done to:",
      options: {
        A: "Test for fungal growth",
        B: "Predict long-term shelf life at room temperature",
        C: "Evaluate UV resistance",
        D: "Determine the exact pH"
      },
      correct: "B",
      explanation: "Elevated temperature testing accelerates chemical and physical degradation, allowing formulators to predict a 1-2 year shelf life in just a few months."
    },
    {
      type: "objective",
      question: "What does a viscometer measure?",
      options: {
        A: "Surface tension",
        B: "Resistance to flow",
        C: "Acidity or alkalinity",
        D: "Microbial load"
      },
      correct: "B",
      explanation: "A viscometer measures viscosity, which is a fluid's resistance to flow (its thickness)."
    },
    {
      type: "objective",
      question: "In quality control, 'Phase Separation' in a cream indicates a failure in:",
      options: {
        A: "Preservative efficacy",
        B: "Emulsion stability",
        C: "pH buffering",
        D: "Fragrance stability"
      },
      correct: "B",
      explanation: "Phase separation (oil and water splitting apart) means the emulsion is unstable, often due to insufficient emulsifier or extreme temperatures."
    },
    
    // --- CASE BASED MCQs ---
    {
      type: "case",
      caseText: "Case Study 2: A newly formulated facial moisturizer passes all microbiological tests but fails the freeze-thaw stability test. After one cycle of freezing and thawing, the product splits into a clear water layer at the bottom and a thick oily layer at the top.",
      question: "What physical instability phenomenon has occurred in this product?",
      options: {
        A: "Creaming",
        B: "Coalescence and Phase Separation",
        C: "Flocculation",
        D: "Ostwald ripening"
      },
      correct: "B",
      explanation: "The complete splitting into distinct layers indicates irreversible coalescence of the droplets, leading to complete phase separation."
    },
    {
      type: "case",
      caseText: "Case Study 2: A newly formulated facial moisturizer passes all microbiological tests but fails the freeze-thaw stability test. After one cycle of freezing and thawing, the product splits into a clear water layer at the bottom and a thick oily layer at the top.",
      question: "To fix this issue in the next formulation batch, the chemist should most likely:",
      options: {
        A: "Increase the amount or change the type of emulsifier.",
        B: "Add more preservatives.",
        C: "Lower the pH of the product.",
        D: "Add a higher concentration of fragrance."
      },
      correct: "A",
      explanation: "Phase separation under temperature stress indicates that the emulsifier system is not robust enough to keep the oil and water mixed."
    }
  ]
};
