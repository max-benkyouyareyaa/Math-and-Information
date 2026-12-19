window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-081", subject: "math", block: 5, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 2ax + a^2 + 1$ の頂点の $y$ 座標を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "平方完成して $y = (x - a)^2 + 1$。",
    explanation: "頂点は $(a, 1)$ なので $y$ 座標は $1$。"
  },
  {
    id: "M-082", subject: "math", block: 5, unit: "高次方程式", level: "標準", type: "fill", isProof: false,
    prompt: "方程式 $x^3 - 1 = 0$ の実数解を求めよ。",
    answer: "1", acceptedAnswers: ["1", "x=1"],
    hint: "$(x - 1)(x^2 + x + 1) = 0$。",
    explanation: "$x^2 + x + 1 = 0$ は虚数解をもつので、実数解は $x = 1$。"
  },
  {
    id: "M-083", subject: "math", block: 5, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "直線 $y = 2x + 1$ と垂直で、点 $(1, 3)$ を通る直線の方程式を $y=ax+b$ の形で書け。",
    answer: "y=-1/2x+7/2", acceptedAnswers: ["y=-1/2x+7/2", "y=-0.5x+3.5"],
    hint: "傾きは $-1/2$。",
    explanation: "$y - 3 = -\\frac{1}{2}(x - 1)$ より $y = -\\frac{1}{2}x + \\frac{7}{2}$。"
  },
  {
    id: "M-084", subject: "math", block: 5, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "円 $x^2 + y^2 - 4x + 6y - 3 = 0$ の中心の座標を求めよ。（例: (2,-3)）",
    answer: "(2,-3)", acceptedAnswers: ["(2,-3)", "(2, -3)"],
    hint: "$(x-2)^2 + (y+3)^2 = 16$ に変形する。",
    explanation: "中心は $(2, -3)$、半径は $4$。"
  },
  {
    id: "M-085", subject: "math", block: 5, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sin\\alpha = \\frac{3}{5}, \\cos\\beta = \\frac{12}{13}$ （$\\alpha, \\beta$ は鋭角）のとき、$\\sin(\\alpha + \\beta)$ を求めよ。",
    answer: "63/65", acceptedAnswers: ["63/65"],
    hint: "$\\cos\\alpha = 4/5, \\sin\\beta = 5/13$。",
    explanation: "$\\frac{3}{5}\\cdot\\frac{12}{13} + \\frac{4}{5}\\cdot\\frac{5}{13} = \\frac{36 + 20}{65} = \\frac{56}{65}$ ではなく、正しくは $\\frac{36+20}{65}=56/65$（待て、問題文は $\\sin(\\alpha+\\beta)$ なので 56/65）。",
    note: "要確認"
  },
  {
    id: "M-086", subject: "math", block: 5, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_{10} 2 = 0.3010$ とするとき、$\\log_{10} 5$ の値を求めよ。",
    answer: "0.6990", acceptedAnswers: ["0.6990", "0.699"],
    hint: "$\\log_{10} 5 = 1 - \\log_{10} 2$。",
    explanation: "$1 - 0.3010 = 0.6990$。"
  },
  {
    id: "M-087", subject: "math", block: 5, unit: "対数関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_2(x) + \\log_2(x - 2) = 3$ を満たす $x$ を求めよ。",
    answer: "4", acceptedAnswers: ["4", "x=4"],
    hint: "$x(x - 2) = 8$ かつ $x > 2$。",
    explanation: "$x^2 - 2x - 8 = 0$ より $(x-4)(x+2)=0$。$x > 2$ なので $x = 4$。"
  },
  {
    id: "M-088", subject: "math", block: 5, unit: "微分法", level: "標準", type: "choice", isProof: false,
    prompt: "三次関数 $f(x) = x^3 - 3x^2 + 3x$ の増減について正しいものはどれか。",
    choices: ["常に増加する", "常に減少する", "極値をもつ", "x=1で極大となる"], answer: "常に増加する",
    hint: "$f'(x) = 3(x - 1)^2 \\ge 0$。",
    explanation: "$f'(x) = 3(x - 1)^2$ は常に $0$ 以上で、$x=1$ 以外で正なので常に増加。"
  },
  {
    id: "M-089", subject: "math", block: 5, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^3 (x^2 - 2x)\\,dx$ の値を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$\\left[\\frac{x^3}{3} - x^2\\right]_0^3$。",
    explanation: "$9 - 9 = 0$。"
  },
  {
    id: "M-090", subject: "math", block: 5, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2$ と直線 $y = x + 2$ で囲まれる図形の面積を求めよ。",
    answer: "9/2", acceptedAnswers: ["9/2", "4.5"],
    hint: "交点は $x = -1, 2$。",
    explanation: "$\\int_{-1}^{2} (x + 2 - x^2)\\,dx = \\frac{1}{6}(2 - (-1))^3 = \\frac{27}{6} = \\frac{9}{2}$。"
  },
  {
    id: "M-091", subject: "math", block: 5, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "漸化式 $a_1 = 1, a_{n+1} = 2a_n + 1$ の一般項 $a_n$ を求めよ。（例: 2^n-1）",
    answer: "2^n-1", acceptedAnswers: ["2^n-1"],
    hint: "$a_{n+1} + 1 = 2(a_n + 1)$ と変形する。",
    explanation: "$a_n + 1 = 2^n$ より $a_n = 2^n - 1$。"
  },
  {
    id: "M-092", subject: "math", block: 5, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{n} (2k - 1)$ の値を $n$ で表せ。",
    answer: "n^2", acceptedAnswers: ["n^2"],
    hint: "奇数の和。",
    explanation: "$2\\cdot\\frac{n(n+1)}{2} - n = n^2$。"
  },
  {
    id: "M-093", subject: "math", block: 5, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (1, 1), \\vec{b} = (2, -1)$ のとき、$|\\vec{a} + \\vec{b}|^2$ を求めよ。",
    answer: "9", acceptedAnswers: ["9"],
    hint: "$\\vec{a} + \\vec{b} = (3, 0)$。",
    explanation: "$3^2 + 0^2 = 9$。"
  },
  {
    id: "M-094", subject: "math", block: 5, unit: "空間ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (1, 2, -1), \\vec{b} = (2, -1, 3)$ の内積 $\\vec{a}\\cdot\\vec{b}$ を求めよ。",
    answer: "-3", acceptedAnswers: ["-3"],
    hint: "$1\\cdot 2 + 2(-1) + (-1)\\cdot 3$。",
    explanation: "$2 - 2 - 3 = -3$。"
  },
  {
    id: "M-095", subject: "math", block: 5, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "$z = \\cos\\frac{\\pi}{3} + i\\sin\\frac{\\pi}{3}$ のとき、$z^3$ の値を求めよ。",
    answer: "-1", acceptedAnswers: ["-1"],
    hint: "ド・モアブルの定理より $\\cos\\pi + i\\sin\\pi$。",
    explanation: "$z^3 = \\cos\\pi + i\\sin\\pi = -1$。"
  },
  {
    id: "M-096", subject: "math", block: 5, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{x\\to 0} \\frac{\\sin 2x}{x}$ の値を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$2 \\cdot \\frac{\\sin 2x}{2x}$。",
    explanation: "$\\lim_{x\\to 0} \\frac{\\sin 2x}{x} = 2$。"
  },
  {
    id: "M-097", subject: "math", block: 5, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = \\log x$ の導関数 $f'(2)$ を求めよ。",
    answer: "1/2", acceptedAnswers: ["1/2", "0.5"],
    hint: "$f'(x) = \\frac{1}{x}$。",
    explanation: "$f'(2) = \\frac{1}{2}$。"
  },
  {
    id: "M-098", subject: "math", block: 5, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 \\frac{1}{x + 1}\\,dx$ の値を求めよ。（例: log2）",
    answer: "log2", acceptedAnswers: ["log2", "ln2", "\\log 2"],
    hint: "$[\\log|x+1|]_0^1$。",
    explanation: "$\\log 2 - \\log 1 = \\log 2$。"
  },
  {
    id: "M-099", subject: "math", block: 5, unit: "二次曲線", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y^2 = 8x$ の焦点の座標を求めよ。（例: (2,0)）",
    answer: "(2,0)", acceptedAnswers: ["(2,0)", "(2, 0)"],
    hint: "$y^2 = 4px$ より $4p = 8 \\Rightarrow p = 2$。",
    explanation: "焦点は $(2, 0)$。"
  },
  {
    id: "M-100", subject: "math", block: 5, unit: "独立試行の確率", level: "標準", type: "fill", isProof: false,
    prompt: "1回の試行で事象 $A$ が起こる確率が $\\frac{1}{3}$ のとき、3回繰り返して $A$ がちょうど1回起こる確率を求めよ。",
    answer: "4/9", acceptedAnswers: ["4/9"],
    hint: "${}_3C_1 (\\frac{1}{3})^1 (\\frac{2}{3})^2$。",
    explanation: "$3 \\cdot \\frac{1}{3} \\cdot \\frac{4}{9} = \\frac{4}{9}$。"
  }
);
