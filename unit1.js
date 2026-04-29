window.unit1Data = {
  theory: [
    {
      title: "1. Introduction to Cosmetic Formulation",
      content: `
        <h4>What is a Cosmetic?</h4>
        <p>A cosmetic is any substance applied to the human body for cleansing, beautifying, promoting attractiveness, or altering the appearance without affecting the body's structure or functions. This distinguishes cosmetics from drugs.</p>
        
        <div class="key-point">
          <strong>Exam Point:</strong> The FDA strictly separates cosmetics (appearance) from drugs (structure/function). E.g., a standard moisturizer is a cosmetic; a moisturizer with SPF claims is treated as an over-the-counter (OTC) drug.
        </div>

        <h4>Basic Components of a Cosmetic Formulation</h4>
        <ul>
          <li><strong>Water (Aqua):</strong> The most common solvent. Often ultra-purified.</li>
          <li><strong>Emollients:</strong> Soften and smooth the skin (e.g., plant oils, silicones, ceramides).</li>
          <li><strong>Humectants:</strong> Attract water to the skin (e.g., Glycerin, Hyaluronic Acid).</li>
          <li><strong>Surfactants:</strong> Lower surface tension; used for cleansing, foaming, and emulsifying (e.g., Sodium Laureth Sulfate).</li>
          <li><strong>Preservatives:</strong> Prevent microbial growth (e.g., Phenoxyethanol, Parabens).</li>
        </ul>

        <div class="example-box">
          <strong>Example:</strong> In a lotion (which is an emulsion of oil and water), a surfactant acts as an emulsifier to keep the oil and water from separating.
        </div>
      `
    },
    {
      title: "2. Surfactants: The Workhorses of Cosmetics",
      content: `
        <h4>Classification of Surfactants</h4>
        <p>Surfactants (Surface Active Agents) have a hydrophilic (water-loving) head and a lipophilic (oil-loving) tail. They form <em>micelles</em> to trap dirt and oil.</p>
        
        <table>
          <tr>
            <th>Type</th>
            <th>Charge</th>
            <th>Properties</th>
            <th>Common Examples</th>
          </tr>
          <tr>
            <td>Anionic</td>
            <td>Negative</td>
            <td>High foaming, excellent cleansing, can be drying.</td>
            <td>SLS (Sodium Lauryl Sulfate), SLES</td>
          </tr>
          <tr>
            <td>Cationic</td>
            <td>Positive</td>
            <td>Conditioning, anti-static, poor cleansing.</td>
            <td>Cetrimonium Chloride, Behentrimonium Methosulfate</td>
          </tr>
          <tr>
            <td>Amphoteric</td>
            <td>Neutral/Both</td>
            <td>Mild, good foam boosters, reduce irritation.</td>
            <td>Cocamidopropyl Betaine</td>
          </tr>
          <tr>
            <td>Non-ionic</td>
            <td>No charge</td>
            <td>Mild, excellent emulsifiers, low foam.</td>
            <td>Polysorbates, Cetearyl Alcohol</td>
          </tr>
        </table>

        <div class="key-point cyan">
          <strong>Exam Point:</strong> Cationic surfactants are rarely used in skin cleansers because they bind tightly to the negatively charged skin and hair, making them excellent hair conditioners but poor primary cleansers.
        </div>
      `
    },
    {
      title: "3. Emulsions and Stability",
      content: `
        <h4>What is an Emulsion?</h4>
        <p>An emulsion is a mixture of two immiscible (unmixable) liquids, typically oil and water. They require an emulsifier to remain stable.</p>
        
        <ul>
          <li><strong>O/W (Oil-in-Water):</strong> Small oil droplets dispersed in water. Lighter, easily absorbed (e.g., body lotions).</li>
          <li><strong>W/O (Water-in-Oil):</strong> Water droplets dispersed in oil. Heavier, more occlusive (e.g., night creams, sunscreens).</li>
        </ul>

        <h4>Signs of Emulsion Instability</h4>
        <p>In product development, ensuring a long shelf life is crucial. Emulsions can fail in several ways:</p>
        <ol>
          <li><strong>Creaming:</strong> Dispersed droplets rise to the top (reversible).</li>
          <li><strong>Sedimentation:</strong> Dispersed droplets sink to the bottom (reversible).</li>
          <li><strong>Flocculation:</strong> Droplets clump together but don't fuse (reversible).</li>
          <li><strong>Coalescence:</strong> Droplets fuse together to form larger drops (irreversible).</li>
          <li><strong>Phase Inversion:</strong> O/W changes to W/O or vice versa.</li>
        </ol>
      `
    }
  ],
  mcqs: [
    // --- OBJECTIVE MCQs ---
    {
      type: "objective",
      question: "Which of the following defines a product intended to affect the structure or function of the human body?",
      options: {
        A: "Cosmetic",
        B: "Drug",
        C: "Cosmeceutical",
        D: "Emollient"
      },
      correct: "B",
      explanation: "According to the FDA, products intended to affect the structure or function of the body are classified as drugs, not cosmetics."
    },
    {
      type: "objective",
      question: "Which ingredient acts primarily by attracting water from the dermis into the epidermis and from the environment?",
      options: {
        A: "Occlusive",
        B: "Emollient",
        C: "Humectant",
        D: "Preservative"
      },
      correct: "C",
      explanation: "Humectants (like Glycerin and Hyaluronic acid) are hygroscopic substances that attract and hold water."
    },
    {
      type: "objective",
      question: "Sodium Laureth Sulfate (SLES) belongs to which class of surfactants?",
      options: {
        A: "Anionic",
        B: "Cationic",
        C: "Non-ionic",
        D: "Amphoteric"
      },
      correct: "A",
      explanation: "SLES is an anionic surfactant, meaning its hydrophilic head carries a negative charge. It provides strong cleansing and foaming."
    },
    {
      type: "objective",
      question: "Which surfactant type is primarily used in hair conditioners due to its ability to bind to negatively charged hair fibers?",
      options: {
        A: "Anionic",
        B: "Cationic",
        C: "Amphoteric",
        D: "Non-ionic"
      },
      correct: "B",
      explanation: "Hair has a net negative charge. Cationic (positively charged) surfactants bind to the hair, providing conditioning and anti-static effects."
    },
    {
      type: "objective",
      question: "What is the term for the irreversible fusion of dispersed droplets in an emulsion?",
      options: {
        A: "Creaming",
        B: "Flocculation",
        C: "Coalescence",
        D: "Sedimentation"
      },
      correct: "C",
      explanation: "Coalescence is the irreversible merging of droplets. Creaming and flocculation are generally reversible with shaking."
    },
    {
      type: "objective",
      question: "A heavy, greasy night cream is most likely which type of emulsion?",
      options: {
        A: "Oil-in-Water (O/W)",
        B: "Water-in-Oil (W/O)",
        C: "Water-in-Silicone (W/Si)",
        D: "Multiple emulsion (W/O/W)"
      },
      correct: "B",
      explanation: "W/O emulsions have oil as the continuous outer phase, making them heavier, more occlusive, and slower to absorb."
    },
    {
      type: "objective",
      question: "What is the primary function of parabens in cosmetic formulations?",
      options: {
        A: "pH adjustment",
        B: "Antimicrobial preservation",
        C: "Emulsification",
        D: "Fragrance"
      },
      correct: "B",
      explanation: "Parabens are broad-spectrum preservatives used to prevent the growth of bacteria, fungi, and yeast."
    },
    {
      type: "objective",
      question: "In the context of cosmetic science, what is a 'micelle'?",
      options: {
        A: "A type of skin cell",
        B: "A spherical structure formed by surfactants to trap dirt",
        C: "A preservative complex",
        D: "A measuring unit for viscosity"
      },
      correct: "B",
      explanation: "Surfactants form micelles in water, where the lipophilic tails point inward (trapping oil) and hydrophilic heads point outward."
    },
    
    // --- CASE BASED MCQs ---
    {
      type: "case",
      caseText: "Case Study 1: A cosmetic formulator is tasked with developing a new baby tear-free shampoo. The marketing team wants a product that foams well but does not cause eye irritation. The current prototype uses high levels of Sodium Lauryl Sulfate (SLS), which clinical testing shows is too harsh for babies.",
      question: "Based on the case, which class of surfactant should the formulator use as the primary cleansing agent to reduce eye irritation?",
      options: {
        A: "Anionic (e.g., SLS)",
        B: "Cationic (e.g., Cetrimonium Chloride)",
        C: "Amphoteric (e.g., Cocamidopropyl Betaine)",
        D: "Pure soaps (e.g., Sodium Tallowate)"
      },
      correct: "C",
      explanation: "Amphoteric surfactants are very mild, reduce the irritancy of other surfactants, and are the primary choice for 'tear-free' formulations."
    },
    {
      type: "case",
      caseText: "Case Study 1: A cosmetic formulator is tasked with developing a new baby tear-free shampoo. The marketing team wants a product that foams well but does not cause eye irritation. The current prototype uses high levels of Sodium Lauryl Sulfate (SLS), which clinical testing shows is too harsh for babies.",
      question: "If the formulator still wants to keep a small amount of anionic surfactant for foaming, what is the best strategy?",
      options: {
        A: "Increase the SLS concentration.",
        B: "Mix the anionic surfactant with an amphoteric surfactant.",
        C: "Add a cationic surfactant to neutralize the anionic surfactant.",
        D: "Lower the pH of the formulation to 2.0."
      },
      correct: "B",
      explanation: "Mixing anionic surfactants with amphoteric ones forms mixed micelles, which significantly reduces the irritation potential of the anionic surfactant while maintaining foam."
    }
  ]
};
