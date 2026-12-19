window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-561", subject: "math", block: 29, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 24x + 140$ の頂点の座標を求めよ。（例: (12,-4)）",
    answer: "(12,-4)", acceptedAnswers: ["(12,-4)", "(12, -4)"],
    hint: "平方完成して $y = (x - 12)^2 - 4$。",
    explanation: "頂点は $(12, -4)$。"
  },
  {
    id: "M-562", subject: "math", block: 29, unit: "二次不等式", level: "標準", type: "choice", isProof: false,
    prompt: "二次不等式 $x^2 - 19x + 90 > 0$ の解はどれか。",
    choices: ["x < 9, 10 < x", "9 < x < 10", "x < -10, -9 < x", "x > 10"], answer: "x < 9, 10 < x",
    hint: "$(x - 9)(x - 10) > 0$。",
    explanation: "$x < 9$ または $10 < x$。"
  },
  {
    id: "M-563", subject: "math", block: 29, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "直線 $12x + 6y - 72 = 0$ の $y$ 切片を求めよ。",
    answer: "12", acceptedAnswers: ["12"],
    hint: "$x = 0$ を代入。",
    explanation: "$6y = 72$ より $y = 12$。"
  },
  {
    id: "M-564", subject: "math", block: 29, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "円 $(x - 13)^2 + (y + 6)^2 = 256$ の半径を求めよ。",
    answer: "16", acceptedAnswers: ["16"],
    hint: "$r^2 = 256$。",
    explanation: "半径は $16$。"
  },
  {
    id: "M-565", subject: "math", block: 29, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\tan 135^\\circ$ の値を求めよ。",
    answer: "-1", acceptedAnswers: ["-1"],
    hint: "$135^\\circ = 180^\\circ - 45^\\circ$。",
    explanation: "$\\tan 135^\\circ = -\\tan 45^\\circ = -1$。"
  },
  {
    id: "M-566", subject: "math", block: 29, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_6 36 + \\log_6 216$ の値を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$2 + 3$。",
    explanation: "$\\log_6(36 \\cdot 216) = 5$。"
  },
  {
    id: "M-567", subject: "math", block: 29, unit: "対数関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_2(6x - 16) = 4$ を満たす $x$ を求めよ。",
    answer: "16/3", acceptedAnswers: ["16/3"],
    hint: "$6x - 16 = 16$。",
    explanation: "$6x = 32$ より $x = \\frac{16}{3}$。"
  },
  {
    id: "M-568", subject: "math", block: 29, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "関数 $f(x) = x^3 - 36x^2 + 405x$ が極大値をとるときの $x$ の値を求めよ。",
    answer: "9", acceptedAnswers: ["9"],
    hint: "$f'(x) = 3(x - 9)(x - 15) = 0$。",
    explanation: "$x = 9$ で極大値 $1458$ をとる。"
  },
  {
    id: "M-569", subject: "math", block: 29, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 (10x^9 + 6x^5)\\,dx$ の値を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$[x^{10} + x^6]_0^1$。",
    explanation: "$1 + 1 = 2$。"
  },
  {
    id: "M-570", subject: "math", block: 29, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = -x^2 + 64$ と $x$ 軸で囲まれる図形の面積を求めよ。",
    answer: "4096/3", acceptedAnswers: ["4096/3"],
    hint: "交点は $x = \\pm 8$。",
    explanation: "$\\frac{1}{6} \\cdot 1 \\cdot 16^3 = \\frac{4096}{3}$。"
  },
  {
    id: "M-571", subject: "math", block: 29, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "等差数列 $13, 22, 31, \\dots$ の第5項を求めよ。",
    answer: "49", acceptedAnswers: ["49"],
    hint: "初項 $13$、公差 $9$。",
    explanation: "$13 + 4 \\cdot 9 = 49$。"
  },
  {
    id: "M-572", subject: "math", block: 29, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{18} 1$ の値を求めよ。",
    answer: "18", acceptedAnswers: ["18"],
    hint: "$1$ を $18$ 回足す。",
    explanation: "$18$。"
  },
  {
    id: "M-573", subject: "math", block: 29, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (7, -7), \\vec{b} = (6, 6)$ のとき、$\\vec{a}\\cdot\\vec{b}$ の値を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$7\\cdot 6 + (-7)\\cdot 6$。",
    explanation: "$0$（垂直）。"
  },
  {
    id: "M-574", subject: "math", block: 29, unit: "空間ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (12, 0, -16)$ の大きさ $|\\vec{a}|$ を求めよ。",
    answer: "20", acceptedAnswers: ["20"],
    hint: "$\\sqrt{144 + 0 + 256}$。",
    explanation: "$20$。"
  },
  {
    id: "M-575", subject: "math", block: 29, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "複素数 $z = -18i$ の絶対値 $|z|$ を求めよ。",
    answer: "18", acceptedAnswers: ["18"],
    hint: "$|-18i| = 18$。",
    explanation: "$18$。"
  },
  {
    id: "M-576", subject: "math", block: 29, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{n\\to\\infty} \\frac{36n + 9}{12n - 5}$ の値を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "最高次の係数比 $\\frac{36}{12}$。",
    explanation: "$3$。"
  },
  {
    id: "M-577", subject: "math", block: 29, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = \\sin(9x)$ の導関数 $f'(0)$ を求めよ。",
    answer: "9", acceptedAnswers: ["9"],
    hint: "$f'(x) = 9\\cos(9x)$。",
    explanation: "$9$。"
  },
  {
    id: "M-578", subject: "math", block: 29, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 (12x + 1)\\,dx$ の値を求めよ。",
    answer: "7", acceptedAnswers: ["7"],
    hint: "$[6x^2 + x]_0^1$。",
    explanation: "$6 + 1 = 7$。"
  },
  {
    id: "M-579", subject: "math", block: 29, unit: "二次曲線", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y^2 = 40x$ の焦点の $x$ 座標を求めよ。",
    answer: "10", acceptedAnswers: ["10"],
    hint: "$4p = 40 \\Rightarrow p = 10$。",
    explanation: "$10$。"
  },
  {
    id: "M-580", subject: "math", block: 29, unit: "確率分布", level: "標準", type: "fill", isProof: false,
    prompt: "二項分布 $B(64, \\frac{1}{8})$ に従う確率変数 $X$ の期待値 $E(X)$ を求めよ。",
    answer: "8", acceptedAnswers: ["8"],
    hint: "$np$。",
    explanation: "$64 \\cdot \\frac{1}{8} = 8$。"
  }
);
