window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-401", subject: "math", block: 21, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 16x + 60$ の頂点の座標を求めよ。（例: (8,-4)）",
    answer: "(8,-4)", acceptedAnswers: ["(8,-4)", "(8, -4)"],
    hint: "平方完成して $y = (x - 8)^2 - 4$。",
    explanation: "頂点は $(8, -4)$。"
  },
  {
    id: "M-402", subject: "math", block: 21, unit: "二次不等式", level: "標準", type: "choice", isProof: false,
    prompt: "二次不等式 $x^2 - 11x + 28 > 0$ の解はどれか。",
    choices: ["x < 4, 7 < x", "4 < x < 7", "x < -7, -4 < x", "x > 7"], answer: "x < 4, 7 < x",
    hint: "$(x - 4)(x - 7) > 0$。",
    explanation: "$x < 4$ または $7 < x$。"
  },
  {
    id: "M-403", subject: "math", block: 21, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "直線 $4x + 3y - 12 = 0$ の $y$ 切片を求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "$x = 0$ を代入。",
    explanation: "$3y = 12$ より $y = 4$。"
  },
  {
    id: "M-404", subject: "math", block: 21, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "円 $(x - 3)^2 + (y - 4)^2 = 1$ の半径を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "$r^2 = 1$。",
    explanation: "半径は $1$。"
  },
  {
    id: "M-405", subject: "math", block: 21, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\tan 225^\\circ$ の値を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "$225^\\circ = 180^\\circ + 45^\\circ$。",
    explanation: "$\\tan 225^\\circ = \\tan 45^\\circ = 1$。"
  },
  {
    id: "M-406", subject: "math", block: 21, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_4 16 + \\log_4 64$ の値を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$2 + 3$。",
    explanation: "$\\log_4(16 \\cdot 64) = 5$。"
  },
  {
    id: "M-407", subject: "math", block: 21, unit: "対数関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_2(2x + 4) = 5$ を満たす $x$ を求めよ。",
    answer: "14", acceptedAnswers: ["14", "x=14"],
    hint: "$2x + 4 = 32$。",
    explanation: "$2x = 28$ より $x = 14$。"
  },
  {
    id: "M-408", subject: "math", block: 21, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "関数 $f(x) = x^3 - 12x^2 + 36x + 5$ が極小値をとるときの $x$ の値を求めよ。",
    answer: "6", acceptedAnswers: ["6"],
    hint: "$f'(x) = 3(x - 2)(x - 6) = 0$。",
    explanation: "$x = 6$ で極小値 $5$ をとる。"
  },
  {
    id: "M-409", subject: "math", block: 21, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 (6x^5 + 2x)\\,dx$ の値を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$[x^6 + x^2]_0^1$。",
    explanation: "$1 + 1 = 2$。"
  },
  {
    id: "M-410", subject: "math", block: 21, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 9$ と $x$ 軸で囲まれる図形の面積を求めよ。",
    answer: "36", acceptedAnswers: ["36"],
    hint: "交点は $x = \\pm 3$。",
    explanation: "$\\frac{1}{6} \\cdot 1 \\cdot 6^3 = 36$。"
  },
  {
    id: "M-411", subject: "math", block: 21, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "等差数列 $6, 11, 16, \\dots$ の第5項を求めよ。",
    answer: "26", acceptedAnswers: ["26"],
    hint: "初項 $6$、公差 $5$。",
    explanation: "$6 + 4 \\cdot 5 = 26$。"
  },
  {
    id: "M-412", subject: "math", block: 21, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{8} (k)$ の値を求めよ。",
    answer: "36", acceptedAnswers: ["36"],
    hint: "$8 \\cdot 9 / 2$。",
    explanation: "$36$。"
  },
  {
    id: "M-413", subject: "math", block: 21, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (3, -3), \\vec{b} = (2, 2)$ のとき、$\\vec{a}\\cdot\\vec{b}$ の値を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$3\\cdot 2 + (-3)\\cdot 2$。",
    explanation: "$0$（垂直）。"
  },
  {
    id: "M-414", subject: "math", block: 21, unit: "空間ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (4, 4, -2)$ の大きさ $|\\vec{a}|$ を求めよ。",
    answer: "6", acceptedAnswers: ["6"],
    hint: "$\\sqrt{16 + 16 + 4}$。",
    explanation: "$\\sqrt{36} = 6$。"
  },
  {
    id: "M-415", subject: "math", block: 21, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "複素数 $z = -7i$ の絶対値 $|z|$ を求めよ。",
    answer: "7", acceptedAnswers: ["7"],
    hint: "$|-7i| = 7$。",
    explanation: "$7$。"
  },
  {
    id: "M-416", subject: "math", block: 21, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{n\\to\\infty} \\frac{14n + 1}{7n - 3}$ の値を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "最高次の係数比 $\\frac{14}{7}$。",
    explanation: "$2$。"
  },
  {
    id: "M-417", subject: "math", block: 21, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = \\sin(5x)$ の導関数 $f'(0)$ を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$f'(x) = 5\\cos(5x)$。",
    explanation: "$5$。"
  },
  {
    id: "M-418", subject: "math", block: 21, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 (4x + 1)\\,dx$ の値を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$[2x^2 + x]_0^1$。",
    explanation: "$2 + 1 = 3$。"
  },
  {
    id: "M-419", subject: "math", block: 21, unit: "二次曲線", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y^2 = 24x$ の焦点の $x$ 座標を求めよ。",
    answer: "6", acceptedAnswers: ["6"],
    hint: "$4p = 24 \\Rightarrow p = 6$。",
    explanation: "$6$。"
  },
  {
    id: "M-420", subject: "math", block: 21, unit: "確率分布", level: "標準", type: "fill", isProof: false,
    prompt: "二項分布 $B(21, \\frac{1}{3})$ に従う確率変数 $X$ の期待値 $E(X)$ を求めよ。",
    answer: "7", acceptedAnswers: ["7"],
    hint: "$np$。",
    explanation: "$7$。"
  }
);
