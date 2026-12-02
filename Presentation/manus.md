# Exam presentation TMR05, manus (10 minutes)

Slides are in English. The notes below are the script, with time per slide. Total about 9:45.

## Script

1. Title (0:20). I am Øyvind. My case is a box with B = 6 m at ω̂ = 1.0 in heave. The question I follow through the whole presentation is whether the amplitude of the motion matters.
2. The question (0:45). Potential flow in WAMIT is linear, so the non-dimensional added mass and damping are the same for all amplitudes. OpenFOAM solves the full equations, so nothing forces that. I ran four amplitudes, a/B from 0.0125 to 0.075.
3. Potential flow, sensitivity (1:00). Length study: L/B = 24 gives coefficients within 1.2 % of L/B = 96, but the wave elevation is less certain (up to 13 %). Mesh study: mesh 5, (36, 96, 96) panels per wavelength, and the next finer mesh changes less than 1 %. The mesh across the breadth is the most critical: coarse y gives +15 % in added mass and −12 % in damping.
4. WAMIT main study (1:00). Added mass and damping over ω̂ = 0.1 to 2.0. Damping is zero at both ends because no waves are sent away, with a maximum near 0.5. At ω̂ = 1.0 the reference is a33* = 1.474 and b33* = 0.555. These are what the viscous runs are compared with.
5. Viscous set-up and time step (1:15). My own sensitivity study is the time step. T/400 gives damping and near waves within about 2 % of T/800, Courant 0.19. Far waves are 5 to 10 % lower, and I say that. The other choices come from the group: tank from Anders, mesh from Zhijun, ramp from Cecilie. Coefficients come from a cos and sin fit to the force over the last four periods.
6. Coefficients against amplitude (1:30). Press 1 to 4. Both coefficients are above WAMIT and grow with the amplitude: added mass +7 to +19 %, damping +20 to +60 %. The non-dimensional form already divides out the larger motion, so the growth means the force is not proportional to the amplitude. Mention that the smallest amplitude is only 0.55 cell in the vertical, so its numbers are less reliable.
7. Waves and phase (1:15). Near the box the wave is 0.69 to 0.74 times the motion against 0.81 in WAMIT, and the gap grows with the amplitude. This fits the higher damping. The phase is within 5° of WAMIT at the smallest amplitude and up to 20° off at the largest. The waves are also damped on the way out, probably mostly numerically, not tested.
8. Force and crests (1:15). The force is higher than the linear WAMIT force and grows with the amplitude. Peaks are higher than troughs. A possible reason is second order: a wave at twice the frequency that grows with the amplitude squared and is positive at both crest and trough. WAMIT is linear and has no such term. I say clearly that I have not tested it.
9. Conclusion (1:00). The amplitude matters for the damping, and WAMIT underestimates it more and more with amplitude. WAMIT is a good reference for added mass and waves at small motion. What I have not tested: why the damping grows (vortices at the corners are possible but heave damping is mostly wave damping), why the added mass grows, the resolution at the smallest amplitude, and whether second order explains the phase.
10. Sources, not timed.

## Possible questions (svar på nynorsk, bruk engelske fagord)

- **Why does WAMIT not depend on amplitude?** Linear theory: the force is proportional to the motion, so a33 and b33 are fixed by the body form and the frequency (Faltinsen 1990).
- **Why do your coefficients grow with amplitude?** Eg veit det ikkje sikkert. Mogleg: damping frå virvlar ved skarpe hjørne, som er proporsjonal med fart i andre og blir tolka som lineær demping i tilpassinga (Faltinsen 1990 s. 73, rulling). For heave er dempinga til skip mest bølgjedemping, så det er ikkje sikkert. Veksten i added mass er ikkje forklart.
- **How do you get a33 and b33?** Hydrostatic force removed, then cos ωt and sin ωt fitted over the last four periods. a33 = Fc/(ω²a), b33 = Fs/(ωa), non-dimensionalised with ρBD (and √(B/2g) for the damping).
- **Why T/400?** Courant 0.19, within 2 % of T/800 for damping and near waves, half the steps of T/800 and simple to share in the group. Far waves are 5 to 10 % lower.
- **How do you know the smallest amplitude is unreliable?** The amplitude is 0.075 m and the finest cells are 0.137 m high, so 0.55 cell. The probes show a jump between 21.0 and 21.8 m. Ikkje testa med finare vertikalmesh.
- **Why are crests higher than troughs?** Second order: ζ2 = −½ ζa² k cos[2(ωt−kx)], same positive value at crest and trough (Faltinsen 2005, 3.2). Mogleg årsak, ikkje testa.
- **Why is the force offset removed?** The initial water level is about 0.066 m too high because setFields fills whole cells (0.14 m high). It gives a constant extra force of about 4 kN/m that is removed in the fit and does not change a33 and b33.
- **Why L/B = 24 if the wave elevation differs by 13 %?** The coefficients are converged (1.2 %), and the cost of a longer box was not worth it. The wave elevation is less certain, and I say so.
- **Why heave only in the viscous part?** The assignment for the viscous part is heave. WAMIT also has sway.
- **Why is the radiated wave lower than WAMIT?** Higher damping fits, plus numerical damping of the waves on the way out (few cells over the wave height). Ikkje testa.

## Keys

Arrow keys or space: move. 1 to 4 on slide 6: amplitude. T: dark or light. S: timer (starts at the first move, red after 10:00). F: full screen.
