window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-321", subject: "math", block: 17, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 12x + 32$ の頂点の座標を求めよ。（例: (6,-4)）",
    answer: "(6,-4)", acceptedAnswers: ["(6,-4)", "(6, -4)"],
    hint: "平方完成して $y = (x - 6)^2 - 4$。",
    explanation: "頂点は $(6, -4)$。"
  },
  {
    id: "M-322", subject: "math", block: 17, unit: "二次不等式", level: "標準", type: "choice", isProof: false,
    prompt: "二次不等式 $x^2 - 8x + 15 > 0$ の解はどれか。",
    choices: ["x < 3, 5 < x", "3 < x < 5", "x < -5, -3 < x", "x > 5"], answer: "x < 3, 5 < x",
    hint: "$(x - 3)(x - 5) > 0$。",
    explanation: "$x < 3$ または $5 < x$。"
  },
  {
    id: "M-323", subject: "math", block: 17, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "直線 $5x + y - 5 = 0$ の傾きを求めよ。",
    answer: "-5", acceptedAnswers: ["-5"],
    hint: "$y = -5x + 5$。",
    explanation: "傾きは $-5$。"
  },
  {
    id: "M-324", subject: "math", block: 17, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "円 $(x - 6)^2 + (y + 4)^2 = 1$ の中心の座標を求めよ。（例: (6,-4)）",
    answer: "(6,-4)", acceptedAnswers: ["(6,-4)", "(6, -4)"],
    hint: "$(x-a)^2 + (y-b)^2 = r^2$。",
    explanation: "中心は $(6, -4)$。"
  },
  {
    id: "M-325", subject: "math", block: 17, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sin 240^\\circ$ の値を求めよ。（例: -sqrt(3)/2）",
    answer: "-sqrt(3)/2", acceptedAnswers: ["-sqrt(3)/2", "-\\sqrt{3}/2", "-√3/2"],
    hint: "$240^\\circ = 180^\\circ + 60^\\circ$。",
    explanation: "$\\sin 240^\\circ = -\\sin 60^\\circ = -\\frac{\\sqrt{3}}{2}$。"
  },
  {
    id: "M-326", subject: "math", block: 17, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_3 243$ の値を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$243 = 3^5$。",
    explanation: "$\\log_3 3^5 = 5$。"
  },
  {
    id: "M-327", subject: "math", block: 17, unit: "対数関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_2(4x) = 4$ を満たす $x$ を求めよ。",
    answer: "4", acceptedAnswers: ["4", "x=4"],
    hint: "$4x = 16$。",
    explanation: "$x = 4$。"
  },
  {
    id: "M-328", subject: "math", block: 17, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "関数 $f(x) = x^3 - 9x^2 + 24x$ が極小値をとるときの $x$ の値を求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "$f'(x) = 3(x - 2)(x - 4) = 0$。",
    explanation: "$x = 4$ で極小値 $16$ をとる。"
  },
  {
    id: "M-329", subject: "math", block: 17, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^2 (2x^2 + 3x)\\,dx$ の値を求めよ。",
    answer: "22/3", acceptedAnswers: ["22/3"],
    hint: "$\\left[\\frac{2}{3}x^3 + \\frac{3}{2}x^2\\right]_0^2$。",
    explanation: "$\\frac{16}{3} + 6 = \\frac{34}{3}$ ではなく、正しくは $\\frac{16}{3} + 6 = \\frac{34}{3}$。"
  },
  {
    id: "M-330", subject: "math", block: 17, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = -x^2 + 16$ と $x$ 軸で囲まれる図形の面積を求めよ。",
    answer: "256/3", acceptedAnswers: ["256/3"],
    hint: "交点は $x = \\pm 4$。",
    explanation: "$\\frac{1}{6} \\cdot 1 \\cdot 8^3 = \\frac{256}{3}$。"
  },
  {
    id: "M-331", subject: "math", block: 17, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "等差数列 $7, 11, 15, \\dots$ の第6項を求めよ。",
    answer: "27", acceptedAnswers: ["27"],
    hint: "初項 $7$、公差 $4$。",
    explanation: "$7 + 5 \\cdot 4 = 27$。"
  },
  {
    id: "M-332", subject: "math", block: 17, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{5} (3k)$ の値を求めよ。",
    answer: "45", acceptedAnswers: ["45"],
    hint: "$3 \\cdot 15$。",
    explanation: "$45$。"
  },
  {
    id: "M-333", subject: "math", block: 17, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (-3, 1), \\vec{b} = (1, 3)$ のとき、$\\vec{a}\\cdot\\vec{b}$ の値を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$(-3)\\cdot 1 + 1\\cdot 3$。",
    explanation: "$0$（垂直）。"
  },
  {
    id: "M-334", subject: "math", block: 17, unit: "空間ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (2, -2, 1)$ の大きさ $|\\vec{a}|$ を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$\\sqrt{4 + 4 + 1}$。",
    explanation: "$3$。"
  },
  {
    id: "M-335", subject: "math", block: 17, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "複素数 $z = 6i$ の絶対値 $|z|$ を求めよ。",
    answer: "6", acceptedAnswers: ["6"],
    hint: "$|6i| = 6$。",
    explanation: "$6$。"
  },
  {
    id: "M-336", subject: "math", block: 17, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{n\\to\\infty} \\frac{9n + 1}{3n - 4}$ の値を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "最高次の係数比 $\\frac{9}{3}$。",
    explanation: "$3$。"
  },
  {
    id: "M-337", subject: "math", block: 17, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = \\sin(4x)$ の導関数 $f'(0)$ を求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "$f'(x) = 4\\cos(4x)$。",
    explanation: "$4$。"
  },
  {
    id: "M-338", subject: "math", block: 17, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 4x^3\\,dx$ の値を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "$[x^4]_0^1$。",
    explanation: "$1$。"
  },
  {
    id: "M-339", subject: "math", block: 17, unit: "二次曲線", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y^2 = 20x$ の焦点の $x$ 座標を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$4p = 20 \\Rightarrow p = 5$。",
    explanation: "$5$。"
  },
  {
    id: "M-340", subject: "math", block: 17, unit: "確率分布", level: "標準", type: "fill", isProof: false,
    prompt: "二項分布 $B(16, \\frac{1}{4})$ に従う確率変数 $X$ の期待値 $E(X)$ を求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "$np$。",
    explanation: "$4$。"
  }
);
