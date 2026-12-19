window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-381", subject: "math", block: 20, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 6x + 8$ の頂点の座標を求めよ。（例: (3,-1)）",
    answer: "(3,-1)", acceptedAnswers: ["(3,-1)", "(3, -1)"],
    hint: "平方完成して $y = (x - 3)^2 - 1$。",
    explanation: "頂点は $(3, -1)$。"
  },
  {
    id: "M-382", subject: "math", block: 20, unit: "二次不等式", level: "標準", type: "choice", isProof: false,
    prompt: "二次不等式 $x^2 - 10x + 24 \\le 0$ の解はどれか。",
    choices: ["4 \\le x \\le 6", "x \\le 4, 6 \\le x", "-6 \\le x \\le -4", "x < 4, x > 6"], answer: "4 \\le x \\le 6",
    hint: "$(x - 4)(x - 6) \\le 0$。",
    explanation: "$4 \\le x \\le 6$。"
  },
  {
    id: "M-383", subject: "math", block: 20, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "直線 $3x - y + 9 = 0$ の傾きを求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$y = 3x + 9$。",
    explanation: "傾きは $3$。"
  },
  {
    id: "M-384", subject: "math", block: 20, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "円 $(x + 4)^2 + (y + 3)^2 = 100$ の半径を求めよ。",
    answer: "10", acceptedAnswers: ["10"],
    hint: "$r^2 = 100$。",
    explanation: "半径は $10$。"
  },
  {
    id: "M-385", subject: "math", block: 20, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\cos 240^\\circ$ の値を求めよ。（例: -1/2）",
    answer: "-1/2", acceptedAnswers: ["-1/2", "-0.5"],
    hint: "$240^\\circ = 180^\\circ + 60^\\circ$。",
    explanation: "$\\cos 240^\\circ = -\\cos 60^\\circ = -\\frac{1}{2}$。"
  },
  {
    id: "M-386", subject: "math", block: 20, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_2 256 - \\log_2 32$ の値を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$8 - 5$。",
    explanation: "$\\log_2(256/32) = \\log_2 8 = 3$。"
  },
  {
    id: "M-387", subject: "math", block: 20, unit: "対数関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_3(x + 1) = 4$ を満たす $x$ を求めよ。",
    answer: "80", acceptedAnswers: ["80", "x=80"],
    hint: "$x + 1 = 81$。",
    explanation: "$x = 80$。"
  },
  {
    id: "M-388", subject: "math", block: 20, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "関数 $f(x) = x^3 - 15x^2 + 63x$ が極大値をとるときの $x$ の値を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$f'(x) = 3(x - 3)(x - 7) = 0$。",
    explanation: "$x = 3$ で極大値 $81$ をとる。"
  },
  {
    id: "M-389", subject: "math", block: 20, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^3 (x^2 - 2x)\\,dx$ の値を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$\\left[\\frac{x^3}{3} - x^2\\right]_0^3$。",
    explanation: "$9 - 9 = 0$。"
  },
  {
    id: "M-390", subject: "math", block: 20, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = -x^2 + 4x$ と $x$ 軸で囲まれる図形の面積を求めよ。",
    answer: "32/3", acceptedAnswers: ["32/3"],
    hint: "交点は $x = 0, 4$。",
    explanation: "$\\frac{1}{6} \\cdot 1 \\cdot 4^3 = \\frac{32}{3}$。"
  },
  {
    id: "M-391", subject: "math", block: 20, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "等比数列 $1, 4, 16, \\dots$ の第4項を求めよ。",
    answer: "64", acceptedAnswers: ["64"],
    hint: "初項 $1$、公比 $4$。",
    explanation: "$4^3 = 64$。"
  },
  {
    id: "M-392", subject: "math", block: 20, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{10} (2k - 1)$ の値を求めよ。",
    answer: "100", acceptedAnswers: ["100"],
    hint: "奇数の和は $n^2$。",
    explanation: "$10^2 = 100$。"
  },
  {
    id: "M-393", subject: "math", block: 20, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (2, 5), \\vec{b} = (3, -1)$ のとき、$\\vec{a}\\cdot\\vec{b}$ の値を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "$2\\cdot 3 + 5(-1)$。",
    explanation: "$6 - 5 = 1$。"
  },
  {
    id: "M-394", subject: "math", block: 20, unit: "空間ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (3, 4, 12)$ の大きさ $|\\vec{a}|$ を求めよ。",
    answer: "13", acceptedAnswers: ["13"],
    hint: "$\\sqrt{9 + 16 + 144}$。",
    explanation: "$\\sqrt{169} = 13$。"
  },
  {
    id: "M-395", subject: "math", block: 20, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "複素数 $z = -8 + 6i$ の絶対値 $|z|$ を求めよ。",
    answer: "10", acceptedAnswers: ["10"],
    hint: "$\\sqrt{64 + 36}$。",
    explanation: "$10$。"
  },
  {
    id: "M-396", subject: "math", block: 20, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{n\\to\\infty} \\frac{15n - 4}{5n + 2}$ の値を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "最高次の係数比 $\\frac{15}{5}$。",
    explanation: "$3$。"
  },
  {
    id: "M-397", subject: "math", block: 20, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = e^{5x}$ の導関数 $f'(0)$ を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$f'(x) = 5e^{5x}$。",
    explanation: "$5$。"
  },
  {
    id: "M-398", subject: "math", block: 20, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 (3x + 2)\\,dx$ の値を求めよ。",
    answer: "7/2", acceptedAnswers: ["7/2", "3.5"],
    hint: "$\\left[\\frac{3}{2}x^2 + 2x\\right]_0^1$。",
    explanation: "$\\frac{3}{2} + 2 = \\frac{7}{2}$。"
  },
  {
    id: "M-399", subject: "math", block: 20, unit: "二次曲線", level: "標準", type: "fill", isProof: false,
    prompt: "楕円 $\\frac{x^2}{100} + \\frac{y^2}{64} = 1$ の焦点の $x$ 座標を正の値で求めよ。",
    answer: "6", acceptedAnswers: ["6"],
    hint: "$\\sqrt{100 - 64}$。",
    explanation: "$\\sqrt{36} = 6$。"
  },
  {
    id: "M-400", subject: "math", block: 20, unit: "確率分布", level: "標準", type: "fill", isProof: false,
    prompt: "二項分布 $B(30, \\frac{1}{5})$ に従う確率変数 $X$ の期待値 $E(X)$ を求めよ。",
    answer: "6", acceptedAnswers: ["6"],
    hint: "$np$。",
    explanation: "$30 \\cdot \\frac{1}{5} = 6$。"
  }
);
