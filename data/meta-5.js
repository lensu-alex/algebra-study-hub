// Writer 5: seminars 5-8 and tutoring 2 (solved test models).
window.HUB_META = Object.assign(window.HUB_META || {}, {
  s5: {
    title: "Seminar 5: Euclid, Bezout and Euler's totient",
    blurb: "Solved exercises: gcd with Euclid's algorithm, one and then all integer solutions of $ua+vb=\\gcd(a,b)$, the gcd of $2^{128}-1$ and $2^{36}-1$, and the first facts about Euler's function $\\varphi$.",
    topics: ["Euclid's algorithm", "Bezout coefficients", "all solutions of ua + vb = d", "gcd of 2^n - 1 and 2^m - 1", "remainders halve every two steps", "Euler's totient function"]
  },
  s6: {
    title: "Seminar 6: units in Zn, Fermat and Carmichael numbers",
    blurb: "Solved exercises on invertible classes in $\\mathbb{Z}_n$ (the inverse of $\\widehat{17}$ in $\\mathbb{Z}_{54}$), when $\\mathbb{Z}_n$ is a field, last digits of huge powers, Fermat's theorem and primality test, and why 561 is a Carmichael number.",
    topics: ["gcd of three numbers", "inverse in Zn", "number of units, phi(n)", "Zn is a field iff n is prime", "last digits of a power", "Fermat's little theorem", "Fermat primality test", "Carmichael numbers"]
  },
  s7: {
    title: "Seminar 7: remainders of polynomials and rational roots",
    blurb: "Remainder of a big polynomial when divided by $X-1$, $3X+1$, $X^2-1$ and $(X+1)^2$ without long division, the rational root theorem with proof, and factoring a quartic with Horner's scheme.",
    topics: ["remainder theorem", "remainder by a product of linear factors", "remainder by a square: use the derivative", "rational root theorem", "Horner's scheme", "factoring into degree 1 factors"]
  },
  s8: {
    title: "Seminar 8: polynomial remainders, gcd and irreducibility",
    blurb: "Find all cubic polynomials with given remainders, compute the gcd of two polynomials with Euclid's algorithm or by factoring, and prove $X^4+3X^3-5$ is irreducible over $\\mathbb{Q}$ by ruling out linear and quadratic factors.",
    topics: ["polynomials with prescribed remainders", "linear systems by elimination", "Euclid's algorithm for polynomials", "coprime polynomials", "irreducible factors", "irreducibility over Q", "identifying coefficients"]
  },
  t2: {
    title: "Tutoring 2: solved test models",
    blurb: "A tutoring session (14 November) working through test-style problems: a linear Diophantine equation, a piecewise function (injective, surjective, image, preimage), equivalence relations and quotient sets, huge powers modulo n with Fermat and Euler, and a double-inclusion proof about images of sets.",
    topics: ["Diophantine equation 145u + 56v = 1", "injective and surjective piecewise functions", "image and preimage of intervals", "equivalence relations and classes", "system of representatives and quotient set", "Fermat and Euler theorems", "double inclusion proof"]
  }
});
