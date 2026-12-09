// Writer 5: explanations for seminars 5-8 and tutoring 2.
window.HUB_NOTES = Object.assign(window.HUB_NOTES || {}, {
  s5: {
    1: [
      "**Task:** for $a = 54$, $b = 17$ find $\\gcd(a,b)$, one pair of integers $(u,v)$ with $ua + vb = \\gcd(a,b)$, and then *all* such pairs. Here $(u,v) \\in \\mathbb{Z} \\times \\mathbb{Z}$ means \"a pair of integers\" and \"s.t.\" means \"such that\".",
      "**Method 1: Euclid's algorithm.** Divide with remainder, $a = b \\cdot q + r$, then replace $(a,b)$ by $(b,r)$ and repeat. The last nonzero remainder is the gcd:",
      "- $54 = 17 \\cdot 3 + 3$, $17 = 3 \\cdot 5 + 2$, $3 = 2 \\cdot 1 + 1$, $2 = 1 \\cdot 2 + 0$, so $\\gcd(54,17) = 1$.",
      "**Method 2: back-substitution (extended Euclid).** Start from the line that produced the gcd and replace each remainder by \"dividend minus quotient times divisor\", going upwards:",
      "- $1 = 3 - 2$, and $2 = 17 - 3 \\cdot 5$, so $1 = 3 \\cdot 6 - 17$; then $3 = 54 - 17 \\cdot 3$, so $1 = 6 \\cdot 54 - 19 \\cdot 17$.",
      "So $(u_0, v_0) = (6, -19)$. Check: $324 - 323 = 1$.",
      "! Bezout: for any integers $a, b$ (not both 0) there are integers $u, v$ with $ua + vb = \\gcd(a,b)$. Extended Euclid finds them."
    ],
    2: [
      "**All solutions of $54u + 17v = 1$.** Method: subtract the known solution from a general one.",
      "- $54u + 17v = 1$ and $54u_0 + 17v_0 = 1$ give $54(u - u_0) + 17(v - v_0) = 0$.",
      "- So $54 \\mid 17(v - v_0)$ (the symbol $\\mid$ reads \"divides\"). Because $\\gcd(54,17) = 1$, 54 must divide the other factor: $v - v_0 = 54k$ for some $k \\in \\mathbb{Z}$.",
      "- Plug back: $u - u_0 = -17k$.",
      "$$u = 6 - 17k,\\quad v = -19 + 54k,\\quad k \\in \\mathbb{Z}.$$",
      "For $k = 1$: $(-11, 35)$; for $k = 2$: $(-28, 89)$. Each step shifts $u$ by $-17$ and $v$ by $+54$, so the total $54u + 17v$ stays the same.",
      "! If $\\gcd(a,b) = d$ and $(u_0, v_0)$ is one solution of $ua + vb = d$, all solutions are $u = u_0 + \\frac{b}{d}k$, $v = v_0 - \\frac{a}{d}k$, $k \\in \\mathbb{Z}$. The key step uses: $a \\mid bc$ and $\\gcd(a,b) = 1$ imply $a \\mid c$."
    ],
    3: [
      "Same exercise with $a = 128$, $b = 36$, where the gcd is not 1.",
      "- Euclid: $128 = 36 \\cdot 3 + 20$, $36 = 20 \\cdot 1 + 16$, $20 = 16 \\cdot 1 + 4$, $16 = 4 \\cdot 4$. So $\\gcd = 4$. (The line $4 = 3 \\cdot 1 + 1$ at the bottom is a stray line, ignore it.)",
      "- Back-substitution: $4 = 20 - 16 = 20 - (36 - 20) = 2 \\cdot 20 - 36 = 2(128 - 3 \\cdot 36) - 36 = 2 \\cdot 128 - 7 \\cdot 36$. So $(u_0, v_0) = (2, -7)$; check $256 - 252 = 4$.",
      "Then subtract as before. The notes write the second equation as $u \\cdot 128 + v \\cdot 36 = 0$; it should be $= 4$ (both equal 4, so the difference is 0).",
      "- $128(u - u_0) = -36(v - v_0)$, divide by the gcd 4: $32(u - u_0) = -9(v - v_0)$, so $u - u_0 = \\frac{-9(v - v_0)}{32}$ must be an integer."
    ],
    4: [
      "Continuing $128u + 36v = 4$: $32 \\mid 9(v - v_0)$ and $\\gcd(32, 9) = 1$, so $32 \\mid v - v_0$, i.e. $v = v_0 + 32k$, and then $u = u_0 - 9k$.",
      "$$u = 2 - 9k,\\quad v = -7 + 32k,\\quad k \\in \\mathbb{Z}.$$",
      "The first line of $S$ writes $u = -9k + v_0$; it should be $u_0$. The second line has the right result.",
      "**New exercise:** $\\gcd(2^{128} - 1, 2^{36} - 1)$. Method: Euclid's algorithm on these huge numbers, using the trick $2^{m} - 1 = (2^{n} - 1) \\cdot 2^{m-n} + (2^{m-n} - 1)$. Each step subtracts 36 from the exponent: $128 \\to 92 \\to 56 \\to 20$. This is just Euclid on the exponents $128$ and $36$ in disguise."
    ],
    5: [
      "The three steps from the previous page are merged: $2^{128} - 1 = (2^{36} - 1)(2^{92} + 2^{56} + 2^{20}) + (2^{20} - 1)$, so the remainder is $2^{20} - 1$.",
      "- Then $36 \\to 20 \\to 16 \\to 4$, and $2^{16} - 1 = (2^4 - 1)(2^{12} + 2^8 + 2^4 + 1)$ divides exactly.",
      "- So $\\gcd(2^{128} - 1, 2^{36} - 1) = 2^4 - 1 = 15$. Note $\\gcd(128, 36) = 4$.",
      "! $\\gcd(a^n - 1, a^m - 1) = a^{\\gcd(n,m)} - 1$ for $a \\ge 2$ (homework: prove it with Euclid on exponents).",
      "Useful factorizations: $x^n - a^n = (x - a)(x^{n-1} + a x^{n-2} + \\ldots + a^{n-1})$ for every $n \\ge 2$, and $x^n + a^n = (x + a)(x^{n-1} - a x^{n-2} + \\ldots + a^{n-1})$ when $n$ is odd. The first one shows $2^k - 1 \\mid 2^{mk} - 1$. (The line $x^2 - 1 = (x - 1)$ is unfinished: $x^2 - 1 = (x - 1)(x + 1)$.)"
    ],
    6: [
      "**Homework:** $\\gcd(70, 21, 18)$ and $u, v, w$ with $70u + 21v + 18w = \\gcd$. It is solved at the start of seminar 6.",
      "**Proposition:** in Euclid's algorithm, every two steps the remainder drops below half: $r_{i+2} < \\frac{1}{2} r_i$. This is why Euclid is fast: the number of steps grows like the number of digits (logarithmically).",
      "Proof by contradiction. Write the step $r_i = r_{i+1} q_{i+2} + r_{i+2}$ with $0 \\le r_{i+2} < r_{i+1}$. Suppose $r_{i+2} \\ge \\frac{1}{2} r_i$. Then $2r_{i+2} \\ge r_{i+1} q_{i+2} + r_{i+2}$, i.e. $r_{i+2} \\ge r_{i+1} q_{i+2}$. Since $r_{i+2} < r_{i+1}$, this forces $q_{i+2} = 0$ (continued on the next page)."
    ],
    7: [
      "End of the proof: $q_{i+2} = 0$ would give $r_i = r_{i+2}$, but remainders strictly decrease, $r_{i+2} < r_{i+1} < r_i$. Contradiction, so $r_{i+2} < \\frac{1}{2} r_i$.",
      "**Euler's totient function** $\\varphi$ (phi): $\\varphi(n)$ is the number of $x$ with $1 \\le x < n$ and $\\gcd(n, x) = 1$, i.e. how many numbers below $n$ are coprime to $n$. By convention $\\varphi(1) = 1$.",
      "- Example: $\\varphi(10) = 4$ (the numbers 1, 3, 7, 9).",
      "- For a prime $p$ every $1, \\ldots, p-1$ is coprime to $p$, so $\\varphi(p) = p - 1$.",
      "- For a prime power $p^k$: $x$ is coprime to $p^k$ exactly when $p \\nmid x$ ($\\nmid$ = \"does not divide\"; the notes write $x \\nmid x$ by mistake). Among $1, \\ldots, p^k$ there are $p^{k-1}$ multiples of $p$, so",
      "! $\\varphi(p^k) = p^k - p^{k-1} = p^k\\left(1 - \\frac{1}{p}\\right)$. Example: $\\varphi(27) = 27 - 9 = 18$."
    ],
    8: [
      "**General formula.** If $n = p_1^{a_1} p_2^{a_2} \\cdots p_t^{a_t}$ with distinct primes $p_i$ and exponents $a_i > 0$:",
      "! $\\varphi(n) = n\\left(1 - \\frac{1}{p_1}\\right)\\left(1 - \\frac{1}{p_2}\\right)\\cdots\\left(1 - \\frac{1}{p_t}\\right)$.",
      "- Example: $\\varphi(60) = 60 \\cdot \\frac{1}{2} \\cdot \\frac{2}{3} \\cdot \\frac{4}{5} = 16$.",
      "The idea: $\\gcd(x, n) = 1$ exactly when **none** of the primes divides $x$. The notes write \"or\"; it should be \"and\": $p_1 \\nmid x$ and $p_2 \\nmid x$ and ... and $p_t \\nmid x$.",
      "Homework: prove the formula with the principle of inclusion and exclusion: count all $n$ numbers, subtract the multiples of each $p_i$ ($n/p_i$ of them), add back multiples of each $p_i p_j$, and so on. The result factors into the product above."
    ]
  },
  s6: {
    1: [
      "Solution of the homework from seminar 5: $\\gcd$ of **three** numbers as a combination of them.",
      "**Method:** do it in two rounds of extended Euclid. First $d_1 = \\gcd(70, 21) = \\alpha \\cdot 70 + \\beta \\cdot 21$, then $d = \\gcd(d_1, 18) = \\gamma d_1 + \\varepsilon \\cdot 18$. Substituting $d_1$ gives $d = \\gamma\\alpha \\cdot 70 + \\gamma\\beta \\cdot 21 + \\varepsilon \\cdot 18$.",
      "The notes stop at the method. With numbers: $70 = 21 \\cdot 3 + 7$, so $d_1 = 7 = 70 - 3 \\cdot 21$. Then $18 = 7 \\cdot 2 + 4$, $7 = 4 + 3$, $4 = 3 + 1$, so $1 = 2 \\cdot 18 - 5 \\cdot 7$. Altogether",
      "$$1 = -5 \\cdot 70 + 15 \\cdot 21 + 2 \\cdot 18.$$",
      "Check: $-350 + 315 + 36 = 1$. (The notes reuse the letters $u, v, w$ for the numbers 70, 21, 18; they are not the coefficients here.)"
    ],
    2: [
      "**Exercise:** 1) prove $\\widehat{17} \\in U(\\mathbb{Z}_{54})$, 2) find its inverse, 3) compute $|U(\\mathbb{Z}_{54})|$.",
      "Notation: $\\hat{a}$ is the residue class of $a$ modulo $n$, $\\mathbb{Z}_n = \\{\\hat{0}, \\ldots, \\widehat{n-1}\\}$, and $U(\\mathbb{Z}_n)$ is the set of **units**: classes with a multiplicative inverse. $|X|$ is the number of elements.",
      "**3) Method: $|U(\\mathbb{Z}_n)| = \\varphi(n)$.** Factor $54 = 2 \\cdot 3^3$ (the column on the left is repeated division by primes), so $\\varphi(54) = 54 \\cdot \\frac{1}{2} \\cdot \\frac{2}{3} = 18$.",
      "**2) First step:** Euclid's algorithm for $\\gcd(17, 54)$: remainders $3, 2, 1, 0$, so the gcd is 1. (Same divisions as in seminar 5, page 1.)",
      "! $\\hat{a} \\in U(\\mathbb{Z}_n) \\iff \\gcd(a, n) = 1$, and $|U(\\mathbb{Z}_n)| = \\varphi(n)$."
    ],
    3: [
      "**Finding the inverse with extended Euclid.** Back-substitution gives $1 = 6 \\cdot 54 - 19 \\cdot 17$.",
      "- Read this equation modulo 54: the term $6 \\cdot 54$ becomes $\\hat{0}$, so $\\widehat{-19} \\cdot \\widehat{17} = \\hat{1}$.",
      "- So $\\widehat{17}^{-1} = \\widehat{-19} = \\widehat{54 - 19} = \\widehat{35}$.",
      "Check: $17 \\cdot 35 = 595 = 11 \\cdot 54 + 1$.",
      "! To invert $\\hat{a}$ in $\\mathbb{Z}_n$: find $ua + vn = 1$ with extended Euclid; then $\\hat{a}^{-1} = \\hat{u}$ (shift $u$ into $0, \\ldots, n-1$ if negative)."
    ],
    4: [
      "**1)** Since $\\gcd(17, 54) = 1$, $\\widehat{17}$ is a unit. The general argument:",
      "- If $\\gcd(a, n) = 1$, Bezout gives $u a + v n = 1$. In $\\mathbb{Z}_n$, $\\hat{n} = \\hat{0}$, so $\\hat{u} \\cdot \\hat{a} + \\hat{0} = \\hat{1}$, i.e. $\\hat{a}^{-1} = \\hat{u}$.",
      "- (Conversely, if $\\hat{u}\\hat{a} = \\hat{1}$ then $ua - 1$ is a multiple of $n$, so any common divisor of $a$ and $n$ divides 1.)",
      "So the same Bezout equation proves invertibility (part 1) and gives the inverse (part 2)."
    ],
    5: [
      "**Proposition.** For $n \\ge 2$ the following are equivalent (T.F.A.E.): 1) $\\mathbb{Z}_n$ is a field; 2) $n$ is prime; 3) $\\mathbb{Z}_n$ is an integral domain (Romanian: \"inel integru\").",
      "- **Field:** every nonzero element is invertible, i.e. $U(\\mathbb{Z}_n) = \\mathbb{Z}_n \\setminus \\{\\hat{0}\\}$.",
      "- **Domain:** the product of two nonzero elements is nonzero; equivalently $\\hat{a}\\hat{b} = \\hat{0} \\Rightarrow \\hat{a} = \\hat{0}$ or $\\hat{b} = \\hat{0}$. The notes say \"no nonzero divisors\"; the correct term is **no zero divisors**.",
      "**Proof of 1) $\\iff$ 2):** field $\\iff |U(\\mathbb{Z}_n)| = n - 1$ ($\\hat{0}$ is never invertible) $\\iff \\varphi(n) = n - 1 \\iff$ every $1 \\le x \\le n-1$ is coprime to $n$ $\\iff n$ is prime.",
      "! $\\mathbb{Z}_n$ is a field $\\iff n$ is prime $\\iff \\mathbb{Z}_n$ has no zero divisors. Example: in $\\mathbb{Z}_6$, $\\hat{2} \\cdot \\hat{3} = \\hat{0}$, so $\\mathbb{Z}_6$ is not a domain."
    ],
    6: [
      "**Proof of 2) $\\iff$ 3):** $\\hat{a}\\hat{b} = \\hat{0}$ means $n \\mid ab$, and $\\hat{a} = \\hat{0}$ means $n \\mid a$. So \"domain\" says: $n \\mid ab \\Rightarrow n \\mid a$ or $n \\mid b$, which is exactly the property that characterizes primes (Euclid's lemma). If $n = rs$ with $1 < r, s < n$, then $\\hat{r}\\hat{s} = \\hat{0}$ is a counterexample.",
      "**Exercise: last two digits of $181^{365}$.** The last two digits are the remainder mod 100.",
      "- Reduce the base: $181 \\equiv 81 \\pmod{100}$.",
      "- Compute small powers until you hit 1: $81^2 \\equiv (-19)^2 = 361 \\equiv 61$, $81^3 \\equiv 81 \\cdot 61 = 4941 \\equiv 41$, $81^4 \\equiv 61^2 = 3721 \\equiv 21$, $81^5 \\equiv 21 \\cdot 81 = 1701 \\equiv 1$.",
      "- Since $365 = 5 \\cdot 73$: $81^{365} = (81^5)^{73} \\equiv 1$. The last two digits are **01**.",
      "! Method for $a^N \\bmod n$: reduce $a$ mod $n$, find a small $k$ with $a^k \\equiv 1$, write $N = kq + r$, then $a^N \\equiv a^r$."
    ],
    7: [
      "**Exercise: remainder of $131^{1111}$ divided by 9.** Same method.",
      "- $131 = 14 \\cdot 9 + 5$, so $131^{1111} \\equiv 5^{1111} \\pmod 9$.",
      "- Powers of 5 mod 9: $5, 7, 8, 4, 2, 1$. So $5^6 \\equiv 1$. (The fifth line is $5^5 \\equiv 5 \\cdot 4 = 20 \\equiv 2$; the notes label it $5^6$ by mistake.)",
      "- $1111 = 6 \\cdot 185 + 1$, so $5^{1111} = (5^6)^{185} \\cdot 5 \\equiv 5$. The remainder is **5**.",
      "Why $5^6 \\equiv 1$ was guaranteed: $U(\\mathbb{Z}_9)$ is a group with $\\varphi(9) = 6$ elements, and by **Lagrange's theorem** the order of any element divides the size of the group, so $x^6 = \\hat{1}$ for every unit $x$.",
      "! Euler's theorem: if $\\gcd(a, n) = 1$ then $a^{\\varphi(n)} \\equiv 1 \\pmod n$."
    ],
    8: [
      "**Fermat's little theorem:** if $p$ is prime and $p \\nmid a$, then $a^{p-1} \\equiv 1 \\pmod p$. It is Euler's theorem for $n = p$, since $|U(\\mathbb{Z}_p)| = p - 1$.",
      "**Fermat primality test** (input $n \\ge 2$, question: is $n$ prime?):",
      "- 1) Pick some $a$ with $\\gcd(a, n) = 1$ (the notes write $p \\nmid a$; it should be about $n$).",
      "- 2) If $a^{n-1} \\not\\equiv 1 \\pmod n$, then $n$ is certainly **not** prime (it would contradict Fermat). If $a^{n-1} \\equiv 1$, the test is inconclusive, so try another $a$.",
      "Such an $a$ with $a^{n-1} \\not\\equiv 1$ is called a **Fermat witness** (that $n$ is composite). Example: $n = 15$, $a = 2$: $2^{14} \\equiv 4 \\pmod{15}$, so 2 is a witness and 15 is composite.",
      "! Fermat: $p$ prime, $p \\nmid a \\Rightarrow a^{p-1} \\equiv 1 \\pmod p$."
    ],
    9: [
      "In practice the test is repeated with about 10 to 12 random values of $a$; if none is a witness, $n$ is declared \"probably prime\".",
      "**Carmichael number:** a composite number with no Fermat witness, i.e. $a^{n-1} \\equiv 1 \\pmod n$ for every $a$ coprime to $n$. These fool the Fermat test.",
      "**Exercise: 561 is a Carmichael number.** It is composite: $561 = 3 \\cdot 11 \\cdot 17$. We must show $a^{560} \\equiv 1 \\pmod{561}$ whenever $\\gcd(a, 561) = 1$.",
      "Side computation: $\\varphi(561) = 2 \\cdot 10 \\cdot 16 = 320$. Euler only gives $a^{320} \\equiv 1$, and 320 does not divide 560, so Euler alone is not enough; the trick is on the next page."
    ],
    10: [
      "**Method: split the modulus into its prime factors.** $\\gcd(a, 561) = 1$ means $a$ is coprime to 3, 11 and 17. Apply Fermat to each prime:",
      "- $a^2 \\equiv 1 \\pmod 3$, $a^{10} \\equiv 1 \\pmod{11}$, $a^{16} \\equiv 1 \\pmod{17}$ (the notes write mod 16 in the third line; it is mod 17).",
      "- The exponents $2, 10, 16$ all divide $560$ ($560 = 2 \\cdot 280 = 10 \\cdot 56 = 16 \\cdot 35$), so $a^{560} \\equiv 1$ modulo 3, 11 and 17.",
      "- So 3, 11 and 17 all divide $a^{560} - 1$. They are distinct primes, hence their product 561 divides it: $a^{560} \\equiv 1 \\pmod{561}$.",
      "So 561 is composite but has no Fermat witness. (It is the smallest Carmichael number.)",
      "! If $n = p_1 p_2 \\cdots p_k$ (distinct primes) and $p_i - 1 \\mid n - 1$ for each $i$, then $n$ is a Carmichael number (Korselt's criterion)."
    ]
  },
  s7: {
    1: [
      "**Exercise:** $f = 5X^{100} - 4X^{50} + 13X^8 + 9X + 31 \\in \\mathbb{R}[X]$ (polynomials with real coefficients). Find the remainder when dividing by $X - 1$, $3X + 1$, $X^2 - 1$, $(X+1)^2$ (and, as homework, $(X^2 - 1)(X+1)^2$). Long division is hopeless with degree 100, so we use evaluation.",
      "**1) Remainder theorem:** the remainder of $f$ divided by $X - a$ is the number $f(a)$. So $r = f(1) = 5 - 4 + 13 + 9 + 31 = 54$.",
      "**2)** Write $f = (3X + 1) d(X) + r$ with $\\deg r < 1$, so $r$ is a constant. Plug in the root $X = -\\frac{1}{3}$ of $3X + 1$: $r = f(-\\frac{1}{3})$. (The notes leave it there; the number is an ugly fraction.)",
      "! Division with remainder: $f = g \\cdot q + r$ with $\\deg r < \\deg g$. Plug in the roots of $g$ to kill the $g \\cdot q$ part."
    ],
    2: [
      "**3) Remainder by $X^2 - 1 = (X-1)(X+1)$.** The remainder has degree $< 2$, so $r = aX + b$. Plug in both roots:",
      "- $X = 1$: $f(1) = 54 = a + b$.",
      "- $X = -1$: even powers give $+$, odd powers give $-$: $f(-1) = 5 - 4 + 13 - 9 + 31 = 36 = -a + b$.",
      "- Adding: $2b = 90$, $b = 45$, $a = 9$.",
      "So $r = 9X + 45$. The notes write $9X + 54$ in the last line, a slip: check $r(1) = 54$ and $r(-1) = 36$ only with $b = 45$.",
      "**4) Remainder by $(X+1)^2$.** Again $r = aX + b$, but now $-1$ is a double root, so plugging in $X = -1$ gives only one equation: $-a + b = 36$. We need a second equation (next page)."
    ],
    3: [
      "**Method for a double root: differentiate.** From $f = (X+1)^2 d(X) + aX + b$, the product rule gives $f' = 2(X+1) d(X) + (X+1)^2 d'(X) + a$. At $X = -1$ the first two terms vanish, so $f'(-1) = a$.",
      "- $f' = 500X^{99} - 200X^{49} + 104X^7 + 9$, all odd powers, so $f'(-1) = -500 + 200 - 104 + 9 = -395$. Thus $a = -395$.",
      "- From $-a + b = 36$: $395 + b = 36$, so $b = -359$.",
      "Result: $r = -395X - 359$.",
      "! If $(X - c)^2$ divides $f - r$, then $f(c) = r(c)$ **and** $f'(c) = r'(c)$. Use this for remainders modulo squares."
    ],
    4: [
      "**Rational root theorem.** Let $f = a_n X^n + \\ldots + a_1 X + a_0 \\in \\mathbb{Z}[X]$ (integer coefficients), $a_n \\neq 0$.",
      "- 1) An integer root $c$ divides the constant term $a_0$.",
      "- 2) A rational root $\\frac{u}{v}$ in lowest terms ($\\gcd(u,v) = 1$) has $u \\mid a_0$ and $v \\mid a_n$.",
      "**Proof of 2):** plug in $\\frac{u}{v}$ and multiply by $v^n$: $a_n u^n + a_{n-1} u^{n-1} v + \\ldots + a_1 u v^{n-1} + a_0 v^n = 0$.",
      "- Every term except the first contains $v$, so $v \\mid a_n u^n$. As $\\gcd(u, v) = 1$, $v$ shares nothing with $u^n$, so $v \\mid a_n$.",
      "- Every term except the last contains $u$, so $u \\mid a_0 v^n$, hence $u \\mid a_0$.",
      "! Candidates for rational roots: $\\pm\\frac{\\text{divisor of } a_0}{\\text{divisor of } a_n}$. Test them one by one (Horner)."
    ],
    5: [
      "**Exercise:** write $f_1 = X^4 + 6X^3 - 22X + 15$ as a product of degree 1 polynomials in $\\mathbb{R}[X]$, if possible.",
      "- Candidates (from the rational root theorem, $a_n = 1$): divisors of 15, i.e. $\\pm 1, \\pm 3, \\pm 5, \\pm 15$.",
      "- **Horner's scheme:** write the coefficients $1, 6, 0, -22, 15$ (do not forget the 0 for $X^2$). For the root 1, bring down the 1, then each next entry is (previous entry times 1) plus the coefficient: $1, 7, 7, -15, 0$. Last entry 0 means $f_1(1) = 0$ and the quotient is $X^3 + 7X^2 + 7X - 15$.",
      "- Try 1 again: $1, 8, 15, 0$. So 1 is a double root and the quotient is $X^2 + 8X + 15$ (the notes write $15X$ by mistake).",
      "- $X^2 + 8X + 15 = (X+3)(X+5)$.",
      "$$f_1 = (X - 1)^2 (X + 3)(X + 5).$$",
      "Homework answer: $f_2 = 6X^4 - X^3 - 40X^2 - 31X - 6 = (X - 3)(X + 2)(2X + 1)(3X + 1)$."
    ]
  },
  s8: {
    1: [
      "**Exercise 1:** find all $f \\in \\mathbb{R}[X]$ with $\\deg f \\le 3$ whose remainder by $X + 1$ is 3 and whose remainder by $(X - 2)^2$ is $X + 4$.",
      "**Method:** write $f$ with unknown coefficients, $f = aX^3 + bX^2 + cX + d$, turn each condition into a linear equation, solve the system.",
      "- Remainder 3 by $X + 1$: by the remainder theorem $f(-1) = 3$, i.e. $-a + b - c + d = 3$.",
      "- Remainder $X + 4$ by $(X-2)^2$: plug in $X = 2$: $f(2) = 2 + 4 = 6$, i.e. $8a + 4b + 2c + d = 6$.",
      "Since 2 is a double root of the divisor, one more equation comes from the derivative (next page)."
    ],
    2: [
      "Differentiate $f = (X-2)^2 q_2 + X + 4$: $f' = (X-2)[2q_2 + (X-2)q_2'] + 1$, so $f'(2) = 1$. Also $f' = 3aX^2 + 2bX + c$, giving $12a + 4b + c = 1$.",
      "**Solve by Gaussian elimination** (row operations $E_2 \\to E_2 + 8E_1$ means: replace equation 2 by itself plus 8 times equation 1). The goal is to remove $a$ from equations 2 and 3:",
      "- $E_2 + 8E_1$: $12b - 6c + 9d = 30$.",
      "- $E_3 + 12E_1$: $16b - 11c + 12d = 37$.",
      "- $E_3 - \\frac{16}{12}E_2$ removes $b$ and, luckily, $d$ too: $-3c = -3$, so $c = 1$.",
      "Three equations, four unknowns: one unknown stays free."
    ],
    3: [
      "With $c = 1$: $12b + 9d = 36$, i.e. $4b + 3d = 12$, and $-a + b + d = 4$.",
      "- Take $d = t$ as the free parameter ($t \\in \\mathbb{R}$). Then $b = 3 - \\frac{3}{4}t$ and $a = b + d - 4 = -1 + \\frac{1}{4}t$.",
      "$$f = \\left(-1 + \\tfrac{t}{4}\\right)X^3 + \\left(3 - \\tfrac{3t}{4}\\right)X^2 + X + t,\\quad t \\in \\mathbb{R}.$$",
      "Check with $t = 0$: $f = -X^3 + 3X^2 + X$; $f(-1) = 1 + 3 - 1 = 3$, $f(2) = -8 + 12 + 2 = 6$, $f'(2) = -12 + 12 + 1 = 1$. Correct.",
      "(For $t = 4$ the $X^3$ term vanishes and $f$ has degree 2; still allowed since the degree only has to be $\\le 3$.)"
    ],
    4: [
      "**Exercise 2:** $\\gcd(f, g)$ for $f = X^5 - 2X^4 + 3X - 1$ and $g = X^3 + X + 2$, with **Euclid's algorithm for polynomials**: divide, then divide the divisor by the remainder, until the remainder is 0.",
      "- Long division of $f$ by $g$ (write the missing powers with 0 coefficients): quotient $X^2 - 2X - 1$, remainder $8X + 1$. Stop when the remainder's degree is below 3.",
      "- Next divide $g$ by $8X + 1$: quotient $\\frac{1}{8}X^2 - \\frac{1}{64}X + \\frac{65}{512}$. Fractions appear because we work over $\\mathbb{R}$ (any field is fine).",
      "Shortcut for this step: the remainder of $g$ by $8X + 1$ is just $g(-\\frac{1}{8}) = -\\frac{1}{512} - \\frac{1}{8} + 2 = \\frac{959}{512}$."
    ],
    5: [
      "The remainder of $g$ by $8X + 1$ is the nonzero constant $\\frac{959}{512}$. Dividing $8X + 1$ by a nonzero constant leaves remainder 0, so the algorithm stops: the last nonzero remainder is $\\frac{959}{512}$.",
      "- A gcd of polynomials is defined up to a nonzero constant factor (the symbol $\\sim$ means \"associated\": equal up to such a factor). So $\\gcd(f, g) \\sim 1$, and we normalize it to the monic gcd 1.",
      "- Conclusion: $f$ and $g$ are **coprime**.",
      "! In $K[X]$ ($K$ a field), the gcd is the last nonzero remainder in Euclid's algorithm, made monic. A nonzero constant gcd means coprime.",
      "Homework: Bezout for polynomials, find $u, v$ with $uf + vg = 1$ (back-substitute exactly as with integers)."
    ],
    6: [
      "**Another method: factor both into irreducibles** and compare.",
      "- $g(-1) = -1 - 1 + 2 = 0$, so $X + 1 \\mid g$. Horner with $-1$ on $1, 0, 1, 2$ gives $1, -1, 2, 0$: $g = (X+1)(X^2 - X + 2)$.",
      "- $X^2 - X + 2$ has $\\Delta = 1 - 8 = -7 < 0$, so no real roots: it is irreducible in $\\mathbb{R}[X]$.",
      "- So a common factor of $f$ and $g$ would have to be $X + 1$ or $X^2 - X + 2$. First: $f(-1) = -1 - 2 - 3 - 1 = -7 \\neq 0$, so $X + 1 \\nmid f$.",
      "! In $\\mathbb{R}[X]$ the irreducible polynomials are those of degree 1 and those of degree 2 with $\\Delta < 0$."
    ],
    7: [
      "Second candidate: divide $f$ by $X^2 - X + 2$. Quotient $X^3 - X^2 - 3X - 1$.",
      "- The last subtraction is $(-X^2 + 9X - 1) - (-X^2 + X - 2) = 8X + 1$. The notes write $8X - 1$; the correct remainder is $8X + 1$. Either way it is nonzero.",
      "- So $X^2 - X + 2 \\nmid f$. Neither irreducible factor of $g$ divides $f$, hence $\\gcd(f, g) = 1$: $f$ and $g$ are coprime, the same answer as Euclid's algorithm."
    ],
    8: [
      "**Exercise 3:** prove $f = X^4 + 3X^3 - 5$ is irreducible in $\\mathbb{Q}[X]$ (cannot be written as a product of two non-constant polynomials with rational coefficients).",
      "**Step 1, no degree 1 factor:** a factor $X - a$ means a rational root $a = \\frac{u}{v}$, with $u \\mid -5$, $v \\mid 1$ (rational root theorem). Candidates $\\pm 1, \\pm 5$: $f(1) = -1$, $f(-1) = -7$, $f(5) = 995$, $f(-5) = 245$. All odd, none 0.",
      "- A degree 3 factor would come with a degree 1 cofactor, so that is excluded too.",
      "**Step 2:** the only remaining possibility is a product of two degree 2 factors. By Gauss's lemma (the gcd of the coefficients of $f$ is 1), if $f$ factors over $\\mathbb{Q}$ it also factors with **integer** coefficients, so we may look for factors in $\\mathbb{Z}[X]$.",
      "! Degree 2 or 3 over a field: irreducible $\\iff$ no roots. Degree 4: also rule out two quadratic factors."
    ],
    9: [
      "**Method: identify coefficients.** Write $f = (aX^2 + bX + c)(dX^2 + eX + f)$ with integers (here $f$ is reused as a letter for a coefficient), multiply out and match with $X^4 + 3X^3 + 0X^2 + 0X - 5$:",
      "- $X^4$: $ad = 1$; $X^3$: $ae + bd = 3$; $X^2$: $af + be + cd = 0$; $X^1$: $bf + ce = 0$; $X^0$: $cf = -5$.",
      "- $ad = 1$ in integers means $a = d = 1$ or $a = d = -1$. The second case is the first with both factors multiplied by $-1$, so assume $a = d = 1$.",
      "Remaining system: $b + e = 3$, $f + be + c = 0$, $bf + ce = 0$, $cf = -5$."
    ],
    10: [
      "$cf = -5$ gives four cases for $(c, f)$: $(1,-5)$, $(-1,5)$, $(5,-1)$, $(-5,1)$.",
      "- **Case I** $(1, -5)$: $-5 + be + 1 = 0$ gives $be = 4$ (the notes write $5 + be + 1$, but the result $be = 4$ is right); $-5b + e = 0$ gives $e = 5b$. Then $5b^2 = 4$: no integer $b$.",
      "- **Case II** $(-1, 5)$: $be = -4$, $e = 5b$, and $b + e = 3$. The pairs with $b + e = 3$, $be = -4$ are $\\{4, -1\\}$ (roots of $z^2 - 3z - 4$), and neither satisfies $e = 5b$. (Even quicker: $5b^2 = -4$ is impossible.)",
      "- Cases III and IV are not written; they are the same as I and II with the two factors swapped: $(5,-1)$ gives $b = 5e$, $be = -4$, so $5e^2 = -4$; $(-5,1)$ gives $b = 5e$, $5e^2 = 4$. Both impossible.",
      "No case works, so $f$ has no quadratic factors either: $X^4 + 3X^3 - 5$ is **irreducible over $\\mathbb{Q}$**."
    ]
  },
  t2: {
    1: [
      "This document is a tutoring session by older students with **solved test models**: it shows the kind of problems the partial test contains. The notes mix English and Romanian.",
      "**Problem 1 (type: linear Diophantine equation).** Find all integers $u, v$ with $145u + 56v = 1$.",
      "- Euclid: remainders $33, 23, 10, 3, 1, 0$, so $\\gcd(145, 56) = 1$ and the equation has solutions.",
      "- Back-substitution starts: $1 = 10 - 3 \\cdot 3 = 10 - 3(23 - 2 \\cdot 10) = 7 \\cdot 10 - 3 \\cdot 23 = 7(33 - 23) - 3 \\cdot 23$ (continues on the next page).",
      "! $au + bv = c$ has integer solutions $\\iff \\gcd(a,b) \\mid c$."
    ],
    2: [
      "Continuing: $= 7 \\cdot 33 - 10 \\cdot 23 = 17 \\cdot 33 - 10 \\cdot 56 = 17 \\cdot 145 - 44 \\cdot 56$. So $u_0 = 17$, $v_0 = -44$. Check: $2465 - 2464 = 1$.",
      "**All solutions:** subtract $145 \\cdot 17 - 56 \\cdot 44 = 1$ from $145u + 56v = 1$:",
      "- $145(u - 17) + 56(v + 44) = 0$ (the notes write $= 1$; the difference of the two equations is 0).",
      "- So $56 \\mid 145(u - 17)$, and since $\\gcd(56, 145) = 1$, $56 \\mid u - 17$: $u = 56k + 17$. Substituting back (\"analog\" = similarly), $v = -145k - 44$.",
      "Same method as seminar 5, pages 1 and 2."
    ],
    3: [
      "Answer to problem 1: $\\{(56k + 17, -145k - 44) \\mid k \\in \\mathbb{Z}\\}$.",
      "**Problem 2 (type: functions, injectivity/surjectivity, image and preimage).** $f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = x^2 - 4x + 3$ for $x > 1$ and $f(x) = -x + 5$ for $x \\le 1$.",
      "- Completing the square: $x^2 - 4x + 3 = (x - 2)^2 - 1$, a parabola with vertex $V(2, -1)$ (vertex formula $V(-\\frac{b}{2a}, -\\frac{\\Delta}{4a})$).",
      "- Reminder: $f$ is **injective** if $x_1 \\neq x_2 \\Rightarrow f(x_1) \\neq f(x_2)$ (equivalently $f(x_1) = f(x_2) \\Rightarrow x_1 = x_2$). The notes' line is garbled.",
      "! To disprove injectivity, find two different inputs with the same output. To disprove surjectivity, find a value that is never reached."
    ],
    4: [
      "The parabola cuts the $x$-axis at 1 and 3. The line piece gives $f(1) = 4$, $f(0) = 5$.",
      "Graph: for $x \\le 1$ a decreasing line with values $[4, +\\infty)$; for $x > 1$ the parabola, values $[-1, +\\infty)$ (minimum $-1$ at $x = 2$).",
      "\"Din graf $\\Rightarrow$ nu e inj., nici surj.\" = \"from the graph: not injective, nor surjective\".",
      "- Not injective: e.g. $f(1.5) = f(2.5) = -0.75$ (symmetric around the vertex), or $f(0) = 5 = f(2 + \\sqrt{6})$.",
      "- Not surjective: $\\operatorname{Im} f = [-1, +\\infty) \\neq \\mathbb{R}$; e.g. $-2$ is never reached."
    ],
    5: [
      "**b) Image $f((-1, 4))$:** the set of values $f(x)$ for $-1 < x < 4$. Split at 1:",
      "- $x \\in (-1, 1]$: $-x + 5$ decreases from 6 (not reached, $-1$ is excluded) to 4 (reached): $[4, 6)$. The notes write $[4, 6]$; 6 should be excluded.",
      "- $x \\in (1, 4)$: $(x-2)^2 - 1$ goes from 0 down to $-1$ (at $x = 2$, reached) and up to 3 (at $x = 4$, excluded): $[-1, 3)$. The notes write $(-1, 3]$; it should be $[-1, 3)$.",
      "- Correct answer: $f((-1, 4)) = [-1, 3) \\cup [4, 6)$.",
      "**Preimage $f^{-1}((-1, 5))$:** all $x$ with $-1 < f(x) < 5$. Solve the boundary equations on each piece: $x^2 - 4x + 3 = 5$ gives $x = 2 \\pm \\sqrt{6}$; on the line, $-x + 5 = -1$ gives $x = 6$ (not $\\le 1$), $-x + 5 = 5$ gives $x = 0$. So the line piece contributes $(0, 1]$.",
      "! Image: plug in the set. Preimage: solve the inequality. Always split a piecewise function at the break point and watch open/closed ends."
    ],
    6: [
      "Parabola piece: $-1 < (x - 2)^2 - 1 < 5$ means $0 < (x-2)^2 < 6$, so $x \\neq 2$ and $2 - \\sqrt{6} < x < 2 + \\sqrt{6}$; with $x > 1$ this is $(1, 2) \\cup (2, 2 + \\sqrt{6})$. Together with $(0, 1]$:",
      "$$f^{-1}((-1,5)) = (0, 2 + \\sqrt{6}) \\setminus \\{2\\}.$$",
      "**Problem 3 (type: equivalence relation, class, system of representatives).** On $\\mathbb{R}^* \\times \\mathbb{R}^*$ ($\\mathbb{R}^* = \\mathbb{R} \\setminus \\{0\\}$): $(x,y) \\sim (a,b) \\iff xa > 0$ and $yb > 0$ (\"și\" = and), i.e. same sign in each coordinate.",
      "- **R (reflexive):** $x \\cdot x = x^2 > 0$ and $y^2 > 0$, true because $x, y \\neq 0$ (\"adev. pt. că\" = true because).",
      "- **S (symmetric):** $xa > 0 \\iff ax > 0$ (multiplication is commutative), same for $y, b$."
    ],
    7: [
      "- **T (transitive):** from $xa > 0$ and $am > 0$, multiply: $x a^2 m > 0$. Since $a^2 > 0$, divide by it: $xm > 0$. Same for the second coordinate: $yn > 0$ (the notes write $yb > 0$, a slip). So $(x,y) \\sim (m,n)$.",
      "R, S, T hold, so $\\sim$ is an **equivalence relation**. The notes end with \"rel. de simetrie\"; it should be \"relație de echivalență\" (equivalence relation).",
      "! Equivalence relation = reflexive + symmetric + transitive. In a test, prove each property separately with \"for all\" ($\\forall$) elements."
    ],
    8: [
      "**b) The class of $(-1, 5)$** (\"fie\" = let): $(-1,5) \\sim (a,b) \\iff -a > 0$ and $5b > 0 \\iff a < 0, b > 0$. So $[(-1,5)]$ is the whole open second quadrant $(-\\infty, 0) \\times (0, +\\infty)$.",
      "**c) SI = system of representatives** (Romanian \"sistem de reprezentanți\"): one element from each class. The classes are the four open quadrants, so the quotient set has 4 elements and a natural choice is",
      "$$S = \\{(1,1), (-1,1), (1,-1), (-1,-1)\\}.$$",
      "! The equivalence classes of a relation form a partition of the set; a system of representatives picks exactly one element from each class."
    ],
    9: [
      "**Problem (type: relation defined by a function, the \"kernel\" of $f$).** On $\\mathbb{R}$: $x \\sim y \\iff (x^2 + 2x + 5)^2 = (y^2 + 2y + 5)^2$, i.e. $f(x) = f(y)$ for $f(x) = (x^2 + 2x + 5)^2$. This relation is written $\\sim_f$.",
      "- **a)** R, S, T follow directly from the properties of $=$: $f(x) = f(x)$; $f(x) = f(y) \\Rightarrow f(y) = f(x)$; $f(x) = f(y)$ and $f(y) = f(z)$ give $f(x) = f(z)$.",
      "- **c)** The notes write $S = \\operatorname{Im} f = [16, +\\infty)$, citing the universal property (\"prop. de universalitate\"). That property says the classes are in bijection with $\\operatorname{Im} f$, but $\\operatorname{Im} f$ is not a system of representatives: the class $\\{0, -2\\}$ has no element in $[16, +\\infty)$. A correct system is $[-1, +\\infty)$ (see below).",
      "- Why 16: $x^2 + 2x + 5 = (x+1)^2 + 4 \\ge 4$, with minimum 4 at $x = -1$, and squaring keeps the order for positive numbers, so $f(x) \\ge 16$, and every value $\\ge 16$ is reached.",
      "Concretely, $f(x) = f(y) \\iff (x+1)^2 = (y+1)^2 \\iff y = x$ or $y = -2 - x$, so each class is $\\{x, -2 - x\\}$, and $[-1, +\\infty)$ contains exactly one element of each class: a system of representatives.",
      "! Any function $f$ defines the equivalence $x \\sim_f y \\iff f(x) = f(y)$; its classes are the nonempty preimages $f^{-1}(\\{c\\})$."
    ],
    10: [
      "**d)** $\\mathbb{R}/_\\sim \\simeq [16, +\\infty)$: the quotient set is in bijection with the image of $f$ (\"mereu cf. prop. de universalitate\" = always, by the universal property).",
      "- $\\mathbb{R}/_\\sim$ is the **quotient set** (\"mulțimea factor\"): the set of all equivalence classes. $\\hat{x}$ denotes the class of $x$.",
      "- The bijection is $F(\\hat{x}) = f(x)$. It must be **well defined** (\"bine def.\"): the value must not depend on which representative we pick, i.e. $x \\sim y \\Rightarrow f(x) = f(y)$, true by the definition of $\\sim$.",
      "- Injective: $F(\\hat{x}) = F(\\hat{y}) \\Rightarrow f(x) = f(y) \\Rightarrow x \\sim y \\Rightarrow \\hat{x} = \\hat{y}$. Surjective onto $\\operatorname{Im} f$ by construction.",
      "! Universal property: for any $f : A \\to B$, $A/_{\\sim_f} \\simeq \\operatorname{Im} f$ via $\\hat{x} \\mapsto f(x)$."
    ],
    11: [
      "**Seminar-style exercise (type: huge power modulo n):** find $17^{200} \\bmod 29$ (\"aflați\" = find). Two tools:",
      "- **Fermat's little theorem** (\"Mica teoremă a lui Fermat\"): $a^{p-1} \\equiv 1 \\pmod p$ if $p$ prime and $\\gcd(a,p) = 1$.",
      "- **Euler's theorem** (\"Th. lui Euler\"): $a^{\\varphi(n)} \\equiv 1 \\pmod n$ if $\\gcd(a,n) = 1$, where $\\varphi(n)$ counts the numbers below $n$ coprime to $n$ (\"câte nr. < n sunt coprime cu n\"). Example: $\\varphi(6) = 2$ (1 and 5).",
      "- Formula: $\\varphi(p) = p - 1$, and for $n = p_1^{e_1} \\cdots p_k^{e_k}$, $\\varphi(n) = n(1 - \\frac{1}{p_1}) \\cdots (1 - \\frac{1}{p_k})$. The notes write $1 - \\frac{1}{e_i}$; it must be the primes $p_i$, not the exponents."
    ],
    12: [
      "**Method I: fast exponentiation** (\"exponențiere rapidă\", repeated squaring): split the exponent in halves, $17^{200} = (17^{100})^2$, $17^{100} = (17^{50})^2$, $17^{50} = (17^{25})^2$, $17^{25} = 17 \\cdot 17^{24}$, ... Reduce mod 29 after every multiplication. Only about $\\log_2 200 \\approx 8$ squarings are needed.",
      "**Method II: Fermat** (\"aplicați\" = apply). 29 is prime and $29 \\nmid 17$, so $17^{28} \\equiv 1 \\pmod{29}$.",
      "- Divide the exponent by 28: $200 = 7 \\cdot 28 + 4$.",
      "- $17^{200} = (17^{28})^7 \\cdot 17^4 \\equiv 17^4 \\pmod{29}$."
    ],
    13: [
      "So $17^{200} \\equiv 17^4$. The notes stop here; finish: $17^2 = 289 = 9 \\cdot 29 + 28 \\equiv -1$, so $17^4 \\equiv (-1)^2 = 1$. **Answer: 1.**",
      "**Original test exercise:** remainder of $N = 774^{248}$ divided by 7 (\"aflați restul împărțirii lui N la 7\"). The next line uses exponent 148; the notes are inconsistent. With Fermat: $774 \\equiv 4 \\pmod 7$ and $4^3 = 64 \\equiv 1$; for exponent 148 the answer is $4$, for 248 it is $2$.",
      "**Modified exercise:** remainder modulo 35. Fermat does not apply (\"nu merge ... fiindcă 35 nu e prim\" = it does not work because 35 is not prime), so use Euler instead.",
      "! Modulus prime: Fermat with exponent $p - 1$. Modulus composite: Euler with exponent $\\varphi(n)$ (check $\\gcd(a, n) = 1$)."
    ],
    14: [
      "**Euler for $774^{148} \\bmod 35$.** $35 = 5 \\cdot 7$, so $\\varphi(35) = 35 \\cdot \\frac{4}{5} \\cdot \\frac{6}{7} = 24$. Also $\\gcd(774, 35) = 1$ ($774 = 2 \\cdot 3^2 \\cdot 43$).",
      "- $774^{24} \\equiv 1 \\pmod{35}$, and $148 = 6 \\cdot 24 + 4$, so $774^{148} \\equiv 774^4$.",
      "- Reduce the base: $774 = 22 \\cdot 35 + 4$, so $774 \\equiv 4$.",
      "- $4^4 = 256 = 7 \\cdot 35 + 11$. The notes stop at \"256 mod 35\": **the answer is 11.**",
      "(With the exponent 248 from the statement: $248 = 10 \\cdot 24 + 8$ and $4^8 = 11^2 = 121 \\equiv 16$.)"
    ],
    15: [
      "**Homework (\"temă\"):** $123^{321} \\bmod 7$. Hint: $123 \\equiv 4$, $4^3 \\equiv 1 \\pmod 7$ and $321 = 3 \\cdot 107$, so the answer is 1.",
      "**Test problem from series 13 (type: proof with sets and images):** $f : A \\to B$, $A_1, A_2 \\subseteq A$. Show $f(A_1 \\cup A_2) = f(A_1) \\cup f(A_2)$. Here $f(X) = \\{f(x) \\mid x \\in X\\}$ is the image of a set.",
      "**Method: double inclusion** (\"dublă incluziune\"): $X = Y \\iff X \\subseteq Y$ and $Y \\subseteq X$.",
      "- To prove $X \\subseteq Y$ in general (\"mod general\"): take an arbitrary element of $X$ (\"aleg un x oarecare din X\") and show it belongs to $Y$.",
      "! Set equalities in tests: prove both inclusions, each time starting with \"let $y$ be an arbitrary element of the left side\"."
    ],
    16: [
      "**Inclusion (1): $f(A_1 \\cup A_2) \\subseteq f(A_1) \\cup f(A_2)$.** Let $y \\in f(A_1 \\cup A_2)$ (\"fie\" = let). Then $y = f(x)$ for some $x \\in A_1 \\cup A_2$, so $x \\in A_1$ or $x \\in A_2$ (\"sau\" = or). Hence $y = f(x) \\in f(A_1)$ or $y \\in f(A_2)$, i.e. $y \\in f(A_1) \\cup f(A_2)$. Correct.",
      "**Inclusion (2): $f(A_1) \\cup f(A_2) \\subseteq f(A_1 \\cup A_2)$.** Let $y \\in f(A_1) \\cup f(A_2)$. The notes write $f^{-1}(y) = x$, which is wrong: $f$ need not be invertible. The right step is in the next page's explanation."
    ],
    17: [
      "The correct version of inclusion (2): $y \\in f(A_1)$ or $y \\in f(A_2)$. If $y \\in f(A_1)$, there is $x \\in A_1$ with $y = f(x)$; then $x \\in A_1 \\cup A_2$, so $y \\in f(A_1 \\cup A_2)$. The case $y \\in f(A_2)$ is the same.",
      "- The notes label the result $f(A_1 \\cup A_2) \\subseteq f(A_1) \\cup f(A_2)$ (2), but what was just proved is the reverse inclusion $f(A_1) \\cup f(A_2) \\subseteq f(A_1 \\cup A_2)$.",
      "From (1) and (2): $f(A_1 \\cup A_2) = f(A_1) \\cup f(A_2)$.",
      "! Images respect unions: $f(A_1 \\cup A_2) = f(A_1) \\cup f(A_2)$. For intersections only $f(A_1 \\cap A_2) \\subseteq f(A_1) \\cap f(A_2)$ holds (equality if $f$ is injective)."
    ]
  }
});
