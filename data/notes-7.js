// Writer 7: explanations for seminars 9, 10 and 11.
window.HUB_NOTES = Object.assign(window.HUB_NOTES || {}, {
  s9: {
    1: [
      "**Task:** write $X^n - 1$ as a product of irreducible polynomials over $\\mathbb{Q}$, $\\mathbb{R}$ and $\\mathbb{C}$, for $n = 1, \\ldots, 6$. *Irreducible* means it cannot be written as a product of two polynomials of smaller degree with coefficients in the same field.",
      "- Degree 1 polynomials are always irreducible, so $X - 1$ and $X^2 - 1 = (X-1)(X+1)$ are done in all three rings.",
      "- $X^3 - 1 = (X - 1)(X^2 + X + 1)$. The quadratic has discriminant $\\Delta = 1 - 4 = -3 < 0$: no real roots, so it is irreducible over $\\mathbb{R}$, and then also over $\\mathbb{Q}$ (a factorization over $\\mathbb{Q}$ would also be one over $\\mathbb{R}$).",
      "- Over $\\mathbb{C}$ every polynomial splits into degree 1 factors. The roots of $X^2 + X + 1$ are $\\frac{-1 \\pm \\sqrt3 i}{2}$, so",
      "$$X^2 + X + 1 = \\left(X + \\tfrac{1 - \\sqrt3 i}{2}\\right)\\left(X + \\tfrac{1 + \\sqrt3 i}{2}\\right)$$",
      "The notes write the second factor wrongly twice (once as $X - \\frac{1-\\sqrt3 i}{2}$, once with the same sign as the first); the two factors must be conjugates, as above.",
      "! Over $\\mathbb{R}$: a polynomial of degree 2 or 3 is irreducible exactly when it has no real root; for degree 2 that means $\\Delta < 0$. Over $\\mathbb{C}$ only degree 1 polynomials are irreducible.",
      "The picture: the three roots of $X^3 = 1$ sit on the unit circle at angles $0°, 120°, 240°$ (an equilateral triangle)."
    ],
    2: [
      "- $X^4 - 1 = (X^2 - 1)(X^2 + 1) = (X - 1)(X + 1)(X^2 + 1)$. $X^2 + 1$ has no real roots, so this is the decomposition over $\\mathbb{Q}$ and $\\mathbb{R}$; over $\\mathbb{C}$, $X^2 + 1 = (X - i)(X + i)$.",
      "**Roots of unity.** The solutions of $X^n = 1$ in $\\mathbb{C}$ are the powers of $\\varepsilon = \\cos\\frac{2\\pi}{n} + i\\sin\\frac{2\\pi}{n}$:",
      "$$1, \\varepsilon, \\varepsilon^2, \\ldots, \\varepsilon^{n-1}$$",
      "They are the vertices of a regular $n$-gon on the unit circle, starting at 1 (de Moivre: $\\varepsilon^k = \\cos\\frac{2k\\pi}{n} + i\\sin\\frac{2k\\pi}{n}$).",
      "- $n = 2$: $\\varepsilon = -1$. $n = 3$: $\\varepsilon = -\\frac12 + \\frac{\\sqrt3}{2} i$, and $\\varepsilon^2 = \\overline{\\varepsilon}$ (the bar means complex conjugate: change the sign of the imaginary part).",
      "! $X^n - 1 = (X - 1)(X - \\varepsilon)\\cdots(X - \\varepsilon^{n-1})$ over $\\mathbb{C}$. Non-real roots come in conjugate pairs $\\varepsilon^k, \\varepsilon^{n-k}$; each pair gives a real quadratic factor."
    ],
    3: [
      "- $n = 4$: $\\varepsilon = i$, roots $1, i, -1, -i$.",
      "**$n = 6$.** Use $a^2 - b^2$ with $a = X^3$: $X^6 - 1 = (X^3 - 1)(X^3 + 1)$, then the cube formulas:",
      "$$X^6 - 1 = (X - 1)(X^2 + X + 1)(X + 1)(X^2 - X + 1)$$",
      "Both quadratics have $\\Delta = -3 < 0$, so this is the decomposition over $\\mathbb{R}$ and over $\\mathbb{Q}$.",
      "- Over $\\mathbb{C}$ split each quadratic by its roots: $X^2 + X + 1$ has roots $\\frac{-1 \\pm \\sqrt3 i}{2} = \\varepsilon^2, \\varepsilon^4$ and $X^2 - X + 1$ has roots $\\frac{1 \\pm \\sqrt3 i}{2} = \\varepsilon, \\varepsilon^5$, where now $\\varepsilon = \\cos 60° + i \\sin 60°$. Here the notes' factors are correct.",
      "The hexagon in the picture shows the pairing: $\\varepsilon^5 = \\overline{\\varepsilon}$, $\\varepsilon^4 = \\overline{\\varepsilon^2}$, $\\varepsilon^3 = -1$."
    ],
    4: [
      "**$n = 5$.** $X^5 - 1 = (X - 1)(X^4 + X^3 + X^2 + X + 1)$. The quartic has the four roots $\\varepsilon, \\ldots, \\varepsilon^4$ (pentagon), with $\\varepsilon = \\cos 72° + i \\sin 72°$.",
      "To find them exactly, the notes use a classic trick for **palindromic** polynomials (coefficients read the same both ways):",
      "- $X = 0$ is not a root, so divide by $X^2$: $X^2 + X + 1 + \\frac1X + \\frac1{X^2} = 0$.",
      "- Put $t = X + \\frac1X$. Then $t^2 = X^2 + 2 + \\frac1{X^2}$, so $X^2 + \\frac1{X^2} = t^2 - 2$.",
      "! For a palindromic equation of degree 4, divide by $X^2$ and substitute $t = X + \\frac1X$: it becomes a quadratic in $t$."
    ],
    5: [
      "Continuing $n = 5$: the equation becomes $t^2 - 2 + t + 1 = 0$, i.e. $t^2 + t - 1 = 0$, so $t = \\frac{-1 \\pm \\sqrt5}{2}$.",
      "- Back to $X$: $X + \\frac1X = t \\iff X^2 - tX + 1 = 0$ (the notes drop the square in $X^2$), so $X = \\frac{t \\pm \\sqrt{t^2 - 4}}{2}$.",
      "- For $t_1 = \\frac{-1 - \\sqrt5}{2}$: $t_1^2 - 4 = \\frac{6 + 2\\sqrt5}{4} - 4 = \\frac{-10 + 2\\sqrt5}{4} < 0$, so the square root is imaginary:",
      "$$X = \\frac{-1 - \\sqrt5}{4} \\pm i\\,\\frac{\\sqrt{10 - 2\\sqrt5}}{4}$$",
      "These have negative real part ($\\approx -0.81$), so they are $\\varepsilon^2$ and $\\varepsilon^3$ (angles $144°$ and $216°$)."
    ],
    6: [
      "- For $t_2 = \\frac{-1 + \\sqrt5}{2}$ the same steps give $X = \\frac{-1 + \\sqrt5}{4} \\pm i\\frac{\\sqrt{10 + 2\\sqrt5}}{4}$, i.e. $\\varepsilon$ and $\\varepsilon^4$. As a by-product: $\\cos 72° = \\frac{\\sqrt5 - 1}{4}$.",
      "**The three answers for $X^5 - 1$:**",
      "- over $\\mathbb{C}$: $(X - 1)(X - \\varepsilon)(X - \\varepsilon^2)(X - \\varepsilon^3)(X - \\varepsilon^4)$;",
      "- over $\\mathbb{R}$: group conjugate roots, $(X - \\varepsilon)(X - \\varepsilon^4) = X^2 - t_2 X + 1$ and $(X - \\varepsilon^2)(X - \\varepsilon^3) = X^2 - t_1 X + 1$ (both with $\\Delta < 0$);",
      "- over $\\mathbb{Q}$: $(X - 1)(X^4 + X^3 + X^2 + X + 1)$, since the real quadratic factors have irrational coefficients and the quartic has no rational root.",
      "! The irreducible decomposition is unique up to the order of the factors and multiplying them by nonzero constants (the polynomial ring over a field is a UFD)."
    ],
    7: [
      "**General rule (cyclotomic polynomials).** $X^n - 1 = \\prod_{d \\mid n} \\Phi_d(X)$, where $\\Phi_d$ is the product of $(X - \\zeta)$ over the roots of unity $\\zeta$ of order exactly $d$. Example: $X^6 - 1 = \\Phi_1 \\Phi_2 \\Phi_3 \\Phi_6 = (X-1)(X+1)(X^2+X+1)(X^2-X+1)$. Each $\\Phi_d$ is irreducible over $\\mathbb{Q}$. (The notes write \"cyclonic\".)",
      "**Irreducible polynomials in $\\mathbb{Z}_2[X]$.** Over $\\mathbb{Z}_2 = \\{\\hat0, \\hat1\\}$ there are only finitely many polynomials of each degree, so we can list them.",
      "- Degree 1: $X$ and $X + \\hat1$ (note $-\\hat1 = \\hat1$ in $\\mathbb{Z}_2$).",
      "- Degree 2: the four monic ones are $X^2$, $X^2 + \\hat1 = (X + \\hat1)^2$, $X^2 + X = X(X + \\hat1)$, $X^2 + X + \\hat1$.",
      "! A polynomial of degree 2 or 3 over a field is irreducible $\\iff$ it has no root in that field (a factorization would contain a degree 1 factor).",
      "- $f(\\hat0) = b \\neq \\hat0$ and $f(\\hat1) = \\hat1 + a + b \\neq \\hat0$ force $b = \\hat1$, $a = \\hat1$: only $X^2 + X + \\hat1$ is irreducible of degree 2."
    ],
    8: [
      "- In characteristic 2 (here $\\hat1 + \\hat1 = \\hat0$) the middle term of a square disappears: $(X + \\hat1)^2 = X^2 + \\hat2 X + \\hat1 = X^2 + \\hat1$.",
      "**Degree 3**, $f = X^3 + aX^2 + bX + c$. No roots means:",
      "- $f(\\hat0) = c \\neq \\hat0$, so $c = \\hat1$;",
      "- $f(\\hat1) = \\hat1 + a + b + c \\neq \\hat0$; with $c = \\hat1$ this is $a + b \\neq \\hat0$, so $a + b = \\hat1$.",
      "The notes write $c = \\hat0$ here; it should be $c = \\hat1$ (as the two answers show).",
      "So $(a, b) = (\\hat1, \\hat0)$ or $(\\hat0, \\hat1)$: the irreducible cubics are $X^3 + X^2 + \\hat1$ and $X^3 + X + \\hat1$."
    ],
    9: [
      "**Degree 4.** Now \"no roots\" is necessary but **not** sufficient: a quartic can also split as a product of two irreducible quadratics.",
      "- No roots: $d = \\hat1$ and $a + b + c = \\hat1$, which leaves 4 candidates: $X^4 + X + \\hat1$, $X^4 + X^2 + \\hat1$, $X^4 + X^3 + \\hat1$, $X^4 + X^3 + X^2 + X + \\hat1$.",
      "- The only irreducible quadratic is $X^2 + X + \\hat1$, and $(X^2 + X + \\hat1)^2 = X^4 + X^2 + \\hat1$. So that candidate is reducible.",
      "Answer: three irreducible quartics, $X^4 + X + \\hat1$, $X^4 + X^3 + \\hat1$, $X^4 + X^3 + X^2 + X + \\hat1$.",
      "! Degree 4 or 5 over a field: irreducible $\\iff$ no roots and not divisible by any irreducible quadratic.",
      "Homework (degree 5 and 6) is worked in the Practice exercises: there are 6 irreducible quintics and 9 irreducible sextics in $\\mathbb{Z}_2[X]$."
    ]
  },
  s10: {
    1: [
      "**Solutions of Test 1.** Exercise 1: $f(x) = -x^2 + 4x + 1$ for $x \\le 1$ and $f(x) = 2x - 2$ for $x > 1$.",
      "- The parabola's vertex is at $x = -\\frac{b}{2a} = 2$, which lies outside $(-\\infty, 1]$. So on $(-\\infty, 1]$ the parabola is still going up: $f$ is increasing there, with $f(1) = 4$.",
      "- **Not injective:** $f(0) = 1$ and $f(\\frac32) = 2 \\cdot \\frac32 - 2 = 1$. Two different inputs, same output.",
      "- **Image:** $f((-\\infty, 1]) = (-\\infty, 4]$ (continuous, increasing, tends to $-\\infty$) and $f((1, \\infty)) = (0, \\infty)$. Their union is all of $\\mathbb{R}$, so $f$ is surjective.",
      "! To find $\\mathrm{Im} f$ of a piecewise function, find the image of each piece and take the union. To disprove injectivity, one pair $x_1 \\neq x_2$ with $f(x_1) = f(x_2)$ is enough."
    ],
    2: [
      "- On $[2, 6]$, $f(x) = 2x - 2$ is continuous and increasing, so $f([2, 6]) = [f(2), f(6)] = [2, 10]$ (the notes stop before the numbers).",
      "**Exercise 2.** On $\\mathbb{R}^2$: $(a, b) \\sim (c, d)$ iff $(a + b)^2 + 2 = (c + d)^2 + 2$.",
      "- Shortcut: with $f(a, b) = (a + b)^2 + 2$, the relation says $f(a, b) = f(c, d)$. Any relation of the form \"same value of $f$\" (the kernel relation $\\sim_f$) is reflexive, symmetric and transitive automatically.",
      "- Class of $(0, 0)$: $(a + b)^2 = 0 \\iff b = -a$, the line $y = -x$.",
      "! $x \\sim_f y \\iff f(x) = f(y)$ is always an equivalence relation; its classes are the nonempty preimages $f^{-1}(\\{c\\})$."
    ],
    3: [
      "- Class of a general $(a, b)$: $(x + y)^2 = (a + b)^2 \\iff x + y = a + b$ or $x + y = -(a + b)$.",
      "- So the class is the union of two parallel lines of slope $-1$: one through $(a, b)$ and its mirror image through $(-a, -b)$. When $a + b = 0$ the two lines coincide (the class of $(0, 0)$).",
      "In the picture the purple half-axis $\\{(0, y) : y \\ge 0\\}$ meets every class exactly once; that is the system of representatives on the next page."
    ],
    4: [
      "- **System of representatives:** a set containing exactly one element of each class. A class is determined by $|a + b| \\ge 0$, and the point $(0, c)$ with $c \\ge 0$ is in the class with $|a + b| = c$. So $S = \\{(0, y) : y \\ge 0\\}$ works, and so does $\\{(x, 0) : x \\ge 0\\}$.",
      "**Exercise 3:** Euclid for $81, 35$: $81 = 2 \\cdot 35 + 11$, $35 = 3 \\cdot 11 + 2$, $11 = 5 \\cdot 2 + 1$. Back-substitution:",
      "$$1 = 11 - 5 \\cdot 2 = 16 \\cdot 11 - 5 \\cdot 35 = 16 \\cdot 81 - 37 \\cdot 35$$",
      "- Reduce mod 81: $16 \\cdot 81 \\equiv 0$, so $-37 \\cdot 35 \\equiv 1$ and $\\widehat{35}^{-1} = -\\widehat{37} = \\widehat{44}$. Check: $35 \\cdot 44 = 1540 = 19 \\cdot 81 + 1$.",
      "! $\\hat a \\in U(\\mathbb{Z}_n) \\iff \\gcd(a, n) = 1$, and the Bezout coefficient of $a$ is the inverse."
    ],
    5: [
      "**Gaussian integers** $\\mathbb{Z}[i] = \\{a + bi : a, b \\in \\mathbb{Z}\\}$. It is a subring of $\\mathbb{C}$ (contains 1, closed under subtraction and multiplication: $(a + bi)(c + di) = (ac - bd) + (ad + bc)i$). Its units are $\\pm 1, \\pm i$: use the norm $N(a + bi) = a^2 + b^2$, which is multiplicative, so a unit has norm 1 (worked in the Practice exercises).",
      "**Product rings.** $A_1 \\times A_2$ with componentwise operations; its identity is $(1, 1)$ and its zero is $(0, 0)$.",
      "Notation: $U(A)$ units (invertible elements), $\\mathrm{Idemp}(A)$ idempotents ($e^2 = e$), $N(A)$ nilpotents ($a^n = 0$ for some $n$), $D(A)$ zero divisors.",
      "- Proof of $U(A_1 \\times A_2) = U(A_1) \\times U(A_2)$, \"$\\supseteq$\": if $a_1, a_2$ have inverses $b_1, b_2$, then $(b_1, b_2)$ is an inverse of $(a_1, a_2)$ (next page).",
      "! Everything in a product ring is computed componentwise, so $U$, $\\mathrm{Idemp}$ and $N$ of a product are the products of the sets."
    ],
    6: [
      "- \"$\\subseteq$\": if $(a_1, a_2)(c_1, c_2) = (1, 1) = (c_1, c_2)(a_1, a_2)$, compare components: $c_1$ inverts $a_1$ and $c_2$ inverts $a_2$.",
      "- Definitions used: $\\mathrm{Idemp}(A) = \\{e : e^2 = e\\}$, $D(A) = \\{a : a x = 0$ for some $x \\neq 0\\}$ (with this definition $0$ itself is a zero divisor, as long as $A \\neq \\{0\\}$).",
      "- **Idempotents:** $(e_1, e_2)^2 = (e_1^2, e_2^2)$ equals $(e_1, e_2)$ iff $e_1^2 = e_1$ and $e_2^2 = e_2$. One chain of $\\iff$ proves both inclusions.",
      "- **Nilpotents,** \"$\\subseteq$\": $(a_1, a_2)^n = (a_1^n, a_2^n) = (0, 0)$ gives $a_1^n = 0$ and $a_2^n = 0$."
    ],
    7: [
      "- Nilpotents, \"$\\supseteq$\": the two elements may need different exponents $n_1, n_2$. Take $N = \\max\\{n_1, n_2\\}$; then $a_1^N = 0$ and $a_2^N = 0$ (higher powers of 0 stay 0), so $(a_1, a_2)^N = (0, 0)$.",
      "**Example $\\mathbb{R} \\times \\mathbb{C}$:**",
      "- $U = \\mathbb{R}^* \\times \\mathbb{C}^*$ (both components nonzero; $^*$ means \"without 0\").",
      "- The non-units are the pairs with a zero component: $(\\{0\\} \\times \\mathbb{C}) \\cup (\\mathbb{R} \\times \\{0\\})$. The notes write $\\mathbb{C} \\setminus U(\\ldots)$; it should be $(\\mathbb{R} \\times \\mathbb{C}) \\setminus U(\\mathbb{R} \\times \\mathbb{C})$. These are exactly the zero divisors: $(0, z)(1, 0) = (0, 0)$.",
      "- $\\mathrm{Idemp} = \\{0, 1\\} \\times \\{0, 1\\}$ (in a field $e^2 = e \\iff e(e - 1) = 0 \\iff e \\in \\{0, 1\\}$), so 4 idempotents.",
      "- $N(\\mathbb{R}) = N(\\mathbb{C}) = \\{0\\}$, so $N(\\mathbb{R} \\times \\mathbb{C}) = \\{(0, 0)\\}$."
    ],
    8: [
      "**Nilpotents in $\\mathbb{Z}_n$.** Claim: $N(\\mathbb{Z}_{12}) = \\{\\hat0, \\hat6\\}$.",
      "- $\\hat6^2 = \\widehat{36} = \\hat0$, so $\\hat6$ is nilpotent.",
      "- $\\hat2$: $\\hat2^k = \\hat0$ would mean $12 \\mid 2^k$, so $3 \\mid 2^k$, impossible. Same for $\\hat3$: $2 \\mid 3^k$ is impossible.",
      "- $\\hat5$ is a unit; a unit is never nilpotent: if $u^k = 0$, multiply by $u^{-1}$ to get $u^{k-1} = 0$, and so on down to $u = 0$.",
      "! $U(A) \\cap N(A) = \\emptyset$ in any nonzero ring. In $\\mathbb{Z}_n$: $\\hat x$ nilpotent $\\iff$ every prime factor of $n$ divides $x$."
    ],
    9: [
      "**General $\\mathbb{Z}_n$.** Write $n = p_1^{\\alpha_1}\\cdots p_t^{\\alpha_t}$. Then $N(\\mathbb{Z}_n)$ is the set of classes of multiples of $p_1 p_2 \\cdots p_t$ (the product of the distinct primes, called the *radical* of $n$).",
      "- \"$\\supseteq$\": raise $a p_1 \\cdots p_t$ to the power $\\alpha = \\max \\alpha_i$; the result is divisible by every $p_i^{\\alpha_i}$, hence by $n$.",
      "- \"$\\subseteq$\" (the notes label this direction \"$\\supseteq$\" too): if $n \\mid x^k$, each prime $p_i \\mid x^k$, so $p_i \\mid x$ (a prime dividing a product divides a factor). Distinct primes dividing $x$ means their product divides $x$.",
      "Example: $n = 12 = 2^2 \\cdot 3$, radical 6, $N(\\mathbb{Z}_{12}) = \\{\\hat0, \\hat6\\}$. $n = 72 = 2^3 3^2$: the multiples of 6."
    ],
    10: [
      "**Proposition:** in a commutative ring, $N(A)$ is an ideal. Check the ideal conditions:",
      "- nonempty: $0 \\in N(A)$;",
      "- absorbs products: if $x^k = 0$ then $(ax)^k = a^k x^k = 0$ (this uses $ax = xa$);",
      "- closed under addition: if $x_1^{k_1} = 0$ and $x_2^{k_2} = 0$, expand $(x_1 + x_2)^k$ by the binomial formula (valid because the ring is commutative). Each term contains $x_1^i x_2^{k - i}$; it vanishes as soon as $i \\ge k_1$ or $k - i \\ge k_2$.",
      "$C_k^i$ is the binomial coefficient $\\binom{k}{i}$. (Closed under negatives: $(-x)^k = \\pm x^k$.)"
    ],
    11: [
      "- With $k = k_1 + k_2$: if $i < k_1$ then $k - i > k_2$, so every term is 0. ($k = k_1 + k_2 - 1$ already works.)",
      "**Nilpotent polynomials.** $f \\in N(A[X]) \\iff$ all coefficients are nilpotent ($A$ commutative).",
      "- \"$\\Leftarrow$\": each monomial $a_i X^i$ is nilpotent ($(a_i X^i)^k = a_i^k X^{ik} = 0$), and a sum of nilpotents is nilpotent because $N(A[X])$ is an ideal. The notes write $a_i X^i \\in N(A)$; it should be $N(A[X])$.",
      "- \"$\\Rightarrow$\" is homework, worked in the Practice exercises (look at the leading coefficient of $f^k$).",
      "- Example in $\\mathbb{Z}_{12}[X]$: $\\hat6X^5 + \\hat6X^2 + \\hat6$ is nilpotent ($\\hat6$ is). $\\hat6X^5 + \\hat1$ is not, it is even a unit: $(\\hat1 + \\hat6X^5)(\\hat1 - \\hat6X^5) = \\hat1 - \\widehat{36}X^{10} = \\hat1$.",
      "! In a commutative ring: $f$ nilpotent $\\iff$ all coefficients nilpotent; $f$ a unit $\\iff$ $a_0$ a unit and the other coefficients nilpotent (Seminar 11)."
    ],
    12: ["This page is blank."]
  },
  s11: {
    1: [
      "**Units of $\\mathbb{Z}[X]$.** Suppose $f g = 1$ (the notes' first line means \"$f \\in U(\\mathbb{Z}[X])$, so there is $g$ with $fg = 1$\").",
      "- The leading term of $fg$ is $a_n b_m X^{n + m}$, and $a_n b_m \\neq 0$ because $\\mathbb{Z}$ has no zero divisors (the notes write $a_n b_n$; it is $a_n b_m$).",
      "- So $\\deg(fg) = n + m = \\deg 1 = 0$, forcing $n = m = 0$: $f$ and $g$ are constants with $a_0 b_0 = 1$, so $f = \\pm 1$.",
      "! If $A$ is an integral domain, $\\deg(fg) = \\deg f + \\deg g$ and $U(A[X]) = U(A)$. For a field $K$: $U(K[X]) = K \\setminus \\{0\\}$, the nonzero constants."
    ],
    2: [
      "**$\\mathbb{Z}_{12}$ is not a domain** ($\\hat3 \\cdot \\hat4 = \\hat0$), so the degree argument breaks and $\\mathbb{Z}_{12}[X]$ has units of positive degree.",
      "- $(\\hat1 + \\hat6X)^2 = \\hat1 + \\widehat{12}X + \\widehat{36}X^2 = \\hat1$: the polynomial $\\hat1 + \\hat6X$ is its own inverse.",
      "**Proposition** ($A$ commutative): $f = a_0 + a_1X + \\ldots + a_nX^n \\in U(A[X]) \\iff a_0 \\in U(A)$ and $a_1, \\ldots, a_n \\in N(A)$.",
      "Here $U(\\mathbb{Z}_{12}) = \\{\\hat1, \\hat5, \\hat7, \\widehat{11}\\}$ and $N(\\mathbb{Z}_{12}) = \\{\\hat0, \\hat6\\}$, so the units of $\\mathbb{Z}_{12}[X]$ are: a unit constant term plus any combination of $\\hat6 X^k$."
    ],
    3: [
      "**Exercise** ($A$ commutative): nilpotent plus unit is a unit.",
      "- If $x^n = 0$: $(1 - x)(1 + x + \\ldots + x^{n-1}) = 1 - x^n = 1$, the finite geometric series. So $1 - x$ is a unit with an explicit inverse.",
      "- $1 + x = 1 - (-x)$ and $-x$ is nilpotent too.",
      "- General unit $u$: factor $u + x = u(1 + u^{-1}x)$. Since $N(A)$ is an ideal, $u^{-1}x$ is nilpotent, so $1 + u^{-1}x$ is a unit, and a product of units is a unit.",
      "! $x$ nilpotent $\\Rightarrow (1 - x)^{-1} = 1 + x + x^2 + \\ldots + x^{n-1}$."
    ],
    4: [
      "- **Proof of \"$\\Leftarrow$\"** of the proposition: $a_1X + \\ldots + a_nX^n$ is nilpotent (its coefficients are, Seminar 10), $a_0$ is a unit of $A[X]$, so $f = a_0 + $ nilpotent is a unit by the exercise. The \"$\\Rightarrow$\" direction is not proved in the notes.",
      "**Zero divisors of $\\mathbb{Z}_n$.** In $\\mathbb{Z}_{12}$: $\\hat0, \\hat2, \\hat3, \\hat4, \\hat6, \\hat8, \\hat9, \\widehat{10}$, e.g. $\\hat2 \\cdot \\hat6 = \\hat0$, $\\hat8 \\cdot \\hat3 = \\widehat{24} = \\hat0$.",
      "- These are exactly the classes not coprime to 12. The exercise proves this in general:",
      "! In $\\mathbb{Z}_n$ every element is either a unit or a zero divisor: $D(\\mathbb{Z}_n) = \\mathbb{Z}_n \\setminus U(\\mathbb{Z}_n) = \\{\\hat x : \\gcd(x, n) \\neq 1\\}$."
    ],
    5: [
      "- **\"$\\supseteq$\":** let $d = \\gcd(x, n) > 1$, $x = d x_1$, $n = d n_1$. Then $x \\cdot n_1 = x_1 \\cdot n$ is a multiple of $n$, so $\\hat x \\cdot \\hat n_1 = \\hat0$, and $\\hat n_1 \\neq \\hat0$ because $1 \\le n_1 < n$. (The notes write $\\frac nd$ for $n_1$ and the symbol $\\vdots\\, n$ for \"is divisible by $n$\".)",
      "- **\"$\\subseteq$\":** a unit cannot be a zero divisor: if $\\hat x\\hat y = \\hat1$ and $\\hat x \\hat z = \\hat0$, multiply by $\\hat y$ to get $\\hat z = \\hat0$.",
      "Example: in $\\mathbb{Z}_{12}$, $\\hat8$: $d = 4$, $n_1 = 3$, and $\\hat8 \\cdot \\hat3 = \\hat0$."
    ],
    6: [
      "**Idempotents of $\\mathbb{Z}_{p^\\alpha}$** ($p$ prime; the notes use $e$ both for the exponent and the element, then switch to $\\alpha$).",
      "- $\\hat e^2 = \\hat e \\iff p^\\alpha \\mid e(e - 1)$.",
      "- $e$ and $e - 1$ are coprime, so $p$ cannot divide both: all of $p^\\alpha$ divides $e$ or all of it divides $e - 1$. That gives $\\hat e = \\hat0$ or $\\hat e = \\hat1$.",
      "**Homework:** if $n$ has $t$ distinct prime factors, $\\mathbb{Z}_n$ has exactly $2^t$ idempotents. Reason (Chinese Remainder Theorem): $\\mathbb{Z}_n \\cong \\mathbb{Z}_{p_1^{\\alpha_1}} \\times \\cdots \\times \\mathbb{Z}_{p_t^{\\alpha_t}}$ and each component of an idempotent is $\\hat0$ or $\\hat1$.",
      "- For $n = 12$ the missing two are $\\hat4$ and $\\hat9 = \\hat1 - \\hat4$: $\\hat4^2 = \\widehat{16} = \\hat4$, $\\hat9^2 = \\widehat{81} = \\hat9$.",
      "! If $e$ is idempotent, so is $1 - e$: $(1 - e)^2 = 1 - 2e + e^2 = 1 - e$."
    ],
    7: [
      "**Ideals of $\\mathbb{Z}$.** Every ideal is $d\\mathbb{Z}$; the ideal generated by several integers is generated by their gcd, and an intersection of ideals is generated by the lcm.",
      "- $(33, 12, 121)\\mathbb{Z} = \\gcd(33, 12, 121)\\mathbb{Z} = 1\\mathbb{Z} = \\mathbb{Z}$.",
      "- $33\\mathbb{Z} \\cap 12\\mathbb{Z} \\cap 121\\mathbb{Z} = 1452\\mathbb{Z}$, with $\\mathrm{lcm} = 2^2 \\cdot 3 \\cdot 11^2 = 1452$ (take each prime with its highest exponent).",
      "**Comaximal ideals:** $I$ and $J$ are comaximal if $I + J = A$, i.e. $1 = i + j$ for some $i \\in I$, $j \\in J$.",
      "! In $\\mathbb{Z}$ and in $K[X]$ ($K$ a field): $(a) + (b) = (\\gcd(a, b))$ and $(a) \\cap (b) = (\\mathrm{lcm}(a, b))$. So $(a), (b)$ are comaximal $\\iff \\gcd(a, b) = 1$."
    ],
    8: [
      "- 1) $\\gcd(X^2 + 1, X^2 + 3X) = 1$ (the notes write $X + 3X$, meaning $X^2 + 3X$): the roots of $X^2 + 3X = X(X + 3)$ are $0, -3$, and neither is a root of $X^2 + 1$. So the ideals are comaximal. Concretely, $(X^2 + 3X) - (X^2 + 1) = 3X - 1$ lies in $I_1 + I_2$, and $\\gcd(3X - 1, X^2 + 1) = 1$.",
      "- 2) $\\gcd(2X, X^2 + 3X) = X$ (up to a constant), so $I_1 + I_2 = (X) \\neq \\mathbb{R}[X]$: not comaximal (the notes write \"not maximal\"; they mean not comaximal).",
      "- **Homework in $\\mathbb{Z}[X]$:** now the gcd trick is not available ($\\mathbb{Z}$ is not a field). The answer is *not* comaximal: $I_1 + I_2$ contains 10 but not 1 (worked in the Practice exercises)."
    ],
    9: [
      "**$A[X]/(X - a) \\simeq A$.** Tool: the **First Isomorphism Theorem** (FIT): for a ring homomorphism $f: A \\to B$, $A/\\mathrm{Ker} f \\simeq \\mathrm{Im} f$.",
      "Strategy: find a surjective homomorphism $A[X] \\to A$ whose kernel is $(X - a)$.",
      "- The **substitution (evaluation) map** $\\varphi(P) = P(a)$ respects sums and products: $(PQ)(a) = P(a)Q(a)$. This needs $A$ commutative (the notes say \"any ring\"; the course works with commutative rings).",
      "! To prove $R/I \\simeq S$: build a surjective ring homomorphism $R \\to S$ with kernel $I$ and apply the FIT."
    ],
    10: [
      "- Surjective: a constant $b$ maps to $b$.",
      "- Kernel: $P(a) = 0 \\iff (X - a) \\mid P$ (Bezout's theorem: the remainder of $P$ divided by $X - a$ is $P(a)$). So $\\mathrm{Ker}\\,\\varphi = (X - a)A[X]$ and the FIT gives $A[X]/(X - a) \\simeq A$.",
      "- Examples: $\\mathbb{Z}[X]/(X - 1) \\simeq \\mathbb{Z}[X]/(X + 1) \\simeq \\mathbb{Z}$.",
      "**Homework** (worked in the Practice exercises): $\\mathbb{R}[X]/(X^2 - 1) \\simeq \\mathbb{R} \\times \\mathbb{R}$ (yes: $P \\mapsto (P(1), P(-1))$), but $\\mathbb{Z}[X]/(X^2 - 1) \\not\\simeq \\mathbb{Z} \\times \\mathbb{Z}$ (count idempotents: 2 against 4)."
    ]
  }
});
