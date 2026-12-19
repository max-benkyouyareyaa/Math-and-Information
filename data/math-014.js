window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-261", subject: "math", block: 14, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 + 6x + 5$ の頂点の座標を求めよ。（例: (-3,-4)）",
    answer: "(-3,-4)", acceptedAnswers: ["(-3,-4)", "(-3, -4)"],
    hint: "平方完成して $y = (x + 3)^2 - 4$。",
    explanation: "頂点は $(-3, -4)$。"
  },
  {
    id: "M-262", subject: "math", block: 14, unit: "二次不等式", level: "標準", type: "choice", isProof: false,
    prompt: "二次不等式 $x^2 - 4 > 0$ の解はどれか。",
    choices: ["x < -2, 2 < x", "-2 < x < 2", "x > 2", "x < -2"], answer: "x < -2, 2 < x",
    hint: "$(x + 2)(x - 2) > 0$。",
    explanation: "$x < -2$ または $2 < x$。"
  },
  {
    id: "M-263", subject: "math", block: 14, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "直線 $3x + 2y - 6 = 0$ の $y$ 切片を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$x = 0$ を代入。",
    explanation: "$2y = 6$ より $y = 3$。"
  },
  {
    id: "M-264", subject: "math", block: 14, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "円 $(x - 2)^2 + (y - 3)^2 = 1$ の中心の座標を求めよ。（例: (2,3)）",
    answer: "(2,3)", acceptedAnswers: ["(2,3)", "(2, 3)"],
    hint: "$(x-a)^2 + (y-b)^2 = r^2$。",
    explanation: "中心は $(2, 3)$。"
  },
  {
    id: "M-265", subject: "math", block: 14, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\cos 60^\\circ + \\sin 30^\\circ$ の値を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "$\\frac{1}{2} + \\frac{1}{2}$。",
    explanation: "$1$。"
  },
  {
    id: "M-266", subject: "math", block: 14, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_5 25 + \\log_5 5$ の値を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$2 + 1$。",
    explanation: "$\\log_5 125 = 3$。"
  },
  {
    id: "M-267", subject: "math", block: 14, unit: "対数関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_2(x + 1) = 4$ を満たす $x$ を求めよ。",
    answer: "15", acceptedAnswers: ["15", "x=15"],
    hint: "$x + 1 = 16$。",
    explanation: "$x = 15$。"
  },
  {
    id: "M-268", subject: "math", block: 14, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "関数 $f(x) = x^3 - 6x^2 + 9x + 2$ が極小値をとるときの $x$ の値を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$f'(x) = 3(x - 1)(x - 3) = 0$。",
    explanation: "$x = 3$ で極小値 $2$ をとる。"
  },
  {
    id: "M-269", subject: "math", block: 14, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^3 (2x + 3)\\,dx$ の値を求めよ。",
    answer: "18", acceptedAnswers: ["18"],
    hint: "$[x^2 + 3x]_0^3$。",
    explanation: "$9 + 9 = 18$。"
  },
  {
    id: "M-270", subject: "math", block: 14, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 6x + 8$ と $x$ 軸で囲まれる図形の面積を求めよ。",
    answer: "4/3", acceptedAnswers: ["4/3"],
    hint: "交点は $x = 2, 4$。",
    explanation: "$\\frac{1}{6} \\cdot 1 \\cdot (4 - 2)^3 = \\frac{4}{3}$。"
  },
  {
    id: "M-271", subject: "math", block: 14, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "等比数列 $1, 3, 9, \\dots$ の初項から第4項までの和を求めよ。",
    answer: "40", acceptedAnswers: ["40"],
    hint: "$1 + 3 + 9 + 27$。",
    explanation: "$40$。"
  },
  {
    id: "M-272", subject: "math", block: 14, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{9} k$ の値を求めよ。",
    answer: "45", acceptedAnswers: ["45"],
    hint: "$9 \\cdot 10 / 2$。",
    explanation: "$45$。"
  },
  {
    id: "M-273", subject: "math", block: 14, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (2, 2), \\vec{b} = (-1, 1)$ のとき、$\\vec{a}\\cdot\\vec{b}$ の値を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$2(-1) + 2\\cdot 1$。",
    explanation: "$0$（垂直）。"
  },
  {
    id: "M-274", subject: "math", block: 14, unit: "空間ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (1, 1, 1)$ の大きさ $|\\vec{a}|$ を求めよ。（例: sqrt(3)）",
    answer: "sqrt(3)", acceptedAnswers: ["sqrt(3)", "\\sqrt{3}", "√3"],
    hint: "$\\sqrt{1 + 1 + 1}$。",
    explanation: "$\\sqrt{3}$。"
  },
  {
    id: "M-275", subject: "math", block: 14, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "複素数 $z = 6$ の絶対値 $|z|$ を求めよ。",
    answer: "6", acceptedAnswers: ["6"],
    hint: "$|6| = 6$。",
    explanation: "$6$。"
  },
  {
    id: "M-276", subject: "math", block: 14, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{n\\to\\infty} \\frac{3n^2 + 1}{6n^2 - 5}$ の値を求めよ。",
    answer: "1/2", acceptedAnswers: ["1/2", "0.5"],
    hint: "最高次の係数比 $\\frac{3}{6}$。",
    explanation: "$\\frac{1}{2}$。"
  },
  {
    id: "M-277", subject: "math", block: 14, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = e^{3x}$ の導関数 $f'(0)$ を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$f'(x) = 3e^{3x}$。",
    explanation: "$3$。"
  },
  {
    id: "M-278", subject: "math", block: 14, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 3x^2\\,dx$ の値を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "$[x^3]_0^1$。",
    explanation: "$1$。"
  },
  {
    id: "M-279", subject: "math", block: 14, unit: "二次曲線", level: "標準", type: "fill", isProof: false,
    prompt: "双曲線 $\\frac{x^2}{1} - \\frac{y^2}{3} = 1$ の焦点の $x$ 座標を正の値で求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$\\sqrt{1 + 3}$。",
    explanation: "$2$。"
  },
  {
    id: "M-280", subject: "math", block: 14, unit: "確率分布", level: "標準", type: "fill", isProof: false,
    prompt: "二項分布 $B(18, \\frac{1}{3})$ に従う確率変数 $X$ の期待値 $E(X)$ を求めよ。",
    answer: "6", acceptedAnswers: ["6"],
    hint: "$np$。",
    explanation: "$6$。"
  }
);
