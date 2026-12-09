// Writer 3: plain-language explanations for courses 12-16 (primes, Zn, rings, polynomials, divisibility in K[X]).
window.HUB_NOTES = Object.assign(window.HUB_NOTES || {}, {
c12: {
  1: [
    "The course starts with what a prime number is. Here $\\mathbb{Z}$ is the set of all integers, $\\in$ means \"belongs to\", and $\\setminus$ means \"remove\": $\\mathbb{Z} \\setminus \\{0, \\pm 1\\}$ is every integer except $0, 1, -1$.",
    "! **Composite**: $n$ can be written as $n = a \\cdot b$ with $a, b \\in \\mathbb{Z}$ and $a, b \\neq \\pm 1$ (equivalently both factors have $|a|, |b| < |n|$). **Prime**: $n \\in \\mathbb{Z} \\setminus \\{0, \\pm 1\\}$ that is not composite.",
    "- $0$ and $\\pm 1$ are neither prime nor composite.",
    "- Primes can be negative: $n$ is prime exactly when $-n$ is. So $-7$ is prime, $-6 = -2 \\cdot 3$ is composite.",
    "- Example: $6 = 2 \\cdot 3$ is composite; $7$ only splits as $1 \\cdot 7$ or $(-1)(-7)$, so it is prime.",
    "The first line writes $n \\in \\mathbb{N} \\setminus \\{0, \\pm 1\\}$; it should be $\\mathbb{Z}$ (natural numbers have no $-1$), as the later lines show."
  ],
  2: [
    "**Mersenne numbers** are $M_n = 2^n - 1$: $M_2 = 3$, $M_3 = 7$, $M_5 = 31$ are prime, $M_4 = 15$ is not.",
    "Why $n$ itself must be prime: if $n = a \\cdot b$ then $2^a - 1$ divides $2^n - 1$ (for $M_4$: $2^4 - 1 = (2^2 - 1)(2^2 + 1) = 3 \\cdot 5$). So a composite exponent always gives a composite $M_n$.",
    "! $M_n$ prime $\\Rightarrow$ $n$ prime, but **not** the other way: $M_{11} = 2047 = 23 \\cdot 89$ although 11 is prime.",
    "**GIMPS** (Great Internet Mersenne Prime Search) is a volunteer computing project. The largest known prime (October 2024) is $M_{136279841}$, about 41 million digits."
  ],
  3: [
    "As of the lecture, 52 Mersenne primes are known.",
    "How to test if $n$ is prime:",
    "- **Sieve of Eratosthenes**: write $2, 3, 4, \\dots$; circle 2 and cross out its multiples, circle the next uncrossed number (3), cross out its multiples, and so on. The circled numbers are the primes.",
    "- **Trial division**: only test divisors $d \\leq \\sqrt{n}$. If $n = a \\cdot b$ then one factor is at most $\\sqrt{n}$. Example: 97: $\\sqrt{97} < 10$, and 2, 3, 5, 7 do not divide it, so 97 is prime.",
    "- For huge numbers there are fast **probabilistic** tests (Fermat's test, Miller-Rabin): they can say \"composite for sure\" or \"prime with very high probability\".",
    "! For $p$ prime and $a \\in \\mathbb{Z}$: $\\gcd(a, p)$ is either $1$ (when $p \\nmid a$, \"p does not divide a\") or $p$ (when $p \\mid a$). The only positive divisors of $p$ are 1 and $p$."
  ],
  4: [
    "A key characterization of primes (often called Euclid's lemma).",
    "! $p \\in \\mathbb{Z} \\setminus \\{0, \\pm 1\\}$ is prime $\\iff$ for all $a, b \\in \\mathbb{Z}$: $p \\mid a \\cdot b \\Rightarrow p \\mid a$ or $p \\mid b$.",
    "Symbols: $\\forall$ \"for all\", $\\Rightarrow$ \"implies\", $\\iff$ \"if and only if\", s.t. \"such that\".",
    "Proof \"$\\Rightarrow$\": if $p \\nmid a$, then $\\gcd(p, a) = 1$ (previous page), and a number coprime to $a$ that divides $ab$ must divide $b$ (this uses Bezout: $1 = up + va$, so $b = upb + vab$, both terms divisible by $p$).",
    "Proof \"$\\Leftarrow$\": suppose $p$ is composite, $p = a \\cdot b$ with $2 \\leq |a|, |b| < |p|$. Then $p \\mid ab$, so by hypothesis $p \\mid a$ or $p \\mid b$. But a nonzero multiple of $p$ has absolute value at least $|p|$, contradiction.",
    "- Example of failure for composites: $6 \\mid 4 \\cdot 3 = 12$ but $6 \\nmid 4$ and $6 \\nmid 3$.",
    "The notes write \"$|a| \\geq |p|$ and $|b| \\geq |p|$\"; only one of them follows (it is an \"or\"), which is enough for the contradiction."
  ],
  5: [
    "! **Fundamental theorem of arithmetic** (Euclid): every $n \\in \\mathbb{Z} \\setminus \\{0, \\pm 1\\}$ is a product of primes, uniquely up to order and signs:",
    "$$n = \\pm p_1^{a_1} p_2^{a_2} \\cdots p_t^{a_t}, \\quad p_1, \\dots, p_t > 0 \\text{ distinct primes}, \\ a_i \\in \\mathbb{N}^*$$",
    "$\\mathbb{N}^*$ means the positive integers $1, 2, 3, \\dots$ Example: $-360 = -2^3 \\cdot 3^2 \\cdot 5$.",
    "Proof of existence: \"E.T.\" = enough to treat $n \\geq 2$ (the sign goes in front). **Complete induction**: assume the claim for every number smaller than $n$. If $n$ is prime, done. Otherwise $n = a \\cdot b$ with $2 \\leq a, b < n$, and both $a, b$ already are products of primes (continued on the next page)."
  ],
  6: [
    "Existence finishes: $a$ and $b$ are products of primes, so $n = a \\cdot b$ is too.",
    "**Uniqueness**, again by complete induction. Suppose $n = p_1 p_2 \\cdots p_t = q_1 q_2 \\cdots q_s$ (primes, repeats allowed).",
    "- $p_1$ divides the product $q_1 \\cdots q_s$, so by the theorem on page 4 it divides some $q_i$; since $q_i$ is prime, $p_1 = q_i$.",
    "- Cancel it: $n / p_1 = n / q_i$ is smaller than $n$, so by induction its two factorizations agree. In particular $t - 1 = s - 1$.",
    "The notes write $q_n$ at the end of the product; it should be $q_s$. $i = \\overline{1, s}$ means \"$i$ is one of $1, 2, \\dots, s$\"."
  ],
  7: [
    "End of uniqueness: after removing $p_1 = q_i$, the remaining lists $p_2, \\dots, p_t$ and $q_1, \\dots, q_s$ (without $q_i$) coincide up to order.",
    "! **There are infinitely many primes** (Euclid).",
    "Proof by contradiction: suppose $p_1, \\dots, p_n$ are all the primes. Let $t = p_1 p_2 \\cdots p_n + 1$.",
    "- Dividing $t$ by any $p_i$ leaves remainder 1, so $p_i \\nmid t$.",
    "- But $t \\geq 2$ is a product of primes, so some prime divides $t$, and that prime must be one of the $p_j$. Contradiction.",
    "- Small check: $2 \\cdot 3 \\cdot 5 + 1 = 31$ is prime; $2 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11 \\cdot 13 + 1 = 30031 = 59 \\cdot 509$ is not, but its prime factors are new primes. $t$ itself need not be prime."
  ],
  8: [
    "$\\pi(x)$ is the number of primes $\\leq x$ (here $\\pi$ is just a name, not 3.14). Example: $\\pi(10) = 4$ (2, 3, 5, 7).",
    "! **Prime number theorem**: $\\pi(x) \\sim \\frac{x}{\\ln x}$, i.e. $\\lim_{x \\to \\infty} \\frac{\\pi(x)}{x / \\ln x} = 1$. Informally, a random number near $x$ is prime with probability about $\\frac{1}{\\ln x}$.",
    "It was proved in 1896 by Hadamard and de la Vallee-Poussin (the date in the notes is hard to read).",
    "! **Divisors from the factorization**: if $n = \\pm p_1^{a_1} \\cdots p_t^{a_t}$, every divisor is $d = \\pm p_1^{b_1} \\cdots p_t^{b_t}$ with $0 \\leq b_i \\leq a_i$.",
    "- Example: $12 = 2^2 \\cdot 3$. Positive divisors $2^{b_1} 3^{b_2}$ with $b_1 \\in \\{0,1,2\\}$, $b_2 \\in \\{0,1\\}$: 1, 2, 4, 3, 6, 12. That is $(2+1)(1+1) = 6$ divisors.",
    "- \"Ob\" (observation): a divisor of $n$ has no prime factors that $n$ does not have."
  ],
  9: [
    "Consequence: write $n$ and $m$ with the same list of primes, allowing exponent 0. Then",
    "! $$\\gcd(n, m) = \\prod_{i=1}^{t} p_i^{\\min\\{a_i, b_i\\}}, \\qquad \\text{lcm}(n, m) = \\prod_{i=1}^{t} p_i^{\\max\\{a_i, b_i\\}}$$",
    "$\\prod$ means \"product of\". The notes forget the $p_i$ and write only $\\min\\{a_i, b_i\\}$; the exponents belong on the primes.",
    "- Example: $360 = 2^3 \\cdot 3^2 \\cdot 5$ and $84 = 2^2 \\cdot 3 \\cdot 7$. Use $2, 3, 5, 7$: $360 = 2^3 3^2 5^1 7^0$, $84 = 2^2 3^1 5^0 7^1$.",
    "- $\\gcd = 2^2 \\cdot 3 = 12$, $\\text{lcm} = 2^3 \\cdot 3^2 \\cdot 5 \\cdot 7 = 2520$. Check: $12 \\cdot 2520 = 30240 = 360 \\cdot 84$.",
    "The rest of the page is blank."
  ]
},
c13: {
  1: [
    "Fix $n \\geq 2$. **Congruence modulo n**: $x \\equiv y \\pmod{n}$ means $n \\mid x - y$ (read \"x is congruent to y mod n\").",
    "It is an equivalence relation (reflexive, symmetric, transitive), so it splits $\\mathbb{Z}$ into classes.",
    "! The class of $x$ is $\\hat{x} = \\{x + kn \\mid k \\in \\mathbb{Z}\\}$, and $\\mathbb{Z}_n = \\{\\hat{x} \\mid x \\in \\mathbb{Z}\\}$ is the set of all classes (the quotient set $\\mathbb{Z}/\\equiv_n$).",
    "- Example $n = 3$: $\\hat{1} = \\{\\dots, -5, -2, 1, 4, 7, \\dots\\}$.",
    "! Lemma: $x \\equiv y \\pmod{n}$ $\\iff$ $x$ and $y$ leave the same remainder when divided by $n$. E.g. $17 \\equiv 5 \\pmod{6}$: both leave remainder 5."
  ],
  2: [
    "Proof of the lemma.",
    "- \"$\\Rightarrow$\": write $x = q_1 n + r_1$, $y = q_2 n + r_2$ with $0 \\leq r_1, r_2 < n$. Then $r_1 - r_2 = (x - y) - n(q_1 - q_2)$ is divisible by $n$, yet $|r_1 - r_2| < n$. The only multiple of $n$ that small is 0, so $r_1 = r_2$.",
    "- \"$\\Leftarrow$\": if $r_1 = r_2$, then $x - y = n(q_1 - q_2)$, a multiple of $n$.",
    "! Corollary: $\\{0, 1, \\dots, n-1\\}$ is a **system of representatives**: every class contains exactly one of them, so $\\mathbb{Z}_n = \\{\\hat{0}, \\hat{1}, \\dots, \\widehat{n-1}\\}$ has exactly $n$ elements.",
    "- Example: $\\mathbb{Z}_4 = \\{\\hat{0}, \\hat{1}, \\hat{2}, \\hat{3}\\}$ and $\\widehat{10} = \\hat{2}$ in $\\mathbb{Z}_4$."
  ],
  3: [
    "Examples: in $\\mathbb{Z}_2$, $\\hat{0}$ is the set of even numbers; in $\\mathbb{Z}_5$, $\\hat{0}$ is the multiples of 5.",
    "! Lemma: congruences can be added and multiplied. If $x_1 \\equiv x_2$ and $y_1 \\equiv y_2 \\pmod{n}$, then $x_1 + y_1 \\equiv x_2 + y_2$ and $x_1 y_1 \\equiv x_2 y_2 \\pmod{n}$.",
    "Special case: you may add or multiply both sides by the same integer $a$.",
    "Proof for the sum: $x_1 - x_2 = nk_1$ and $y_1 - y_2 = nk_2$; adding gives $(x_1 + y_1) - (x_2 + y_2) = n(k_1 + k_2)$.",
    "- Use: $17 \\cdot 23 \\bmod 5$: $17 \\equiv 2$, $23 \\equiv 3$, so $17 \\cdot 23 \\equiv 6 \\equiv 1 \\pmod{5}$. Indeed $391 = 78 \\cdot 5 + 1$."
  ],
  4: [
    "Proof for the product: the trick is to add and subtract $x_1 y_2$:",
    "$$x_1 y_1 - x_2 y_2 = x_1(y_1 - y_2) + y_2(x_1 - x_2) = x_1 \\cdot nk_2 + y_2 \\cdot nk_1$$",
    "so $n$ divides it. (The notes write \"$x \\mid x_1 y_1 - x_2 y_2$\"; it should be $n \\mid$.)",
    "! On $\\mathbb{Z}_n$ define $\\hat{x} + \\hat{y} := \\widehat{x + y}$ and $\\hat{x} \\cdot \\hat{y} := \\widehat{x \\cdot y}$. ($:=$ means \"is defined as\".)",
    "**Well defined** means the answer does not depend on which representatives you pick from the classes. That is exactly the lemma: in $\\mathbb{Z}_5$, $\\hat{2} = \\hat{7}$ and $\\hat{3} = \\hat{8}$, and $\\widehat{2 \\cdot 3} = \\hat{6} = \\hat{1}$, $\\widehat{7 \\cdot 8} = \\widehat{56} = \\hat{1}$: same class."
  ],
  5: [
    "! Proposition: for $n \\geq 2$, $(\\mathbb{Z}_n, +, \\cdot)$ is a **commutative ring**.",
    "A commutative ring needs: $(\\mathbb{Z}_n, +)$ an abelian (commutative) group, $\\cdot$ associative, commutative, with identity, and distributive over $+$. Each axiom is inherited from $\\mathbb{Z}$ by computing with representatives.",
    "- 1) $+$ is associative: both sides equal $\\widehat{x + y + z}$.",
    "- 2) $\\hat{0}$ is the neutral element: $\\hat{x} + \\hat{0} = \\widehat{x + 0} = \\hat{x}$.",
    "- 3) Every $\\hat{x}$ has a symmetric (opposite) $\\widehat{-x}$, since $\\widehat{x + (-x)} = \\hat{0}$. Example in $\\mathbb{Z}_7$: $-\\hat{3} = \\widehat{-3} = \\hat{4}$, because $\\hat{3} + \\hat{4} = \\hat{0}$."
  ],
  6: [
    "Continues the axiom check from the previous page.",
    "- 4) $+$ is commutative, so $(\\mathbb{Z}_n, +)$ is an abelian group.",
    "- 5) $\\cdot$ is associative; 6) $\\hat{1}$ is the neutral element for $\\cdot$; 7) $\\cdot$ is commutative.",
    "- 8) Distributivity: $\\hat{x}(\\hat{y} + \\hat{z}) = \\hat{x}\\hat{y} + \\hat{x}\\hat{z}$.",
    "The notes write $\\hat{x}\\hat{y} + \\hat{y}\\hat{z}$ in point 8; it should be $\\hat{x}\\hat{y} + \\hat{x}\\hat{z}$ (a slip). \"w.r.t.\" = with respect to."
  ],
  7: [
    "! The **units** of $\\mathbb{Z}_n$: $U(\\mathbb{Z}_n) = \\{\\hat{x} \\mid \\exists \\hat{y}, \\ \\hat{x} \\cdot \\hat{y} = \\hat{1}\\}$, the invertible classes. ($\\exists$ means \"there exists\".)",
    "$\\hat{x}\\hat{y} = \\hat{1}$ means $xy + kn = 1$ for some integers $y, k$. By Bezout this happens exactly when $\\gcd(x, n) = 1$.",
    "! $U(\\mathbb{Z}_n) = \\{\\hat{x} \\mid \\gcd(x, n) = 1\\}$ and $|U(\\mathbb{Z}_n)| = \\varphi(n)$, **Euler's function** = how many of $0, 1, \\dots, n-1$ are coprime to $n$.",
    "! If $n = p_1^{a_1} \\cdots p_t^{a_t}$ then $\\varphi(n) = n\\left(1 - \\frac{1}{p_1}\\right) \\cdots \\left(1 - \\frac{1}{p_t}\\right)$.",
    "- Example: $\\varphi(12) = 12 \\cdot \\frac{1}{2} \\cdot \\frac{2}{3} = 4$: the units are $\\hat{1}, \\hat{5}, \\hat{7}, \\widehat{11}$.",
    "- Finding an inverse: in $\\mathbb{Z}_7$, $\\hat{3} \\cdot \\hat{5} = \\widehat{15} = \\hat{1}$, so $\\hat{3}^{-1} = \\hat{5}$. For bigger numbers use the extended Euclidean algorithm to get $xy + kn = 1$."
  ],
  8: [
    "Example: $U(\\mathbb{Z}_6) = \\{\\hat{1}, \\hat{5}\\}$ (only 1 and 5 are coprime to 6), and the formula agrees: $\\varphi(6) = 6 \\cdot \\frac{1}{2} \\cdot \\frac{2}{3} = 2$.",
    "! $\\mathbb{Z}_n$ is a **field** $\\iff$ $n$ is prime. A field is a commutative ring where every nonzero element is invertible.",
    "Why: if $p$ is prime, every $x$ with $1 \\leq x \\leq p - 1$ is coprime to $p$, so all nonzero classes are units. If $n = ab$ is composite, $\\hat{a}$ is not invertible ($\\gcd(a, n) = a > 1$).",
    "- Example: in $\\mathbb{Z}_5$, $\\hat{2}^{-1} = \\hat{3}$, $\\hat{4}^{-1} = \\hat{4}$. In $\\mathbb{Z}_6$, $\\hat{2}$ has no inverse."
  ]
},
c14: {
  1: [
    "! The **characteristic** $\\text{char}(A)$ of a ring $A$ is the smallest $n \\geq 1$ with $\\underbrace{1 + 1 + \\dots + 1}_{n} = 0$; if no such $n$ exists, $\\text{char}(A) = 0$.",
    "$\\mathbb{N}^*$ = positive integers; $k \\cdot 1$ means $1$ added to itself $k$ times.",
    "- $\\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}, \\mathbb{C}$: adding 1 never gives 0, so the characteristic is 0.",
    "- $\\mathbb{Z}_n$: $n \\cdot \\hat{1} = \\hat{n} = \\hat{0}$, and $k \\cdot \\hat{1} = \\hat{k} = \\hat{0}$ only when $n \\mid k$, so no smaller $k$ works.",
    "! $\\text{char}(\\mathbb{Z}_n) = n$. Example: in $\\mathbb{Z}_5$, $\\hat{1}+\\hat{1}+\\hat{1}+\\hat{1}+\\hat{1} = \\hat{0}$, so $\\text{char} = 5$."
  ],
  2: [
    "- A **finite** ring always has nonzero characteristic: the sums $1, 1+1, 1+1+1, \\dots$ cannot all be different, and a repeat forces some $k \\cdot 1 = 0$.",
    "! A commutative ring $A$ is a **(integral) domain** if $a \\cdot b = 0 \\Rightarrow a = 0$ or $b = 0$. Elements $a, b \\neq 0$ with $ab = 0$ are called **zero divisors**.",
    "- $\\mathbb{Z}_6$ is not a domain: $\\hat{2} \\cdot \\hat{3} = \\hat{0}$ with both factors nonzero.",
    "! If $A$ is a domain, then $\\text{char} A$ is 0 or a prime. Reason: if $\\text{char} A = ab$ with $1 < a, b$, then $(a \\cdot 1)(b \\cdot 1) = 0$ with both factors nonzero.",
    "- $\\mathbb{Z}_n$ is a domain $\\iff$ $n$ is prime.",
    "The notes say \"no trivial zero divisors\"; the intended phrase is \"no nontrivial zero divisors\" (0 itself is the trivial one)."
  ],
  3: [
    "A new lecture (week 10) starts here: the formal definition of a **ring**, which pages 1-2 already used.",
    "! A **ring** $(A, +, \\cdot)$ is a nonempty set with two operations $A \\times A \\to A$ such that: 1) $(A, +)$ is an abelian group, 2) $(A, \\cdot)$ is a monoid, 3) $\\cdot$ distributes over $+$ (next page).",
    "$A \\times A \\to A$ says the operation takes two elements of $A$ and returns an element of $A$. $\\forall$ = \"for all\", $\\exists$ = \"there exists\", s.th. = such that.",
    "- Abelian group: $+$ is associative, has a neutral element $0$, every $x$ has an opposite $-x$ with $x + (-x) = 0$, and $x + y = y + x$.",
    "- The notes call $-x$ the \"symmetric\" of $x$: the general word for the inverse with respect to an operation. Example in $\\mathbb{Z}$: the symmetric of 5 is $-5$."
  ],
  4: [
    "Continues the ring definition.",
    "- 2) $(A, \\cdot)$ is a **monoid**: $\\cdot$ is associative and has a neutral element $1$ ($x \\cdot 1 = 1 \\cdot x = x$). Elements need NOT have inverses for $\\cdot$.",
    "- 3) **Distributivity** on both sides: $x(y + z) = xy + xz$ and $(y + z)x = yx + zx$. Both are needed because $\\cdot$ may not be commutative.",
    "! A ring is **commutative** if also $xy = yx$ for all $x, y$.",
    "- $\\mathbb{Z}_n, \\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}, \\mathbb{C}$ are commutative rings. $\\mathbb{H}$, the **quaternions** $a + bi + cj + dk$ with $i^2 = j^2 = k^2 = ijk = -1$, is a ring that is not commutative: $ij = k$ but $ji = -k$."
  ],
  5: [
    "- $(\\mathbb{N}, +, \\cdot)$ is not a ring: $(\\mathbb{N}, +)$ is not a group, since e.g. 3 has no opposite in $\\mathbb{N}$.",
    "! A **field** is a ring with $0 \\neq 1$ in which every nonzero $x$ is invertible: some $x'$ (written $x^{-1}$) has $x x' = x' x = 1$.",
    "! $U(A)$ = the set of invertible elements (**units**) of $A$. Properties: $1 \\in U(A)$; a product of units is a unit, with $(xy)^{-1} = y^{-1} x^{-1}$ (order reversed); $(U(A), \\cdot)$ is a group.",
    "- Examples: $U(\\mathbb{Z}) = \\{1, -1\\}$; $U(\\mathbb{Z}_6) = \\{\\hat{1}, \\hat{5}\\}$; $U(\\mathbb{Q}) = \\mathbb{Q} \\setminus \\{0\\}$.",
    "The notes write \"i.e. X is invertible\"; they mean the element $x$."
  ],
  6: [
    "Proof of the properties of $U(A)$ from the previous page.",
    "- 1) $1 \\cdot 1 = 1$, so $1$ is its own inverse.",
    "- 2) To show that $y^{-1} x^{-1}$ is the inverse of $xy$, multiply and regroup (associativity): $(xy)(y^{-1}x^{-1}) = x(yy^{-1})x^{-1} = xx^{-1} = 1$, and the same in the other order.",
    "- 3) (not written out) $U(A)$ is a group: products stay in $U(A)$, $1 \\in U(A)$, associativity comes from the ring, and the inverse of a unit is again a unit.",
    "! A ring $A$ is a field $\\iff 0 \\neq 1$ and $U(A) = A \\setminus \\{0\\}$.",
    "The notes write \"$0 \\neq A$\" in the remark; it should be $0 \\neq 1$ (equivalently $A \\neq \\{0\\}$)."
  ],
  7: [
    "! A **subring** of $A$ is a nonempty $B \\subseteq A$ closed under subtraction and multiplication ($x - y, xy \\in B$) that contains $1$. It is then a ring with the same operations.",
    "- Example: $\\mathbb{Z} \\subseteq \\mathbb{Q}$ is a subring. The even numbers $2\\mathbb{Z}$ are closed under $-$ and $\\cdot$ but are not a subring, since $1 \\notin 2\\mathbb{Z}$.",
    "$0_A$, $1_A$ just mean the zero and the one of the ring $A$, useful when several rings appear at once.",
    "- $\\mathbb{Z}$ is not a field (2 has no inverse in $\\mathbb{Z}$). $\\mathbb{Q}, \\mathbb{R}, \\mathbb{C}$ are commutative fields. $\\mathbb{H}$ is a non-commutative field (also called a skew field): the definition on page 5 does not ask for commutativity.",
    "- $\\mathbb{Z}_n$ is a field $\\iff n$ is prime (course 13).",
    "- $\\mathbb{Q}(i)$ is even a field: $\\frac{1}{a + bi} = \\frac{a - bi}{a^2 + b^2}$ still has rational parts."
  ],
  8: [
    "! The **Gaussian integers** $\\mathbb{Z}[i] = \\{a + bi \\mid a, b \\in \\mathbb{Z}\\}$ form a ring that is not a field. Its units are $U(\\mathbb{Z}[i]) = \\{1, -1, i, -i\\}$.",
    "- Why only these: if $(a + bi)(c + di) = 1$, taking $|\\cdot|^2$ gives $(a^2 + b^2)(c^2 + d^2) = 1$, so $a^2 + b^2 = 1$. For example 2 is not a unit, since $\\frac{1}{2} \\notin \\mathbb{Z}[i]$.",
    "- The notes first write $\\mathbb{Z}(i)$, then $\\mathbb{Z}[i]$; the usual notation is $\\mathbb{Z}[i]$.",
    "! If $A$ is commutative, the polynomial ring $A[X]$ is a commutative ring, but never a field (for $A \\neq \\{0\\}$): $X$ has no inverse.",
    "- Proof idea: if $X \\cdot f = 1$ with $f = a_n X^n + \\dots + a_0$, $a_n \\neq 0$, then $a_n X^{n+1} + \\dots + a_0 X = 1$; comparing the coefficients of $X^{n+1}$ gives $a_n = 0$ (next page). Even quicker: the free term is 0 on the left and 1 on the right.",
    "The notes write $n \\geq 1$; only $n \\geq 0$ is known ($f$ could be a constant), and the argument works the same."
  ],
  9: [
    "End of the proof: the coefficients of $X^{n+1}$ must agree, so $a_n = 0$, contradicting $a_n \\neq 0$. Hence $X \\notin U(A[X])$.",
    "- Homework $U(A[X])$: if $A = K$ is a field, the units of $K[X]$ are exactly the nonzero constants, because $\\deg(fg) = \\deg f + \\deg g$ and $\\deg 1 = 0$. Over other rings there can be more: in $\\mathbb{Z}_4[X]$, $(\\hat{1} + \\hat{2}X)^2 = \\hat{1}$.",
    "! $M_n(A)$, the $n \\times n$ matrices with entries in $A$, with matrix addition and multiplication, is a ring. For $n \\geq 2$ it is **not commutative**.",
    "- Example in $M_2(\\mathbb{Z})$: $\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 0 \\\\ 1 & 1 \\end{pmatrix} = \\begin{pmatrix} 2 & 1 \\\\ 1 & 1 \\end{pmatrix}$, but in the other order the product is $\\begin{pmatrix} 1 & 1 \\\\ 1 & 2 \\end{pmatrix}$.",
    "$(a_{ij})_{i,j = \\overline{1,n}}$ is the matrix with entry $a_{ij}$ in row $i$, column $j$; $\\overline{1,n}$ means \"from 1 to $n$\"."
  ],
  10: [
    "! The **product ring** $A_1 \\times A_2$: pairs, with $+$ and $\\cdot$ done in each coordinate separately. Its zero is $(0, 0)$, its one is $(1, 1)$.",
    "- Example in $\\mathbb{Z}_2 \\times \\mathbb{Z}_3$: $(\\hat{1}, \\hat{2}) + (\\hat{1}, \\hat{2}) = (\\hat{0}, \\hat{1})$ and $(\\hat{1}, \\hat{2}) \\cdot (\\hat{1}, \\hat{2}) = (\\hat{1}, \\hat{1})$.",
    "- Exercise: $U(A_1 \\times A_2) = U(A_1) \\times U(A_2)$, because $(a_1, a_2)(b_1, b_2) = (1, 1)$ means $a_1 b_1 = 1$ and $a_2 b_2 = 1$. E.g. $U(\\mathbb{Z}_4 \\times \\mathbb{Z}_3)$ has $2 \\cdot 2 = 4$ elements.",
    "! $A_1 \\times A_2$ (both nonzero) is never a field, even if $A_1$ and $A_2$ are fields: $(1, 0) \\cdot (0, 1) = (0, 0)$, so $(1, 0)$ is a nonzero zero divisor and cannot be invertible.",
    "The notes write \"neutral element for $-$\" for $(1_{A_1}, 1_{A_2})$; it is the neutral element for $\\cdot$. They also write \"$A_1$ or $A_2$ are fields\"; meant \"$A_1$ and $A_2$\"."
  ],
  11: [
    "- The **zero ring** $\\{0\\}$ is the only ring where $0 = 1$. The condition $0 \\neq 1$ in the field definition excludes it.",
    "! A **ring homomorphism** $f: A_1 \\to A_2$ respects both operations and the one: $f(x + y) = f(x) + f(y)$, $f(xy) = f(x) f(y)$, $f(1_{A_1}) = 1_{A_2}$. A bijective one is a **ring isomorphism**. (\"Morfism de inele\" is Romanian for ring morphism.)",
    "- Examples: $\\mathbb{Z} \\to \\mathbb{Z}_n$, $x \\mapsto \\hat{x}$ is a ring homomorphism (onto, not one-to-one). Complex conjugation $a + bi \\mapsto a - bi$ is a ring isomorphism $\\mathbb{C} \\to \\mathbb{C}$.",
    "- Non-example: $f(x) = 2x$ on $\\mathbb{Z}$ respects $+$, but $f(1) = 2 \\neq 1$ and $f(1 \\cdot 1) = 2 \\neq 4 = f(1) f(1)$.",
    "The notes write $f(1_{A_1}) = f(1_{A_2})$, which makes no sense ($f$ is not defined on $A_2$); it should be $f(1_{A_1}) = 1_{A_2}$."
  ],
  12: [
    "! A composition of ring homomorphisms is a ring homomorphism; the inverse of a ring isomorphism is a ring isomorphism; a composition of isomorphisms is an isomorphism.",
    "- The inverse of a composition reverses the order: $(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$ (undo $g$ first, then $f$; like taking off shoes before socks). The notes write $g^{-1} \\circ f^{-1}$, which is wrong: it is not even defined, since $f^{-1}$ lands in $A_1$ and $g^{-1}$ needs an input from $A_3$.",
    "! A ring homomorphism between fields is always **injective**. Reason: if $x \\neq 0$ then $1 = f(1) = f(x x^{-1}) = f(x) f(x^{-1})$, so $f(x) \\neq 0$. Then $f(x) = f(y) \\Rightarrow f(x - y) = 0 \\Rightarrow x = y$.",
    "(It is enough that $A_1$ is a field and $A_2 \\neq \\{0\\}$.) The notes also write $g: A_2 \\to a_3$; meant $A_3$."
  ],
  13: [
    "New section: special elements of a commutative ring.",
    "! $e$ is **idempotent** if $e^2 = e$. $0$ and $1$ always are. $\\text{Idem}(A)$ is the set of idempotents.",
    "! $e$ idempotent $\\iff 1 - e$ idempotent: $(1 - e)^2 = 1 - 2e + e^2 = 1 - 2e + e = 1 - e$ (the notes stop just before using $e^2 = e$).",
    "- Homework: in $\\mathbb{Z}_6$ the idempotents are $\\hat{0}, \\hat{1}, \\hat{3}, \\hat{4}$ ($9 \\equiv 3$, $16 \\equiv 4$; note $\\hat{4} = \\hat{1} - \\hat{3}$). In $\\mathbb{Z}_{20}$: $\\hat{0}, \\hat{1}, \\hat{5}, \\widehat{16}$ ($25 \\equiv 5$, $256 \\equiv 16$).",
    "- Method: test every $x$ with $x^2 \\equiv x \\pmod{n}$, i.e. $n \\mid x(x - 1)$.",
    "- If $e^2 = e$ then $e^3 = e \\cdot e^2 = e \\cdot e = e$, and by induction $e^k = e$ for every $k \\geq 1$."
  ],
  14: [
    "! $x$ is **nilpotent** if $x^n = 0$ for some $n \\geq 1$; then all higher powers are 0 too. $N(A)$ = set of nilpotents.",
    "- Examples: in $\\mathbb{Z}_8$, $\\hat{2}^3 = \\hat{0}$, and $N(\\mathbb{Z}_8) = \\{\\hat{0}, \\hat{2}, \\hat{4}, \\hat{6}\\}$. In $\\mathbb{Z}_{20}$, $\\widehat{10}^2 = \\hat{0}$. In $\\mathbb{Z}_6$ only $\\hat{0}$ is nilpotent.",
    "- Homework idea: if $x_1^a = 0$ and $x_2^b = 0$, expand $(x_1 + x_2)^{a+b}$ with the binomial formula (page 16). Each term contains $x_1^i x_2^j$ with $i + j = a + b$, so $i \\geq a$ or $j \\geq b$, and the term is 0.",
    "! $x$ is a **zero divisor** if $xy = 0$ for some $y \\neq 0$. With this wording 0 itself counts; the interesting ones are the nonzero ones.",
    "! A commutative ring with no nonzero zero divisors is a **domain** (integral ring): $xy = 0 \\Rightarrow x = 0$ or $y = 0$. Usually one also asks $0 \\neq 1$. Examples: $\\mathbb{Z}$, every field, $\\mathbb{Z}_p$. Non-example: $\\mathbb{Z}_6$."
  ],
  15: [
    "The characteristic again (defined on page 1), now written with $n \\cdot 1_A$.",
    "! $\\text{char}(A) = \\min\\{n \\in \\mathbb{N}^* : n \\cdot 1_A = 0_A\\}$ if such an $n$ exists, otherwise $\\text{char}(A) = 0$ (the notes leave out the \"otherwise 0\" case here).",
    "! **Proposition:** if $A$ is a domain, then $\\text{char} A$ is 0 or a prime.",
    "- Proof by contradiction: suppose $\\text{char} A = n = n_1 n_2$ with $1 < n_1, n_2 < n$. Grouping the $n$ ones into $n_1$ groups of $n_2$ (distributivity) gives $n \\cdot 1_A = (n_1 \\cdot 1_A)(n_2 \\cdot 1_A)$. Continued on the next page.",
    "- $n = 1$ cannot happen: it would mean $1 = 0$, the zero ring, which is not a domain."
  ],
  16: [
    "End of the proof: $(n_1 \\cdot 1_A)(n_2 \\cdot 1_A) = 0$ in a domain forces $n_1 \\cdot 1_A = 0$ or $n_2 \\cdot 1_A = 0$, impossible since $n_1, n_2 < n$ and $n$ is the smallest such number. So $n$ is prime.",
    "! Rule of signs: $x(-y) = (-x)y = -xy$ in every ring.",
    "! **Binomial formula** when $xy = yx$: $(x + y)^n = \\sum_{k=0}^{n} C_n^k x^{n-k} y^k$, where $C_n^k = \\binom{n}{k}$ (\"$n$ choose $k$\").",
    "- Commutativity matters: in general $(x + y)^2 = x^2 + xy + yx + y^2$, which is $x^2 + 2xy + y^2$ only if $xy = yx$ (false e.g. for matrices).",
    "! If $xy = yx$ and $\\text{char} A = p$ is prime, then $(x + y)^p = x^p + y^p$ (the \"freshman's dream\").",
    "- Example in $\\mathbb{Z}_5$: $(\\hat{1} + \\hat{2})^5 = \\hat{3}^5 = \\widehat{243} = \\hat{3}$ and $\\hat{1}^5 + \\hat{2}^5 = \\hat{1} + \\widehat{32} = \\hat{3}$."
  ],
  17: [
    "Proof of $(x + y)^p = x^p + y^p$: in the binomial expansion every middle term vanishes, because $p$ divides $C_p^k$ for $1 \\leq k \\leq p - 1$ and $p \\cdot 1_A = 0$.",
    "- Why $p \\mid C_p^k$: $C_p^k = p \\cdot \\frac{(p-1)!}{k!(p-k)!}$. Since $k, p - k < p$, no factor of $k!(p-k)!$ is divisible by the prime $p$, so $\\gcd(p, k!(p-k)!) = 1$. Then $k!(p-k)!$ divides $p \\cdot (p-1)!$ and is coprime to $p$, so it divides $(p-1)!$.",
    "- Example: $C_5^1, \\dots, C_5^4 = 5, 10, 10, 5$, all multiples of 5. For a non-prime it fails: $C_4^2 = 6$ is not a multiple of 4.",
    "- Applying the rule twice gives $(x + y)^{p^2} = x^{p^2} + y^{p^2}$, and in general $(x + y)^{p^k} = x^{p^k} + y^{p^k}$.",
    "The notes write $C_n^k \\cdot 1_A$ in the first line and $(p - k!)$ in one denominator; meant $C_p^k$ and $(p - k)!$."
  ],
  18: [
    "New topic: congruences of polynomials, the analogue of $\\mathbb{Z}_n$ for polynomials.",
    "! Fix a **monic** $f \\in A[X]$ of degree $n \\geq 1$. Then $f_1 \\equiv f_2 \\bmod f \\iff f \\mid f_1 - f_2$, i.e. $f_1 - f_2 = f \\cdot g$ for some $g \\in A[X]$.",
    "! This is an **equivalence relation** (the notes write \"equivalence class\"), and $f_1 \\equiv f_2 \\bmod f$ iff $f_1, f_2$ leave the same remainder when divided by $f$.",
    "- The note-taker's question \"because $f$ is monic, such remainder always exists?\": yes. Division with remainder by $g$ works whenever $LC(g)$ is invertible (course 15), and here $LC(f) = 1$.",
    "! $A[X]/(f)$ is the set of classes $\\hat{f_1}$ (the quotient set).",
    "- Example in $\\mathbb{R}[X]$ with $f = X^2 + 1$: $X^3 + 2X + 1 \\equiv X + 1$, because $X^3 + 2X + 1 = X(X^2 + 1) + (X + 1)$."
  ],
  19: [
    "! Every class of $A[X]/(f)$ contains exactly one polynomial of degree $< n = \\deg f$ (the remainder), so these polynomials $b_{n-1} X^{n-1} + \\dots + b_0$ form a **system of representatives**.",
    "! Operations: $\\hat{f_1} + \\hat{f_2} = \\widehat{f_1 + f_2}$ and $\\hat{f_1} \\cdot \\hat{f_2} = \\widehat{f_1 f_2}$. They are **well defined**: the result does not depend on which polynomial we pick from each class (same idea as in $\\mathbb{Z}_n$).",
    "- Example in $\\mathbb{R}[X]/(X^2 + 1)$: $\\widehat{2 + 3X} \\cdot \\widehat{1 + X} = \\widehat{3X^2 + 5X + 2} = \\widehat{5X - 1}$, since $X^2 \\equiv -1$. This is complex multiplication $(2 + 3i)(1 + i) = -1 + 5i$ with $X$ playing the role of $i$.",
    "The page ends mid-sentence (\"from the ...\", meaning \"from the class\")."
  ],
  20: [
    "This page is blank."
  ]
},
c15: {
  1: [
    "A new topic: **polynomials** with coefficients in a ring $A$.",
    "- A **monomial** is a number times a product of letters, like $7a^2b$. A **polynomial** is a sum of monomials.",
    "- In $7a^2b + 13a^3bc$, the numbers 7 and 13 are **coefficients** and $a, b, c$ are **indeterminates** (formal letters, not unknown numbers).",
    "From now on $A$ is a commutative ring, for example $\\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}, \\mathbb{C}$ or $\\mathbb{Z}_n$."
  ],
  2: [
    "! A polynomial in $X$ with coefficients in $A$: $f(X) = a_n X^n + \\dots + a_1 X + a_0$ with $a_i \\in A$. The set of all of them is $A[X]$.",
    "- A polynomial is really just its ordered list of coefficients $(a_0, a_1, \\dots, a_n)$. Order matters: $1 + 2X \\neq 2 + X$.",
    "! Two polynomials are equal iff all their coefficients are equal: $\\sum a_i X^i = \\sum b_i X^i \\iff a_i = b_i$ for every $i$.",
    "- $a_0$ is the **free term** (Romanian \"termenul liber\"), also called the constant term. The notes call it the \"first\" coefficient because the list starts with it."
  ],
  3: [
    "! **Degree**: for $f \\neq 0$, $\\deg f = \\max\\{i \\mid a_i \\neq 0\\}$, the largest power with a nonzero coefficient. For the zero polynomial one sets $\\deg 0 = -\\infty$.",
    "If $\\deg f = n$:",
    "- **leading term** $LT(f) = a_n X^n$,",
    "- **leading coefficient** $LC(f) = a_n$,",
    "- **leading monomial** $LM(f) = X^n$, and $LT = LC \\cdot LM$.",
    "- Example: $f = 3X^4 - X + 2$: $\\deg f = 4$, $LT = 3X^4$, $LC = 3$, $LM = X^4$."
  ],
  4: [
    "Names by degree:",
    "- degree 0: a nonzero constant $a_0$;",
    "- degree 1 (**linear**): $a_1 X + a_0$, $a_1 \\neq 0$;",
    "- degree 2 (**quadratic**): $a_2 X^2 + a_1 X + a_0$, $a_2 \\neq 0$.",
    "! A **constant polynomial** is one where $X$ does not appear, $f = a_0$. Unlike \"degree 0\", here $a_0 = 0$ is allowed, so the zero polynomial is constant but has no degree 0."
  ],
  5: [
    "! **Addition**: add coefficients of equal powers, $f + g = \\sum (a_i + b_i) X^i$. Pad the shorter one with zeros, so the same $n$ can be used for both.",
    "- The zero polynomial is the neutral element, and $-f = \\sum (-a_i) X^i$ is the opposite.",
    "- Example in $\\mathbb{Z}[X]$: $(2X^2 + 1) + (X^3 - X^2 + 4X) = X^3 + X^2 + 4X + 1$."
  ],
  6: [
    "$(A[X], +)$ is an abelian group.",
    "! $\\deg(f + g) \\leq \\max\\{\\deg f, \\deg g\\}$; it can be strictly smaller only when the degrees are equal and the leading coefficients cancel: $(X^2 + 3X) + (-X^2 + 5) = 3X + 5$.",
    "! **Multiplication**: $f \\cdot g = \\sum_k c_k X^k$ with $c_k = \\sum_{i + j = k} a_i b_j$ (multiply every term by every term, collect equal powers).",
    "- Example: $(X + 2)(X^2 - X + 3)$: $c_3 = 1$, $c_2 = -1 + 2 = 1$, $c_1 = 3 - 2 = 1$, $c_0 = 6$, so the product is $X^3 + X^2 + X + 6$.",
    "! $(A[X], +, \\cdot)$ is a commutative ring, with identity the constant polynomial 1."
  ],
  7: [
    "! $\\deg(fg) \\leq \\deg f + \\deg g$, because the top coefficient of $fg$ is $LC(f) \\cdot LC(g)$. Equality holds when $LC(f) \\cdot LC(g) \\neq 0$, for example when:",
    "- $A$ is a domain (like $\\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}, \\mathbb{C}, \\mathbb{Z}_p$),",
    "- $f, g$ are monic,",
    "- $LC(f), LC(g)$ are units of $A$ ($U(A)$ = invertible elements).",
    "- Counterexample in $\\mathbb{Z}_6[X]$: $\\hat{2}X \\cdot \\hat{3}X = \\hat{6}X^2 = \\hat{0}$. Two degree-1 polynomials with product 0. (The notes label $\\hat{3}X$ as \"deg 2\"; both factors have degree 1.)",
    "! **Monic** (or unitary) polynomial: $LC(f) = 1$. Example: $X^2 - 5X + 6$."
  ],
  8: [
    "! **Division with remainder**: if $g \\neq 0$ and $LC(g)$ is invertible (always true over a field), there are unique $q, r \\in A[X]$ with",
    "$$f = g \\cdot q + r, \\quad r = 0 \\text{ or } \\deg r < \\deg g$$",
    "$q$ is the **quotient**, $r$ the **remainder**. It works like long division of numbers.",
    "- Example in $\\mathbb{Q}[X]$: $X^3 + 2X + 1 = (X - 1)(X^2 + X + 3) + 4$. Quotient $X^2 + X + 3$, remainder 4."
  ],
  9: [
    "Proof sketch: among all $f - u \\cdot g$, take one of smallest degree, $r = f - q g$. If $\\deg r \\geq \\deg g$, you could subtract $\\frac{LC(r)}{LC(g)} X^{\\deg r - \\deg g} g$ and lower the degree, which is impossible. Here invertibility of $LC(g)$ is needed.",
    "Remark: the notes say that in $\\mathbb{Z}[X]$ \"we can divide\" $X^2 + 1$ by $2X$. In fact we **cannot**: $LC(2X) = 2$ is not invertible in $\\mathbb{Z}$, and the quotient would need $\\frac{1}{2}X$. That is the point of the remark (it should read \"we cannot\").",
    "! **Root**: over a field $K$, $a \\in K$ is a root of $f$ if $f(a) = 0$. Every $a$ is a root of the zero polynomial.",
    "- Example: $2$ is a root of $X^2 - 5X + 6$ in $\\mathbb{Q}$ since $4 - 10 + 6 = 0$."
  ],
  10: [
    "! **Bezout's theorem**: the remainder of $f$ divided by $X - a$ is $f(a)$. Hence $a$ is a root of $f$ $\\iff$ $(X - a) \\mid f$.",
    "Proof: $X - a$ is monic, so we can divide: $f = (X - a)q + r$ with $\\deg r < 1$, so $r$ is a constant. Substitute $X = a$: $f(a) = 0 \\cdot q(a) + r = r$.",
    "- Example: remainder of $X^3 + 2X + 1$ divided by $X - 2$ is $f(2) = 8 + 4 + 1 = 13$, no long division needed.",
    "- Example: $f = X^3 - 1$ has root 1, so $X^3 - 1 = (X - 1)(X^2 + X + 1)$.",
    "The title spells it \"Bezmat\"; the theorem is Bezout's."
  ],
  11: [
    "! $a$ is a **root of order (multiplicity) $l$** if $f = (X - a)^l q$ with $q(a) \\neq 0$, i.e. $(X - a)^l$ divides $f$ but $(X - a)^{l+1}$ does not.",
    "- $l = 1$: simple root; $l > 1$: multiple root ($l = 2$ double, $l = 3$ triple).",
    "- Example: $X^3 - 3X + 2 = (X - 1)^2 (X + 2)$: 1 is a double root, $-2$ is a simple root.",
    "! The **formal derivative** of $f = \\sum_{i=0}^{n} a_i X^i$ is $f' = \\sum_{i=1}^{n} i a_i X^{i-1}$: the usual differentiation rule, but defined purely algebraically (no limits), so it works over any field.",
    "The notes write $\\forall i = \\overline{1, n}$ for the coefficients; it should be $i = \\overline{0, n}$."
  ],
  12: [
    "The formal derivative obeys the familiar rules: sum rule, product rule $(f_1 f_2)' = f_1' f_2 + f_1 f_2'$, and constants have derivative 0.",
    "! If $\\text{char} K = 0$: $a$ is a root of order exactly $l$ $\\iff$ $f(a) = f'(a) = \\dots = f^{(l-1)}(a) = 0$ and $f^{(l)}(a) \\neq 0$.",
    "- Example: $f = X^3 - 3X + 2$, $f' = 3X^2 - 3$, $f'' = 6X$. At 1: $f(1) = 0$, $f'(1) = 0$, $f''(1) = 6 \\neq 0$, so 1 is a double root.",
    "The notes put the condition as $0 = f'(a) = \\dots$; $f(a) = 0$ must also be included (it is the order-0 case).",
    "! **Taylor's formula**: for $\\deg f = n$, $f(X) = \\sum_{k=0}^{n} \\frac{f^{(k)}(a)}{k!}(X - a)^k$. It rewrites $f$ in powers of $(X - a)$; it is exact for polynomials (no remainder term). It needs the $k!$ to be invertible, e.g. $\\text{char} K = 0$."
  ],
  13: [
    "! Over a field, a nonzero polynomial has **at most $\\deg f$ roots** (counted with multiplicity).",
    "Proof idea: each root $a_i$ of order $l_i$ splits off a factor $(X - a_i)^{l_i}$, and degrees add up: $\\deg f = l_1 + \\dots + l_t + \\deg f_t \\geq l_1 + \\dots + l_t$.",
    "- Over a non-domain this fails: in $\\mathbb{Z}_8$, $X^2 - \\hat{1}$ has 4 roots $\\hat{1}, \\hat{3}, \\hat{5}, \\hat{7}$.",
    "Next proposition (continued on the next page): if $f$ has degree $n$ and $n$ roots $\\alpha_1, \\dots, \\alpha_n$ in $K$ (repeats allowed), we can relate the roots to the coefficients."
  ],
  14: [
    "If $f$ has all its roots in $K$, then $f = a_n (X - \\alpha_1) \\cdots (X - \\alpha_n)$. Expanding and comparing coefficients gives:",
    "! **Vieta's relations**: $$\\alpha_1 + \\dots + \\alpha_n = -\\frac{a_{n-1}}{a_n}, \\quad \\sum_{i<j} \\alpha_i \\alpha_j = \\frac{a_{n-2}}{a_n}, \\quad \\dots, \\quad \\alpha_1 \\cdots \\alpha_n = (-1)^n \\frac{a_0}{a_n}$$",
    "- Example: $X^3 - 6X^2 + 11X - 6$ has roots 1, 2, 3. Sum $= 6 = -\\frac{-6}{1}$; pairwise $2 + 3 + 6 = 11$; product $6 = (-1)^3 \\cdot \\frac{-6}{1}$.",
    "- Degree 2: $aX^2 + bX + c$ has $\\alpha_1 + \\alpha_2 = -\\frac{b}{a}$, $\\alpha_1 \\alpha_2 = \\frac{c}{a}$.",
    "The notes write the index range as $1 \\leq i < j < n$; it should be $j \\leq n$."
  ],
  15: [
    "Start of the next chapter (it is repeated at the beginning of Course 16). $K$ is a field.",
    "! $f \\mid g$ (\"$f$ divides $g$\", or \"$g$ is a multiple of $f$\") if $g = f \\cdot q$ for some $q \\in K[X]$.",
    "- Divisibility is reflexive ($f \\mid f$) and transitive.",
    "! $f_1 \\mid f_2$ and $f_2 \\mid f_1$ $\\iff$ $f_1 = a f_2$ for some nonzero constant $a \\in K$. Such polynomials are called **associated in divisibility**.",
    "- Example in $\\mathbb{Q}[X]$: $2X + 4$ and $X + 2$ divide each other; they are associated ($2X + 4 = 2(X + 2)$).",
    "- So, unlike in $\\mathbb{Z}$, divisibility on $K[X]$ is not antisymmetric: it is a preorder, not an order."
  ],
  16: [
    "Proof: write $f_2 = f_1 q_1$ and $f_1 = f_2 q_2$. Then $f_1 = f_1 q_1 q_2$.",
    "- If $f_1 \\neq 0$: cancel to get $q_1 q_2 = 1$; degrees add, so $\\deg q_1 + \\deg q_2 = 0$, so both are nonzero constants.",
    "- If $f_1 = 0$: then $f_2 = f_1 q_1 = 0$ too, and $f_1 = 1 \\cdot f_2$.",
    "The notes write $f_2 \\cdot q_1 = f_1$ in the second line; it should be $q_2$."
  ]
},
c16: {
  1: [
    "This course works in $K[X]$ with $K$ a field ($\\mathbb{Q}, \\mathbb{R}, \\mathbb{C}, \\mathbb{Z}_p$ with $p$ prime, ...).",
    "! $f_1 \\mid f_2$ if $f_2 = f_1 \\cdot u$ for some $u \\in K[X]$. Read \"$f_1$ divides $f_2$\" or \"$f_2$ is divisible by $f_1$\" (the notes use the Romanian-style symbol $f_2 \\vdots f_1$).",
    "! Recall: $f_1 \\mid f_2$ and $f_2 \\mid f_1$ $\\iff$ $f_1 = \\lambda f_2$ with $\\lambda \\in K$, $\\lambda \\neq 0$: $f_1, f_2$ are **associated in divisibility**.",
    "- Example: $X - 1$, $3X - 3$ and $-\\frac{1}{2}X + \\frac{1}{2}$ are all associated in $\\mathbb{Q}[X]$."
  ],
  2: [
    "! $d$ is **a gcd** of $f_1, f_2$ if (1) $d \\mid f_1$ and $d \\mid f_2$, and (2) every common divisor $h$ also divides $d$.",
    "! $l$ is **an lcm** of $f_1, f_2$ if (1) $f_1 \\mid l$ and $f_2 \\mid l$, and (2) every common multiple $h$ is divisible by $l$.",
    "\"Greatest\" here means greatest for divisibility, not for size; it ends up being a common divisor of largest degree.",
    "- Example: $f_1 = X^2 - 1 = (X - 1)(X + 1)$, $f_2 = X^2 + X - 2 = (X - 1)(X + 2)$. A gcd is $X - 1$; an lcm is $(X - 1)(X + 1)(X + 2)$."
  ],
  3: [
    "Gcd's are only determined up to a nonzero constant factor (any two are associated). To get one definite answer we choose the **monic** one, and write it $\\gcd(f_1, f_2)$; same for lcm.",
    "- Example: $2X - 2$ is a gcd of $X^2 - 1$ and $X^2 + X - 2$, but $\\gcd = X - 1$.",
    "! **Coprime**: $\\gcd(f_1, f_2) = 1$. Example: $X$ and $X + 1$.",
    "! **Extended Euclid / Bezout identity**: the gcd exists and there are $u, v \\in K[X]$ with $u f_1 + v f_2 = \\gcd(f_1, f_2)$.",
    "- Example: $1 \\cdot (X + 1) + (-1) \\cdot X = 1 = \\gcd(X + 1, X)$."
  ],
  4: [
    "! **Euclid's algorithm** for polynomials: divide repeatedly, replacing (dividend, divisor) by (divisor, remainder).",
    "$$f_1 = q_1 f_2 + r_1, \\quad f_2 = q_2 r_1 + r_2, \\quad r_1 = q_3 r_2 + r_3, \\quad \\dots$$",
    "Stop when a remainder is 0. The **last nonzero remainder** $r_t$ is a gcd. If $f_2 = 0$, the gcd is $f_1$.",
    "- It stops because degrees strictly drop: $\\deg f_2 > \\deg r_1 > \\deg r_2 > \\dots$, and degrees cannot drop forever.",
    "- To get $u, v$ in $u f_1 + v f_2 = \\gcd$: go back through the divisions, substituting each remainder.",
    "- Example: $f_1 = X^3 - 1$, $f_2 = X^2 - 1$. $X^3 - 1 = X(X^2 - 1) + (X - 1)$; $X^2 - 1 = (X + 1)(X - 1) + 0$. So the gcd is $X - 1$, and $X - 1 = 1 \\cdot f_1 - X \\cdot f_2$.",
    "The general step is written $r_{t-1} = q_{t+1} r_t + r_{t+1}$ with $r_{t+1} = 0$."
  ],
  5: [
    "Why the algorithm is correct. The key lemma: subtracting a multiple of one polynomial from the other does not change the common divisors.",
    "! $\\gcd(f_1, f_2) = \\gcd(f_2, f_1 - u f_2)$ for every $u \\in K[X]$.",
    "The notes write $\\gcd(f_1, f_1 - u f_2)$; that is wrong in general (e.g. $f_1 = X$, $f_2 = 1$, $u = X$ gives $\\gcd(X, 0) = X$, not 1). The chain right below uses the correct form $\\gcd(f_2, f_1 - q_1 f_2)$.",
    "Applying it at every step: $\\gcd(f_1, f_2) = \\gcd(f_2, r_1) = \\gcd(r_1, r_2) = \\dots = \\gcd(r_t, 0) = r_t$.",
    "! The algorithm's output need not be monic: divide by its leading coefficient to get $\\gcd$. Example: if the last remainder is $3X - 6$, then $\\gcd = X - 2$.",
    "Most facts about divisibility, gcd and lcm of integers carry over to $K[X]$."
  ],
  6: [
    "! If $f \\mid g h$ and $\\gcd(f, g) = 1$, then $f \\mid h$ (same as for integers). Proof: $1 = uf + vg$, multiply by $h$: $h = ufh + vgh$, and $f$ divides both terms.",
    "Next proposition: look at all nonzero combinations $M = \\{u f_1 + v f_2 \\neq 0\\}$.",
    "! The intended statement: a polynomial of **minimal degree** in $M$ is a gcd of $f_1, f_2$. The notes write \"any polynomial in $M$ is of minimal degree\", which is a garbled version of this.",
    "- Example: $f_1 = X^2$, $f_2 = X^2 + X$: $f_2 - f_1 = X \\in M$ has degree 1, and nothing in $M$ has degree 0 (every element is divisible by $X$). So $\\gcd = X$.",
    "The rest of the page is blank."
  ],
  7: [
    "! A nonconstant $f \\in K[X]$ is **irreducible** if it **cannot** be written as $f = f_1 f_2$ with both $f_1, f_2$ nonconstant. Equivalently: whenever $f = f_1 f_2$, one factor is a constant.",
    "The notes write \"if we can write\"; it should be \"if we cannot\" (the next bullet states it correctly).",
    "- Constants do not count as real factors: $X = 2 \\cdot \\frac{1}{2} X$ is a trivial splitting.",
    "! **Reducible**: $f = f_1 f_2$ with $0 < \\deg f_1 < \\deg f$ (the notes write $\\deg f_2$ at the end; it should be $\\deg f$).",
    "- Irreducible polynomials play the role of primes. Example: $X^2 - 4 = (X - 2)(X + 2)$ is reducible in $\\mathbb{Q}[X]$; $X^2 + 1$ is irreducible in $\\mathbb{R}[X]$."
  ],
  8: [
    "! **Unique factorization**: every nonconstant polynomial in $K[X]$ is a product of irreducibles, unique up to the order of the factors and multiplying factors by nonzero constants.",
    "- Example: $X^2 = X \\cdot X = (2X)(\\frac{1}{2}X)$ count as the same factorization.",
    "- Example in $\\mathbb{Q}[X]$: $X^3 - X = X(X - 1)(X + 1)$.",
    "! For any field there are **infinitely many irreducible polynomials** (like infinitely many primes).",
    "The red \"False\" marks a wrong step: $1 + f_1 \\cdots f_t$ need not be irreducible. The correct argument: $g = 1 + f_1 \\cdots f_t$ is nonconstant, so it has some irreducible factor, which would be one of the $f_i$. But then $f_i$ divides $g - f_1 \\cdots f_t = 1$, impossible. (Over an infinite field it is even simpler: all $X - a$ are irreducible.)"
  ],
  9: [
    "Quick tests for irreducibility:",
    "! 1) Every polynomial of degree 1 is irreducible.",
    "! 2) An irreducible polynomial of degree $\\geq 2$ has no root in $K$ (a root $a$ would give the factor $X - a$).",
    "! 3) If $\\deg f \\in \\{2, 3\\}$ and $f$ has no root in $K$, then $f$ is irreducible. (Any splitting of a degree 2 or 3 polynomial has a degree 1 factor, hence a root.)",
    "- Example: $X^3 + X + 1$ in $\\mathbb{Z}_2[X]$: $f(0) = 1$, $f(1) = 1$, no roots, so irreducible.",
    "4) The test only works up to degree 3: $(X^2 - 2)(X^2 - 3)$ has no rational root, yet it is reducible in $\\mathbb{Q}[X]$. Its factors are irreducible because $\\pm\\sqrt{2}, \\pm\\sqrt{3} \\notin \\mathbb{Q}$.",
    "Point 2 in the notes adds \"$\\Rightarrow f$ is irreducible\", which mixes it with point 3."
  ],
  10: [
    "Every degree 1 polynomial $aX + b$ ($a \\neq 0$) has exactly one root $-\\frac{b}{a} = -b a^{-1}$ in $K$.",
    "5) From Bezout: if $f(a) = 0$ then $(X - a) \\mid f$, so $f$ is reducible, **provided $\\deg f \\geq 2$** (the notes leave this out; $X - a$ itself has a root and is irreducible).",
    "! **Fundamental theorem of algebra** (D'Alembert-Gauss): every nonconstant $f \\in \\mathbb{C}[X]$ has a root in $\\mathbb{C}$. Equivalently, every such $f$ is a product of degree 1 factors.",
    "! So the irreducible polynomials of $\\mathbb{C}[X]$ are exactly those of degree 1.",
    "- Example: $X^2 + 1 = (X - i)(X + i)$ in $\\mathbb{C}[X]$."
  ],
  11: [
    "! Over $\\mathbb{R}$: the irreducible polynomials are those of degree 1, and those of degree 2, $aX^2 + bX + c$, with $b^2 - 4ac < 0$ (no real roots).",
    "Why: factor $f$ over $\\mathbb{C}$. Since $f$ has real coefficients, if $z$ is a root then so is its conjugate $\\bar{z}$. Group each non-real pair: $(X - z)(X - \\bar{z}) = X^2 - 2\\,\\text{Re}(z) X + |z|^2$, which has real coefficients and degree 2.",
    "So $f$ = (product of $X - z$ over real roots) $\\cdot$ (product of real quadratics over pairs of non-real roots), with the leading coefficient in front.",
    "- Example: $X^3 - 1 = (X - 1)(X^2 + X + 1)$ in $\\mathbb{R}[X]$, and $X^2 + X + 1$ has $b^2 - 4ac = -3 < 0$.",
    "- Example: $X^4 + 4 = (X^2 + 2X + 2)(X^2 - 2X + 2)$ is reducible over $\\mathbb{R}$ although it has no real root."
  ],
  12: [
    "Over $\\mathbb{Q}$ there is **no general criterion**: only sufficient tests exist.",
    "- First clear denominators: $f = \\frac{1}{N} g$ with $g \\in \\mathbb{Z}[X]$; $f$ and $g$ are irreducible together. We may also divide out the gcd of the coefficients, so $\\gcd(b_n, \\dots, b_0) = 1$.",
    "! Fact (Gauss's lemma): $g \\in \\mathbb{Z}[X]$ is irreducible in $\\mathbb{Q}[X]$ iff it cannot be split as $f_1 f_2$ with $f_1, f_2 \\in \\mathbb{Z}[X]$ nonconstant. So one only has to look at factorizations with integer coefficients.",
    "W.L.O.G. = without loss of generality. The notes write $\\Rightarrow$ between \"$f$ irreducible\" and \"$g$ irreducible\"; it is really $\\iff$."
  ],
  13: [
    "! **Cohn's criterion**: if a prime $p$ is written in base 10 as $p = \\overline{a_n \\dots a_1 a_0}$, then $a_n X^n + \\dots + a_1 X + a_0$ is irreducible in $\\mathbb{Q}[X]$.",
    "- 65537 is prime, so $6X^4 + 5X^3 + 5X^2 + 3X + 7$ is irreducible. (The notes' expansion of 65537 writes $4 \\cdot 10^3$ and $2 \\cdot 10^1$; it should be $5 \\cdot 10^2$ and $3 \\cdot 10^1$, matching the digits and the polynomial.)",
    "! **Eisenstein's criterion**: $f = a_n X^n + \\dots + a_0 \\in \\mathbb{Z}[X]$. If some prime $p$ satisfies",
    "- $p \\nmid a_n$ (does not divide the leading coefficient),",
    "- $p \\mid a_{n-1}, \\dots, a_1, a_0$ (divides all other coefficients),",
    "- $p^2 \\nmid a_0$,",
    "then $f$ is irreducible in $\\mathbb{Q}[X]$.",
    "- Example: $X^4 + 6X + 3$ with $p = 3$: $3 \\nmid 1$, $3 \\mid 6, 0, 0, 3$, $9 \\nmid 3$. Irreducible."
  ],
  14: [
    "Worked Eisenstein example: $f = 5X^7 - 6X^4 + 2X^3 - 10X + 102$ with $p = 2$.",
    "- $2 \\nmid 5$; $2$ divides all other coefficients $-6, 2, -10, 102$ and the missing ones (which are 0); $4 \\nmid 102$. So $f$ is irreducible in $\\mathbb{Q}[X]$ (\"2-Eisenstein\").",
    "Over $\\mathbb{Z}_p$ ($p$ prime) there is an algorithm, **Berlekamp's algorithm**, that factors any polynomial into irreducibles (no need to know details).",
    "! There are $(p - 1) p^n$ polynomials of degree exactly $n$ in $\\mathbb{Z}_p[X]$: $p - 1$ choices for the nonzero leading coefficient and $p$ choices for each of the other $n$ coefficients.",
    "- Example: in $\\mathbb{Z}_2[X]$ there are $1 \\cdot 2^2 = 4$ polynomials of degree 2: $X^2, X^2 + 1, X^2 + X, X^2 + X + 1$. Only $X^2 + X + 1$ is irreducible."
  ],
  15: [
    "! For every $n \\geq 2$ (in fact $n \\geq 1$) there is an irreducible polynomial of degree $n$ in $\\mathbb{Z}_p[X]$.",
    "! A **polynomial** is not the same thing as its **polynomial function** $\\tilde{f}: K \\to K$, $a \\mapsto f(a)$. Different polynomials can give the same function over a finite field.",
    "- Example: $f = X^2 + X + \\hat{1} \\in \\mathbb{Z}_2[X]$: $f(\\hat{0}) = \\hat{1}$ and $f(\\hat{1}) = \\hat{1} + \\hat{1} + \\hat{1} = \\hat{1}$. So $\\tilde{f}$ is the constant function 1, but $f$ is a degree 2 polynomial, not the constant polynomial $\\hat{1}$.",
    "- Similarly $X^2 + X$ gives the zero function on $\\mathbb{Z}_2$ but is not the zero polynomial. Over infinite fields like $\\mathbb{Q}, \\mathbb{R}$ this cannot happen."
  ]
}
});
