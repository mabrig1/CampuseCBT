import React, { useState, useEffect } from 'react';

// 🛑 IMPORTANT: UNCOMMENT THE NEXT 2 LINES IN VS CODE 🛑
 import { supabase } from './supabase';
 import { usePaystackPayment } from 'react-paystack';

// --- FALLBACK MOCKS FOR PREVIEW WINDOW ---
// (You can leave this here safely. It only runs if the imports above are commented out)
const mockSupabase = {
  auth: {
    getSession: async () => ({ data: { session: null } }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
    signInWithPassword: async () => ({ error: null }),
    signUp: async () => ({ error: null }),
    signOut: async () => {}
  },
  from: () => ({
    select: () => ({
      eq: () => ({ single: async () => ({ data: { has_paid: false, unlocked_courses: [] } }) }),
      then: (resolve) => resolve({ data: [
        { course_code: 'MTH111', topic: 'Set Theory', difficulty: 'Easy', question_text: 'Preview Question 1: What is a set?', options: ['A collection of items','A number','A function','None'], correct_index: 0, explanation: 'Basic math definition.' }
      ] })
    }),
    insert: async () => ({ error: null })
  })
};

const mockUsePaystack = (config) => {
  return (onSuccess) => {
    alert(`[PAYSTACK PAYMENT SUCCESS]\n\nCharging ₦${config.amount / 100} for ${config.email}\n\n(In your real app, the official Paystack Modal will appear here instead of this alert!)`);
    onSuccess({ reference: 'mock-123' });
  };
};

// Auto-detect if we are in VS Code (imports uncommented) or Preview Window
const activeSupabase = typeof supabase !== 'undefined' ? supabase : mockSupabase;
const activeUsePaystack = typeof usePaystackPayment !== 'undefined' ? usePaystackPayment : mockUsePaystack;


// ============================================================
// CBT PORTAL — MTH 111 · MTH 112 · PHY 101 · CHM 101 · GST 111 · ACC 101 · ECO 101
// ============================================================

// ─────────────────────────────────────────────
// TOPIC META
// ─────────────────────────────────────────────
const TOPIC_META = {
  // MTH 111
  "Set Theory":         { color:"#3B82F6", icon:"⊂",  course:"MTH111" },
  "Number Theorem":     { color:"#8B5CF6", icon:"ℕ",  course:"MTH111" },
  "Sequence & Series":  { color:"#10B981", icon:"∑",  course:"MTH111" },
  "Quadratic Equation": { color:"#F59E0B", icon:"x²", course:"MTH111" },
  "Factorials":         { color:"#EF4444", icon:"n!", course:"MTH111" },
  "Trigonometry":       { color:"#06B6D4", icon:"sin",course:"MTH111" },
  "Complex Number":     { color:"#EC4899", icon:"i",  course:"MTH111" },
  "Logarithms":         { color:"#14B8A6", icon:"log",course:"MTH111" },
  "Indices & Surds":    { color:"#F97316", icon:"√",  course:"MTH111" },
  // MTH 112
  "Differentiation":          { color:"#6366F1", icon:"d/dx",  course:"MTH112" },
  "Integration":               { color:"#0EA5E9", icon:"∫",     course:"MTH112" },
  "Partial Derivatives":       { color:"#D946EF", icon:"∂",     course:"MTH112" },
  "Differential Equations":    { color:"#F43F5E", icon:"ODE",   course:"MTH112" },
  "Vectors":                   { color:"#22C55E", icon:"v⃗",    course:"MTH112" },
  "Limits & Continuity":       { color:"#EAB308", icon:"lim",   course:"MTH112" },
  "Series & Convergence":      { color:"#A855F7", icon:"Σ",     course:"MTH112" },
  // PHY 101
  "Measurements & Units":          { color:"#6366F1", icon:"📏", course:"PHY101" },
  "Kinematics":                     { color:"#0EA5E9", icon:"🚀", course:"PHY101" },
  "Newton's Laws of Motion":       { color:"#10B981", icon:"⚡", course:"PHY101" },
  "Work, Energy & Power":          { color:"#F59E0B", icon:"⚙️", course:"PHY101" },
  "Momentum & Collisions":         { color:"#EF4444", icon:"💥", course:"PHY101" },
  "Circular Motion & Gravitation": { color:"#8B5CF6", icon:"🌍", course:"PHY101" },
  "Thermodynamics":                 { color:"#F97316", icon:"🔥", course:"PHY101" },
  "Waves & Oscillations":          { color:"#14B8A6", icon:"〰️", course:"PHY101" },
  "Fluid Mechanics":                { color:"#06B6D4", icon:"💧", course:"PHY101" },
  "Properties of Matter":          { color:"#A855F7", icon:"🔩", course:"PHY101" },
  // CHM 101
  "Atomic Structure":                    { color:"#6366F1", icon:"⚛️",  course:"CHM101" },
  "Periodic Table":                      { color:"#0EA5E9", icon:"📊",  course:"CHM101" },
  "Chemical Bonding":                    { color:"#10B981", icon:"🔗",  course:"CHM101" },
  "Stoichiometry":                       { color:"#F59E0B", icon:"⚖️",  course:"CHM101" },
  "States of Matter & Gases":           { color:"#06B6D4", icon:"💨",  course:"CHM101" },
  "Thermochemistry":                     { color:"#EF4444", icon:"🔥",  course:"CHM101" },
  "Chemical Equilibrium":               { color:"#8B5CF6", icon:"⇌",   course:"CHM101" },
  "Acids, Bases & Salts":              { color:"#EC4899", icon:"🧪",  course:"CHM101" },
  "Solutions & Colligative Properties": { color:"#14B8A6", icon:"💧",  course:"CHM101" },
  "Nuclear Chemistry":                   { color:"#F97316", icon:"☢️",  course:"CHM101" },
  // GST 111
  "Grammar & Parts of Speech":   { color:"#3B82F6", icon:"📝", course:"GST111" },
  "Comprehension & Reading":     { color:"#8B5CF6", icon:"📖", course:"GST111" },
  "Writing Skills":              { color:"#10B981", icon:"✍️", course:"GST111" },
  "Oral Communication":          { color:"#F59E0B", icon:"🎙️", course:"GST111" },
  "Punctuation & Spelling":      { color:"#EF4444", icon:"✏️", course:"GST111" },
  "Vocabulary & Word Study":     { color:"#06B6D4", icon:"📚", course:"GST111" },
  "Register & Style":            { color:"#EC4899", icon:"🖊️", course:"GST111" },
  "Library & Research Skills":   { color:"#A855F7", icon:"🔎", course:"GST111" },
  // ACC 101
  "Introduction to Accounting":           { color:"#0EA5E9", icon:"📒", course:"ACC101" },
  "Double-Entry Bookkeeping":             { color:"#10B981", icon:"⚖️", course:"ACC101" },
  "Source Documents & Books of Original Entry": { color:"#F59E0B", icon:"🗂️", course:"ACC101" },
  "Ledger Accounts & Trial Balance":      { color:"#8B5CF6", icon:"📋", course:"ACC101" },
  "Financial Statements":                 { color:"#EF4444", icon:"📊", course:"ACC101" },
  "Errors & Their Correction":            { color:"#EC4899", icon:"🔧", course:"ACC101" },
  "Bank Reconciliation":                  { color:"#14B8A6", icon:"🏦", course:"ACC101" },
  "Control Accounts":                     { color:"#F97316", icon:"🎛️", course:"ACC101" },
  "Depreciation":                         { color:"#6366F1", icon:"📉", course:"ACC101" },
  // ECO 101
  "Basic Economic Concepts":   { color:"#F59E0B", icon:"💡", course:"ECO101" },
  "Demand & Supply":           { color:"#10B981", icon:"📈", course:"ECO101" },
  "Market Structures":         { color:"#3B82F6", icon:"🏪", course:"ECO101" },
  "National Income Accounting":{ color:"#8B5CF6", icon:"🏦", course:"ECO101" },
  "Money, Banking & Monetary Policy":{ color:"#EF4444", icon:"💰", course:"ECO101" },
  "Inflation & Unemployment":  { color:"#EC4899", icon:"📉", course:"ECO101" },
  "Fiscal Policy & Government":{ color:"#06B6D4", icon:"🏛️", course:"ECO101" },
  "International Trade":       { color:"#F97316", icon:"🌍", course:"ECO101" },
};

// ─────────────────────────────────────────────
// COMPREHENSIVE LESSONS
// ─────────────────────────────────────────────
const LESSONS = {
  // ── MTH 111 ──
  "Set Theory": { course:"MTH111", color:"#3B82F6", icon:"⊂", overview:"Set Theory studies collections of objects. It forms the foundation of all modern mathematics.", sections:[
    { title:"What is a Set?", content:"A set is a well-defined collection of distinct objects (elements). Sets are denoted by capital letters.", examples:["A = {1,2,3}","B = {a,e,i,o,u}","3 ∈ A: 3 is an element of A","5 ∉ A: 5 is NOT in A"], notes:"The empty set ∅ has no elements and is a subset of every set." },
    { title:"Set Operations", content:"Four main operations:", examples:["Union (A∪B): ALL elements in A OR B","Intersection (A∩B): elements in BOTH A AND B","Difference (A-B): elements in A but NOT in B","Complement (A'): elements NOT in A"], notes:"A-B ≠ B-A. Order matters for set difference!" },
    { title:"Power Set", content:"P(A) = set of ALL subsets of A.", examples:["A={1,2} → P(A)={∅,{1},{2},{1,2}}","|P(A)| = 2ⁿ where n=|A|","n=5 → 32 subsets"], notes:"Always include ∅ and A itself. These count as subsets." },
    { title:"De Morgan's Laws", content:"Essential for exam — connect union, intersection, complement:", examples:["(A∪B)' = A'∩B'","(A∩B)' = A'∪B'"], notes:"When the complement is distributed, the operation FLIPS (∪ ↔ ∩)." },
    { title:"Inclusion-Exclusion", content:"Counting elements in unions:", examples:["n(A∪B) = n(A)+n(B)-n(A∩B)","n(A∪B∪C) = n(A)+n(B)+n(C)-n(A∩B)-n(B∩C)-n(A∩C)+n(A∩B∩C)"], notes:"Solves all '100 students were surveyed...' Venn diagram problems." },
  ]},
  "Number Theorem": { course:"MTH111", color:"#8B5CF6", icon:"ℕ", overview:"Classification and properties of number systems.", sections:[
    { title:"Number Hierarchy", content:"Numbers are nested — each set contains the previous:", examples:["N (Natural): {1,2,3,...}","Z (Integer): {...,-2,-1,0,1,2,...}","Q (Rational): fractions a/b, b≠0","Q' (Irrational): √2, π, e","R (Real): Q∪Q'","C (Complex): a+bi"], notes:"KEY: N⊂Z⊂Q⊂R⊂C" },
    { title:"Identifying Types", content:"How to classify any number:", examples:["7 → Natural, Integer, Rational, Real","−3 → Integer, Rational, Real (not Natural)","3/5 → Rational, Real","√4=2 → Natural (simplifies!)","√3 → Irrational","π → Irrational"], notes:"Always simplify first! √4=2 is rational; √3 is irrational." },
  ]},
  "Sequence & Series": { course:"MTH111", color:"#10B981", icon:"∑", overview:"Sequences follow patterns; series are their sums.", sections:[
    { title:"Arithmetic Progression (A.P)", content:"Constant difference d between terms:", examples:["Tₙ = a+(n-1)d","Sₙ = n/2·[2a+(n-1)d]","3,7,11,... → a=3, d=4, T₁₀=39"], notes:"d = T₂-T₁. Negative d means decreasing sequence." },
    { title:"Geometric Progression (G.P)", content:"Constant ratio r between terms:", examples:["Tₙ = arⁿ⁻¹","Sₙ = a(rⁿ-1)/(r-1)","S∞ = a/(1-r) when |r|<1","2,6,18,54,... → a=2, r=3"], notes:"S∞ only exists when |r|<1. Otherwise the series diverges." },
    { title:"Solving Exam Problems", content:"Step-by-step strategy:", examples:["Step 1: Identify A.P or G.P","Step 2: Write 2 equations from given info","Step 3: Solve simultaneously","Step 4: Apply required formula"], notes:"A.P: subtract equations to find d. G.P: divide equations to find r." },
  ]},
  "Quadratic Equation": { course:"MTH111", color:"#F59E0B", icon:"x²", overview:"Degree-2 polynomials. Master solving, forming, and analysing.", sections:[
    { title:"Methods of Solving", content:"Three approaches:", examples:["1. Factoring: x²-5x+6=0 → (x-2)(x-3)=0","2. Formula: x=[-b±√(b²-4ac)]/2a","3. Completing the square"], notes:"Use factoring for simple cases. Use the formula for exact values." },
    { title:"Sum & Product of Roots", content:"For ax²+bx+c=0 with roots α,β:", examples:["Sum: α+β = -b/a","Product: αβ = c/a","Form equation: x²-(sum)x+product=0"], notes:"You can form a quadratic from its roots WITHOUT solving." },
    { title:"Discriminant", content:"Δ = b²-4ac reveals nature of roots:", examples:["Δ>0: two distinct real roots","Δ=0: one repeated real root","Δ<0: no real roots (complex)"], notes:"'For equal roots' → set Δ=0 and solve for the unknown constant." },
    { title:"Exponential Quadratics", content:"Equations like 9ˣ-12(3ˣ)+27=0:", examples:["Recognize: 9ˣ=(3ˣ)²","Let k=3ˣ → k²-12k+27=0","Solve for k, then 3ˣ=k"], notes:"Key substitutions: 4ˣ=(2ˣ)², 25ˣ=(5ˣ)². Reduce to a base you know." },
  ]},
  "Factorials": { course:"MTH111", color:"#EF4444", icon:"n!", overview:"Factorials underpin combinatorics — counting arrangements.", sections:[
    { title:"Definition", content:"n! = n×(n-1)×...×1:", examples:["0!=1 (defined!)","5!=120","10!=3,628,800"], notes:"0!=1 is defined so combinatorics formulas work consistently." },
    { title:"Simplification", content:"KEY: expand the larger factorial to cancel the smaller:", examples:["8!/6! = 7×8=56 (cancel 6!)","n!/(n-2)! = n(n-1)","Factoring: n!+(n-1)! = (n-1)!(n+1)"], notes:"Always expand the LARGER factorial downward until you see the smaller one." },
    { title:"Permutations & Combinations", content:"Counting applications:", examples:["ⁿPᵣ = n!/(n-r)! (order matters)","ⁿCᵣ = n!/[r!(n-r)!] (order doesn't matter)","⁵P₂=20, ⁵C₂=10"], notes:"'Arrange in a row' → Permutation. 'Select a team' → Combination." },
  ]},
  "Trigonometry": { course:"MTH111", color:"#06B6D4", icon:"sin", overview:"Angles, triangles, and the unit circle.", sections:[
    { title:"Standard Values Table", content:"Must memorize:", examples:["θ:    0°   30°   45°   60°   90°","sin:  0   1/2  1/√2  √3/2   1","cos:  1  √3/2  1/√2  1/2    0","tan:  0  1/√3   1    √3    ∞"], notes:"sin trick: numerators are √0,√1,√2,√3,√4 all divided by 2." },
    { title:"CAST Rule (Quadrants)", content:"Signs in each quadrant:", examples:["Q1 (0-90°): ALL positive","Q2 (90-180°): SINE positive","Q3 (180-270°): TAN positive","Q4 (270-360°): COS positive","Mnemonic: All Students Take Calculus"], notes:"For angles >90°: find reference angle first, then apply sign from CAST." },
    { title:"Pythagorean Identities", content:"Three key identities:", examples:["sin²θ+cos²θ=1 ← MOST IMPORTANT","tan²θ+1=sec²θ","1+cot²θ=csc²θ"], notes:"Given tanθ, use tan²θ+1=sec²θ to find secθ without drawing." },
    { title:"Addition Formulas", content:"For exact values of unusual angles:", examples:["sin(A±B)=sinAcosB±cosAsinB","cos(A±B)=cosAcosB∓sinAsinB","sin(180°+θ)=-sinθ, cos(180°+θ)=-cosθ"], notes:"Angles like 75°,15°,105° → add/subtract 30°,45°,60°." },
  ]},
  "Complex Number": { course:"MTH111", color:"#EC4899", icon:"i", overview:"Extend real numbers with i=√(-1). Form: z=a+bi.", sections:[
    { title:"Basic Operations", content:"Treat i as a variable; replace i²=-1:", examples:["(3+2i)+(1-i) = 4+i","(2+3i)(1+2i) = 2+7i+6i² = -4+7i","Powers: i,−1,−i,1,i,... (cycle of 4)"], notes:"NEVER leave i² in your answer. Always replace with -1." },
    { title:"Conjugate & Division", content:"Rationalize complex fractions:", examples:["Conjugate of a+bi is a-bi","(2+i)/(3-2i) × (3+2i)/(3+2i) = (4+7i)/13","z·z̄ = a²+b² (always real)"], notes:"Multiply BOTH top and bottom by the conjugate of the denominator." },
    { title:"Modulus & Argument", content:"Distance and angle:", examples:["|z| = √(a²+b²)","arg(z) = tan⁻¹(b/a) — check quadrant!","Polar form: z=r(cosθ+isinθ)"], notes:"|z₁z₂|=|z₁||z₂| and |z₁/z₂|=|z₁|/|z₂|." },
  ]},
  "Logarithms": { course:"MTH111", color:"#14B8A6", icon:"log", overview:"Inverse of exponential: if aˣ=y then logₐy=x.", sections:[
    { title:"Definition & Key Values", content:"logₐx=y ↔ aʸ=x:", examples:["log₂8=3 since 2³=8","log_a 1=0 for any a","log_a a=1 for any a","ln x = logₑx (natural log)"], notes:"Unsubscripted 'log' means base 10. 'ln' always means base e." },
    { title:"Laws of Logarithms", content:"Four essential laws:", examples:["Product: log(AB)=logA+logB","Quotient: log(A/B)=logA-logB","Power: log(Aⁿ)=n·logA","Change of base: logₐx=logx/loga"], notes:"COMMON ERROR: log(A+B)≠logA+logB. Product law needs multiplication INSIDE." },
  ]},
  "Indices & Surds": { course:"MTH111", color:"#F97316", icon:"√", overview:"Exponents and roots. Foundation for all algebraic simplification.", sections:[
    { title:"Laws of Indices", content:"Six essential laws:", examples:["aᵐ·aⁿ=aᵐ⁺ⁿ","aᵐ÷aⁿ=aᵐ⁻ⁿ","(aᵐ)ⁿ=aᵐⁿ","a⁰=1","a⁻ⁿ=1/aⁿ","aˢ/ᵗ=(ᵗ√a)ˢ"], notes:"Laws only work when the BASE is the same. 2³×3²≠6⁵!" },
    { title:"Simplifying Surds", content:"An irrational root — can't simplify to a whole number:", examples:["√72=√(36×2)=6√2","2√3+5√3=7√3 (add like surds)","1/√3=√3/3 (rationalise)"], notes:"Find LARGEST perfect square factor: √48=√(16×3)=4√3." },
  ]},

  // ── MTH 112 ──
  "Differentiation": { course:"MTH112", color:"#6366F1", icon:"d/dx", overview:"Differentiation finds the rate of change (gradient) of a function. It is the foundation of calculus.", sections:[
    { title:"Basic Rules", content:"Power, constant, and sum rules:", examples:["Power rule: d/dx(xⁿ) = nxⁿ⁻¹","d/dx(c) = 0 for any constant c","d/dx(x⁴-3x²+5) = 4x³-6x","d/dx(eˣ) = eˣ","d/dx(ln x) = 1/x"], notes:"Always differentiate TERM BY TERM. Signs carry through." },
    { title:"Chain Rule", content:"For composite functions f(g(x)):", examples:["d/dx[f(g(x))] = f'(g(x))·g'(x)","d/dx[sin(3x)] = cos(3x)·3 = 3cos(3x)","d/dx[e^(x²)] = e^(x²)·2x","d/dx[(x²+1)⁵] = 5(x²+1)⁴·2x"], notes:"Chain rule: differentiate the OUTER function, then multiply by derivative of INNER function." },
    { title:"Product Rule", content:"For y=u·v:", examples:["d/dx(uv) = u'v + uv'","y = xeˣ → dy/dx = eˣ+xeˣ = eˣ(1+x)","y = x²sinx → dy/dx = 2xsinx+x²cosx"], notes:"'First times derivative of second, plus second times derivative of first.'" },
    { title:"Quotient Rule", content:"For y=u/v:", examples:["d/dx(u/v) = (u'v - uv')/v²","y=sinx/x → dy/dx=(xcosx-sinx)/x²"], notes:"NEVER forget the minus sign in the numerator, and ALWAYS square the denominator." },
    { title:"Implicit Differentiation", content:"When y can't be isolated:", examples:["x²+y²=25 → 2x+2y(dy/dx)=0 → dy/dx=-x/y","xy+y²=x → y+x(dy/dx)+2y(dy/dx)=1"], notes:"Differentiate both sides w.r.t x. Use chain rule: d/dx(yⁿ) = nyⁿ⁻¹(dy/dx)." },
    { title:"Applications — Stationary Points", content:"Finding maxima and minima:", examples:["Set dy/dx=0 to find stationary points","d²y/dx²>0 → local minimum","d²y/dx²<0 → local maximum","d²y/dx²=0 → inflection point (check further)"], notes:"Always verify using the second derivative test, or check sign changes of dy/dx." },
  ]},
  "Integration": { course:"MTH112", color:"#0EA5E9", icon:"∫", overview:"Integration is the reverse of differentiation. It computes areas under curves and accumulates quantities.", sections:[
    { title:"Basic Rules", content:"Reverse power rule and standard integrals:", examples:["∫xⁿdx = xⁿ⁺¹/(n+1)+C (n≠-1)","∫eˣdx = eˣ+C","∫1/x dx = ln|x|+C","∫sinx dx = -cosx+C","∫cosx dx = sinx+C","∫c dx = cx+C"], notes:"Always add +C (constant of integration) for indefinite integrals." },
    { title:"Definite Integrals", content:"Compute area between a and b:", examples:["∫ₐᵇ f(x)dx = [F(x)]ₐᵇ = F(b)-F(a)","∫₀² (2x+1)dx = [x²+x]₀² = 6-0 = 6","The result is a NUMBER, not a function+C"], notes:"Upper limit minus lower limit. Don't add +C to definite integrals." },
    { title:"Integration by Substitution", content:"For complex integrands — u-substitution:", examples:["∫2x(x²+1)⁵dx: let u=x²+1, du=2x dx","= ∫u⁵du = u⁶/6+C = (x²+1)⁶/6+C","∫cos(3x)dx: let u=3x, du=3dx","= (1/3)∫cos(u)du = (1/3)sin(3x)+C"], notes:"Choose u to be the 'inside' function. Make sure to substitute both the function AND dx." },
    { title:"Integration by Parts", content:"For products of functions — ∫u dv:", examples:["∫u dv = uv - ∫v du","∫xeˣdx: u=x, dv=eˣdx → du=dx, v=eˣ","= xeˣ - ∫eˣdx = xeˣ-eˣ+C = eˣ(x-1)+C","LIATE rule: Logarithm, Inverse trig, Algebraic, Trig, Exponential"], notes:"LIATE helps choose u: pick the function that appears EARLIEST in LIATE." },
    { title:"Trigonometric Integrals", content:"Key identities for ∫sinⁿx, ∫cosⁿx:", examples:["sin²x=(1-cos2x)/2 → ∫sin²xdx=x/2-sin2x/4+C","cos²x=(1+cos2x)/2 → ∫cos²xdx=x/2+sin2x/4+C","∫sinx·cosx dx = sin²x/2+C"], notes:"For even powers of sin/cos, always use half-angle identities to reduce." },
  ]},
  "Partial Derivatives": { course:"MTH112", color:"#D946EF", icon:"∂", overview:"Partial derivatives measure how a function of multiple variables changes w.r.t. ONE variable at a time.", sections:[
    { title:"Definition & Notation", content:"∂f/∂x: differentiate with respect to x, treating all other variables as constants:", examples:["f(x,y)=x²y+3xy²","∂f/∂x: treat y as constant → 2xy+3y²","∂f/∂y: treat x as constant → x²+6xy","Notation: fₓ=∂f/∂x, f_y=∂f/∂y"], notes:"The ∂ symbol (curly d) distinguishes partial from ordinary derivatives." },
    { title:"Higher-Order Partial Derivatives", content:"Differentiate twice:", examples:["f=x³y²: fₓ=3x²y², fₓₓ=6xy²","Mixed: fₓᵧ = ∂/∂y(∂f/∂x)","Clairaut's theorem: fₓᵧ=f_yₓ (if continuous)"], notes:"For most functions in this course, mixed partials are equal: fₓᵧ=f_yₓ." },
    { title:"Chain Rule for Partial Derivatives", content:"For z=f(x,y) where x,y are functions of t:", examples:["dz/dt = (∂z/∂x)(dx/dt) + (∂z/∂y)(dy/dt)","If z=x²+y², x=t, y=t²: dz/dt=2x·1+2y·2t"], notes:"Think of it as: total change = partial change from x + partial change from y." },
  ]},
  "Differential Equations": { course:"MTH112", color:"#F43F5E", icon:"ODE", overview:"Equations involving derivatives. Model real-world phenomena like population growth, heat transfer, and motion.", sections:[
    { title:"Terminology", content:"Classification of ODEs:", examples:["Order: highest derivative (dy/dx → 1st, d²y/dx² → 2nd)","Degree: power of highest derivative","Linear: y and derivatives appear to first power only","y'+3y=x² is 1st order, 1st degree, linear"], notes:"Most MTH112 problems are first-order ODEs." },
    { title:"Separable ODEs", content:"Variables can be separated to each side:", examples:["dy/dx = f(x)g(y) → dy/g(y) = f(x)dx","dy/dx=2x → ∫dy=∫2xdx → y=x²+C","dy/dx=y/x → dy/y=dx/x → ln|y|=ln|x|+C → y=Cx"], notes:"Separate all y terms to the left and all x terms to the right, then integrate both sides." },
    { title:"Linear First-Order ODEs", content:"Form: dy/dx + p(x)y = q(x):", examples:["Integrating factor: μ(x)=e^∫p(x)dx","Multiply both sides by μ: d/dx[μy]=μq(x)","Integrate: μy=∫μq(x)dx","For p(x)=2/x: μ=e^(2lnx)=x²"], notes:"The integrating factor μ 'makes' the left side a perfect derivative." },
    { title:"Initial Value Problems", content:"Find the particular solution using a given condition:", examples:["dy/dx=2x, y(0)=3: y=x²+C, 3=0+C → C=3","Particular solution: y=x²+3","Always solve for the general solution FIRST, then apply initial condition to find C"], notes:"The initial condition y(x₀)=y₀ determines the constant C uniquely." },
  ]},
  "Vectors": { course:"MTH112", color:"#22C55E", icon:"v⃗", overview:"Vectors have both magnitude and direction. Essential for physics and engineering applications.", sections:[
    { title:"Vector Operations", content:"Addition, subtraction, scalar multiplication:", examples:["a=(2,3), b=(1,-1): a+b=(3,2), a-b=(1,4)","2a=(4,6)","Magnitude |a|=√(2²+3²)=√13"], notes:"Vectors add component-by-component." },
    { title:"Dot Product (Scalar Product)", content:"a·b gives a SCALAR:", examples:["a·b = a₁b₁+a₂b₂+a₃b₃","(2,3)·(4,-1) = 8-3 = 5","a·b = |a||b|cosθ","Perpendicular → a·b=0"], notes:"The dot product is COMMUTATIVE: a·b=b·a." },
    { title:"Cross Product (Vector Product)", content:"a×b gives a VECTOR perpendicular to both:", examples:["a×b = determinant of 3×3 matrix","(1,0,0)×(0,1,0) = (0,0,1)","(0,1,0)×(1,0,0) = (0,0,-1)","|a×b| = |a||b|sinθ"], notes:"Cross product is ANTI-COMMUTATIVE: a×b = -(b×a). Only defined in 3D." },
    { title:"Unit Vectors", content:"A vector with magnitude 1:", examples:["Unit vector: û = v/|v|","v=(6,8): |v|=10, û=(0.6,0.8)","Standard basis: i=(1,0,0), j=(0,1,0), k=(0,0,1)"], notes:"Unit vectors indicate direction only. Always divide by magnitude." },
  ]},
  "Limits & Continuity": { course:"MTH112", color:"#EAB308", icon:"lim", overview:"Limits describe function behaviour near a point. Continuity means no breaks, jumps, or holes.", sections:[
    { title:"Computing Limits", content:"Direct substitution, factoring, L'Hôpital:", examples:["lim(x→2)(x+3) = 5 (direct substitution)","lim(x→2)(x²-4)/(x-2) = lim(x-2)(x+2)/(x-2) = 4 (factor)","lim(x→∞)(3x+1)/(x-2) = 3 (divide by highest power)"], notes:"If direct substitution gives 0/0 or ∞/∞, factor or use L'Hôpital's Rule." },
    { title:"L'Hôpital's Rule", content:"For 0/0 or ∞/∞ forms:", examples:["lim f(x)/g(x) = lim f'(x)/g'(x) (if indeterminate)","lim(x→0) sinx/x: 0/0 → cosx/1 = 1","lim(x→∞)(3x²+1)/(x²-2) = lim 6x/2x = 3"], notes:"L'Hôpital: differentiate TOP and BOTTOM separately (not quotient rule)." },
    { title:"Continuity", content:"Three conditions for f to be continuous at x=a:", examples:["1. f(a) is defined","2. lim(x→a) f(x) exists","3. lim(x→a) f(x) = f(a)","Polynomial functions are continuous everywhere"], notes:"'Continuous' means you can draw the graph without lifting your pencil." },
    { title:"Standard Limits", content:"Fundamental limits to memorize:", examples:["lim(x→0) sinx/x = 1","lim(x→0) (1-cosx)/x = 0","lim(x→0) (eˣ-1)/x = 1","lim(x→∞) (1+1/n)ⁿ = e"], notes:"These appear frequently. Memorize them — they save significant time." },
  ]},
  "Series & Convergence": { course:"MTH112", color:"#A855F7", icon:"Σ", overview:"Infinite series — when does adding infinitely many terms give a finite sum?", sections:[
    { title:"Convergence Tests", content:"Key tests:", examples:["p-series: Σ1/nᵖ converges iff p>1","Geometric: Σarⁿ converges iff |r|<1, sum=a/(1-r)","Ratio test: lim|aₙ₊₁/aₙ|<1 → converges"], notes:"When |r|≥1 for geometric series, the series DIVERGES (no finite sum)." },
    { title:"Maclaurin & Taylor Series", content:"Express functions as infinite polynomials:", examples:["eˣ = 1+x+x²/2!+x³/3!+...","sinx = x-x³/3!+x⁵/5!-...","cosx = 1-x²/2!+x⁴/4!-...","1/(1-x) = 1+x+x²+x³+... (|x|<1)"], notes:"Maclaurin series is a Taylor series centred at x=0. Memorize eˣ, sinx, cosx." },
  ]},

  // ── PHY 101 ──
  "Measurements & Units": { course:"PHY101", color:"#6366F1", icon:"📏", overview:"Measurement is the foundation of physics. Every physical quantity has a unit, and dimensional analysis is a powerful tool for checking equations.", sections:[
    { title:"SI Base Units", content:"The 7 SI base units (all others are derived):", examples:["Length: metre (m)","Mass: kilogram (kg)","Time: second (s)","Electric current: ampere (A)","Temperature: kelvin (K)","Amount of substance: mole (mol)","Luminous intensity: candela (cd)"], notes:"Newton, Joule, Pascal, Watt are all DERIVED — built from combinations of base units." },
    { title:"Dimensional Analysis", content:"Physical quantities expressed in terms of M, L, T:", examples:["Velocity: [LT⁻¹]","Acceleration: [LT⁻²]","Force: [MLT⁻²]","Energy/Work: [ML²T⁻²]","Pressure: [ML⁻¹T⁻²]","Power: [ML²T⁻³]"], notes:"To check an equation: dimensions on BOTH sides must match. If they don't — the equation is WRONG." },
    { title:"Significant Figures & Errors", content:"Rules for sig figs:", examples:["Non-zero digits: always significant","Zeros between non-zeros: significant (1003 → 4 sig figs)","Leading zeros: NOT significant (0.0034 → 2 sig figs)","Trailing zeros with decimal: significant (3.400 → 4 sig figs)","% error = (|measured - true| / true) × 100%"], notes:"When multiplying/dividing: round to the FEWEST sig figs of any input value." },
  ]},
  "Kinematics": { course:"PHY101", color:"#0EA5E9", icon:"🚀", overview:"Kinematics describes motion without considering the forces causing it. The SUVAT equations are the core tools.", sections:[
    { title:"SUVAT Equations", content:"Five equations for constant acceleration:", examples:["v = u + at","s = ut + ½at²","v² = u² + 2as","s = ½(u+v)t","s = vt - ½at²","s=disp, u=init vel, v=final vel, a=accel, t=time"], notes:"Choose the equation that has 3 known values and 1 unknown. Always check units." },
    { title:"Velocity-Time Graphs", content:"V-T graphs give velocity and displacement:", examples:["Slope (gradient) = acceleration","Area under graph = displacement","Horizontal line: constant velocity (a=0)","Positive slope: uniform acceleration"], notes:"Area can be negative — meaning displacement in the opposite direction." },
    { title:"Projectile Motion", content:"Two independent motions — treat horizontal and vertical separately:", examples:["Horizontal: constant velocity (no air resistance)","Vertical: free fall, g = 10 m/s² (exams)","Range: R = u²sin(2θ)/g","Max height: H = u²sin²θ/(2g)","Time of flight: T = 2u·sinθ/g","Max range at θ = 45°"], notes:"Always resolve initial velocity into horizontal (ucosθ) and vertical (usinθ) components first." },
  ]},
  "Newton's Laws of Motion": { course:"PHY101", color:"#10B981", icon:"⚡", overview:"Newton's three laws of motion explain how forces affect the state of motion of objects.", sections:[
    { title:"Newton's Three Laws", content:"The foundation of classical mechanics:", examples:["1st Law (Inertia): body maintains state unless net force acts","2nd Law: F = ma","3rd Law: equal and opposite reaction (on different bodies)","Weight W = mg","Normal force N = mg on flat surface"], notes:"Newton's 3rd law pairs NEVER cancel — they act on DIFFERENT bodies." },
    { title:"Friction", content:"Friction opposes relative motion:", examples:["Static friction: f_s ≤ μ_s × N (prevents motion)","Kinetic friction: f_k = μ_k × N (during motion)","μ_s > μ_k always","On incline: weight along slope = mg·sinθ","Normal on incline: N = mg·cosθ"], notes:"Friction depends ONLY on normal force and μ — NOT on contact area or speed." },
    { title:"Connected Bodies & Atwood's Machine", content:"Systems of connected objects:", examples:["Connected on surface: a = F_net/(m₁+m₂)","Atwood's machine: a = (m₂-m₁)g/(m₁+m₂)","Tension: T = 2m₁m₂g/(m₁+m₂)"], notes:"Draw a Free Body Diagram (FBD) for EACH object to find tension or internal forces." },
  ]},
  "Work, Energy & Power": { course:"PHY101", color:"#F59E0B", icon:"⚙️", overview:"Energy is the capacity to do work. Understanding its forms and transformations is central to all of physics.", sections:[
    { title:"Work Done by a Force", content:"Work is done when a force causes displacement:", examples:["W = Fs cosθ","θ=0°: W = Fs (max)","θ=90°: W = 0 (no work)","θ=180°: W = -Fs (negative work)","Unit: Joule (J) = N·m"], notes:"Gravity does negative work when you lift an object (force is down, displacement is up)." },
    { title:"Kinetic, Potential & Elastic Energy", content:"The main energy forms in mechanics:", examples:["KE = ½mv²","GPE = mgh","EPE = ½kx²","Work-Energy Theorem: W_net = ΔKE","Conservation: KE + PE = constant (no friction)"], notes:"Work-Energy Theorem links forces (Newton's laws) and energy — very powerful for exam problems." },
    { title:"Power & Efficiency", content:"Power is the rate of doing work:", examples:["P = W/t = Energy/time","P = Fv (constant force and velocity)","Unit: Watt (W) = J/s","Efficiency η = (useful output / total input) × 100%","1 horsepower = 746 W"], notes:"Efficiency is always ≤ 100%. Losses are usually as heat." },
  ]},
  "Momentum & Collisions": { course:"PHY101", color:"#EF4444", icon:"💥", overview:"Momentum and its conservation are among the most powerful tools in mechanics.", sections:[
    { title:"Linear Momentum & Impulse", content:"Momentum is the 'quantity of motion':", examples:["p = mv  (kg·m/s)","F = dp/dt (Newton's 2nd Law, general form)","Impulse J = FΔt = Δp","Impulse-momentum theorem: FΔt = m(v-u)"], notes:"Airbags increase Δt → reduce peak force on the passenger. Same impulse, less peak F." },
    { title:"Conservation of Momentum & Collisions", content:"In all collisions (no external forces):", examples:["m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂","Elastic: KE also conserved","Perfectly inelastic: objects stick, KE lost","Partially inelastic: some KE lost, objects separate"], notes:"Momentum is ALWAYS conserved. KE is conserved only in elastic collisions." },
  ]},
  "Circular Motion & Gravitation": { course:"PHY101", color:"#8B5CF6", icon:"🌍", overview:"Circular motion requires a centripetal force toward the centre. Gravity provides this for orbiting bodies.", sections:[
    { title:"Circular Motion", content:"Key quantities:", examples:["ω = v/r (angular velocity)","Centripetal acceleration: a = v²/r = ω²r (toward centre)","Centripetal force: F = mv²/r","Period: T = 2πr/v = 2π/ω"], notes:"Centripetal force is NOT a new force — it is the NET force toward the centre (tension, gravity, normal force etc.)." },
    { title:"Newton's Law of Gravitation & Orbits", content:"Every mass attracts every other mass:", examples:["F = Gm₁m₂/r²  (G = 6.674×10⁻¹¹)","g = GM/R²  (surface gravity)","Escape velocity: v = √(2gR) ≈ 11.2 km/s","Orbital velocity: v = √(GM/r)","Kepler's 3rd: T² ∝ r³"], notes:"Doubling orbital distance reduces gravity by factor of 4 (inverse-square law)." },
  ]},
  "Thermodynamics": { course:"PHY101", color:"#F97316", icon:"🔥", overview:"Thermodynamics studies energy transformations involving heat and the macroscopic properties of matter.", sections:[
    { title:"Temperature, Heat & Specific Heat", content:"Distinguishing key thermal concepts:", examples:["Q = mcΔT  (specific heat)","Q = mL_f  (latent heat of fusion)","Q = mL_v  (latent heat of vaporisation)","K = °C + 273  (convert to Kelvin)"], notes:"During phase change, temperature does NOT change — energy goes into breaking bonds." },
    { title:"Laws of Thermodynamics", content:"The four governing laws:", examples:["Zeroth: basis of thermometers (temperature equality)","First: ΔU = Q - W  (energy conservation)","Second: entropy never decreases (ΔS ≥ 0)","Third: entropy → 0 as T → 0 K"], notes:"First law: can't create energy. Second law: can't break even (waste is inevitable)." },
    { title:"Heat Engines & Efficiency", content:"Converting heat to work:", examples:["Carnot efficiency (max): η = 1 - T_C/T_H","Higher T_H or lower T_C → better efficiency","Real engines: always less than Carnot","Conduction: Q/t = kAΔT/L","Radiation: P = εσAT⁴"], notes:"Carnot efficiency is the MAXIMUM possible. All real engines are less efficient." },
  ]},
  "Waves & Oscillations": { course:"PHY101", color:"#14B8A6", icon:"〰️", overview:"Waves transfer energy without transferring matter. Oscillations are repetitive back-and-forth motions.", sections:[
    { title:"Simple Harmonic Motion (SHM)", content:"Oscillation where restoring force ∝ displacement:", examples:["F = -kx  (restoring force)","x = A cos(ωt + φ)","ω = √(k/m) for spring-mass","ω = √(g/L) for pendulum","T = 2π√(m/k) for spring","T = 2π√(L/g) for pendulum"], notes:"In SHM: max speed at equilibrium, max acceleration at extremes." },
    { title:"Wave Properties & Doppler Effect", content:"Describing and analyzing waves:", examples:["v = fλ  (wave equation)","Transverse: vibration ⊥ propagation (light)","Longitudinal: vibration ∥ propagation (sound)","Doppler: source approaching → freq increases","Resonance: max amplitude when f_drive = f_natural"], notes:"Speed of sound ≈ 340 m/s. Speed of light ≈ 3×10⁸ m/s. Both depend on medium." },
  ]},
  "Fluid Mechanics": { course:"PHY101", color:"#06B6D4", icon:"💧", overview:"Fluid mechanics describes how liquids and gases behave at rest (statics) and in motion (dynamics).", sections:[
    { title:"Fluid Statics", content:"Pressure in static fluids:", examples:["P = F/A  (pressure = force per unit area)","Hydrostatic: P = ρgh  (below surface)","Pascal's Principle: pressure transmitted equally","Hydraulic: F₁/A₁ = F₂/A₂"], notes:"Pressure depends on DEPTH only — not on the shape of the container." },
    { title:"Buoyancy & Fluid Dynamics", content:"Archimedes and flow equations:", examples:["Upthrust = ρ_fluid × V_displaced × g","Object floats if ρ_object < ρ_fluid","Continuity: A₁v₁ = A₂v₂","Bernoulli: P + ½ρv² + ρgh = constant","Faster flow → lower pressure (lift, Venturi)"], notes:"Bernoulli strictly applies to steady, incompressible, non-viscous flow." },
  ]},
  "Properties of Matter": { course:"PHY101", color:"#A855F7", icon:"🔩", overview:"Properties of matter describe how materials respond to forces — elasticity, viscosity, and surface phenomena.", sections:[
    { title:"Elasticity — Stress, Strain & Young's Modulus", content:"How materials deform under force:", examples:["Stress = F/A  (Pa)","Strain = ΔL/L₀  (dimensionless)","Young's Modulus E = Stress/Strain","Hooke's Law: F = kx  (within elastic limit)","Beyond elastic limit → permanent deformation"], notes:"Young's modulus of steel ≈ 200 GPa; rubber ≈ 0.01 GPa. Steel is ~20,000× stiffer." },
    { title:"Viscosity & Surface Tension", content:"Fluid resistance and surface effects:", examples:["Stokes' Law: F = 6πηrv  (drag on sphere)","Terminal velocity: mg = upthrust + 6πηrv","Surface tension γ: force per unit length (N/m)","Capillary rise: h = 2γcosθ/(ρgr)"], notes:"Surface tension explains water striders, soap bubbles, and capillary rise in plants." },
  ]},

  // ── CHM 101 ──
  "Atomic Structure": { course:"CHM101", color:"#6366F1", icon:"⚛️", overview:"Atomic structure describes how atoms are built from subatomic particles and how electrons are arranged in energy levels.", sections:[
    { title:"Subatomic Particles", content:"Every atom has three types of particles:", examples:["Proton: mass≈1u, charge=+1, in nucleus","Neutron: mass≈1u, charge=0, in nucleus","Electron: mass≈0, charge=-1, in orbitals","Atomic number Z = number of protons","Mass number A = protons + neutrons"], notes:"In a neutral atom: protons = electrons. Ions form when electrons are gained or lost." },
    { title:"Isotopes & Relative Atomic Mass", content:"Isotopes: same element, different neutron count:", examples:["¹H, ²H (deuterium), ³H (tritium) — all hydrogen","¹²C (98.9%), ¹³C (1.1%), ¹⁴C (trace)","RAM = Σ (isotope mass × relative abundance)","Cl RAM: 35×0.75 + 37×0.25 = 35.5"], notes:"Decimal atomic masses on the periodic table reflect isotopic abundances." },
    { title:"Electron Configuration & Aufbau", content:"Electrons fill orbitals in order of increasing energy:", examples:["Filling order: 1s 2s 2p 3s 3p 4s 3d 4p...","Na (Z=11): 1s² 2s² 2p⁶ 3s¹ = [Ne]3s¹","Fe (Z=26): [Ar]3d⁶4s²","Hund's Rule: fill each orbital singly before pairing","Pauli Exclusion: max 2 electrons per orbital, opposite spins"], notes:"s holds 2, p holds 6, d holds 10, f holds 14 electrons." },
    { title:"Quantum Numbers", content:"Four quantum numbers describe each electron:", examples:["n (principal): energy level 1,2,3...","l (azimuthal): shape — 0(s), 1(p), 2(d), 3(f)","mₗ (magnetic): orientation, -l to +l","mₛ (spin): +½ or -½"], notes:"No two electrons can have the same set of all four quantum numbers (Pauli Exclusion Principle)." },
  ]},
  "Periodic Table": { course:"CHM101", color:"#0EA5E9", icon:"📊", overview:"The periodic table organises elements by atomic number, revealing recurring trends in physical and chemical properties.", sections:[
    { title:"Structure of the Periodic Table", content:"Periods (rows) and Groups (columns):", examples:["Periods 1–7: each new period = new electron shell","Groups 1–18: same number of valence electrons","s-block: Groups 1–2","p-block: Groups 13–18","d-block: Groups 3–12 (transition metals)","f-block: lanthanides and actinides"], notes:"Group number = number of valence electrons for main-group elements." },
    { title:"Periodic Trends", content:"Properties vary predictably:", examples:["Atomic radius: increases down group, decreases across period","Ionization energy: decreases down group, increases across period","Electronegativity: decreases down group, increases across period","Metallic character: increases down group, decreases across period"], notes:"All trends explained by: nuclear charge, electron shielding, and number of shells." },
    { title:"IE Exceptions", content:"Two key exceptions to IE increase across Period 3:", examples:["Mg→Al: IE decreases (Al removes 3p shielded by 3s²)","P→S: IE decreases (S has paired 3p electron — repulsion makes removal easier)"], notes:"Exam tip: Always know these two exceptions — Mg/Al and P/S." },
  ]},
  "Chemical Bonding": { course:"CHM101", color:"#10B981", icon:"🔗", overview:"Chemical bonds hold atoms together. The type of bond determines the properties of the substance.", sections:[
    { title:"Ionic vs Covalent Bonds", content:"Two main bonding types:", examples:["Ionic: electron TRANSFER (metal → non-metal) → ions","Covalent: electron SHARING (non-metal + non-metal)","Polar covalent: unequal sharing (e.g. H-Cl)","Non-polar covalent: equal sharing (e.g. H-H, Cl-Cl)","Coordinate (dative): one atom provides both electrons"], notes:"Ionic compounds: high MP, conduct when molten/dissolved. Covalent: lower MP, often don't conduct." },
    { title:"VSEPR Theory & Shapes", content:"Electron pairs repel each other — determines shape:", examples:["2 bonding pairs: linear (180°) — BeCl₂","3 bonding pairs: trigonal planar (120°) — BF₃","4 bonding pairs: tetrahedral (109.5°) — CH₄","3 bp + 1 lone pair: trigonal pyramidal (107°) — NH₃","2 bp + 2 lone pairs: bent (104.5°) — H₂O"], notes:"Lone pairs repel MORE than bonding pairs, reducing bond angles by ~2-3° each." },
    { title:"Hybridisation", content:"Mixing atomic orbitals → new hybrid orbitals:", examples:["sp: linear (180°) — BeCl₂, C₂H₂","sp²: trigonal planar (120°) — BF₃, C₂H₄","sp³: tetrahedral (109.5°) — CH₄, NH₃, H₂O","Count sigma bonds + lone pairs on central atom"], notes:"Double bond = 1σ + 1π. Triple bond = 1σ + 2π. Only sigma bonds count for hybridisation." },
    { title:"Intermolecular Forces", content:"Forces between molecules (weaker than bonds):", examples:["London dispersion: all molecules, increases with molar mass","Dipole-dipole: between polar molecules","Hydrogen bonding: N-H, O-H, or F-H … lone pair on N/O/F","Strength: H-bond > dipole-dipole > London dispersion"], notes:"H-bonding explains why water's BP (100°C) is much higher than H₂S (-60°C)." },
  ]},
  "Stoichiometry": { course:"CHM101", color:"#F59E0B", icon:"⚖️", overview:"Stoichiometry is the quantitative study of chemical reactions — calculating amounts of reactants and products.", sections:[
    { title:"The Mole Concept", content:"The mole connects atomic scale to lab scale:", examples:["1 mole = 6.022×10²³ particles (Avogadro's number)","Molar mass (g/mol) = atomic/molecular mass in grams","n = mass / molar mass","n = N / Nₐ (N = number of particles)","Example: 36g H₂O = 36/18 = 2 moles"], notes:"'Mole' is a counting unit — like a dozen = 12, but a mole = 6.022×10²³." },
    { title:"Empirical & Molecular Formulas", content:"Composition formulas:", examples:["Empirical: simplest whole-number ratio of atoms","Molecular: actual number of atoms per molecule","C₆H₁₂O₆ (glucose) → empirical formula CH₂O","Steps: %→g→mol→simplest ratio→whole numbers","Molecular formula = empirical × n, where n = MM/EF mass"], notes:"Step-by-step: assume 100g, divide by atomic masses, divide by smallest, round to whole numbers." },
    { title:"Limiting Reagent & % Yield", content:"In real reactions reagents may not be in perfect ratio:", examples:["Limiting reagent: consumed first, determines max product","Excess reagent: some remains after reaction","% yield = (actual yield / theoretical yield) × 100%","To find limiting reagent: divide moles by stoichiometric coefficient — smaller = limiting"], notes:"Always: (1) balance equation, (2) convert to moles, (3) find limiting reagent, (4) calculate product moles." },
  ]},
  "States of Matter & Gases": { course:"CHM101", color:"#06B6D4", icon:"💨", overview:"Matter exists as solid, liquid, or gas. Gas laws describe quantitative behaviour of gases.", sections:[
    { title:"Gas Laws", content:"Quantitative relationships for ideal gases:", examples:["Boyle's Law: P₁V₁ = P₂V₂ (constant T)","Charles's Law: V₁/T₁ = V₂/T₂ (constant P)","Gay-Lussac's: P₁/T₁ = P₂/T₂ (constant V)","Combined gas law: P₁V₁/T₁ = P₂V₂/T₂","Temperature MUST be in Kelvin: K = °C + 273"], notes:"Memory: Boyle = Balloon (squeeze → pressure up). Charles = Cooking (heat → expand)." },
    { title:"Ideal Gas Law & Kinetic Theory", content:"PV = nRT and molecular behaviour:", examples:["PV = nRT (R = 8.314 J/mol·K or 0.0821 L·atm/mol·K)","At STP (0°C, 1 atm): 1 mol gas = 22.4 L","At RTP (25°C, 1 atm): 1 mol gas ≈ 24.5 L","Graham's Law: Rate ∝ 1/√M — lighter molecules effuse faster","Real gases deviate at HIGH P and LOW T"], notes:"'Ideal' gas has no intermolecular forces and negligible molecular volume." },
  ]},
  "Thermochemistry": { course:"CHM101", color:"#EF4444", icon:"🔥", overview:"Thermochemistry studies energy changes (especially heat/enthalpy) in chemical reactions.", sections:[
    { title:"Exothermic & Endothermic Reactions", content:"Classifying reactions by energy change:", examples:["Exothermic: ΔH < 0, heat released to surroundings","Endothermic: ΔH > 0, heat absorbed from surroundings","Examples exothermic: combustion, neutralisation, respiration","Examples endothermic: photosynthesis, dissolving ammonium nitrate"], notes:"Exo = 'exit' — heat exits the system. Endo = 'enter' — heat enters the system." },
    { title:"Enthalpy Calculations", content:"Using Hess's Law and formation enthalpies:", examples:["ΔH°rxn = ΣΔH°f(products) - ΣΔH°f(reactants)","ΔH°f = 0 for elements in standard state","Hess's Law: ΔH independent of route (same initial+final states)","Reversing equation: change sign of ΔH","Multiplying equation: multiply ΔH by same factor"], notes:"ΔH°f method gives exact values. Bond energy method gives approximate values." },
  ]},
  "Chemical Equilibrium": { course:"CHM101", color:"#8B5CF6", icon:"⇌", overview:"Many reactions are reversible. Equilibrium is the state where forward and reverse rates are equal.", sections:[
    { title:"Equilibrium Constant Kc", content:"Quantifies the position of equilibrium:", examples:["For aA+bB⇌cC+dD: Kc=[C]ᶜ[D]ᵈ/[A]ᵃ[B]ᵇ","Coefficients become exponents","Pure solids and liquids NOT included","Kc >> 1: products favoured","Kc << 1: reactants favoured"], notes:"Kc changes ONLY with temperature. Not with concentration or pressure changes." },
    { title:"Le Chatelier's Principle", content:"Predicting equilibrium shifts:", examples:["Add reactant → shift right (more product)","Remove product → shift right","Increase pressure → shift toward fewer gas moles","Increase T → shift toward endothermic direction","Catalyst: reaches equilibrium FASTER, does NOT shift it"], notes:"A catalyst lowers activation energy for both directions equally — Kc and equilibrium position unchanged." },
  ]},
  "Acids, Bases & Salts": { course:"CHM101", color:"#EC4899", icon:"🧪", overview:"Acids and bases are fundamental chemical classes with applications across industry and biology.", sections:[
    { title:"Acid-Base Theories", content:"Three major theories:", examples:["Arrhenius: acid→H⁺(aq), base→OH⁻(aq) (water only)","Brønsted-Lowry: acid=H⁺ donor, base=H⁺ acceptor (broader)","Lewis: acid=electron pair acceptor, base=electron pair donor (broadest)","Strong acids (6): HCl, HBr, HI, H₂SO₄, HNO₃, HClO₄"], notes:"Lewis definition is most general. Most exam questions use Brønsted-Lowry." },
    { title:"pH Scale & Calculations", content:"Quantifying acidity:", examples:["pH = -log[H⁺]","pOH = -log[OH⁻]","pH + pOH = 14 (at 25°C)","[H⁺] = 10⁻ᵖᴴ","Strong acid 0.01M HCl: [H⁺]=0.01 → pH=2","pH<7: acidic. pH=7: neutral. pH>7: basic"], notes:"Strong acids dissociate COMPLETELY — use concentration directly for pH calculation." },
    { title:"Neutralisation, Titration & Buffers", content:"Quantitative acid-base chemistry:", examples:["HCl + NaOH → NaCl + H₂O","Titration: C₁V₁/n₁ = C₂V₂/n₂","Buffer: weak acid + conjugate base (resists pH change)","Blood buffer: H₂CO₃/HCO₃⁻ maintains pH ≈ 7.4","Indicators: phenolphthalein (8.2-10), litmus (5-8)"], notes:"At the equivalence point: moles acid = moles base (for 1:1 reactions)." },
  ]},
  "Solutions & Colligative Properties": { course:"CHM101", color:"#14B8A6", icon:"💧", overview:"Solutions are homogeneous mixtures. Colligative properties depend on particle count, not particle identity.", sections:[
    { title:"Concentration Units", content:"Ways to express concentration:", examples:["Molarity (M) = mol solute / L solution","Molality (m) = mol solute / kg solvent","% by mass = (mass solute / mass solution) × 100","Mole fraction χ = mol component / total mol"], notes:"Use MOLARITY for lab calculations. Use MOLALITY for colligative property calculations." },
    { title:"Colligative Properties", content:"Depend only on NUMBER of solute particles:", examples:["1. Vapour pressure lowering: ΔP = χ_solute × P° (Raoult's Law)","2. Boiling point elevation: ΔTb = iKbm","3. Freezing point depression: ΔTf = iKfm","4. Osmotic pressure: π = iMRT","i = van't Hoff factor: NaCl→i=2, glucose→i=1"], notes:"Electrolytes (NaCl, MgCl₂) have i > 1 because they dissociate. Non-electrolytes have i = 1." },
  ]},
  "Nuclear Chemistry": { course:"CHM101", color:"#F97316", icon:"☢️", overview:"Nuclear chemistry studies reactions involving the nucleus — radioactive decay and nuclear reactions.", sections:[
    { title:"Types of Radioactive Decay", content:"Three main types:", examples:["Alpha (α): ⁴₂He nucleus, +2 charge, stopped by paper","Beta (β⁻): electron from nucleus (n→p+e⁻), stopped by thin metal","Gamma (γ): high-energy EM radiation, stopped by thick lead","α: A-4, Z-2. β⁻: A unchanged, Z+1. γ: no change in A or Z"], notes:"Penetration: γ > β > α. Ionising ability: α > β > γ." },
    { title:"Half-Life Calculations", content:"Half-life is constant for each isotope:", examples:["N = N₀ × (½)ⁿ  where n = t / t₁/₂","After 1 t₁/₂: 50% remains","After 2 t₁/₂: 25% remains","After 3 t₁/₂: 12.5% remains","Carbon-14 t₁/₂ = 5730 years (used in dating)"], notes:"To find amount remaining: (1) calculate n = t/t₁/₂, (2) apply N = N₀ × (½)ⁿ." },
  ]},

  // ── GST 111 ──
  "Grammar & Parts of Speech": { course:"GST111", color:"#3B82F6", icon:"📝", overview:"Grammar is the backbone of clear communication. Mastering parts of speech and sentence structure is essential for academic success.", sections:[
    { title:"Parts of Speech", content:"The eight parts of speech:", examples:["Noun: names a person, place, thing or idea (table, Lagos, happiness)","Verb: expresses action or state of being (run, is, seem)","Adjective: describes a noun (beautiful, tall, red)","Adverb: modifies a verb, adjective or adverb (quickly, very, well)","Pronoun: replaces a noun (he, she, it, they, who)","Preposition: shows relationship (in, on, at, between, through)","Conjunction: joins words or clauses (and, but, or, although, because)","Interjection: expresses emotion (Oh!, Wow!, Alas!)"], notes:"Tip: Ask 'what job does this word do in the sentence?' to identify its part of speech." },
    { title:"Subject-Verb Agreement", content:"The verb must agree in number with its subject:", examples:["Singular subject → singular verb: 'The student works hard.'","Plural subject → plural verb: 'The students work hard.'","Neither/nor, either/or → verb agrees with nearest subject","Collective nouns used as one unit → singular verb: 'The team has won.'","Collective nouns acting individually → plural verb: 'The team are arguing.'","Intervening phrases don't affect agreement: 'The box of books IS heavy.'"], notes:"Always identify the ACTUAL subject — ignore phrases between subject and verb." },
    { title:"Tenses", content:"Expressing time through verb forms:", examples:["Simple present: I write — habitual, general truth","Simple past: I wrote — completed action","Simple future: I will write — future action","Present continuous: I am writing — ongoing now","Present perfect: I have written — past action with present relevance","Past perfect: I had written — completed before another past action"], notes:"Perfect tenses: 'have/had/will have + past participle'. They show one event relative to another." },
    { title:"Common Grammar Errors", content:"Errors to avoid in academic writing:", examples:["Run-on sentence: two sentences joined without punctuation","Comma splice: joining independent clauses with only a comma","Sentence fragment: incomplete sentence missing subject or verb","Dangling modifier: modifier with no clear subject to modify","Misplaced modifier: modifier placed too far from what it modifies"], notes:"Read sentences aloud — run-ons often sound breathless; fragments sound incomplete." },
  ]},
  "Comprehension & Reading": { course:"GST111", color:"#8B5CF6", icon:"📖", overview:"Reading comprehension is the ability to understand, interpret, and evaluate written texts — a core academic skill.", sections:[
    { title:"Reading Strategies", content:"Different purposes require different strategies:", examples:["SKIMMING: rapid reading for general overview — read titles, headings, first sentences","SCANNING: searching for specific information — names, dates, numbers","INTENSIVE reading: careful, detailed reading for full understanding","EXTENSIVE reading: reading for pleasure or broad knowledge","SQ3R method: Survey, Question, Read, Recite, Review"], notes:"For comprehension exams: skim the passage first, read the questions, then scan for answers." },
    { title:"Making Inferences", content:"Reading between the lines:", examples:["An inference is a conclusion drawn from evidence in the text","It is NOT stated directly — you must reason from clues","Step 1: Identify what the text says (stated)","Step 2: Consider what it implies (implied)","Step 3: Use logic + background knowledge to draw conclusions","Distinguish: FACT (stated) vs OPINION (author's view) vs INFERENCE (logical deduction)"], notes:"Always support inferences with evidence from the text — do not guess." },
    { title:"Comprehension Question Types", content:"Types you will encounter:", examples:["Literal questions: answer is directly stated in the text","Inferential questions: answer requires reading between the lines","Evaluative questions: requires judgement about the text's ideas or quality","Vocabulary in context: meaning of a word as used in the passage","Summary/main idea: identify the central argument or point"], notes:"For vocabulary questions: use context clues — read the full sentence and surrounding sentences." },
  ]},
  "Writing Skills": { course:"GST111", color:"#10B981", icon:"✍️", overview:"Effective writing is a core academic skill. From paragraphs to full essays, clarity, coherence, and structure are essential.", sections:[
    { title:"The Essay Structure", content:"A standard academic essay has three parts:", examples:["INTRODUCTION: Hook → Background → Thesis statement","BODY: Each paragraph develops ONE idea (topic sentence + evidence + analysis)","CONCLUSION: Restate thesis → Summarise main points → Final thought/call to action","Ratio: Introduction (10%) + Body (80%) + Conclusion (10%)"], notes:"Never introduce new arguments in the conclusion — only synthesise what you've already said." },
    { title:"Paragraph Development (PEEL/TEEL)", content:"A well-structured paragraph:", examples:["Point/Topic sentence: state the paragraph's main idea","Evidence: provide facts, quotes, statistics, examples","Explanation/Evaluation: explain how evidence supports your point","Link: connect back to the thesis or forward to next paragraph","Every paragraph = one main idea. Multiple ideas = multiple paragraphs."], notes:"If your paragraph runs over half a page, consider splitting it — you may be covering too many ideas." },
    { title:"Types of Essays", content:"Four main essay types:", examples:["Narrative: tells a story with characters, setting, plot — uses past tense, vivid description","Descriptive: paints a detailed picture — uses sensory language, adjectives, imagery","Expository: explains, informs, or analyses — objective, uses facts and examples","Argumentative/Persuasive: takes a position and defends it — evidence, counterarguments, rebuttals"], notes:"In academic writing, argumentative and expository essays are most common." },
    { title:"Referencing & Citation", content:"Acknowledging sources properly:", examples:["In-text citation (APA): (Author, Year) e.g. (Achebe, 1958)","Direct quote: use quotation marks + page number: (Author, Year, p. X)","Paraphrase: restate in your own words, still cite: (Author, Year)","Reference list: full details at end — alphabetical by author surname","Plagiarism: using sources without citation = academic dishonesty"], notes:"When in doubt, cite. Over-citation is always preferable to under-citation." },
  ]},
  "Oral Communication": { course:"GST111", color:"#F59E0B", icon:"🎙️", overview:"Oral communication skills — speaking, listening, and presenting — are essential for academic and professional success.", sections:[
    { title:"Elements of Effective Speaking", content:"What makes a good speaker:", examples:["Clarity: speak clearly, enunciate, avoid mumbling","Pace: not too fast (anxiety) or too slow (boring) — vary for emphasis","Volume: loud enough for the audience; project your voice","Tone: match tone to context (formal presentation vs casual discussion)","Eye contact: builds connection and trust with the audience","Body language: posture, gestures, facial expressions reinforce your message"], notes:"Practice is the only cure for public speaking anxiety. Record yourself and review." },
    { title:"Types of Speeches", content:"Different speech purposes:", examples:["Informative: to educate the audience about a topic","Persuasive: to convince the audience to accept a view or take action","Ceremonial/Special occasion: weddings, funerals, award ceremonies","Impromptu: unplanned speech — structure: Point, Reason, Example, Point (PREP)","Debate: formal argument for or against a motion"], notes:"For any speech: know your audience, know your purpose, know your material." },
    { title:"Listening Skills", content:"Active listening is a skill that can be developed:", examples:["Pay full attention — remove distractions","Do not interrupt — let the speaker finish","Use verbal cues: 'I see', 'yes', 'go on'","Use non-verbal cues: nodding, eye contact","Paraphrase to confirm: 'So what you are saying is...'","Ask clarifying questions: 'Could you explain what you mean by...?'"], notes:"People speak at ~130 words/min but think at ~400 words/min — use the gap to process, not wander." },
  ]},
  "Punctuation & Spelling": { course:"GST111", color:"#EF4444", icon:"✏️", overview:"Correct punctuation and spelling are marks of a careful, credible writer. Errors undermine your argument's authority.", sections:[
    { title:"Key Punctuation Marks", content:"Uses and rules:", examples:["Full stop (.): ends a complete sentence","Comma (,): separates items in a list, joins clauses with conjunction, sets off introductory phrases","Semicolon (;): joins two independent clauses; separates complex list items","Colon (:): introduces a list, explanation, or quotation","Apostrophe ('): contraction (don't = do not) or possession (John's book)","Quotation marks (\"\"):  direct speech and titles of short works"], notes:"The most common errors: comma splices, missing apostrophes, confusion between its/it's." },
    { title:"Apostrophe Rules", content:"Apostrophes have exactly two uses:", examples:["1. Contractions: it's (it is), don't (do not), they're (they are)","2. Possession: John's book, the teacher's pen","Plural possession: students' books (apostrophe AFTER s for plural nouns ending in s)","Irregular plural possession: children's books (apostrophe before s)","'Its' (no apostrophe) = belonging to it","'It's' (with apostrophe) = it is"], notes:"Rule: apostrophes NEVER form plurals. 'The boy's' = the boy's something. 'The boys' = more than one boy." },
    { title:"Commonly Misspelled Words", content:"High-frequency errors in academic writing:", examples:["accommodate (2 c's, 2 m's)","necessary (1 c, 2 s's) — 'one collar, two socks'","separate (e-a-r-a-t-e) — 'there is a RAT in sepaRAte'","occurrence (2 c's, 2 r's)","definitely (not 'definately')","privilege (no 'd' — not 'priviledge')","argument (no 'e' after argu-)","receive (i before e except after c)"], notes:"When unsure of spelling, use a dictionary. Spell-checkers miss correctly-spelled wrong words (their/there/they're)." },
  ]},
  "Vocabulary & Word Study": { course:"GST111", color:"#06B6D4", icon:"📚", overview:"A strong vocabulary enhances comprehension, writing quality, and communication. Word analysis skills help decode unfamiliar terms.", sections:[
    { title:"Word Formation — Prefixes & Suffixes", content:"Understanding word parts unlocks thousands of words:", examples:["PREFIX (before root): un- (not), re- (again), pre- (before), inter- (between), mis- (wrongly)","SUFFIX (after root): -tion/-sion (noun), -ous/-ful/-less (adjective), -ly (adverb), -ise/-ize (verb)","ROOT: the core meaning — 'port' (carry): export, import, transport, portable","Example: 'misinterpretation' = mis + interpret + ation","Knowing roots reduces need to memorise every word individually"], notes:"Latin and Greek roots are common in academic English: bio (life), geo (earth), chrono (time), graph (write)." },
    { title:"Synonyms, Antonyms & Connotation", content:"Choosing the right word:", examples:["Synonym: a word with similar meaning (happy = glad = content = joyful)","Antonym: a word with opposite meaning (hot ↔ cold, benevolent ↔ malevolent)","Connotation: the emotional associations of a word","'Cheap' vs 'affordable': both mean low price but 'cheap' implies low quality","'Slim' vs 'skinny' vs 'scrawny': same denotation, different connotations","Choose words with appropriate connotations for your context"], notes:"In academic writing: prefer neutral or positive connotations unless making a deliberate critical point." },
    { title:"Context Clues", content:"Inferring meaning from surrounding text:", examples:["Definition clue: word defined in the sentence — 'Syntax, the arrangement of words in a sentence...'","Synonym clue: nearby synonym — 'She was reticent, quiet and reserved'","Antonym clue: opposite given — 'Unlike his verbose brother, he was concise'","Example clue: examples clarify meaning — 'fauna such as lions, zebras, and elephants'","General context: overall meaning of paragraph or passage"], notes:"For comprehension exams: always read AT LEAST the full sentence and the sentence before/after an unfamiliar word." },
  ]},
  "Register & Style": { course:"GST111", color:"#EC4899", icon:"🖊️", overview:"Register and style determine how language is used in different contexts. Academic writing demands formal, precise, objective expression.", sections:[
    { title:"Formal vs Informal Language", content:"Choosing the right register:", examples:["FORMAL: used in academic essays, official letters, reports — structured, precise, impersonal","INFORMAL: used with friends, casual emails — relaxed, contractions, colloquial","ACADEMIC register features: no contractions, no slang, no first person (often), passive voice","Avoid in academic writing: 'lots of' → 'many/numerous'; 'basically' → 'essentially'","Replace: 'kids' → 'children'; 'big' → 'significant'; 'show' → 'demonstrate'"], notes:"Read published academic papers in your field to absorb appropriate register naturally." },
    { title:"Figures of Speech", content:"Literary and rhetorical devices:", examples:["Simile: comparison using 'like' or 'as' — 'He is as brave as a lion'","Metaphor: direct comparison without like/as — 'Life is a journey'","Personification: giving human qualities to non-human things — 'The wind whispered'","Hyperbole: deliberate exaggeration — 'I've told you a million times'","Euphemism: mild expression for harsh reality — 'passed away' for 'died'","Irony: saying the opposite of what you mean — 'Oh great, another Monday'"], notes:"Figures of speech enrich creative writing but should be used sparingly in formal academic prose." },
    { title:"Sentence Variety & Style", content:"Avoiding monotonous writing:", examples:["Vary sentence length: mix short punchy sentences with longer complex ones","Vary sentence openings: don't always start with the subject","Use active voice mostly: 'The researcher found...' not 'It was found by the researcher...'","Use parallel structure: 'She likes reading, writing, and speaking' (not: 'and to speak')","Avoid nominalisation overload: 'analyse' not 'conduct an analysis of'","Avoid padding: every word must earn its place"], notes:"Read your work aloud — if you run out of breath before a period, the sentence is too long." },
  ]},
  "Library & Research Skills": { course:"GST111", color:"#A855F7", icon:"🔎", overview:"Research skills enable you to find, evaluate, and use information effectively. These skills are essential for academic success.", sections:[
    { title:"The Research Process", content:"Steps in conducting academic research:", examples:["1. Identify your topic and formulate a research question","2. Search for relevant sources (library, databases, journals)","3. Evaluate sources for credibility (CRAAP test: Currency, Relevance, Authority, Accuracy, Purpose)","4. Take notes and record bibliographic details","5. Organise and synthesise information","6. Write and cite properly","7. Review and revise"], notes:"The CRAAP test: Currency (when published?), Relevance (relevant to topic?), Authority (who wrote it?), Accuracy (evidence-based?), Purpose (why written?)." },
    { title:"Types of Sources", content:"Distinguishing source types:", examples:["Primary: original research/data — interviews, original experiments, historical documents","Secondary: analysis of primary sources — journal articles, books, reviews","Tertiary: summaries/indexes — encyclopaedias, databases, textbooks","Peer-reviewed journal articles: vetted by experts — highest credibility","Wikipedia: useful for orientation but NOT citeable as an academic source","Grey literature: government reports, theses, conference papers — use carefully"], notes:"In academic essays: prioritise peer-reviewed journal articles and academic books over websites." },
    { title:"Referencing Styles", content:"Two common referencing styles:", examples:["APA (American Psychological Association): Author (Year). Title. Publisher.","APA in-text: (Author, Year) or Author (Year) argued that...","MLA (Modern Language Association): Author. Title. Publisher, Year.","MLA in-text: (Author page number) — no comma","Harvard: similar to APA but with slight variations","Always check your lecturer's preferred style and use it CONSISTENTLY throughout"], notes:"Keep a running reference list as you research — do NOT leave it until the end. Missing source details are very hard to retrieve." },
  ]},

  // ── ACC 101 ──
  "Introduction to Accounting": { course:"ACC101", color:"#0EA5E9", icon:"📒", overview:"Accounting is the language of business — the systematic process of recording, classifying, and communicating financial information.", sections:[
    { title:"What is Accounting?", content:"Definition and scope:", examples:["Accounting: recording, classifying, summarising, and interpreting financial transactions","Financial accounting: for EXTERNAL users (investors, creditors, government)","Management accounting: for INTERNAL users (managers, directors)","'The language of business' — communicates financial health","Professional bodies: ICAN (Nigeria), ACCA, ICAEW, CPA"], notes:"The difference: Financial accounting looks BACKWARD (what happened); Management accounting looks FORWARD (planning)." },
    { title:"The Accounting Equation", content:"The fundamental equation that always balances:", examples:["Assets = Liabilities + Capital (Owner's Equity)","Assets: what the business OWNS (cash, stock, vehicles, buildings)","Liabilities: what the business OWES to outsiders (loans, creditors)","Capital: what the business owes to the OWNER (equity)","Any transaction affects at least two items but keeps equation balanced"], notes:"This equation is the foundation of double-entry bookkeeping and the balance sheet." },
    { title:"Accounting Concepts & Conventions", content:"Fundamental assumptions underpinning accounting:", examples:["Going concern: business will continue indefinitely (assets at cost, not liquidation)","Accruals/Matching: revenue and expenses recorded when earned/incurred, not when cash flows","Consistency: same methods used year to year (allows comparison)","Prudence: recognise losses immediately; only recognise profits when certain","Historical cost: assets recorded at original cost, not current market value","Materiality: only items significant enough to affect decisions need disclosure"], notes:"These concepts often appear in exam questions asking WHY a particular accounting treatment is used." },
  ]},
  "Double-Entry Bookkeeping": { course:"ACC101", color:"#10B981", icon:"⚖️", overview:"Double-entry is the foundation of modern accounting — every transaction affects at least two accounts equally.", sections:[
    { title:"The Dual Aspect & DEAD CLIC", content:"Every transaction has two equal effects:", examples:["DEBIT side (left) — DEAD: Drawings, Expenses, Assets, Dividends","CREDIT side (right) — CLIC: Capital, Liabilities, Income, Credit sales","Debit INCREASES: assets, expenses, drawings","Credit INCREASES: liabilities, capital, income/revenue","Total debits must always equal total credits"], notes:"Memory trick: DEAD CLIC. Assets increase on the DEBIT side — like putting money IN. Liabilities increase on the CREDIT side." },
    { title:"Common Journal Entries", content:"Key transactions and their double-entry:", examples:["Buy goods for cash: Dr Purchases / Cr Cash","Buy goods on credit: Dr Purchases / Cr Creditors","Sell goods for cash: Dr Cash / Cr Sales","Sell goods on credit: Dr Debtors / Cr Sales","Pay creditor: Dr Creditors / Cr Cash","Receive from debtor: Dr Cash / Cr Debtors","Pay wages: Dr Wages / Cr Cash","Owner introduces capital: Dr Cash / Cr Capital","Owner withdraws cash: Dr Drawings / Cr Cash"], notes:"Practice these until automatic. The pattern: asset in → debit that asset; liability/income up → credit." },
    { title:"T-Accounts (Ledger Accounts)", content:"How ledger accounts are structured:", examples:["Left side = DEBIT | Right side = CREDIT","Balancing: add up both sides; bigger side total minus smaller = balance","Debit balance → asset or expense account","Credit balance → liability, capital, or income account","Balancing off: carry balance to start next period"], notes:"Draw every T-account from scratch in exams — it helps organise your thinking and avoids errors." },
  ]},
  "Source Documents & Books of Original Entry": { course:"ACC101", color:"#F59E0B", icon:"🗂️", overview:"Before any entry is made in the ledger, transactions must be captured in source documents and recorded in books of original entry (journals).", sections:[
    { title:"Source Documents", content:"Evidence that a transaction occurred:", examples:["Invoice: sent to buyer for goods/services on credit","Receipt: evidence that cash was received","Credit note: sent to buyer acknowledging goods returned","Debit note: sent to supplier when we return goods","Cheque counterfoil: record of payment made by cheque","Bank statement: record of transactions from the bank's perspective"], notes:"Source documents are the audit trail. Without them, entries cannot be verified. NEVER record a transaction without a source document." },
    { title:"Books of Original Entry", content:"Where transactions are first recorded:", examples:["Sales day book: all credit SALES of goods","Purchases day book: all credit PURCHASES of goods","Returns inwards book: goods returned BY customers","Returns outwards book: goods returned TO suppliers","Cash book: all cash and bank receipts and payments","Petty cash book: small cash payments","General journal: all other entries (depreciation, bad debts, corrections)"], notes:"Cash transactions go into the Cash Book ONLY — not into the sales or purchases day books." },
  ]},
  "Ledger Accounts & Trial Balance": { course:"ACC101", color:"#8B5CF6", icon:"📋", overview:"The ledger contains all accounts. The trial balance checks arithmetic accuracy by confirming total debits equal total credits.", sections:[
    { title:"Types of Ledgers", content:"Organisation of accounts:", examples:["Sales ledger (Debtors ledger): individual accounts for each CUSTOMER","Purchases ledger (Creditors ledger): individual accounts for each SUPPLIER","General (nominal) ledger: all other accounts — expenses, income, assets, liabilities, capital","Private ledger: capital and drawings accounts (confidential)"], notes:"In small businesses, all accounts may be in one ledger. Larger businesses split them for control purposes." },
    { title:"The Trial Balance", content:"Arithmetic check — must balance:", examples:["Lists ALL ledger balances: debit column and credit column","Debit balances: assets, expenses, drawings, purchases","Credit balances: liabilities, capital, income, sales","If totals don't match → an error exists (but not necessarily ALL errors are revealed)","Errors NOT revealed: omission, commission, principle, original entry, compensating errors"], notes:"A balanced trial balance means debits = credits arithmetically. It does NOT guarantee no errors in the accounts." },
  ]},
  "Financial Statements": { course:"ACC101", color:"#EF4444", icon:"📊", overview:"Financial statements are the end product of the accounting process, communicating financial position and performance to users.", sections:[
    { title:"Income Statement (Trading & P&L Account)", content:"Shows profitability over a period:", examples:["Sales Revenue − Cost of Goods Sold = GROSS PROFIT","COGS = Opening Stock + Purchases − Closing Stock","Gross Profit − Operating Expenses = NET PROFIT","Expenses charged: wages, rent, depreciation, bad debts, insurance","Net profit is transferred to capital account"], notes:"Gross profit measures trading efficiency. Net profit measures overall profitability." },
    { title:"Balance Sheet (Statement of Financial Position)", content:"Shows financial position at a point in time:", examples:["Assets side: Non-current assets + Current assets","Liabilities + Capital side: Capital + Long-term liabilities + Current liabilities","Current assets: stock, debtors, cash, prepayments","Current liabilities: creditors, accruals, bank overdraft","Non-current assets: land, buildings, machinery (shown at NBV: Cost − Acc. Depreciation)","Working capital = Current Assets − Current Liabilities"], notes:"The balance sheet is a SNAPSHOT — it shows position on ONE day, not a period." },
    { title:"Adjustments to Final Accounts", content:"End-of-period adjustments that affect both statements:", examples:["Accrued expenses: expense incurred but not yet paid → add to expense + show as current liability","Prepaid expenses: expense paid in advance → deduct from expense + show as current asset","Accrued income: income earned but not yet received → add to income + current asset","Deferred income: income received but not yet earned → deduct from income + current liability","Closing stock: deducted from COGS in income statement; shown as current asset in balance sheet","Depreciation: charged to income statement; reduce NBV on balance sheet"], notes:"These adjustments implement the accruals concept — match revenues and expenses to the correct period." },
  ]},
  "Errors & Their Correction": { course:"ACC101", color:"#EC4899", icon:"🔧", overview:"Accounting errors must be identified and corrected systematically using journal entries. The type of error determines the correction method.", sections:[
    { title:"Types of Errors", content:"Six categories of accounting errors:", examples:["1. Error of omission: entire transaction not recorded","2. Error of commission: correct amount, but posted to WRONG account of the SAME type","3. Error of principle: posted to wrong TYPE of account (e.g., expense vs capital)","4. Error of original entry: wrong amount recorded on BOTH sides","5. Compensating errors: two+ errors that cancel each other out","6. Complete reversal of entry: debit and credit sides swapped"], notes:"Errors 1-5 are NOT revealed by the trial balance. Only errors that cause an imbalance (e.g., posting to one side only) are revealed." },
    { title:"Suspense Account", content:"Temporary account to hold trial balance difference:", examples:["If trial balance doesn't balance → open a suspense account for the difference","As each error is found and corrected → reduce suspense account","When all errors corrected → suspense account balance = ZERO","Journal entries correct each error; suspense account is the balancing figure during corrections","Example: ₦300 short on debit side → Debit Suspense ₦300 temporarily"], notes:"The suspense account is always a TEMPORARY measure — it should never remain in the final accounts." },
  ]},
  "Bank Reconciliation": { course:"ACC101", color:"#14B8A6", icon:"🏦", overview:"Bank reconciliation explains differences between the cash book balance and the bank statement balance — an essential internal control.", sections:[
    { title:"Why Balances Differ", content:"Reasons cash book ≠ bank statement:", examples:["Unpresented cheques: issued by us, NOT yet cleared by the bank","Outstanding lodgements: deposits made by us, NOT yet on bank statement","Bank charges/interest: on bank statement, NOT yet in cash book","Standing orders/direct debits: automatic payments shown on bank statement only","Errors: mistakes in either the cash book or bank statement"], notes:"Timing differences (unpresented cheques, outstanding lodgements) are NORMAL and expected." },
    { title:"Preparing the BRS", content:"Two approaches — both are acceptable:", examples:["Method 1: Start with cash book balance, adjust for bank-only items → bank statement balance","Method 2: Start with bank statement balance, adjust → cash book balance","Bank statement balance + outstanding lodgements − unpresented cheques = Adjusted cash book balance","Cash book errors → correct the cash book","Bank errors → note in BRS (contact bank to correct)"], notes:"In exams: first update the cash book (for bank charges, standing orders, direct credits). Then reconcile with unpresented cheques and lodgements." },
  ]},
  "Control Accounts": { course:"ACC101", color:"#F97316", icon:"🎛️", overview:"Control accounts provide a check on the accuracy of subsidiary ledgers and allow early detection of errors.", sections:[
    { title:"Sales Ledger Control Account", content:"Summary of all debtor accounts:", examples:["Opening balance (debtors): Dr","Credit sales: Dr","Cash received from debtors: Cr","Sales returns (inwards): Cr","Discounts allowed: Cr","Bad debts written off: Cr","Closing balance (debtors): Dr balance = total of all individual debtor accounts"], notes:"The closing balance of the control account must equal the total of all individual accounts in the sales ledger. If not → an error exists." },
    { title:"Purchases Ledger Control Account", content:"Summary of all creditor accounts:", examples:["Opening balance (creditors): Cr","Credit purchases: Cr","Cash paid to creditors: Dr","Purchases returns (outwards): Dr","Discounts received: Dr","Closing balance (creditors): Cr balance = total of all individual creditor accounts"], notes:"Control accounts deter fraud and allow quick identification of discrepancies without checking every individual account." },
  ]},
  "Depreciation": { course:"ACC101", color:"#6366F1", icon:"📉", overview:"Depreciation allocates the cost of a fixed asset over its useful life, applying the matching concept to spread the expense properly.", sections:[
    { title:"Causes & Methods", content:"Why assets depreciate and how to calculate it:", examples:["Causes: physical wear and tear, passage of time, obsolescence, depletion","Straight-line method: (Cost − Residual Value) / Useful Life = same amount each year","Reducing balance method: NBV × Rate% = higher depreciation in early years","Revaluation method: used for loose tools, small assets — difference between opening and closing value","Units of production: depreciation proportional to usage"], notes:"Straight-line is simpler and more common in exam questions. Reducing balance better reflects actual asset value loss for vehicles." },
    { title:"Accounting Entries for Depreciation", content:"How depreciation is recorded:", examples:["Annual entry: Debit Depreciation Expense / Credit Accumulated Depreciation","Accumulated Depreciation is a contra-asset account shown on balance sheet","Net Book Value (NBV) = Cost − Accumulated Depreciation","Disposal of asset: remove cost and accumulated depreciation, record proceeds, balance = profit/loss on disposal","Profit on disposal: Dr Asset / Cr Disposal account → if proceeds > NBV"], notes:"NEVER debit the Asset Account itself for depreciation. Always use the Accumulated Depreciation account — this preserves the original cost information." },
  ]},

  // ── ECO 101 ──
  "Basic Economic Concepts": { course:"ECO101", color:"#F59E0B", icon:"💡", overview:"Economics studies how societies allocate scarce resources to satisfy unlimited wants. Every economic system must answer: What, How, and For Whom to produce.", sections:[
    { title:"Scarcity, Choice & Opportunity Cost", content:"The fundamental economic problem:", examples:["Scarcity: resources are limited; wants are unlimited → must make choices","Opportunity cost: the value of the next best alternative forgone","Example: Government builds a hospital instead of a road — the road is the opportunity cost","Trade-off: gaining more of one thing means giving up something else","There is no such thing as a free lunch!"], notes:"Opportunity cost is not always monetary — it includes time, forgone experiences, and other non-financial values." },
    { title:"Production Possibility Curve (PPC)", content:"Visual representation of an economy's productive capacity:", examples:["Shows maximum combinations of two goods producible with given resources","Points ON the curve: efficient (no waste)","Points INSIDE the curve: inefficient (unused resources)","Points OUTSIDE the curve: currently unattainable","Outward shift: more resources OR better technology","Inward shift: war, disaster, resource depletion"], notes:"The slope of the PPC = opportunity cost. A bowed-out PPC shows increasing opportunity costs (law of increasing costs)." },
    { title:"Types of Economic Systems", content:"How different economies answer the fundamental questions:", examples:["Free market economy: prices allocate resources (Adam Smith's 'invisible hand')","Command/planned economy: government allocates resources (USSR model)","Mixed economy: combination — markets + government intervention (Nigeria, UK, USA)","Traditional economy: customs and traditions guide production","Nigeria is a MIXED economy — government plays a significant role"], notes:"No pure free-market or pure command economy exists today. All real economies are mixed to varying degrees." },
  ]},
  "Demand & Supply": { course:"ECO101", color:"#10B981", icon:"📈", overview:"Demand and supply analysis is the cornerstone of microeconomics — explaining how prices and quantities are determined in markets.", sections:[
    { title:"Demand", content:"The demand for a good at various prices:", examples:["Law of Demand: price ↑ → quantity demanded ↓ (inverse relationship)","Demand curve: downward-sloping","MOVEMENT along demand curve: caused by price change only","SHIFT of demand curve: caused by income, tastes, substitute/complement prices, expectations, number of buyers","Normal good: income ↑ → demand ↑","Inferior good: income ↑ → demand ↓ (e.g. second-hand goods)"], notes:"Distinguish carefully: a change in QUANTITY DEMANDED (movement along curve) vs a change in DEMAND (shift of curve)." },
    { title:"Supply", content:"How much producers will sell at various prices:", examples:["Law of Supply: price ↑ → quantity supplied ↑ (positive relationship)","Supply curve: upward-sloping","MOVEMENT along supply curve: price change","SHIFT of supply curve: input costs, technology, taxes/subsidies, number of firms, expectations","Subsidy → supply increases (curve shifts right)","Tax on production → supply decreases (curve shifts left)"], notes:"A fall in input costs (e.g. cheaper raw materials) shifts supply RIGHT — more supplied at every price." },
    { title:"Equilibrium & Elasticity", content:"Market clearing and price sensitivity:", examples:["Equilibrium: Qd = Qs → no surplus, no shortage","Above equilibrium price → surplus → price falls","Below equilibrium price → shortage → price rises","PED = %ΔQd / %ΔP — measures demand sensitivity to price","Elastic demand (PED>1): luxuries, goods with many substitutes","Inelastic demand (PED<1): necessities, addictive goods","PES = %ΔQs / %ΔP — supply's price sensitivity"], notes:"Exam tip: if PED > 1, a price rise REDUCES total revenue. If PED < 1, a price rise INCREASES total revenue." },
  ]},
  "Market Structures": { course:"ECO101", color:"#3B82F6", icon:"🏪", overview:"Market structure describes the competitive environment firms operate in — from perfect competition to monopoly.", sections:[
    { title:"Perfect Competition vs Monopoly", content:"Two extremes of market structure:", examples:["Perfect competition: many firms, identical products, free entry/exit, price takers","Monopoly: one firm, unique product, high barriers to entry, price maker","Perfect competition: P = MC (allocatively efficient) in long run","Monopoly: P > MC (allocatively inefficient) — deadweight loss","Monopoly earns supernormal profit in long run (protected by barriers)","Perfect competition: normal profit in long run (free entry eliminates supernormal profit)"], notes:"Barriers to entry protect monopoly power: patents, economies of scale, government licences, control of key resources." },
    { title:"Monopolistic Competition & Oligopoly", content:"Real-world market structures:", examples:["Monopolistic Competition: many firms, DIFFERENTIATED products, free entry (e.g. restaurants, hairdressers)","Short run: can earn supernormal profit; long run: normal profit only (free entry)","Oligopoly: few dominant firms, high barriers, interdependent pricing (e.g. mobile networks, oil companies)","Collusion: firms agree to fix prices — acts like a monopoly (illegal in most countries)","Game theory: firms make decisions based on expected reactions of rivals","Kinked demand curve: explains price rigidity in oligopoly"], notes:"Oligopoly is the most common real-world structure. Interdependence is its defining feature — every firm watches competitors before acting." },
    { title:"Market Failure & Government Intervention", content:"When markets fail to achieve efficient outcomes:", examples:["Externalities: costs or benefits to third parties (pollution = negative; education = positive)","Public goods: non-excludable and non-rival (e.g. national defence, street lighting)","Merit goods: under-consumed if left to market (e.g. healthcare, education)","Demerit goods: over-consumed if left to market (e.g. cigarettes, alcohol)","Government responses: taxes, subsidies, regulation, price controls, public provision"], notes:"Positive externalities → government subsidises. Negative externalities → government taxes or regulates." },
  ]},
  "National Income Accounting": { course:"ECO101", color:"#8B5CF6", icon:"🏦", overview:"National income accounting measures a country's economic output and income — essential for comparing economies and tracking growth.", sections:[
    { title:"GDP & Its Measurement", content:"Three equivalent approaches:", examples:["GDP: total market value of all final goods and services produced in a country in a year","Expenditure approach: GDP = C + I + G + (X-M)","Income approach: GDP = wages + rent + interest + profit","Output approach: sum of value added at each stage of production","GNP = GDP + net income from abroad","GNI (Gross National Income) ≈ GNP in modern usage"], notes:"C = Consumption, I = Investment, G = Government spending, X = Exports, M = Imports." },
    { title:"Real vs Nominal GDP & Economic Growth", content:"Adjusting for price changes:", examples:["Nominal GDP: measured at current prices (affected by inflation)","Real GDP: adjusted for inflation — measures actual output changes","GDP deflator = (Nominal GDP / Real GDP) × 100","Economic growth = % change in real GDP","HDI (Human Development Index): combines GDP per capita, education, and life expectancy"], notes:"Always use REAL GDP to compare economic performance across different years." },
  ]},
  "Money, Banking & Monetary Policy": { course:"ECO101", color:"#EF4444", icon:"💰", overview:"Money facilitates exchange. Banks create credit. Central banks use monetary policy to manage the economy.", sections:[
    { title:"Functions & Types of Money", content:"What money does and what counts as money:", examples:["Functions: medium of exchange, store of value, unit of account, standard of deferred payment","Commodity money: intrinsic value (gold, silver)","Fiat money: government-declared legal tender (naira, dollar)","M1: narrow money — cash + demand deposits","M2: broad money — M1 + savings deposits + near money","Qualities of good money: durable, portable, divisible, scarce, acceptable"], notes:"Modern money has value because government declares it legal tender AND people accept it." },
    { title:"Commercial Banks & Credit Creation", content:"How banks multiply money:", examples:["Commercial banks: accept deposits, make loans, create money","Credit multiplier = 1 / reserve ratio","If reserve ratio = 10%: multiplier = 10","₦1,000 deposit → ₦10,000 money supply (with 10% reserve ratio)","Central Bank of Nigeria (CBN): Nigeria's central bank — lender of last resort"], notes:"Banks create money through lending — each loan creates a new deposit somewhere in the system." },
    { title:"Monetary Policy Tools", content:"How the CBN manages the economy:", examples:["Cash Reserve Ratio (CRR): minimum % of deposits banks must hold","Monetary Policy Rate (MPR): benchmark interest rate — raising MPR contracts money supply","Open Market Operations: buying/selling government bonds","Expansionary policy: lower rates, buy bonds → more money, more growth","Contractionary policy: raise rates, sell bonds → less money, less inflation"], notes:"MPR is the most powerful and commonly used monetary policy tool in Nigeria." },
  ]},
  "Inflation & Unemployment": { course:"ECO101", color:"#EC4899", icon:"📉", overview:"Inflation and unemployment are the two key macroeconomic problems governments aim to control.", sections:[
    { title:"Inflation", content:"A sustained rise in the general price level:", examples:["Demand-pull: too much money chasing too few goods (AD shifts right)","Cost-push: rising production costs (AS shifts left) — e.g. oil price shock","Built-in/wage-price spiral: workers demand higher wages → costs rise → prices rise","CPI: measures inflation using a basket of goods","Nigeria: measured by the National Bureau of Statistics (NBS)","Hyperinflation: extremely rapid, out-of-control inflation (e.g. Zimbabwe 2008)"], notes:"Demand-pull: 'too much money chasing too few goods.' Cost-push: supply-side shock raises costs." },
    { title:"Unemployment & the Phillips Curve", content:"Types of unemployment and the inflation trade-off:", examples:["Frictional: between jobs — temporary, normal","Structural: skills mismatch — long-term, needs retraining","Cyclical (demand-deficient): caused by recession","Seasonal: predictable, industry-specific (tourism, agriculture)","Phillips Curve: short-run inverse relationship between inflation and unemployment","Natural Rate of Unemployment: frictional + structural — can't be eliminated by demand management"], notes:"The long-run Phillips Curve is vertical — there is no permanent inflation-unemployment trade-off in the long run." },
  ]},
  "Fiscal Policy & Government": { course:"ECO101", color:"#06B6D4", icon:"🏛️", overview:"Fiscal policy uses government spending and taxation to influence the economy. It is one of the two main macroeconomic policy tools.", sections:[
    { title:"Government Budget & Fiscal Stance", content:"Defining fiscal policy:", examples:["Budget surplus: revenue > spending — contractionary effect","Budget deficit: spending > revenue — expansionary effect","Balanced budget: revenue = spending","Expansionary fiscal policy: increase G or cut taxes → stimulate AD","Contractionary fiscal policy: cut G or raise taxes → reduce AD","Automatic stabilisers: progressive taxes + welfare benefits stabilise economy automatically"], notes:"Fiscal policy affects aggregate demand directly through the multiplier effect." },
    { title:"Taxation", content:"Types and principles of taxation:", examples:["Direct tax: paid directly to government (income tax, company tax)","Indirect tax: on goods/services — passed on to consumers (VAT, excise duty)","Progressive tax: higher income → higher rate (income tax in most countries)","Regressive tax: takes larger % from low incomes (VAT)","Proportional/flat tax: same % regardless of income","Canons of taxation (Adam Smith): certainty, convenience, economy, equity"], notes:"VAT is regressive because low-income households spend a higher proportion of income on consumption." },
  ]},
  "International Trade": { course:"ECO101", color:"#F97316", icon:"🌍", overview:"International trade allows countries to specialise and consume beyond their production possibilities. It is governed by comparative advantage.", sections:[
    { title:"Comparative Advantage & Trade", content:"The foundation of trade theory:", examples:["Absolute advantage: a country produces a good using fewer resources","Comparative advantage: a country produces a good at lower OPPORTUNITY COST","Even if one country has absolute advantage in ALL goods, BOTH countries gain from specialisation","Example: if Nigeria produces oil more cheaply and Germany produces cars more cheaply → both benefit from trade","Free trade: no barriers — maximises global output","Protectionism: tariffs, quotas, subsidies — restricts trade"], notes:"Comparative advantage, not absolute advantage, determines the basis of trade. Always compare opportunity costs." },
    { title:"Balance of Payments & Exchange Rates", content:"Measuring international transactions:", examples:["Current account: trade in goods, services, income, transfers","Capital & financial account: investment flows, loans","Balance of payments always balances (accounting identity)","Exchange rate: price of one currency in terms of another","Appreciation: currency value rises → exports more expensive, imports cheaper","Depreciation: currency value falls → exports cheaper, imports more expensive","Fixed exchange rate: government pegs currency; Floating: determined by market"], notes:"A current account deficit means a country imports more than it exports — not necessarily harmful if funded by investment inflows." },
  ]},
};

const FLASHCARD_DECKS = {
  // MTH 111
  "Set Theory":         [{ front:"(A∪B)' = ?", back:"A'∩B' (De Morgan's 1st Law)" },{ front:"Power set formula", back:"|P(A)| = 2ⁿ where n=|A|" },{ front:"n(A∪B) formula", back:"n(A)+n(B)-n(A∩B)" },{ front:"A-B means?", back:"Elements in A but NOT in B" }],
  "Sequence & Series":  [{ front:"A.P nth term", back:"Tₙ = a+(n-1)d" },{ front:"G.P sum to infinity", back:"S∞ = a/(1-r), only if |r|<1" },{ front:"A.P sum formula", back:"Sₙ = n/2·[2a+(n-1)d]" }],
  "Quadratic Equation": [{ front:"Quadratic formula", back:"x = [-b±√(b²-4ac)] / 2a" },{ front:"Sum of roots α+β", back:"-b/a for ax²+bx+c=0" },{ front:"Product of roots αβ", back:"c/a for ax²+bx+c=0" },{ front:"Δ<0 means?", back:"No real roots (complex/imaginary)" }],
  "Trigonometry":       [{ front:"sin30°", back:"1/2" },{ front:"cos60°", back:"1/2" },{ front:"tan45°", back:"1" },{ front:"sin²θ+cos²θ", back:"= 1 (Pythagorean Identity)" },{ front:"Q3 positive function?", back:"Only TAN (180°-270°)" }],
  "Complex Number":     [{ front:"i²=?", back:"-1 (by definition)" },{ front:"Modulus |z|=?", back:"√(a²+b²) for z=a+bi" },{ front:"Conjugate of a+bi?", back:"a-bi (flip imaginary sign)" }],
  // MTH 112
  "Differentiation":       [{ front:"d/dx(xⁿ)", back:"nxⁿ⁻¹ (Power Rule)" },{ front:"Product rule", back:"d/dx(uv) = u'v+uv'" },{ front:"Quotient rule", back:"d/dx(u/v) = (u'v-uv')/v²" },{ front:"d/dx(eˣ)", back:"eˣ" },{ front:"d/dx(ln x)", back:"1/x" },{ front:"Chain rule", back:"d/dx[f(g(x))] = f'(g(x))·g'(x)" }],
  "Integration":           [{ front:"∫xⁿdx", back:"xⁿ⁺¹/(n+1)+C" },{ front:"∫eˣdx", back:"eˣ+C" },{ front:"∫1/x dx", back:"ln|x|+C" },{ front:"∫cosx dx", back:"sinx+C" },{ front:"Integration by parts", back:"∫u dv = uv - ∫v du" }],
  "Partial Derivatives":   [{ front:"∂f/∂x means?", back:"Differentiate w.r.t x, treating y as constant" },{ front:"Clairaut's Theorem", back:"fₓᵧ = f_yₓ (mixed partials are equal)" }],
  "Differential Equations":[{ front:"Separable ODE method", back:"Separate variables, integrate both sides" },{ front:"Integrating factor", back:"μ(x) = e^∫p(x)dx for y'+py=q" },{ front:"Order of an ODE", back:"Order of the highest derivative present" }],
  "Vectors":               [{ front:"Dot product a·b", back:"a₁b₁+a₂b₂+a₃b₃" },{ front:"Perpendicular condition", back:"a·b = 0" },{ front:"Unit vector formula", back:"û = v/|v|" },{ front:"|a×b| =?", back:"|a||b|sinθ" }],
  "Limits & Continuity":   [{ front:"lim(x→0) sinx/x", back:"= 1 (fundamental limit)" },{ front:"L'Hôpital's Rule", back:"lim f/g = lim f'/g' when 0/0 or ∞/∞" },{ front:"3 conditions for continuity at a", back:"f(a) defined, lim exists, lim=f(a)" }],
  // PHY 101 flashcards
  "Measurements & Units":   [{ front:"7 SI base units?", back:"m, kg, s, A, K, mol, cd" },{ front:"Dimension of force?", back:"[MLT⁻²]" },{ front:"Dimension of energy?", back:"[ML²T⁻²]" }],
  "Kinematics":              [{ front:"5 SUVAT equations", back:"v=u+at\ns=ut+½at²\nv²=u²+2as\ns=½(u+v)t\ns=vt-½at²" },{ front:"Slope of v-t graph", back:"Acceleration" },{ front:"Area under v-t graph", back:"Displacement" }],
  "Newton's Laws of Motion": [{ front:"Newton's 1st Law", back:"Body maintains state unless net force acts (Law of Inertia)" },{ front:"Newton's 2nd Law", back:"F = ma" },{ front:"Friction force", back:"f = μN" },{ front:"Atwood's acceleration", back:"a = (m₂-m₁)g/(m₁+m₂)" }],
  "Work, Energy & Power":    [{ front:"Work done by force F", back:"W = Fs cosθ" },{ front:"Kinetic energy", back:"KE = ½mv²" },{ front:"Gravitational PE", back:"GPE = mgh" },{ front:"Power", back:"P = W/t = Fv" }],
  "Momentum & Collisions":   [{ front:"Momentum", back:"p = mv (kg·m/s)" },{ front:"Impulse", back:"FΔt = Δp" },{ front:"Perfectly inelastic collision", back:"Objects stick — only momentum conserved" }],
  "Circular Motion & Gravitation":[{ front:"Centripetal force", back:"F = mv²/r" },{ front:"Newton's Law of Gravitation", back:"F = Gm₁m₂/r²" },{ front:"Escape velocity", back:"v = √(2gR) ≈ 11.2 km/s" }],
  "Thermodynamics":          [{ front:"1st Law of Thermodynamics", back:"ΔU = Q - W" },{ front:"Carnot efficiency", back:"η = 1 - T_C/T_H" },{ front:"Specific heat formula", back:"Q = mcΔT" }],
  "Waves & Oscillations":    [{ front:"Wave equation", back:"v = fλ" },{ front:"Period of simple pendulum", back:"T = 2π√(L/g)" },{ front:"Angular freq of spring-mass", back:"ω = √(k/m)" }],
  // CHM 101 flashcards
  "Atomic Structure":   [{ front:"Atomic number Z = ?", back:"Number of protons in the nucleus" },{ front:"Mass number A = ?", back:"Protons + Neutrons (nucleons)" },{ front:"Max electrons in shell n?", back:"2n²" },{ front:"l=0,1,2,3 → orbital shapes?", back:"s, p, d, f" }],
  "Periodic Table":     [{ front:"Atomic radius across a period?", back:"Decreases (more protons pull electrons in)" },{ front:"Most electronegative element?", back:"Fluorine (F) — 4.0 on Pauling scale" },{ front:"Why are noble gases unreactive?", back:"Full valence shells (stable octet)" },{ front:"IE exception: Mg→Al?", back:"Decreases — Al removes a 3p electron (shielded by 3s²)" }],
  "Chemical Bonding":   [{ front:"Ionic bond forms by...", back:"Transfer of electrons (metal → non-metal)" },{ front:"Shape of H₂O?", back:"Bent/V-shape (104.5°) — 2 bp + 2 lone pairs" },{ front:"sp² hybridisation → shape?", back:"Trigonal planar, 120°" },{ front:"Hydrogen bonding requires?", back:"N-H, O-H, or F-H with lone pair on N, O, or F" }],
  "Stoichiometry":      [{ front:"Avogadro's number", back:"6.022 × 10²³ mol⁻¹" },{ front:"Molar mass of CO₂?", back:"44 g/mol (12 + 2×16)" },{ front:"Empirical formula?", back:"Simplest whole-number ratio of atoms" },{ front:"Limiting reagent?", back:"Reactant consumed first — limits product amount" }],
  "States of Matter & Gases":[{ front:"Boyle's Law", back:"P₁V₁ = P₂V₂ (constant T)" },{ front:"Ideal gas equation", back:"PV = nRT" },{ front:"Molar volume at STP", back:"22.4 L/mol at 0°C, 1 atm" },{ front:"Graham's Law", back:"Rate ∝ 1/√M" }],
  "Thermochemistry":    [{ front:"Exothermic reaction?", back:"ΔH < 0 — heat released to surroundings" },{ front:"ΔH°f of elements in standard state?", back:"Zero (by definition)" },{ front:"Hess's Law", back:"ΔH independent of pathway" },{ front:"ΔH°rxn formula?", back:"ΣΔH°f(products) − ΣΔH°f(reactants)" }],
  "Chemical Equilibrium":[{ front:"At equilibrium, rates are...", back:"Rate forward = rate reverse" },{ front:"Kc >> 1 means?", back:"Products favoured" },{ front:"Catalyst effect on equilibrium?", back:"Reaches equilibrium faster — does NOT shift position or change Kc" },{ front:"Le Chatelier: increase pressure?", back:"Shifts toward fewer moles of gas" }],
  "Acids, Bases & Salts":[{ front:"Brønsted-Lowry acid?", back:"Proton (H⁺) donor" },{ front:"pH = ?", back:"-log[H⁺]" },{ front:"6 strong acids?", back:"HCl, HBr, HI, H₂SO₄, HNO₃, HClO₄" },{ front:"Buffer?", back:"Weak acid + conjugate base — resists pH change" }],
  // GST 111 flashcards
  "Grammar & Parts of Speech":  [{ front:"Adverb modifies?", back:"Verbs, adjectives, or other adverbs" },{ front:"Collective noun (single unit) takes?", back:"Singular verb — 'The team HAS won'" },{ front:"Neither/nor verb agreement?", back:"Agrees with the NEAREST subject" },{ front:"Dangling modifier?", back:"A modifier with no clear subject to modify in the sentence" }],
  "Comprehension & Reading":    [{ front:"Skimming vs Scanning?", back:"Skim = general overview quickly\nScan = find specific information" },{ front:"Tone in a passage?", back:"Author's attitude toward the subject" },{ front:"Purpose of a summary?", back:"Restate key points concisely in your OWN words" },{ front:"Inference = ?", back:"Conclusion drawn from evidence NOT directly stated in text" }],
  "Writing Skills":              [{ front:"What is a thesis statement?", back:"A sentence stating the central argument of an essay" },{ front:"Coherence in writing?", back:"Ideas flow logically and are clearly connected" },{ front:"PEEL paragraph?", back:"Point → Evidence → Explanation → Link" },{ front:"Plagiarism = ?", back:"Using someone else's words/ideas without proper acknowledgement" }],
  "Punctuation & Spelling":     [{ front:"Semicolon (;) joins?", back:"Two independent clauses that are closely related" },{ front:"It's vs Its?", back:"It's = it IS (contraction)\nIts = belonging to it (possessive)" },{ front:"Plural possessive apostrophe?", back:"After the s: students' books" },{ front:"'Accommodate' spelling?", back:"Two c's AND two m's: acCOMModate" }],
  "Vocabulary & Word Study":    [{ front:"Verbose means?", back:"Using more words than necessary; wordy" },{ front:"Prefix 'inter-' means?", back:"Between or among (international, interact)" },{ front:"Antonym of benevolent?", back:"Malevolent (wishing harm; evil-intentioned)" },{ front:"Elucidate means?", back:"To make clear; to explain" }],
  "Register & Style":           [{ front:"Register in language?", back:"Variety of language appropriate to a specific situation/context" },{ front:"Euphemism example?", back:"'Passed away' instead of 'died'" },{ front:"What is a cliché?", back:"An overused expression that has lost its original impact" },{ front:"Simile vs Metaphor?", back:"Simile: 'like/as' comparison\nMetaphor: direct comparison without like/as" }],
  "Library & Research Skills":  [{ front:"Peer-reviewed article?", back:"Evaluated by field experts BEFORE publication — highest credibility" },{ front:"APA in-text citation format?", back:"(Author, Year) e.g. (Achebe, 1958)" },{ front:"Paraphrasing means?", back:"Restating ideas in YOUR OWN words while still citing the source" },{ front:"CRAAP test?", back:"Currency, Relevance, Authority, Accuracy, Purpose" }],
  // ACC 101 flashcards
  "Introduction to Accounting": [{ front:"Accounting equation", back:"Assets = Liabilities + Capital" },{ front:"Going concern concept", back:"Business assumed to continue operating indefinitely" },{ front:"Accruals concept", back:"Revenue & expenses recorded when earned/incurred, not when cash flows" },{ front:"Financial vs Management accounting?", back:"Financial: external users\nManagement: internal users (managers)" }],
  "Double-Entry Bookkeeping":   [{ front:"DEAD (debit increases)?", back:"Drawings, Expenses, Assets, Dividends" },{ front:"CLIC (credit increases)?", back:"Capital, Liabilities, Income, Credit sales" },{ front:"Buy goods on credit entry?", back:"Dr Purchases / Cr Trade Creditors" },{ front:"Receive cash from debtor?", back:"Dr Cash / Cr Debtors" }],
  "Source Documents & Books of Original Entry":[{ front:"Sales day book records?", back:"Credit SALES only (not cash sales)" },{ front:"Returns inwards book?", back:"Goods returned BY customers to us" },{ front:"Cash book is unique because?", back:"It's BOTH a book of original entry AND a ledger account" },{ front:"Credit note issued when?", back:"Goods returned by a customer — we credit the customer's account" }],
  "Ledger Accounts & Trial Balance":[{ front:"Debit balance indicates?", back:"Asset or expense account" },{ front:"Credit balance indicates?", back:"Liability, capital, or income account" },{ front:"What does trial balance prove?", back:"Total debits = total credits (arithmetic check only)" },{ front:"Error NOT revealed by TB?", back:"Error of omission, commission, principle, original entry, compensating" }],
  "Financial Statements":        [{ front:"Gross profit formula?", back:"Sales − Cost of Goods Sold" },{ front:"COGS formula?", back:"Opening stock + Purchases − Closing stock" },{ front:"Current assets examples?", back:"Cash, debtors, stock, prepayments" },{ front:"Accrued expense on balance sheet?", back:"Current liability" }],
  "Errors & Their Correction":   [{ front:"Error of principle?", back:"Posted to wrong TYPE of account (e.g., capital expense as revenue)" },{ front:"Suspense account purpose?", back:"Temporary account to hold TB difference while errors are being traced" },{ front:"Compensating errors?", back:"Two+ errors that cancel each other — NOT revealed by TB" }],
  "Bank Reconciliation":         [{ front:"Unpresented cheques?", back:"Cheques issued by us, NOT yet cleared by bank" },{ front:"Outstanding lodgement?", back:"Deposits recorded by us, NOT yet on bank statement" },{ front:"Dishonoured cheque?", back:"Bank refused to pay — reverse original entry: Dr Debtor / Cr Bank" }],
  "Depreciation":                [{ front:"Straight-line formula?", back:"(Cost − Residual Value) / Useful Life" },{ front:"Reducing balance method?", back:"Net Book Value × Rate% — higher early years, lower later" },{ front:"NBV = ?", back:"Cost − Accumulated Depreciation" },{ front:"Land is depreciated?", back:"NO — land does not wear out" }],
  // ECO 101 flashcards
  "Basic Economic Concepts":    [{ front:"Opportunity cost = ?", back:"Value of the NEXT BEST alternative forgone" },{ front:"PPC outward shift caused by?", back:"Improved technology OR increase in factor inputs" },{ front:"Three fundamental economic questions?", back:"WHAT to produce? HOW? FOR WHOM?" },{ front:"Scarcity means?", back:"Limited resources vs unlimited wants — must make choices" }],
  "Demand & Supply":            [{ front:"Law of Demand?", back:"Price ↑ → Quantity demanded ↓ (inverse relationship)" },{ front:"Shift of demand curve caused by?", back:"Income, tastes, prices of related goods, expectations (NOT price of the good)" },{ front:"Market equilibrium?", back:"Quantity Demanded = Quantity Supplied — no surplus, no shortage" },{ front:"PED formula?", back:"% change in Qd / % change in Price" }],
  "Market Structures":          [{ front:"Perfect competition firm is a?", back:"Price TAKER — accepts market price" },{ front:"Monopoly long-run profit?", back:"Supernormal profit (protected by barriers to entry)" },{ front:"Perfect competition long-run profit?", back:"Normal profit (free entry eliminates supernormal profit)" },{ front:"Oligopoly key feature?", back:"Interdependence — each firm considers rivals' reactions" }],
  "National Income Accounting": [{ front:"GDP formula (expenditure)?", back:"GDP = C + I + G + (X − M)" },{ front:"GNP vs GDP?", back:"GNP = GDP + net factor income from abroad" },{ front:"Real GDP vs Nominal GDP?", back:"Real GDP adjusts for inflation (uses base year prices)" },{ front:"GDP deflator formula?", back:"(Nominal GDP / Real GDP) × 100" }],
  "Money, Banking & Monetary Policy":[{ front:"Three functions of money?", back:"Medium of exchange, unit of account, store of value" },{ front:"Money multiplier formula?", back:"1 / Reserve Requirement" },{ front:"CBN uses to control money supply?", back:"MPR, CRR, Open Market Operations, Liquidity Ratio" },{ front:"Contractionary monetary policy?", back:"Raise interest rates / increase CRR → reduce money supply" }],
  "Inflation & Unemployment":   [{ front:"Demand-pull inflation?", back:"'Too much money chasing too few goods' — AD > AS" },{ front:"CPI measures?", back:"Change in price level of a basket of household goods" },{ front:"Phillips Curve shows?", back:"Short-run inverse relationship between inflation and unemployment" },{ front:"Structural unemployment?", back:"Skills/location mismatch — long-term, needs training/education" }],
  "Fiscal Policy & Government": [{ front:"Fiscal policy tools?", back:"Taxation and government spending" },{ front:"Budget deficit = ?", back:"Government spending > Tax revenue" },{ front:"Multiplier formula?", back:"1 / MPS = 1 / (1 − MPC)" },{ front:"MPC = ?", back:"Change in Consumption / Change in Income (ΔC/ΔY)" }],
  "International Trade":        [{ front:"Comparative advantage?", back:"Specialise where OPPORTUNITY COST is lowest relative to others" },{ front:"Balance of trade = ?", back:"Exports minus Imports (of goods)" },{ front:"Devaluation effect on exports?", back:"Exports become cheaper → export demand rises" },{ front:"Tariff = ?", back:"A tax on imports — protects domestic industry" }],
};

const FORMULA_SHEET = {
  "MTH111": [
    { topic:"Set Theory", formulas:["n(A∪B)=n(A)+n(B)-n(A∩B)","|P(A)|=2ⁿ","(A∪B)'=A'∩B'","(A∩B)'=A'∪B'"] },
    { topic:"A.P",        formulas:["Tₙ=a+(n-1)d","Sₙ=n/2·[2a+(n-1)d]"] },
    { topic:"G.P",        formulas:["Tₙ=arⁿ⁻¹","S∞=a/(1-r), |r|<1"] },
    { topic:"Quadratics", formulas:["x=[-b±√Δ]/2a","Δ=b²-4ac","α+β=-b/a","αβ=c/a"] },
    { topic:"Trig",       formulas:["sin²θ+cos²θ=1","tan²θ+1=sec²θ","sin(A±B)=sinAcosB±cosAsinB"] },
    { topic:"Complex",    formulas:["|z|=√(a²+b²)","z̄=a-bi","i²=-1"] },
    { topic:"Factorials", formulas:["ⁿPᵣ=n!/(n-r)!","ⁿCᵣ=n!/[r!(n-r)!]"] },
  ],
  "MTH112": [
    { topic:"Differentiation", formulas:["d/dx(xⁿ)=nxⁿ⁻¹","d/dx(uv)=u'v+uv'","d/dx(u/v)=(u'v-uv')/v²","d/dx(eˣ)=eˣ","d/dx(ln x)=1/x"] },
    { topic:"Integration",     formulas:["∫xⁿdx=xⁿ⁺¹/(n+1)+C","∫eˣdx=eˣ+C","∫1/xdx=ln|x|+C","∫udv=uv-∫vdu (parts)"] },
    { topic:"Partial Deriv.",  formulas:["∂f/∂x: treat y,z as constants","fₓᵧ=f_yₓ (Clairaut)"] },
    { topic:"ODEs",            formulas:["Separable: dy/g(y)=f(x)dx","Linear: μ=e^∫p(x)dx","y'+py=q: μy=∫μqdx"] },
    { topic:"Vectors",         formulas:["a·b=|a||b|cosθ","a×b=|a||b|sinθ n̂","Perp: a·b=0"] },
    { topic:"Limits",          formulas:["lim sinx/x=1 (x→0)","L'Hôpital: lim f/g=lim f'/g'","Continuity: lim f(x)=f(a)"] },
    { topic:"Series",          formulas:["Σarⁿ=a/(1-r), |r|<1","p-series: converges iff p>1","eˣ=1+x+x²/2!+x³/3!+..."] },
  ],
  "PHY101": [
    { topic:"Kinematics",       formulas:["v=u+at","s=ut+½at²","v²=u²+2as","R=u²sin2θ/g","H=u²sin²θ/2g"] },
    { topic:"Newton's Laws",    formulas:["F=ma","W=mg","f=μN","a=(m₂-m₁)g/(m₁+m₂)"] },
    { topic:"Energy & Work",    formulas:["W=Fscosθ","KE=½mv²","GPE=mgh","EPE=½kx²","P=W/t=Fv"] },
    { topic:"Momentum",         formulas:["p=mv","Impulse=FΔt=Δp","m₁u₁+m₂u₂=m₁v₁+m₂v₂"] },
    { topic:"Circular/Gravity", formulas:["F_c=mv²/r","F_g=Gm₁m₂/r²","v_esc=√(2gR)","T²∝r³ (Kepler)"] },
    { topic:"Thermodynamics",   formulas:["Q=mcΔT","ΔU=Q-W","η_Carnot=1-T_C/T_H","P=εσAT⁴"] },
    { topic:"Waves & SHM",      formulas:["v=fλ","T=2π√(L/g)","ω=√(k/m)","F=mv²/r"] },
    { topic:"Fluids & Matter",  formulas:["P=ρgh","F_buoy=ρVg","A₁v₁=A₂v₂","E=Stress/Strain","F=6πηrv"] },
  ],
  "CHM101": [
    { topic:"Atomic Structure",  formulas:["A=Z+N","Max e⁻=2n²","RAM=Σ(mass×abundance)"] },
    { topic:"Stoichiometry",     formulas:["n=mass/M","n=N/Nₐ (Nₐ=6.022×10²³)","n=CV","% yield=(actual/theoretical)×100"] },
    { topic:"Gas Laws",          formulas:["P₁V₁=P₂V₂ (Boyle)","V₁/T₁=V₂/T₂ (Charles)","PV=nRT","Rate∝1/√M (Graham)"] },
    { topic:"Thermochemistry",   formulas:["ΔH°rxn=ΣΔH°f(prod)−ΣΔH°f(react)","q=mcΔT","ΔH°f=0 for elements"] },
    { topic:"Equilibrium",       formulas:["Kc=[prod]^n/[react]^n","Kw=[H⁺][OH⁻]=10⁻¹⁴","Kp=Kc(RT)^Δn"] },
    { topic:"Acids & Bases",     formulas:["pH=-log[H⁺]","pOH=-log[OH⁻]","pH+pOH=14","C₁V₁/n₁=C₂V₂/n₂"] },
    { topic:"Colligative Props.", formulas:["ΔTb=iKbm","ΔTf=iKfm","π=iMRT","ΔP=χ_solute×P°"] },
    { topic:"Nuclear Chemistry",  formulas:["N=N₀×(½)ⁿ  n=t/t½","α: ΔA=-4,ΔZ=-2","β⁻: ΔA=0,ΔZ=+1"] },
  ],
  "GST111": [
    { topic:"Grammar Rules",     formulas:["Neither/nor → verb agrees with nearest subject","Collective noun (unit) → singular verb","Reflexive pronouns: myself/yourself/himself/themselves","Dangling modifier → modifier has no clear subject"] },
    { topic:"Essay Structure",   formulas:["Intro: Hook→Background→Thesis","Body: Topic sentence→Evidence→Analysis→Link","Conclusion: Restate thesis→Summarise→Final thought","Paragraph = ONE main idea"] },
    { topic:"Punctuation",       formulas:["Semicolon (;): joins 2 independent clauses","Colon (:): introduces list/explanation","It's = it is | Its = belonging to it","Plural possessive: students' (apostrophe after s)"] },
    { topic:"Writing Types",     formulas:["Narrative: tells a story","Descriptive: paints a picture","Expository: explains/informs","Argumentative: persuades with evidence"] },
    { topic:"APA Referencing",   formulas:["In-text: (Author, Year)","Book: Author(s). (Year). Title. Publisher.","Quote: (Author, Year, p. X)","Paraphrase: restate in own words + cite"] },
    { topic:"Vocabulary",        formulas:["Verbose = wordy","Ambiguous = unclear/double meaning","Inimical = harmful/hostile","Elucidate = explain clearly","Euphemism = mild word for harsh reality"] },
  ],
  "ACC101": [
    { topic:"Accounting Equation",   formulas:["Assets = Liabilities + Capital","DEAD: Drawings/Expenses/Assets/Dividends → debit increases","CLIC: Capital/Liabilities/Income/Credit → credit increases"] },
    { topic:"Financial Statements",  formulas:["Gross Profit = Sales − COGS","COGS = Opening Stock + Purchases − Closing Stock","Net Profit = Gross Profit − Expenses","Closing Capital = Opening Capital + Capital + Net Profit − Drawings"] },
    { topic:"Depreciation",          formulas:["Straight-line: (Cost − Residual) / Life","Reducing balance: NBV × Rate%","NBV = Cost − Accumulated Depreciation"] },
    { topic:"Bank Reconciliation",   formulas:["Bank Stmt Bal = Cash Book ± timing differences","+ Outstanding lodgements","− Unpresented cheques","Update cash book for bank charges, direct debits first"] },
    { topic:"Control Accounts",      formulas:["Sales Ledger Control: Opening Dr + Sales Dr − Receipts Cr − Returns Cr − Bad Debts Cr","Purchases Ledger Control: Opening Cr + Purchases Cr − Payments Dr − Returns Dr"] },
    { topic:"Key Concepts",          formulas:["Going concern: assets at cost, not liquidation","Accruals: match revenue & expense to period","Consistency: same methods year to year","Prudence: recognise losses now; profits when certain"] },
  ],
  "ECO101": [
    { topic:"Core Formulas",        formulas:["GDP = C + I + G + (X−M)","Real GDP = (Nominal GDP / Deflator) × 100","Multiplier = 1/MPS = 1/(1−MPC)","MPC + MPS = 1","PED = %ΔQd / %ΔP","PES = %ΔQs / %ΔP"] },
    { topic:"Money & Banking",      formulas:["Money Multiplier = 1 / CRR","CPI = (Current basket / Base basket) × 100","Inflation rate = (CPI₂ − CPI₁) / CPI₁ × 100"] },
    { topic:"National Income",      formulas:["GNP = GDP + Net factor income from abroad","NNP = GNP − Depreciation","Per capita income = National Income / Population","Terms of trade = Export price index / Import price index × 100"] },
    { topic:"Key Concepts",         formulas:["Opportunity cost: next best alternative forgone","PPC: max output combinations","Demand-pull: AD > AS","Cost-push: input costs rise","Comparative advantage: lowest opportunity cost"] },
  ],
};


const Icon = ({ name, cls = "w-5 h-5" }) => {
  const icons = {
    home:     <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>,
    book:     <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>,
    clock:    <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
    check:    <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>,
    x:        <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>,
    chart:    <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>,
    cards:    <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>,
    formula:  <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>,
    target:   <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" strokeWidth="2"/><circle cx="12" cy="12" r="6" strokeWidth="2"/><circle cx="12" cy="12" r="2" strokeWidth="2"/></svg>,
    archive:  <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"/></svg>,
    rotate:   <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>,
    arrowR:   <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>,
    arrowL:   <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>,
    brain:    <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>,
    trophy:   <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 21h8m-4-4v4m-6-4a4 4 0 01-4-4V5h4m12 0h4v8a4 4 0 01-4 4M6 5h12"/></svg>,
    lock:     <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>,
    unlock:   <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z"/></svg>
  };
  return icons[name] || null;
};

export default function App() {
  // ── Auth & Security State ──
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [authMode, setAuthMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  // ── Cloud Data State ──
  const [ALL_QUESTIONS, setALL_QUESTIONS] = useState([]);
  const [loading, setLoading]             = useState(true);

  // ── Core state ──
  const [activeCourse, setActiveCourse] = useState('MTH111'); 
  const [view, setView]                 = useState('menu');   
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [diffFilter, setDiffFilter]       = useState('All');
  const [lessonTopic, setLessonTopic]     = useState('Set Theory');
  const [expandedSection, setExpandedSection] = useState(null);
  
  // ── Payment Modal State ──
  const [showPaywallFor, setShowPaywallFor] = useState(null); 

  // Quiz state
  const [questions, setQuestions] = useState([]);
  const [qIdx, setQIdx]           = useState(0);
  const [answers, setAnswers]     = useState({});
  const [timeLeft, setTimeLeft]   = useState(0);
  const [showExpl, setShowExpl]   = useState(false);
  
  // Flashcards & Past Qs
  const [flashTopic, setFlashTopic] = useState('Set Theory');
  const [flashIdx, setFlashIdx]     = useState(0);
  const [flipped, setFlipped]       = useState(false);
  const [pastYear, setPastYear] = useState('');
  const [pastExpanded, setPastExpanded] = useState(null);
  
  const [progress, setProgress] = useState(() => { try { return JSON.parse(localStorage.getItem('unn_progress')||'{}'); } catch { return {}; } });
  const [streak, setStreak]     = useState(() => { try { return parseInt(localStorage.getItem('unn_streak')||'0'); } catch { return 0; } });

  // ── AUTHENTICATION USE_EFFECT ──
  useEffect(() => {
    activeSupabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });
    const { data: { subscription } } = activeSupabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
    return () => subscription.unsubscribe();
  }, []);

  // ── FETCH PROFILE AND QUESTIONS ──
  useEffect(() => {
    let isMounted = true;
    
    const fetchUserDataAndQuestions = async () => {
      try {
        setLoading(true);
        
        // 1. Fetch Profile if logged in
        if (session?.user) {
          const { data: profileData } = await activeSupabase
            .from('profiles')
            .select('*')
            .eq('id', session.user.id)
            .single();
          
          if (isMounted && profileData) {
            setProfile(profileData);
          }
        }
        
        // 2. Fetch Questions
        const { data, error } = await activeSupabase.from('practice_questions').select('*');
        if (data && isMounted) {
          const mappedQuestions = data.map(q => ({
            course: q.course_code, topic: q.topic, difficulty: q.difficulty,
            question: q.question_text, options: q.options, answer: q.correct_index,
            explanation: q.explanation, year: q.exam_year
          }));
          setALL_QUESTIONS(mappedQuestions);
        }
      } catch (err) {
        console.error("Data fetch error:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    
    fetchUserDataAndQuestions();
    
    // Safety timeout: If fetching hangs for any reason, force loading to false
    const timer = setTimeout(() => {
      if (isMounted && loading) {
        setLoading(false);
      }
    }, 4000);
    
    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [session]);

  const handleAuth = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    let error;
    if (authMode === 'signup') {
      const res = await activeSupabase.auth.signUp({ email, password });
      error = res.error;
    } else {
      const res = await activeSupabase.auth.signInWithPassword({ email, password });
      error = res.error;
    }
    if (error) setAuthError(error.message);
    setAuthLoading(false);
  };

  const handleLogout = async () => {
    await activeSupabase.auth.signOut();
    setProfile(null);
  };

  // ── ACCESS CONTROL HELPER ──
  const hasAccessToCourse = (courseCode) => {
    if (!profile) return false;
    if (profile.access_expires_at) {
      const expiryDate = new Date(profile.access_expires_at);
      if (new Date() > expiryDate) return false;
    }
    const unlocked = profile.unlocked_courses || [];
    return unlocked.includes('ALL') || unlocked.includes(courseCode);
  };

  // ── PAYSTACK CONFIGURATION ──
  
  // REPLACE THIS WITH YOUR ACTUAL PAYSTACK PUBLIC KEY
  const paystackPublicKey = "pk_test_YOUR_ACTUAL_KEY_HERE"; 

  // Config for Single Course (₦1,000)
  const initializePaymentSingle = activeUsePaystack({
    reference: (new Date()).getTime().toString() + "-SINGLE",
    email: session?.user?.email || "student@example.com",
    amount: 1000 * 100, // 1000 Naira (kobo)
    publicKey: paystackPublicKey,
  });

  // Config for All Courses (₦4,000)
  const initializePaymentAll = activeUsePaystack({
    reference: (new Date()).getTime().toString() + "-ALL",
    email: session?.user?.email || "student@example.com",
    amount: 4000 * 100, // 4000 Naira (kobo)
    publicKey: paystackPublicKey,
  });

  const handlePaymentSuccess = (type, courseCode) => {
    let newUnlocked = [...(profile?.unlocked_courses || [])];
    if (type === 'ALL') newUnlocked = ['ALL'];
    else if (!newUnlocked.includes(courseCode)) newUnlocked.push(courseCode);

    const expiry = new Date();
    expiry.setMonth(expiry.getMonth() + 6); // 6 months for a semester

    // Optimistically update UI so they can start practicing immediately
    setProfile({
      ...profile,
      unlocked_courses: newUnlocked,
      access_expires_at: expiry.toISOString()
    });
    
    setShowPaywallFor(null);
  };


  const coursePastQs = ALL_QUESTIONS.filter(q => q.course === activeCourse && q.year);
  const dynamicYears = [...new Set(coursePastQs.map(q => q.year))].sort((a,b) => b - a);
  useEffect(() => { if (dynamicYears.length > 0 && !dynamicYears.includes(pastYear)) setPastYear(dynamicYears[0]); }, [activeCourse, dynamicYears, pastYear]);
  const courseTopics = (course) => ['All', ...Object.keys(TOPIC_META).filter(t => TOPIC_META[t].course === course)];
  const lessonTopics = (course) => Object.keys(LESSONS).filter(t => LESSONS[t].course === course);
  
  useEffect(() => {
    let timer;
    if (view === 'quiz' && timeLeft > 0) timer = setInterval(() => setTimeLeft(p => { if (p <= 1) { finishQuiz(); return 0; } return p - 1; }), 1000);
    return () => clearInterval(timer);
  }, [view, timeLeft]);
  
  const fmtTime = s => `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
  
  const startQuiz = (topic = selectedTopic, diff = diffFilter, courseOverride = null) => {
    const course = courseOverride || activeCourse;
    let pool = ALL_QUESTIONS.filter(q => q.course === course);
    if (topic !== 'All') pool = pool.filter(q => q.topic === topic);
    if (diff  !== 'All') pool = pool.filter(q => q.difficulty === diff);
    if (!pool.length) pool = ALL_QUESTIONS.filter(q => q.course === course);
    const qs = [...pool].sort(() => Math.random() - 0.5);
    setQuestions(qs); setQIdx(0); setAnswers({}); setTimeLeft(qs.length * 75); setShowExpl(false); setView('quiz');
  };
  
  const finishQuiz = () => {
    const score = questions.reduce((a,q,i) => a + (answers[i]===q.answer?1:0), 0);
    const pct   = Math.round((score/questions.length)*100);
    const key   = `${activeCourse}-${selectedTopic}`;
    const np    = { ...progress, [key]: Math.max(pct, progress[key]||0) };
    setProgress(np); localStorage.setItem('unn_progress', JSON.stringify(np));
    const ns = streak + 1; setStreak(ns); localStorage.setItem('unn_streak', ns); setView('result');
  };
  
  const calcScore = () => questions.reduce((a,q,i) => a + (answers[i]===q.answer?1:0), 0);
  const goTo = (v) => { setView(v); setExpandedSection(null); window.scrollTo(0,0); };

  const courseAccent = (c) => ({MTH111:'#f59e0b',MTH112:'#a5b4fc',PHY101:'#38bdf8',CHM101:'#34d399',GST111:'#fb923c',ACC101:'#22d3ee',ECO101:'#a78bfa'})[c]||'#f59e0b';
  const courseBg     = (c) => ({MTH111:'rgba(245,158,11,.12)',MTH112:'rgba(99,102,241,.2)',PHY101:'rgba(14,165,233,.15)',CHM101:'rgba(16,185,129,.15)',GST111:'rgba(251,146,60,.15)',ACC101:'rgba(34,211,238,.15)',ECO101:'rgba(167,139,250,.15)'})[c]||'rgba(245,158,11,.12)';
  const courseBdr    = (c) => ({MTH111:'rgba(245,158,11,.3)',MTH112:'rgba(99,102,241,.3)',PHY101:'rgba(14,165,233,.3)',CHM101:'rgba(16,185,129,.3)',GST111:'rgba(251,146,60,.3)',ACC101:'rgba(34,211,238,.3)',ECO101:'rgba(167,139,250,.3)'})[c]||'rgba(245,158,11,.3)';

  const BtnGold = ({ onClick, children, className="" }) => (
    <button onClick={onClick} className={`inline-flex items-center justify-center gap-2 font-bold rounded-xl px-6 py-3 transition-all hover:-translate-y-0.5 ${className}`} style={{background:'linear-gradient(135deg,#f59e0b,#d97706)',color:'#1a1000',boxShadow:'0 4px 14px rgba(245,158,11,.25)', border:'none', cursor:'pointer'}}>
      {children}
    </button>
  );
  
  const BtnGhost = ({ onClick, children, className="" }) => (
    <button onClick={onClick} className={`inline-flex items-center justify-center gap-2 font-bold rounded-xl px-5 py-2.5 transition-all border ${className}`} style={{background:'transparent',borderColor:'rgba(255,255,255,.12)',color:'#94a3b8', cursor:'pointer'}} onMouseOver={e=>{e.currentTarget.style.background='rgba(245,158,11,.08)';e.currentTarget.style.borderColor='#f59e0b';e.currentTarget.style.color='#f59e0b';}} onMouseOut={e=>{e.currentTarget.style.background='transparent';e.currentTarget.style.borderColor='rgba(255,255,255,.12)';e.currentTarget.style.color='#94a3b8';}}>
      {children}
    </button>
  );

  // ────────────────────── SCREENS ──────────────────────
  if (loading) {
    return (
      <div style={{background:'#0f172a',minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',color:'#f59e0b',fontFamily:"Georgia,serif",fontSize:'1.5rem',fontWeight:'bold'}}>
        <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'15px'}}>
          <div style={{width:'50px',height:'50px',borderRadius:'12px',background:'linear-gradient(135deg,#f59e0b,#d97706)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:'900',fontSize:'20px',color:'#1a1000'}}>CBT</div>
          <div>Loading Secure Portal... ⏳</div>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div style={{background:'#0f172a',minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:"Georgia,serif",color:'#e2e8f0', padding:'20px'}}>
        <div style={{background:'#1e293b',border:'1px solid rgba(255,255,255,.08)',borderRadius:'16px',padding:'40px',width:'100%',maxWidth:'400px',boxShadow:'0 20px 40px rgba(0,0,0,.4)'}}>
          <div style={{textAlign:'center',marginBottom:'30px'}}>
            <div style={{width:'50px',height:'50px',borderRadius:'12px',background:'linear-gradient(135deg,#f59e0b,#d97706)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:'900',fontSize:'20px',color:'#1a1000',margin:'0 auto 16px'}}>CBT</div>
            <h2 style={{fontSize:'1.5rem',fontWeight:'900',margin:'0'}}>{authMode === 'login' ? 'Welcome Back' : 'Create an Account'}</h2>
            <p style={{color:'#94a3b8',fontSize:'13px',marginTop:'8px'}}>Log in to access your CBT practice portal.</p>
          </div>
          <form onSubmit={handleAuth} style={{display:'flex',flexDirection:'column',gap:'16px'}}>
            {authError && <div style={{background:'rgba(239,68,68,.1)',color:'#f87171',padding:'10px',borderRadius:'8px',fontSize:'13px',border:'1px solid rgba(239,68,68,.2)',textAlign:'center'}}>{authError}</div>}
            <div>
              <label style={{color:'#94a3b8',fontSize:'11px',fontWeight:'700',textTransform:'uppercase',letterSpacing:'.05em',display:'block',marginBottom:'8px'}}>Email Address</label>
              <input type="email" required value={email} onChange={e=>setEmail(e.target.value)} style={{width:'100%',background:'rgba(255,255,255,.03)',border:'1px solid rgba(255,255,255,.1)',color:'#e2e8f0',borderRadius:'10px',padding:'12px 14px',fontSize:'14px',fontFamily:'Georgia,serif',outline:'none'}} placeholder="student@example.com" />
            </div>
            <div>
              <label style={{color:'#94a3b8',fontSize:'11px',fontWeight:'700',textTransform:'uppercase',letterSpacing:'.05em',display:'block',marginBottom:'8px'}}>Password</label>
              <input type="password" required value={password} onChange={e=>setPassword(e.target.value)} style={{width:'100%',background:'rgba(255,255,255,.03)',border:'1px solid rgba(255,255,255,.1)',color:'#e2e8f0',borderRadius:'10px',padding:'12px 14px',fontSize:'14px',fontFamily:'Georgia,serif',outline:'none'}} placeholder="••••••••" />
            </div>
            <BtnGold type="submit" className="w-full mt-2">
              {authLoading ? 'Please wait...' : (authMode === 'login' ? 'Log In →' : 'Sign Up →')}
            </BtnGold>
          </form>
          <div style={{textAlign:'center',marginTop:'20px',fontSize:'13px',color:'#94a3b8'}}>
            {authMode === 'login' ? "Don't have an account? " : "Already have an account? "}
            <button onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')} style={{background:'none',border:'none',color:'#f59e0b',fontWeight:'700',cursor:'pointer',fontFamily:'Georgia,serif'}}>
              {authMode === 'login' ? 'Sign Up' : 'Log In'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ────────────────────── THE MAIN APP ──────────────────────
  const NavBar = ({ title }) => {
    const accent = courseAccent(activeCourse);
    const prevView = view === 'quiz' ? 'quiz-setup' : view === 'result' ? 'quiz-setup' : 'menu';
    return (
      <header style={{background:'#1e293b',borderBottom:'1px solid rgba(255,255,255,.08)',position:'sticky',top:0,zIndex:50}}>
        <div style={{padding:'0 16px',height:'56px',display:'flex',alignItems:'center',justifyContent:'space-between',maxWidth:'1200px',margin:'0 auto'}}>
          <div style={{display:'flex',alignItems:'center',gap:'6px'}}>
            <button onClick={() => goTo('menu')}
              style={{display:'flex',alignItems:'center',gap:'6px',padding:'7px 12px',borderRadius:'10px',background:'rgba(255,255,255,.06)',border:'1px solid rgba(255,255,255,.1)',color:'#94a3b8',cursor:'pointer',fontSize:'13px',fontWeight:'700',fontFamily:'Georgia,serif',transition:'all .15s',flexShrink:0}}>
              <Icon name="home" cls="w-4 h-4"/>
              <span className="hidden sm:inline">Home</span>
            </button>
            <span style={{color:'rgba(255,255,255,.2)',fontSize:'18px',margin:'0 2px',lineHeight:1}}>›</span>
            <span style={{background:courseBg(activeCourse),color:accent,border:`1px solid ${courseBdr(activeCourse)}`,padding:'5px 10px',borderRadius:'8px',fontSize:'12px',fontWeight:'800',letterSpacing:'.03em'}}>
              {activeCourse}
            </span>
            <span style={{color:'rgba(255,255,255,.2)',fontSize:'18px',margin:'0 2px',lineHeight:1}} className="hidden sm:inline">›</span>
            <span style={{color:accent,fontWeight:'700',fontSize:'14px'}} className="hidden sm:inline">{title}</span>
          </div>
          <div style={{display:'flex',alignItems:'center',gap:'8px'}}>
            <button onClick={handleLogout} style={{background:'transparent',border:'none',color:'#ef4444',cursor:'pointer',fontSize:'12px',fontWeight:'700',fontFamily:'Georgia,serif',marginRight:'10px'}}>Logout</button>
            <span style={{background:'rgba(245,158,11,.1)',color:'#f59e0b',border:'1px solid rgba(245,158,11,.2)',padding:'4px 10px',borderRadius:'99px',fontSize:'11px',fontWeight:'700'}} className="hidden sm:block">🔥 {streak} Streak</span>
            {view !== 'menu' && (
              <button onClick={() => goTo(prevView)}
                style={{display:'flex',alignItems:'center',gap:'5px',padding:'7px 12px',borderRadius:'10px',background:'rgba(255,255,255,.04)',border:'1px solid rgba(255,255,255,.1)',color:'#94a3b8',cursor:'pointer',fontSize:'13px',fontWeight:'700',fontFamily:'Georgia,serif',transition:'all .15s'}}>
                <Icon name="arrowL" cls="w-3.5 h-3.5"/> Back
              </button>
            )}
          </div>
        </div>
      </header>
    );
  };

  const BottomNav = () => {
    if (view === 'menu' || view === 'quiz') return null;
    const accent = courseAccent(activeCourse);
    const navItems = [
      { label:'Home',      icon:'🏠', action:() => goTo('menu')        },
      { label:'Lessons',   icon:'📖', action:() => goTo('lessons')     },
      { label:'Practice',  icon:'🎯', action:() => goTo('quiz-setup')  },
      { label:'Flashcards',icon:'🃏', action:() => goTo('flashcards')  },
      { label:'Formulas',  icon:'📐', action:() => goTo('formulas')    },
    ];
    return (
      <nav style={{position:'fixed',bottom:0,left:0,right:0,background:'#1e293b',borderTop:'1px solid rgba(255,255,255,.1)',zIndex:50,paddingBottom:'env(safe-area-inset-bottom)'}} className="sm:hidden">
        <div style={{display:'flex',justifyContent:'space-around',alignItems:'center',padding:'6px 0'}}>
          {navItems.map(item => {
            const isActive = (item.label === 'Home' && view === 'menu') || (item.label === 'Lessons' && view === 'lessons') || (item.label === 'Practice' && (view === 'quiz-setup' || view === 'result')) || (item.label === 'Flashcards' && view === 'flashcards') || (item.label === 'Formulas' && view === 'formulas');
            return (
              <button key={item.label} onClick={item.action}
                style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'2px',padding:'6px 10px',borderRadius:'10px',border:'none',cursor:'pointer',fontFamily:'Georgia,serif',background:isActive?courseBg(activeCourse):'transparent',transition:'all .15s',flex:1}}>
                <span style={{fontSize:'1.1rem',lineHeight:1}}>{item.icon}</span>
                <span style={{fontSize:'9px',fontWeight:'700',color:isActive?accent:'#64748b',letterSpacing:'.02em'}}>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    );
  };

  if (view === 'menu') {
    const courseTopicsMeta = (c) => Object.entries(TOPIC_META).filter(([,m])=>m.course===c);
    
    let daysLeft = null;
    if (profile?.access_expires_at) {
      const diff = new Date(profile.access_expires_at) - new Date();
      if (diff > 0) daysLeft = Math.ceil(diff / (1000 * 60 * 60 * 24));
    }

    return (
      <div style={{background:'#0f172a',minHeight:'100vh',fontFamily:"Georgia, serif",color:'#e2e8f0'}}>
        <style>{`
          :root{--bg:#0f172a;--card:#1e293b;--border:rgba(255,255,255,.08);--gold:#f59e0b;--text:#e2e8f0;--muted:#94a3b8}
          *{box-sizing:border-box}
          body{background:#0f172a}
          .card{background:#1e293b;border:1px solid rgba(255,255,255,.08);border-radius:16px}
          .prog-bar{height:6px;background:rgba(255,255,255,.07);border-radius:99px;overflow:hidden}
          .prog-fill{height:100%;background:linear-gradient(90deg,#f59e0b,#10b981);border-radius:99px;transition:width .5s}
          .opt-btn{background:rgba(255,255,255,.04);border:2px solid rgba(255,255,255,.08);color:#e2e8f0;border-radius:12px;padding:13px 16px;width:100%;text-align:left;cursor:pointer;transition:all .15s;font-size:15px;font-family:Georgia,serif;margin-bottom:10px;display:flex;align-items:center}
          .opt-btn:hover{background:rgba(59,130,246,.12);border-color:#3b82f6}
          .opt-btn.sel{background:rgba(59,130,246,.18);border-color:#3b82f6;color:#93c5fd}
          .opt-btn.corr{background:rgba(16,185,129,.15);border-color:#10b981!important;color:#6ee7b7!important}
          .opt-btn.wrong{background:rgba(239,68,68,.12);border-color:#ef4444!important;color:#fca5a5!important;text-decoration:line-through;opacity:.7}
          .acc-header{padding:16px 20px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;transition:background .15s;user-select:none}
          .acc-header:hover{background:rgba(255,255,255,.04)}
          .ex-line{background:rgba(255,255,255,.03);border-radius:8px;padding:10px 14px;margin-bottom:6px;font-family:'Courier New',monospace;font-size:13px;white-space:pre-wrap;color:#e2e8f0;border-left:3px solid #3b82f6}
          .tip{background:rgba(245,158,11,.08);border:1px solid rgba(245,158,11,.2);border-radius:10px;padding:12px 16px;margin-top:12px}
          .formula-chip{display:inline-block;background:rgba(59,130,246,.12);border:1px solid rgba(59,130,246,.25);color:#93c5fd;padding:5px 11px;border-radius:8px;font-family:'Courier New',monospace;font-size:12px;margin:3px}
          .flip-wrap{perspective:1000px;cursor:pointer}
          .flip-inner{transition:transform .6s;transform-style:preserve-3d;position:relative}
          .flip-inner.flipped{transform:rotateY(180deg)}
          .flip-face{backface-visibility:hidden;-webkit-backface-visibility:hidden;position:absolute;width:100%;height:100%}
          .flip-back{transform:rotateY(180deg)}
          select{background:#1e293b;border:1px solid rgba(255,255,255,.12);color:#e2e8f0;border-radius:10px;padding:10px 14px;font-size:14px;font-family:Georgia,serif;outline:none}
          select option{background:#1e293b}
          ::-webkit-scrollbar{width:5px}
          ::-webkit-scrollbar-thumb{background:rgba(255,255,255,.15);border-radius:99px}
        `}</style>

        {/* PAYWALL MODAL */}
        {showPaywallFor && (
          <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.8)',zIndex:100,display:'flex',alignItems:'center',justifyContent:'center',padding:'20px'}}>
            <div style={{background:'#1e293b',border:'1px solid rgba(245,158,11,.3)',borderRadius:'16px',padding:'40px',width:'100%',maxWidth:'450px',boxShadow:'0 20px 40px rgba(0,0,0,.6)',textAlign:'center',position:'relative'}}>
              <button onClick={() => setShowPaywallFor(null)} style={{position:'absolute',top:'15px',right:'15px',background:'none',border:'none',color:'#94a3b8',cursor:'pointer'}}><Icon name="x"/></button>
              
              <div style={{background:'rgba(245,158,11,.15)',width:'60px',height:'60px',borderRadius:'99px',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 15px'}}>
                <Icon name="lock" cls="w-8 h-8 text-amber-500" />
              </div>
              
              <h2 style={{fontSize:'1.6rem',fontWeight:'900',margin:'0 0 10px 0',color:'#fff'}}>Unlock {showPaywallFor}</h2>
              <p style={{color:'#94a3b8',fontSize:'13px',lineHeight:'1.6',marginBottom:'24px'}}>
                Your access to this course is locked. Choose a plan below to unlock lessons, flashcards, and full CBT practice for the semester.
              </p>

              <div style={{display:'flex',flexDirection:'column',gap:'12px'}}>
                {/* Single Course Option */}
                <button onClick={() => {
                    initializePaymentSingle(
                      () => handlePaymentSuccess('SINGLE', showPaywallFor),
                      () => console.log("Payment window closed")
                    );
                  }} style={{background:'rgba(255,255,255,.03)',border:'1px solid rgba(255,255,255,.1)',borderRadius:'12px',padding:'16px',cursor:'pointer',textAlign:'left',display:'flex',justifyContent:'space-between',alignItems:'center',transition:'all .2s'}} onMouseOver={e=>e.currentTarget.style.borderColor='#f59e0b'} onMouseOut={e=>e.currentTarget.style.borderColor='rgba(255,255,255,.1)'}>
                  <div>
                    <div style={{color:'#fff',fontWeight:'700',fontSize:'15px',marginBottom:'4px'}}>{showPaywallFor} Only</div>
                    <div style={{color:'#94a3b8',fontSize:'12px'}}>Full access for 1 semester</div>
                  </div>
                  <div style={{color:'#f59e0b',fontWeight:'900',fontSize:'18px'}}>₦1,000</div>
                </button>

                {/* All Courses Option */}
                <button onClick={() => {
                    initializePaymentAll(
                      () => handlePaymentSuccess('ALL', showPaywallFor),
                      () => console.log("Payment window closed")
                    );
                  }} style={{background:'rgba(245,158,11,.1)',border:'1px solid #f59e0b',borderRadius:'12px',padding:'16px',cursor:'pointer',textAlign:'left',display:'flex',justifyContent:'space-between',alignItems:'center',transition:'all .2s',boxShadow:'0 4px 14px rgba(245,158,11,.15)'}}>
                  <div>
                    <div style={{color:'#fff',fontWeight:'900',fontSize:'15px',marginBottom:'4px'}}>All 7 Courses 🌟</div>
                    <div style={{color:'#fcd34d',fontSize:'12px'}}>Best value! Full semester access.</div>
                  </div>
                  <div style={{color:'#f59e0b',fontWeight:'900',fontSize:'18px'}}>₦4,000</div>
                </button>
              </div>
            </div>
          </div>
        )}

        <div style={{background:'#1e293b',borderBottom:'1px solid rgba(255,255,255,.08)',position:'sticky',top:0,zIndex:50}}>
          <div style={{maxWidth:'1200px',margin:'0 auto',padding:'0 16px',height:'60px',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
            <div style={{display:'flex',alignItems:'center',gap:'12px'}}>
              <div style={{width:'36px',height:'36px',borderRadius:'10px',background:'linear-gradient(135deg,#f59e0b,#d97706)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:'900',fontSize:'14px',color:'#1a1000',flexShrink:0}}>CBT</div>
              <div>
                <div style={{color:'#f59e0b',fontWeight:'900',fontSize:'1rem',lineHeight:1}}>Premium Portal</div>
                <div style={{color:'#64748b',fontSize:'10px',fontWeight:'600',letterSpacing:'.04em'}}>Logged in as {session?.user?.email}</div>
              </div>
            </div>
            <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
              {daysLeft !== null && <span style={{color:'#10b981',fontSize:'12px',fontWeight:'700',marginRight:'10px'}} className="hidden sm:block">{daysLeft} days left</span>}
              <button onClick={handleLogout} style={{background:'transparent',border:'none',color:'#ef4444',cursor:'pointer',fontSize:'12px',fontWeight:'700',fontFamily:'Georgia,serif'}}>Logout</button>
            </div>
          </div>
        </div>

        <div style={{maxWidth:'1200px',margin:'0 auto',padding:'32px 16px'}}>
          {/* Course Switcher */}
          <div className="card" style={{padding:'24px',marginBottom:'24px'}}>
            <div style={{color:'#94a3b8',fontSize:'11px',fontWeight:'700',textTransform:'uppercase',letterSpacing:'.06em',marginBottom:'14px'}}>Select Course</div>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:'14px'}}>
              {[
                { code:'MTH111', title:'General Mathematics I',   desc:'Sets · Sequences · Trig · Complex Numbers',      accent:'#f59e0b' },
                { code:'MTH112', title:'General Mathematics II',  desc:'Calculus · Vectors · ODEs · Series',              accent:'#a5b4fc' },
                { code:'PHY101', title:'General Physics I',       desc:'Mechanics · Waves · Thermodynamics · Fluids',     accent:'#38bdf8' },
                { code:'CHM101', title:'General Chemistry I',     desc:'Atoms · Bonding · Stoichiometry · Equilibrium',   accent:'#34d399' },
                { code:'GST111', title:'Use of English',          desc:'Grammar · Writing · Comprehension · Vocabulary',  accent:'#fb923c' },
                { code:'ACC101', title:'Principles of Accounting',desc:'Double-Entry · Trial Balance · Financial Stmts',  accent:'#22d3ee' },
                { code:'ECO101', title:'Principles of Economics', desc:'Demand & Supply · GDP · Money · Fiscal Policy',   accent:'#a78bfa' },
              ].map(c => {
                const hasAccess = hasAccessToCourse(c.code);
                return (
                  <button key={c.code} 
                    onClick={() => { 
                      if(hasAccess) {
                        setActiveCourse(c.code); setLessonTopic(lessonTopics(c.code)[0]); setSelectedTopic('All'); 
                      } else {
                        setShowPaywallFor(c.code);
                      }
                    }}
                    style={{padding:'18px 20px',borderRadius:'14px',cursor:'pointer',transition:'all .2s',textAlign:'left',position:'relative',
                      background: activeCourse===c.code?`linear-gradient(135deg,${c.accent}22,${c.accent}0a)`:'rgba(255,255,255,.03)',
                      border: activeCourse===c.code?`1px solid ${c.accent}50`:'1px solid rgba(255,255,255,.07)',
                      opacity: hasAccess ? 1 : 0.6 }}>
                    
                    {!hasAccess && (
                      <div style={{position:'absolute',top:'15px',right:'15px',color:'#94a3b8'}}><Icon name="lock" cls="w-5 h-5" /></div>
                    )}

                    <div style={{fontWeight:'900',fontSize:'1.3rem',color: activeCourse===c.code?c.accent:'#e2e8f0'}}>{c.code}</div>
                    <div style={{color: activeCourse===c.code?c.accent:'#94a3b8',fontSize:'12px',fontWeight:'700',marginTop:'2px'}}>{c.title}</div>
                    <div style={{color:'#64748b',fontSize:'12px',marginTop:'4px'}}>{c.desc}</div>
                    <div style={{marginTop:'10px',display:'flex',gap:'8px',flexWrap:'wrap'}}>
                      <span style={{background:'rgba(255,255,255,.06)',color:'#94a3b8',fontSize:'11px',padding:'2px 10px',borderRadius:'99px'}}>{ALL_QUESTIONS.filter(q=>q.course===c.code).length} Q</span>
                      {hasAccess && <span style={{background:'rgba(16,185,129,.15)',color:'#34d399',fontSize:'11px',padding:'2px 10px',borderRadius:'99px'}}>Unlocked</span>}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* If they are on an unlocked course, show the normal dashboard features */}
          {hasAccessToCourse(activeCourse) ? (
            <>
              {/* Feature Grid */}
              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:'14px',marginBottom:'24px'}}>
                {[
                  { icon:'book',    label:'Lessons',       sub:'Theory + worked examples', color:'#10b981', action:()=>goTo('lessons')    },
                  { icon:'target',  label:'Practice CBT',  sub:'Timed exam simulation',    color:'#3b82f6', action:()=>goTo('quiz-setup') },
                  { icon:'cards',   label:'Flashcards',    sub:'Rapid-fire revision',       color:'#f59e0b', action:()=>goTo('flashcards')  },
                  { icon:'formula', label:'Formula Sheet', sub:'All formulas at a glance',  color:'#ec4899', action:()=>goTo('formulas')    },
                  { icon:'archive', label:'Past Questions',sub:'Exam Q&A by year',          color:'#a855f7', action:()=>goTo('past-q')      },
                ].map(item => (
                  <button key={item.label} onClick={item.action} className="card" style={{padding:'22px',textAlign:'left',cursor:'pointer',transition:'transform .15s',border:'1px solid rgba(255,255,255,.08)'}} onMouseOver={e=>e.currentTarget.style.transform='translateY(-2px)'} onMouseOut={e=>e.currentTarget.style.transform='none'}>
                    <div style={{background:`${item.color}22`,color:item.color,width:'46px',height:'46px',borderRadius:'12px',display:'flex',alignItems:'center',justifyContent:'center',marginBottom:'14px'}}>
                      <Icon name={item.icon} cls="w-6 h-6"/>
                    </div>
                    <div style={{fontWeight:'700',marginBottom:'3px'}}>{item.label}</div>
                    <div style={{color:'#94a3b8',fontSize:'13px'}}>{item.sub}</div>
                  </button>
                ))}
              </div>

              {/* Quick Practice Grid */}
              <div className="card" style={{padding:'24px'}}>
                <div style={{fontWeight:'700',marginBottom:'16px',fontSize:'1.05rem'}}>⚡ Quick Practice — {activeCourse}</div>
                <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(140px,1fr))',gap:'10px'}}>
                  {courseTopicsMeta(activeCourse).map(([t,m]) => {
                    const cnt = ALL_QUESTIONS.filter(q=>q.topic===t).length;
                    return (
                      <button key={t} onClick={() => { setSelectedTopic(t); startQuiz(t,'All',activeCourse); }}
                        style={{padding:'14px',borderRadius:'12px',textAlign:'left',cursor:'pointer',background:`${m.color}12`,border:`1px solid ${m.color}28`,color:m.color,transition:'transform .15s'}}
                        onMouseOver={e=>e.currentTarget.style.transform='scale(1.04)'} onMouseOut={e=>e.currentTarget.style.transform='scale(1)'}>
                        <div style={{fontSize:'1.4rem',marginBottom:'5px'}}>{m.icon}</div>
                        <div style={{fontWeight:'700',fontSize:'12px',lineHeight:1.3}}>{t}</div>
                        <div style={{fontSize:'11px',opacity:.65,marginTop:'3px'}}>{cnt} questions</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <div style={{textAlign:'center',padding:'40px 20px'}}>
               <Icon name="lock" cls="w-12 h-12 text-slate-500 mx-auto mb-4" />
               <h3 style={{color:'#fff',fontSize:'1.2rem',fontWeight:'700'}}>Course Locked</h3>
               <p style={{color:'#94a3b8',marginTop:'10px'}}>Click the course card above to unlock {activeCourse}.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (view === 'quiz-setup') {
    const topics = courseTopics(activeCourse);
    const countQ = () => {
      let f = ALL_QUESTIONS.filter(q=>q.course===activeCourse);
      if (selectedTopic !== 'All') f = f.filter(q=>q.topic===selectedTopic);
      if (diffFilter !== 'All') f = f.filter(q=>q.difficulty===diffFilter);
      return f.length || ALL_QUESTIONS.filter(q=>q.course===activeCourse).length;
    };
    return (
      <div style={{background:'#0f172a',minHeight:'100vh',fontFamily:"Georgia,serif",color:'#e2e8f0'}}>
        <NavBar title="Practice Setup"/>
        <BottomNav/>
        <div style={{maxWidth:'520px',margin:'0 auto',padding:'40px 16px 100px'}}>
          <div className="card" style={{padding:'32px'}}>
            <h2 style={{color:'#f59e0b',fontSize:'1.5rem',fontWeight:'900',marginBottom:'24px'}}>Configure Your {activeCourse} Practice</h2>
            <div style={{marginBottom:'20px'}}>
              <label style={{color:'#94a3b8',fontSize:'11px',fontWeight:'700',textTransform:'uppercase',letterSpacing:'.05em',display:'block',marginBottom:'8px'}}>Topic</label>
              <select value={selectedTopic} onChange={e=>setSelectedTopic(e.target.value)} style={{width:'100%'}}>
                {topics.map(t=><option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div style={{marginBottom:'20px'}}>
              <label style={{color:'#94a3b8',fontSize:'11px',fontWeight:'700',textTransform:'uppercase',letterSpacing:'.05em',display:'block',marginBottom:'8px'}}>Difficulty</label>
              <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'8px'}}>
                {['All','Easy','Medium','Hard'].map(d=>(
                  <button key={d} onClick={()=>setDiffFilter(d)} style={{padding:'10px',borderRadius:'10px',fontWeight:'700',cursor:'pointer',border:'none',fontFamily:'Georgia,serif',background:diffFilter===d?'#f59e0b':'rgba(255,255,255,.06)',color:diffFilter===d?'#1a1000':'#94a3b8',transition:'all .15s'}}>{d}</button>
                ))}
              </div>
            </div>
            <div style={{background:'rgba(59,130,246,.08)',border:'1px solid rgba(59,130,246,.2)',borderRadius:'12px',padding:'14px',fontSize:'14px',color:'#93c5fd',marginBottom:'20px'}}>
              ℹ️ You'll get <strong style={{color:'white'}}>{countQ()} question(s)</strong> — <strong style={{color:'white'}}>75 sec</strong> per question.
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'12px'}}>
              <BtnGhost onClick={()=>goTo('menu')}>← Back</BtnGhost>
              <BtnGold onClick={()=>startQuiz()}>Start Practice →</BtnGold>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'lessons') {
    const topicsForCourse = lessonTopics(activeCourse);
    if (!topicsForCourse.includes(lessonTopic)) setLessonTopic(topicsForCourse[0]);
    const lesson = LESSONS[lessonTopic];
    const meta   = TOPIC_META[lessonTopic] || { color:'#3b82f6', icon:'📖' };
    return (
      <div style={{background:'#0f172a',minHeight:'100vh',fontFamily:"Georgia,serif",color:'#e2e8f0'}}>
        <NavBar title="Study Lessons"/>
        <BottomNav/>
        <div style={{maxWidth:'1100px',margin:'0 auto',padding:'24px 16px 100px',display:'grid',gridTemplateColumns:'220px 1fr',gap:'24px'}}>
          <div>
            <div style={{color:'#94a3b8',fontSize:'11px',fontWeight:'700',textTransform:'uppercase',letterSpacing:'.05em',marginBottom:'12px',padding:'0 4px'}}>Topics</div>
            {topicsForCourse.map(t=>{
              const m=TOPIC_META[t]||{color:'#3b82f6',icon:'📖'};
              return (
                <button key={t} onClick={()=>{setLessonTopic(t);setExpandedSection(null);}}
                  style={{width:'100%',textAlign:'left',padding:'11px 14px',borderRadius:'12px',fontSize:'14px',fontWeight:'700',cursor:'pointer',border:'none',fontFamily:'Georgia,serif',marginBottom:'5px',display:'flex',alignItems:'center',gap:'10px',background:lessonTopic===t?`${m.color}18`:'transparent',color:lessonTopic===t?m.color:'#94a3b8',outline:lessonTopic===t?`1px solid ${m.color}35`:'none',transition:'all .15s'}}>
                  <span>{m.icon}</span>{t}
                </button>
              );
            })}
          </div>
          {lesson && (
            <div className="card" style={{padding:'28px 28px'}}>
              <div style={{display:'flex',alignItems:'center',gap:'16px',marginBottom:'20px'}}>
                <div style={{background:`${meta.color}20`,color:meta.color,width:'60px',height:'60px',borderRadius:'16px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.6rem',fontWeight:'700',flexShrink:0}}>{meta.icon}</div>
                <div>
                  <h2 style={{fontSize:'1.6rem',fontWeight:'900'}}>{lessonTopic}</h2>
                  <p style={{color:'#94a3b8',fontSize:'14px',marginTop:'4px'}}>{lesson.overview}</p>
                </div>
              </div>
              <div>
                {lesson.sections.map((s,i)=>(
                  <div key={i} style={{background:'rgba(255,255,255,.03)',border:'1px solid rgba(255,255,255,.07)',borderRadius:'14px',marginBottom:'10px',overflow:'hidden'}}>
                    <div className="acc-header" onClick={()=>setExpandedSection(expandedSection===i?null:i)}>
                      <div style={{display:'flex',alignItems:'center',gap:'12px'}}>
                        <span style={{background:`${meta.color}20`,color:meta.color,width:'26px',height:'26px',borderRadius:'8px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'12px',fontWeight:'700',flexShrink:0}}>{i+1}</span>
                        <span style={{fontWeight:'700'}}>{s.title}</span>
                      </div>
                      <span style={{color:'#94a3b8',fontSize:'1.2rem',transition:'transform .2s',display:'inline-block',transform:expandedSection===i?'rotate(90deg)':'none'}}>›</span>
                    </div>
                    {expandedSection===i && (
                      <div style={{padding:'0 20px 20px'}}>
                        <p style={{color:'#94a3b8',marginBottom:'14px',lineHeight:'1.7'}}>{s.content}</p>
                        {s.examples.map((ex,j)=><div key={j} className="ex-line">{ex}</div>)}
                        <div className="tip"><span style={{color:'#f59e0b',fontWeight:'700',fontSize:'13px'}}>💡 Exam Tip: </span><span style={{color:'#fcd34d',fontSize:'13px'}}>{s.notes}</span></div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div style={{marginTop:'24px',paddingTop:'20px',borderTop:'1px solid rgba(255,255,255,.07)',display:'flex',flexWrap:'wrap',gap:'12px'}}>
                <BtnGhost onClick={()=>{setFlashTopic(lessonTopic);goTo('flashcards');}}>🃏 Flashcards</BtnGhost>
                <BtnGold  onClick={()=>{setSelectedTopic(lessonTopic);startQuiz(lessonTopic,'All',activeCourse);}}>🎯 Practice This Topic</BtnGold>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (view === 'flashcards') {
    const availTopics = Object.keys(FLASHCARD_DECKS).filter(t => TOPIC_META[t]?.course === activeCourse);
    if (!availTopics.includes(flashTopic)) setFlashTopic(availTopics[0]);
    const deck = FLASHCARD_DECKS[flashTopic] || [];
    const card = deck[flashIdx];
    return (
      <div style={{background:'#0f172a',minHeight:'100vh',fontFamily:"Georgia,serif",color:'#e2e8f0'}}>
        <NavBar title="Flashcards"/>
        <BottomNav/>
        <div style={{maxWidth:'680px',margin:'0 auto',padding:'28px 16px'}}>
          <div style={{display:'flex',flexWrap:'wrap',gap:'8px',justifyContent:'center',marginBottom:'20px'}}>
            {availTopics.map(t=>(
              <button key={t} onClick={()=>{setFlashTopic(t);setFlashIdx(0);setFlipped(false);}}
                style={{padding:'7px 16px',borderRadius:'99px',fontSize:'13px',fontWeight:'700',cursor:'pointer',border:'none',fontFamily:'Georgia,serif',background:flashTopic===t?'#f59e0b':'rgba(255,255,255,.08)',color:flashTopic===t?'#1a1000':'#94a3b8'}}>
                {t}
              </button>
            ))}
          </div>
          <div style={{color:'#94a3b8',textAlign:'center',fontSize:'14px',marginBottom:'12px'}}>Card {flashIdx+1} of {deck.length} — Click to flip</div>
          {card && (
            <div className="flip-wrap" style={{height:'250px',marginBottom:'20px'}} onClick={()=>setFlipped(!flipped)}>
              <div className={`flip-inner ${flipped?'flipped':''}`} style={{height:'100%'}}>
                <div className="flip-face card" style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:'32px',textAlign:'center',height:'100%',background:'#1e293b'}}>
                  <div style={{color:'#94a3b8',fontSize:'11px',textTransform:'uppercase',letterSpacing:'.1em',fontWeight:'700',marginBottom:'16px'}}>Question</div>
                  <div style={{fontSize:'1.25rem',fontWeight:'700',lineHeight:1.5}}>{card.front}</div>
                  <div style={{color:'#f59e0b',fontSize:'13px',marginTop:'18px'}}>🔄 Tap to reveal</div>
                </div>
                <div className="flip-face flip-back card" style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:'32px',textAlign:'center',height:'100%',background:'linear-gradient(135deg,#1e293b,#162032)'}}>
                  <div style={{color:'#34d399',fontSize:'11px',textTransform:'uppercase',letterSpacing:'.1em',fontWeight:'700',marginBottom:'16px'}}>Answer</div>
                  <div style={{fontSize:'1.15rem',fontWeight:'700',lineHeight:1.7,fontFamily:"'Courier New',monospace"}}>{card.back}</div>
                </div>
              </div>
            </div>
          )}
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'28px'}}>
            <BtnGhost onClick={()=>{setFlashIdx(i=>Math.max(0,i-1));setFlipped(false);}} className={flashIdx===0?'opacity-30':''}>← Prev</BtnGhost>
            <div style={{display:'flex',gap:'5px',alignItems:'center'}}>
              {deck.map((_,i)=><span key={i} style={{width:'8px',height:'8px',borderRadius:'99px',background:i===flashIdx?'#f59e0b':'rgba(255,255,255,.15)',display:'inline-block'}}/>)}
            </div>
            <BtnGhost onClick={()=>{setFlashIdx(i=>Math.min(deck.length-1,i+1));setFlipped(false);}} className={flashIdx===deck.length-1?'opacity-30':''}>Next →</BtnGhost>
          </div>
          <div style={{textAlign:'center'}}>
            <BtnGold onClick={()=>{setSelectedTopic(flashTopic);startQuiz(flashTopic,'All',activeCourse);}}>Practice These Questions →</BtnGold>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'formulas') {
    const sheets = FORMULA_SHEET[activeCourse] || [];
    return (
      <div style={{background:'#0f172a',minHeight:'100vh',fontFamily:"Georgia,serif",color:'#e2e8f0'}}>
        <NavBar title={`Formula Sheet — ${activeCourse}`}/>
        <BottomNav/>
        <div style={{maxWidth:'1000px',margin:'0 auto',padding:'28px 16px 100px'}}>
          <p style={{textAlign:'center',color:'#94a3b8',marginBottom:'28px'}}>All key formulas for {activeCourse}. Review this before your exam.</p>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))',gap:'14px',marginBottom:'32px'}}>
            {sheets.map(s=>(
              <div key={s.topic} className="card" style={{padding:'20px'}}>
                <div style={{color:'#f59e0b',fontWeight:'900',fontSize:'1.05rem',marginBottom:'12px'}}>{s.topic}</div>
                <div>{s.formulas.map((f,i)=><span key={i} className="formula-chip">{f}</span>)}</div>
              </div>
            ))}
          </div>
          <div style={{textAlign:'center'}}>
            <BtnGold onClick={()=>{setSelectedTopic('All');startQuiz('All','All',activeCourse);}}>Start Full {activeCourse} Practice →</BtnGold>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'past-q') {
    const pqs = coursePastQs.filter(q => q.year === pastYear);
    return (
      <div style={{background:'#0f172a',minHeight:'100vh',fontFamily:"Georgia,serif",color:'#e2e8f0'}}>
        <NavBar title={`Past Questions — ${activeCourse}`}/>
        <BottomNav/>
        <div style={{maxWidth:'900px',margin:'0 auto',padding:'28px 16px 100px'}}>
          <div style={{display:'flex',gap:'10px',flexWrap:'wrap',justifyContent:'center',marginBottom:'24px'}}>
            {dynamicYears.length > 0 ? dynamicYears.map(y=>(
              <button key={y} onClick={()=>setPastYear(y)}
                style={{padding:'9px 20px',borderRadius:'99px',fontWeight:'700',cursor:'pointer',border:'none',fontFamily:'Georgia,serif',background:pastYear===y?'#f59e0b':'rgba(255,255,255,.08)',color:pastYear===y?'#1a1000':'#94a3b8',fontSize:'14px'}}>
                {y} Exam
              </button>
            )) : (
              <div style={{color:'#94a3b8'}}>No specific past years recorded for this course yet.</div>
            )}
          </div>
          {pqs.length > 0 && <div style={{color:'#94a3b8',textAlign:'center',marginBottom:'20px',fontSize:'14px'}}>{pqs.length} questions from {pastYear}</div>}
          
          {pqs.map((q,i)=>{
            const tc = TOPIC_META[q.topic]?.color||'#3b82f6';
            const isOpen = pastExpanded===i;
            return (
              <div key={i} className="card" style={{marginBottom:'12px',overflow:'hidden'}}>
                <div style={{padding:'18px 22px',cursor:'pointer',display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:'14px'}} onClick={()=>setPastExpanded(isOpen?null:i)}>
                  <div style={{flex:1}}>
                    <div style={{display:'flex',gap:'8px',marginBottom:'8px',flexWrap:'wrap'}}>
                      <span style={{background:`${tc}20`,color:tc,fontSize:'11px',padding:'2px 10px',borderRadius:'99px',fontWeight:'700'}}>{q.topic}</span>
                      <span style={{background:'rgba(255,255,255,.06)',color:'#94a3b8',fontSize:'11px',padding:'2px 10px',borderRadius:'99px'}}>Q{i+1}</span>
                      <span style={{background: q.difficulty==='Easy'?'rgba(16,185,129,.15)':q.difficulty==='Hard'?'rgba(239,68,68,.15)':'rgba(245,158,11,.15)', color: q.difficulty==='Easy'?'#34d399':q.difficulty==='Hard'?'#f87171':'#fbbf24',fontSize:'11px',padding:'2px 10px',borderRadius:'99px',fontWeight:'700'}}>{q.difficulty}</span>
                    </div>
                    <p style={{fontWeight:'600',lineHeight:1.6}}>{q.question}</p>
                  </div>
                  <span style={{color:'#94a3b8',fontSize:'1.2rem',flexShrink:0,marginTop:'2px',transition:'transform .2s',display:'inline-block',transform:isOpen?'rotate(90deg)':'none'}}>›</span>
                </div>
                {isOpen && (
                  <div style={{padding:'0 22px 20px',borderTop:'1px solid rgba(255,255,255,.07)'}}>
                    <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'8px',marginBottom:'14px',marginTop:'14px'}}>
                      {q.options.map((opt,oi)=>(
                        <div key={oi} style={{background:`rgba(16,185,129,${oi===q.answer?.15:.03})`,border:`1px solid ${oi===q.answer?'#10b981':'rgba(255,255,255,.07)'}`,borderRadius:'8px',padding:'10px 14px',color:oi===q.answer?'#6ee7b7':'#94a3b8',fontSize:'14px'}}>
                          <strong style={{opacity:.6,marginRight:'8px'}}>{String.fromCharCode(65+oi)}.</strong>
                          {opt}
                          {oi===q.answer && <span style={{marginLeft:'8px',color:'#34d399'}}>✓</span>}
                        </div>
                      ))}
                    </div>
                    <div style={{background:'rgba(99,102,241,.08)',border:'1px solid rgba(99,102,241,.2)',borderRadius:'12px',padding:'14px 18px'}}>
                      <div style={{color:'#a5b4fc',fontWeight:'700',marginBottom:'8px',fontSize:'13px'}}>🧠 Full Solution</div>
                      <pre style={{color:'#c7d2fe',fontSize:'13px',lineHeight:1.8,whiteSpace:'pre-wrap',fontFamily:'Georgia,serif'}}>{q.explanation}</pre>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          <div style={{textAlign:'center',marginTop:'24px'}}>
            <BtnGold onClick={()=>{setSelectedTopic('All');startQuiz('All','All',activeCourse);}}>Practice {activeCourse} Full Exam →</BtnGold>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'quiz') {
    const q = questions[qIdx];
    if (!q) return null;
    const tc = TOPIC_META[q.topic]?.color||'#3b82f6';
    const diffColors = { Easy:'#10b981', Medium:'#f59e0b', Hard:'#ef4444' };
    return (
      <div style={{background:'#0f172a',minHeight:'100vh',fontFamily:"Georgia,serif",color:'#e2e8f0'}}>
        <header style={{background:'#1e293b',borderBottom:'1px solid rgba(255,255,255,.08)'}} className="px-4 md:px-8 py-3 flex justify-between items-center sticky top-0 z-20">
          <div style={{display:'flex',gap:'8px',alignItems:'center',flexWrap:'wrap'}}>
            <span style={{background:`${tc}20`,color:tc,padding:'3px 12px',borderRadius:'99px',fontSize:'12px',fontWeight:'700'}}>{q.topic}</span>
            <span style={{background:`${diffColors[q.difficulty]}20`,color:diffColors[q.difficulty],padding:'3px 10px',borderRadius:'99px',fontSize:'12px',fontWeight:'700'}}>{q.difficulty}</span>
          </div>
          <div style={{color:timeLeft<60?'#ef4444':'#e2e8f0',fontFamily:'monospace',fontSize:'1.2rem',fontWeight:'700',display:'flex',alignItems:'center',gap:'6px'}}>
            <Icon name="clock"/>⏱ {fmtTime(timeLeft)}
          </div>
        </header>
        <div style={{height:'3px',background:'rgba(255,255,255,.07)'}}>
          <div style={{height:'100%',background:tc,width:`${((qIdx+1)/questions.length)*100}%`,transition:'width .3s'}}/>
        </div>
        <div style={{maxWidth:'1100px',margin:'0 auto',padding:'20px 16px',display:'grid',gridTemplateColumns:'1fr 180px',gap:'20px'}}>
          <div>
            <div className="card" style={{padding:'28px 24px',marginBottom:'20px'}}>
              <div style={{color:'#94a3b8',fontSize:'11px',fontWeight:'700',textTransform:'uppercase',letterSpacing:'.05em',marginBottom:'14px'}}>Question {qIdx+1} of {questions.length}</div>
              <p style={{fontSize:'1.1rem',lineHeight:1.75,marginBottom:'28px'}}>{q.question}</p>
              <div>
                {q.options.map((opt,i)=>{
                  let cls='opt-btn';
                  if(showExpl){ if(i===q.answer) cls+=' corr'; else if(answers[qIdx]===i) cls+=' wrong'; }
                  else if(answers[qIdx]===i) cls+=' sel';
                  return <button key={i} className={cls} onClick={()=>!showExpl&&setAnswers(p=>({...p,[qIdx]:i}))}><span style={{fontWeight:'700',marginRight:'12px',opacity:.5,flexShrink:0}}>{String.fromCharCode(65+i)}.</span>{opt}</button>;
                })}
              </div>
              <div style={{borderTop:'1px solid rgba(255,255,255,.07)',marginTop:'20px',paddingTop:'20px'}}>
                <button onClick={()=>setShowExpl(!showExpl)} style={{background:showExpl?'rgba(99,102,241,.15)':'rgba(255,255,255,.05)',color:showExpl?'#a5b4fc':'#94a3b8',border:`1px solid ${showExpl?'rgba(99,102,241,.3)':'rgba(255,255,255,.1)'}`,borderRadius:'10px',padding:'9px 16px',cursor:'pointer',fontFamily:'Georgia,serif',fontWeight:'700',fontSize:'14px',display:'flex',alignItems:'center',gap:'8px'}}>
                  <Icon name="brain" cls="w-4 h-4"/> {showExpl?'Hide Explanation':'Show Step-by-Step Solution'}
                </button>
                {showExpl && (
                  <div style={{background:'rgba(99,102,241,.08)',border:'1px solid rgba(99,102,241,.25)',borderRadius:'12px',padding:'16px 20px',marginTop:'14px'}}>
                    <div style={{color:'#a5b4fc',fontWeight:'700',marginBottom:'8px',fontSize:'13px'}}>🧠 Step-by-Step Solution</div>
                    <pre style={{color:'#c7d2fe',fontSize:'13px',lineHeight:1.85,whiteSpace:'pre-wrap',fontFamily:'Georgia,serif'}}>{q.explanation}</pre>
                  </div>
                )}
              </div>
            </div>
            <div style={{display:'flex',justifyContent:'space-between'}}>
              <BtnGhost onClick={()=>{if(qIdx>0){setQIdx(p=>p-1);setShowExpl(false);}}} className={qIdx===0?'opacity-30':''}>← Previous</BtnGhost>
              <BtnGold  onClick={()=>{ if(qIdx<questions.length-1){setQIdx(p=>p+1);setShowExpl(false);}else finishQuiz(); }}>
                {qIdx===questions.length-1?'🏁 Finish':'Next →'}
              </BtnGold>
            </div>
          </div>
          <div>
            <div className="card" style={{padding:'14px',position:'sticky',top:'72px'}}>
              <div style={{fontWeight:'700',marginBottom:'12px',fontSize:'14px'}}>Navigator</div>
              <div style={{display:'grid',gridTemplateColumns:'repeat(5,1fr)',gap:'5px'}}>
                {questions.map((_,i)=>{
                  let bg='rgba(255,255,255,.06)',col='#94a3b8';
                  if(answers[i]!==undefined){bg='rgba(59,130,246,.28)';col='#93c5fd';}
                  if(i===qIdx){bg=tc;col='#fff';}
                  return <button key={i} onClick={()=>{setQIdx(i);setShowExpl(false);}} style={{aspectRatio:'1',border:'none',borderRadius:'7px',cursor:'pointer',fontSize:'11px',fontWeight:'700',fontFamily:'Georgia,serif',background:bg,color:col}}>{i+1}</button>;
                })}
              </div>
              <button onClick={finishQuiz} style={{width:'100%',marginTop:'14px',background:'rgba(239,68,68,.1)',color:'#f87171',border:'1px solid rgba(239,68,68,.25)',borderRadius:'10px',padding:'8px',cursor:'pointer',fontFamily:'Georgia,serif',fontWeight:'700',fontSize:'13px'}}>Submit Early</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const score = calcScore();
  const pct   = Math.round((score/questions.length)*100);
  const gc    = pct>=70?'#10b981':pct>=50?'#f59e0b':'#ef4444';
  const gl    = pct>=70?'Exam Ready! 🚀':pct>=50?'Getting There 📚':'More Practice Needed ⚠️';
  const breakdown = {};
  questions.forEach((q,i)=>{
    if(!breakdown[q.topic]) breakdown[q.topic]={total:0,correct:0};
    breakdown[q.topic].total++;
    if(answers[i]===q.answer) breakdown[q.topic].correct++;
  });
  return (
    <div style={{background:'#0f172a',minHeight:'100vh',fontFamily:"Georgia,serif",color:'#e2e8f0'}}>
      <NavBar title="Results"/>
      <BottomNav/>
      <div style={{maxWidth:'900px',margin:'0 auto',padding:'28px 16px'}}>
        <div className="card" style={{padding:'40px',textAlign:'center',marginBottom:'24px'}}>
          <div style={{fontSize:'5rem',fontWeight:'900',color:gc,lineHeight:1}}>{pct}%</div>
          <div style={{fontSize:'1.3rem',fontWeight:'700',color:gc,marginTop:'6px'}}>{gl}</div>
          <div style={{color:'#94a3b8',marginTop:'4px',marginBottom:'24px'}}>{score} correct out of {questions.length}</div>
          <div style={{display:'flex',justifyContent:'center',flexWrap:'wrap',gap:'12px'}}>
            <BtnGhost onClick={()=>{setLessonTopic(selectedTopic==='All'?lessonTopics(activeCourse)[0]:selectedTopic);goTo('lessons');}}>📖 Review Lessons</BtnGhost>
            <BtnGhost onClick={()=>goTo('past-q')}>📋 Past Questions</BtnGhost>
            <BtnGold  onClick={()=>startQuiz(selectedTopic,diffFilter,activeCourse)}>🔄 Try Again</BtnGold>
            <button onClick={()=>goTo('menu')} style={{padding:'12px 24px',borderRadius:'12px',background:'linear-gradient(135deg,#3b82f6,#2563eb)',color:'white',border:'none',cursor:'pointer',fontFamily:'Georgia,serif',fontWeight:'700',fontSize:'15px',display:'inline-flex',alignItems:'center',gap:'8px'}}>🏠 Home</button>
          </div>
        </div>
        <div className="card" style={{padding:'24px',marginBottom:'24px'}}>
          <div style={{fontWeight:'700',marginBottom:'16px',fontSize:'1.05rem'}}>📊 Topic Breakdown</div>
          {Object.entries(breakdown).map(([t,{total,correct}])=>{
            const tp=Math.round((correct/total)*100);
            const tc=TOPIC_META[t]?.color||'#3b82f6';
            return (
              <div key={t} style={{marginBottom:'14px'}}>
                <div style={{display:'flex',justifyContent:'space-between',marginBottom:'4px'}}>
                  <span style={{fontWeight:'700',fontSize:'14px'}}>{t}</span>
                  <span style={{color:tc,fontWeight:'700',fontSize:'14px'}}>{correct}/{total} ({tp}%)</span>
                </div>
                <div className="prog-bar"><div style={{height:'100%',width:`${tp}%`,background:tc,borderRadius:'99px',transition:'width .5s'}}/></div>
              </div>
            );
          })}
        </div>
        <div style={{fontWeight:'700',fontSize:'1.05rem',marginBottom:'16px'}}>📝 Question Review</div>
        {questions.map((q,i)=>{
          const correct=answers[i]===q.answer;
          const tc=TOPIC_META[q.topic]?.color||'#3b82f6';
          return (
            <div key={i} className="card" style={{padding:'20px',marginBottom:'12px',borderLeft:`3px solid ${correct?'#10b981':answers[i]===undefined?'#475569':'#ef4444'}`}}>
              <div style={{display:'flex',alignItems:'flex-start',gap:'12px'}}>
                <div style={{width:'26px',height:'26px',borderRadius:'99px',background:correct?'rgba(16,185,129,.15)':'rgba(239,68,68,.15)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,marginTop:'2px'}}>
                  {correct?<Icon name="check" cls="w-3.5 h-3.5"/>:<Icon name="x" cls="w-3.5 h-3.5"/>}
                </div>
                <div style={{flex:1}}>
                  <div style={{display:'flex',gap:'8px',marginBottom:'8px',flexWrap:'wrap'}}>
                    <span style={{background:`${tc}18`,color:tc,fontSize:'11px',padding:'2px 10px',borderRadius:'99px',fontWeight:'700'}}>{q.topic}</span>
                    <span style={{background:'rgba(255,255,255,.05)',color:'#94a3b8',fontSize:'11px',padding:'2px 8px',borderRadius:'99px'}}>Q{i+1}</span>
                    {q.year && <span style={{background:'rgba(255,255,255,.05)',color:'#94a3b8',fontSize:'11px',padding:'2px 8px',borderRadius:'99px'}}>{q.year}</span>}
                  </div>
                  <p style={{fontWeight:'600',marginBottom:'14px',lineHeight:1.6}}>{q.question}</p>
                  <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'7px',marginBottom:'14px'}}>
                    {q.options.map((opt,oi)=>{
                      let bg='rgba(255,255,255,.03)',col='#94a3b8',bdr='rgba(255,255,255,.07)';
                      if(oi===q.answer){bg='rgba(16,185,129,.12)';col='#6ee7b7';bdr='#10b981';}
                      else if(oi===answers[i]&&!correct){bg='rgba(239,68,68,.1)';col='#fca5a5';bdr='#ef4444';}
                      return <div key={oi} style={{background:bg,border:`1px solid ${bdr}`,borderRadius:'8px',padding:'9px 13px',color:col,fontSize:'13px'}}><strong style={{opacity:.5,marginRight:'7px'}}>{String.fromCharCode(65+oi)}.</strong>{opt}</div>;
                    })}
                  </div>
                  <div style={{background:'rgba(99,102,241,.08)',border:'1px solid rgba(99,102,241,.2)',borderRadius:'10px',padding:'12px 16px'}}>
                    <div style={{color:'#a5b4fc',fontWeight:'700',marginBottom:'6px',fontSize:'12px'}}>🧠 Solution</div>
                    <pre style={{color:'#c7d2fe',fontSize:'12px',lineHeight:1.75,whiteSpace:'pre-wrap',fontFamily:'Georgia,serif'}}>{q.explanation}</pre>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}