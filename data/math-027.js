window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-521", subject: "math", block: 27, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 22x + 117$ の頂点の座標を求めよ。（例: (11,-4)）",
    answer: "(11,-4)", acceptedAnswers: ["(11,-4)", "(11, -4)"],
    hint: "平方完成して $y = (x - 11)^2 - 4$。",
    explanation: "頂点は $(11, -4)$。"
  },
  {
    id: "M-522", subject: "math", block: 27, unit: "二次不等式", level: "標準", type: "choice", isProof: false,
    prompt: "二次不等式 $x^2 - 17x + 72 > 0$ の解はどれか。",
    choices: ["x < 8, 9 < x", "8 < x < 9", "x < -9, -8 < x", "x > 9"], answer: "x < 8, 9 < x",
    hint: "$(x - 8)(x - 9) > 0$。",
    explanation: "$x < 8$ または $9 < x$。"
  },
  {
    id: "M-523", subject: "math", block: 27, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "直線 $10x + 5y - 50 = 0$ の $y$ 切片を求めよ。",
    answer: "10", acceptedAnswers: ["10"],
    hint: "$x = 0$ を代入。",
    explanation: "$5y = 50$ より $y = 10$。"
  },
  {
    id: "M-524", subject: "math", block: 27, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "円 $(x - 11)^2 + (y + 4)^2 = 196$ の半径を求めよ。",
    answer: "14", acceptedAnswers: ["14"],
    hint: "$r^2 = 196$。",
    explanation: "半径は $14$。"
  },
  {
    id: "M-525", subject: "math", block: 27, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\tan 315^\\circ$ の値を求めよ。",
    answer: "-1", acceptedAnswers: ["-1"],
    hint: "$315^\\circ = 360^\\circ - 45^\\circ$。",
    explanation: "$\\tan 315^\\circ = -\\tan 45^\\circ = -1$。"
  },
  {
    id: "M-526", subject: "math", block: 27, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_5 125 + \\log_5 25$ の値を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$3 + 2$。",
    explanation: "$\\log_5(125 \\cdot 25) = 5$。"
  },
  {
    id: "M-527", subject: "math", block: 27, unit: "対数関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_2(5x - 12) = 4$ を満たす $x$ を求めよ。",
    answer: "28/5", acceptedAnswers: ["28/5", "5.6"],
    hint: "$5x - 12 = 16$。",
    explanation: "$5x = 28$ より $x = \\frac{28}{5}$。"
  },
  {
    id: "M-528", subject: "math", block: 27, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "関数 $f(x) = x^3 - 30x^2 + 288x$ が極大値をとるときの $x$ の値を求めよ。",
    answer: "8", acceptedAnswers: ["8"],
    hint: "$f'(x) = 3(x - 8)(x - 12) = 0$。",
    explanation: "$x = 8$ で極大値 $1024$ をとる。"
  },
  {
    id: "M-529", subject: "math", block: 27, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 (9x^8 + 5x^4)\\,dx$ の値を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$[x^9 + x^5]_0^1$。",
    explanation: "$1 + 1 = 2$。"
  },
  {
    id: "M-530", subject: "math", block: 27, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = -x^2 + 49$ と $x$ 軸で囲まれる図形の面積を求めよ。",
    answer: "1372/3", acceptedAnswers: ["1372/3"],
    hint: "交点は $x = \\pm 7$。",
    explanation: "$\\frac{1}{6} \\cdot 1 \\cdot 14^3 = \\frac{1372}{3}$。"
  },
  {
    id: "M-531", subject: "math", block: 27, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "等差数列 $11, 19, 27, \\dots$ の第5項を求めよ。",
    answer: "43", acceptedAnswers: ["43"],
    hint: "初項 $11$、公差 $8$。",
    explanation: "$11 + 4 \\cdot 8 = 43$。"
  },
  {
    id: "M-532", subject: "math", block: 27, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{16} 1$ の値を求めよ。",
    answer: "16", acceptedAnswers: ["16"],
    hint: "$1$ を $16$ 回足す。",
    explanation: "$16$。"
  },
  {
    id: "M-533", subject: "math", block: 27, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (6, -6), \\vec{b} = (5, 5)$ のとき、$\\vec{a}\\cdot\\vec{b}$ の値を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$6\\cdot 5 + (-6)\\cdot 5$。",
    explanation: "$0$（垂直）。"
  },
  {
    id: "M-534", subject: "math", block: 27, unit: "空間ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (8, 0, -6)$ の大きさ $|\\vec{a}|$ を求めよ。",
    answer: "10", acceptedAnswers: ["10"],
    hint: "$\\sqrt{64 + 0 + 36}$。",
    explanation: "$10$。"
  },
  {
    id: "M-535", subject: "math", block: 27, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "複素数 $z = -15i$ の絶対値 $|z|$ を求めよ。",
    answer: "15", acceptedAnswers: ["15"],
    hint: "$|-15i| = 15$。",
    explanation: "$15$。"
  },
  {
    id: "M-536", subject: "math", block: 27, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{n\\to\\infty} \\frac{30n + 7}{10n - 3}$ の値を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "最高次の係数比 $\\frac{30}{10}$。",
    explanation: "$3$。"
  },
  {
    id: "M-537", subject: "math", block: 27, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = \\sin(8x)$ の導関数 $f'(0)$ を求めよ。",
    answer: "8", acceptedAnswers: ["8"],
    hint: "$f'(x) = 8\\cos(8x)$。",
    explanation: "$8$。"
  },
  {
    id: "M-538", subject: "math", block: 27, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 (10x + 1)\\,dx$ の値を求めよ。",
    answer: "6", acceptedAnswers: ["6"],
    hint: "$[5x^2 + x]_0^1$。",
    explanation: "$5 + 1 = 6$。"
  },
  {
    id: "M-539", subject: "math", block: 27, unit: "二次曲線", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y^2 = 36x$ の焦点の $x$ 座標を求めよ。",
    answer: "9", acceptedAnswers: ["9"],
    hint: "$4p = 36 \\Rightarrow p = 9$。",
    explanation: "$9$。"
  },
  {
    id: "M-540", subject: "math", block: 27, unit: "確率分布", level: "標準", type: "fill", isProof: false,
    prompt: "二項分布 $B(48, \\frac{1}{8})$ に従う確率変数 $X$ の期待値 $E(X)$ を求めよ。",
    answer: "6", acceptedAnswers: ["6"],
    hint: "$np$。",
    explanation: "$48 \\cdot \\frac{1}{8} = 6$。"
  }
);
