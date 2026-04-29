import json
import random

def create_objective_q(topic, subtopic, q_text, options, correct, explanation):
    return {
        "type": "objective",
        "question": q_text,
        "options": options,
        "correct": correct,
        "explanation": explanation
    }

def create_case_q(case_text, q_text, options, correct, explanation):
    return {
        "type": "case",
        "caseText": case_text,
        "question": q_text,
        "options": options,
        "correct": correct,
        "explanation": explanation
    }

# --- Unit 1 Data Generators ---
u1_theory = [
    {
        "title": "1. Introduction to Cosmetic Formulation",
        "content": "<h4>What is a Cosmetic?</h4><p>A cosmetic is any substance applied to the human body for cleansing, beautifying, promoting attractiveness, or altering the appearance without affecting the body's structure or functions. This distinguishes cosmetics from drugs.</p><div class='key-point'><strong>Exam Point:</strong> The FDA strictly separates cosmetics (appearance) from drugs (structure/function).</div><h4>Components</h4><ul><li><strong>Water (Aqua):</strong> Solvent.</li><li><strong>Emollients:</strong> Soften skin (oils, silicones).</li><li><strong>Humectants:</strong> Attract water (Glycerin, HA).</li><li><strong>Surfactants:</strong> Cleansing, emulsifying.</li><li><strong>Preservatives:</strong> Prevent microbial growth.</li></ul>"
    },
    {
        "title": "2. Surfactants",
        "content": "<h4>Surfactant Classes</h4><p>Surfactants have hydrophilic heads and lipophilic tails.</p><ul><li><strong>Anionic (Negative):</strong> High foam, good cleansing (SLS).</li><li><strong>Cationic (Positive):</strong> Conditioning, binds to hair (Cetrimonium Chloride).</li><li><strong>Amphoteric (Neutral/Both):</strong> Mild, tear-free (Cocamidopropyl Betaine).</li><li><strong>Non-ionic (Uncharged):</strong> Mild emulsifiers (Polysorbates).</li></ul>"
    },
    {
        "title": "3. Emulsions",
        "content": "<h4>Emulsion Types</h4><p>O/W (Oil-in-Water) vs W/O (Water-in-Oil).</p><h4>Instability</h4><ul><li><strong>Creaming/Sedimentation:</strong> Reversible phase separation.</li><li><strong>Coalescence:</strong> Irreversible droplet fusion.</li><li><strong>Flocculation:</strong> Droplets clump but don't fuse.</li></ul>"
    }
]

# Generate exactly 40 objective and 20 case for U1
u1_mcqs = []
u1_obj_templates = [
    ("Which ingredient functions as a {role} in cosmetic formulations?", ["A. {correct}", "B. {wrong1}", "C. {wrong2}", "D. {wrong3}"], "A", "{correct} acts as a {role}."),
    ("In cosmetic chemistry, what is the primary role of {ingredient}?", ["A. {correct}", "B. {wrong1}", "C. {wrong2}", "D. {wrong3}"], "A", "The main function of {ingredient} is {correct}.")
]

u1_ingredients = [
    {"role": "humectant", "ingredient": "Glycerin", "action": "attracting water", "w1": "Sodium Lauryl Sulfate", "w2": "Beeswax", "w3": "Parabens"},
    {"role": "humectant", "ingredient": "Hyaluronic Acid", "action": "holding up to 1000x its weight in water", "w1": "Mineral Oil", "w2": "Dimethicone", "w3": "SLS"},
    {"role": "anionic surfactant", "ingredient": "Sodium Laureth Sulfate", "action": "cleansing and foaming", "w1": "Glycerin", "w2": "Cetyl Alcohol", "w3": "Phenoxyethanol"},
    {"role": "cationic surfactant", "ingredient": "Behentrimonium Chloride", "action": "conditioning hair", "w1": "SLS", "w2": "Cocamidopropyl Betaine", "w3": "Water"},
    {"role": "amphoteric surfactant", "ingredient": "Cocamidopropyl Betaine", "action": "providing mild, tear-free cleansing", "w1": "SLS", "w2": "SLES", "w3": "Cetrimonium Chloride"},
    {"role": "preservative", "ingredient": "Phenoxyethanol", "action": "preventing microbial growth", "w1": "Glycerin", "w2": "Squalane", "w3": "Polysorbate 20"},
    {"role": "emollient", "ingredient": "Squalane", "action": "softening and smoothing the skin", "w1": "Sodium PCA", "w2": "Citric Acid", "w3": "SLS"},
    {"role": "occlusive", "ingredient": "Petrolatum", "action": "forming a barrier to prevent water loss", "w1": "Lactic Acid", "w2": "Vitamin C", "w3": "Water"}
]

for i in range(40):
    item = u1_ingredients[i % len(u1_ingredients)]
    tmpl = u1_obj_templates[i % len(u1_obj_templates)]
    
    opts = {"A": item["ingredient"] if "Which" in tmpl[0] else item["action"],
            "B": item["w1"], "C": item["w2"], "D": item["w3"]}
    
    # Shuffle options
    keys = list(opts.keys())
    vals = list(opts.values())
    random.seed(i)
    random.shuffle(vals)
    new_opts = dict(zip(keys, vals))
    correct_key = [k for k, v in new_opts.items() if v == opts["A"]][0]
    
    q_text = tmpl[0].format(role=item["role"], ingredient=item["ingredient"])
    exp_text = tmpl[3].format(role=item["role"], ingredient=item["ingredient"], correct=opts["A"])
    
    u1_mcqs.append(create_objective_q("U1", "Formulation", f"Q{i+1}: {q_text}", new_opts, correct_key, exp_text))

u1_case_templates = [
    "A formulator is developing a {product}. They need to ensure it is {requirement}.",
    "During clinical trials for a new {product}, test subjects reported {issue}."
]

u1_cases = [
    {"product": "baby shampoo", "req": "tear-free", "issue": "eye irritation", "solution": "Use amphoteric surfactants like Cocamidopropyl Betaine.", "wrong": ["Increase anionic surfactants", "Add more preservatives", "Lower pH to 2.0"]},
    {"product": "night cream", "req": "highly occlusive", "issue": "feeling too light and watery", "solution": "Formulate a W/O emulsion with Petrolatum.", "wrong": ["Use an O/W emulsion", "Add more SLS", "Remove all oils"]},
    {"product": "vitamin C serum", "req": "stable against oxidation", "issue": "turning brown in the bottle", "solution": "Add antioxidants and package in an opaque, airless pump.", "wrong": ["Add more water", "Increase the pH to 9", "Use clear glass packaging"]},
    {"product": "natural lotion", "req": "free of parabens but safe from mold", "issue": "fungal growth after 2 weeks", "solution": "Implement a robust alternative preservative system like Phenoxyethanol/Ethylhexylglycerin.", "wrong": ["Rely only on Vitamin E", "Remove all water", "Boil the product before use"]}
]

for i in range(20):
    item = u1_cases[i % len(u1_cases)]
    is_issue = i % 2 == 0
    case_t = f"Case Study {i+1}: A formulator is developing a {item['product']}. " + (f"During testing, they observed {item['issue']}." if is_issue else f"They need to ensure it is {item['req']}.")
    q_text = "What is the best formulation strategy to address this?"
    opts = {"A": item["solution"], "B": item["wrong"][0], "C": item["wrong"][1], "D": item["wrong"][2]}
    
    keys = list(opts.keys())
    vals = list(opts.values())
    random.seed(i+100)
    random.shuffle(vals)
    new_opts = dict(zip(keys, vals))
    correct_key = [k for k, v in new_opts.items() if v == opts["A"]][0]
    
    u1_mcqs.append(create_case_q(case_t, q_text, new_opts, correct_key, f"The correct approach is to {item['solution'].lower()} to solve the formulator's challenge."))

# --- Unit 2 Data Generators ---
u2_theory = [
    {
        "title": "1. Quality Control & Testing",
        "content": "<h4>Organoleptic vs Physicochemical</h4><p>Organoleptic involves senses (sight, smell). Physicochemical involves instruments (pH meter, viscometer).</p><h4>Microbiological Testing</h4><p>Preservative Efficacy Testing (PET) ensures the product kills inoculated microbes over 28 days.</p>"
    },
    {
        "title": "2. Rheology & Stability",
        "content": "<h4>Viscosity</h4><p>Resistance to flow. Most lotions are shear-thinning (pseudoplastic). They get thinner when rubbed.</p><h4>Stability</h4><p>Accelerated testing at 40-50°C predicts shelf life. Freeze-thaw testing checks emulsion stability.</p>"
    }
]

u2_mcqs = []
u2_concepts = [
    {"concept": "Organoleptic testing", "def": "evaluating appearance, color, and odor using human senses", "w1": "measuring pH", "w2": "checking microbial load", "w3": "determining viscosity"},
    {"concept": "Shear-thinning (Pseudoplastic)", "def": "a decrease in viscosity when shear stress is applied", "w1": "an increase in viscosity under stress", "w2": "viscosity remains constant", "w3": "irreversible phase separation"},
    {"concept": "Preservative Efficacy Test (PET)", "def": "inoculating a product with microbes to test preservative strength", "w1": "testing product smell", "w2": "measuring skin hydration", "w3": "checking UV resistance"},
    {"concept": "Accelerated stability testing", "def": "storing products at 45°C to predict long-term shelf life", "w1": "storing products at 4°C permanently", "w2": "applying product to 100 human volunteers", "w3": "measuring pH every 10 minutes"},
    {"concept": "A viscometer", "def": "measuring a fluid's resistance to flow", "w1": "measuring acidity", "w2": "measuring microbial count", "w3": "measuring color density"},
    {"concept": "Phase separation in a freeze-thaw test", "def": "emulsion instability and coalescence", "w1": "excellent preservative efficacy", "w2": "perfect homogenization", "w3": "high humectant concentration"},
    {"concept": "The acid mantle of the skin", "def": "having a pH of 4.5 to 5.5", "w1": "having a pH of 7.0", "w2": "having a pH of 9.0", "w3": "being composed of pure water"},
    {"concept": "Anhydrous products (like oil serums)", "def": "generally not requiring broad-spectrum preservatives because microbes need water", "w1": "requiring maximum preservatives", "w2": "being extremely prone to bacterial growth", "w3": "always having a pH of 7"}
]

for i in range(40):
    item = u2_concepts[i % len(u2_concepts)]
    q_text = f"Which of the following best describes {item['concept']}?"
    opts = {"A": item["def"], "B": item["w1"], "C": item["w2"], "D": item["w3"]}
    
    keys = list(opts.keys())
    vals = list(opts.values())
    random.seed(i+200)
    random.shuffle(vals)
    new_opts = dict(zip(keys, vals))
    correct_key = [k for k, v in new_opts.items() if v == opts["A"]][0]
    
    u2_mcqs.append(create_objective_q("U2", "QC", f"Q{i+1}: {q_text}", new_opts, correct_key, f"{item['concept']} is defined as {item['def']}."))

u2_cases = [
    {"scenario": "A lotion passes PET but splits into two layers after 1 cycle of freeze-thaw.", "q": "What is the primary failure here?", "sol": "Emulsion instability (Coalescence)", "w": ["Microbial failure", "pH shift", "Oxidation"]},
    {"scenario": "A 100% natural facial oil becomes cloudy and smells rancid after 2 months at 45°C.", "q": "What is the most likely cause?", "sol": "Oxidation of the plant oils due to lack of antioxidants (like Vitamin E).", "w": ["Bacterial growth", "Phase separation", "Loss of water"]},
    {"scenario": "A new AHA exfoliating serum is tested and found to have a pH of 2.0.", "q": "What should the formulator do before consumer testing?", "sol": "Raise the pH to around 3.5-4.0 to avoid severe skin burns.", "w": ["Lower it to 1.0", "Leave it as is", "Add more AHA"]},
    {"scenario": "During PET, the E. coli count in a face cream increases significantly by Day 14.", "q": "What does this indicate?", "sol": "The preservative system has failed and the product is unsafe.", "w": ["The product is perfectly safe", "The emulsion is breaking", "The product needs more fragrance"]}
]

for i in range(20):
    item = u2_cases[i % len(u2_cases)]
    case_t = f"Case Study {i+1}: {item['scenario']}"
    opts = {"A": item["sol"], "B": item["w"][0], "C": item["w"][1], "D": item["w"][2]}
    
    keys = list(opts.keys())
    vals = list(opts.values())
    random.seed(i+300)
    random.shuffle(vals)
    new_opts = dict(zip(keys, vals))
    correct_key = [k for k, v in new_opts.items() if v == opts["A"]][0]
    
    u2_mcqs.append(create_case_q(case_t, item["q"], new_opts, correct_key, f"The correct analysis is: {item['sol']}"))


# --- Unit 3 Data Generators ---
u3_theory = [
    {
        "title": "1. Hair Care Chemistry",
        "content": "<h4>Hair Structure</h4><p>Hair is mostly Keratin (protein). Layers: Cuticle (outer), Cortex (middle/strength), Medulla (core).</p><h4>Chemical Treatments</h4><p>Perms and relaxers break Disulfide bonds. Conditioners use Cationic surfactants to neutralize hair's negative charge.</p>"
    },
    {
        "title": "2. Dental Product Chemistry",
        "content": "<h4>Toothpaste Components</h4><ul><li><strong>Abrasives:</strong> Hydrated silica (removes plaque).</li><li><strong>Fluoride:</strong> Forms fluorapatite (prevents decay).</li><li><strong>Humectants:</strong> Sorbitol (prevents drying).</li><li><strong>Surfactants:</strong> SLS (foaming).</li></ul>"
    }
]

u3_mcqs = []
u3_facts = [
    {"q": "What is the primary protein structure of human hair?", "a": "Keratin", "w": ["Collagen", "Elastin", "Melanin"]},
    {"q": "Which hair layer is responsible for shine when it lays flat?", "a": "Cuticle", "w": ["Cortex", "Medulla", "Follicle"]},
    {"q": "Which bond is broken during permanent waving or relaxing?", "a": "Disulfide bonds", "w": ["Hydrogen bonds", "Ionic bonds", "Peptide bonds"]},
    {"q": "Why are cationic surfactants used in conditioners?", "a": "They bind to the negatively charged hair", "w": ["They provide high foam", "They break disulfide bonds", "They increase pH"]},
    {"q": "What is the function of Hydrated Silica in toothpaste?", "a": "Abrasive to physically remove plaque", "w": ["Humectant to retain moisture", "Active ingredient for remineralization", "Flavoring agent"]},
    {"q": "How does Fluoride prevent cavities?", "a": "By forming acid-resistant fluorapatite in enamel", "w": ["By physically scrubbing the teeth", "By forming a polymer film", "By bleaching the teeth"]},
    {"q": "What role does Sorbitol play in toothpaste formulation?", "a": "Humectant", "w": ["Abrasive", "Surfactant", "Active ingredient"]},
    {"q": "Which ingredient provides the foaming action in most commercial toothpastes?", "a": "Sodium Lauryl Sulfate (SLS)", "w": ["Hydrated Silica", "Sodium Fluoride", "Calcium Carbonate"]}
]

for i in range(40):
    item = u3_facts[i % len(u3_facts)]
    opts = {"A": item["a"], "B": item["w"][0], "C": item["w"][1], "D": item["w"][2]}
    
    keys = list(opts.keys())
    vals = list(opts.values())
    random.seed(i+400)
    random.shuffle(vals)
    new_opts = dict(zip(keys, vals))
    correct_key = [k for k, v in new_opts.items() if v == opts["A"]][0]
    
    u3_mcqs.append(create_objective_q("U3", "HairDental", f"Q{i+1}: {item['q']}", new_opts, correct_key, f"The correct answer is {item['a']}."))

u3_cases = [
    {"case": "A patient has severe enamel wear from brushing 3x a day with a 'whitening' paste.", "q": "What cosmetic chemistry metric should the dentist look up for this paste?", "a": "RDA (Relative Dentin Abrasivity)", "w": ["pH level", "Fluoride content", "HLB value"]},
    {"case": "A client gets a chemical hair relaxer using Sodium Hydroxide (lye). Their hair is permanently straight but feels very weak.", "q": "What happened at the molecular level?", "a": "Disulfide bonds in the keratin cortex were permanently broken.", "w": ["Hydrogen bonds were temporarily broken.", "The cuticle was completely dissolved.", "Melanin was destroyed."]},
    {"case": "A new '2-in-1' conditioning shampoo is being developed. It uses SLS for cleansing.", "q": "What specific ingredient type must be added to provide the conditioning effect without washing down the drain?", "a": "Cationic polymers (like Polyquaternium-10) or suspended silicones.", "w": ["More anionic surfactants", "Strong alkalis", "High levels of alcohol"]},
    {"case": "A natural toothpaste brand decides to remove all fluoride and replace it with baking soda.", "q": "What is the primary trade-off of this formulation choice?", "a": "It loses the ability to chemically remineralize enamel against acid attacks.", "w": ["It becomes too abrasive.", "It will no longer foam.", "It will dry out immediately."]}
]

for i in range(20):
    item = u3_cases[i % len(u3_cases)]
    case_t = f"Case Study {i+1}: {item['case']}"
    opts = {"A": item["a"], "B": item["w"][0], "C": item["w"][1], "D": item["w"][2]}
    
    keys = list(opts.keys())
    vals = list(opts.values())
    random.seed(i+500)
    random.shuffle(vals)
    new_opts = dict(zip(keys, vals))
    correct_key = [k for k, v in new_opts.items() if v == opts["A"]][0]
    
    u3_mcqs.append(create_case_q(case_t, item["q"], new_opts, correct_key, f"Explanation: {item['a']}"))


# --- Write Files ---
def write_js(filename, var_name, theory, mcqs):
    content = f"window.{var_name} = {{\n  theory: {json.dumps(theory, indent=2)},\n  mcqs: {json.dumps(mcqs, indent=2)}\n}};\n"
    with open(filename, 'w') as f:
        f.write(content)

write_js('unit1.js', 'unit1Data', u1_theory, u1_mcqs)
write_js('unit2.js', 'unit2Data', u2_theory, u2_mcqs)
write_js('unit3.js', 'unit3Data', u3_theory, u3_mcqs)

print("Generated exactly 60 MCQs per unit (Total 180).")
