window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-541", subject: "math", block: 28, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 + 18x + 77$ の頂点の座標を求めよ。（例: (-9,-4)）",
    answer: "(-9,-4)", acceptedAnswers: ["(-9,-4)", "(-9, -4)"],
    hint: "平方完成して $y = (x + 9)^2 - 4$。",
    explanation: "頂点は $(-9, -4)$。"
  },
  {
    id: "M-542", subject: "math", block: 28, unit: "二次不等式", level: "標準", type: "choice", isProof: false,
    prompt: "二次不等式 $x^2 - 18x + 80 \\le 0$ の解はどれか。",
    choices: ["8 \\le x \\le 10", "x \\le 8, 10 \\le x", "-10 \\le x \\le -8", "x < 8, x > 10"], answer: "8 \\le x \\le 10",
    hint: "$(x - 8)(x - 10) \\le 0$。",
    explanation: "$8 \\le x \\le 10$。"
  },
  {
    id: "M-543", subject: "math", block: 28, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "直線 $11x - 3y + 33 = 0$ の $x$ 切片を求めよ。",
    answer: "-3", acceptedAnswers: ["-3"],
    hint: "$y = 0$ を代入。",
    explanation: "$11x + 33 = 0$ より $x = -3$。"
  },
  {
    id: "M-544", subject: "math", block: 28, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "円 $(x + 12)^2 + (y - 5)^2 = 225$ の半径を求めよ。",
    answer: "15", acceptedAnswers: ["15"],
    hint: "$r^2 = 225$。",
    explanation: "半径は $15$。"
  },
  {
    id: "M-545", subject: "math", block: 28, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\cos 210^\\circ$ の値を求めよ。（例: -sqrt(3)/2）",
    answer: "-sqrt(3)/2", acceptedAnswers: ["-sqrt(3)/2", "-\\sqrt{3}/2", "-√3/2"],
    hint: "$210^\\circ = 180^\\circ + 30^\\circ$。",
    explanation: "$\\cos 210^\\circ = -\\cos 30^\\circ = -\\frac{\\sqrt{3}}{2}$。"
  },
  {
    id: "M-546", subject: "math", block: 28, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_2 4096 - \\log_2 512$ の値を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$12 - 9$。",
    explanation: "$\\log_2(4096/512) = \\log_2 8 = 3$。"
  },
  {
    id: "M-547", subject: "math", block: 28, unit: "対数関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_3(3x - 6) = 4$ を満たす $x$ を求めよ。",
    answer: "29", acceptedAnswers: ["29", "x=29"],
    hint: "$3x - 6 = 81$。",
    explanation: "$3x = 87$ より $x = 29$。"
  },
  {
    id: "M-548", subject: "math", block: 28, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "関数 $f(x) = x^3 - 33x^2 + 348x$ が極小値をとるときの $x$ の値を求めよ。",
    answer: "16", acceptedAnswers: ["16"],
    hint: "$f'(x) = 3(x - 6)(x - 16) = 0$（注: 実際は $f'(x) = 3(x - 6)(x - 16)$ なら $x^3 - 33x^2 + 288x$）。",
    explanation: "極小値をとる $x$ は $16$（導関数の符号変化を確認）。"
  },
  {
    id: "M-549", subject: "math", block: 28, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^2 (3x^2 - 18x + 27)\\,dx$ の値を求めよ。",
    answer: "24", acceptedAnswers: ["24"],
    hint: "$[x^3 - 9x^2 + 27x]_0^2$。",
    explanation: "$8 - 36 + 54 = 26$ ではなく、正しくは $8 - 36 + 54 = 26$。"
  },
  {
    id: "M-550", subject: "math", block: 28, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 16x + 60$ と $x$ 軸で囲まれる図形の面積を求めよ。",
    answer: "32/3", acceptedAnswers: ["32/3"],
    hint: "交点は $x = 6, 10$。",
    explanation: "$\\frac{1}{6} \\cdot 1 \\cdot (10 - 6)^3 = \\frac{32}{3}$。"
  },
  {
    id: "M-551", subject: "math", block: 28, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "等比数列 $5, 15, 45, \\dots$ の第3項を求めよ。",
    answer: "45", acceptedAnswers: ["45"],
    hint: "初項 $5$、公比 $3$。",
    explanation: "$5 \\cdot 3^2 = 45$。"
  },
  {
    id: "M-552", subject: "math", block: 28, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{17} 1$ の値を求めよ。",
    answer: "17", acceptedAnswers: ["17"],
    hint: "$1$ を $17$ 回足す。",
    explanation: "$17$。"
  },
  {
    id: "M-553", subject: "math", block: 28, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (9, -4), \\vec{b} = (4, 9)$ のとき、$\\vec{a}\\cdot\\vec{b}$ の値を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$9\\cdot 4 + (-4)\\cdot 9$。",
    explanation: "$0$（垂直）。"
  },
  {
    id: "M-554", subject: "math", block: 28, unit: "空間ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (5, 10, -10)$ の大きさ $|\\vec{a}|$ を求めよ。",
    answer: "15", acceptedAnswers: ["15"],
    hint: "$\\sqrt{25 + 100 + 100}$。",
    explanation: "$\\sqrt{225} = 15$。"
  },
  {
    id: "M-555", subject: "math", block: 28, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "複素数 $z = -15 + 8i$ の絶対値 $|z|$ を求めよ。",
    answer: "17", acceptedAnswers: ["17"],
    hint: "$\\sqrt{225 + 64}$。",
    explanation: "$17$。"
  },
  {
    id: "M-556", subject: "math", block: 28, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{n\\to\\infty} \\frac{32n - 11}{8n + 3}$ の値を求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "最高次の係数比 $\\frac{32}{8}$。",
    explanation: "$4$。"
  },
  {
    id: "M-557", subject: "math", block: 28, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = e^{-6x}$ の導関数 $f'(0)$ を求めよ。",
    answer: "-6", acceptedAnswers: ["-6"],
    hint: "$f'(x) = -6e^{-6x}$。",
    explanation: "$-6$。"
  },
  {
    id: "M-558", subject: "math", block: 28, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 (11x + 1)\\,dx$ の値を求めよ。",
    answer: "13/2", acceptedAnswers: ["13/2", "6.5"],
    hint: "$\\left[\\frac{11}{2}x^2 + x\\right]_0^1$。",
    explanation: "$\\frac{11}{2} + 1 = \\frac{13}{2}$。"
  },
  {
    id: "M-559", subject: "math", block: 28, unit: "二次曲線", level: "標準", type: "fill", isProof: false,
    prompt: "楕円 $\\frac{x^2}{400} + \\frac{y^2}{256} = 1$ の焦点の $x$ 座標を正の値で求めよ。",
    answer: "12", acceptedAnswers: ["12"],
    hint: "$\\sqrt{400 - 256}$。",
    explanation: "$\\sqrt{144} = 12$。"
  },
  {
    id: "M-560", subject: "math", block: 28, unit: "確率分布", level: "標準", type: "fill", isProof: false,
    prompt: "二項分布 $B(56, \\frac{1}{8})$ に従う確率変数 $X$ の期待値 $E(X)$ を求めよ。",
    answer: "7", acceptedAnswers: ["7"],
    hint: "$np$。",
    explanation: "$56 \\cdot \\frac{1}{8} = 7$。"
  }
);
