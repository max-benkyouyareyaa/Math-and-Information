window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-201", subject: "math", block: 11, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 + 4x + 1$ の軸の方程式を求めよ。（例: x=-2）",
    answer: "x=-2", acceptedAnswers: ["x=-2"],
    hint: "平方完成して $y = (x + 2)^2 - 3$。",
    explanation: "軸は $x = -2$。"
  },
  {
    id: "M-202", subject: "math", block: 11, unit: "二次不等式", level: "標準", type: "choice", isProof: false,
    prompt: "二次不等式 $x^2 - 1 \\le 0$ の解はどれか。",
    choices: ["-1 \\le x \\le 1", "x \\le -1, 1 \\le x", "x < 1", "-1 < x < 1"], answer: "-1 \\le x \\le 1",
    hint: "$(x + 1)(x - 1) \\le 0$。",
    explanation: "$-1 \\le x \\le 1$。"
  },
  {
    id: "M-203", subject: "math", block: 11, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "2点 $A(-1, 2), B(3, -6)$ を結ぶ線分 $AB$ の中点の座標を求めよ。（例: (1,-2)）",
    answer: "(1,-2)", acceptedAnswers: ["(1,-2)", "(1, -2)"],
    hint: "$\\left(\\frac{-1+3}{2}, \\frac{2-6}{2}\\right)$。",
    explanation: "中点は $(1, -2)$。"
  },
  {
    id: "M-204", subject: "math", block: 11, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "中心 $(0, 0)$、半径 $\\sqrt{5}$ の円の方程式を $x^2+y^2=r^2$ の形で書け。",
    answer: "x^2+y^2=5", acceptedAnswers: ["x^2+y^2=5"],
    hint: "$r^2 = 5$。",
    explanation: "$x^2 + y^2 = 5$。"
  },
  {
    id: "M-205", subject: "math", block: 11, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sin 300^\\circ$ の値を求めよ。（例: -sqrt(3)/2）",
    answer: "-sqrt(3)/2", acceptedAnswers: ["-sqrt(3)/2", "-\\sqrt{3}/2", "-√3/2"],
    hint: "$300^\\circ = 360^\\circ - 60^\\circ$。",
    explanation: "$\\sin 300^\\circ = -\\sin 60^\\circ = -\\frac{\\sqrt{3}}{2}$。"
  },
  {
    id: "M-206", subject: "math", block: 11, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_2 16 - \\log_2 2$ の値を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$4 - 1$。",
    explanation: "$\\log_2(16/2) = \\log_2 8 = 3$。"
  },
  {
    id: "M-207", subject: "math", block: 11, unit: "対数関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_3(x + 2) = 3$ を満たす $x$ を求めよ。",
    answer: "25", acceptedAnswers: ["25", "x=25"],
    hint: "$x + 2 = 27$。",
    explanation: "$x = 25$。"
  },
  {
    id: "M-208", subject: "math", block: 11, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "関数 $f(x) = x^3 - 6x^2 + 5$ が極大値をとるときの $x$ の値を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$f'(x) = 3x(x - 4) = 0$。",
    explanation: "$x = 0$ で極大値 $5$ をとる。"
  },
  {
    id: "M-209", subject: "math", block: 11, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 (3x^2 + 2x + 1)\\,dx$ の値を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$[x^3 + x^2 + x]_0^1$。",
    explanation: "$1 + 1 + 1 = 3$。"
  },
  {
    id: "M-210", subject: "math", block: 11, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2$ と直線 $y = 9$ で囲まれる図形の面積を求めよ。",
    answer: "36", acceptedAnswers: ["36"],
    hint: "交点は $x = \\pm 3$。",
    explanation: "$\\frac{1}{6} \\cdot 1 \\cdot 6^3 = 36$。"
  },
  {
    id: "M-211", subject: "math", block: 11, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "等差数列 $1, 5, 9, \\dots$ の初項から第6項までの和を求めよ。",
    answer: "66", acceptedAnswers: ["66"],
    hint: "初項 $1$、末項 $21$、項数 $6$。",
    explanation: "$\\frac{6(1 + 21)}{2} = 66$。"
  },
  {
    id: "M-212", subject: "math", block: 11, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{4} (3k - 1)$ の値を求めよ。",
    answer: "26", acceptedAnswers: ["26"],
    hint: "$2 + 5 + 8 + 11$。",
    explanation: "$2 + 5 + 8 + 11 = 26$。"
  },
  {
    id: "M-213", subject: "math", block: 11, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (4, -1), \\vec{b} = (1, 4)$ のとき、$\\vec{a}\\cdot\\vec{b}$ の値を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$4\\cdot 1 + (-1)\\cdot 4$。",
    explanation: "$4 - 4 = 0$（垂直）。"
  },
  {
    id: "M-214", subject: "math", block: 11, unit: "空間ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (-2, 2, 1)$ の大きさ $|\\vec{a}|$ を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$\\sqrt{4 + 4 + 1}$。",
    explanation: "$\\sqrt{9} = 3$。"
  },
  {
    id: "M-215", subject: "math", block: 11, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "複素数 $z = 2 - 2i$ の絶対値 $|z|$ を求めよ。（例: 2sqrt(2)）",
    answer: "2sqrt(2)", acceptedAnswers: ["2sqrt(2)", "2\\sqrt{2}", "2√2"],
    hint: "$\\sqrt{2^2 + (-2)^2}$。",
    explanation: "$\\sqrt{8} = 2\\sqrt{2}$。"
  },
  {
    id: "M-216", subject: "math", block: 11, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{n\\to\\infty} \\frac{6n + 1}{3n - 2}$ の値を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "最高次の係数比 $\\frac{6}{3}$。",
    explanation: "$2$。"
  },
  {
    id: "M-217", subject: "math", block: 11, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = x^2 e^x$ の導関数 $f'(0)$ を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$f'(x) = (2x + x^2)e^x$。",
    explanation: "$f'(0) = 0$。"
  },
  {
    id: "M-218", subject: "math", block: 11, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 (x + 1)^2\\,dx$ の値を求めよ。",
    answer: "7/3", acceptedAnswers: ["7/3"],
    hint: "$\\left[\\frac{(x+1)^3}{3}\\right]_0^1$。",
    explanation: "$\\frac{8}{3} - \\frac{1}{3} = \\frac{7}{3}$。"
  },
  {
    id: "M-219", subject: "math", block: 11, unit: "二次曲線", level: "標準", type: "fill", isProof: false,
    prompt: "楕円 $\\frac{x^2}{4} + \\frac{y^2}{1} = 1$ の長軸の長さを求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "$a = 2$ なので $2a = 4$。",
    explanation: "$4$。"
  },
  {
    id: "M-220", subject: "math", block: 11, unit: "確率分布", level: "標準", type: "fill", isProof: false,
    prompt: "二項分布 $B(8, \\frac{1}{4})$ に従う確率変数 $X$ の期待値 $E(X)$ を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$np$。",
    explanation: "$8 \\cdot \\frac{1}{4} = 2$。"
  }
);
