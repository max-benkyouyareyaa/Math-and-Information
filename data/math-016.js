window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-301", subject: "math", block: 16, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 + 8x + 12$ の頂点の座標を求めよ。（例: (-4,-4)）",
    answer: "(-4,-4)", acceptedAnswers: ["(-4,-4)", "(-4, -4)"],
    hint: "平方完成して $y = (x + 4)^2 - 4$。",
    explanation: "頂点は $(-4, -4)$。"
  },
  {
    id: "M-302", subject: "math", block: 16, unit: "二次不等式", level: "標準", type: "choice", isProof: false,
    prompt: "二次不等式 $x^2 - 16 \\le 0$ の解はどれか。",
    choices: ["-4 \\le x \\le 4", "x \\le -4, 4 \\le x", "x < 4", "-4 < x < 4"], answer: "-4 \\le x \\le 4",
    hint: "$(x + 4)(x - 4) \\le 0$。",
    explanation: "$-4 \\le x \\le 4$。"
  },
  {
    id: "M-303", subject: "math", block: 16, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "直線 $x - 3y + 6 = 0$ の $x$ 切片を求めよ。",
    answer: "-6", acceptedAnswers: ["-6"],
    hint: "$y = 0$ を代入。",
    explanation: "$x + 6 = 0$ より $x = -6$。"
  },
  {
    id: "M-304", subject: "math", block: 16, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "円 $(x + 2)^2 + (y - 5)^2 = 9$ の中心の座標を求めよ。（例: (-2,5)）",
    answer: "(-2,5)", acceptedAnswers: ["(-2,5)", "(-2, 5)"],
    hint: "$(x-a)^2 + (y-b)^2 = r^2$。",
    explanation: "中心は $(-2, 5)$。"
  },
  {
    id: "M-305", subject: "math", block: 16, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\cos 300^\\circ$ の値を求めよ。（例: 1/2）",
    answer: "1/2", acceptedAnswers: ["1/2", "0.5"],
    hint: "$300^\\circ = 360^\\circ - 60^\\circ$。",
    explanation: "$\\cos 300^\\circ = \\cos 60^\\circ = \\frac{1}{2}$。"
  },
  {
    id: "M-306", subject: "math", block: 16, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_2 8 - \\log_2 1$ の値を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$\\log_2 1 = 0$。",
    explanation: "$3 - 0 = 3$。"
  },
  {
    id: "M-307", subject: "math", block: 16, unit: "対数関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_4(x + 3) = 2$ を満たす $x$ を求めよ。",
    answer: "13", acceptedAnswers: ["13", "x=13"],
    hint: "$x + 3 = 16$。",
    explanation: "$x = 13$。"
  },
  {
    id: "M-308", subject: "math", block: 16, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "関数 $f(x) = x^3 - 3x^2 - 9x + 1$ が極大値をとるときの $x$ の値を求めよ。",
    answer: "-1", acceptedAnswers: ["-1"],
    hint: "$f'(x) = 3(x + 1)(x - 3) = 0$。",
    explanation: "$x = -1$ で極大値 $6$ をとる。"
  },
  {
    id: "M-309", subject: "math", block: 16, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 (5x^4 + 1)\\,dx$ の値を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$[x^5 + x]_0^1$。",
    explanation: "$1 + 1 = 2$。"
  },
  {
    id: "M-310", subject: "math", block: 16, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 2x - 3$ と $x$ 軸で囲まれる図形の面積を求めよ。",
    answer: "32/3", acceptedAnswers: ["32/3"],
    hint: "交点は $x = -1, 3$。",
    explanation: "$\\frac{1}{6} \\cdot 1 \\cdot (3 - (-1))^3 = \\frac{32}{3}$。"
  },
  {
    id: "M-311", subject: "math", block: 16, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "等差数列 $1, 3, 5, \\dots$ の初項から第10項までの和を求めよ。",
    answer: "100", acceptedAnswers: ["100"],
    hint: "奇数の和は $n^2$。",
    explanation: "$10^2 = 100$。"
  },
  {
    id: "M-312", subject: "math", block: 16, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{4} 2^k$ の値を求めよ。",
    answer: "30", acceptedAnswers: ["30"],
    hint: "$2 + 4 + 8 + 16$。",
    explanation: "$30$。"
  },
  {
    id: "M-313", subject: "math", block: 16, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (1, 5), \\vec{b} = (2, -1)$ のとき、$\\vec{a}\\cdot\\vec{b}$ の値を求めよ。",
    answer: "-3", acceptedAnswers: ["-3"],
    hint: "$1\\cdot 2 + 5(-1)$。",
    explanation: "$2 - 5 = -3$。"
  },
  {
    id: "M-314", subject: "math", block: 16, unit: "空間ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (-3, 0, 4)$ の大きさ $|\\vec{a}|$ を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$\\sqrt{9 + 0 + 16}$。",
    explanation: "$5$。"
  },
  {
    id: "M-315", subject: "math", block: 16, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "複素数 $z = 4 - 3i$ の絶対値 $|z|$ を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$\\sqrt{4^2 + (-3)^2}$。",
    explanation: "$5$。"
  },
  {
    id: "M-316", subject: "math", block: 16, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{n\\to\\infty} \\frac{8n - 3}{4n + 2}$ の値を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "最高次の係数比 $\\frac{8}{4}$。",
    explanation: "$2$。"
  },
  {
    id: "M-317", subject: "math", block: 16, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = e^{x/2}$ の導関数 $f'(0)$ を求めよ。（例: 1/2）",
    answer: "1/2", acceptedAnswers: ["1/2", "0.5"],
    hint: "$f'(x) = \\frac{1}{2}e^{x/2}$。",
    explanation: "$\\frac{1}{2}$。"
  },
  {
    id: "M-318", subject: "math", block: 16, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 (x^2 + 2x)\\,dx$ の値を求めよ。",
    answer: "4/3", acceptedAnswers: ["4/3"],
    hint: "$\\left[\\frac{x^3}{3} + x^2\\right]_0^1$。",
    explanation: "$\\frac{1}{3} + 1 = \\frac{4}{3}$。"
  },
  {
    id: "M-319", subject: "math", block: 16, unit: "二次曲線", level: "標準", type: "fill", isProof: false,
    prompt: "楕円 $\\frac{x^2}{9} + \\frac{y^2}{1} = 1$ の焦点の $x$ 座標を正の値で求めよ。（例: 2sqrt(2)）",
    answer: "2sqrt(2)", acceptedAnswers: ["2sqrt(2)", "2\\sqrt{2}", "2√2"],
    hint: "$\\sqrt{9 - 1}$。",
    explanation: "$\\sqrt{8} = 2\\sqrt{2}$。"
  },
  {
    id: "M-320", subject: "math", block: 16, unit: "確率分布", level: "標準", type: "fill", isProof: false,
    prompt: "二項分布 $B(12, \\frac{1}{2})$ に従う確率変数 $X$ の期待値 $E(X)$ を求めよ。",
    answer: "6", acceptedAnswers: ["6"],
    hint: "$np$。",
    explanation: "$12 \\cdot \\frac{1}{2} = 6$。"
  }
);
