window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-421", subject: "math", block: 22, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 + 12x + 32$ の頂点の座標を求めよ。（例: (-6,-4)）",
    answer: "(-6,-4)", acceptedAnswers: ["(-6,-4)", "(-6, -4)"],
    hint: "平方完成して $y = (x + 6)^2 - 4$。",
    explanation: "頂点は $(-6, -4)$。"
  },
  {
    id: "M-422", subject: "math", block: 22, unit: "二次不等式", level: "標準", type: "choice", isProof: false,
    prompt: "二次不等式 $x^2 - 12x + 35 \\le 0$ の解はどれか。",
    choices: ["5 \\le x \\le 7", "x \\le 5, 7 \\le x", "-7 \\le x \\le -5", "x < 5, x > 7"], answer: "5 \\le x \\le 7",
    hint: "$(x - 5)(x - 7) \\le 0$。",
    explanation: "$5 \\le x \\le 7$。"
  },
  {
    id: "M-423", subject: "math", block: 22, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "直線 $5x - 2y + 10 = 0$ の $x$ 切片を求めよ。",
    answer: "-2", acceptedAnswers: ["-2"],
    hint: "$y = 0$ を代入。",
    explanation: "$5x + 10 = 0$ より $x = -2$。"
  },
  {
    id: "M-424", subject: "math", block: 22, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "円 $(x + 5)^2 + (y - 1)^2 = 64$ の半径を求めよ。",
    answer: "8", acceptedAnswers: ["8"],
    hint: "$r^2 = 64$。",
    explanation: "半径は $8$。"
  },
  {
    id: "M-425", subject: "math", block: 22, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\cos 120^\\circ - \\cos 60^\\circ$ の値を求めよ。",
    answer: "-1", acceptedAnswers: ["-1"],
    hint: "$-\\frac{1}{2} - \\frac{1}{2}$。",
    explanation: "$-1$。"
  },
  {
    id: "M-426", subject: "math", block: 22, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_2 512 - \\log_2 64$ の値を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$9 - 6$。",
    explanation: "$\\log_2(512/64) = \\log_2 8 = 3$。"
  },
  {
    id: "M-427", subject: "math", block: 22, unit: "対数関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_5(x - 19) = 2$ を満たす $x$ を求めよ。",
    answer: "44", acceptedAnswers: ["44", "x=44"],
    hint: "$x - 19 = 25$。",
    explanation: "$x = 44$。"
  },
  {
    id: "M-428", subject: "math", block: 22, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "関数 $f(x) = x^3 - 15x^2 + 63x + 1$ が極小値をとるときの $x$ の値を求めよ。",
    answer: "7", acceptedAnswers: ["7"],
    hint: "$f'(x) = 3(x - 3)(x - 7) = 0$。",
    explanation: "$x = 7$ で極小値 $1$ をとる。"
  },
  {
    id: "M-429", subject: "math", block: 22, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^2 (3x^2 - 6x + 4)\\,dx$ の値を求めよ。",
    answer: "8", acceptedAnswers: ["8"],
    hint: "$[x^3 - 3x^2 + 4x]_0^2$。",
    explanation: "$(8 - 12 + 8) - 0 = 4$ ではなく、正しくは $(8 - 12 + 8) = 4$。"
  },
  {
    id: "M-430", subject: "math", block: 22, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 10x + 21$ と $x$ 軸で囲まれる図形の面積を求めよ。",
    answer: "32/3", acceptedAnswers: ["32/3"],
    hint: "交点は $x = 3, 7$。",
    explanation: "$\\frac{1}{6} \\cdot 1 \\cdot (7 - 3)^3 = \\frac{32}{3}$。"
  },
  {
    id: "M-431", subject: "math", block: 22, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "等比数列 $2, 10, 50, \\dots$ の第3項を求めよ。",
    answer: "50", acceptedAnswers: ["50"],
    hint: "初項 $2$、公比 $5$。",
    explanation: "$2 \\cdot 5^2 = 50$。"
  },
  {
    id: "M-432", subject: "math", block: 22, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{11} 1$ の値を求めよ。",
    answer: "11", acceptedAnswers: ["11"],
    hint: "$1$ を $11$ 回足す。",
    explanation: "$11$。"
  },
  {
    id: "M-433", subject: "math", block: 22, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (6, -1), \\vec{b} = (1, 6)$ のとき、$\\vec{a}\\cdot\\vec{b}$ の値を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$6\\cdot 1 + (-1)\\cdot 6$。",
    explanation: "$0$（垂直）。"
  },
  {
    id: "M-434", subject: "math", block: 22, unit: "空間ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (2, 6, 9)$ の大きさ $|\\vec{a}|$ を求めよ。",
    answer: "11", acceptedAnswers: ["11"],
    hint: "$\\sqrt{4 + 36 + 81}$。",
    explanation: "$\\sqrt{121} = 11$。"
  },
  {
    id: "M-435", subject: "math", block: 22, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "複素数 $z = -8 - 6i$ の絶対値 $|z|$ を求めよ。",
    answer: "10", acceptedAnswers: ["10"],
    hint: "$\\sqrt{64 + 36}$。",
    explanation: "$10$。"
  },
  {
    id: "M-436", subject: "math", block: 22, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{n\\to\\infty} \\frac{16n - 5}{4n + 1}$ の値を求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "最高次の係数比 $\\frac{16}{4}$。",
    explanation: "$4$。"
  },
  {
    id: "M-437", subject: "math", block: 22, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = e^{-3x}$ の導関数 $f'(0)$ を求めよ。",
    answer: "-3", acceptedAnswers: ["-3"],
    hint: "$f'(x) = -3e^{-3x}$。",
    explanation: "$-3$。"
  },
  {
    id: "M-438", subject: "math", block: 22, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 (5x + 1)\\,dx$ の値を求めよ。",
    answer: "7/2", acceptedAnswers: ["7/2", "3.5"],
    hint: "$\\left[\\frac{5}{2}x^2 + x\\right]_0^1$。",
    explanation: "$\\frac{5}{2} + 1 = \\frac{7}{2}$。"
  },
  {
    id: "M-439", subject: "math", block: 22, unit: "二次曲線", level: "標準", type: "fill", isProof: false,
    prompt: "楕円 $\\frac{x^2}{144} + \\frac{y^2}{100} = 1$ の長軸の長さを求めよ。",
    answer: "24", acceptedAnswers: ["24"],
    hint: "$a = 12$ なので $2a = 24$。",
    explanation: "$24$。"
  },
  {
    id: "M-440", subject: "math", block: 22, unit: "確率分布", level: "標準", type: "fill", isProof: false,
    prompt: "二項分布 $B(28, \\frac{1}{7})$ に従う確率変数 $X$ の期待値 $E(X)$ を求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "$np$。",
    explanation: "$4$。"
  }
);
