window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-281", subject: "math", block: 15, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 10x + 21$ の頂点の座標を求めよ。（例: (5,-4)）",
    answer: "(5,-4)", acceptedAnswers: ["(5,-4)", "(5, -4)"],
    hint: "平方完成して $y = (x - 5)^2 - 4$。",
    explanation: "頂点は $(5, -4)$。"
  },
  {
    id: "M-282", subject: "math", block: 15, unit: "二次不等式", level: "標準", type: "choice", isProof: false,
    prompt: "二次不等式 $x^2 - 7x + 10 \\le 0$ の解はどれか。",
    choices: ["2 \\le x \\le 5", "x \\le 2, 5 \\le x", "-5 \\le x \\le -2", "x < 2, x > 5"], answer: "2 \\le x \\le 5",
    hint: "$(x - 2)(x - 5) \\le 0$。",
    explanation: "$2 \\le x \\le 5$。"
  },
  {
    id: "M-283", subject: "math", block: 15, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "直線 $4x - 2y + 8 = 0$ の傾きを求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$y = 2x + 4$。",
    explanation: "傾きは $2$。"
  },
  {
    id: "M-284", subject: "math", block: 15, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "円 $(x - 5)^2 + (y - 1)^2 = 16$ の半径を求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "$r^2 = 16$。",
    explanation: "半径は $4$。"
  },
  {
    id: "M-285", subject: "math", block: 15, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sin 150^\\circ + \\cos 240^\\circ$ の値を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$\\sin 150^\\circ = \\frac{1}{2}$, $\\cos 240^\\circ = -\\frac{1}{2}$。",
    explanation: "$\\frac{1}{2} + \\left(-\\frac{1}{2}\\right) = 0$。"
  },
  {
    id: "M-286", subject: "math", block: 15, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_2 32 - \\log_2 4$ の値を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$5 - 2$。",
    explanation: "$\\log_2(32/4) = \\log_2 8 = 3$。"
  },
  {
    id: "M-287", subject: "math", block: 15, unit: "対数関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_3(2x - 3) = 2$ を満たす $x$ を求めよ。",
    answer: "6", acceptedAnswers: ["6", "x=6"],
    hint: "$2x - 3 = 9$。",
    explanation: "$2x = 12$ より $x = 6$。"
  },
  {
    id: "M-288", subject: "math", block: 15, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "関数 $f(x) = x^3 - 3x^2 + 2$ が極小値をとるときの $x$ の値を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$f'(x) = 3x(x - 2) = 0$。",
    explanation: "$x = 2$ で極小値 $-2$ をとる。"
  },
  {
    id: "M-289", subject: "math", block: 15, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^2 (3x^2 - 4x + 1)\\,dx$ の値を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$[x^3 - 2x^2 + x]_0^2$。",
    explanation: "$(8 - 8 + 2) - 0 = 2$。"
  },
  {
    id: "M-290", subject: "math", block: 15, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = -x^2 + 1$ と $x$ 軸で囲まれる図形の面積を求めよ。",
    answer: "4/3", acceptedAnswers: ["4/3"],
    hint: "交点は $x = \\pm 1$。",
    explanation: "$\\frac{1}{6} \\cdot 1 \\cdot 2^3 = \\frac{4}{3}$。"
  },
  {
    id: "M-291", subject: "math", block: 15, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "等差数列 $4, 9, 14, \\dots$ の第7項を求めよ。",
    answer: "34", acceptedAnswers: ["34"],
    hint: "初項 $4$、公差 $5$。",
    explanation: "$4 + (7 - 1)\\cdot 5 = 34$。"
  },
  {
    id: "M-292", subject: "math", block: 15, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{10} k$ の値を求めよ。",
    answer: "55", acceptedAnswers: ["55"],
    hint: "$10 \\cdot 11 / 2$。",
    explanation: "$55$。"
  },
  {
    id: "M-293", subject: "math", block: 15, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (3, -2), \\vec{b} = (2, 3)$ のとき、$\\vec{a}\\cdot\\vec{b}$ の値を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$3\\cdot 2 + (-2)\\cdot 3$。",
    explanation: "$6 - 6 = 0$（垂直）。"
  },
  {
    id: "M-294", subject: "math", block: 15, unit: "空間ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (4, 0, -3)$ の大きさ $|\\vec{a}|$ を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$\\sqrt{16 + 0 + 9}$。",
    explanation: "$5$。"
  },
  {
    id: "M-295", subject: "math", block: 15, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "複素数 $z = -3 - 4i$ の絶対値 $|z|$ を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$\\sqrt{(-3)^2 + (-4)^2}$。",
    explanation: "$5$。"
  },
  {
    id: "M-296", subject: "math", block: 15, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{n\\to\\infty} \\frac{7n + 2}{n - 1}$ の値を求めよ。",
    answer: "7", acceptedAnswers: ["7"],
    hint: "最高次の係数比 $\\frac{7}{1}$。",
    explanation: "$7$。"
  },
  {
    id: "M-297", subject: "math", block: 15, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = \\log(3x)$ の導関数 $f'(1)$ を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "$f'(x) = \\frac{1}{x}$。",
    explanation: "$1$。"
  },
  {
    id: "M-298", subject: "math", block: 15, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^{\\frac{\\pi}{2}} \\sin x\\,dx$ の値を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "$[-\\cos x]_0^{\\pi/2}$。",
    explanation: "$-(\\cos\\frac{\\pi}{2} - \\cos 0) = 1$。"
  },
  {
    id: "M-299", subject: "math", block: 15, unit: "二次曲線", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y^2 = 16x$ の焦点の $x$ 座標を求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "$4p = 16 \\Rightarrow p = 4$。",
    explanation: "$4$。"
  },
  {
    id: "M-300", subject: "math", block: 15, unit: "確率分布", level: "標準", type: "fill", isProof: false,
    prompt: "二項分布 $B(20, \\frac{1}{2})$ に従う確率変数 $X$ の期待値 $E(X)$ を求めよ。",
    answer: "10", acceptedAnswers: ["10"],
    hint: "$np$。",
    explanation: "$20 \\cdot \\frac{1}{2} = 10$。"
  }
);
