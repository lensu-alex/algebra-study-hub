// Typed slides for seminars 7, 8 and tutoring 2.
window.HUB_DECK = Object.assign(window.HUB_DECK || {}, {
  s7: {
    1: [
      "# Exercise 1: remainders of a degree 100 polynomial",
      "Let $f(X) = 5X^{100} - 4X^{50} + 13X^8 + 9X + 31 \\in \\mathbb{R}[X]$. Find the remainder of $f$ when divided by:",
      "1. $g_1 = X - 1$",
      "2. $g_2 = 3X + 1$",
      "3. $g_3 = X^2 - 1$",
      "4. $g_4 = (X + 1)^2$",
      "5. Homework: $g_5 = (X^2 - 1)(X + 1)^2$",
      "[sol] 1) The remainder is $f(1)$:",
      "| $$f(1) = 5 - 4 + 13 + 9 + 31 = 1 + 13 + 40 = 54$$",
      "[sol] 2) $g_2 = 3X + 1$. Write $f(X) = (3X + 1) \\cdot d(X) + r$ with $\\deg r < \\deg g_2 = 1$, so $r$ is a constant.",
      "| $$f\\left(-\\tfrac{1}{3}\\right) = 0 + r$$"
    ],
    2: [
      "# Exercise 1: remainders by $X^2 - 1$ and $(X+1)^2$",
      "[sol] 3) $f(X) = (X + 1)(X - 1) \\cdot d(X) + r(X)$, $\\deg r < 2$, so $r(X) = aX + b$ with $a, b \\in \\mathbb{R}$.",
      "| $f(1) = 54 = a + b$",
      "| $f(-1) = 5 - 4 + 13 - 9 + 31 = 1 + 4 + 31 = 36 = -a + b$",
      "| $$\\begin{cases} a + b = 54 \\\\ -a + b = 36 \\end{cases} \\quad \\text{(add)}$$",
      "| $2b = 90 \\iff b = 45 \\iff a = 54 - 45 = 9$",
      "| $$r(X) = 9X + 45$$",
      "~ Corrected: the notes write $f(-1) = a - b$ (then use $-a + b$) and the final answer as $9X + 54$; with $b = 45$ the remainder is $9X + 45$.",
      "[sol] 4) $f(X) = (X + 1)^2 \\cdot d(X) + r(X)$, $\\deg r < 2$, $r(X) = aX + b$.",
      "| $f(-1) = 36$"
    ]
    ,
    3: [
      "# Exercise 1: remainder by $(X+1)^2$ (continued)",
      "Differentiate $f$:",
      "$$\\begin{aligned} f'(X) &= 5 \\cdot 100 X^{99} - 4 \\cdot 50 X^{49} + 13 \\cdot 8 X^7 + 9 \\\\ &= 500X^{99} - 200X^{49} + 104X^7 + 9 \\end{aligned}$$",
      "Differentiate $f(X) = (X+1)^2 d(X) + aX + b$:",
      "$$f'(X) = 2(X + 1) \\cdot d(X) + (X + 1)^2 \\cdot d'(X) + a$$",
      "$$\\left.\\begin{aligned} f'(-1) &= -395 = a \\\\ f(-1) &= -a + b \\end{aligned}\\right\\} \\Rightarrow 395 + b = 36 \\iff b = -359$$",
      "So the remainder is $r(X) = -395X - 359$."
    ],
    4: [
      "# Rational root theorem",
      "Let $f(X) = a_n X^n + a_{n-1} X^{n-1} + \\ldots + a_1 X + a_0 \\in \\mathbb{Z}[X]$, $a_n \\neq 0$.",
      "[thm] Rational roots:",
      "| 1. If $c \\in \\mathbb{Z}$ is a root of $f$, then $c \\mid a_0$.",
      "| 2. If $\\frac{u}{v}$, with $u, v \\in \\mathbb{Z}$, $v \\neq 0$, $\\gcd(u, v) = 1$, is a root of $f$, then $u \\mid a_0$ and $v \\mid a_n$.",
      "[proof] of 2): $f\\left(\\frac{u}{v}\\right) = 0$:",
      "| $$a_n \\left(\\frac{u}{v}\\right)^n + a_{n-1} \\left(\\frac{u}{v}\\right)^{n-1} + \\ldots + a_1 \\frac{u}{v} + a_0 = 0 \\quad \\Big| \\cdot v^n$$",
      "| $$a_n u^n + a_{n-1} u^{n-1} v + a_{n-2} u^{n-2} v^2 + \\ldots + a_1 u v^{n-1} + a_0 v^n = 0$$",
      "| - $v$ divides every term except the first, and $v \\mid 0$, so $v \\mid a_n u^n$. Since $\\gcd(u, v) = 1$: $v \\mid a_n$.",
      "| - $u$ divides every term except the last, and $u \\mid 0$, so $u \\mid a_0 v^n$. Since $\\gcd(u, v) = 1$: $u \\mid a_0$. $\\blacksquare$"
    ],
    5: [
      "# Exercise 2: factoring with Horner's scheme",
      "Write $f_1(X) = X^4 + 6X^3 - 22X + 15$ (homework: $f_2(X) = 6X^4 - X^3 - 40X^2 - 31X - 6$) as a product of polynomials of degree 1 in $\\mathbb{R}[X]$, if possible.",
      "[sol] Horner's scheme for $f_1$:",
      "| $$\\begin{array}{c|ccccc} & X^4 & X^3 & X^2 & X^1 & X^0 \\\\ & 1 & 6 & 0 & -22 & 15 \\\\ \\hline 1 & 1 & 7 & 7 & -15 & 0 \\\\ 1 & 1 & 8 & 15 & 0 & \\end{array}$$",
      "| $$\\begin{aligned} f_1(X) &= (X - 1)(X^3 + 7X^2 + 7X - 15) \\\\ f_1(X) &= (X - 1)^2 (X^2 + 8X + 15) \\\\ &= (X - 1)^2 (X + 3)(X + 5) \\end{aligned}$$",
      "~ Corrected: the notes write the quadratic factor as $X^2 + 8X + 15X$; it is $X^2 + 8X + 15$."
    ]
  },
  s8: {
    1: [
      "# Exercise 1: a cubic with given remainders",
      "Describe the polynomials $f \\in \\mathbb{R}[X]$ of degree $\\le 3$ such that the remainder when divided by $X + 1$ is $3$ and the remainder when divided by $(X - 2)^2$ is $X + 4$.",
      "[sol] $f = aX^3 + bX^2 + cX + d$, with $a, b, c, d \\in \\mathbb{R}$.",
      "| $f = (X + 1) \\cdot q_1 + 3$:",
      "| $$f(-1) = 3 \\iff -a + b - c + d = 3$$",
      "| $f = (X - 2)^2 \\cdot q_2 + X + 4$:",
      "| $$f(2) = 6 \\iff 8a + 4b + 2c + d = 6$$"
    ],
    2: [
      "# Exercise 1: derivative condition and Gaussian elimination",
      "$$\\begin{aligned} f' &= (X - 2)\\left[2 q_2 + (X - 2) q_2'\\right] + 1 \\\\ &= 3aX^2 + 2bX + c \\end{aligned}$$",
      "$$f'(2) = 1 \\iff 12a + 4b + c = 1$$",
      "$$\\begin{cases} -a + b - c + d = 3 \\\\ 8a + 4b + 2c + d = 6 \\\\ 12a + 4b + c = 1 \\end{cases} \\quad \\begin{aligned} E_2 &\\to E_2 + 8E_1 \\\\ E_3 &\\to E_3 + 12E_1 \\end{aligned}$$",
      "$$\\iff \\begin{cases} -a + b - c + d = 3 \\\\ 12b - 6c + 9d = 30 \\\\ 16b - 11c + 12d = 37 \\end{cases} \\quad E_3 \\to E_3 - \\tfrac{16}{12} E_2$$",
      "$$\\iff \\begin{cases} -a + b - c + d = 3 \\\\ 12b - 6c + 9d = 30 \\\\ -3c = -3 \\end{cases}$$"
    ],
    3: [
      "# Exercise 1: the family of solutions",
      "$$\\begin{cases} c = 1 \\\\ 12b - 6 + 9d = 30 \\\\ -a + b - 1 + d = 3 \\end{cases} \\iff \\begin{cases} c = 1 \\\\ 12b + 9d = 36 \\\\ -a + b + d = 4 \\end{cases}$$",
      "$$\\iff \\begin{cases} c = 1 \\\\ 4b + 3d = 12 \\\\ -a + b + d = 4 \\end{cases} \\iff \\begin{cases} c = 1 \\\\ d = t, \\ t \\in \\mathbb{R} \\\\ b = 3 - \\frac{3}{4}t \\\\ a = -4 + 3 - \\frac{3}{4}t + t = -1 + \\frac{1}{4}t \\end{cases}$$",
      "$$f = \\left(-1 + \\tfrac{1}{4}t\\right) X^3 + \\left(3 - \\tfrac{3}{4}t\\right) X^2 + X + t, \\quad t \\in \\mathbb{R}$$"
    ],
    4: [
      "# Exercise 2: gcd of polynomials by Euclid's algorithm",
      "Let $f = X^5 - 2X^4 + 3X - 1$, $g = X^3 + X + 2$, $f, g \\in \\mathbb{R}[X]$. Find $\\gcd(f, g)$ with Euclid's algorithm.",
      "[sol] Divide $f$ by $g$:",
      "| $$\\begin{array}{l} \\phantom{-}X^5 - 2X^4 + 0X^3 + 0X^2 + 3X - 1 \\\\ \\underline{-X^5 \\phantom{- 2X^4} - X^3 - 2X^2} \\\\ \\phantom{-X^5} - 2X^4 - X^3 - 2X^2 + 3X - 1 \\\\ \\phantom{-X^5} \\underline{+ 2X^4 \\phantom{- X^3} + 2X^2 + 4X} \\\\ \\phantom{-X^5 - 2X^4} - X^3 \\phantom{- 2X^2} + 7X - 1 \\\\ \\phantom{-X^5 - 2X^4} \\underline{+ X^3 \\phantom{- 2X^2} + X + 2} \\\\ \\phantom{-X^5 - 2X^4 - X^3 - 2X^2} 8X + 1 \\quad \\text{STOP} \\end{array}$$",
      "| Quotient $X^2 - 2X - 1$:",
      "| $$f = \\underbrace{(X^2 - 2X - 1)}_{\\text{quotient}} \\cdot g + \\underbrace{8X + 1}_{\\text{remainder}}$$",
      "| Divide $g$ by $8X + 1$; quotient $\\frac{1}{8}X^2 - \\frac{1}{64}X + \\frac{65}{512}$:",
      "| $$\\begin{array}{l} \\phantom{-}X^3 + 0 \\cdot X^2 + X + 2 \\\\ \\underline{-X^3 - \\frac{1}{8}X^2} \\\\ \\phantom{-X^3} - \\frac{1}{8}X^2 + X + 2 \\\\ \\phantom{-X^3} \\underline{+ \\frac{1}{8}X^2 + \\frac{1}{64}X} \\\\ \\phantom{-X^3 - \\frac{1}{8}X^2} \\frac{65}{64}X + 2 \\\\ \\phantom{-X^3 - \\frac{1}{8}X^2} \\underline{-\\frac{65}{64}X - \\frac{65}{512}} \\end{array}$$"
    ],
    5: [
      "# Exercise 2: $f$ and $g$ are coprime",
      "Remainder of the second division: $\\frac{959}{512}$.",
      "$$g = (8X + 1)\\left(\\tfrac{1}{8}X^2 - \\tfrac{1}{64}X + \\tfrac{65}{512}\\right) + \\tfrac{959}{512}$$",
      "$$8X + 1 = \\tfrac{959}{512} \\cdot (\\ldots) + 0 \\quad \\text{STOP}$$",
      "$$\\gcd(f, g) = \\tfrac{959}{512} \\sim 1$$",
      "$\\Rightarrow$ $f$ and $g$ are **coprime** polynomials.",
      "[rem] Homework: find all $u, v \\in K[X]$ such that $u \\cdot f + v \\cdot g = \\gcd(f, g)$."
    ],
    6: [
      "# Exercise 2, another method: irreducible factors",
      "Decompose $f$ and $g$ into irreducible factors.",
      "$$g(-1) = (-1)^3 - 1 + 2 = 0 \\Rightarrow (X + 1) \\mid g$$",
      "Horner's scheme for $g$ with $-1$:",
      "$$\\begin{array}{c|cccc} & 1 & 0 & 1 & 2 \\\\ \\hline -1 & 1 & -1 & 2 & 0 \\end{array}$$",
      "$$g = (X + 1)(X^2 - X + 2)$$",
      "$X^2 - X + 2$ is irreducible in $\\mathbb{R}[X]$: $\\Delta = 1 - 4 \\cdot 2 = 1 - 8 = -7 < 0 \\iff x_{1,2} \\notin \\mathbb{R}$.",
      "$$\\begin{aligned} f(-1) &= (-1)^5 - 2 \\cdot (-1)^4 + 3 \\cdot (-1) - 1 \\\\ &= -1 - 2 - 3 - 1 = -7 \\neq 0 \\iff (X + 1) \\nmid f \\end{aligned}$$"
    ],
    7: [
      "# Exercise 2: dividing $f$ by $X^2 - X + 2$",
      "$$\\begin{array}{l} \\phantom{-}X^5 - 2X^4 + 0X^3 + 0X^2 + 3X - 1 \\\\ \\underline{-X^5 + X^4 - 2X^3} \\\\ \\phantom{-X^5} - X^4 - 2X^3 + 0X^2 + 3X - 1 \\\\ \\phantom{-X^5} \\underline{+ X^4 - X^3 + 2X^2} \\\\ \\phantom{-X^5 - X^4} - 3X^3 + 2X^2 + 3X - 1 \\\\ \\phantom{-X^5 - X^4} \\underline{+ 3X^3 - 3X^2 + 6X} \\\\ \\phantom{-X^5 - X^4 - 3X^3} - X^2 + 9X - 1 \\\\ \\phantom{-X^5 - X^4 - 3X^3} \\underline{+ X^2 - X + 2} \\\\ \\phantom{-X^5 - X^4 - 3X^3 - X^2} 8X + 1 \\end{array}$$",
      "Quotient: $X^3 - X^2 - 3X - 1$.",
      "$$r = 8X + 1 \\neq 0 \\Rightarrow (X^2 - X + 2) \\nmid f$$",
      "$\\Rightarrow$ $f, g$ are coprime.",
      "~ Corrected: the notes write the remainder as $8X - 1$; $(-X^2 + 9X - 1) + (X^2 - X + 2) = 8X + 1$. Either way it is nonzero."
    ],
    8: [
      "# Exercise 3: $X^4 + 3X^3 - 5$ is irreducible in $\\mathbb{Q}[X]$",
      "Prove that $f(X) = X^4 + 3X^3 - 5$ is irreducible in $\\mathbb{Q}[X]$.",
      "[sol] **Factor of degree 1:** $X - a \\mid f$, $a \\in \\mathbb{Q}$ $\\Rightarrow f(a) = 0$, $a = \\frac{u}{v}$, $\\gcd(u, v) = 1$, so $u \\mid -5$ and $v \\mid 1$.",
      "| $f(\\pm 1), f(\\pm 5)$ are odd, so $\\neq 0$: no factor of degree 1.",
      "| If $f$ had a factor of degree 3, it would have a factor of degree 1: false.",
      "| If $f$ is reducible in $\\mathbb{Q}[X]$, then it is a product of 2 irreducible factors of degree 2 in $\\mathbb{Q}[X]$.",
      "| $$\\left.\\begin{aligned} &f = f_1 \\cdot f_2, \\ f_1, f_2 \\in \\mathbb{Q}[X] \\\\ &\\gcd(\\text{coefficients of } f) = 1 \\end{aligned}\\right\\} \\Rightarrow \\text{you can find such } f_1, f_2 \\in \\mathbb{Z}[X]$$"
    ],
    9: [
      "# Exercise 3: identifying coefficients",
      "$f = (aX^2 + bX + c)(dX^2 + eX + f)$, where $a, b, c, d, e, f \\in \\mathbb{Z}$:",
      "$$\\begin{aligned} f = \\ & adX^4 + aeX^3 + afX^2 \\\\ &+ bdX^3 + beX^2 + bfX \\\\ &+ cdX^2 + ceX + cf \\end{aligned}$$",
      "Identify the coefficients of the 2 polynomials:",
      "$$\\begin{cases} 1 = ad \\\\ 3 = ae + bd \\\\ 0 = af + be + cd \\\\ 0 = bf + ce \\\\ -5 = cf \\end{cases}$$",
      "$\\Rightarrow a = d = 1$ or $a = d = -1$. It is enough to do the case $a = d = 1$, since $f = f_1 f_2 = (-f_1) \\cdot (-f_2)$:",
      "$$\\begin{cases} 3 = e + b \\\\ 0 = f + be + c \\\\ 0 = bf + ce \\\\ -5 = cf \\end{cases}$$"
    ],
    10: [
      "# Exercise 3: the cases for $(c, f)$",
      "- I: $c = 1$, $f = -5$",
      "- II: $c = -1$, $f = 5$",
      "- III: $c = 5$, $f = -1$",
      "- IV: $c = -5$, $f = 1$",
      "## Case I",
      "$$\\begin{cases} e + b = 3 \\\\ -5 + be + 1 = 0 \\iff be = 4 \\\\ 0 = -5b + e \\iff e = 5b \\end{cases} \\Rightarrow 5b^2 = 4$$",
      "Impossible, because $b \\in \\mathbb{Z}$.",
      "~ Corrected: the notes write $5 + be + 1 = 0$ (and \"because $a, b \\in \\mathbb{Z}$\"); with $f = -5$ it is $-5 + be + 1 = 0$, which gives the same $be = 4$.",
      "## Case II",
      "$$\\begin{cases} e + b = 3 \\\\ 5 + be - 1 = 0 \\iff be = -4 \\\\ 5b - e = 0 \\end{cases}$$",
      "$e$ and $b$ are the roots of $z^2 - 3z - 4 = 0$: $z_{1,2} = \\frac{3 \\pm 5}{2} \\in \\{4, -1\\}$. Not good for $5b - e = 0$."
    ]
  },
  t2: {
    1: [
      "# Problem 1: $145u + 56v = 1$",
      "Solve $145u + 56v = 1$ in integers.",
      "[sol] Euclid's algorithm:",
      "| $$\\begin{aligned} 145 &= 56 \\cdot 2 + 33 \\\\ 56 &= 33 \\cdot 1 + 23 \\\\ 33 &= 23 \\cdot 1 + 10 \\\\ 23 &= 10 \\cdot 2 + 3 \\\\ 10 &= 3 \\cdot 3 + \\boxed{1} \\\\ 3 &= 3 \\cdot 1 + 0 \\end{aligned}$$",
      "| $\\gcd(145, 56) = 1$.",
      "| Back-substitution:",
      "| $$\\begin{aligned} 1 &= 10 - 3 \\cdot 3 \\\\ &= 10 - 3 \\cdot (23 - 2 \\cdot 10) \\\\ &= 7 \\cdot 10 - 3 \\cdot 23 \\\\ &= 7 \\cdot (33 - 23) - 3 \\cdot 23 \\end{aligned}$$"
    ],
    2: [
      "# Problem 1: $145u + 56v = 1$ (continued)",
      "$$\\begin{aligned} &= 7 \\cdot 33 - 10 \\cdot 23 \\\\ &= 7 \\cdot 33 - 10 \\cdot (56 - 33) \\\\ &= 17 \\cdot 33 - 10 \\cdot 56 \\\\ &= 17 \\cdot (145 - 2 \\cdot 56) - 10 \\cdot 56 \\\\ &= 17 \\cdot 145 - 44 \\cdot 56 \\end{aligned}$$",
      "$u_0 = 17$, $v_0 = -44$.",
      "Subtract the two equations:",
      "$$\\begin{aligned} 145u + 56v &= 1 \\\\ 145 \\cdot 17 - 56 \\cdot 44 &= 1 \\end{aligned}$$",
      "$$\\begin{aligned} 145(u - 17) + 56(v + 44) &= 0 \\\\ 145(u - 17) &= -56(v + 44) \\end{aligned}$$",
      "$56 \\mid 145(u - 17)$, so $56 \\mid (u - 17) \\Rightarrow u = 56k + 17$.",
      "Similarly, $v = -145k - 44$.",
      "~ Corrected: the notes write $145(u - 17) + 56(v + 44) = 1$; subtracting the two equations gives $= 0$."
    ],
    3: [
      "# Problem 2: a piecewise function",
      "Answer to problem 1:",
      "$$\\{(u, v) \\in \\mathbb{Z} \\times \\mathbb{Z} \\mid 145u + 56v = 1\\} = \\{(56k + 17, -145k - 44) \\mid k \\in \\mathbb{Z}\\}$$",
      "## Problem 2",
      "$f : \\mathbb{R} \\to \\mathbb{R}$,",
      "$$f(x) = \\begin{cases} x^2 - 4x + 3, & x > 1 \\\\ -x + 5, & x \\le 1 \\end{cases} \\qquad f(x) = \\begin{cases} (x - 2)^2 - 1, & x > 1 \\\\ -x + 5, & x \\le 1 \\end{cases}$$",
      "a) Is $f$ injective? Is $f$ surjective?",
      "[rem] Reminder: $f$ is injective $\\iff$ for all $x_1, x_2 \\in \\mathbb{R}$, $x_1 \\neq x_2 \\Rightarrow f(x_1) \\neq f(x_2)$.",
      "~ Corrected: the notes write \"$\\forall x_1 = x_2$\"; injectivity starts from $x_1 \\neq x_2$.",
      "$x^2 - 4x + 3 = 0$: $\\Delta = 16 - 4 \\cdot 3 = 4$. Vertex $V\\left(-\\frac{b}{2a}, \\frac{-\\Delta}{4a}\\right) = V(2, -1)$."
    ],
    4: [
      "# Problem 2 a): the graph",
      "$$x_{1,2} = \\frac{4 \\pm 2}{2} \\in \\{1, 3\\}$$",
      "$f(1) = -1 + 5 = 4$, $f(0) = 0 + 5 = 5$.",
      "@scan 0.29 0.73",
      "Sketch of the graph: the parabola piece for $x > 1$ with vertex $(2, -1)$, and the value 5 marked on the $y$-axis (from $f(0) = 5$, on the line $-x + 5$).",
      "From the graph: $f$ is not injective, nor surjective ($\\operatorname{Im} f \\neq \\mathbb{R}$)."
    ],
    5: [
      "# Problem 2 b): image and preimage",
      "b) $f((-1, 4)) = ?$ and $f^{-1}((-1, 5)) = ?$",
      "## Image of $(-1, 4)$",
      "$f(-1) = -(-1) + 5 = 6$, $f(1) = -1 + 5 = 4$ $\\Rightarrow [4, 6)$",
      "$f(4) = 4^2 - 4 \\cdot 4 + 3 = 3$ $\\Rightarrow [-1, 3)$",
      "$$\\Rightarrow f((-1, 4)) = [-1, 3) \\cup [4, 6)$$",
      "~ Corrected: the notes write $(-1, 3] \\cup [4, 6]$. The ends $-1$ and $4$ of the domain are excluded, so $6$ and $3$ are not reached, while the minimum $-1$ is reached at $x = 2$.",
      "## Preimage of $(-1, 5)$",
      "$x^2 - 4x + 3 = 5 \\iff x^2 - 4x - 2 = 0$, $\\Delta = 16 + 8 = 24$:",
      "$$x_{1,2} = \\frac{4 \\pm 2\\sqrt{6}}{2}: \\quad x_1 = 2 + \\sqrt{6}, \\ x_2 = 2 - \\sqrt{6}$$",
      "$-x + 5 = -1 \\iff x = 6 \\not\\le 1$",
      "$-x + 5 = 5 \\iff x = 0 \\Rightarrow (0, 1]$"
    ],
    6: [
      "# Problem 3: a relation on $\\mathbb{R}^* \\times \\mathbb{R}^*$",
      "$$f^{-1}((-1, 5)) = (0, 2) \\cup (2, 2 + \\sqrt{6}) = (0, 2 + \\sqrt{6}) \\setminus \\{2\\}$$",
      "## Problem 3",
      "On $\\mathbb{R}^* \\times \\mathbb{R}^*$: $(x, y) \\sim (a, b) \\iff x \\cdot a > 0$ and $y \\cdot b > 0$.",
      "a) Show that $\\sim$ is an equivalence relation.",
      "[proof] **R (reflexive):** for all $(x, y) \\in \\mathbb{R}^* \\times \\mathbb{R}^*$:",
      "| $(x, y) \\sim (x, y) \\iff x \\cdot x > 0$ and $y \\cdot y > 0 \\iff x^2 > 0$ and $y^2 > 0$, true because $(x, y) \\in (\\mathbb{R}^*)^2$.",
      "| **S (symmetric):** for all $(x, y), (a, b) \\in \\mathbb{R}^* \\times \\mathbb{R}^*$ with $(x, y) \\sim (a, b)$:",
      "| $xa > 0$ and $yb > 0 \\iff ax > 0$ and $by > 0 \\iff (a, b) \\sim (x, y)$."
    ],
    7: [
      "# Problem 3 a): transitivity",
      "[proof] **T (transitive):** for all $(x, y), (a, b), (m, n) \\in \\mathbb{R}^* \\times \\mathbb{R}^*$ with",
      "| $(x, y) \\sim (a, b) \\Rightarrow xa > 0$, $yb > 0$",
      "| $(a, b) \\sim (m, n) \\Rightarrow am > 0$, $bn > 0$",
      "| Multiply: $x a^2 m > 0$, $y b^2 n > 0$; and $a^2 > 0$, $b^2 > 0$ since $a, b \\in \\mathbb{R}^*$.",
      "| $\\iff xm > 0$, $yn > 0 \\iff (x, y) \\sim (m, n)$.",
      "R, S, T $\\Rightarrow$ $\\sim$ is an **equivalence relation**.",
      "~ Corrected: the notes write $yb > 0$ in the conclusion (meant $yn > 0$) and \"relation of symmetry\" at the end (meant equivalence relation)."
    ],
    8: [
      "# Problem 3 b), c): a class and a system of representatives",
      "b) $[(-1, 5)]$: let $(a, b) \\in \\mathbb{R}^* \\times \\mathbb{R}^*$.",
      "$(-1, 5) \\sim (a, b) \\iff -1 \\cdot a > 0$ and $5b > 0 \\Rightarrow a < 0$ and $b > 0$",
      "$$\\Rightarrow [(-1, 5)] = \\{(a, b) \\mid a \\in (-\\infty, 0), \\ b \\in (0, +\\infty)\\}$$",
      "c) System of representatives. The classes are the four open quadrants:",
      "@scan 0.40 0.88",
      "- $(0, \\infty) \\times (0, \\infty)$ and $(-\\infty, 0) \\times (0, +\\infty)$ (upper half)",
      "- $(-\\infty, 0) \\times (-\\infty, 0)$ and $(0, \\infty) \\times (-\\infty, 0)$ (lower half)",
      "$$S = \\{(1, 1), (-1, 1), (1, -1), (-1, -1)\\}$$"
    ],
    9: [
      "# Problem 4: the relation $x \\sim_f y \\iff f(x) = f(y)$",
      "On $\\mathbb{R}$: $x \\sim y \\iff (x^2 + 2x + 5)^2 = (y^2 + 2y + 5)^2$, i.e. $x \\sim_f y \\iff f(x) = f(y)$,",
      "where $f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = (x^2 + 2x + 5)^2$.",
      "[proof] a) **R:** $x \\sim x$, since $f(x) = f(x)$.",
      "| **S:** $x \\sim y \\iff f(x) = f(y) \\iff f(y) = f(x) \\iff y \\sim x$.",
      "| **T:** $x \\sim y \\iff f(x) = f(y)$ and $y \\sim z \\iff f(y) = f(z)$; together $\\Rightarrow f(x) = f(z) \\iff x \\sim z$.",
      "c) System of representatives $S$: $S = \\operatorname{Im}(f) = [16, +\\infty)$ (universal property).",
      "$\\min(x^2 + 2x + 5) = \\frac{-\\Delta}{4a}$, attained at $-\\frac{b}{2a}$:",
      "$$x^2 + 2x + 5 = \\underbrace{(x + 1)^2}_{\\ge 0} + 4 \\ge 4$$"
    ],
    10: [
      "# Problem 4 d): the quotient set",
      "d) $\\mathbb{R}/_\\sim \\simeq [16, +\\infty)$ (always, by the universal property); $\\simeq$ means: there is a bijection.",
      "$$F : \\mathbb{R}/_\\sim \\to [16, +\\infty), \\quad F(\\hat{x}) = f(x)$$",
      "$F$ must be bijective and well defined.",
      "[def] Well defined: $F$ is well defined $\\iff F(\\hat{x}) = F(\\hat{y})$ whenever $x \\sim y$.",
      "[def] Quotient set: $\\mathbb{R}/_\\sim$ is the quotient set, the set of equivalence classes."
    ],
    11: [
      "# Seminar exercise: $17^{200} \\bmod 29$",
      "Find $17^{200} \\bmod 29$.",
      "[thm] 1) Fermat's little theorem: $a^{p-1} \\equiv 1 \\pmod p$ if $\\gcd(a, p) = 1$ ($p$ prime).",
      "[thm] 2) Euler's theorem: $a^{\\varphi(n)} \\equiv 1 \\pmod n$ if $\\gcd(a, n) = 1$.",
      "[def] $\\varphi(n)$: how many numbers $< n$ are coprime with $n$.",
      "[ex] $n = 6$: $1, 5$, so $\\varphi(6) = 2$.",
      "- $\\varphi(p) = p - 1$ for $p$ prime.",
      "- $n = p_1^{e_1} \\cdot p_2^{e_2} \\cdots p_k^{e_k}$:",
      "$$\\varphi(n) = n\\left(1 - \\frac{1}{p_1}\\right)\\left(1 - \\frac{1}{p_2}\\right) \\cdots \\left(1 - \\frac{1}{p_k}\\right)$$",
      "~ Corrected: the notes write $1 - \\frac{1}{e_i}$; the formula uses the primes $p_i$, not the exponents."
    ],
    12: [
      "# $17^{200} \\bmod 29$: two methods",
      "## I) Fast exponentiation",
      "$$\\begin{aligned} 17^{200} &= 17^{100} \\cdot 17^{100} \\\\ 17^{100} &= 17^{50} \\cdot 17^{50} \\\\ 17^{50} &= 17^{25} \\cdot 17^{25} \\\\ 17^{25} &= 17 \\cdot 17^{24} \\\\ 17^{24} &= 17^{12} \\cdot 17^{12} \\\\ 17^{12} &= 17^{6} \\cdot 17^{6} \\\\ 17^{6} &= 17^{3} \\cdot 17^{3} \\end{aligned}$$",
      "## II) Apply Fermat / Euler",
      "Fermat: $a^{p-1} \\equiv 1 \\pmod p$ with $a = 17$, $p = 29$:",
      "$$17^{28} \\equiv 1 \\pmod{29}$$",
      "$$200 = 7 \\cdot 28 + 4$$",
      "$$17^{200} = 17^{7 \\cdot 28 + 4} = 17^{7 \\cdot 28} \\cdot 17^4 \\pmod{29}$$"
    ],
    13: [
      "# $17^{200} \\bmod 29$ (continued); powers of 774",
      "$$\\begin{aligned} &= (17^{28})^7 \\cdot 17^4 \\\\ &= 1 \\cdot 17^4 \\\\ &= 17^4 \\end{aligned}$$",
      "## Original exercise",
      "Find the remainder of $N = 774^{248}$ divided by 7.",
      "$774^{148} \\bmod 7$",
      "~ The notes switch the exponent from 248 to 148 here; the computation on the next page uses 148.",
      "## Modified exercise",
      "Find the remainder of $N = 774^{248}$ divided by 35.",
      "$a^{p-1} \\equiv 1 \\pmod p$ does not work, because 35 is not prime."
    ],
    14: [
      "# Euler: $774^{148} \\bmod 35$",
      "Euler: $a^{\\varphi(n)} \\equiv 1 \\pmod n$ if $\\gcd(a, n) = 1$.",
      "$35 = 5^1 \\cdot 7^1$:",
      "$$\\varphi(35) = 35\\left(1 - \\tfrac{1}{5}\\right)\\left(1 - \\tfrac{1}{7}\\right) = 35 \\cdot \\tfrac{4}{5} \\cdot \\tfrac{6}{7} = 24$$",
      "$$774^{24} \\equiv 1 \\pmod{35}$$",
      "$$148 = k \\cdot 24 + r = 6 \\cdot 24 + 4$$",
      "$$\\begin{aligned} 774^{6 \\cdot 24 + 4} &= 774^{6 \\cdot 24} \\cdot 774^4 \\\\ &= (774^{24})^6 \\cdot 774^4 \\\\ &= 1^6 \\cdot 774^4 \\\\ &= 774^4 \\end{aligned}$$",
      "$774 \\equiv 4 \\pmod{35}$, so this is $4^4 = 256 \\bmod 35$."
    ],
    15: [
      "# Test problem: $f(A_1 \\cup A_2) = f(A_1) \\cup f(A_2)$",
      "[rem] Homework: $123^{321} \\bmod 7$.",
      "## Test exercise (series 13)",
      "$f : A \\to B$; $A_1, A_2 \\subseteq A$. Show that $f(A_1 \\cup A_2) = f(A_1) \\cup f(A_2)$.",
      "[sol] Double inclusion. For sets $A, B$:",
      "| $$A \\subseteq B \\text{ and } B \\subseteq A \\Rightarrow A = B$$",
      "| I) $f(A_1 \\cup A_2) \\subseteq f(A_1) \\cup f(A_2)$",
      "[rem] In general, to show $A \\subseteq B$: pick an arbitrary $x$ in $A$ and show that $x \\in B$."
    ],
    16: [
      "# Test problem: the two inclusions",
      "[proof] I) Let $y \\in f(A_1 \\cup A_2)$:",
      "| $y = f(x)$ with $x \\in A_1 \\cup A_2$ $\\Rightarrow x \\in A_1$ or $x \\in A_2$",
      "| $\\Rightarrow \\underbrace{f(x)}_{y} \\in f(A_1)$ or $\\underbrace{f(x)}_{y} \\in f(A_2)$",
      "| $\\Rightarrow y \\in f(A_1)$ or $y \\in f(A_2)$",
      "| $\\Rightarrow y \\in f(A_1) \\cup f(A_2)$",
      "| $$\\Rightarrow f(A_1 \\cup A_2) \\subseteq f(A_1) \\cup f(A_2) \\quad (1)$$",
      "[proof] II) $f(A_1) \\cup f(A_2) \\subseteq f(A_1 \\cup A_2)$",
      "| Let $y \\in f(A_1) \\cup f(A_2)$ $\\Rightarrow$ $y = f(x)$ for some $x \\in A_1$ or some $x \\in A_2$.",
      "~ Corrected: the notes write $f^{-1}(y) = x$; $f$ need not be invertible, the step is \"$y = f(x)$ for some $x$ in $A_1$ or $A_2$\"."
    ],
    17: [
      "# Test problem: second inclusion (continued)",
      "[proof] $\\Rightarrow y \\in f(A_1)$ or $y \\in f(A_2)$",
      "| $\\Rightarrow x \\in A_1$ or $x \\in A_2$ (with $y = f(x)$)",
      "| $\\Rightarrow x \\in A_1 \\cup A_2$",
      "| $\\Rightarrow \\underbrace{f(x)}_{y} \\in f(A_1 \\cup A_2)$",
      "| $$\\Rightarrow f(A_1) \\cup f(A_2) \\subseteq f(A_1 \\cup A_2) \\quad (2)$$",
      "~ Corrected: the notes label (2) as $f(A_1 \\cup A_2) \\subseteq f(A_1) \\cup f(A_2)$; what is proved here is the reverse inclusion.",
      "$$(1), (2) \\Rightarrow f(A_1) \\cup f(A_2) = f(A_1 \\cup A_2)$$"
    ]
  }
});
