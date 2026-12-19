window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-461", subject: "math", block: 24, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 + 14x + 45$ の頂点の座標を求めよ。（例: (-7,-4)）",
    answer: "(-7,-4)", acceptedAnswers: ["(-7,-4)", "(-7, -4)"],
    hint: "平方完成して $y = (x + 7)^2 - 4$。",
    explanation: "頂点は $(-7, -4)$。"
  },
  {
    id: "M-462", subject: "math", block: 24, unit: "二次不等式", level: "標準", type: "choice", isProof: false,
    prompt: "二次不等式 $x^2 - 14x + 48 \\le 0$ の解はどれか。",
    choices: ["6 \\le x \\le 8", "x \\le 6, 8 \\le x", "-8 \\le x \\le -6", "x < 6, x > 8"], answer: "6 \\le x \\le 8",
    hint: "$(x - 6)(x - 8) \\le 0$。",
    explanation: "$6 \\le x \\le 8$。"
  },
  {
    id: "M-463", subject: "math", block: 24, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "直線 $7x - 3y + 21 = 0$ の $x$ 切片を求めよ。",
    answer: "-3", acceptedAnswers: ["-3"],
    hint: "$y = 0$ を代入。",
    explanation: "$7x + 21 = 0$ より $x = -3$。"
  },
  {
    id: "M-464", subject: "math", block: 24, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "円 $(x + 8)^2 + (y - 5)^2 = 121$ の半径を求めよ。",
    answer: "11", acceptedAnswers: ["11"],
    hint: "$r^2 = 121$。",
    explanation: "半径は $11$。"
  },
  {
    id: "M-465", subject: "math", block: 24, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\cos 120^\\circ + \\cos 240^\\circ$ の値を求めよ。",
    answer: "-1", acceptedAnswers: ["-1"],
    hint: "$-\\frac{1}{2} + \\left(-\\frac{1}{2}\\right)$。",
    explanation: "$-1$。"
  },
  {
    id: "M-466", subject: "math", block: 24, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_2 1024 - \\log_2 128$ の値を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$10 - 7$。",
    explanation: "$\\log_2(1024/128) = \\log_2 8 = 3$。"
  },
  {
    id: "M-467", subject: "math", block: 24, unit: "対数関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_3(x + 26) = 3$ を満たす $x$ を求めよ。",
    answer: "1", acceptedAnswers: ["1", "x=1"],
    hint: "$x + 26 = 27$。",
    explanation: "$x = 1$。"
  },
  {
    id: "M-468", subject: "math", block: 24, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "関数 $f(x) = x^3 - 21x^2 + 135x$ が極小値をとるときの $x$ の値を求めよ。",
    answer: "9", acceptedAnswers: ["9"],
    hint: "$f'(x) = 3(x - 5)(x - 9) = 0$。",
    explanation: "$x = 9$ で極小値 $243$ をとる。"
  },
  {
    id: "M-469", subject: "math", block: 24, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^2 (4x^3 - 6x^2 + 2x)\\,dx$ の値を求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "$[x^4 - 2x^3 + x^2]_0^2$。",
    explanation: "$(16 - 16 + 4) - 0 = 4$。"
  },
  {
    id: "M-470", subject: "math", block: 24, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 12x + 32$ と $x$ 軸で囲まれる図形の面積を求めよ。",
    answer: "32/3", acceptedAnswers: ["32/3"],
    hint: "交点は $x = 4, 8$。",
    explanation: "$\\frac{1}{6} \\cdot 1 \\cdot (8 - 4)^3 = \\frac{32}{3}$。"
  },
  {
    id: "M-471", subject: "math", block: 24, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "等比数列 $3, 15, 75, \\dots$ の第3項を求めよ。",
    answer: "75", acceptedAnswers: ["75"],
    hint: "初項 $3$、公比 $5$。",
    explanation: "$3 \\cdot 5^2 = 75$。"
  },
  {
    id: "M-472", subject: "math", block: 24, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{13} 1$ の値を求めよ。",
    answer: "13", acceptedAnswers: ["13"],
    hint: "$1$ を $13$ 回足す。",
    explanation: "$13$。"
  },
  {
    id: "M-473", subject: "math", block: 24, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (7, -2), \\vec{b} = (2, 7)$ のとき、$\\vec{a}\\cdot\\vec{b}$ の値を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$7\\cdot 2 + (-2)\\cdot 7$。",
    explanation: "$0$（垂直）。"
  },
  {
    id: "M-474", subject: "math", block: 24, unit: "空間ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (3, 6, -6)$ の大きさ $|\\vec{a}|$ を求めよ。",
    answer: "9", acceptedAnswers: ["9"],
    hint: "$\\sqrt{9 + 36 + 36}$。",
    explanation: "$\\sqrt{81} = 9$。"
  },
  {
    id: "M-475", subject: "math", block: 24, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "複素数 $z = -9 + 12i$ の絶対値 $|z|$ を求めよ。",
    answer: "15", acceptedAnswers: ["15"],
    hint: "$\\sqrt{81 + 144}$。",
    explanation: "$15$。"
  },
  {
    id: "M-476", subject: "math", block: 24, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{n\\to\\infty} \\frac{20n - 7}{5n + 3}$ の値を求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "最高次の係数比 $\\frac{20}{5}$。",
    explanation: "$4$。"
  },
  {
    id: "M-477", subject: "math", block: 24, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = e^{-4x}$ の導関数 $f'(0)$ を求めよ。",
    answer: "-4", acceptedAnswers: ["-4"],
    hint: "$f'(x) = -4e^{-4x}$。",
    explanation: "$-4$。"
  },
  {
    id: "M-478", subject: "math", block: 24, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 (7x + 1)\\,dx$ の値を求めよ。",
    answer: "9/2", acceptedAnswers: ["9/2", "4.5"],
    hint: "$\\left[\\frac{7}{2}x^2 + x\\right]_0^1$。",
    explanation: "$\\frac{7}{2} + 1 = \\frac{9}{2}$。"
  },
  {
    id: "M-479", subject: "math", block: 24, unit: "二次曲線", level: "標準", type: "fill", isProof: false,
    prompt: "楕円 $\\frac{x^2}{169} + \\frac{y^2}{144} = 1$ の長軸の長さを求めよ。",
    answer: "26", acceptedAnswers: ["26"],
    hint: "$a = 13$ なので $2a = 26$。",
    explanation: "$26$。"
  },
  {
    id: "M-480", subject: "math", block: 24, unit: "確率分布", level: "標準", type: "fill", isProof: false,
    prompt: "二項分布 $B(35, \\frac{1}{7})$ に従う確率変数 $X$ の期待値 $E(X)$ を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$np$。",
    explanation: "$5$。"
  }
);
