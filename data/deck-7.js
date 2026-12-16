// Typed slides for seminars 9, 10 and 11 (writer 7).
window.HUB_DECK = Object.assign(window.HUB_DECK || {}, {
  s9: {
    1: [
      "# Exercise 1: factoring $X^n - 1$",
      "Decompose the polynomials $f_n = X^n - 1$ as a product of irreducible polynomials in $\\mathbb{Q}[X]$, $\\mathbb{R}[X]$ and $\\mathbb{C}[X]$, for $1 \\le n \\le 6$.",
      "[sol] $n = 1$: $f_1 = X - 1$ is irreducible in $\\mathbb{Q}[X]$, $\\mathbb{R}[X]$, $\\mathbb{C}[X]$.",
      "| $n = 2$: $f_2 = X^2 - 1 = (X - 1)(X + 1)$ is the irreducible decomposition in any of these.",
      "| $n = 3$: $f_3 = X^3 - 1 = (X - 1)(X^2 + X + 1)$ is the irreducible decomposition in $\\mathbb{Q}[X]$ and $\\mathbb{R}[X]$: in $\\mathbb{R}[X]$ because $\\Delta < 0$, and $\\mathbb{Q}[X] \\subseteq \\mathbb{R}[X]$.",
      "| $\\Delta = -3$, so over $\\mathbb{C}$: $X^2 + X + 1 = \\left(X + \\frac{1 - \\sqrt3 i}{2}\\right)\\left(X + \\frac{1 + \\sqrt3 i}{2}\\right)$.",
      "| $$f_3 = (X - 1)\\left(X + \\frac{1 - \\sqrt3 i}{2}\\right)\\left(X + \\frac{1 + \\sqrt3 i}{2}\\right) \\quad \\text{(irreducible decomposition in } \\mathbb{C}[X])$$",
      "~ Corrected: the notes write the second factor as $X - \\frac{1 - \\sqrt3 i}{2}$ and then as $X + \\frac{1 - \\sqrt3 i}{2}$; the roots are $\\frac{-1 \\pm \\sqrt3 i}{2}$, so the factors are $X + \\frac{1 \\mp \\sqrt3 i}{2}$.",
      "@scan 0.70 0.97",
      "The cube roots of unity $1$, $-\\frac12 \\pm \\frac{\\sqrt3}{2} i$ on the unit circle."
    ],
    2: [
      "# $X^4 - 1$ and the roots of unity",
      "[sol] $n = 4$: $f_4 = X^4 - 1 = (X^2 - 1)(X^2 + 1) = (X - 1)(X + 1)(X^2 + 1)$ is the irreducible decomposition in $\\mathbb{Q}[X]$, $\\mathbb{R}[X]$.",
      "| $f_4 = (X - 1)(X + 1)(X - i)(X + i)$ is the irreducible decomposition in $\\mathbb{C}[X]$.",
      "@scan 0.30 0.60",
      "[rem] The roots of $X^n = 1$ in $\\mathbb{C}$ are $\\{1, \\varepsilon, \\varepsilon^2, \\ldots, \\varepsilon^{n-1}\\}$, where",
      "| $$\\varepsilon = \\cos\\frac{2\\pi}{n} + i \\sin\\frac{2\\pi}{n}$$",
      "- $n = 2$: $\\varepsilon = -1$, roots $\\{1, \\varepsilon\\}$.",
      "- $n = 3$: $\\varepsilon = \\cos\\frac{2\\pi}{3} + i\\sin\\frac{2\\pi}{3} = -\\frac12 + \\frac{\\sqrt3}{2} i$, roots $\\{1, \\varepsilon, \\varepsilon^2\\}$, and $\\varepsilon^2 = \\overline{\\varepsilon}$."
    ],
    3: [
      "# $X^6 - 1$ over $\\mathbb{Q}$, $\\mathbb{R}$, $\\mathbb{C}$",
      "- $n = 4$: $\\varepsilon = i$, roots $\\{1, \\varepsilon, \\varepsilon^2, \\varepsilon^3\\} = \\{1, i, -1, -i\\}$.",
      "[sol] $n = 6$:",
      "| $$\\begin{aligned} f_6 = X^6 - 1 &= (X^3 - 1)(X^3 + 1) \\\\ &= (X - 1)(X^2 + X + 1)(X + 1)(X^2 - X + 1) \\end{aligned}$$",
      "| Both quadratics are irreducible in $\\mathbb{R}[X]$ ($\\Delta < 0$), hence also over $\\mathbb{Q}[X]$.",
      "| Over $\\mathbb{C}$:",
      "| $$f_6 = (X - 1)\\left(X + \\tfrac{1 - \\sqrt3 i}{2}\\right)\\left(X + \\tfrac{1 + \\sqrt3 i}{2}\\right)(X + 1)\\left(X - \\tfrac{1 - \\sqrt3 i}{2}\\right)\\left(X - \\tfrac{1 + \\sqrt3 i}{2}\\right)$$",
      "@scan 0.57 0.86",
      "The 6th roots of unity: $\\varepsilon^3 = -1$, $\\varepsilon^4 = \\overline{\\varepsilon^2}$, $\\varepsilon^5 = \\overline{\\varepsilon}$.",
      "$$f_6 = (X - 1)(X - \\varepsilon^2)(X - \\varepsilon^4)(X + 1)(X - \\varepsilon)(X - \\varepsilon^5)$$"
    ],
    4: [
      "# $X^5 - 1$: the substitution $t = X + \\frac1X$",
      "[sol] $n = 5$: $f_5 = X^5 - 1 = (X - 1)(X^4 + X^3 + X^2 + X + 1)$.",
      "@scan 0.19 0.47",
      "| $\\varepsilon = \\cos\\frac{2\\pi}{5} + i\\sin\\frac{2\\pi}{5}$. Solve $X^4 + X^3 + X^2 + X + 1 = 0$:",
      "| $$X^2\\left(X^2 + X + 1 + \\frac1X + \\frac1{X^2}\\right) = 0$$",
      "| $X = 0$ is not a solution, so",
      "| $$X^2 + X + 1 + \\frac1X + \\frac1{X^2} = 0 \\iff X^2 + \\frac1{X^2} + X + \\frac1X + 1 = 0$$",
      "| Put $X + \\frac1X = t$. Then $t^2 = X^2 + 2 \\cdot \\frac1X \\cdot X + \\frac1{X^2} = X^2 + \\frac1{X^2} + 2$, so",
      "| $$X^2 + \\frac1{X^2} = t^2 - 2$$"
    ],
    5: [
      "# $X^5 - 1$: solving for $t$, then for $X$ (continued)",
      "$$t^2 - 2 + t + 1 = 0 \\iff t^2 + t - 1 = 0$$",
      "$\\Delta = 1 + 4 = 5$, so $t_{1,2} = \\frac{-1 \\pm \\sqrt5}{2}$.",
      "$$X + \\frac1X = t \\iff X^2 - tX + 1 = 0, \\quad \\Delta = t^2 - 4, \\quad X = \\frac{t \\pm \\sqrt{t^2 - 4}}{2}$$",
      "For $t_1 = \\frac{-1 - \\sqrt5}{2}$: $t_1^2 = \\frac{6 + 2\\sqrt5}{4} = \\frac{3 + \\sqrt5}{2}$.",
      "$$\\begin{aligned} X_{1,2} &= \\frac{-\\frac{1 + \\sqrt5}{2} \\pm \\sqrt{\\frac{6 + 2\\sqrt5}{4} - 4}}{2} = \\frac{-\\frac{1 + \\sqrt5}{2} \\pm \\frac{\\sqrt{-10 + 2\\sqrt5}}{2}}{2} \\\\ &= \\frac{-1 - \\sqrt5}{4} \\pm i\\,\\frac{\\sqrt{10 - 2\\sqrt5}}{4} = \\varepsilon^2, \\varepsilon^3 \\end{aligned}$$"
    ],
    6: [
      "# $X^5 - 1$: the three decompositions (continued)",
      "For $t_2 = \\frac{-1 + \\sqrt5}{2}$: $t_2^2 = \\frac{6 - 2\\sqrt5}{4}$.",
      "$$\\begin{aligned} X_{3,4} &= \\frac{\\frac{-1 + \\sqrt5}{2} \\pm \\sqrt{\\frac{6 - 2\\sqrt5}{4} - 4}}{2} = \\frac{-1 + \\sqrt5}{4} \\pm \\frac{\\sqrt{-10 - 2\\sqrt5}}{4} \\\\ &= \\frac{-1 + \\sqrt5}{4} \\pm i\\,\\frac{\\sqrt{10 + 2\\sqrt5}}{4} = \\varepsilon, \\varepsilon^4 \\end{aligned}$$",
      "[sol] Irreducible decomposition over $\\mathbb{C}[X]$:",
      "| $$f_5 = X^5 - 1 = (X - 1)(X - \\varepsilon)(X - \\varepsilon^2)(X - \\varepsilon^3)(X - \\varepsilon^4)$$",
      "| Over $\\mathbb{R}[X]$ (pair $\\varepsilon$ with $\\varepsilon^4$ and $\\varepsilon^2$ with $\\varepsilon^3$):",
      "| $$f_5 = (X - 1)\\left(X^2 - \\frac{-1 + \\sqrt5}{2}X + 1\\right)\\left(X^2 - \\frac{-1 - \\sqrt5}{2}X + 1\\right)$$",
      "| Over $\\mathbb{Q}[X]$:",
      "| $$f_5 = (X - 1)(X^4 + X^3 + X^2 + X + 1)$$",
      "[rem] The irreducible decomposition is unique."
    ],
    7: [
      "# Cyclotomic polynomials; irreducibles in $\\mathbb{Z}_2[X]$",
      "[thm] General rule: $\\Phi_d$ = the $d$-th cyclotomic polynomial,",
      "| $$X^n - 1 = \\prod_{d \\mid n} \\Phi_d$$",
      "## Exercise 2: find the irreducible polynomials in $\\mathbb{Z}_2[X]$",
      "[sol] Degree 1: $X$, $X - \\hat1 = X + \\hat1$.",
      "| Degree 2:",
      "| - $X^2 + X + \\hat1$",
      "| - $X^2 + X = X(X + \\hat1)$",
      "| - $X^2 + \\hat1 = X^2 - \\hat1 = (X - \\hat1)(X + \\hat1) = (X + \\hat1)^2$",
      "| - $X^2 = X \\cdot X$",
      "| $f = X^2 + aX + b$, $a, b \\in \\{\\hat0, \\hat1\\}$. $f$ is irreducible in $\\mathbb{Z}_2[X] \\iff f$ has no roots in $\\mathbb{Z}_2$:",
      "| $$\\left.\\begin{aligned} f(\\hat0) &= b \\neq \\hat0 \\\\ f(\\hat1) &= a + b + \\hat1 \\neq \\hat0 \\end{aligned}\\right\\} \\iff b = \\hat1 \\text{ and } a = \\hat1$$",
      "| $f = X^2 + X + \\hat1$ is the only irreducible polynomial of degree 2 in $\\mathbb{Z}_2[X]$."
    ],
    8: [
      "# Irreducibles in $\\mathbb{Z}_2[X]$ of degree 3",
      "$\\mathrm{char}(\\mathbb{Z}_2[X]) = 2$ is prime, so $(X + \\hat1)^2 = X^2 + \\hat1^2 = X^2 + \\hat1$. Also $X^2 + X = X(X + \\hat1)$ and $X^2 = X \\cdot X$.",
      "[sol] Degree 3: $f = X^3 + aX^2 + bX + c$, $a, b, c \\in \\{\\hat0, \\hat1\\}$.",
      "| $f$ is irreducible in $\\mathbb{Z}_2[X] \\iff f$ has no roots in $\\mathbb{Z}_2$:",
      "| $$\\left.\\begin{aligned} f(\\hat0) &= c \\neq \\hat0 \\\\ f(\\hat1) &= a + b + c + \\hat1 \\neq \\hat0 \\end{aligned}\\right\\} \\iff \\begin{cases} c = \\hat1 \\\\ a + b \\neq \\hat0 \\end{cases} \\iff \\begin{cases} c = \\hat1 \\\\ a + b = \\hat1 \\end{cases}$$",
      "| $$f_1 = X^3 + X^2 + \\hat1, \\qquad f_2 = X^3 + X + \\hat1$$",
      "~ Corrected: the notes write $c = \\hat0$; the condition $f(\\hat0) \\neq \\hat0$ gives $c = \\hat1$."
    ],
    9: [
      "# Irreducibles in $\\mathbb{Z}_2[X]$ of degree 4",
      "[sol] Degree 4: $f = X^4 + aX^3 + bX^2 + cX + d$, $a, b, c, d \\in \\{\\hat0, \\hat1\\}$.",
      "| $f$ irreducible in $\\mathbb{Z}_2[X] \\Rightarrow$",
      "| $$\\left.\\begin{aligned} f(\\hat0) &= d \\neq \\hat0 \\\\ f(\\hat1) &= a + b + c + d + \\hat1 \\neq \\hat0 \\end{aligned}\\right\\} \\iff \\begin{cases} d = \\hat1 \\\\ a + b + c = \\hat1 \\end{cases}$$",
      "| $(a, b, c) \\in \\{(\\hat0, \\hat0, \\hat1), (\\hat0, \\hat1, \\hat0), (\\hat1, \\hat0, \\hat0), (\\hat1, \\hat1, \\hat1)\\}$.",
      "| But $(X^2 + X + \\hat1)^2 = X^4 + X^2 + \\hat1$, the case $a = \\hat0$, $b = \\hat1$, $c = \\hat0$, is reducible.",
      "| $f$ irreducible of degree 4 $\\iff$",
      "| $$f \\in \\{X^4 + X + \\hat1,\\ X^4 + X^3 + \\hat1,\\ X^4 + X^3 + X^2 + X + \\hat1\\}$$",
      "[rem] Homework: the same for degree 5 and 6."
    ]
  },
  s10: {
    1: [
      "# Test 1 solutions: exercise 1",
      "1) $f: \\mathbb{R} \\to \\mathbb{R}$,",
      "$$f(x) = \\begin{cases} -x^2 + 4x + 1, & x \\le 1 \\\\ 2x - 2, & x > 1 \\end{cases}$$",
      "[sol] Vertex of the parabola: $x_V = \\frac{-b}{2a} = \\frac{-4}{-2} = 2$, so on $(-\\infty, 1]$ the parabola is increasing, up to $f(1) = 4$.",
      "@scan 0.36 0.70",
      "| $f(0) = f\\left(\\frac32\\right) = 1 \\Rightarrow f$ is not injective.",
      "| $$\\mathrm{Im} f = f((-\\infty, 1]) \\cup f((1, \\infty)) = (-\\infty, 4] \\cup (0, \\infty) = \\mathbb{R}$$"
    ],
    2: [
      "# Test 1: exercise 2, an equivalence relation on $\\mathbb{R}^2$",
      "$f([2, 6]) = [f(2), f(6)]$, because $f$ is increasing and continuous on $[2, 6]$.",
      "2) On $\\mathbb{R}^2$: $(a, b) \\sim (c, d)$ if $(a + b)^2 + 2 = (c + d)^2 + 2$.",
      "[sol] Reflexive, symmetric, transitive ✓. Let $f: \\mathbb{R}^2 \\to \\mathbb{R}$, $f(a, b) = (a + b)^2 + 2$. Then $\\sim$ is $\\sim_f$, which is an equivalence relation.",
      "| $$\\widehat{(0,0)} = \\{(a, b) \\in \\mathbb{R}^2 \\mid (a, b) \\sim (0, 0)\\}$$",
      "| $(a + b)^2 + 2 = 2 \\iff a + b = 0 \\iff b = -a$.",
      "| $$\\widehat{(0,0)} = \\{(a, -a) \\mid a \\in \\mathbb{R}\\}$$"
    ],
    3: [
      "# Test 1: exercise 2, the classes (continued)",
      "[sol] Let $(a, b) \\in \\mathbb{R}^2$.",
      "| $$\\widehat{(a,b)} = \\{(x, y) \\in \\mathbb{R}^2 \\mid (x + y)^2 + 2 = (a + b)^2 + 2\\}$$",
      "| $(x + y)^2 = (a + b)^2 \\iff x + y = \\pm(a + b) \\iff y = -x \\pm (a + b)$.",
      "| $$\\widehat{(a,b)} = \\{(x, -x + (a + b)) \\mid x \\in \\mathbb{R}\\} \\cup \\{(x, -x - (a + b)) \\mid x \\in \\mathbb{R}\\}$$",
      "| So each class is 2 lines.",
      "@scan 0.60 0.99",
      "The class of $(a, b)$: the lines through $(a, b)$ and $(-a, -b)$ with slope $-1$; the class of $(0, 0)$ is the dashed line."
    ],
    4: [
      "# Test 1: exercises 2 and 3",
      "[sol] A system of representatives:",
      "| $$S = \\{(0, y) \\mid y \\in \\mathbb{R}_+\\} \\quad \\text{or} \\quad \\{(x, 0) \\mid x \\ge 0\\}$$",
      "3) $a = 81$, $b = 35$: find $u, v$ with $u \\cdot a + v \\cdot b = \\gcd(a, b)$; is $\\widehat{35} \\in U(\\mathbb{Z}_{81})$?",
      "[sol] $$81 = 2 \\cdot 35 + 11, \\quad 35 = 3 \\cdot 11 + 2, \\quad 11 = 5 \\cdot 2 + 1$$",
      "| $\\gcd = 1$, $(u, v) = (16, -37)$.",
      "| $\\widehat{35} \\in U(\\mathbb{Z}_{81})$: yes, because $\\gcd(35, 81) = 1$.",
      "| $16 \\cdot 81 - 37 \\cdot 35 = 1$; modulo 81: $\\hat0 - \\widehat{37} \\cdot \\widehat{35} = \\hat1$, so",
      "| $$\\widehat{35}^{-1} = -\\widehat{37} = \\widehat{44}$$"
    ],
    5: [
      "# Gaussian integers; units of a product ring",
      "$\\mathbb{Z}[i] = \\{a + bi \\mid a, b \\in \\mathbb{Z}\\}$.",
      "1. $\\mathbb{Z}[i]$ is a subring of $\\mathbb{C}$.",
      "2. $U(\\mathbb{Z}[i]) = \\{\\pm 1, \\pm i\\}$ (solved at the whiteboard).",
      "## Exercise: if $A_1, A_2$ are rings, show that",
      "1. $U(A_1 \\times A_2) = U(A_1) \\times U(A_2)$",
      "2. $\\mathrm{Idemp}(A_1 \\times A_2) = \\mathrm{Idemp}(A_1) \\times \\mathrm{Idemp}(A_2)$",
      "3. $N(A_1 \\times A_2) = N(A_1) \\times N(A_2)$",
      "5. Example: $D(\\mathbb{R} \\times \\mathbb{C}) = ?$",
      "[proof] 1) \"$\\supseteq$\": say $(a_1, a_2) \\in U(A_1) \\times U(A_2)$.",
      "| $a_1 \\in U(A_1) \\Rightarrow \\exists b_1 \\in A_1$ with $a_1 b_1 = b_1 a_1 = 1_{A_1}$.",
      "| $a_2 \\in U(A_2) \\Rightarrow \\exists b_2 \\in A_2$ with $a_2 b_2 = b_2 a_2 = 1_{A_2}$."
    ],
    6: [
      "# Units, idempotents, nilpotents of $A_1 \\times A_2$ (continued)",
      "[proof] $(a_1, a_2)(b_1, b_2) = (a_1 b_1, a_2 b_2) = (1, 1)$ and $(b_1, b_2)(a_1, a_2) = (b_1 a_1, b_2 a_2) = (1, 1)$.",
      "| \"$\\subseteq$\": let $(a_1, a_2) \\in U(A_1 \\times A_2) \\Rightarrow \\exists (c_1, c_2) \\in A_1 \\times A_2$ such that $(a_1, a_2)(c_1, c_2) = (1, 1) = (c_1, c_2)(a_1, a_2)$:",
      "| $a_1 c_1 = 1 = c_1 a_1$ and $a_2 c_2 = 1 = c_2 a_2$, so $a_1 \\in U(A_1)$, $a_2 \\in U(A_2)$.",
      "[def] $\\mathrm{Idemp}(A) = \\{e \\in A : e^2 = e\\}$, $D(A) = \\{a \\in A : \\exists\\, x \\neq 0 \\text{ in } A,\\ a x = 0\\}$.",
      "[proof] 2) Idempotent elements:",
      "| $$(e_1, e_2) \\in \\mathrm{Idemp}(A_1 \\times A_2) \\iff (e_1, e_2)^2 = (e_1, e_2) \\iff (e_1^2, e_2^2) = (e_1, e_2) \\iff e_1^2 = e_1 \\text{ and } e_2^2 = e_2$$",
      "[def] Nilpotent elements: $N(A) = \\{a \\in A \\mid \\exists n \\in \\mathbb{N},\\ a^n = 0\\}$.",
      "[proof] 3) \"$\\subseteq$\": say $(a_1, a_2) \\in N(A_1 \\times A_2) \\Rightarrow \\exists n \\in \\mathbb{N}$, $(a_1, a_2)^n = (0, 0)$",
      "| $\\Rightarrow (a_1^n, a_2^n) = (0, 0) \\Rightarrow a_1^n = 0$ and $a_2^n = 0$."
    ],
    7: [
      "# Nilpotents of a product; the ring $\\mathbb{R} \\times \\mathbb{C}$ (continued)",
      "[proof] \"$\\supseteq$\": $a_1 \\in N(A_1) \\Rightarrow \\exists n_1 \\in \\mathbb{N}$, $a_1^{n_1} = 0$; $a_2 \\in N(A_2) \\Rightarrow \\exists n_2 \\in \\mathbb{N}$, $a_2^{n_2} = 0$.",
      "| Let $N = \\max\\{n_1, n_2\\}$. Then $(a_1, a_2)^N = (0, 0) \\Rightarrow (a_1, a_2) \\in N(A_1 \\times A_2)$.",
      "[sol] 5) $U(\\mathbb{R} \\times \\mathbb{C}) = U(\\mathbb{R}) \\times U(\\mathbb{C}) = \\mathbb{R}^* \\times \\mathbb{C}^*$.",
      "| $$(\\mathbb{R} \\times \\mathbb{C}) \\setminus U(\\mathbb{R} \\times \\mathbb{C}) = \\{(z_1, z_2) \\in \\mathbb{R} \\times \\mathbb{C} \\mid z_1 = 0 \\text{ or } z_2 = 0\\} = (\\{0\\} \\times \\mathbb{C}) \\cup (\\mathbb{R} \\times \\{0\\})$$",
      "| $\\mathrm{Idemp}(\\mathbb{R} \\times \\mathbb{C}) = ?$ Solve $e^2 = e$ in $\\mathbb{R}$: $e \\in \\{0, 1\\}$; $e^2 = e$ in $\\mathbb{C}$: $e \\in \\{0, 1\\}$.",
      "| $$\\mathrm{Idemp}(\\mathbb{R} \\times \\mathbb{C}) = \\mathrm{Idemp}(\\mathbb{R}) \\times \\mathrm{Idemp}(\\mathbb{C}) = \\{0, 1\\} \\times \\{0, 1\\}$$",
      "| $N(\\mathbb{R}) = \\{0\\}$: solve $x^n = 0$.",
      "~ Corrected: the notes write $\\mathbb{C} \\setminus U(\\mathbb{R} \\times \\mathbb{C})$; the complement is taken in $\\mathbb{R} \\times \\mathbb{C}$."
    ],
    8: [
      "# Nilpotent elements of $\\mathbb{Z}_{12}$",
      "In $(\\mathbb{Z}_n, +, \\cdot)$: $U(\\mathbb{Z}_n) = \\{\\hat x \\in \\mathbb{Z}_n \\mid \\gcd(x, n) = 1\\}$. $N(\\mathbb{Z}_n) = ?$",
      "[ex] $N(\\mathbb{Z}_{12}) \\overset{?}{=} \\{\\hat0, \\hat6\\}$",
      "| - $\\hat2^k = \\hat0$ in $\\mathbb{Z}_{12}$: $12 \\mid 2^k \\Rightarrow 3 \\cdot 2^2 \\mid 2^k \\Rightarrow 3 \\mid 2^k$, false $\\Rightarrow \\hat2 \\notin N(\\mathbb{Z}_{12})$.",
      "| - $\\hat3^k = \\hat0 \\Rightarrow 12 \\mid 3^k \\Rightarrow 2 \\mid 3^k$, false $\\Rightarrow \\hat3 \\notin N(\\mathbb{Z}_{12})$.",
      "| - If $\\hat5^k = \\hat0$ and $\\hat5$ is invertible $\\Rightarrow \\hat5^{k-1} = \\hat0 \\Rightarrow \\ldots \\Rightarrow \\hat5 = \\hat0$, false.",
      "| $$U(\\mathbb{Z}_{12}) \\cap N(\\mathbb{Z}_{12}) = \\emptyset$$",
      "| $$\\hat6^2 = \\widehat{36} = \\hat0$$"
    ],
    9: [
      "# Nilpotent elements of $\\mathbb{Z}_n$",
      "Let $n = p_1^{\\alpha_1} p_2^{\\alpha_2} \\cdots p_t^{\\alpha_t}$, with $p_1, \\ldots, p_t$ distinct primes and $\\alpha_1, \\ldots, \\alpha_t \\in \\mathbb{N}^*$.",
      "[thm] $$N(\\mathbb{Z}_n) = \\{\\widehat{a p_1 p_2 \\cdots p_t} \\mid a \\in \\mathbb{Z}\\}$$",
      "[proof] \"$\\supseteq$\": let $\\alpha = \\max\\{\\alpha_1, \\ldots, \\alpha_t\\}$. Then",
      "| $$\\left(\\widehat{a p_1 p_2 \\cdots p_t}\\right)^\\alpha = \\hat a^\\alpha \\cdot \\widehat{p_1^\\alpha p_2^\\alpha \\cdots p_t^\\alpha} = \\hat0, \\quad \\text{since } n \\mid p_1^\\alpha p_2^\\alpha \\cdots p_t^\\alpha$$",
      "| \"$\\subseteq$\": let $\\hat x \\in N(\\mathbb{Z}_n)$, so $\\exists k \\in \\mathbb{N}^*$ with $\\hat x^k = \\hat0$, i.e. $n \\mid x^k$.",
      "| $p_i \\mid n \\mid x^k$ and $p_i$ is prime $\\Rightarrow p_i \\mid x$ for all $i = \\overline{1,t} \\Rightarrow p_1 p_2 \\cdots p_t \\mid x$, so $x = a \\cdot p_1 p_2 \\cdots p_t$ for some $a \\in \\mathbb{Z}$.",
      "~ Corrected: the notes label both directions \"$\\supseteq$\"; the second is \"$\\subseteq$\"."
    ],
    10: [
      "# $N(A)$ is an ideal",
      "[thm] Proposition: if $A$ is a commutative ring, then $N(A)$ is an ideal in $A$.",
      "[proof] $0 \\in N(A) \\Rightarrow N(A) \\neq \\emptyset$.",
      "| $a \\in A$ and $x \\in N(A) \\Rightarrow \\exists k \\in \\mathbb{N}$, $x^k = 0$. Since $A$ is commutative, $(a \\cdot x)^k = a^k \\cdot x^k = 0 \\Rightarrow a x \\in N(A)$.",
      "| Let $x_1, x_2 \\in N(A)$; check $x_1 + x_2 \\in N(A)$. $\\exists k_1 \\in \\mathbb{N}$, $x_1^{k_1} = 0$ and $\\exists k_2 \\in \\mathbb{N}$, $x_2^{k_2} = 0$. Then",
      "| $$(x_1 + x_2)^k = x_1^k + C_k^1 x_1^{k-1} x_2 + C_k^2 x_1^{k-2} x_2^2 + \\ldots + x_2^k$$",
      "| The general term contains $x_1^i \\cdot x_2^{k-i}$. Want: $i \\ge k_1$ or $k - i \\ge k_2$, for all $i = \\overline{0,k}$."
    ],
    11: [
      "# Nilpotent polynomials",
      "[proof] Take $k = k_1 + k_2 \\Rightarrow (x_1 + x_2)^k = 0 \\Rightarrow x_1 + x_2 \\in N(A)$. $\\blacksquare$",
      "[thm] Proposition: let $A$ be a commutative ring and $f = a_n X^n + a_{n-1} X^{n-1} + \\ldots + a_1 X + a_0 \\in A[X]$. Then",
      "| $$f \\in N(A[X]) \\iff a_0, a_1, \\ldots, a_n \\in N(A)$$",
      "[proof] \"$\\Leftarrow$\": $a_i \\in N(A) \\Rightarrow \\exists k$, $a_i^k = 0$, so $(a_i X^i)^k = 0$ in $A[X] \\Rightarrow a_i X^i \\in N(A[X])$.",
      "| $f$ is a sum of nilpotent monomials $\\Rightarrow f \\in N(A[X])$.",
      "| \"$\\Rightarrow$\": homework.",
      "[ex] In $\\mathbb{Z}_{12}[X]$: $\\hat6 X^5 + \\hat6 X^2 + \\hat6 \\in N(\\mathbb{Z}_{12}[X])$.",
      "| $\\hat6 X^5 + \\hat1 \\notin N(\\mathbb{Z}_{12}[X])$; in fact, it is invertible in $\\mathbb{Z}_{12}[X]$.",
      "~ Corrected: the notes write $a_i X^i \\in N(A)$ and $\\hat6X^5 + \\hat6X^2 + \\hat6 \\in N(\\mathbb{Z}_{12})$; both should be in $N$ of the polynomial ring."
    ],
    12: ["# (blank page)"]
  },
  s11: {
    1: [
      "# Units of $\\mathbb{Z}[X]$ and $K[X]$",
      "[ex] $U(\\mathbb{Z}[X]) = ?$",
      "[sol] $f \\in U(\\mathbb{Z}[X]) \\Rightarrow \\exists g \\in \\mathbb{Z}[X]$ such that $f \\cdot g = 1$.",
      "| $f = a_n X^n + \\ldots$ (smaller degree terms), $a_n \\neq 0$; $g = b_m X^m + \\ldots$, $b_m \\neq 0$.",
      "| $$f \\cdot g = a_n b_m X^{n+m} + \\text{smaller terms}$$",
      "| $a_n, b_m \\in \\mathbb{Z}^* \\Rightarrow a_n b_m \\neq 0$; together with $f \\cdot g = 1$: $n + m = 0 \\Rightarrow n = m = 0 \\Rightarrow f, g$ are constant polynomials.",
      "| $$a_0 b_0 = 1 \\Rightarrow a_0 = \\pm 1 \\Rightarrow U(\\mathbb{Z}[X]) = \\{\\pm 1\\} = U(\\mathbb{Z})$$",
      "[rem] Also, for $K$ a field: $U(K[X]) = U(K) = K \\setminus \\{0\\}$."
    ],
    2: [
      "# Units of $\\mathbb{Z}_{12}[X]$",
      "[ex] $U(\\mathbb{Z}_{12}[X]) = ?$",
      "| $U(\\mathbb{Z}_{12}) = \\{\\hat1, \\hat5, \\hat7, \\widehat{11}\\}$, with $\\hat7 = -\\hat5$, $\\widehat{11} = -\\hat1$.",
      "| $\\hat3 \\cdot \\hat4 = \\hat0$ with $\\hat3, \\hat4 \\neq \\hat0$ ($\\mathbb{Z}_{12}$ has zero divisors).",
      "| $f = \\hat1 + \\hat6X \\in \\mathbb{Z}_{12}[X]$:",
      "| $$(\\hat1 + \\hat6X)^2 = \\hat1 + \\hat2 \\cdot \\hat6 X + \\widehat{36} X^2 = \\hat1 \\qquad (\\widehat{12} = \\hat0,\\ \\widehat{36} = \\hat0)$$",
      "| $\\Rightarrow f \\cdot f = \\hat1 \\Rightarrow f \\in U(\\mathbb{Z}_{12}[X])$ and $f^{-1} = f$: an invertible polynomial of degree 1.",
      "[thm] Proposition: let $A$ be a commutative ring and $f = a_n X^n + a_{n-1} X^{n-1} + \\ldots + a_1 X + a_0 \\in A[X]$. Then",
      "| $$f \\in U(A[X]) \\iff a_0 \\in U(A) \\text{ and } a_1, a_2, \\ldots, a_n \\in N(A)$$"
    ],
    3: [
      "# Exercise: nilpotent plus unit",
      "Let $A$ be a commutative ring.",
      "1. If $x \\in N(A)$, then $1 \\pm x \\in U(A)$.",
      "2. If $u \\in U(A)$ and $x \\in N(A)$, then $u + x \\in U(A)$.",
      "[proof] 1) Let $x \\in N(A) \\Rightarrow \\exists n \\in \\mathbb{N}$, $x^n = 0$. Write",
      "| $$1 = 1^n - x^n = (1 - x)(1 + x + x^2 + \\ldots + x^{n-1}) \\Rightarrow 1 - x \\in U(A)$$",
      "| Write $1 + x = 1 - (-x)$; $x \\in N(A) \\Rightarrow -x \\in N(A)$, so $1 + x \\in U(A)$.",
      "[proof] 2) $u + x = u(1 + u^{-1} x)$. $x \\in N(A)$, an ideal in $A$ $\\Rightarrow u^{-1} x \\in N(A) \\Rightarrow 1 + u^{-1} x \\in U(A)$; with $u \\in U(A)$ this gives $u + x \\in U(A)$."
    ],
    4: [
      "# Invertible polynomials; zero divisors of $\\mathbb{Z}_n$",
      "[proof] Proposition, \"$\\Leftarrow$\": assume $a_0 \\in U(A)$ and $a_1, a_2, \\ldots, a_n \\in N(A)$. Then $a_1 X, a_2 X^2, \\ldots, a_n X^n \\in N(A[X])$, so",
      "| $a_1 X + a_2 X^2 + \\ldots + a_n X^n \\in N(A[X])$, and $a_0 \\in U(A) \\Rightarrow a_0 \\in U(A[X])$; by the exercise, $f \\in U(A[X])$.",
      "[def] $D(\\mathbb{Z}_n)$ = the zero divisors of $\\mathbb{Z}_n$.",
      "[ex] $D(\\mathbb{Z}_{12}) = \\{\\hat0, \\hat2, \\hat3, \\hat4, \\hat6, \\hat8, \\hat9, \\widehat{10}\\}$:",
      "| $\\hat0 \\cdot \\hat1 = \\hat0$, $\\hat2 \\cdot \\hat6 = \\hat0$, $\\hat3 \\cdot \\hat4 = \\hat0$, $\\hat8 \\cdot \\hat3 = \\widehat{24} = \\hat0$ ($\\hat8 = -\\hat4$).",
      "[thm] Exercise: $D(\\mathbb{Z}_n) = \\{\\hat x \\in \\mathbb{Z}_n \\mid \\gcd(x, n) \\neq 1\\}$, i.e. $D(\\mathbb{Z}_n) = \\mathbb{Z}_n \\setminus U(\\mathbb{Z}_n)$.",
      "[proof] Let $\\hat x \\in \\mathbb{Z}_n$ with $\\gcd(x, n) = d > 1$.",
      "| If $\\hat x = \\hat0$, then $\\hat x \\in D(\\mathbb{Z}_n)$ ✓.",
      "| Assume $\\hat x \\neq \\hat0$, i.e. $n \\nmid x$."
    ],
    5: [
      "# Zero divisors of $\\mathbb{Z}_n$ (continued)",
      "[proof] Without loss of generality, $1 \\le x < n$. Write $x = d \\cdot x_1$, $n = d \\cdot n_1$ with $\\gcd(x_1, n_1) = 1$; then",
      "| $$1 \\le x_1 = \\frac{x}{d} < n_1 = \\frac{n}{d} < n$$",
      "| $x \\cdot \\frac{n}{d} = x_1 \\cdot n$ is divisible by $n$ $\\Rightarrow \\hat x \\cdot \\widehat{\\left(\\tfrac nd\\right)} = \\hat0$ in $\\mathbb{Z}_n$, with both factors $\\neq \\hat0$ $\\Rightarrow \\hat x \\in D(\\mathbb{Z}_n)$.",
      "| Conversely, let $\\hat x \\in D(\\mathbb{Z}_n)$. If $\\gcd(x, n) = 1$, then $\\hat x \\in U(\\mathbb{Z}_n)$: $\\exists \\hat y \\in \\mathbb{Z}_n$ with $\\hat x \\cdot \\hat y = \\hat1$.",
      "| $\\exists \\hat z \\neq \\hat0$ in $\\mathbb{Z}_n$ with $\\hat x \\cdot \\hat z = \\hat0 \\Rightarrow \\hat y \\hat x \\hat z = \\hat1 \\cdot \\hat z = \\hat0$, so $\\hat z = \\hat0$: contradiction.",
      "| Hence $\\gcd(x, n) \\neq 1$. $\\blacksquare$"
    ],
    6: [
      "# Idempotents of $\\mathbb{Z}_{p^\\alpha}$",
      "[thm] Exercise: if $p$ is prime and $\\alpha \\ge 1$, then the only idempotents in $\\mathbb{Z}_{p^\\alpha}$ are $\\hat0, \\hat1$.",
      "[proof] By definition, $\\hat e$ is idempotent in $\\mathbb{Z}_{p^\\alpha}$ $\\iff \\hat e^2 = \\hat e \\iff \\widehat{e^2 - e} = \\hat0 \\iff p^\\alpha \\mid e^2 - e$.",
      "| $$\\left.\\begin{aligned} &p^\\alpha \\mid e^2 - e = e(e - 1) \\\\ &\\gcd(e, e - 1) = 1 \\end{aligned}\\right\\} \\Rightarrow p^\\alpha \\mid e \\text{ or } p^\\alpha \\mid e - 1$$",
      "| So $\\hat e = \\hat0$, or $\\widehat{e - 1} = \\hat0 \\Rightarrow \\hat e = \\hat1$.",
      "[rem] Homework: prove that if $n = p_1^{\\alpha_1} p_2^{\\alpha_2} \\cdots p_t^{\\alpha_t}$ with $p_1, \\ldots, p_t$ distinct primes and $\\alpha_1, \\ldots, \\alpha_t > 0$, then $\\mathbb{Z}_n$ has $2^t$ idempotents.",
      "| $n = 12 = 2^2 \\cdot 3$, $t = 2$: $\\mathbb{Z}_{12}$ has 4 idempotents: $\\hat0, \\hat1, ?, \\hat1 - ?$",
      "~ The notes write the exponent as $e$ in the statement, the same letter as the element; it is $\\alpha$ here."
    ],
    7: [
      "# Generators of ideals; comaximal ideals",
      "[ex] Find the generator of the ideal $I = (33, 12, 121)\\mathbb{Z}$ in the ring $\\mathbb{Z}$.",
      "[sol] $$I = [\\gcd(33, 12, 121)]\\mathbb{Z} = (1) = \\mathbb{Z}$$",
      "| $33 = 3 \\cdot 11$, $12 = 2^2 \\cdot 3$, $121 = 11^2$.",
      "| $$(33)\\mathbb{Z} \\cap (12)\\mathbb{Z} \\cap (121)\\mathbb{Z} = (1452)\\mathbb{Z}, \\qquad \\mathrm{lcm}(33, 12, 121) = 3 \\cdot 2^2 \\cdot 11^2 = 12 \\cdot 121 = 1452$$",
      "[ex] In the polynomial ring $\\mathbb{R}[X]$ decide if the ideals $I_1$ and $I_2$ are comaximal:",
      "| 1. $I_1 = (X^2 + 1)\\mathbb{R}[X]$, $I_2 = (X^2 + 3X)\\mathbb{R}[X]$",
      "| 2. $I_1 = (2X)\\mathbb{R}[X]$, $I_2 = (X^2 + 3X)\\mathbb{R}[X]$"
    ],
    8: [
      "# Comaximal ideals in $\\mathbb{R}[X]$ (solution)",
      "[sol] 1) $\\mathbb{R}$ is a field $\\Rightarrow$",
      "| $$I_1 + I_2 = [\\gcd(X^2 + 1, X^2 + 3X)]\\mathbb{R}[X] = \\mathbb{R}[X]$$",
      "| So $I_1$ and $I_2$ are comaximal ideals.",
      "[sol] 2) $\\mathbb{R}$ is a field $\\Rightarrow$",
      "| $$I_1 + I_2 = (\\gcd(2X, X^2 + 3X))\\mathbb{R}[X] = (X)\\mathbb{R}[X] \\neq \\mathbb{R}[X]$$",
      "| So $I_1$ and $I_2$ are not comaximal.",
      "~ Corrected: the notes write $\\gcd(X^2 + 1, X + 3X)$ and \"not maximal\"; meant $X^2 + 3X$ and \"not comaximal\".",
      "[rem] Homework: in the polynomial ring $\\mathbb{Z}[X]$, decide if the ideals $I_1 = (X^2 + 1)\\mathbb{Z}[X]$ and $I_2 = (X^2 + 3X)\\mathbb{Z}[X]$ are comaximal or not."
    ],
    9: [
      "# $A[X]/(X - a) \\simeq A$",
      "[thm] Let $A$ be a (commutative) ring and $a \\in A$. Then there is a ring isomorphism",
      "| $$A[X]/(X - a) \\simeq A$$",
      "[thm] First Isomorphism Theorem (FIT): for a ring homomorphism $f: A \\to B$,",
      "| $$A / \\mathrm{Ker} f \\simeq \\mathrm{Im} f$$",
      "[proof] I need a ring homomorphism $\\varphi: A[X] \\to A$ with $\\varphi$ surjective and $\\mathrm{Ker}\\,\\varphi = (X - a)A[X]$.",
      "| Let $\\varphi: A[X] \\to A$, $X \\mapsto a$, i.e. $\\varphi(P(X)) = P(a)$, a substitution map.",
      "| This is always a ring homomorphism, and $\\varphi$ is surjective."
    ],
    10: [
      "# $A[X]/(X - a) \\simeq A$ (continued)",
      "[proof] Let $b \\in A$: $\\varphi(b) = b \\Rightarrow \\varphi$ is surjective.",
      "| $$\\mathrm{Ker}\\,\\varphi = \\{P(X) \\in A[X] : P(a) = 0\\} = (X - a)A[X]$$",
      "| since $P(a) = 0 \\iff X - a \\mid P$ (Bezout).",
      "| By the FIT, $A[X]/\\mathrm{Ker}\\,\\varphi \\simeq \\mathrm{Im}\\,\\varphi$, i.e. $A[X]/(X - a) \\simeq A$ as rings. $\\blacksquare$",
      "[ex] $\\mathbb{Z}[X]/(X - 1) \\simeq \\mathbb{Z}$; also $\\mathbb{Z}[X]/(X + 1) \\simeq \\mathbb{Z}$; in general $\\mathbb{Z} \\simeq \\mathbb{Z}[X]/(X - a)$ for all $a \\in \\mathbb{Z}$.",
      "[rem] Homework:",
      "| $$\\mathbb{R}[X]/(X^2 - 1) \\overset{?}{\\simeq} \\mathbb{R} \\times \\mathbb{R}, \\qquad \\mathbb{Z}[X]/(X^2 - 1) \\overset{?}{\\simeq} \\mathbb{Z} \\times \\mathbb{Z}$$"
    ]
  }
});
