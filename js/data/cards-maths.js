/* Flashcards for Maths: Edexcel 9MA0.
   Keys are topic ids. s = what the spec covers; c = [question, answer]; v = one deck per option choice.
   Only ever ADD cards to the end of a list: saved progress is linked to each card's position. */
export default {
 "ma-proof":{
  s:"Proof by deduction, exhaustion, counter-example and contradiction, including proofs that √2 is irrational and that there are infinitely many primes.",c:[
    ["How does proof by contradiction work?","Assume the statement is false, show that this leads to something impossible, so the original statement must be true."],
    ["Outline the proof that √2 is irrational.","Assume √2 = a/b in lowest terms. Then a² = 2b², so a is even: a = 2k. Then b² = 2k², so b is even too. Both even contradicts \"lowest terms\"."],
    ["Outline the proof that there are infinitely many primes.","Assume a finite list p₁…pₙ. Let N = p₁p₂…pₙ + 1. N leaves remainder 1 when divided by every pᵢ, so it has a prime factor not on the list: contradiction."],
    ["What is proof by exhaustion?","Split the problem into a finite set of cases (e.g. n even, n odd) and prove the statement in every case."],
    ["What is a counter-example?","One single case for which the statement is false. One is enough to disprove a statement."],
    ["What does proof by deduction mean?","Start from known facts or definitions and use logical steps to reach the result, e.g. write an odd number as 2n + 1."]]},
 "ma-algebra-and-functions":{
  s:"Indices and surds, quadratics and the discriminant, simultaneous equations, inequalities, polynomials and the factor theorem, partial fractions, modulus, composite and inverse functions, and graph transformations.",c:[
    ["What does the discriminant b² − 4ac tell you?","> 0: two distinct real roots. = 0: one repeated root. < 0: no real roots."],
    ["State the factor theorem.","If f(a) = 0, then (x − a) is a factor of f(x). More generally, if f(b/a) = 0 then (ax − b) is a factor."],
    ["How do you rationalise 1/(√a + √b)?","Multiply top and bottom by (√a − √b), giving (√a − √b)/(a − b)."],
    ["What does fg(x) mean?","Apply g first, then f: f(g(x))."],
    ["How is the graph of y = f⁻¹(x) related to y = f(x)?","It is the reflection in y = x. The domain of f⁻¹ is the range of f."],
    ["Describe y = f(x + a), y = af(x) and y = f(ax).","f(x + a): translate by (−a, 0). af(x): vertical stretch, scale factor a. f(ax): horizontal stretch, scale factor 1/a."],
    ["Partial fractions for a repeated factor (x − a)²?","Use A/(x − a) + B/(x − a)²."],
    ["Solve |x − a| < b.","a − b < x < a + b."]]},
 "ma-coordinate-geometry":{
  s:"Equations of straight lines, parallel and perpendicular lines, equations of circles and their properties, and parametric equations including converting to Cartesian form.",c:[
    ["Equation of a line through (x₁, y₁) with gradient m?","y − y₁ = m(x − x₁)."],
    ["When are two lines perpendicular?","When the product of their gradients is −1 (m₁m₂ = −1)."],
    ["Equation of a circle with centre (a, b) and radius r?","(x − a)² + (y − b)² = r²."],
    ["Name three circle properties used in exam questions.","The angle in a semicircle is 90°; the perpendicular from the centre bisects a chord; a tangent is perpendicular to the radius at that point."],
    ["How do you convert parametric equations to Cartesian form?","Eliminate the parameter: rearrange one equation for t and substitute, or use an identity such as sin²t + cos²t = 1."],
    ["How do you find where a line meets a circle?","Substitute the line into the circle equation and solve the quadratic. The discriminant shows 2, 1 (tangent) or 0 intersections."]]},
 "ma-sequences-and-series":{
  s:"Binomial expansion (including rational n), arithmetic and geometric sequences and series, sum to infinity, sigma notation and recurrence relations.",c:[
    ["nth term and sum of an arithmetic series?","uₙ = a + (n − 1)d. Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l)."],
    ["nth term and sum of a geometric series?","uₙ = arⁿ⁻¹. Sₙ = a(1 − rⁿ)/(1 − r)."],
    ["Sum to infinity of a geometric series, and when does it exist?","S∞ = a/(1 − r), only when |r| < 1."],
    ["Binomial expansion of (1 + x)ⁿ for any rational n?","1 + nx + n(n − 1)x²/2! + n(n − 1)(n − 2)x³/3! + …, valid for |x| < 1."],
    ["How do you expand (a + bx)ⁿ when n is not a positive integer?","Take out aⁿ: aⁿ(1 + bx/a)ⁿ, valid for |bx/a| < 1, i.e. |x| < |a/b|."],
    ["What makes a sequence periodic?","Its terms repeat at regular intervals, e.g. uₙ₊₂ = uₙ has period 2."]]},
 "ma-trigonometry":{
  s:"Radians, arc length and sector area, small angle approximations, sec/cosec/cot, inverse trig functions, identities, addition and double angle formulae, R cos(θ ± α) form, and solving trig equations.",c:[
    ["Arc length and sector area in radians?","Arc length s = rθ. Sector area A = ½r²θ."],
    ["Small angle approximations (θ in radians)?","sin θ ≈ θ, tan θ ≈ θ, cos θ ≈ 1 − θ²/2."],
    ["Pythagorean identities with sec and cosec?","1 + tan²θ = sec²θ and 1 + cot²θ = cosec²θ."],
    ["Addition formulae for sin and cos?","sin(A ± B) = sinA cosB ± cosA sinB. cos(A ± B) = cosA cosB ∓ sinA sinB."],
    ["Three forms of cos 2A?","cos²A − sin²A = 2cos²A − 1 = 1 − 2sin²A. Also sin 2A = 2 sinA cosA."],
    ["Write a cos θ + b sin θ as R cos(θ − α).","R = √(a² + b²) and tan α = b/a."],
    ["Ranges of arcsin, arccos and arctan?","arcsin: −π/2 to π/2. arccos: 0 to π. arctan: between −π/2 and π/2."]]},
 "ma-exponentials-and-logarithms":{
  s:"Exponential functions and e, laws of logarithms, solving equations, using log graphs to estimate parameters, and exponential growth and decay models.",c:[
    ["Laws of logs?","log(xy) = log x + log y; log(x/y) = log x − log y; log xᵏ = k log x."],
    ["Derivative of e^(kx)?","k e^(kx)."],
    ["How does y = axⁿ become a straight line?","log y = log a + n log x: plot log y against log x. Gradient n, intercept log a."],
    ["How does y = abˣ become a straight line?","log y = log a + x log b: plot log y against x. Gradient log b, intercept log a."],
    ["What are e^(ln x) and ln(eˣ)?","Both equal x: ln and eˣ are inverse functions."],
    ["Why do exponential models often fail long-term?","Growth can't continue forever (limited resources), so the model overestimates for large t."]]},
 "ma-differentiation":{
  s:"First principles, derivatives of standard functions, chain, product and quotient rules, stationary points, concavity and inflection, implicit and parametric differentiation, and connected rates of change.",c:[
    ["Definition of the derivative from first principles?","f′(x) = lim as h → 0 of [f(x + h) − f(x)]/h."],
    ["Product and quotient rules?","Product: (uv)′ = u′v + uv′. Quotient: (u/v)′ = (u′v − uv′)/v²."],
    ["Chain rule?","dy/dx = dy/du × du/dx."],
    ["Derivatives of sin x, cos x, tan x, ln x and aˣ?","cos x, −sin x, sec²x, 1/x, aˣ ln a (x in radians)."],
    ["How do you classify a stationary point?","Solve f′(x) = 0. If f″(x) > 0 it is a minimum; if f″(x) < 0 it is a maximum."],
    ["What is a point of inflection?","A point where f″(x) changes sign. Concave where f″(x) < 0, convex where f″(x) > 0."],
    ["dy/dx for parametric curves?","dy/dx = (dy/dt) ÷ (dx/dt)."],
    ["How do you differentiate y² implicitly?","d/dx (y²) = 2y dy/dx."]]},
 "ma-integration":{
  s:"Standard integrals, definite integrals and areas, integration by substitution and by parts, partial fractions, separable differential equations, the trapezium rule and integration as the limit of a sum.",c:[
    ["∫ xⁿ dx and ∫ 1/x dx?","xⁿ⁺¹/(n + 1) + c for n ≠ −1; ln|x| + c."],
    ["Integration by parts?","∫ u (dv/dx) dx = uv − ∫ v (du/dx) dx. Choose u to get simpler when differentiated (often ln x or a polynomial)."],
    ["∫ f′(x)/f(x) dx?","ln|f(x)| + c."],
    ["How do you solve a separable differential equation?","Rearrange to (1/g(y)) dy = f(x) dx, integrate both sides, add one constant, then use the initial condition."],
    ["Trapezium rule?","∫ ≈ (h/2)[y₀ + yₙ + 2(y₁ + … + yₙ₋₁)], with h = (b − a)/n."],
    ["When does the trapezium rule overestimate?","When the curve is convex (f″ > 0). It underestimates for concave curves."],
    ["What happens to area below the x-axis?","The definite integral is negative, so find areas above and below separately."]]},
 "ma-numerical-methods":{
  s:"Locating roots by change of sign, iteration xₙ₊₁ = g(xₙ) with staircase and cobweb diagrams, the Newton–Raphson method, and when each method fails.",c:[
    ["What does a change of sign show?","If f is continuous on [a, b] and f(a), f(b) have opposite signs, there is a root between a and b."],
    ["When can the change of sign method fail?","Discontinuities or asymptotes (sign change but no root), or a repeated root or two roots close together (no sign change)."],
    ["When does xₙ₊₁ = g(xₙ) converge?","When |g′(x)| < 1 near the root."],
    ["Newton–Raphson formula?","xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ)."],
    ["When does Newton–Raphson fail?","When f′(xₙ) is zero or close to zero (tangent nearly horizontal), so the next value jumps far away."],
    ["Staircase or cobweb diagram?","A staircase means the iterates approach the root from one side; a cobweb means they alternate either side."]]},
 "ma-vectors":{
  s:"Vectors in two and three dimensions, magnitude and direction, position vectors, the distance between points, and solving geometric problems with vectors.",c:[
    ["Magnitude of xi + yj + zk?","√(x² + y² + z²)."],
    ["Unit vector in the direction of a?","a/|a|."],
    ["If A and B have position vectors a and b, what is AB?","AB = b − a."],
    ["How do you show two vectors are parallel?","Show one is a scalar multiple of the other."],
    ["Position vector of the midpoint of AB?","½(a + b)."],
    ["How do you show three points are collinear?","Show AB = k × AC for some scalar k (parallel with a common point)."]]},
 "ma-paper-2-mixed-pure-practice":{
  s:"Paper 2 tests the same pure content as Paper 1, and either paper can test any pure topic. The best preparation is full mixed papers under timed conditions.",c:[
    ["How long is Paper 2 and what is it worth?","2 hours, 100 marks: one third of the A level."],
    ["Which formulae are in the formula booklet?","Including the binomial series, trig addition formulae, some derivatives and integrals, and the trapezium rule. Learn the rest, such as arithmetic series and the quadratic formula."],
    ["A good routine for timed papers?","About 1.2 minutes per mark. Do the questions you are sure of first, then come back to the rest."]]},
 "ma-statistical-sampling":{
  s:"Populations and samples, sampling methods (simple random, systematic, stratified, quota, opportunity), and the large data set.",c:[
    ["Census vs sample?","A census measures every member of the population (accurate but slow and costly). A sample uses a subset (quicker and cheaper but may not be representative)."],
    ["What is stratified sampling?","Split the population into groups (strata) and randomly sample from each in proportion to its size."],
    ["Quota vs stratified sampling?","Both use groups, but quota sampling picks people non-randomly until each quota is filled, so it can be biased."],
    ["What is systematic sampling?","Choose every kth member of an ordered list, starting at a random point."],
    ["What is Edexcel's large data set?","Met Office weather data for UK and overseas weather stations, May to October in 1987 and 2015."],
    ["Disadvantage of opportunity sampling?","It is unlikely to be representative, so the results may be biased."]]},
 "ma-data-presentation-and-interpretation":{
  s:"Histograms, box plots, cumulative frequency, scatter diagrams and regression lines, correlation, measures of location and spread, coding, and outliers.",c:[
    ["Frequency density?","Frequency ÷ class width. On a histogram the area of each bar is proportional to its frequency."],
    ["A common outlier rule?","More than 1.5 × IQR below Q1 or above Q3. Always use the rule given in the question."],
    ["Variance formula?","σ² = Σx²/n − x̄². The standard deviation is the square root."],
    ["Effect of coding y = (x − a)/b?","Mean of y = (x̄ − a)/b; SD of y = SD of x ÷ b. Adding a constant doesn't change the spread."],
    ["What is interpolation vs extrapolation?","Interpolation predicts within the data range (reliable). Extrapolation goes outside it (unreliable)."],
    ["Does correlation prove causation?","No. Two variables can be correlated because of a third factor."]]},
 "ma-probability":{
  s:"Mutually exclusive and independent events, Venn diagrams, tree diagrams, two-way tables and conditional probability.",c:[
    ["Mutually exclusive events?","They can't happen together: P(A ∩ B) = 0, so P(A ∪ B) = P(A) + P(B)."],
    ["Independent events?","P(A ∩ B) = P(A) × P(B). Equivalently P(A | B) = P(A)."],
    ["Conditional probability formula?","P(A | B) = P(A ∩ B) / P(B)."],
    ["General addition rule?","P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."],
    ["How do you use a tree diagram for conditional probability?","Multiply along branches for \"and\"; add the end results for \"or\". Second-level branches are conditional on the first."]]},
 "ma-statistical-distributions":{
  s:"Discrete distributions, the binomial distribution, the normal distribution, and using the normal to approximate the binomial.",c:[
    ["Conditions for X ~ B(n, p)?","A fixed number of trials n, two outcomes, constant probability p, and independent trials."],
    ["Mean and variance of B(n, p)?","Mean np; variance np(1 − p)."],
    ["Key normal distribution facts?","Symmetric about μ. About 68% of values are within 1σ, 95% within 2σ and 99.7% within 3σ. Points of inflection at μ ± σ."],
    ["How do you standardise a normal variable?","Z = (X − μ)/σ, where Z ~ N(0, 1)."],
    ["When can N(np, np(1 − p)) approximate B(n, p)?","When n is large and p is close to 0.5. Use a continuity correction, e.g. P(X ≤ 5) becomes P(Y < 5.5)."]]},
 "ma-hypothesis-testing":{
  s:"Hypothesis tests for a binomial proportion, for correlation using the PMCC, and for the mean of a normal distribution; critical regions and significance levels.",c:[
    ["What are H₀ and H₁?","H₀ is the null hypothesis (no change, e.g. p = 0.3). H₁ is the alternative (p > 0.3, p < 0.3 or p ≠ 0.3)."],
    ["What is the significance level?","The probability of rejecting H₀ when it is actually true."],
    ["How does a two-tailed test change the significance level?","Split it equally between the two tails, e.g. 2.5% in each for a 5% test."],
    ["What is the actual significance level?","The probability of landing in the critical region given H₀ is true. With discrete distributions it is often below the stated level."],
    ["Distribution of the sample mean?","If X ~ N(μ, σ²), then X̄ ~ N(μ, σ²/n)."],
    ["Hypotheses for a correlation test?","H₀: ρ = 0; H₁: ρ > 0, ρ < 0 or ρ ≠ 0. Compare r with the critical value for n."],
    ["How should you word a conclusion?","In context and not definite: \"There is sufficient evidence at the 5% level to suggest that…\""]]},
 "ma-quantities-and-units":{
  s:"SI units, derived units, and modelling assumptions in mechanics.",c:[
    ["SI base units used in mechanics?","Mass: kg; length: m; time: s."],
    ["What is a newton in base units?","1 N = 1 kg m s⁻²."],
    ["What does modelling an object as a particle mean?","Its size is ignored and its mass acts at a single point, so there is no rotation and no air resistance from shape."],
    ["Light, inextensible, smooth: what does each assume?","Light: mass ignored. Inextensible: doesn't stretch, so connected objects share acceleration. Smooth: no friction."]]},
 "ma-kinematics":{
  s:"Displacement, velocity and acceleration, graphs, SUVAT, variable acceleration using calculus, and projectiles.",c:[
    ["The five SUVAT equations?","v = u + at; s = ut + ½at²; s = vt − ½at²; s = ½(u + v)t; v² = u² + 2as."],
    ["What do a velocity–time graph's gradient and area represent?","Gradient = acceleration; area = displacement."],
    ["Velocity and acceleration from displacement s(t)?","v = ds/dt and a = dv/dt. To go back, integrate and use initial conditions."],
    ["Projectile motion: horizontal and vertical?","Horizontal velocity is constant (no acceleration). Vertical acceleration is g = 9.8 m s⁻² downwards."],
    ["Components of initial velocity U at angle θ?","Horizontal U cos θ; vertical U sin θ."],
    ["When is a projectile at its maximum height?","When its vertical velocity is zero."]]},
 "ma-forces-and-newton-s-laws":{
  s:"Newton's three laws, weight, resolving forces, friction, connected particles, pulleys and inclined planes.",c:[
    ["Newton's three laws?","1: a body stays at rest or constant velocity unless a resultant force acts. 2: F = ma. 3: every action has an equal and opposite reaction."],
    ["Friction model?","F ≤ μR. When limiting (about to slip or moving), F = μR."],
    ["Weight components on a slope at angle θ?","mg sin θ down the slope; mg cos θ perpendicular to the slope."],
    ["How do you solve connected particle problems?","Use F = ma for each particle separately (or the whole system), with the same tension along a light inextensible string."],
    ["What is equilibrium?","The resultant force is zero, so resolve in two directions and set each sum to zero."]]},
 "ma-moments":{
  s:"Moments of forces, equilibrium of rigid bodies, and problems involving beams and rods, including tilting.",c:[
    ["Moment of a force?","Force × perpendicular distance from the pivot (N m)."],
    ["Conditions for a rigid body in equilibrium?","Resultant force = 0 and the sum of moments about any point = 0."],
    ["Where does the weight of a uniform rod act?","At its midpoint."],
    ["What happens to the reaction on the point of tilting?","The reaction at the other support becomes zero."],
    ["Tip for choosing where to take moments?","Take moments about a point where an unknown force acts, which removes it from the equation."]]}
};
