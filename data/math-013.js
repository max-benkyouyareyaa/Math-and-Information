window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-241", subject: "math", block: 13, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 8x + 12$ の頂点の座標を求めよ。（例: (4,-4)）",
    answer: "(4,-4)", acceptedAnswers: ["(4,-4)", "(4, -4)"],
    hint: "平方完成して $y = (x - 4)^2 - 4$。",
    explanation: "頂点は $(4, -4)$。"
  },
  {
    id: "M-242", subject: "math", block: 13, unit: "二次不等式", level: "標準", type: "choice", isProof: false,
    prompt: "二次不等式 $x^2 + 2x - 8 \\le 0$ の解はどれか。",
    choices: ["-4 \\le x \\le 2", "x \\le -4, 2 \\le x", "-2 \\le x \\le 4", "x < -4, x > 2"], answer: "-4 \\le x \\le 2",
    hint: "$(x + 4)(x - 2) \\le 0$。",
    explanation: "$-4 \\le x \\le 2$。"
  },
  {
    id: "M-243", subject: "math", block: 13, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "直線 $2x - y + 6 = 0$ の $x$ 切片を求めよ。",
    answer: "-3", acceptedAnswers: ["-3"],
    hint: "$y = 0$ を代入。",
    explanation: "$2x + 6 = 0$ より $x = -3$。"
  },
  {
    id: "M-244", subject: "math", block: 13, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "円 $(x + 1)^2 + (y + 1)^2 = 2$ の半径を求めよ。（例: sqrt(2)）",
    answer: "sqrt(2)", acceptedAnswers: ["sqrt(2)", "\\sqrt{2}", "√2"],
    hint: "$r^2 = 2$。",
    explanation: "半径は $\\sqrt{2}$。"
  },
  {
    id: "M-245", subject: "math", block: 13, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\tan 135^\\circ$ の値を求めよ。",
    answer: "-1", acceptedAnswers: ["-1"],
    hint: "$135^\\circ = 180^\\circ - 45^\\circ$。",
    explanation: "$\\tan 135^\\circ = -\\tan 45^\\circ = -1$。"
  },
  {
    id: "M-246", subject: "math", block: 13, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_2 64 - \\log_2 16$ の値を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$6 - 4$。",
    explanation: "$\\log_2(64/16) = \\log_2 4 = 2$。"
  },
  {
    id: "M-247", subject: "math", block: 13, unit: "対数関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_{10}(2x) = 2$ を満たす $x$ を求めよ。",
    answer: "50", acceptedAnswers: ["50", "x=50"],
    hint: "$2x = 100$。",
    explanation: "$x = 50$。"
  },
  {
    id: "M-248", subject: "math", block: 13, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "関数 $f(x) = x^3 - 12x + 1$ が極小値をとるときの $x$ の値を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$f'(x) = 3(x^2 - 4) = 0$。",
    explanation: "$x = 2$ で極小値 $-15$ をとる。"
  },
  {
    id: "M-249", subject: "math", block: 13, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 (4x^3 - 3x^2)\\,dx$ の値を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$[x^4 - x^3]_0^1$。",
    explanation: "$1 - 1 = 0$。"
  },
  {
    id: "M-250", subject: "math", block: 13, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = -x^2 + 9$ と $x$ 軸で囲まれる図形の面積を求めよ。",
    answer: "36", acceptedAnswers: ["36"],
    hint: "交点は $x = \\pm 3$。",
    explanation: "$\\frac{1}{6} \\cdot 1 \\cdot 6^3 = 36$。"
  },
  {
    id: "M-251", subject: "math", block: 13, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "等差数列 $10, 7, 4, \\dots$ の第5項を求めよ。",
    answer: "-2", acceptedAnswers: ["-2"],
    hint: "初項 $10$、公差 $-3$。",
    explanation: "$10 + (5 - 1)(-3) = -2$。"
  },
  {
    id: "M-252", subject: "math", block: 13, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{7} k$ の値を求めよ。",
    answer: "28", acceptedAnswers: ["28"],
    hint: "$7 \\cdot 8 / 2$。",
    explanation: "$28$。"
  },
  {
    id: "M-253", subject: "math", block: 13, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (5, 0), \\vec{b} = (2, 3)$ のとき、$\\vec{a}\\cdot\\vec{b}$ の値を求めよ。",
    answer: "10", acceptedAnswers: ["10"],
    hint: "$5\\cdot 2 + 0\\cdot 3$。",
    explanation: "$10$。"
  },
  {
    id: "M-254", subject: "math", block: 13, unit: "空間ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (3, -4, 0)$ の大きさ $|\\vec{a}|$ を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$\\sqrt{9 + 16 + 0}$。",
    explanation: "$5$。"
  },
  {
    id: "M-255", subject: "math", block: 13, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "複素数 $z = 5i$ の絶対値 $|z|$ を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$|5i| = 5$。",
    explanation: "$5$。"
  },
  {
    id: "M-256", subject: "math", block: 13, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{n\\to\\infty} \\frac{2n - 3}{4n + 1}$ の値を求めよ。",
    answer: "1/2", acceptedAnswers: ["1/2", "0.5"],
    hint: "最高次の係数比 $\\frac{2}{4}$。",
    explanation: "$\\frac{1}{2}$。"
  },
  {
    id: "M-257", subject: "math", block: 13, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = \\cos(3x)$ の導関数 $f'(0)$ を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$f'(x) = -3\\sin(3x)$。",
    explanation: "$-3\\sin 0 = 0$。"
  },
  {
    id: "M-258", subject: "math", block: 13, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 e^{-x}\\,dx$ の値を求めよ。（例: 1-1/e）",
    answer: "1-1/e", acceptedAnswers: ["1-1/e", "(e-1)/e"],
    hint: "$[-e^{-x}]_0^1$。",
    explanation: "$-e^{-1} - (-1) = 1 - \\frac{1}{e}$。"
  },
  {
    id: "M-259", subject: "math", block: 13, unit: "二次曲線", level: "標準", type: "fill", isProof: false,
    prompt: "楕円 $\\frac{x^2}{36} + \\frac{y^2}{16} = 1$ の長軸の長さを求めよ。",
    answer: "12", acceptedAnswers: ["12"],
    hint: "$a = 6$ なので $2a = 12$。",
    explanation: "$12$。"
  },
  {
    id: "M-260", subject: "math", block: 13, unit: "確率分布", level: "標準", type: "fill", isProof: false,
    prompt: "二項分布 $B(10, \\frac{1}{5})$ に従う確率変数 $X$ の期待値 $E(X)$ を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$np$。",
    explanation: "$10 \\cdot \\frac{1}{5} = 2$。"
  }
);
