/* Flashcards for Physics: AQA 7408.
   Keys are topic ids. s = what the spec covers; c = [question, answer]; v = one deck per option choice.
   Only ever ADD cards to the end of a list: saved progress is linked to each card's position. */
export default {
 "ph-measurements-and-their-errors":{
  s:"SI units and prefixes, limitations of measurement (random and systematic errors, precision, accuracy), uncertainties and estimation.",c:[
    ["The six SI base units used at A level?","kg, m, s, A, K, mol."],
    ["Random vs systematic error?","Random errors scatter readings unpredictably and are reduced by repeats and averaging. Systematic errors shift all readings the same way, for example a zero error, and need recalibration."],
    ["Precision vs accuracy?","Precise: readings close to each other. Accurate: close to the true value."],
    ["Repeatable vs reproducible?","Repeatable: same results by the same person and method. Reproducible: same results by a different person, method or equipment."],
    ["Combining uncertainties?","Adding or subtracting: add absolute uncertainties. Multiplying or dividing: add percentage uncertainties. Powers: multiply % uncertainty by the power."],
    ["Percentage uncertainty?","(absolute uncertainty ÷ value) × 100%."]]},
 "ph-particles-and-radiation":{
  s:"Atomic structure, stable and unstable nuclei, particles and antiparticles, photons, particle interactions, classification of particles, quarks, conservation laws, the photoelectric effect, energy levels and wave–particle duality.",c:[
    ["Specific charge?","Charge ÷ mass (C kg⁻¹)."],
    ["Range of the strong nuclear force?","Attractive up to about 3 fm, repulsive below about 0.5 fm."],
    ["β⁻ decay equation (particles)?","n → p + e⁻ + ν̄ₑ (an electron antineutrino). It is mediated by the W⁻ boson."],
    ["Photon energy?","E = hf = hc/λ."],
    ["Hadrons, baryons, mesons, leptons?","Hadrons feel the strong force. Baryons are 3 quarks (proton uud, neutron udd). Mesons are a quark and an antiquark (pions, kaons). Leptons are fundamental (e, μ, neutrinos)."],
    ["What is conserved in particle interactions?","Always charge, baryon number, and lepton number (electron and muon separately). Strangeness is conserved in strong interactions but can change by ±1 in weak ones."],
    ["Photoelectric equation?","hf = φ + Eₖ(max). Below the threshold frequency f₀ = φ/h, no electrons are emitted, however intense the light."],
    ["de Broglie wavelength?","λ = h/mv. Electron diffraction shows that particles behave as waves."],
    ["What is pair production?","A photon with enough energy becomes a particle–antiparticle pair. Minimum energy = 2 × rest energy of the particle."]]},
 "ph-waves":{
  s:"Progressive and stationary waves, longitudinal and transverse waves, polarisation, superposition, interference, diffraction, refraction and total internal reflection.",c:[
    ["Wave equation?","v = fλ."],
    ["What does polarisation show?","That a wave is transverse. Only transverse waves can be polarised."],
    ["How does a stationary wave form?","Two waves of the same frequency travel in opposite directions and superpose, making nodes (no movement) and antinodes (maximum movement)."],
    ["First harmonic on a string?","f = (1/2l)√(T/μ), where μ is the mass per unit length."],
    ["Young's double-slit fringe spacing?","w = λD/s."],
    ["Diffraction grating equation?","d sin θ = nλ."],
    ["Refractive index and Snell's law?","n = c/cₛ. n₁ sin θ₁ = n₂ sin θ₂."],
    ["Critical angle?","sin θc = n₂/n₁ (with n₁ > n₂). Above it, total internal reflection happens, as in optical fibres."],
    ["Modal vs material dispersion in fibres?","Modal: rays take different paths and arrive at different times. Material: different wavelengths travel at different speeds. Both cause pulse broadening."]]},
 "ph-mechanics-and-materials":{
  s:"Scalars and vectors, moments, motion along a straight line, projectiles, Newton's laws, momentum, work, energy and power, and the properties of materials.",c:[
    ["Momentum and force?","p = mv. F = Δ(mv)/Δt. Impulse FΔt is the area under a force–time graph."],
    ["Elastic vs inelastic collision?","Momentum is conserved in both. Kinetic energy is conserved only in elastic collisions."],
    ["Work done and power?","W = Fs cos θ. P = W/t = Fv."],
    ["Efficiency?","Useful output power ÷ input power (× 100%)."],
    ["Hooke's law and elastic strain energy?","F = kΔL. E = ½FΔL, the area under a force–extension graph."],
    ["Stress, strain and Young modulus?","Stress = F/A; strain = ΔL/L; Young modulus E = stress/strain = FL/(AΔL)."],
    ["Elastic vs plastic deformation?","Elastic: returns to its original shape when the load is removed. Plastic: permanently deformed (beyond the elastic limit)."],
    ["Density?","ρ = m/V."]]},
 "ph-electricity":{
  s:"Current, potential difference, resistance, I–V characteristics, resistivity and superconductivity, circuits, potential dividers, emf and internal resistance.",c:[
    ["Current and potential difference?","I = ΔQ/Δt. V = W/Q."],
    ["I–V graphs for a resistor, filament lamp and diode?","Ohmic resistor: straight line through the origin. Filament lamp: S-curve, as resistance rises with temperature. Diode: conducts in one direction only, above about 0.6 V."],
    ["Resistivity?","ρ = RA/L (Ω m)."],
    ["What is a superconductor?","A material with zero resistivity below its critical temperature."],
    ["Power equations?","P = IV = I²R = V²/R."],
    ["emf and internal resistance?","ε = I(R + r) = V + Ir. Terminal p.d. falls as current rises. On a V–I graph the gradient is −r and the intercept is ε."],
    ["How does an NTC thermistor behave?","Its resistance decreases as temperature increases."]]},
 "ph-periodic-motion-6-1":{
  s:"Circular motion, simple harmonic motion, mass–spring and pendulum systems, energy in SHM, forced vibrations and resonance.",c:[
    ["Angular speed?","ω = v/r = 2πf."],
    ["Centripetal acceleration and force?","a = v²/r = ω²r. F = mv²/r = mω²r, directed towards the centre."],
    ["Defining equation of SHM?","a = −ω²x: acceleration is proportional to displacement and directed towards equilibrium."],
    ["Maximum speed and acceleration in SHM?","v_max = ωA. a_max = ω²A."],
    ["Period of a mass–spring system and a pendulum?","Mass–spring: T = 2π√(m/k). Pendulum: T = 2π√(l/g), for small angles."],
    ["What is resonance?","When the driving frequency equals the natural frequency, amplitude is at its maximum. Damping lowers and broadens the peak."]]},
 "ph-thermal-physics-6-2":{
  s:"Thermal energy transfer, specific heat and latent heat, ideal gases, the gas laws, molecular kinetic theory, and the average kinetic energy of molecules.",c:[
    ["Internal energy?","The sum of the random kinetic and potential energies of all the molecules."],
    ["Specific heat and latent heat equations?","Q = mcΔθ. Q = ml (no temperature change during a change of state)."],
    ["Ideal gas equation?","pV = nRT = NkT (T in kelvin)."],
    ["The three gas laws?","Boyle: pV constant at constant T. Charles: V/T constant at constant p. Pressure law: p/T constant at constant V."],
    ["Kinetic theory equation?","pV = ⅓Nm(c_rms)²."],
    ["Mean kinetic energy of a gas molecule?","½m(c_rms)² = (3/2)kT = 3RT/(2Nₐ)."],
    ["Assumptions of kinetic theory?","Many molecules in random motion, negligible volume, elastic collisions, negligible collision time, and no forces between molecules except during collisions."]]},
 "ph-gravitational-fields":{
  s:"Newton's law of gravitation, field strength, gravitational potential, orbits of planets and satellites, and escape velocity.",c:[
    ["Newton's law of gravitation?","F = Gm₁m₂/r²."],
    ["Field strength of a point mass?","g = GM/r²."],
    ["Gravitational potential?","V = −GM/r: the work done per kg to bring a mass from infinity. Work done ΔW = mΔV."],
    ["Link between g and V?","g = −ΔV/Δr: field strength is the negative potential gradient."],
    ["Orbit relationship (Kepler's third law)?","T² ∝ r³, from GMm/r² = mω²r."],
    ["Geostationary orbit?","Period 24 h, directly above the equator, moving in the same direction as Earth rotates."],
    ["Escape velocity?","v = √(2GM/r)."]]},
 "ph-electric-fields":{
  s:"Coulomb's law, electric field strength, uniform fields, electric potential, and comparing gravitational and electric fields.",c:[
    ["Coulomb's law?","F = Q₁Q₂/(4πε₀r²)."],
    ["Electric field strength?","E = F/Q. For a point charge E = Q/(4πε₀r²). In a uniform field E = V/d."],
    ["Electric potential of a point charge?","V = Q/(4πε₀r). Positive for a positive charge."],
    ["Path of a charged particle in a uniform field?","A parabola, like a projectile, because the force is constant."],
    ["Gravity vs electric fields: one key difference?","Gravity is always attractive. Electric forces can attract or repel."]]},
 "ph-capacitors":{
  s:"Capacitance, parallel plate capacitors and dielectrics, energy stored, and charging and discharging through a resistor.",c:[
    ["Capacitance?","C = Q/V (farads)."],
    ["Parallel-plate capacitance?","C = Aε₀εᵣ/d."],
    ["Energy stored?","E = ½QV = ½CV² = ½Q²/C, the area under a Q–V graph."],
    ["Discharge equation?","Q = Q₀e^(−t/RC); the same form applies to V and I."],
    ["Time constant?","RC: the time for Q to fall to about 37% of Q₀ when discharging. Time to halve is 0.69RC."],
    ["Charging equation?","Q = Q₀(1 − e^(−t/RC))."],
    ["How does a dielectric increase capacitance?","Its polar molecules align in the field, creating an opposing field. This reduces the p.d. for the same charge, so C rises."]]},
 "ph-magnetic-fields":{
  s:"Force on a current and on moving charges, magnetic flux and flux linkage, electromagnetic induction, alternating currents and transformers.",c:[
    ["Force on a current-carrying wire?","F = BIl (wire perpendicular to B). Find the direction with Fleming's left-hand rule."],
    ["Force on a moving charge?","F = BQv. In a uniform field it moves in a circle of radius r = mv/(BQ)."],
    ["Flux and flux linkage?","Φ = BA. Flux linkage = NΦ = BAN cos θ."],
    ["Faraday's and Lenz's laws?","Faraday: induced emf = N ΔΦ/Δt. Lenz: the induced current opposes the change that caused it."],
    ["rms values?","I_rms = I₀/√2 and V_rms = V₀/√2."],
    ["Transformer equation?","Nₛ/Nₚ = Vₛ/Vₚ. Efficiency = IₛVₛ/(IₚVₚ)."],
    ["Why transmit at high voltage?","Lower current for the same power, so less I²R heating loss in the cables."]]},
 "ph-nuclear-physics":{
  s:"Rutherford scattering, α, β and γ radiation, radioactive decay, nuclear instability, nuclear radius, mass and energy, and induced fission.",c:[
    ["What did Rutherford scattering show?","Most α particles pass straight through and a few deflect strongly, so the atom has a tiny, dense, positive nucleus."],
    ["Penetration of α, β and γ?","α: stopped by paper or a few cm of air. β: stopped by a few mm of aluminium. γ: reduced by several cm of lead."],
    ["Inverse square law for γ?","I = k/x²."],
    ["Decay equations?","A = λN. N = N₀e^(−λt). T½ = ln 2/λ."],
    ["Nuclear radius?","R = R₀A^(1/3), so nuclear density is about constant."],
    ["Mass defect and binding energy?","The mass of a nucleus is less than its separate nucleons. The difference × c² is the binding energy. Binding energy per nucleon peaks near iron-56."],
    ["Parts of a thermal reactor?","Moderator: slows neutrons so they cause fission. Control rods: absorb neutrons to control the rate. Coolant: removes heat."],
    ["Fission vs fusion?","Fission splits heavy nuclei. Fusion joins light nuclei. Both release energy because binding energy per nucleon increases."]]},
 "ph-required-practicals-12":{
  s:"The 12 required practicals, which can be tested in any paper and especially in Paper 3 Section A.",c:[
    ["Required practical 1: what does it investigate?","Stationary waves on a string: how frequency varies with length, tension and mass per unit length."],
    ["Required practical 2: what does it investigate?","Interference: Young's double slits and the diffraction grating."],
    ["Required practical 3: what does it investigate?","Determining g by a free-fall method."],
    ["Required practical 4: what does it investigate?","Young modulus by a simple method (loading a wire)."],
    ["Required practical 5: what does it investigate?","Resistivity of a wire by a graphical method."],
    ["Required practical 6: what does it investigate?","emf and internal resistance of a cell."],
    ["Required practical 7: what does it investigate?","SHM using a mass–spring system and a simple pendulum."],
    ["Required practical 8: what does it investigate?","Boyle's law (constant temperature) and Charles's law (constant pressure)."],
    ["Required practical 9: what does it investigate?","Charging and discharging a capacitor."],
    ["Required practical 10: what does it investigate?","Force on a current-carrying wire and magnetic flux density, using a top-pan balance."],
    ["Required practical 11: what does it investigate?","Induced emf from a search coil and an alternating current: effect of the angle."],
    ["Required practical 12: what does it investigate?","Inverse square law for γ radiation."]]},
 "ph-data-analysis-and-uncertainties":{
  s:"Plotting and interpreting graphs, gradients and intercepts, error bars, uncertainty in a gradient, and log graphs.",c:[
    ["How do you find the uncertainty in a gradient?","Draw the best-fit and worst-fit lines through the error bars. Uncertainty = |best gradient − worst gradient|."],
    ["Linearising y = kxⁿ?","Plot log y against log x: gradient n, intercept log k."],
    ["Linearising an exponential decay?","Plot ln y against t: gradient = −λ (or −1/RC)."],
    ["Good graph practice?","Axes labelled with quantity/unit, points cover over half the grid, sensible scales, and a thin best-fit line."],
    ["How do you reduce random error?","Repeat readings and average, and use equipment with better resolution or a larger range of values."]]},
 "ph-option-topic":{s:"Paper 3 Section B tests one option. Choose yours above to see its cards.",v:{
  "Astrophysics":{
   s:"Telescopes, classification of stars by luminosity and temperature, the H–R diagram, cosmology, Doppler shift, Hubble's law and exoplanets.",c:[
     ["Minimum angular resolution of a telescope?","θ ≈ λ/D (radians)."],
     ["Apparent vs absolute magnitude?","Apparent m: brightness seen from Earth. Absolute M: the apparent magnitude it would have at 10 pc. m − M = 5 log(d/10)."],
     ["Wien's law and Stefan's law?","λ_max T = 2.9 × 10⁻³ m K. P = σAT⁴."],
     ["Hubble's law?","v = Hd. The age of the universe is about 1/H."],
     ["Doppler shift for light?","z = Δf/f ≈ v/c (for v ≪ c). A red shift means the source is receding."],
     ["Two ways to detect exoplanets?","The radial velocity method (star's Doppler wobble) and the transit method (dip in brightness)."]]},
  "Turning points in physics":{
   s:"The discovery of the electron, wave–particle duality, and special relativity.",c:[
     ["Specific charge of the electron by thermionic emission?","Fine-beam tube: e/m = 2V/(B²r²)."],
     ["Millikan's oil drop result?","Charge is quantised in multiples of e = 1.6 × 10⁻¹⁹ C."],
     ["Time dilation?","t = t₀/√(1 − v²/c²)."],
     ["Length contraction?","l = l₀√(1 − v²/c²)."],
     ["Michelson–Morley result?","No fringe shift was found, so there was no evidence for the ether."]]}}}
};
