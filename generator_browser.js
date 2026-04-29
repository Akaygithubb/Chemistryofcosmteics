// Browser-based Generator for the 180 Questions & Detailed Theory

function createObjectiveQ(unit, subtopic, qText, options, correct, explanation) {
    return { type: "objective", question: qText, options: options, correct: correct, explanation: explanation };
}

function createCaseQ(caseText, qText, options, correct, explanation) {
    return { type: "case", caseText: caseText, question: qText, options: options, correct: correct, explanation: explanation };
}

function shuffle(array, seed) {
    let currentIndex = array.length, randomIndex;
    let s = seed;
    function random() {
        var x = Math.sin(s++) * 10000;
        return x - Math.floor(x);
    }
    while (currentIndex != 0) {
        randomIndex = Math.floor(random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
}

// Generate Unit 1 Data
window.unit1Data = { theory: [], mcqs: [] };
window.unit1Data.theory = [
    { 
        title: "1. Core Principles: Cosmetics vs. Drugs", 
        content: `
        <h4>Regulatory Definitions</h4>
        <p>In the US (and similarly globally), the FDA distinguishes strictly between a <strong>Cosmetic</strong> and a <strong>Drug</strong> based on its <em>intended use</em>.</p>
        <ul>
            <li><strong>Cosmetic:</strong> Intended to be applied to the human body for cleansing, beautifying, promoting attractiveness, or altering the appearance without affecting structure or function (e.g., lipstick, body lotion).</li>
            <li><strong>Drug:</strong> Intended for use in the diagnosis, cure, mitigation, treatment, or prevention of disease, or intended to affect the structure or any function of the body (e.g., acne treatments, sunscreens, dandruff shampoos).</li>
        </ul>
        <div class='key-point'><strong>Exam Point:</strong> "Cosmeceutical" is a marketing term, not a legal regulatory category. A product is either legally a cosmetic, a drug, or both (like a moisturizing sunscreen).</div>
        <h4>Skin Anatomy Basics</h4>
        <p>Cosmetics primarily interact with the <strong>Epidermis</strong>, specifically the topmost layer called the <strong>Stratum Corneum</strong>. The Stratum Corneum acts as a barrier, composed of dead skin cells (corneocytes) surrounded by a lipid matrix (ceramides, cholesterol, fatty acids) — often described as a "brick and mortar" model.</p>
        `
    },
    { 
        title: "2. Surfactant Chemistry (Deep Dive)", 
        content: `
        <h4>Structure and Micelles</h4>
        <p>Surfactants (Surface Active Agents) reduce surface tension between two phases (e.g., oil and water). They consist of a <strong>Hydrophilic (water-loving) head</strong> and a <strong>Lipophilic (oil-loving) tail</strong>. When surfactant concentration reaches the <em>Critical Micelle Concentration (CMC)</em>, they aggregate into spherical structures called <strong>Micelles</strong> to trap oils and dirt.</p>
        <h4>The 4 Classes of Surfactants</h4>
        <ul>
            <li><strong>Anionic (Negative Charge):</strong> Excellent cleansers, high foaming. Can be stripping to the lipid barrier. <em>Examples: Sodium Lauryl Sulfate (SLS), Sodium Laureth Sulfate (SLES).</em></li>
            <li><strong>Cationic (Positive Charge):</strong> Poor cleansers, but highly <strong>substantive</strong> to hair and skin (which carry a net negative charge). Used primarily in hair conditioners. <em>Examples: Cetrimonium Chloride, Behentrimonium Methosulfate.</em></li>
            <li><strong>Amphoteric/Zwitterionic (Dual Charge):</strong> Charge depends on pH. Very mild, low eye-irritation, foam boosters. Often combined with anionics to reduce harshness. <em>Examples: Cocamidopropyl Betaine, Cocoamphoacetate.</em></li>
            <li><strong>Non-ionic (No Charge):</strong> Mild, low foaming. Primarily used as emulsifiers and solubilizers rather than primary cleansers. <em>Examples: Polysorbate 20, Cetearyl Alcohol, Glucosides.</em></li>
        </ul>
        <div class='example-box'><strong>HLB System (Hydrophilic-Lipophilic Balance):</strong> A scale (0-20) used for non-ionic surfactants. Low HLB (3-6) favors W/O emulsions. High HLB (8-16) favors O/W emulsions.</div>
        `
    },
    { 
        title: "3. Emulsion Science & Stability", 
        content: `
        <h4>What is an Emulsion?</h4>
        <p>An emulsion is a thermodynamically unstable dispersion of two immiscible liquids (oil and water). They require an emulsifier to prevent separation.</p>
        <ul>
            <li><strong>O/W (Oil-in-Water):</strong> Oil droplets dispersed in a water continuous phase. Feels lighter, absorbs quickly. <em>Example: Body milks, light serums.</em></li>
            <li><strong>W/O (Water-in-Oil):</strong> Water droplets dispersed in an oil continuous phase. Heavier, greasy, forms a stronger barrier. <em>Example: Cold creams, heavy night creams, diaper rash ointments.</em></li>
        </ul>
        <h4>Mechanisms of Emulsion Failure</h4>
        <p>Formulators must prevent these physical instabilities:</p>
        <ol>
            <li><strong>Creaming/Sedimentation:</strong> Droplets rise (creaming) or fall (sedimentation) due to gravity and density differences (Stokes' Law). This is reversible with shaking.</li>
            <li><strong>Flocculation:</strong> Droplets clump together but retain their individual boundaries. Reversible.</li>
            <li><strong>Coalescence:</strong> Droplets irreversibly fuse together to form larger droplets, leading to complete <strong>Phase Separation</strong> (the product splits into two distinct layers).</li>
            <li><strong>Phase Inversion:</strong> An O/W emulsion suddenly flips into a W/O emulsion, completely changing the product's texture.</li>
        </ol>
        `
    },
    { 
        title: "4. Moisturizers and Active Ingredients", 
        content: `
        <h4>The 3 Types of Moisturizers</h4>
        <ol>
            <li><strong>Humectants:</strong> Hygroscopic molecules that attract and hold water from the dermis and the environment. <em>Examples: Glycerin, Hyaluronic Acid, Panthenol (Pro-Vitamin B5), Sodium PCA.</em></li>
            <li><strong>Emollients:</strong> Lipids that fill the gaps between corneocytes, smoothing the skin surface and making it feel soft. <em>Examples: Squalane, Jojoba Oil, Caprylic/Capric Triglyceride.</em></li>
            <li><strong>Occlusives:</strong> Form a physical hydrophobic film on the skin surface to block Transepidermal Water Loss (TEWL). <em>Examples: Petrolatum (Vaseline), Dimethicone, Mineral Oil.</em></li>
        </ol>
        <div class='key-point cyan'><strong>Exam Point:</strong> The most effective moisturizers use a combination of all three: Humectants to draw water in, Emollients to smooth the skin, and Occlusives to lock the moisture inside.</div>
        <h4>Common Cosmetic Actives</h4>
        <ul>
            <li><strong>AHAs (Alpha Hydroxy Acids):</strong> Water-soluble exfoliants (Lactic Acid, Glycolic Acid). Break the bonds between dead skin cells. Require low pH (~3.5) to be effective.</li>
            <li><strong>BHAs (Beta Hydroxy Acids):</strong> Oil-soluble exfoliants (Salicylic Acid). Can penetrate into sebum-filled pores to treat blackheads.</li>
            <li><strong>Antioxidants:</strong> Neutralize free radicals caused by UV/pollution. <em>Examples: L-Ascorbic Acid (Vitamin C), Tocopherol (Vitamin E).</em></li>
        </ul>
        `
    }
];

const u1_ingredients = [
    {role: "humectant", ingredient: "Glycerin", action: "attracting water", w1: "Sodium Lauryl Sulfate", w2: "Beeswax", w3: "Parabens"},
    {role: "humectant", ingredient: "Hyaluronic Acid", action: "holding up to 1000x its weight in water", w1: "Mineral Oil", w2: "Dimethicone", w3: "SLS"},
    {role: "anionic surfactant", ingredient: "Sodium Laureth Sulfate", action: "cleansing and foaming", w1: "Glycerin", w2: "Cetyl Alcohol", w3: "Phenoxyethanol"},
    {role: "cationic surfactant", ingredient: "Behentrimonium Chloride", action: "conditioning hair", w1: "SLS", w2: "Cocamidopropyl Betaine", w3: "Water"},
    {role: "amphoteric surfactant", ingredient: "Cocamidopropyl Betaine", action: "providing mild, tear-free cleansing", w1: "SLS", w2: "SLES", w3: "Cetrimonium Chloride"},
    {role: "preservative", ingredient: "Phenoxyethanol", action: "preventing microbial growth", w1: "Glycerin", w2: "Squalane", w3: "Polysorbate 20"},
    {role: "emollient", ingredient: "Squalane", action: "softening and smoothing the skin", w1: "Sodium PCA", w2: "Citric Acid", w3: "SLS"},
    {role: "occlusive", ingredient: "Petrolatum", action: "forming a barrier to block Transepidermal Water Loss (TEWL)", w1: "Lactic Acid", w2: "Vitamin C", w3: "Water"}
];

for(let i=0; i<40; i++) {
    let item = u1_ingredients[i % u1_ingredients.length];
    let isWhich = i % 2 === 0;
    let correctStr = isWhich ? item.ingredient : item.action;
    let qText = isWhich ? `Which ingredient functions as a ${item.role} in cosmetic formulations?` : `In cosmetic chemistry, what is the primary role of ${item.ingredient}?`;
    let expText = isWhich ? `${item.ingredient} acts as a ${item.role}.` : `The main function of ${item.ingredient} is ${item.action}.`;
    let optArr = [{v: correctStr, correct: true}, {v: item.w1, correct: false}, {v: item.w2, correct: false}, {v: item.w3, correct: false}];
    shuffle(optArr, i);
    let finalOpts = {}; let correctKey = "";
    ['A', 'B', 'C', 'D'].forEach((l, idx) => { finalOpts[l] = optArr[idx].v; if(optArr[idx].correct) correctKey = l; });
    window.unit1Data.mcqs.push(createObjectiveQ("U1", "Formulation", qText, finalOpts, correctKey, expText));
}

const u1_cases = [
    {product: "baby shampoo", req: "tear-free", issue: "eye irritation", solution: "Use amphoteric surfactants like Cocamidopropyl Betaine.", wrong: ["Increase anionic surfactants", "Add more preservatives", "Lower pH to 2.0"]},
    {product: "heavy night cream for eczema", req: "highly occlusive to stop TEWL", issue: "feeling too light and watery", solution: "Formulate a W/O emulsion with high levels of Petrolatum.", wrong: ["Use an O/W emulsion", "Add more SLS", "Remove all oils"]},
    {product: "L-Ascorbic Acid (Vitamin C) serum", req: "stable against oxidation", issue: "turning yellow/brown in the bottle", solution: "Add other antioxidants (Vitamin E, Ferulic Acid) and use opaque, airless packaging.", wrong: ["Add more water", "Increase the pH to 9", "Use clear glass packaging"]},
    {product: "natural body milk", req: "free of parabens but safe from mold", issue: "fungal growth after 2 weeks", solution: "Implement a robust alternative broad-spectrum preservative system.", wrong: ["Rely only on Vitamin E", "Remove all water", "Boil the product before use"]}
];

for(let i=0; i<20; i++) {
    let item = u1_cases[i % u1_cases.length];
    let isIssue = i % 2 === 0;
    let caseT = `Case Study: A formulator is developing a ${item.product}. ` + (isIssue ? `During testing, they observed ${item.issue}.` : `They need to ensure it is ${item.req}.`);
    let qText = "What is the best formulation strategy to address this?";
    let optArr = [{v: item.solution, correct: true}, {v: item.wrong[0], correct: false}, {v: item.wrong[1], correct: false}, {v: item.wrong[2], correct: false}];
    shuffle(optArr, i+100);
    let finalOpts = {}; let correctKey = "";
    ['A', 'B', 'C', 'D'].forEach((l, idx) => { finalOpts[l] = optArr[idx].v; if(optArr[idx].correct) correctKey = l; });
    window.unit1Data.mcqs.push(createCaseQ(caseT, qText, finalOpts, correctKey, `The correct approach is to ${item.solution.toLowerCase()}`));
}


// Generate Unit 2 Data
window.unit2Data = { theory: [], mcqs: [] };
window.unit2Data.theory = [
    { 
        title: "1. Quality Control & Microbiological Testing", 
        content: `
        <h4>Quality Assurance vs Quality Control</h4>
        <p><strong>QA</strong> is process-oriented (preventing defects by setting strict manufacturing protocols and GMP - Good Manufacturing Practices). <strong>QC</strong> is product-oriented (testing the final or bulk product to identify defects before shipping).</p>
        <h4>Microbiological Contamination</h4>
        <p>Cosmetics containing water are highly susceptible to bacterial and fungal growth. If a product becomes contaminated, it can cause severe infections (e.g., <em>Pseudomonas aeruginosa</em> in eye makeup).</p>
        <p><strong>Preservative Efficacy Testing (PET) / Challenge Testing:</strong><br>
        A legal requirement where the cosmetic is artificially inoculated with high levels of specific bacteria, yeast, and mold. Formulators measure the microbial count over 28 days to ensure the preservative system effectively kills the pathogens (achieving a specific log reduction).</p>
        <div class='key-point'><strong>Exam Point:</strong> Products that do not contain water (anhydrous products like lip balms or facial oils) generally do not require broad-spectrum antimicrobials because microbes require water to survive.</div>
        `
    },
    { 
        title: "2. Stability Testing and Shelf-Life", 
        content: `
        <h4>Why Stability Testing?</h4>
        <p>Cosmetics must remain physically, chemically, and microbiologically stable for their entire shelf-life (usually 2-3 years) and period-after-opening (PAO).</p>
        <h4>Accelerated Stability Protocols</h4>
        <p>Waiting 3 years to launch a product is impossible, so chemists use extreme conditions to simulate time based on the <strong>Arrhenius Equation</strong> (chemical reactions speed up at higher temperatures).</p>
        <ul>
            <li><strong>Elevated Temperature Ovens:</strong> Storing product at 40°C, 45°C, or 50°C. <em>Rule of thumb: 12 weeks at 45°C roughly simulates 1 to 2 years at room temperature.</em></li>
            <li><strong>Freeze-Thaw Cycles:</strong> Exposing the product to freezing (-10°C) then thawing it to room temperature over several cycles. This violently stresses the emulsion and checks if it will undergo coalescence or phase separation.</li>
            <li><strong>Photostability (UV Testing):</strong> Exposing clear-packaged products to intense UV light to ensure the dyes don't fade and fragrances don't degrade.</li>
            <li><strong>Centrifuge Testing:</strong> Spinning the product at high speeds to simulate gravity over time, checking for rapid creaming or sedimentation.</li>
        </ul>
        `
    },
    { 
        title: "3. Physicochemical Testing & Rheology", 
        content: `
        <h4>pH Measurement</h4>
        <p>Healthy skin has an <strong>Acid Mantle</strong> (pH 4.5 - 5.5). Cosmetics must be pH balanced to avoid stripping this protective layer.</p>
        <ul>
            <li>Leave-on skincare: pH 5.0 - 5.5</li>
            <li>AHA Exfoliants: pH 3.0 - 4.0 (Must be acidic to penetrate)</li>
            <li>Hair Relaxers: pH 13.0 - 14.0 (Highly alkaline to break chemical bonds)</li>
        </ul>
        <h4>Rheology (The Study of Flow)</h4>
        <p>Viscosity is a fluid's resistance to flow (thickness), measured using a <strong>Viscometer</strong>. Cosmetics exhibit complex fluid dynamics:</p>
        <ul>
            <li><strong>Newtonian Fluids:</strong> Viscosity stays constant regardless of stress (e.g., pure water).</li>
            <li><strong>Pseudoplastic (Shear-Thinning):</strong> Viscosity decreases when stress is applied. <em>Example: Lotion gets thinner and spreads easily when you rub it into your skin.</em></li>
            <li><strong>Dilatant (Shear-Thickening):</strong> Viscosity increases under stress. Very rare in cosmetics.</li>
            <li><strong>Thixotropic:</strong> Viscosity decreases over time under constant stress, and takes time to recover once stress is removed.</li>
        </ul>
        `
    },
    {
        title: "4. Performance Evaluation",
        content: `
        <h4>How do we prove a product works?</h4>
        <ul>
            <li><strong>Corneometer:</strong> Measures electrical capacitance of the skin to prove that a moisturizer actually increases skin hydration.</li>
            <li><strong>Tewameter:</strong> Measures Transepidermal Water Loss (TEWL). A good occlusive moisturizer will show a drastic reduction in TEWL.</li>
            <li><strong>HRIPT (Human Repeat Insult Patch Test):</strong> Used to claim a product is "Dermatologist Tested" or "Hypoallergenic". It applies the product repeatedly to 50+ volunteers' backs to check for allergic contact dermatitis.</li>
        </ul>
        `
    }
];

const u2_concepts = [
    {concept: "Organoleptic testing", def: "evaluating appearance, color, and odor using human senses", w1: "measuring pH", w2: "checking microbial load", w3: "determining viscosity"},
    {concept: "Shear-thinning (Pseudoplastic) behavior", def: "a decrease in viscosity when shear stress (rubbing) is applied", w1: "an increase in viscosity under stress", w2: "viscosity remains constant", w3: "irreversible phase separation"},
    {concept: "Preservative Efficacy Test (PET)", def: "inoculating a product with microbes to ensure the preservative system kills them over 28 days", w1: "testing product smell", w2: "measuring skin hydration", w3: "checking UV resistance"},
    {concept: "Accelerated stability testing", def: "storing products at 45°C to mathematically predict long-term shelf life using the Arrhenius equation", w1: "storing products at 4°C permanently", w2: "applying product to 100 human volunteers", w3: "measuring pH every 10 minutes"},
    {concept: "A Brookfield Viscometer", def: "measuring a fluid's resistance to flow and rheological profile", w1: "measuring acidity", w2: "measuring microbial count", w3: "measuring color density"},
    {concept: "Phase separation in a freeze-thaw test", def: "emulsion instability leading to irreversible coalescence", w1: "excellent preservative efficacy", w2: "perfect homogenization", w3: "high humectant concentration"},
    {concept: "The acid mantle of the skin", def: "having a natural pH of roughly 4.5 to 5.5", w1: "having a pH of 7.0", w2: "having a pH of 9.0", w3: "being composed of pure water"},
    {concept: "Anhydrous products (like lip balms)", def: "generally not requiring broad-spectrum preservatives because microbes need water to proliferate", w1: "requiring maximum preservatives", w2: "being extremely prone to bacterial growth", w3: "always having a pH of 7"}
];

for(let i=0; i<40; i++) {
    let item = u2_concepts[i % u2_concepts.length];
    let qText = `Which of the following best describes ${item.concept}?`;
    let optArr = [{v: item.def, correct: true}, {v: item.w1, correct: false}, {v: item.w2, correct: false}, {v: item.w3, correct: false}];
    shuffle(optArr, i+200);
    let finalOpts = {}; let correctKey = "";
    ['A', 'B', 'C', 'D'].forEach((l, idx) => { finalOpts[l] = optArr[idx].v; if(optArr[idx].correct) correctKey = l; });
    window.unit2Data.mcqs.push(createObjectiveQ("U2", "QC", qText, finalOpts, correctKey, `${item.concept} is defined as ${item.def}.`));
}

const u2_cases = [
    {scenario: "A lotion passes PET but splits into a distinct oil layer and water layer after 1 cycle of freeze-thaw.", q: "What is the primary physical failure here?", sol: "Emulsion instability leading to complete coalescence.", w: ["Microbial failure", "pH shift", "Oxidation"]},
    {scenario: "A 100% natural facial oil becomes cloudy and smells intensely rancid after 2 months at 45°C.", q: "What is the most likely chemical cause?", sol: "Oxidation of the plant oils due to a lack of antioxidants (like Vitamin E/Tocopherol).", w: ["Bacterial growth", "Phase separation", "Loss of water"]},
    {scenario: "A new AHA exfoliating serum is tested in QC and found to have a pH of 2.0.", q: "What must the formulator do before HRIPT consumer testing?", sol: "Add a buffer (like Sodium Hydroxide) to raise the pH to around 3.5 to avoid severe skin burns.", w: ["Lower it to 1.0", "Leave it as is", "Add more Glycolic Acid"]},
    {scenario: "During a 28-day Challenge Test (PET), the E. coli count in a face cream increases significantly by Day 14.", q: "What does this indicate regarding the formulation?", sol: "The preservative system has completely failed and the product is microbiologically unsafe.", w: ["The product is perfectly safe", "The emulsion is breaking", "The product needs more fragrance"]}
];

for(let i=0; i<20; i++) {
    let item = u2_cases[i % u2_cases.length];
    let caseT = `Case Study: ${item.scenario}`;
    let optArr = [{v: item.sol, correct: true}, {v: item.w[0], correct: false}, {v: item.w[1], correct: false}, {v: item.w[2], correct: false}];
    shuffle(optArr, i+300);
    let finalOpts = {}; let correctKey = "";
    ['A', 'B', 'C', 'D'].forEach((l, idx) => { finalOpts[l] = optArr[idx].v; if(optArr[idx].correct) correctKey = l; });
    window.unit2Data.mcqs.push(createCaseQ(caseT, item.q, finalOpts, correctKey, `The correct analysis is: ${item.sol}`));
}

// Generate Unit 3 Data
window.unit3Data = { theory: [], mcqs: [] };
window.unit3Data.theory = [
    { 
        title: "1. Hair Structure and Bonding", 
        content: `
        <h4>Anatomy of a Hair Strand</h4>
        <p>Hair is a non-living biological fiber primarily composed of a tough protein called <strong>Keratin</strong>. It has three morphological layers:</p>
        <ol>
            <li><strong>Cuticle:</strong> The outermost layer, composed of overlapping, transparent scales (like shingles on a roof). A flat, smooth cuticle reflects light, resulting in shiny, healthy-looking hair. Damaged cuticles lift and break, causing frizz.</li>
            <li><strong>Cortex:</strong> The thick middle layer. It contains Melanin (which gives hair its color) and is responsible for the hair's structural strength and elasticity.</li>
            <li><strong>Medulla:</strong> The innermost core, often absent in fine or blonde hair.</li>
        </ol>
        <h4>The Bonds of Hair Keratin</h4>
        <ul>
            <li><strong>Hydrogen Bonds:</strong> Weak physical bonds easily broken by water. (This is why wet hair stretches and why you can blow-dry hair into new shapes temporarily).</li>
            <li><strong>Salt Bridges:</strong> Ionic bonds sensitive to pH changes.</li>
            <li><strong>Disulfide Bonds:</strong> Strong covalent chemical bonds joining sulfur atoms between keratin proteins. These dictate the hair's natural curl pattern and can only be broken chemically.</li>
        </ul>
        `
    },
    { 
        title: "2. Shampoos and Conditioners", 
        content: `
        <h4>Shampoo Chemistry</h4>
        <p>Shampoos rely on <strong>Anionic Surfactants</strong> (e.g., Sodium Laureth Sulfate) because they are aggressive cleansers capable of stripping sebum, styling polymers, and dirt. However, they leave the hair with a strong negative charge, leading to static flyaways and tangles.</p>
        <p><strong>"2-in-1" Conditioning Shampoos:</strong> These use a mechanism called <em>Coacervation</em>. Cationic polymers (like Polyquaternium-10) and silicone droplets (Dimethicone) are suspended in the shampoo. When diluted with water during rinsing, the complex crashes out of solution and deposits specifically onto the damaged, negatively-charged areas of the hair.</p>
        <h4>Conditioner Chemistry</h4>
        <p>Conditioners rely on <strong>Cationic Surfactants</strong> (e.g., Behentrimonium Chloride) and fatty alcohols (e.g., Cetearyl alcohol). Because damaged hair is highly negatively charged, the positively charged cationic molecules exhibit extreme <strong>substantivity</strong> (they bind tightly to the hair). This neutralizes the static charge, flattens the cuticle, and provides slip.</p>
        `
    },
    { 
        title: "3. Chemical Hair Treatments", 
        content: `
        <p>All permanent shape alterations involve breaking and reforming the <strong>Disulfide Bonds</strong> inside the cortex.</p>
        <h4>Permanent Waving (Perms)</h4>
        <ol>
            <li>A reducing agent (<strong>Ammonium Thioglycolate</strong>) is applied to break the disulfide bonds.</li>
            <li>Hair is physically wrapped around rollers to form a new shape.</li>
            <li>An oxidizing agent (<strong>Hydrogen Peroxide</strong>) is applied to neutralize the thio and reform the disulfide bonds in their new curly position.</li>
        </ol>
        <h4>Hair Relaxers</h4>
        <p>Used to permanently straighten highly textured hair. "Lye" relaxers use <strong>Sodium Hydroxide</strong> at a very high pH (13-14) to completely sever the disulfide bonds, converting them into lanthionine bonds. This process is highly damaging to the protein structure.</p>
        `
    },
    {
        title: "4. Dental Product Chemistry",
        content: `
        <h4>Toothpaste (Dentifrice) Components</h4>
        <p>Toothpaste is an active cosmetic designed to physically clean the teeth and chemically prevent decay.</p>
        <ul>
            <li><strong>Abrasives (20-50%):</strong> Physically scrub away plaque biofilm and surface stains. <em>Examples: Hydrated Silica, Calcium Carbonate.</em> Must be measured via the <strong>RDA (Relative Dentin Abrasivity)</strong> scale to ensure they do not permanently strip tooth enamel.</li>
            <li><strong>Humectants (20-40%):</strong> Prevent the paste from drying into a solid rock inside the tube. <em>Examples: Sorbitol, Glycerin.</em></li>
            <li><strong>Active Ingredient - Fluoride:</strong> The tooth's natural enamel is made of Hydroxyapatite, which is vulnerable to acid produced by mouth bacteria. Fluoride ions replace the hydroxyl groups to form <strong>Fluorapatite</strong>, a much harder, highly acid-resistant mineral. <em>Examples: Sodium Fluoride, Stannous Fluoride.</em></li>
            <li><strong>Surfactants (1-2%):</strong> Create foam to loosen debris. <em>Example: Sodium Lauryl Sulfate (SLS).</em></li>
            <li><strong>Anti-Calculus Agents:</strong> Prevent tartar buildup. <em>Example: Tetrasodium Pyrophosphate.</em></li>
        </ul>
        <div class='key-point cyan'><strong>Exam Point:</strong> Charcoal toothpastes often have an extremely high RDA value, meaning prolonged use can physically abrade and destroy the enamel layer, leading to severe tooth sensitivity.</div>
        `
    }
];

const u3_facts = [
    {q: "What is the primary protein structural component of human hair?", a: "Keratin", w: ["Collagen", "Elastin", "Melanin"]},
    {q: "Which outermost hair layer is composed of overlapping scales and is responsible for shine?", a: "Cuticle", w: ["Cortex", "Medulla", "Follicle"]},
    {q: "Which strong covalent bond must be broken during permanent waving or relaxing treatments?", a: "Disulfide bonds", w: ["Hydrogen bonds", "Salt bridges", "Peptide bonds"]},
    {q: "Why are cationic surfactants the primary functional ingredient in conditioners?", a: "They are positively charged and exhibit high substantivity to negatively charged, damaged hair.", w: ["They provide high foam for cleansing.", "They chemically break disulfide bonds.", "They increase the pH of the hair."]},
    {q: "What is the function of Hydrated Silica in a toothpaste formulation?", a: "It acts as a physical abrasive to scrub away plaque and pellicle.", w: ["It acts as a humectant to retain moisture.", "It remineralizes the enamel.", "It is the primary flavoring agent."]},
    {q: "By what chemical mechanism does Fluoride prevent dental cavities?", a: "It replaces hydroxyl groups in the enamel to form acid-resistant fluorapatite.", w: ["It physically scrubs the teeth like sandpaper.", "It forms a polymer film over the gums.", "It rapidly bleaches the teeth white."]},
    {q: "What essential role does Sorbitol play in toothpaste formulation?", a: "Humectant (prevents the paste from drying out).", w: ["Abrasive", "Surfactant", "Active anti-calculus ingredient"]},
    {q: "Which ingredient provides the primary foaming action in most commercial toothpastes?", a: "Sodium Lauryl Sulfate (SLS)", w: ["Hydrated Silica", "Sodium Fluoride", "Calcium Carbonate"]}
];

for(let i=0; i<40; i++) {
    let item = u3_facts[i % u3_facts.length];
    let optArr = [{v: item.a, correct: true}, {v: item.w[0], correct: false}, {v: item.w[1], correct: false}, {v: item.w[2], correct: false}];
    shuffle(optArr, i+400);
    let finalOpts = {}; let correctKey = "";
    ['A', 'B', 'C', 'D'].forEach((l, idx) => { finalOpts[l] = optArr[idx].v; if(optArr[idx].correct) correctKey = l; });
    window.unit3Data.mcqs.push(createObjectiveQ("U3", "HairDental", item.q, finalOpts, correctKey, `The correct answer is ${item.a}.`));
}

const u3_cases = [
    {case: "A patient presents with severe enamel wear and tooth sensitivity after brushing aggressively 3x a day with a 'detoxifying charcoal whitening' paste.", q: "What cosmetic chemistry metric should the dentist look up to determine if the paste caused the damage?", a: "The RDA (Relative Dentin Abrasivity) value of the toothpaste.", w: ["The pH level of the humectants", "The exact fluoride concentration", "The HLB value of the surfactants"]},
    {case: "A client receives a chemical hair relaxer using Sodium Hydroxide (lye). Their hair is permanently straight but feels extremely weak and brittle.", q: "What happened at the molecular level in the cortex?", a: "Disulfide bonds in the keratin were permanently severed and converted to lanthionine bonds.", w: ["Hydrogen bonds were temporarily broken by water.", "The cuticle was completely dissolved into the scalp.", "Melanin was oxidized and destroyed."]},
    {case: "A chemist is formulating a '2-in-1' conditioning shampoo using SLS for cleansing.", q: "What specific mechanism must be utilized to ensure the conditioning agents deposit on the hair rather than washing down the drain?", a: "Coacervation using cationic polymers (like Polyquaternium-10) and suspended silicones.", w: ["Increasing the concentration of anionic surfactants.", "Adding strong alkalis to raise the pH.", "Using high levels of volatile alcohols."]},
    {case: "A natural toothpaste brand decides to market a 'fluoride-free' paste using only baking soda and peppermint oil.", q: "What is the primary physiological trade-off of this formulation choice?", a: "The paste entirely loses the ability to chemically remineralize enamel against bacterial acid attacks.", w: ["The paste becomes overwhelmingly abrasive.", "The paste will no longer foam at all.", "The paste will dry out immediately in the tube."]}
];

for(let i=0; i<20; i++) {
    let item = u3_cases[i % u3_cases.length];
    let caseT = `Case Study: ${item.case}`;
    let optArr = [{v: item.a, correct: true}, {v: item.w[0], correct: false}, {v: item.w[1], correct: false}, {v: item.w[2], correct: false}];
    shuffle(optArr, i+500);
    let finalOpts = {}; let correctKey = "";
    ['A', 'B', 'C', 'D'].forEach((l, idx) => { finalOpts[l] = optArr[idx].v; if(optArr[idx].correct) correctKey = l; });
    window.unit3Data.mcqs.push(createCaseQ(caseT, item.q, finalOpts, correctKey, `Explanation: ${item.a}`));
}

window.revisionData = {
    notes: [
      { title: "Unit 1: Formulation Basics", points: ["Cosmetics change appearance; drugs change structure/function.", "Surfactants: Anionic (Cleansing/Foam), Cationic (Conditioning/Substantive), Amphoteric (Mild/Tear-free), Non-ionic (Emulsifiers/HLB Scale).", "Humectants (Glycerin, HA) attract water; Emollients (Oils) soften skin; Occlusives (Petrolatum) trap water and block TEWL.", "Emulsions: Mixture of oil and water. Require emulsifiers. Can fail via coalescence (irreversible) or creaming (reversible)."], keywords: ["Micelle", "CMC", "HLB", "Anionic", "Emulsion", "Coalescence", "Humectant", "TEWL"] },
      { title: "Unit 2: Quality Control", points: ["QA prevents defects (GMP); QC identifies defects.", "Organoleptic testing: Sight, smell, touch evaluation.", "Viscosity: Resistance to flow. Measured by a Viscometer. Lotions are usually shear-thinning (pseudoplastic).", "Skin pH: 4.5 to 5.5 (Acid mantle).", "Challenge Testing (PET): Ensures preservatives kill bacteria/fungi over 28 days.", "Accelerated Stability: Uses high heat (40-50°C, Arrhenius Eq.) and freeze-thaw cycles to predict shelf life."], keywords: ["Organoleptic", "Viscometer", "Pseudoplastic", "PET", "Acid Mantle", "Arrhenius Equation"] },
      { title: "Unit 3: Hair and Dental", points: ["Hair Structure: Cuticle (outer scale), Cortex (inner strength/pigment), Medulla (core).", "Keratin: Primary hair protein. Disulfide bonds must be broken for perms/relaxers.", "Shampoos use anionic surfactants; Conditioners use cationic surfactants to bind to negative hair.", "Toothpaste: Abrasives (Silica) physically clean; Fluoride (remineralizes to fluorapatite); Humectants (Sorbitol) prevent drying."], keywords: ["Keratin", "Cuticle", "Disulfide Bonds", "Substantivity", "Coacervation", "Hydrated Silica", "Fluorapatite", "RDA"] }
    ]
};
