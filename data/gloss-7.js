// Writer 7: glossary for seminars 9, 10 and 11.
window.HUB_GLOSS = (window.HUB_GLOSS || []).concat([
  ["root of unity|roots of unity", "n-th root of unity", "A complex number $z$ with $z^n = 1$. They are $\\varepsilon^k$, $k = 0, \\ldots, n-1$, with $\\varepsilon = \\cos\\frac{2\\pi}{n} + i\\sin\\frac{2\\pi}{n}$: the vertices of a regular $n$-gon on the unit circle."],
  ["cyclotomic polynomial|Phi_d", "$\\Phi_d$, the $d$-th cyclotomic polynomial", "The product of $(X - \\zeta)$ over the roots of unity of order exactly $d$. $X^n - 1 = \\prod_{d \\mid n} \\Phi_d$; e.g. $\\Phi_3 = X^2 + X + 1$, $\\Phi_6 = X^2 - X + 1$.", "n"],
  ["irreducible decomposition", "factorization into irreducibles", "Writing a polynomial as a product of irreducible polynomials over a given field. It depends on the field ($X^2 + 1$ is irreducible over $\\mathbb{R}$, not over $\\mathbb{C}$) and is unique up to order and constants."],
  ["palindromic polynomial|reciprocal polynomial", "palindromic (reciprocal) polynomial", "Coefficients read the same both ways, like $X^4 + X^3 + X^2 + X + 1$. For degree 4: divide by $X^2$ and substitute $t = X + \\frac1X$."],
  ["complex conjugate|conjugate", "$\\overline{z}$", "For $z = a + bi$, $\\overline{z} = a - bi$. Non-real roots of a real polynomial come in conjugate pairs."],
  ["characteristic|char", "$\\mathrm{char}(A)$", "The least $n \\ge 1$ with $n \\cdot 1 = 0$ in $A$ (0 if there is none). In characteristic 2, $(a + b)^2 = a^2 + b^2$."],
  ["Gaussian integers|Z[i]", "$\\mathbb{Z}[i]$", "$\\{a + bi : a, b \\in \\mathbb{Z}\\}$, a subring of $\\mathbb{C}$. Its units are $\\pm 1, \\pm i$ (the elements of norm $a^2 + b^2 = 1$).", "n"],
  ["norm", "$N(a + bi) = a^2 + b^2$", "On $\\mathbb{Z}[i]$: multiplicative, $N(zw) = N(z)N(w)$; a unit has norm 1."],
  ["product ring|direct product", "$A_1 \\times A_2$", "Pairs $(a_1, a_2)$ with componentwise addition and multiplication; identity $(1, 1)$. $U$, $\\mathrm{Idemp}$ and $N$ of a product are the products of the sets."],
  ["unit|invertible element|U(A)", "$U(A)$, the units of $A$", "Elements $a$ with some $b$ such that $ab = ba = 1$. $U(\\mathbb{Z}) = \\{\\pm 1\\}$, $U(\\mathbb{Z}_n) = \\{\\hat x : \\gcd(x, n) = 1\\}$."],
  ["idempotent|Idemp", "$\\mathrm{Idemp}(A)$", "Elements with $e^2 = e$. Always $0$ and $1$; in $\\mathbb{Z}_{12}$ also $\\hat4$ and $\\hat9$. If $e$ is idempotent, so is $1 - e$."],
  ["nilpotent|N(A)|nilradical", "$N(A)$, the nilpotent elements", "Elements with $a^n = 0$ for some $n \\ge 1$. In a commutative ring they form an ideal (the nilradical). $N(\\mathbb{Z}_{12}) = \\{\\hat0, \\hat6\\}$."],
  ["zero divisor|D(A)", "$D(A)$, the zero divisors", "Elements $a$ with $ax = 0$ for some $x \\neq 0$. In $\\mathbb{Z}_n$ every element is a unit or a zero divisor: $D(\\mathbb{Z}_n) = \\{\\hat x : \\gcd(x, n) \\neq 1\\}$."],
  ["radical of n|rad(n)", "product of the distinct primes of $n$", "For $n = p_1^{\\alpha_1}\\cdots p_t^{\\alpha_t}$, $\\mathrm{rad}(n) = p_1 \\cdots p_t$. The nilpotents of $\\mathbb{Z}_n$ are the classes of its multiples."],
  ["comaximal ideals|coprime ideals", "$I + J = A$", "Two ideals are comaximal when their sum is the whole ring, i.e. $1 = i + j$ with $i \\in I$, $j \\in J$. In $\\mathbb{Z}$ or $K[X]$: $(a), (b)$ comaximal $\\iff \\gcd(a, b) = 1$."],
  ["substitution map|evaluation map", "$P \\mapsto P(a)$", "The ring homomorphism $A[X] \\to A$ that plugs in $a$ ($A$ commutative). Surjective, with kernel $(X - a)$."],
  ["First Isomorphism Theorem|FIT", "First Isomorphism Theorem for rings", "For a ring homomorphism $f: A \\to B$: $A/\\mathrm{Ker} f \\simeq \\mathrm{Im} f$. Used to identify quotient rings.", "n"],
  ["W.L.O.G.|WLOG", "without loss of generality", "The remaining cases follow from the one treated (here: replace $x$ by its remainder mod $n$)."],
  ["vdots", "$a \\,\\vdots\\, n$", "Romanian notation: \"$a$ is divisible by $n$\", the same as $n \\mid a$."]
]);
