window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-361", subject: "math", block: 19, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 + 10x + 21$ の頂点の座標を求めよ。（例: (-5,-4)）",
    answer: "(-5,-4)", acceptedAnswers: ["(-5,-4)", "(-5, -4)"],
    hint: "平方完成して $y = (x + 5)^2 - 4$。",
    explanation: "頂点は $(-5, -4)$。"
  },
  {
    id: "M-362", subject: "math", block: 19, unit: "二次不等式", level: "標準", type: "choice", isProof: false,
    prompt: "二次不等式 $x^2 - 25 > 0$ の解はどれか。",
    choices: ["x < -5, 5 < x", "-5 < x < 5", "x > 5", "x < -5"], answer: "x < -5, 5 < x",
    hint: "$(x + 5)(x - 5) > 0$。",
    explanation: "$x < -5$ または $5 < x$。"
  },
  {
    id: "M-363", subject: "math", block: 19, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "直線 $2x + 4y - 8 = 0$ の $x$ 切片を求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "$y = 0$ を代入。",
    explanation: "$2x = 8$ より $x = 4$。"
  },
  {
    id: "M-364", subject: "math", block: 19, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "円 $(x - 1)^2 + (y + 6)^2 = 49$ の半径を求めよ。",
    answer: "7", acceptedAnswers: ["7"],
    hint: "$r^2 = 49$。",
    explanation: "半径は $7$。"
  },
  {
    id: "M-365", subject: "math", block: 19, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sin 210^\\circ$ の値を求めよ。（例: -1/2）",
    answer: "-1/2", acceptedAnswers: ["-1/2", "-0.5"],
    hint: "$210^\\circ = 180^\\circ + 30^\\circ$。",
    explanation: "$\\sin 210^\\circ = -\\sin 30^\\circ = -\\frac{1}{2}$。"
  },
  {
    id: "M-366", subject: "math", block: 19, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_3 9 + \\log_3 27$ の値を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$2 + 3$。",
    explanation: "$\\log_3(9 \\cdot 27) = 5$。"
  },
  {
    id: "M-367", subject: "math", block: 19, unit: "対数関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_2(x - 7) = 3$ を満たす $x$ を求めよ。",
    answer: "15", acceptedAnswers: ["15", "x=15"],
    hint: "$x - 7 = 8$。",
    explanation: "$x = 15$。"
  },
  {
    id: "M-368", subject: "math", block: 19, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "関数 $f(x) = x^3 - 3x^2 - 24x + 1$ が極小値をとるときの $x$ の値を求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "$f'(x) = 3(x + 2)(x - 4) = 0$。",
    explanation: "$x = 4$ で極小値 $-79$ をとる。"
  },
  {
    id: "M-369", subject: "math", block: 19, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^2 (x^2 + 4x)\\,dx$ の値を求めよ。",
    answer: "32/3", acceptedAnswers: ["32/3"],
    hint: "$\\left[\\frac{x^3}{3} + 2x^2\\right]_0^2$。",
    explanation: "$\\frac{8}{3} + 8 = \\frac{32}{3}$。"
  },
  {
    id: "M-370", subject: "math", block: 19, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 8x + 15$ と $x$ 軸で囲まれる図形の面積を求めよ。",
    answer: "4/3", acceptedAnswers: ["4/3"],
    hint: "交点は $x = 3, 5$。",
    explanation: "$\\frac{1}{6} \\cdot 1 \\cdot (5 - 3)^3 = \\frac{4}{3}$。"
  },
  {
    id: "M-371", subject: "math", block: 19, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "等比数列 $3, -6, 12, \\dots$ の第4項を求めよ。",
    answer: "-24", acceptedAnswers: ["-24"],
    hint: "初項 $3$、公比 $-2$。",
    explanation: "$3 \\cdot (-2)^3 = -24$。"
  },
  {
    id: "M-372", subject: "math", block: 19, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{12} 1$ の値を求めよ。",
    answer: "12", acceptedAnswers: ["12"],
    hint: "$1$ を $12$ 回足す。",
    explanation: "$12$。"
  },
  {
    id: "M-373", subject: "math", block: 19, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (5, -2), \\vec{b} = (2, 5)$ のとき、$\\vec{a}\\cdot\\vec{b}$ の値を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$5\\cdot 2 + (-2)\\cdot 5$。",
    explanation: "$0$（垂直）。"
  },
  {
    id: "M-374", subject: "math", block: 19, unit: "空間ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (1, 4, -8)$ の大きさ $|\\vec{a}|$ を求めよ。",
    answer: "9", acceptedAnswers: ["9"],
    hint: "$\\sqrt{1 + 16 + 64}$。",
    explanation: "$\\sqrt{81} = 9$。"
  },
  {
    id: "M-375", subject: "math", block: 19, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "複素数 $z = 6 - 8i$ の絶対値 $|z|$ を求めよ。",
    answer: "10", acceptedAnswers: ["10"],
    hint: "$\\sqrt{36 + 64}$。",
    explanation: "$10$。"
  },
  {
    id: "M-376", subject: "math", block: 19, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{n\\to\\infty} \\frac{12n + 5}{4n - 1}$ の値を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "最高次の係数比 $\\frac{12}{4}$。",
    explanation: "$3$。"
  },
  {
    id: "M-377", subject: "math", block: 19, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = \\cos(4x)$ の導関数 $f'(0)$ を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$f'(x) = -4\\sin(4x)$。",
    explanation: "$0$。"
  },
  {
    id: "M-378", subject: "math", block: 19, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 (2x + 3)\\,dx$ の値を求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "$[x^2 + 3x]_0^1$。",
    explanation: "$1 + 3 = 4$。"
  },
  {
    id: "M-379", subject: "math", block: 19, unit: "二次曲線", level: "標準", type: "fill", isProof: false,
    prompt: "双曲線 $\\frac{x^2}{25} - \\frac{y^2}{144} = 1$ の焦点の $x$ 座標を正の値で求めよ。",
    answer: "13", acceptedAnswers: ["13"],
    hint: "$\\sqrt{25 + 144}$。",
    explanation: "$13$。"
  },
  {
    id: "M-380", subject: "math", block: 19, unit: "確率分布", level: "標準", type: "fill", isProof: false,
    prompt: "二項分布 $B(15, \\frac{1}{3})$ に従う確率変数 $X$ の期待値 $E(X)$ を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$np$。",
    explanation: "$5$。"
  }
);
