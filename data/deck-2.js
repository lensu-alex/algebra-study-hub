window.HUB_DECK = Object.assign(window.HUB_DECK || {}, {
c9: {
1: [
  "# Order relations and total orders",
  "[def] Order relation: Let $M \\neq \\emptyset$. A relation $\\rho$ on $M$ is called an **order relation** on $M$ if it is",
  "| - **reflexive**: $\\forall x \\in M$, $x \\,\\rho\\, x$;",
  "| - **antisymmetric**: $\\forall x, y \\in M$, $x \\,\\rho\\, y$ and $y \\,\\rho\\, x \\Rightarrow x = y$;",
  "| - **transitive**: $\\forall x, y, z \\in M$, $x \\,\\rho\\, y$ and $y \\,\\rho\\, z \\Rightarrow x \\,\\rho\\, z$.",
  "| We say that $(M, \\rho)$ is a **(partially) ordered set** (poset).",
  "[def] Total order: $\\rho$ is a **total ordering** on $M$ if, moreover, any two elements $x, y \\in M$ are **comparable**, i.e. $x \\,\\rho\\, y$ or $y \\,\\rho\\, x$.",
  "~ Corrected: the notes end the transitivity line with $x \\,\\rho\\, y$; it must be $x \\,\\rho\\, z$."
],
2: [
  "# Examples of ordered sets",
  "Usually, for order relations one uses the symbol \"$\\le$\".",
  "[ex] i) $(\\mathbb{R}, \\le)$ is a totally ordered set, with the usual ordering",
  "| $$ x \\le y \\iff \\exists a \\in \\mathbb{R}_+ \\text{ such that } x + a = y. $$",
  "[ex] ii) The inverse of an order relation is again an order relation: $\\le^{-1} \\;=:\\; \\ge$.",
  "[ex] iii) Let $(M, \\le)$ be an ordered set. Define \"$<$\" on $M$ by",
  "| $$ x < y \\iff x \\le y \\text{ and } x \\neq y. $$",
  "| Then $\\le \\;=\\; < \\cup\\, \\Delta_M$.",
  "[ex] iv) Let $M$ be a set and consider $(\\mathcal{P}(M), \\subseteq)$. For $A, B \\in \\mathcal{P}(M)$ (subsets of $M$), $A \\subseteq B$ is an order relation:",
  "| - R: $A \\subseteq A$;",
  "| - A: if $A \\subseteq B$ and $B \\subseteq A$, then $A = B$;",
  "| - T: if $A \\subseteq B$ and $B \\subseteq C$, then $A \\subseteq C$."
],
3: [
  "# Inclusion is not total; the covering relation",
  "If $|M| \\ge 2$, take $x, y \\in M$ with $x \\neq y$. Then",
  "$$ \\{x\\} \\not\\subseteq \\{y\\}, \\qquad \\{y\\} \\not\\subseteq \\{x\\}. $$",
  "So $\\{x\\}, \\{y\\} \\in \\mathcal{P}(M)$ are not comparable, hence the ordering \"$\\subseteq$\" is **not total**.",
  "[def] Covering: Let $(M, \\le)$ be an ordered set and $x, y \\in M$. We say $x \\lessdot y$ (**$x$ is covered by $y$**) if $x < y$ and",
  "| $$ \\forall z \\in M \\text{ with } x \\le z \\le y \\;\\Rightarrow\\; z = x \\text{ or } z = y. $$",
  "Notation: \"$<$\" $:= \\;\\le \\setminus \\Delta_M$; \"$\\lessdot$\" is the covering relation.",
  "~ The notes write \"$(x,y) \\in M$\"; meant $x, y \\in M$."
],
4: [
  "# Hasse diagrams",
  "## Representation of ordered sets",
  "An ordered set $(M, \\le)$ is represented by an oriented graph:",
  "- vertices (nodes): the elements of $M$;",
  "- arrows: $x \\to y$ if $x \\lessdot y$.",
  "[ex] 1) $(\\mathcal{P}(\\{1,2\\}), \\subseteq)$ has 4 elements: $\\{\\emptyset, \\{1\\}, \\{2\\}, \\{1,2\\}\\}$. Arrows: $\\emptyset \\to \\{1\\} \\to \\{1,2\\}$ and $\\emptyset \\to \\{2\\} \\to \\{1,2\\}$.",
  "@scan 0.54 0.72",
  "Hasse diagram of $(\\mathcal{P}(\\{1,2\\}), \\subseteq)$",
  "[ex] 2) When $(M, \\le)$ is a totally ordered set, the Hasse diagram is a **chain** (dots on a vertical line).",
  "@scan 0.74 0.95"
],
5: [
  "# Chains, monotone maps, isomorphisms of ordered sets",
  "[def] Chain: A subset $N \\subseteq (M, \\le)$ is called a **chain** if $(N, \\le)$ is a totally ordered set.",
  "[def] Monotone map: Let $(M_1, \\le_1)$, $(M_2, \\le_2)$ be two ordered sets. The map $f: M_1 \\to M_2$ is called **monotone** (isotone) if",
  "| $$ \\forall a, b \\in M_1: \\quad a \\le_1 b \\Rightarrow f(a) \\le_2 f(b). $$",
  "[def] Isomorphism of ordered sets: The map $f: M_1 \\to M_2$ is called an **isomorphism of ordered sets** if",
  "| - $f$ is bijective;",
  "| - $f$ and $f^{-1}$ are monotone.",
  "[rem] If $f$ is bijective and $f$ is monotone, this does **not** imply that $f^{-1}$ is monotone.",
  "~ The notes write $(N, <)$; meant the order $\\le$ restricted to $N$."
],
6: [
  "# Special elements in ordered sets",
  "[def] Special elements: Let $(M, \\le)$ be an ordered set. An element $x \\in M$ is called",
  "| 1. a **first element** (or a **minimum**) in $M$ if $\\forall y \\in M$, $x \\le y$;",
  "| 2. a **last element** (or a **maximum**) in $M$ if $\\forall y \\in M$, $y \\le x$;",
  "| 3. a **minimal element** in $M$ if there is no $y \\in M$ with $y < x$ $\\iff$ $\\forall y \\in M$: $y \\le x \\Rightarrow y = x$;",
  "| 4. a **maximal element** in $M$ if there is no $y \\in M$ with $x < y$ $\\iff$ $\\forall y \\in M$: $x \\le y \\Rightarrow x = y$.",
  "[thm] Proposition 1: If $x$ is a minimum in $(M, \\le)$, then it is unique.",
  "[proof] Assume $x_1, x_2$ are two minimum elements in $M$. Then",
  "| - $x_1 \\le x_2$ because $x_1$ is a minimum;",
  "| - $x_2 \\le x_1$ because $x_2$ is a minimum.",
  "| By antisymmetry $x_1 = x_2$, which gives uniqueness.",
  "~ Corrected: the proof says \"2 minimal\"; it means two minimum elements."
],
7: [
  "# A minimum is the only minimal element",
  "[thm] Proposition 2: If $x$ is a maximum in $(M, \\le)$, then it is unique.",
  "[thm] Proposition 3: If $x$ is a minimum in $M$, then it is the only minimal element in $M$.",
  "[proof] - We prove that $x$ is minimal: let $y \\in (M, \\le)$ with $y \\le x$. Since $x$ is a minimum, also $x \\le y$, so $x = y$. Hence $x$ is minimal.",
  "| - $x$ is the only minimal element in $M$.",
  "[thm] Proposition 4: If $x$ is a maximum in $M$, then it is the only maximal element in $M$.",
  "[ex] $(M, \\subseteq) = (\\mathcal{P}(\\{1,2\\}) \\setminus \\{\\emptyset\\}, \\subseteq)$, with $M = \\{\\{1\\}, \\{2\\}, \\{1,2\\}\\}$:",
  "| - $\\{1,2\\}$ is the maximum;",
  "| - $\\{1\\}$ and $\\{2\\}$ are two minimal elements;",
  "| - there is no minimum.",
  "@scan 0.80 0.98"
],
8: [
  "# Examples: $\\mathcal{P}(\\{1,2\\})$ and $(\\mathbb{N}, \\le)$",
  "[ex] $(\\mathcal{P}(\\{1,2\\}), \\subseteq)$:",
  "| - $\\{1,2\\}$ is the maximum;",
  "| - $\\emptyset$ is the minimum, and also a minimal element.",
  "@scan 0.13 0.38",
  "[ex] $(\\mathbb{N}, \\le)$: $0$ is the minimum; there is no maximal element."
]
},
c10: {
1: [
  "# The divisibility relation on $\\mathbb{Z}$",
  "[def] Divisibility: For $a, b \\in \\mathbb{Z}$ we say $a \\mid b$ if $\\exists k \\in \\mathbb{Z}$ such that $b = a \\cdot k$.",
  "- **Reflexive**: if $x \\in \\mathbb{Z}$, then $x = 1 \\cdot x \\Rightarrow x \\mid x$, so \"$\\mid$\" is reflexive.",
  "- **Transitive**: let $x, y, z \\in \\mathbb{Z}$ such that $x \\mid y$ and $y \\mid z$. Then $\\exists k_1, k_2 \\in \\mathbb{Z}$ such that",
  "$$ y = k_1 x, \\quad z = k_2 y \\;\\Rightarrow\\; z = x\\,(\\underbrace{k_1 k_2}_{\\in \\mathbb{Z}}) \\;\\Rightarrow\\; x \\mid z, $$",
  "so \"$\\mid$\" is transitive.",
  "**Question:** when do we have \"$a \\mid b$ and $b \\mid a$\"?",
  "~ Corrected: the notes start the reflexivity line with \"if $k \\in \\mathbb{Z}$\"; meant $x \\in \\mathbb{Z}$."
],
2: [
  "# Associated in divisibility",
  "[def] Associated elements: If $a \\mid b$ and $b \\mid a$, we say that $a$ and $b$ are **associated in divisibility**.",
  "$$ \\begin{aligned} a \\mid b &\\Rightarrow b = a k_1 \\\\ b \\mid a &\\Rightarrow a = b k_2 \\end{aligned} \\qquad k_1, k_2 \\in \\mathbb{Z} \\;\\Rightarrow\\; b = b\\,(k_1 k_2). $$",
  "- If $b \\neq 0$: $k_1 k_2 = 1 \\Rightarrow k_1 = k_2 = 1$ or $k_1 = k_2 = -1 \\Rightarrow a = b$ or $a = -b$.",
  "- If $b = 0$: $a = 0$.",
  "[thm] Proposition: Let $a, b \\in \\mathbb{Z}$. Then $a \\mid b$ and $b \\mid a \\iff b = \\pm a$."
],
3: [
  "# $(\\mathbb{Z}, \\mid)$ is not ordered, $(\\mathbb{N}, \\mid)$ is",
  "$$ 2 \\mid -2, \\quad -2 \\mid 2, \\quad 2 \\neq -2 \\;\\Rightarrow\\; (\\mathbb{Z}, \\mid) \\text{ is not an ordered set.} $$",
  "If we restrict to $\\mathbb{N}$, then $(\\mathbb{N}, \\mid)$ is an ordered set.",
  "- $1 \\mid a$ for all $a \\in \\mathbb{N}$ $\\Rightarrow$ $1$ is the first element in $(\\mathbb{N}, \\mid)$ (the **minimum**).",
  "- $a \\mid 0$ for all $a \\in \\mathbb{N}$, since $0 = 0 \\cdot a$ $\\Rightarrow$ $0$ is the largest element in $(\\mathbb{N}, \\mid)$ (the **maximum**).",
  "@scan 0.55 0.79",
  "Start of the Hasse diagram of $(\\mathbb{N}, \\mid)$: $1$ at the bottom, then $2, 3, 5, 7, \\dots$, and $0$ at the top."
],
4: [
  "# A common divisor divides every linear combination",
  "[rem] Assume $a \\mid b_1$ and $a \\mid b_2$, where $a, b_1, b_2 \\in \\mathbb{Z}$. Then",
  "| $$ a \\mid u b_1 + v b_2 \\qquad \\forall u, v \\in \\mathbb{Z}. $$",
  "[proof] $b_1 = a k_1$, $b_2 = a k_2$ for some $k_1, k_2 \\in \\mathbb{Z}$. Then",
  "| $$ u b_1 + v b_2 = a\\,(u k_1 + v k_2) \\;\\Rightarrow\\; a \\mid u b_1 + v b_2. $$"
],
5: [
  "# Division with remainder in $\\mathbb{Z}$",
  "[thm] Theorem (Division with remainder in $\\mathbb{Z}$): Let $a, b \\in \\mathbb{Z}$, $b \\neq 0$. Then $\\exists\\, q, r \\in \\mathbb{Z}$ such that",
  "| $$ a = bq + r \\quad \\text{and} \\quad 0 \\le r < |b|. $$",
  "| $q$ and $r$ are unique with these properties.",
  "- $q$ = the **quotient** of dividing $a$ by $b$;",
  "- $r$ = the **remainder**;",
  "- $a$ = the **dividend**;",
  "- $b$ = the **divisor**.",
  "[proof] Let $A = \\{a - bx \\mid x \\in \\mathbb{Z},\\ a - bx \\ge 0\\}$.",
  "| **Claim 1:** $A \\neq \\emptyset$.",
  "| - If $a \\ge 0$: $a = a - b \\cdot 0 \\ge 0$, so $a \\in A$.",
  "| - If $a < 0$ and $b > 0$: $a - ba = \\underbrace{a}_{<0}\\,(\\underbrace{1 - b}_{\\le 0}) \\ge 0 \\Rightarrow a - ba \\in A$.",
  "| - If $a < 0$ and $b < 0$: homework.",
  "~ Corrected: Claim 1 is written $A = \\emptyset$ in the notes; meant $A \\neq \\emptyset$."
],
6: [
  "# Division with remainder (continued): Claim 2",
  "[proof] $A \\neq \\emptyset$, so let $r := \\min A$. Then $\\exists\\, q \\in \\mathbb{Z}$ with $a - bq = r$.",
  "| **Claim 2:** $0 \\le r < |b|$.",
  "| $A \\subseteq \\mathbb{N} \\Rightarrow r \\ge 0$.",
  "| Assume, by contradiction, that $r \\ge |b|$:",
  "| $$ \\begin{aligned} r = a - bq &\\ge |b| \\\\ a - bq - |b| &\\ge 0 \\\\ r - |b| = a - b\\,[q + \\operatorname{sgn}(b)] &\\ge 0 \\end{aligned} $$",
  "| $\\Rightarrow r - |b| \\in A$. But $\\min A = r$ and $r - |b| < r$: contradiction. Hence $r < |b|$.",
  "~ Corrected: the notes assume $r > |b|$; the negation of $r < |b|$ is $r \\ge |b|$."
],
7: [
  "# Division with remainder (continued): Claim 3, uniqueness",
  "[proof] **Claim 3:** $r$ and $q$ with the given properties are unique.",
  "| Say $a = bq + r = bq_1 + r_1$, with $q_1, r_1 \\in \\mathbb{Z}$, $0 \\le r_1 < |b|$. Then $b(q - q_1) = r_1 - r$ and",
  "| $$ |r_1 - r| < |b| \\iff |b| \\cdot |q - q_1| < |b|. $$",
  "| If $|q - q_1| \\neq 0$, then $1 \\le |q - q_1|$, so $|b| \\le |b| \\cdot |q - q_1| < |b|$: false.",
  "| $$ \\Rightarrow |q - q_1| = 0 \\Rightarrow q = q_1 \\Rightarrow r_1 - r = b(q - q_1) = 0 \\iff r_1 = r. $$"
],
8: [
  "# Examples of division with remainder",
  "[ex] Divide $a = 23$ by $b = 4$:",
  "| $$ 23 = 4 \\cdot 5 + 3 \\qquad (q = 5,\\ r = 3). $$",
  "[ex] Divide $a = -23$ by $b = 4$:",
  "| - $-23 = 4 \\cdot (-5) + (-3)$ is **wrong** (crossed out): the remainder $-3$ is negative.",
  "| - $-23 = 4 \\cdot (-6) + 1$, so $q = -6$, $r = 1$."
]
},
c11: {
1: [
  "# Greatest common divisor and least common multiple",
  "Let $a, b \\in \\mathbb{Z}$.",
  "[def] Definition 1 (GCD): We say $d \\in \\mathbb{Z}$ is a **greatest common divisor** (GCD) for $a$ and $b$ if:",
  "| 1. $d \\mid a$ and $d \\mid b$;",
  "| 2. if $d_1 \\in \\mathbb{Z}$ is such that $d_1 \\mid a$ and $d_1 \\mid b$, then $d_1 \\mid d$.",
  "[def] Definition 2 (LCM): We say $l \\in \\mathbb{Z}$ is a **least common multiple** (LCM) for $a$ and $b$ if:",
  "| 1. $a \\mid l$ and $b \\mid l$;",
  "| 2. if $l_1 \\in \\mathbb{Z}$ is such that $a \\mid l_1$ and $b \\mid l_1$, then $l \\mid l_1$.",
  "~ Corrected: condition 2 of Definition 1 reads \"$d_1 \\mid a$ and $d_2 \\mid b$\" in the notes; meant $d_1 \\mid b$."
],
2: [
  "# GCD and LCM are unique up to sign",
  "[rem] - If $d$ and $d'$ are GCDs for $a$ and $b$, then $d \\mid d'$ and $d' \\mid d$ $\\iff$ $d' = \\pm d$.",
  "| - If $l$ and $l'$ are LCMs for $a$ and $b$, then $l \\mid l'$ and $l' \\mid l$ $\\iff$ $l' = \\pm l$.",
  "[rem] Convention: we prefer to denote",
  "| - the positive value by $\\gcd(a,b)$;",
  "| - the positive value by $\\operatorname{lcm}(a,b)$.",
  "[thm] Fact: $\\gcd(a,b) \\cdot \\operatorname{lcm}(a,b) = \\pm\\, a \\cdot b$."
],
3: [
  "# The Euclidean algorithm: existence of the gcd",
  "[thm] Theorem (Extended Euclid Algorithm): For any $a, b \\in \\mathbb{Z}$, $\\gcd(a,b)$ exists.",
  "[thm] Lemma: $\\gcd(a,b) = \\gcd(a, b - s \\cdot a)$ for all $s \\in \\mathbb{Z}$.",
  "[proof] It is enough to show that",
  "| $$ \\{\\text{the common divisors of } a \\text{ and } b\\} = \\{\\text{the common divisors of } a \\text{ and } b - s a\\}. $$",
  "| \"$\\subseteq$\": if $k \\mid a$ and $k \\mid b$, then $k \\mid a$ and $k \\mid 1 \\cdot b - s a$.",
  "| \"$\\supseteq$\": if $t \\mid a$ and $t \\mid b - sa$, then $t \\mid s \\cdot a + 1 \\cdot (b - sa) = b$ and $t \\mid a$."
],
4: [
  "# Proof of the theorem: the Euclidean algorithm",
  "[proof] In fact, $\\exists\\, u, v \\in \\mathbb{Z}$ such that $u \\cdot a + v \\cdot b = \\gcd(a,b)$.",
  "## Euclid's Algorithm",
  "- **Input:** $a, b \\in \\mathbb{Z}$.",
  "- **Output:** $\\gcd(a,b)$ and $u, v \\in \\mathbb{Z}$ such that $ua + vb = \\gcd(a,b)$.",
  "1. If $b = 0$: $\\gcd(a,b) = a$.",
  "2. Assume $b \\neq 0$. Divide with remainder: $a = b q_1 + r_1$, $0 \\le r_1 < |b|$.",
  "-- if $r_1 = 0$, then $\\gcd = b$;",
  "-- if $r_1 \\neq 0$: $b = r_1 q_2 + r_2$, $0 \\le r_2 < |r_1| = r_1$;",
  "-- if $r_2 = 0$, then $\\gcd = r_1$;",
  "-- if $r_2 \\neq 0$: $r_1 = r_2 q_3 + r_3$, $0 \\le r_3 < r_2$; and so on.",
  "~ Corrected: the notes write \"if $b = 0$: $\\gcd(a,b) = 0$\"; every integer divides $0$, so $\\gcd(a, 0) = a$ (that is, $|a|$ by the convention)."
],
5: [
  "# The Euclidean algorithm (continued): termination and correctness",
  "$$ \\begin{aligned} &\;\;\\vdots \\\\ r_t &= r_{t+1}\\, q_{t+2} + r_{t+2} \\qquad (\\text{the last remainder} \\neq 0) \\\\ r_{t+1} &= r_{t+2}\\, q_{t+3} + 0 \\end{aligned} $$",
  "[thm] Claim: The last nonzero remainder is $\\gcd(a,b)$.",
  "[proof] - **The algorithm ends**, because $|b| > r_1 > r_2 > \\dots \\ge 0$. So there are at most $|b|$ divisions, and it stops.",
  "| - **Correctness:**",
  "| $$ \\gcd(a,b) = \\gcd(b, \\underbrace{a - b q_1}_{r_1}) = \\gcd(r_1, r_2) = \\gcd(r_2, r_3) = \\dots = \\gcd(r_{t+1}, r_{t+2}) = r_{t+2}, $$",
  "| since $r_{t+2} \\mid r_{t+1}$ and $r_{t+2} \\mid r_{t+2}$."
],
6: [
  "# Speed of the algorithm; finding $u$ and $v$",
  "[thm] Fact: $r_{i+2} < \\frac{1}{2}\\, r_i$ for all $i$ with $r_i \\neq 0$.",
  "[rem] Idea: to get $u$ and $v$, follow the divisions backwards:",
  "| $$ d = r_{t+2} = 1 \\cdot r_t - q_{t+2} \\cdot r_{t+1} = \\dots = (\\dots)\\, a + (\\dots)\\, b. $$",
  "[rem] $u$ and $v$ such that $u a + v b = \\gcd(a,b)$ are **not** unique.",
  "[rem] The output is $< 0$ when:",
  "| - $b = 0$ and $a < 0$; or",
  "| - $b \\neq 0$, $b < 0$ and $b \\mid a$, i.e. $r_1 = 0$.",
  "~ Corrected: the notes join the two cases with \"AND\" (meant \"or\") and write the second as \"$a < 0$ & $a \\mid b$\"; the output is the negative $b$ when $r_1 = 0$, i.e. $b < 0$ and $b \\mid a$."
],
7: [
  "# Coprime integers; properties of the gcd",
  "[def] Coprime integers: $a, b \\in \\mathbb{Z}$ are called **coprime** if $\\gcd(a,b) = 1$.",
  "## Properties of the gcd",
  "[thm] Property 1: For $a, b \\in \\mathbb{Z}$: $\\gcd(a,b) = 1 \\iff \\exists\\, u, v \\in \\mathbb{Z}$ with $ua + vb = 1$.",
  "[proof] \"$\\Rightarrow$\": by the Euclidean algorithm. ✓",
  "| \"$\\Leftarrow$\": assume $ua + vb = 1$. Let $d \\mid a$ and $d \\mid b$. Then $d \\mid ua + vb = 1$, so $d = \\pm 1$.",
  "| So $\\pm 1$ are the only common divisors, hence $\\gcd(a,b) = 1$.",
  "[thm] Property 2: Let $d = \\gcd(a,b)$ (with $d \\neq 0$). Then $\\gcd\\left(\\frac{a}{d}, \\frac{b}{d}\\right) = 1$."
],
8: [
  "# Properties of the gcd (continued)",
  "[proof] (Property 2) $\\exists\\, u, v \\in \\mathbb{Z}$ with $d = u \\cdot a + v \\cdot b$. Since $d \\mid a$ and $d \\mid b$:",
  "| $$ 1 = u \\cdot \\frac{a}{d} + v \\cdot \\frac{b}{d} \;\\overset{1)}{\\Longrightarrow}\; \\gcd\\left(\\frac{a}{d}, \\frac{b}{d}\\right) = 1. $$",
  "[thm] Property 3: Assume $a, b \\neq 0$. Then",
  "| $$ \\min\\{ua + vb \\mid u, v \\in \\mathbb{Z},\\ ua + vb > 0\\} = \\gcd(a,b). $$",
  "[proof] Denote this set by $A \\subseteq \\mathbb{N}$.",
  "| - $A \\neq \\emptyset$: $|a| = (\\pm 1) \\cdot a + 0 \\cdot b \\in A$. So let $d := \\min A$.",
  "| - By Euclid's algorithm, $\\gcd(a,b) \\in A$, so $d \\le \\gcd(a,b)$.",
  "| - $\\gcd(a,b) \\mid ua + vb$ for all $u, v \\in \\mathbb{Z}$ $\\Rightarrow$ (continued on the next page)",
  "~ Corrected: the notes write $\\frac{b}{a}$ (meant $\\frac{b}{d}$) and use the condition $ua + vb \\ge 0$ with $0 \\in A$; with $\\ge 0$ the minimum would be $0$, so the condition must be $ua + vb > 0$."
],
9: [
  "# Properties of the gcd (continued)",
  "[proof] (end of Property 3) $\\Rightarrow \\gcd(a,b) \\mid d$, and both are positive, so $d = \\gcd(a,b)$.",
  "[thm] Property 4: If $c \\neq 0$, then $\\gcd(a c, b c) = |c| \\cdot \\gcd(a,b)$.",
  "[proof] Use Property 3:",
  "| $$ \\begin{aligned} \\gcd(ac, bc) &= \\min\\{u a c + v b c \\mid u, v \\in \\mathbb{Z},\\ uac + vbc > 0\\} \\\\ &= |c| \\cdot \\min\\{ua + vb \\mid u, v \\in \\mathbb{Z},\\ ua + vb > 0\\} \\\\ &\\overset{3)}{=} |c| \\cdot \\gcd(a,b). \\end{aligned} $$",
  "~ Corrected: the notes write $c \\cdot \\gcd(a,b)$, which holds for $c > 0$; for negative $c$ it is $|c|$. As in Property 3, the condition is $> 0$, not $\\ge 0$."
],
10: [
  "# Properties of the gcd (continued): Euclid's lemma",
  "[thm] Property 5: Let $a, b, c \\in \\mathbb{Z}$. If $1 = \\gcd(a,b) = \\gcd(a,c)$, then $\\gcd(a, b c) = 1$.",
  "[proof] $1 = u a + v b$ and $1 = u' a + v' c$ for some $u, v, u', v' \\in \\mathbb{Z}$. Multiplying:",
  "| $$ 1 = (u u' a + u v' c + u' b)\\, a + v v' \\cdot b c \;\\overset{1)}{\\Longrightarrow}\; \\gcd(a, bc) = 1. $$",
  "[thm] Property 6: If $a \\mid b c$ and $\\gcd(a,b) = 1$, then $a \\mid c$.",
  "[proof] $1 = u a + v b$ for some $u, v \\in \\mathbb{Z}$. Multiply by $c$:",
  "| $$ c = u \\cdot ac + v \\cdot bc \;\\Rightarrow\; a \\mid c, $$",
  "| since $a \\mid ac$ and $a \\mid bc$."
],
11: [
  "# Cancellation; $\\gcd \\cdot \\operatorname{lcm} = ab$",
  "[thm] Property 7: If $c \\neq 0$ and $ac \\mid bc$, then $a \\mid b$.",
  "[proof] $\\exists\\, k \\in \\mathbb{Z}$ with $k \\cdot ac = b \\cdot c$. Cancelling $c$: $k a = b$, so $a \\mid b$.",
  "[thm] Proposition: Assume $a, b \\in \\mathbb{N}^\\ast$. Then $\\gcd(a,b) \\cdot \\operatorname{lcm}(a,b) = a \\cdot b$.",
  "[proof] We show that $\\frac{a \\cdot b}{\\gcd(a,b)}$ satisfies the properties of the LCM.",
  "| Let $d = \\gcd(a,b)$, $a = d \\cdot a_1$, $b = d \\cdot b_1$, where $a_1, b_1 \\in \\mathbb{Z}$, $\\gcd(a_1, b_1) = 1$.",
  "| Denote",
  "| $$ l = \\frac{ab}{d} = a_1 \\cdot b = a \\cdot b_1 \;\\Rightarrow\; l \\text{ is a common multiple of } a \\text{ and } b. $$"
],
12: [
  "# Proof of $\\gcd \\cdot \\operatorname{lcm} = ab$ (continued)",
  "[proof] Let $m \\in \\mathbb{Z}$ be another common multiple: $a \\mid m$ and $b \\mid m$.",
  "| $a \\mid m$, so we write $m = a \\cdot m_1$, $m_1 \\in \\mathbb{Z}$. Then",
  "| $$ \\begin{aligned} b &\\mid a \\cdot m_1 \\\\ d \\cdot b_1 &\\mid d \\cdot a_1 \\cdot m_1 \\\\ b_1 &\\mid a_1 \\cdot m_1 \;\\overset{\\gcd(a_1, b_1) = 1}{\\Longrightarrow}\; b_1 \\mid m_1 \\quad \\big| \\cdot a \\end{aligned} $$",
  "| $$ l = a \\cdot b_1 \\mid m_1 \\cdot a = m. $$",
  "| So $l$ is the LCM of $a$ and $b$: $l = \\operatorname{lcm}(a,b)$.",
  "~ Corrected: the last line of the notes reads \"$l = \\gcd(a,b)$\"; meant $l = \\operatorname{lcm}(a,b)$."
]
},
c12: {
1: [
  "# Composite and prime numbers",
  "[def] Composite integer: Let $n \\in \\mathbb{Z} \\setminus \\{0, \\pm 1\\}$. We say $n$ is a **composite** integer if we can write $n = a \\cdot b$, where $a, b \\in \\mathbb{Z}$, $a, b \\neq \\pm 1$",
  "| $$ \\iff |a|, |b| \\ge 2 \\iff |a|, |b| < |n|. $$",
  "[def] Prime number: If $n \\in \\mathbb{Z} \\setminus \\{0, \\pm 1\\}$ is not composite, we say $n$ is a **prime** number.",
  "[ex] - $n$ is prime $\\iff$ $-n$ is prime.",
  "| - $2, 3, 5, 7$ are primes.",
  "| - $8, 4, 6$ are composite.",
  "~ Corrected: the notes start with $n \\in \\mathbb{N} \\setminus \\{0, \\pm 1\\}$ (meant $\\mathbb{Z}$) and write the conditions as $|a| \\cdot |b| \\ge 2 \\iff |a| \\cdot |b| < |n|$; they are about each factor: $|a|, |b| \\ge 2$, equivalently $|a|, |b| < |n|$."
],
2: [
  "# Mersenne numbers",
  "[def] Mersenne numbers: $M_n = 2^n - 1$.",
  "- $M_2 = 2^2 - 1 = 3$: prime.",
  "- $M_3 = 2^3 - 1 = 7$: prime.",
  "- $M_4 = 2^4 - 1 = (2^2 - 1)(2^2 + 1)$: not prime.",
  "- In general, if $n = a \\cdot b$, then $(2^a - 1) \\mid (2^n - 1)$, with $2^a - 1 \\neq \\pm 1$.",
  "## $n$ prime",
  "- $M_5 = 2^5 - 1 = 31$: prime.",
  "- **But:** $M_{11} = 2047 = 23 \\cdot 89$: not prime.",
  "[rem] **GIMPS** (Great Internet Mersenne Prime Search):",
  "| - $M_{82\\,589\\,933}$ is prime;",
  "| - October 2024: $M_{136\\,279\\,841}$, with $\\approx 41 \\cdot 10^6$ digits."
],
3: [
  "# Testing primality",
  "Only 52 Mersenne primes are known so far.",
  "**Question:** how can you decide if a number is prime?",
  "## Eratosthenes' sieve",
  "$$ \\textcircled{2}\\ \\ \\textcircled{3}\\ \\ \\cancel{4}\\ \\ \\textcircled{5}\\ \\ \\cancel{6}\\ \\ \\textcircled{7}\\ \\ \\cancel{8}\\ \\ 9\\ \\ \\cancel{10}\\ \\ 11\\ \\ \\cancel{12}\\ \\ \\dots $$",
  "- Circle the next number not yet crossed out; cross out its multiples.",
  "- Given $n$, test whether some $d \\le \\sqrt{n}$ is a factor of $n$.",
  "## Probabilistic methods to test primality",
  "- Fermat's test",
  "- Miller-Rabin algorithm",
  "[rem] Let $p$ be prime. For $a \\in \\mathbb{Z}$:",
  "| $$ \\gcd(a, p) = \\begin{cases} 1 \\iff p \\nmid a \\\\ p \\iff p \\mid a \\end{cases} $$"
],
4: [
  "# Characterization of primes: $p \\mid ab \\Rightarrow p \\mid a$ or $p \\mid b$",
  "[thm] Theorem: Let $p \\in \\mathbb{Z} \\setminus \\{0, \\pm 1\\}$. Then $p$ is prime $\\iff$ $\\forall a, b \\in \\mathbb{Z}$ such that $p \\mid a \\cdot b$, we have $p \\mid a$ or $p \\mid b$.",
  "[proof] \"$\\Rightarrow$\": Assume $p$ is prime and $p \\mid a \\cdot b$.",
  "| - If $p \\mid a$: done. ✓",
  "| - If $p \\nmid a$, then $\\gcd(p, a) = 1$, so $p \\mid b$.",
  "| \"$\\Leftarrow$\": Assume $p \\mid a \\cdot b \\Rightarrow p \\mid a$ or $p \\mid b$. We prove that $p$ is prime.",
  "| Assume, by contradiction, that $p$ is composite: $p = a \\cdot b$ with $2 \\le |a|, |b| < |p|$ (and $p \\neq 0 \\Rightarrow a, b \\neq 0$). Then",
  "| $$ p \\mid a \\cdot b \\Rightarrow p \\mid a \\text{ or } p \\mid b \\Rightarrow |a| \\ge |p| \\text{ or } |b| \\ge |p|, $$",
  "| which contradicts $|a|, |b| < |p|$.",
  "~ Corrected: the notes write \"$|a| \\ge |p|$ and $|b| \\ge |p|$\"; only \"or\" follows, which is enough for the contradiction."
],
5: [
  "# Unique factorization into primes",
  "[thm] Theorem (Euclid): Any $n \\in \\mathbb{Z} \\setminus \\{0, \\pm 1\\}$ can be written as a product of prime numbers. Moreover, this decomposition is unique, up to reordering the terms and sign changes.",
  "| For every $n \\in \\mathbb{Z} \\setminus \\{0, \\pm 1\\}$:",
  "| $$ n = \\pm\\, p_1^{a_1} \\cdot p_2^{a_2} \\cdots p_t^{a_t}, $$",
  "| with $p_1, p_2, \\dots, p_t > 0$ distinct primes and $a_1, a_2, \\dots, a_t \\in \\mathbb{N}^\\ast$.",
  "[proof] It is enough to work with $n \\ge 2$. **Existence**, by complete induction on $n$:",
  "| - If $n$ is prime, the decomposition is $n = n$.",
  "| - Assume $n$ is not prime. Then we may write $n = a \\cdot b$, where $2 \\le a, b < n$. By the induction hypothesis: (continued on the next page)"
],
6: [
  "# Unique factorization (continued)",
  "[proof] $a$ = product of primes and $b$ = product of primes $\\Rightarrow$ $a \\cdot b$ = product of primes.",
  "| **Uniqueness**, by complete induction on $n$:",
  "| - $n$ prime: $n = n$. ✓",
  "| - $n$ composite: suppose $n = p_1 \\cdot p_2 \\cdots p_t$ and $n = q_1 \\cdot q_2 \\cdots q_s$ as products of primes.",
  "| $$ p_1 \\mid n = q_1 \\cdot q_2 \\cdots q_s \;\\Rightarrow\; p_1 \\mid q_i \\text{ for some } i \\in \\{1, \\dots, s\\}. $$",
  "| $q_i$ is prime, so $p_1 = q_i$. Then",
  "| $$ \\frac{n}{p_1} = \\frac{n}{q_i} < n. $$",
  "| By the induction hypothesis, this number has a unique decomposition into primes, so $t - 1 = s - 1$ and",
  "~ Corrected: the notes end the product with $q_n$; meant $q_s$."
],
7: [
  "# There are infinitely many primes",
  "[proof] (end of uniqueness) Up to rearrangement,",
  "| $$ p_2, \\dots, p_t \;=\; q_1, \\dots, \\widehat{q_i}, \\dots, q_s \\qquad (q_i \\text{ removed}). $$",
  "[thm] Theorem: There are infinitely many primes.",
  "[proof] Assume that $p_1, p_2, \\dots, p_n$ are all the prime integers. $\\quad (1)$",
  "| Let $t = p_1 \\cdot p_2 \\cdots p_n + 1$. Then $\\gcd(t, p_i) = 1 \\Rightarrow p_i \\nmid t$ for all $i = 1, \\dots, n$.",
  "| $t$ is a product of primes, so $\\exists\\, j$ with $p_j \\mid t$. $\\quad (2)$",
  "| (1) and (2) are in contradiction."
],
8: [
  "# Prime number theorem; divisors from the factorization",
  "Let $x \\in \\mathbb{N}$ and let $\\pi(x)$ = the number of primes in $[0, x]$.",
  "[thm] Theorem (Hadamard, de la Vallée-Poussin, 1896):",
  "| $$ \\pi(x) \\sim \\frac{x}{\\ln x} \\quad \\text{as } x \\to \\infty, \\qquad \\text{i.e.} \\quad \\lim_{x \\to \\infty} \\frac{\\pi(x)}{x / \\ln x} = 1. $$",
  "| Hence $\\operatorname{Prob}(x \\text{ is prime}) \\simeq \\frac{1}{\\ln x}$.",
  "[thm] Proposition: If $n$ has the prime decomposition $n = \\pm\\, p_1^{a_1} \\cdot p_2^{a_2} \\cdots p_t^{a_t}$, then any divisor $d \\mid n$ is of the form",
  "| $$ d = \\pm\\, p_1^{b_1} \\cdot p_2^{b_2} \\cdots p_t^{b_t}, \\quad \\text{where } 0 \\le b_i \\le a_i,\\ \\forall i = 1, \\dots, t. $$",
  "[rem] For any $d \\mid n$, the prime factors of $d$ are also prime factors of $n$.",
  "~ The year in the notes is hard to read; the theorem was proved in 1896."
],
9: [
  "# gcd and lcm from prime factorizations",
  "[thm] Consequence: If $n = \\pm\\, p_1^{a_1} p_2^{a_2} \\cdots p_t^{a_t}$ and $m = \\pm\\, p_1^{b_1} p_2^{b_2} \\cdots p_t^{b_t}$, where $a_i, b_i \\ge 0$, then",
  "| $$ \\gcd(n, m) = \\prod_{i=1}^{t} p_i^{\\min\\{a_i, b_i\\}}, \\qquad \\operatorname{lcm}(n, m) = \\prod_{i=1}^{t} p_i^{\\max\\{a_i, b_i\\}}. $$",
  "~ Corrected: the notes write only $\\prod \\min\\{a_i, b_i\\}$ and $\\prod \\max\\{a_i, b_i\\}$; the min/max are the exponents of the primes $p_i$."
]
},
c13: {
1: [
  "# Congruence modulo $n$ and the set $\\mathbb{Z}_n$",
  "[def] Congruence modulo $n$: Let $n \\ge 2$ be an integer. Define on $\\mathbb{Z}$ the equivalence relation",
  "| $$ x \\equiv y \\pmod{n} \\iff n \\mid x - y, \\qquad \\text{also written } x \\overset{n}{\\equiv} y. $$",
  "The class of $x$ is $\\hat{x} = \\{x + kn \\mid k \\in \\mathbb{Z}\\}$. Denote",
  "$$ \\mathbb{Z}_n = \\{\\hat{x} \\mid x \\in \\mathbb{Z}\\} = \\mathbb{Z} / \\overset{n}{\\equiv}. $$",
  "[thm] Lemma: For $n$ fixed: $x \\equiv y \\pmod{n}$ $\\iff$ $x$ and $y$ have the same remainder when divided by $n$."
],
2: [
  "# Proof of the lemma; the representatives $0, 1, \\dots, n-1$",
  "[proof] \"$\\Rightarrow$\": Assume $n \\mid x - y$. We write $x = q_1 n + r_1$ and $y = q_2 n + r_2$. Subtracting:",
  "| $$ x - y = n(q_1 - q_2) + (r_1 - r_2), \\quad n \\mid x - y \;\\Rightarrow\; n \\mid r_1 - r_2. $$",
  "| $0 \\le r_1, r_2 < n \\Rightarrow |r_1 - r_2| < n$. Together with $n \\mid r_1 - r_2$: $|r_1 - r_2| = 0 \\Rightarrow r_1 = r_2$.",
  "| \"$\\Leftarrow$\": If $r_1 = r_2$ when dividing $x$ and $y$ by $n$, then $x - y = n(q_1 - q_2) \\Rightarrow n \\mid x - y \\Rightarrow x \\equiv y \\pmod{n}$.",
  "[thm] Corollary: $\\{0, 1, 2, \\dots, n-1\\}$ is a system of representatives for $\\overset{n}{\\equiv}$:",
  "| $$ \\mathbb{Z}_n = \\{\\hat{0}, \\hat{1}, \\dots, \\widehat{n-1}\\}. $$"
],
3: [
  "# Congruence is compatible with $+$ and $\\cdot$",
  "[ex] - $\\hat{0}$ in $\\mathbb{Z}_2$ is $\\{2k \\mid k \\in \\mathbb{Z}\\}$.",
  "| - $\\hat{0}$ in $\\mathbb{Z}_5$ is $\\{5k \\mid k \\in \\mathbb{Z}\\}$.",
  "[thm] Lemma: Let $n \\ge 2$ be a fixed integer and $x_1, x_2, y_1, y_2 \\in \\mathbb{Z}$.",
  "| 1. If $x_1 \\equiv x_2 \\pmod{n}$ and $y_1 \\equiv y_2 \\pmod{n}$, then $x_1 + y_1 \\equiv x_2 + y_2 \\pmod{n}$ and $x_1 \\cdot y_1 \\equiv x_2 \\cdot y_2 \\pmod{n}$.",
  "| 2. In particular, if $x_1 \\equiv x_2 \\pmod{n}$, then $x_1 + a \\equiv x_2 + a \\pmod{n}$ and $x_1 \\cdot a \\equiv x_2 \\cdot a \\pmod{n}$.",
  "[proof] 1) $n \\mid x_1 - x_2 \\Rightarrow x_1 - x_2 = n k_1$ and $n \\mid y_1 - y_2 \\Rightarrow y_1 - y_2 = n k_2$, with $k_1, k_2 \\in \\mathbb{Z}$. Adding:",
  "| $$ \\begin{aligned} (x_1 - x_2) + (y_1 - y_2) &= n(k_1 + k_2) \\\\ (x_1 + y_1) - (x_2 + y_2) &= n(k_1 + k_2) \\end{aligned} $$",
  "| $\\Rightarrow x_1 + y_1 \\equiv x_2 + y_2 \\pmod{n}$. ✓"
],
4: [
  "# Addition and multiplication on $\\mathbb{Z}_n$",
  "[proof] (product part of the lemma)",
  "| $$ \\begin{aligned} x_1 y_1 - x_2 y_2 &= x_1(y_1 - y_2) + x_1 y_2 - x_2 y_2 \\\\ &= x_1(y_1 - y_2) + y_2(x_1 - x_2) \\\\ &= x_1 \\cdot n k_2 + y_2 \\cdot n k_1 \\end{aligned} $$",
  "| $\\Rightarrow n \\mid x_1 y_1 - x_2 y_2 \\Rightarrow x_1 y_1 \\equiv x_2 y_2 \\pmod{n}$.",
  "[def] Operations on $\\mathbb{Z}_n$: Define on $\\mathbb{Z}_n$",
  "| - \"$+$\": $\\hat{x} + \\hat{y} := \\widehat{x + y}$;",
  "| - \"$\\cdot$\": $\\hat{x} \\cdot \\hat{y} := \\widehat{x \\cdot y}$.",
  "These operations are **well defined**: they do not depend on the representatives chosen in the classes. If $\\hat{x}_1 = \\hat{x}_2$ (i.e. $n \\mid x_1 - x_2$) and $\\hat{y}_1 = \\hat{y}_2$ (i.e. $n \\mid y_1 - y_2$), then",
  "$$ \\widehat{x_1 + y_1} = \\widehat{x_2 + y_2}, \\qquad \\widehat{x_1 \\cdot y_1} = \\widehat{x_2 \\cdot y_2}, $$",
  "as proved in the lemma before.",
  "~ Corrected: the notes write \"$x \\mid x_1 y_1 - x_2 y_2$\"; meant $n \\mid x_1 y_1 - x_2 y_2$."
],
5: [
  "# $\\mathbb{Z}_n$ is a commutative ring",
  "[thm] Proposition: For $n \\ge 2$, $(\\mathbb{Z}_n, +, \\cdot)$ is a commutative ring.",
  "[proof] Check that $(\\mathbb{Z}_n, +)$ is an abelian group.",
  "| 1. \"$+$\" is associative on $\\mathbb{Z}_n$: $\\forall \\hat{x}, \\hat{y}, \\hat{z} \\in \\mathbb{Z}_n$,",
  "| $$ (\\hat{x} + \\hat{y}) + \\hat{z} = \\widehat{(x + y) + z} = \\widehat{x + (y + z)} = \\hat{x} + (\\hat{y} + \\hat{z}). $$",
  "| 2. $\\hat{0}$ is the neutral element for \"$+$\": $\\forall \\hat{x} \\in \\mathbb{Z}_n$, $\\hat{x} + \\hat{0} = \\hat{0} + \\hat{x} = \\hat{x}$, since $\\widehat{x + 0} = \\widehat{0 + x} = \\hat{x}$.",
  "| 3. Every $\\hat{x} \\in \\mathbb{Z}_n$ has a symmetric element, $\\widehat{-x}$:",
  "| $$ \\hat{x} + \\widehat{-x} = \\widehat{-x} + \\hat{x} = \\widehat{x + (-x)} = \\hat{0}. $$"
],
6: [
  "# $\\mathbb{Z}_n$ is a commutative ring (continued)",
  "[proof] 4. $\\hat{x} + \\hat{y} = \\hat{y} + \\hat{x}$ is true, since $\\widehat{x + y} = \\widehat{y + x}$.",
  "| 5. \"$\\cdot$\" is associative on $\\mathbb{Z}_n$: $\\forall \\hat{x}, \\hat{y}, \\hat{z} \\in \\mathbb{Z}_n$, $(\\hat{x} \\cdot \\hat{y}) \\cdot \\hat{z} = \\hat{x} \\cdot (\\hat{y} \\cdot \\hat{z})$.",
  "| 6. $\\hat{1}$ is the neutral element for \"$\\cdot$\": $\\forall \\hat{x} \\in \\mathbb{Z}_n$, $\\hat{x} \\cdot \\hat{1} = \\hat{1} \\cdot \\hat{x} = \\hat{x}$.",
  "| 7. \"$\\cdot$\" is commutative: $\\hat{x} \\cdot \\hat{y} = \\hat{y} \\cdot \\hat{x}$ for all $\\hat{x}, \\hat{y} \\in \\mathbb{Z}_n$, since $\\widehat{x \\cdot y} = \\widehat{y \\cdot x}$.",
  "| 8. \"$\\cdot$\" is distributive with respect to \"$+$\":",
  "| $$ \\hat{x} \\cdot (\\hat{y} + \\hat{z}) = \\hat{x} \\cdot \\hat{y} + \\hat{x} \\cdot \\hat{z}, \\qquad (\\hat{y} + \\hat{z}) \\cdot \\hat{x} = \\hat{y} \\cdot \\hat{x} + \\hat{z} \\cdot \\hat{x}. $$",
  "~ Corrected: in point 8 the notes write $\\hat{x} \\cdot \\hat{y} + \\hat{y} \\cdot \\hat{z}$; meant $\\hat{x} \\cdot \\hat{y} + \\hat{x} \\cdot \\hat{z}$."
],
7: [
  "# Units of $\\mathbb{Z}_n$ and Euler's function",
  "[def] Units: Denote $U(\\mathbb{Z}_n) = \\{\\hat{x} \\in \\mathbb{Z}_n \\mid \\hat{x} \\text{ is invertible}\\}$, where $\\hat{x}$ invertible means $\\exists\\, \\hat{y} \\in \\mathbb{Z}_n$ with $\\hat{x} \\cdot \\hat{y} = \\hat{1}$. These are also known as the **units** of $\\mathbb{Z}_n$.",
  "$$ \\hat{x} \\cdot \\hat{y} = \\hat{1} \\iff \\widehat{x y} = \\hat{1} \\iff x y \\equiv 1 \\pmod{n} \\iff \\exists\\, k \\in \\mathbb{Z}: 1 - x y = k n. $$",
  "$$ \\begin{aligned} U(\\mathbb{Z}_n) &= \\{\\hat{x} \\in \\mathbb{Z}_n \\mid \\exists\\, y, k \\in \\mathbb{Z} \\text{ such that } x y + k n = 1\\} \\\\ &= \\{\\hat{x} \\in \\mathbb{Z}_n \\mid \\gcd(x, n) = 1\\} \\end{aligned} $$",
  "[def] Euler's function: $|U(\\mathbb{Z}_n)| = |\\{x \\in \\mathbb{Z} \\mid 0 \\le x < n,\\ \\gcd(x, n) = 1\\}| = \\varphi(n)$.",
  "[thm] Fact: If $n = p_1^{a_1} \\cdots p_t^{a_t}$ is the prime decomposition of $n$, then",
  "| $$ \\varphi(n) = n \\left(1 - \\frac{1}{p_1}\\right)\\left(1 - \\frac{1}{p_2}\\right) \\cdots \\left(1 - \\frac{1}{p_t}\\right). $$"
],
8: [
  "# Example $U(\\mathbb{Z}_6)$; when $\\mathbb{Z}_n$ is a field",
  "[ex] $U(\\mathbb{Z}_6) = \\{\\hat{1}, \\hat{5}\\}$. With $6 = 2 \\cdot 3$ ($p_1 = 2$, $p_2 = 3$):",
  "| $$ \\varphi(6) = 6 \\left(1 - \\frac{1}{2}\\right)\\left(1 - \\frac{1}{3}\\right) = 2. $$",
  "[thm] Proposition: $\\mathbb{Z}_n$ is a field $\\iff$ $n$ is prime.",
  "[rem] Field, i.e. a commutative ring in which any non-zero element is invertible."
]
},
});
