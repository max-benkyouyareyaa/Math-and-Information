window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-441", subject: "math", block: 23, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 18x + 77$ の頂点の座標を求めよ。（例: (9,-4)）",
    answer: "(9,-4)", acceptedAnswers: ["(9,-4)", "(9, -4)"],
    hint: "平方完成して $y = (x - 9)^2 - 4$。",
    explanation: "頂点は $(9, -4)$。"
  },
  {
    id: "M-442", subject: "math", block: 23, unit: "二次不等式", level: "標準", type: "choice", isProof: false,
    prompt: "二次不等式 $x^2 - 13x + 40 > 0$ の解はどれか。",
    choices: ["x < 5, 8 < x", "5 < x < 8", "x < -8, -5 < x", "x > 8"], answer: "x < 5, 8 < x",
    hint: "$(x - 5)(x - 8) > 0$。",
    explanation: "$x < 5$ または $8 < x$。"
  },
  {
    id: "M-443", subject: "math", block: 23, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "直線 $6x + 4y - 24 = 0$ の $x$ 切片を求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "$y = 0$ を代入。",
    explanation: "$6x = 24$ より $x = 4$。"
  },
  {
    id: "M-444", subject: "math", block: 23, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "円 $(x - 7)^2 + (y + 3)^2 = 81$ の半径を求めよ。",
    answer: "9", acceptedAnswers: ["9"],
    hint: "$r^2 = 81$。",
    explanation: "半径は $9$。"
  },
  {
    id: "M-445", subject: "math", block: 23, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sin 120^\\circ - \\sin 60^\\circ$ の値を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$\\frac{\\sqrt{3}}{2} - \\frac{\\sqrt{3}}{2}$。",
    explanation: "$0$。"
  },
  {
    id: "M-446", subject: "math", block: 23, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_3 81 + \\log_3 9$ の値を求めよ。",
    answer: "6", acceptedAnswers: ["6"],
    hint: "$4 + 2$。",
    explanation: "$\\log_3(81 \\cdot 9) = 6$。"
  },
  {
    id: "M-447", subject: "math", block: 23, unit: "対数関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_2(3x - 5) = 4$ を満たす $x$ を求めよ。",
    answer: "7", acceptedAnswers: ["7", "x=7"],
    hint: "$3x - 5 = 16$。",
    explanation: "$3x = 21$ より $x = 7$。"
  },
  {
    id: "M-448", subject: "math", block: 23, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "関数 $f(x) = x^3 - 18x^2 + 96x$ が極大値をとるときの $x$ の値を求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "$f'(x) = 3(x - 4)(x - 8) = 0$。",
    explanation: "$x = 4$ で極大値 $160$ をとる。"
  },
  {
    id: "M-449", subject: "math", block: 23, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 (7x^6 + 3x^2)\\,dx$ の値を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$[x^7 + x^3]_0^1$。",
    explanation: "$1 + 1 = 2$。"
  },
  {
    id: "M-450", subject: "math", block: 23, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = -x^2 + 25$ と $x$ 軸で囲まれる図形の面積を求めよ。",
    answer: "500/3", acceptedAnswers: ["500/3"],
    hint: "交点は $x = \\pm 5$。",
    explanation: "$\\frac{1}{6} \\cdot 1 \\cdot 10^3 = \\frac{500}{3}$。"
  },
  {
    id: "M-451", subject: "math", block: 23, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "等差数列 $8, 14, 20, \\dots$ の第5項を求めよ。",
    answer: "32", acceptedAnswers: ["32"],
    hint: "初項 $8$、公差 $6$。",
    explanation: "$8 + 4 \\cdot 6 = 32$。"
  },
  {
    id: "M-452", subject: "math", block: 23, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{9} (k)$ の値を求めよ。",
    answer: "45", acceptedAnswers: ["45"],
    hint: "$9 \\cdot 10 / 2$。",
    explanation: "$45$。"
  },
  {
    id: "M-453", subject: "math", block: 23, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (4, -4), \\vec{b} = (3, 3)$ のとき、$\\vec{a}\\cdot\\vec{b}$ の値を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$4\\cdot 3 + (-4)\\cdot 3$。",
    explanation: "$0$（垂直）。"
  },
  {
    id: "M-454", subject: "math", block: 23, unit: "空間ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (5, 0, 12)$ の大きさ $|\\vec{a}|$ を求めよ。",
    answer: "13", acceptedAnswers: ["13"],
    hint: "$\\sqrt{25 + 0 + 144}$。",
    explanation: "$13$。"
  },
  {
    id: "M-455", subject: "math", block: 23, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "複素数 $z = 9i$ の絶対値 $|z|$ を求めよ。",
    answer: "9", acceptedAnswers: ["9"],
    hint: "$|9i| = 9$。",
    explanation: "$9$。"
  },
  {
    id: "M-456", subject: "math", block: 23, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{n\\to\\infty} \\frac{18n + 3}{6n - 2}$ の値を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "最高次の係数比 $\\frac{18}{6}$。",
    explanation: "$3$。"
  },
  {
    id: "M-457", subject: "math", block: 23, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = \\sin(6x)$ の導関数 $f'(0)$ を求めよ。",
    answer: "6", acceptedAnswers: ["6"],
    hint: "$f'(x) = 6\\cos(6x)$。",
    explanation: "$6$。"
  },
  {
    id: "M-458", subject: "math", block: 23, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 (6x + 1)\\,dx$ の値を求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "$[3x^2 + x]_0^1$。",
    explanation: "$3 + 1 = 4$。"
  },
  {
    id: "M-459", subject: "math", block: 23, unit: "二次曲線", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y^2 = 28x$ の焦点の $x$ 座標を求めよ。",
    answer: "7", acceptedAnswers: ["7"],
    hint: "$4p = 28 \\Rightarrow p = 7$。",
    explanation: "$7$。"
  },
  {
    id: "M-460", subject: "math", block: 23, unit: "確率分布", level: "標準", type: "fill", isProof: false,
    prompt: "二項分布 $B(32, \\frac{1}{8})$ に従う確率変数 $X$ の期待値 $E(X)$ を求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "$np$。",
    explanation: "$32 \\cdot \\frac{1}{8} = 4$。"
  }
);
