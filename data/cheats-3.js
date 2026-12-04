// Writer 3: formula sheet rows for courses 12-16. [what, meaning, docId, page, kind]
window.HUB_CMDS = (window.HUB_CMDS || []).concat([
  // Course 12
  ["prime / composite", "$n \\neq 0, \\pm 1$ is composite if $n = ab$ with $a, b \\neq \\pm 1$; otherwise prime. $n$ prime iff $-n$ prime.", "c12", 1, "d"],
  ["$M_n = 2^n - 1$", "Mersenne number. $M_n$ prime $\\Rightarrow n$ prime (not conversely: $M_{11} = 23 \\cdot 89$).", "c12", 2, "f"],
  ["trial division up to $\\sqrt{n}$", "$n$ is prime iff no prime $d \\leq \\sqrt{n}$ divides it.", "c12", 3, "m"],
  ["$p \\mid ab \\Rightarrow p \\mid a$ or $p \\mid b$", "Holds for all $a, b$ exactly when $p$ is prime.", "c12", 4, "t"],
  ["$n = \\pm p_1^{a_1} \\cdots p_t^{a_t}$", "Fundamental theorem of arithmetic: factorization into primes exists and is unique up to order and signs.", "c12", 5, "t"],
  ["infinitely many primes", "Proof: $p_1 \\cdots p_n + 1$ is divisible by none of $p_1, \\dots, p_n$.", "c12", 7, "t"],
  ["$\\pi(x) \\sim \\frac{x}{\\ln x}$", "Prime number theorem: about $x / \\ln x$ primes up to $x$.", "c12", 8, "t"],
  ["$d \\mid n \\iff d = \\pm \\prod p_i^{b_i}$, $0 \\leq b_i \\leq a_i$", "Divisors from the factorization; number of positive divisors $= \\prod (a_i + 1)$.", "c12", 8, "f"],
  ["$\\gcd = \\prod p_i^{\\min(a_i, b_i)}$, $\\text{lcm} = \\prod p_i^{\\max(a_i, b_i)}$", "gcd and lcm from prime factorizations (write both numbers over the same primes).", "c12", 9, "f"],
  // Course 13
  ["$x \\equiv y \\pmod{n} \\iff n \\mid x - y$", "Congruence modulo $n$; same as having equal remainders mod $n$.", "c13", 1, "d"],
  ["$\\hat{x} = \\{x + kn \\mid k \\in \\mathbb{Z}\\}$", "Residue class; $\\mathbb{Z}_n = \\{\\hat{0}, \\dots, \\widehat{n-1}\\}$ has $n$ elements.", "c13", 2, "d"],
  ["$\\hat{x} + \\hat{y} = \\widehat{x + y}$, $\\hat{x} \\hat{y} = \\widehat{xy}$", "Operations on $\\mathbb{Z}_n$; well defined since congruences can be added and multiplied. $(\\mathbb{Z}_n, +, \\cdot)$ is a commutative ring.", "c13", 4, "t"],
  ["compute mod $n$", "Reduce each factor/term mod $n$ first, then combine: $17 \\cdot 23 \\equiv 2 \\cdot 3 = 6 \\equiv 1 \\pmod{5}$.", "c13", 3, "m"],
  ["$U(\\mathbb{Z}_n) = \\{\\hat{x} \\mid \\gcd(x, n) = 1\\}$", "Units of $\\mathbb{Z}_n$. To find $\\hat{x}^{-1}$, use extended Euclid to get $xy + kn = 1$; then $\\hat{x}^{-1} = \\hat{y}$.", "c13", 7, "m"],
  ["$\\varphi(n) = n \\prod_{p \\mid n} (1 - \\frac{1}{p})$", "Euler's function $= |U(\\mathbb{Z}_n)|$. Example: $\\varphi(12) = 4$.", "c13", 7, "f"],
  ["$\\mathbb{Z}_n$ field $\\iff n$ prime", "Also: $\\mathbb{Z}_n$ domain $\\iff n$ prime.", "c13", 8, "t"],
  ["$x \\equiv y \\Rightarrow x + a \\equiv y + a$, $xa \\equiv ya$", "You may add or multiply both sides of a congruence by the same integer (but not divide in general).", "c13", 3, "t"],
  // Course 14
  ["$\\text{char}(A)$", "Smallest $n \\geq 1$ with $n \\cdot 1 = 0$, or 0 if none. $\\text{char}(\\mathbb{Z}_n) = n$; $\\text{char}(\\mathbb{Z}) = \\text{char}(\\mathbb{Q}) = \\text{char}(\\mathbb{R}) = \\text{char}(\\mathbb{C}) = 0$.", "c14", 1, "d"],
  ["domain", "$ab = 0 \\Rightarrow a = 0$ or $b = 0$ (no zero divisors). Then $\\text{char}$ is 0 or prime. Finite ring $\\Rightarrow \\text{char} \\neq 0$.", "c14", 2, "t"],
  ["zero divisor", "$a \\neq 0$ with $ab = 0$ for some $b \\neq 0$; e.g. $\\hat{2} \\cdot \\hat{3} = \\hat{0}$ in $\\mathbb{Z}_6$.", "c14", 2, "d"],
  ["find $\\text{char}(A)$", "Add 1 to itself until you reach 0; the number of steps is the characteristic. If it never happens, char is 0.", "c14", 1, "m"],
  // Course 15
  ["$\\deg f$, $LT$, $LC$, $LM$", "$\\deg f = \\max\\{i \\mid a_i \\neq 0\\}$, $LT = a_n X^n = LC \\cdot LM$; $\\deg 0 = -\\infty$. Monic: $LC = 1$.", "c15", 3, "d"],
  ["$c_k = \\sum_{i + j = k} a_i b_j$", "Coefficients of the product $fg$.", "c15", 6, "f"],
  ["$\\deg(fg) \\leq \\deg f + \\deg g$", "Equality over a domain (or if $LC$s are units). $\\deg(f + g) \\leq \\max(\\deg f, \\deg g)$.", "c15", 7, "t"],
  ["$f = gq + r$, $\\deg r < \\deg g$", "Division with remainder; exists and is unique when $LC(g)$ is invertible (always over a field).", "c15", 8, "t"],
  ["remainder of $f$ by $X - a$ is $f(a)$", "Bezout: $a$ root $\\iff (X - a) \\mid f$. Use it to get remainders without long division.", "c15", 10, "t"],
  ["root of order $l$", "$f = (X - a)^l q$, $q(a) \\neq 0$. In char 0: $f(a) = \\dots = f^{(l-1)}(a) = 0 \\neq f^{(l)}(a)$.", "c15", 12, "m"],
  ["$f' = \\sum i a_i X^{i-1}$", "Formal derivative; sum and product rules hold.", "c15", 11, "d"],
  ["$f = \\sum_{k=0}^{n} \\frac{f^{(k)}(a)}{k!}(X - a)^k$", "Taylor's formula for a polynomial of degree $n$ (char 0).", "c15", 12, "f"],
  ["at most $\\deg f$ roots", "A nonzero polynomial over a field has at most $\\deg f$ roots (with multiplicity).", "c15", 13, "t"],
  ["$\\sum \\alpha_i = -\\frac{a_{n-1}}{a_n}$, $\\prod \\alpha_i = (-1)^n \\frac{a_0}{a_n}$", "Vieta's relations; also $\\sum_{i<j} \\alpha_i \\alpha_j = \\frac{a_{n-2}}{a_n}$.", "c15", 14, "f"],
  // Course 16
  ["$f_1 \\mid f_2$ and $f_2 \\mid f_1 \\iff f_1 = \\lambda f_2$", "Associated polynomials ($\\lambda \\in K$, $\\lambda \\neq 0$).", "c16", 1, "t"],
  ["gcd / lcm in $K[X]$", "Defined by divisibility; unique up to a nonzero constant; $\\gcd$, $\\text{lcm}$ denote the monic ones. Coprime: $\\gcd = 1$.", "c16", 2, "d"],
  ["$u f_1 + v f_2 = \\gcd(f_1, f_2)$", "Bezout identity; $u, v$ from Euclid's divisions run backwards.", "c16", 3, "t"],
  ["Euclid's algorithm", "Divide $f_1$ by $f_2$, then $f_2$ by $r_1$, $r_1$ by $r_2$, ... The last nonzero remainder, made monic, is $\\gcd$.", "c16", 4, "m"],
  ["$\\gcd(f_1, f_2) = \\gcd(f_2, f_1 - u f_2)$", "Key step behind Euclid's algorithm.", "c16", 5, "t"],
  ["irreducible", "Nonconstant and not a product of two nonconstant polynomials. Degree 1 is always irreducible.", "c16", 7, "d"],
  ["degree 2 or 3: irreducible $\\iff$ no root", "Test for low degree; fails for degree $\\geq 4$, e.g. $(X^2 - 2)(X^2 - 3)$ over $\\mathbb{Q}$.", "c16", 9, "m"],
  ["irreducibles over $\\mathbb{C}$ and $\\mathbb{R}$", "$\\mathbb{C}$: degree 1 only. $\\mathbb{R}$: degree 1, and $aX^2 + bX + c$ with $b^2 - 4ac < 0$.", "c16", 11, "t"],
  ["Eisenstein", "$p \\nmid a_n$, $p \\mid a_{n-1}, \\dots, a_0$, $p^2 \\nmid a_0$ $\\Rightarrow$ irreducible in $\\mathbb{Q}[X]$.", "c16", 13, "m"],
  ["$(p - 1) p^n$", "Number of polynomials of degree exactly $n$ in $\\mathbb{Z}_p[X]$.", "c16", 14, "f"]
]);
