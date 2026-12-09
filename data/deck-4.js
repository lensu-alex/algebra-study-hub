// Typed slides for seminars 3-6 (deck writer 4).
window.HUB_DECK = Object.assign(window.HUB_DECK || {}, {
s3: {
  1: [
    "# Exercise: a piecewise function with a parabola",
    "Let $f:\\mathbb{R}\\to\\mathbb{R}$,",
    "$$ f(x)=\\begin{cases} 2x+3, & x\\ge 1\\\\ -x^2+4x+2, & x<1 \\end{cases} $$",
    "1. Decide if $f$ is injective, surjective, bijective. If bijective, find $f^{-1}$.",
    "2. $f((0,3))=\\,?$ and $f^{-1}((2,6))=\\,?$",
    "@scan 0.49 0.97",
    "~ Graph: the line $y=2x+3$ and the parabola $y=-x^2+4x+2$ (dashed where it is not used), roots $x_1,x_2$, vertex $(2,6)$; the pieces meet at $(1,5)$."
  ],
  2: [
    "# Roots, vertex, monotonicity, continuity",
    "$$ -x^2+4x+2=0 \\iff x^2-4x-2=0 $$",
    "$$ \\Delta = 4^2+4\\cdot 2 = 4(4+2) = 4\\cdot 6, \\qquad x_{1,2}=\\frac{4\\pm 2\\sqrt6}{2}=2\\pm\\sqrt6 $$",
    "Vertex (with $\\bar f(x)=-x^2+4x+2$ the whole parabola):",
    "$$ \\bar f\\left(-\\frac{b}{2a}\\right)=\\bar f\\left(\\frac{-4}{-2}\\right)=\\bar f(2)=6 $$",
    "- $f$ is increasing on $(-\\infty,1)$, $f(x)<5$ for all $x<1$, and $\\displaystyle\\lim_{x\\to1,\\ x<1} f(x)=5$. $\\quad(\\cdot)$",
    "- $f$ is also increasing on $[1,\\infty)$, $f(1)=5$, $\\displaystyle\\lim_{x\\to\\infty} f(x)=\\infty$. $\\quad(\\cdot\\cdot)$",
    "$\\Rightarrow$ $f$ is increasing on $\\mathbb{R}$ $\\Rightarrow$ $f$ is **injective**.",
    "From $(\\cdot)$ and $(\\cdot\\cdot)$ $\\Rightarrow$ $f$ is continuous at $1$; also $f$ is continuous on $\\mathbb{R}\\setminus\\{1\\}$ $\\Rightarrow$"
  ],
  3: [
    "# Surjectivity; solving f(x) = y",
    "$f$ continuous on $\\mathbb{R}$, $\\displaystyle\\lim_{x\\to\\infty}f(x)=\\infty$, $\\displaystyle\\lim_{x\\to-\\infty}f(x)=-\\infty$ $\\Rightarrow$ $\\operatorname{Im} f=\\mathbb{R}$ $\\Rightarrow$ $f$ is **surjective**.",
    "$f$ injective and surjective $\\Rightarrow$ $f$ bijective $\\Rightarrow$ $\\exists\\, f^{-1}:\\mathbb{R}\\to\\mathbb{R}$.",
    "Let $y\\in\\mathbb{R}$. Find $x\\in\\mathbb{R}$ such that $f(x)=y$.",
    "## Case I: $y\\ge5$, i.e. $y\\in[5,\\infty)$",
    "$$ f(x)=y \\iff 2x+3=y \\iff 2x=y-3 \\iff x=\\frac{y-3}{2} $$",
    "## Case II: $y<5$, i.e. $y\\in(-\\infty,5)$",
    "$f(x)=y$ for $x\\in(-\\infty,1)$:",
    "$$ \\begin{aligned} -x^2+4x+2=y &\\iff -x^2+4x+2-y=0 \\iff x^2-4x+y-2=0 \\end{aligned} $$",
    "$$ \\Delta = 4^2-4(y-2) = 4(4-y+2) = 4(6-y) $$"
  ],
  4: [
    "# The inverse; image and preimage of intervals",
    "$$ x_{1,2}=\\frac{4\\pm2\\sqrt{6-y}}{2} = 2\\pm\\sqrt{6-y} $$",
    "- $2+\\sqrt{6-y}>1$: rejected (we need $x<1$).",
    "- $2-\\sqrt{6-y}$: good.",
    "$$ f^{-1}(y)=\\begin{cases} \\dfrac{y-3}{2}, & y\\ge5\\\\[4pt] 2-\\sqrt{6-y}, & y<5 \\end{cases} $$",
    "## 2)",
    "$$ f((0,3))=(f(0),f(3))=(2,9) $$",
    "because $f$ is increasing and continuous.",
    "$$ f^{-1}((2,6))=(f^{-1}(2),f^{-1}(6))=\\left(0,\\tfrac32\\right) $$",
    "because $f$ is increasing, continuous and $f^{-1}$ exists."
  ],
  5: [
    "# Examples of relations: properties R, S, A, T",
    "For the following relations decide the properties R (reflexive), S (symmetric), A (antisymmetric), T (transitive).",
    "$$ \\begin{array}{l|c|c|c|c} & R & S & A & T\\\\ \\hline \\rho_1=\\{(1,2),(1,3),(2,3),(3,1)\\} & \\text{No} & \\text{No} & \\text{No} & \\text{No}\\\\ \\rho_2=\\{(1,1),(2,2),(3,3),(1,2),(1,3)\\} & \\text{depends on } M & \\text{No} & \\text{Yes} & \\text{Yes}\\\\ \\rho_3=\\{(1,1),(1,3),(3,1),(2,2)\\} & \\text{No} & \\text{Yes} & \\text{No} & \\text{No}\\\\ \\rho_4=\\{(1,1),(2,2),(3,3)\\},\\ M=\\{1,2,3\\} & \\text{Yes} & \\text{Yes} & \\text{Yes} & \\text{Yes} \\end{array} $$",
    "## Reasons",
    "- $\\rho_1$: R no, $(1,1)\\notin\\rho_1$; S no, $(1,2)\\in\\rho_1$ but $(2,1)\\notin\\rho_1$; A no, $(1,3)\\in\\rho_1$, $(3,1)\\in\\rho_1$ and $1\\ne3$; T no, $(1,3)\\in\\rho_1$, $(3,1)\\in\\rho_1$, $(1,1)\\notin\\rho_1$.",
    "- $\\rho_2$: for $M=\\{1,2,3,4\\}$ not R; for $M=\\{1,2,3\\}$ R yes. S no, $(1,2)\\in\\rho_2$, $(2,1)\\notin\\rho_2$. A yes, T yes.",
    "- $\\rho_3$: R no, $(3,3)\\notin\\rho_3$; S yes; A no, $(1,3)\\in\\rho_3$, $(3,1)\\in\\rho_3$, $1\\ne3$; T no, $(3,1)\\in\\rho_3$, $(1,3)\\in\\rho_3$, $(3,3)\\notin\\rho_3$.",
    "- $\\rho_4$ (if $M=\\{1,2,3\\}$): R, S, A, T all yes."
  ],
  6: [
    "# Reflexive, symmetric and transitive closures",
    "Let $\\rho\\subseteq M\\times M$.",
    "[def] Reflexive closure: the smallest reflexive relation containing $\\rho$ is $\\rho^{ref}=\\rho\\cup\\Delta_M$.",
    "[def] Symmetric closure: $\\rho^{sim}=\\rho\\cup\\rho^{-1}$.",
    "[def] Transitive closure: $\\rho^{tr}=\\rho\\cup(\\rho\\circ\\rho)\\cup(\\rho\\circ\\rho\\circ\\rho)\\cup\\ldots=\\bigcup_{i\\ge1}\\rho^{i}$, i.e. the smallest relation on $M$ containing $\\rho$ and which is transitive.",
    "## Example",
    "$$ \\rho_1=\\{(1,2),(1,3),(2,3),(3,1)\\} $$",
    "$$ \\rho_1\\circ\\rho_1=\\{(1,3),(1,1),(2,1),(3,2),(3,3)\\} $$",
    "$$ \\rho_1\\circ(\\rho_1\\circ\\rho_1)=\\{(1,1),(1,2),(1,3),(2,2),(2,3),(3,1),(3,3)\\} $$",
    "Already known pairs: $(1,1),(1,2),(1,3),(2,3),(3,1),(3,3)$; new: $(2,2)$.",
    "~ Corrected: the notes list $\\rho_1^3=\\{(1,1),(1,2),(2,2),(3,3),(3,1)\\}$, missing $(1,3)$ and $(2,3)$."
  ],
  7: [
    "# Transitive closure (continued); an equivalence relation",
    "$$ \\rho_1\\circ(\\rho_1\\circ\\rho_1\\circ\\rho_1)=\\{(1,2),(1,3),(1,1),(2,3),(2,1),(3,1),(3,2),(3,3)\\} $$",
    "All these pairs are already known:",
    "$$ \\rho_1^4\\subseteq\\rho_1\\cup(\\rho_1\\circ\\rho_1)\\cup(\\rho_1\\circ\\rho_1\\circ\\rho_1) $$",
    "So $\\rho_1^{tr}=\\rho_1\\cup(\\rho_1\\circ\\rho_1)\\cup(\\rho_1\\circ\\rho_1\\circ\\rho_1)$.",
    "~ Corrected: the notes' list for $\\rho_1^4$ omits $(3,3)$; the conclusion is unchanged.",
    "## An equivalence relation on $M=\\{1,\\ldots,5\\}$",
    "$$ \\rho_5=\\{(1,1),(2,2),(3,3),(4,4),(5,5),(1,2),(3,4),(1,5),(2,5),(2,1),(5,2),(5,1),(4,3)\\} $$",
    "Reflexive, symmetric, transitive $\\Rightarrow$ $\\rho_5$ is an **equivalence relation** on $M$.",
    "@scan 0.46 0.60",
    "~ $M$ split into the classes $\\{1,2,5\\}$ and $\\{3,4\\}$.",
    "$$ \\hat1=\\{1,2,5\\}=\\hat2=\\hat5, \\qquad \\hat3=\\{3,4\\}=\\hat4 $$",
    "$$ M/\\rho_5=\\{\\{1,2,5\\},\\{3,4\\}\\} \\text{ has 2 elements} $$",
    "System of representatives for $\\rho_5$: $\\{1,3\\}$ or $\\{1,4\\}$ or ..."
  ],
  8: [
    "# Exercise: n ~ m iff n² + n = m² + m",
    "On $\\mathbb{Z}$ define $\\sim$ by $n\\sim m\\iff n^2+n=m^2+m$.",
    "1. Prove that this is an equivalence relation on $\\mathbb{Z}$.",
    "2. Find $\\hat0$, $\\hat3$, $\\hat1$.",
    "3. Find a system of representatives for $\\sim$.",
    "## Homework",
    "On $\\mathbb{C}$ define $\\sim$: $z_1\\sim z_2$ if $|z_1|=|z_2|$.",
    "- Prove it is an equivalence relation on $\\mathbb{C}$.",
    "- Find $\\hat0$, $\\widehat{1+3i}$.",
    "- Find a system of representatives.",
    "**Homework:** the same with $\\arg(z)$."
  ]
},
s4: {
  1: [
    "# Equal modulus on ℂ: the class of 0",
    "On $\\mathbb{C}$ define $\\sim$: $z_1\\sim z_2\\iff |z_1|=|z_2|$.",
    "- $\\sim$ is an equivalence relation on $\\mathbb{C}$.",
    "- $\\hat0,\\ \\widehat{1+3i},\\ \\widehat{a+bi}=\\,?$",
    "- System of representatives.",
    "~ Corrected: the notes write $z_1\\sim z_3$ on the left; it is $z_1\\sim z_2$.",
    "[sol] Let $f:\\mathbb{C}\\to\\mathbb{R}$, $f(z)=|z|$, $z\\mapsto|z|$. Then $\\sim\;=\;\\sim_f$ $\\Rightarrow$ $\\sim$ is an equivalence relation on $\\mathbb{C}$.",
    "| $x\\sim0\\iff|x|=|0|=0$.",
    "| Let $x=a+bi$, $a,b\\in\\mathbb{R}$. Then $|x|=\\sqrt{a^2+b^2}$ $\\Rightarrow$",
    "| $$ \\sqrt{a^2+b^2}=0 \\Rightarrow a^2+b^2=0, \\quad a,b\\in\\mathbb{R}\\Rightarrow a^2\\ge0,\\ b^2\\ge0 \;\\Rightarrow\; a=b=0 \\Rightarrow x=0 $$",
    "| $x\\sim(a+bi)\\iff|x|=|a+bi|\\iff|x|=\\sqrt{a^2+b^2}$.",
    "| Let $x=c+di$, $c,d\\in\\mathbb{R}$; then $|x|=\\sqrt{c^2+d^2}$ $\\Rightarrow$"
  ],
  2: [
    "# The class of a+bi is a circle",
    "$$ \\Rightarrow \\sqrt{c^2+d^2}=\\sqrt{a^2+b^2} \\iff c^2+d^2=a^2+b^2 $$",
    "@scan 0.09 0.45",
    "~ The point $a+bi$ and the dashed circle through it, centred at the origin.",
    "$$ \\widehat{a+bi}=\\mathcal{C}\\left(0,\\sqrt{a^2+b^2}\\right) $$"
  ],
  3: [
    "# Trigonometric form; equal arguments",
    "[def] Trigonometric form of $z\\in\\mathbb{C}^*$: $z=|z|\\cdot(\\cos\\alpha+i\\sin\\alpha)$, with $\\alpha$ unique in $[0,2\\pi)$; $\\alpha=\\arg z$ is \"the reduced argument of $z$\".",
    "On $\\mathbb{C}$ define $\\sim$: $z_1\\sim z_2\\iff\\arg z_1=\\arg z_2$.",
    "- $\\sim$ is an equivalence relation.",
    "- $\\widehat{1+3i},\\ \\widehat{a+bi}=\\,?$",
    "- System of representatives.",
    "@scan 0.40 0.66",
    "~ $a+bi$ with modulus $|a+bi|$ and angle $\\alpha=\\arg(a+bi)$.",
    "[sol] Let $f:\\mathbb{C}^*\\to\\mathbb{R}$, $f(z)=\\arg z$. Then $\\sim\;=\;\\sim_f$ $\\Rightarrow$ $\\sim$ is an equivalence relation on $\\mathbb{C}^*$.",
    "~ $\\arg 0$ is not defined, so the relation lives on $\\mathbb{C}^*$, not on $\\mathbb{C}$.",
    "@scan 0.76 0.99",
    "$$ \\tan\\alpha=\\frac31=3, \\qquad \\alpha=\\arctan 3 $$"
  ],
  4: [
    "# Classes are rays; a relation on ℝ × ℝ",
    "$$ \\widehat{1+3i}=\\{x+yi\\in\\mathbb{C}^*\\mid \\arg(x+yi)=\\arctan 3\\} $$",
    "$\\widehat{a+bi}$ = the half line (the ray) from $0$ through $a+bi$.",
    "$\\mathcal{C}(0,1)$ is a system of representatives.",
    "## Exercise",
    "On $\\mathbb{R}\\times\\mathbb{R}$ define $\\sim$:",
    "$$ (x_1,y_1)\\sim(x_2,y_2)\\iff 2x_1+5y_1+3=2x_2+5y_2+3 $$",
    "1. $\\sim$ is an equivalence relation on $\\mathbb{R}\\times\\mathbb{R}$.",
    "2. Find $\\widehat{(0,1)}$, $\\widehat{(2,3)}$, $\\widehat{(a,b)}$.",
    "3. Find a system of representatives for $\\sim$.",
    "[sol] Let $f:\\mathbb{R}\\times\\mathbb{R}\\to\\mathbb{R}$, $f((x,y))=2x+5y+3$. Then $\\sim\;=\;\\sim_f$ $\\Rightarrow$ $\\sim$ is an equivalence relation on $\\mathbb{R}\\times\\mathbb{R}$."
  ],
  5: [
    "# The classes of (0,1) and (a,b)",
    "$$ \\begin{aligned} (x,y)\\sim(0,1) &\\iff 2x+5y+3=2\\cdot0+5\\cdot1+3\\\\ &\\iff 2x+5y=5\\\\ &\\iff x=\\frac{5-5y}{2} \\end{aligned} $$",
    "$$ \\widehat{(0,1)}=\\left\\{\\left(\\tfrac{5-5y}{2},\\,y\\right)\\ \\middle|\\ y\\in\\mathbb{R}\\right\\} $$",
    "**Or:** $2x+5y=5\\iff y=\\frac{5-2x}{5}$:",
    "$$ \\widehat{(0,1)}=\\left\\{\\left(x,\\,\\tfrac{5-2x}{5}\\right)\\ \\middle|\\ x\\in\\mathbb{R}\\right\\} $$",
    "$$ \\begin{aligned} (x,y)\\sim(a,b) &\\iff 2x+5y+3=2a+5b+3\\\\ &\\iff 2x+5y=2a+5b\\\\ &\\iff 2x=2a+5b-5y\\\\ &\\iff x=\\frac{2a+5b-5y}{2} \\end{aligned} $$",
    "$$ \\widehat{(a,b)}=\\left\\{\\left(\\tfrac{2a+5b-5y}{2},\\,y\\right)\\ \\middle|\\ y\\in\\mathbb{R}\\right\\} $$"
  ],
  6: [
    "# The classes are parallel lines",
    "**Or:**",
    "$$ \\begin{aligned} 2x+5y=2a+5b &\\iff 5y=2a+5b-2x\\\\ &\\iff y=\\frac{2a+5b-2x}{5} \\end{aligned} $$",
    "$$ \\widehat{(a,b)}=\\left\\{\\left(x,\\,\\tfrac{2a+5b-2x}{5}\\right)\\ \\middle|\\ x\\in\\mathbb{R}\\right\\} $$",
    "~ Corrected: the notes write $5y=2a+5b$ and $y=\\frac{2a+5b-5y}{5}$; the $-2x$ term is the right one.",
    "@scan 0.39 0.66",
    "~ Red: the line $y=\\frac{5-2x}{5}$ through $(0,1)$ and $(5,-1)$, the class $\\widehat{(0,1)}$. Purple: the parallel line through $(a,b)$, the class $\\widehat{(a,b)}$."
  ],
  7: [
    "# Divisibility is an order on ℕ",
    "[def] Divisibility in $\\mathbb{Z}$: for $x,y\\in\\mathbb{Z}$, $x\\mid y$ if $\\exists\\,k\\in\\mathbb{Z}$ such that $y=k\\cdot x$.",
    "[thm] Claim: $(\\mathbb{N},\\mid)$ is an ordered set.",
    "[proof] **Reflexivity:** for $x\\in\\mathbb{N}$, $x\\mid x$.",
    "| **Transitivity:** $x\\mid y$ and $y\\mid z$ $\\Rightarrow$ $y=k_1\\cdot x$, $z=k_2\\cdot y$ $\\Rightarrow$ $z=(k_1\\cdot k_2)\\,x$ with $k_1k_2\\in\\mathbb{N}$ $\\Rightarrow$ $x\\mid z$.",
    "| **Antisymmetry:** let $x,y\\in\\mathbb{N}$ with $x\\mid y$ and $y\\mid x$ $\\Rightarrow$ $y=x\\cdot k_1$, $x=y\\cdot k_2$, $k_1,k_2\\in\\mathbb{Z}$ $\\Rightarrow$ $x=(x\\cdot k_1)\\cdot k_2=x\\cdot k_1\\cdot k_2$.",
    "| - $x\\ne0$: $k_1\\cdot k_2=1$, and $k_1\\ge0$ because $x,y\\in\\mathbb{N}$, so $k_1=k_2=1$ $\\Rightarrow$ $x=y$.",
    "| - $x=0$ $\\Rightarrow$ $y=x\\cdot k_1=0$ $\\Rightarrow$ $x=y$.",
    "| $\\Rightarrow$ divisibility \"$\\mid$\" is an order relation on $\\mathbb{N}$.",
    "~ Corrected: in $\\mathbb{Z}$, $k_1k_2=1$ also allows $k_1=k_2=-1$; it is excluded only because $x,y\\in\\mathbb{N}$."
  ],
  8: [
    "# Hasse diagrams of Dₙ",
    "[def] For $n\\in\\mathbb{N}^*$, $D_n$ = the set of divisors of $n$ in $\\mathbb{N}$; $PD_n=D_n\\setminus\\{1,n\\}$ = the proper divisors of $n$.",
    "$(D_n,\\mid)$ is an ordered set.",
    "**Exercise.** Draw the Hasse diagram of $(D_n,\\mid)$ for $n=4,6,12,16,25,100$.",
    "- $D_4=\\{1,2,4\\}$: $1\\to2\\to4$.",
    "- $D_6=\\{1,2,3,6\\}$: $1\\to2\\to6$, $1\\to3\\to6$.",
    "- $D_{12}=\\{1,2,3,4,6,12\\}$: $1\\to2$, $1\\to3$, $2\\to4$, $2\\to6$, $3\\to6$, $4\\to12$, $6\\to12$.",
    "- $D_{16}=\\{1,2,4,8,16\\}$: $1\\to2\\to4\\to8\\to16$.",
    "- $D_{25}=\\{1,5,25\\}$: $1\\to5\\to25$.",
    "@scan 0.37 0.97"
  ],
  9: [
    "# Hasse diagram of D₁₀₀; covering in (ℕ, |)",
    "$$ D_{100}=\\{1,2,4,5,10,20,25,50,100\\} $$",
    "@scan 0.10 0.46",
    "~ Arrows: $1\\to2,5$; $2\\to4,10$; $5\\to10,25$; $4\\to20$; $10\\to20,50$; $25\\to50$; $20,50\\to100$.",
    "[rem] In $(\\mathbb{N},\\mid)$: $a\\prec b$ ($b$ covers $a$) $\\iff\\frac ba$ is prime.",
    "**Exercise.** $D_n=\\,?$ for $n=30,60$.",
    "$$ D_{30}=\\{1,2,3,5,6,10,15,30\\} $$"
  ],
  10: [
    "# Proper divisors: minimal and maximal elements",
    "$PD(25)$: $5$.",
    "$PD(100)$:",
    "@scan 0.10 0.31",
    "~ Arrows: $5\\to25$, $5\\to10$, $2\\to10$, $2\\to4$, $25\\to50$, $10\\to50$, $10\\to20$, $4\\to20$.",
    "- $5,2$ are **minimal elements** in $(PD(100),\\mid)$.",
    "- $50,20$ are **maximal elements** in $(PD(100),\\mid)$.",
    "@scan 0.49 0.70",
    "~ $\\gcd(a,b)$ lies below $a$ and $b$, the L.C.M. (least common multiple) above them."
  ]
},
s5: {
  1: [
    "# Euclid's algorithm: gcd(54, 17) and a Bézout pair",
    "Let $a=54$, $b=17$.",
    "1. Find $\\gcd(a,b)$ using Euclid's algorithm.",
    "2. Find $(u,v)\\in\\mathbb{Z}\\times\\mathbb{Z}$ such that $u\\cdot a+v\\cdot b=\\gcd(a,b)$.",
    "3. Find all $(u,v)\\in\\mathbb{Z}\\times\\mathbb{Z}$ with the same property.",
    "## Euclid's algorithm: $a=b\\cdot q+r$",
    "$$ \\begin{aligned} 54&=17\\cdot3+3\\\\ 17&=3\\cdot5+2\\\\ 3&=2\\cdot1+\\boxed{1}\\ \\leftarrow \\gcd\\\\ 2&=1\\cdot2+0 \\end{aligned} $$",
    "## Back-substitution",
    "$$ \\begin{aligned} \\gcd(54,17)=1&=3-2\\\\ &=3-(17-3\\cdot5)\\\\ &=3\\cdot6-17\\\\ &=6\\cdot(54-17\\cdot3)-17\\\\ &=6\\cdot\\underbrace{54}_{a}-19\\cdot\\underbrace{17}_{b}=1 \\end{aligned} $$",
    "$\\Rightarrow$ $(u_0,v_0)=(6,-19)$ is one solution."
  ],
  2: [
    "# All solutions of 54u + 17v = 1",
    "$$ \\begin{aligned} 54u+17v&=1\\\\ 54u_0+17v_0&=1 \\end{aligned} $$",
    "Subtract:",
    "$$ 54(u-u_0)+17(v-v_0)=0 $$",
    "$$ u-u_0=\\frac{-17(v-v_0)}{54}\\in\\mathbb{Z} \\iff 54\\mid17(v-v_0) $$",
    "and $\\gcd(54,17)=1$, so",
    "$$ \\iff 54\\mid v-v_0 \\iff v-v_0=54k,\\ k\\in\\mathbb{Z} $$",
    "$$ u-u_0=\\frac{-17(54k)}{54}=-17k $$",
    "$$ S=\\{(u,v) \\mid u=-17k+u_0,\\ v=54k+v_0,\\ k\\in\\mathbb{Z}\\} $$",
    "- $k=0$: $(6,-19)$",
    "- $k=1$: $(-11,35)$",
    "- $k=2$: $(-28,89)$"
  ],
  3: [
    "# Second example: a = 128, b = 36",
    "Let $a=128$, $b=36$. Find $\\gcd(a,b)$ using Euclid's algorithm, $(u,v)\\in\\mathbb{Z}\\times\\mathbb{Z}$ such that $u\\cdot a+v\\cdot b=\\gcd(a,b)$, then all such $(u,v)$.",
    "$$ \\begin{aligned} 128&=36\\cdot3+20\\\\ 36&=20\\cdot1+16\\\\ 20&=16\\cdot1+4\\\\ 16&=4\\cdot4+0 \\end{aligned} \\qquad \\begin{aligned} \\gcd(128,36)=4&=20-16=20-(36-20)\\\\ &=2\\cdot20-36=2\\cdot(128-3\\cdot36)-36\\\\ &=2\\cdot128-7\\cdot36=4 \\end{aligned} $$",
    "$$ (u_0,v_0)=(2,-7) $$",
    "~ The stray line $4=3\\cdot1+1$ under the table is not part of the computation.",
    "$$ \\begin{aligned} u_0\\cdot128+v_0\\cdot36&=4\\\\ u\\cdot128+v\\cdot36&=4 \\end{aligned} $$",
    "~ Corrected: the notes write the second equation as $=0$; it is $=4$.",
    "Subtract:",
    "$$ 128(u-u_0)+36(v-v_0)=0 \\iff u-u_0=\\frac{-36(v-v_0)}{128}=\\frac{-9(v-v_0)}{32}\\in\\mathbb{Z} $$"
  ],
  4: [
    "# All solutions of 128u + 36v = 4; gcd(2¹²⁸ − 1, 2³⁶ − 1)",
    "$32\\mid 9(v-v_0)$ and $\\gcd(32,9)=1$",
    "$$ \\iff 32\\mid v-v_0 \\iff v-v_0=32k,\\ k\\in\\mathbb{Z} $$",
    "$$ u-u_0=\\frac{-9\\cdot32k}{32}=-9k $$",
    "$$ S=\\{(u,v)\\mid v=32k+v_0,\\ u=-9k+u_0,\\ k\\in\\mathbb{Z}\\}=\\{(u,v)\\mid v=32k-7,\\ u=2-9k,\\ k\\in\\mathbb{Z}\\} $$",
    "~ Corrected: the notes write $u=-9k+v_0$ and then $2+9k$; it is $u=u_0-9k=2-9k$.",
    "## Exercise: $\\gcd(2^{128}-1,\\,2^{36}-1)=\\,?$",
    "$$ \\begin{aligned} 2^{128}-1&=(2^{36}-1)\\cdot2^{92}+(2^{92}-1)\\\\ 2^{92}-1&=(2^{36}-1)\\cdot2^{56}+(2^{56}-1)\\\\ 2^{56}-1&=(2^{36}-1)\\cdot2^{20}+(2^{20}-1) \\end{aligned} $$"
  ],
  5: [
    "# gcd(2¹²⁸ − 1, 2³⁶ − 1) = 2⁴ − 1; factoring xⁿ ± aⁿ",
    "$$ \\begin{aligned} 2^{128}-1&=(2^{36}-1)\\cdot(2^{92}+2^{56}+2^{20})+(2^{20}-1)\\\\ 2^{36}-1&=(2^{20}-1)\\cdot2^{16}+2^{16}-1\\\\ 2^{20}-1&=(2^{16}-1)\\cdot2^{4}+2^{4}-1\\\\ 2^{16}-1&=(2^{4}-1)\\cdot(2^{12}+2^{8}+2^{4}+2^{0}) \\end{aligned} $$",
    "So $\\gcd(2^{128}-1,\\,2^{36}-1)=2^4-1$.",
    "[thm] Homework: $\\gcd(a^n-1,\\,a^m-1)=a^{\\gcd(n,m)}-1$, for $a\\ge2$, $n,m\\in\\mathbb{N}$.",
    "## Factorizations",
    "$$ \\begin{aligned} x^2-1&=(x-1)(x+1)\\\\ x^3-1&=(x-1)(x^2+x+1)\\\\ x^n-a^n&=(x-a)(x^{n-1}+ax^{n-2}+\\ldots+a^{n-1}), && \\forall\\,n\\ge2\\\\ x^n+a^n&=(x+a)(x^{n-1}-ax^{n-2}+a^2x^{n-3}-\\ldots+a^{n-1}), && n \\text{ odd} \\end{aligned} $$",
    "~ The notes leave $x^2-1=(x-1)\\ldots$ unfinished."
  ],
  6: [
    "# Homework gcd(70, 21, 18); remainders in Euclid's algorithm",
    "**Homework:** find $\\gcd(70,21,18)$ and $u,v,w$ such that $70u+21v+18w=\\gcd(70,21,18)$.",
    "[thm] Proposition: in Euclid's algorithm, $r_{i+2}<\\frac12 r_i$ whenever $r_{i+2}\\ne0$.",
    "$$ \\begin{aligned} a&=b\\cdot q_1+r_1, && 0\\le r_1<|b|\\\\ b&=r_1\\cdot q_2+r_2, && 0\\le r_2<r_1\\\\ &\\ \\ \\vdots\\\\ r_i&=r_{i+1}\\cdot q_{i+2}+r_{i+2}, && 0\\le r_{i+2}<r_{i+1} \\end{aligned} $$",
    "[proof] Assume that $r_{i+2}\\ge\\frac12 r_i$.",
    "| $$ \\begin{aligned} &\\iff 2r_{i+2}\\ge r_i\\\\ &\\iff 2r_{i+2}\\ge r_{i+1}\\cdot q_{i+2}+r_{i+2}\\\\ &\\iff r_{i+2}\\ge r_{i+1}\\cdot q_{i+2} \\end{aligned} $$",
    "| But $r_{i+2}<r_{i+1}$ $\\Rightarrow$"
  ],
  7: [
    "# Remainders (continued); Euler's totient function",
    "[proof] $\\Rightarrow q_{i+2}=0 \\Rightarrow r_i=r_{i+2}$, but $r_{i+2}<r_{i+1}<r_i$: false. $\\blacksquare$",
    "[def] Euler's totient function: for $n\\ge2$, $n\\in\\mathbb{N}$, $\\varphi(n)=\\left|\\{x : 1\\le x<n,\\ \\gcd(n,x)=1\\}\\right|$. Let $\\varphi(1)=1$.",
    "## Examples",
    "- $n=p$ prime: $\\varphi(p)=p-1$.",
    "- $k\\ge1$: $\\varphi(p^k)=\\left|\\{1,2,3,\\ldots,p^k\\}\\setminus\\{\\text{multiples of } p \\text{ in } 1,\\ldots,p^k\\}\\right|$; the multiples are $p,2p,3p,\\ldots,p^k=p\\cdot p^{k-1}$.",
    "For $1\\le x<p^k$:",
    "$$ \\gcd(x,p^k)=1 \\iff \\gcd(x,p)=1 \\iff p\\nmid x $$",
    "~ Corrected: the notes write $x\\nmid x$; it is $p\\nmid x$.",
    "$$ \\varphi(p^k)=p^k-p^{k-1}=p^k\\left(1-\\frac1p\\right) $$"
  ],
  8: [
    "# Formula for φ(n) from the prime factorization",
    "[thm] If $n=p_1^{a_1}p_2^{a_2}\\cdots p_t^{a_t}$, where $p_1,p_2,\\ldots,p_t$ are distinct primes and $a_1,a_2,\\ldots,a_t>0$, then $\\varphi(n)=n\\left(1-\\frac{1}{p_1}\\right)\\left(1-\\frac{1}{p_2}\\right)\\cdots\\left(1-\\frac{1}{p_t}\\right)$.",
    "For $1\\le x\\le n$:",
    "$$ \\gcd(x,n)=1 \\iff (p_1\\nmid x) \\text{ and } (p_2\\nmid x) \\text{ and } \\ldots \\text{ and } (p_t\\nmid x) $$",
    "~ Corrected: the notes write \"or\" between the conditions; it must be \"and\".",
    "**Homework:** prove it using the Inclusion–Exclusion Principle."
  ]
},
s6: {
  1: [
    "# gcd(70, 21, 18) as a combination of the three numbers",
    "Numbers: $70$, $21$, $18$ (the notes call them $u=70$, $v=21$, $w=18$).",
    "$$ \\gcd(70,21,18)=a\\cdot70+b\\cdot21+c\\cdot18 $$",
    "1. $d_1=\\gcd(70,21)$: $\\ d_1=\\alpha\\cdot70+\\beta\\cdot21$.",
    "2. $d=\\gcd(d_1,18)$: $\\ d=\\gamma\\cdot d_1+\\varepsilon\\cdot18$.",
    "Substituting $d_1$ into the second equation:",
    "$$ d=\\gamma\\alpha\\cdot70+\\gamma\\beta\\cdot21+\\varepsilon\\cdot18 $$"
  ],
  2: [
    "# 17 in U(ℤ₅₄): number of units and Euclid",
    "1. Prove that $\\widehat{17}\\in U(\\mathbb{Z}_{54})$.",
    "2. Find the inverse of $\\widehat{17}$.",
    "3. $|U(\\mathbb{Z}_{54})|=\\,?$",
    "[sol] **3)** Factor: $54=2\\cdot27=2\\cdot3^3$ (divide repeatedly: $54\\,|\\,2$, $27\\,|\\,3$, $9\\,|\\,3$, $3\\,|\\,3$, $1$).",
    "| $$ |U(\\mathbb{Z}_{54})|=\\varphi(54)=54\\left(1-\\frac12\\right)\\left(1-\\frac13\\right)=54\\cdot\\frac12\\cdot\\frac23=18 $$",
    "[sol] **2)** $\\gcd(17,54)=1$:",
    "| $$ \\begin{array}{lll} 54:17=3 \\text{ remainder } 3 & & 54=17\\cdot3+3\\\\ 17:3=5 \\text{ remainder } 2 & & 17=3\\cdot5+2\\\\ 3:2=1 \\text{ remainder } 1 & & 3=2\\cdot1+\\boxed{1}\\\\ 2:1=2 \\text{ remainder } 0 & & 2=1\\cdot2+0 \\end{array} $$",
    "| $\\gcd(17,54)=1$."
  ],
  3: [
    "# The inverse of 17 in ℤ₅₄ is 35",
    "$17u+54v=1$:",
    "$$ \\begin{aligned} 1&=3-2\\cdot1=3-(17-3\\cdot5)\\\\ &=3-17+3\\cdot5=6\\cdot3-17\\\\ &=6\\cdot(54-17\\cdot3)-17\\\\ &=6\\cdot54-18\\cdot17-17\\\\ &=6\\cdot54-19\\cdot17=1 \\end{aligned} $$",
    "$$ \\widehat{6\\cdot54}-\\widehat{19\\cdot17}=\\hat1 \\iff \\widehat{-19}\\cdot\\widehat{17}=\\hat1 $$",
    "$\\iff$ the inverse of $\\widehat{17}$ is $\\widehat{-19}=\\widehat{54-19}=\\widehat{35}$.",
    "## Same thing with congruences",
    "$$ \\underbrace{6\\cdot54}_{\\equiv\\,0}-19\\cdot17\\equiv1 \\pmod{54} \;\\Rightarrow\; -19\\cdot17\\equiv1 \\pmod{54} $$",
    "$-19$ is the inverse of $17$ modulo $54$:",
    "$$ \\widehat{17}^{-1}=\\widehat{-19}=\\widehat{35} $$"
  ],
  4: [
    "# Why gcd = 1 means invertible in ℤₙ",
    "[sol] **1)** Since $\\gcd(17,54)=1$ $\\Rightarrow$ $\\widehat{17}\\in U(\\mathbb{Z}_{54})$.",
    "[thm] For $\\hat a\\in\\mathbb{Z}_n$: $\\hat a\\in U(\\mathbb{Z}_n)\\iff\\gcd(a,n)=1$.",
    "To find the inverse, find one pair with",
    "$$ u\\cdot a+v\\cdot n=1 $$",
    "$$ \\Rightarrow \\hat u\\cdot\\hat a+\\hat0=\\hat1 \\text{ in } \\mathbb{Z}_n \;\\Rightarrow\; \\hat a^{-1}=\\hat u $$"
  ],
  5: [
    "# ℤₙ is a field ⇔ n is prime ⇔ ℤₙ is a domain",
    "[thm] Proposition: let $n\\ge2$. The following are equivalent:",
    "| 1. $\\mathbb{Z}_n$ is a field;",
    "| 2. $n$ is a prime;",
    "| 3. $\\mathbb{Z}_n$ is a domain (an integral ring, Romanian \"inel integru\").",
    "[def] Domain: $\\forall\\,\\hat a,\\hat b\\in\\mathbb{Z}_n\\setminus\\{\\hat0\\}\\Rightarrow\\hat a\\cdot\\hat b\\ne\\hat0$, i.e. $\\mathbb{Z}_n$ has no zero divisors, i.e. $\\forall\\,\\hat a,\\hat b\\in\\mathbb{Z}_n$ with $\\hat a\\cdot\\hat b=\\hat0$ $\\Rightarrow$ $\\hat a=\\hat0$ or $\\hat b=\\hat0$.",
    "~ Corrected: the notes say \"no nonzero divisors\"; the term is \"no zero divisors\".",
    "[proof] **1) $\\iff$ 2):**",
    "| $$ \\begin{aligned} \\mathbb{Z}_n \\text{ field} &\\overset{\\text{def}}{\\iff} U(\\mathbb{Z}_n)=\\mathbb{Z}_n\\setminus\\{\\hat0\\}\\\\ &\\iff |U(\\mathbb{Z}_n)|=n-1 \\quad (\\text{because } \\hat0 \\text{ is not invertible in } \\mathbb{Z}_n)\\\\ &\\iff \\varphi(n)=n-1\\\\ &\\iff \\text{all numbers } 1\\le x\\le n-1 \\text{ have } \\gcd(x,n)=1\\\\ &\\iff n \\text{ is prime} \\end{aligned} $$"
  ],
  6: [
    "# Domain ⇔ prime; last two digits of 181³⁶⁵",
    "[proof] **2) $\\iff$ 3):** say $\\hat a\\cdot\\hat b=\\hat0$ in $\\mathbb{Z}_n$:",
    "| $$ \\widehat{ab}=\\hat0\\iff n\\mid ab, \\qquad \\hat a=\\hat0\\iff n\\mid a, \\qquad \\hat b=\\hat0\\iff n\\mid b $$",
    "| \"$n\\mid ab\\Rightarrow n\\mid a$ or $n\\mid b$\" holds if and only if $n$ is prime.",
    "## Exercise",
    "Find the last 2 digits of $N=181^{365}$, i.e. find $N \\bmod 100$.",
    "$$ 181^{365}\\equiv(181 \\bmod 100)^{365}\\equiv81^{365}\\equiv(81^5)^{73}\\equiv1 \\pmod{100} $$",
    "$$ \\begin{aligned} 81^1&\\equiv81\\\\ 81^2&\\equiv(-19)^2\\equiv19^2\\equiv361\\equiv61\\\\ 81^3&\\equiv81\\cdot61\\equiv41\\\\ 81^4&\\equiv61^2\\equiv21\\\\ 81^5&\\equiv1 \\pmod{100} \\end{aligned} $$",
    "So $N=\\ldots01$: the last two digits are $01$."
  ],
  7: [
    "# Remainder of 131¹¹¹¹ divided by 9; Lagrange",
    "Find the remainder of $N=131^{1111}$ when divided by $9$.",
    "$$ 131^{1111}\\equiv(131 \\bmod 9)^{1111}\\equiv5^{1111} \\pmod 9 $$",
    "$$ \\begin{aligned} 5^1&\\equiv5\\\\ 5^2&\\equiv25\\equiv7\\\\ 5^3&\\equiv125\\equiv8 \\quad\\text{or}\\quad 5^3\\equiv5\\cdot7\\equiv35\\equiv8\\\\ 5^4&\\equiv5\\cdot8\\equiv40\\equiv4\\\\ 5^5&\\equiv5\\cdot4\\equiv2\\\\ 5^6&\\equiv5\\cdot2\\equiv1 \\pmod 9 \\end{aligned} $$",
    "~ Corrected: the notes label the fifth line $5^6$; it is $5^5$.",
    "$1111=6\\cdot185+1$, so",
    "$$ 5^{1111}=(5^6)^{185}\\cdot5\\equiv1\\cdot5\\equiv5 \\pmod 9 $$",
    "[rem] Why $5^6\\equiv1$: $\\hat5\\in U(\\mathbb{Z}_9)$ and $|U(\\mathbb{Z}_9)|=6$, so $(U(\\mathbb{Z}_9),\\cdot)$ is a group with 6 elements. Lagrange's theorem $\\Rightarrow$ $\\hat5^6=\\hat1$ in $\\mathbb{Z}_9$, i.e. $5^6\\equiv1 \\pmod 9$."
  ],
  8: [
    "# Fermat's theorem and the Fermat primality test",
    "[thm] Fermat's Theorem: if $p$ is prime, $a\\in\\mathbb{Z}$ and $p\\nmid a$, then $a^{p-1}\\equiv1 \\pmod p$.",
    "| Reason: $p$ prime $\\Rightarrow$ $|U(\\mathbb{Z}_p)|=p-1$, and $\\hat a\\in U(\\mathbb{Z}_p)$.",
    "## Fermat's Primality Test",
    "- **Input:** $n\\in\\mathbb{N}$, $n\\ge2$.",
    "- **Output:** is $n$ a prime number?",
    "1. Pick any $a\\in\\mathbb{N}$ with $\\gcd(a,n)=1$.",
    "2. If $a^{n-1}\\not\\equiv1 \\pmod n$, then $n$ is not prime. If $a^{n-1}\\equiv1 \\pmod n$, then GO TO STEP 1.",
    "~ Corrected: step 1 in the notes says $p\\nmid a$; the condition is about $n$.",
    "[def] If $a^{n-1}\\not\\equiv1 \\pmod n$, we say that \"$a$ is a **Fermat witness** for the primality of $n$\" (it proves $n$ is not prime)."
  ],
  9: [
    "# Carmichael numbers; exercise: 561",
    "In practice: one repeats the test about 10–12 times.",
    "[def] A number $n\\in\\mathbb{N}$ is called a **Carmichael number** if it is composite and it has no witness for the Fermat test.",
    "**Exercise.** Prove that $n=561$ is a Carmichael number.",
    "[sol] $561=3\\cdot11\\cdot17$: not prime.",
    "| To show: for any $a\\in\\mathbb{N}$, $\\gcd(a,561)=1$ $\\Rightarrow$ $a^{560}\\equiv1 \\pmod{561}$.",
    "| $$ \\varphi(561)=561\\left(1-\\frac13\\right)\\left(1-\\frac1{11}\\right)\\left(1-\\frac1{17}\\right)=2\\cdot10\\cdot16=320 $$"
  ],
  10: [
    "# 561 has no Fermat witnesses",
    "[sol] By Fermat's theorem:",
    "| $$ \\gcd(a,561)=1\\iff\\begin{cases} \\gcd(a,3)=1 & \\Rightarrow\\ a^{2}\\equiv1 \\pmod 3\\\\ \\gcd(a,11)=1 & \\Rightarrow\\ a^{10}\\equiv1 \\pmod{11}\\\\ \\gcd(a,17)=1 & \\Rightarrow\\ a^{16}\\equiv1 \\pmod{17} \\end{cases} $$",
    "| $$ \\begin{aligned} a^{560}&=(a^2)^{280}\\equiv1^{280}\\equiv1 \\pmod 3\\\\ a^{560}&=(a^{10})^{56}\\equiv1 \\pmod{11}\\\\ a^{560}&=(a^{16})^{35}\\equiv1 \\pmod{17} \\end{aligned} $$",
    "| $\\Rightarrow$ $3\\mid a^{560}-1$ and $11\\mid a^{560}-1$ and $17\\mid a^{560}-1$ $\\Rightarrow$ $3\\cdot11\\cdot17\\mid a^{560}-1$ $\\Rightarrow$ $a^{560}\\equiv1 \\pmod{561}$.",
    "~ Corrected: the notes write $a^{16}\\equiv1 \\pmod{16}$; it is mod $17$.",
    "So $561$ is a composite number, but it has no Fermat witnesses."
  ]
}
});
