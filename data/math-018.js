window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-341", subject: "math", block: 18, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 14x + 45$ の頂点の座標を求めよ。（例: (7,-4)）",
    answer: "(7,-4)", acceptedAnswers: ["(7,-4)", "(7, -4)"],
    hint: "平方完成して $y = (x - 7)^2 - 4$。",
    explanation: "頂点は $(7, -4)$。"
  },
  {
    id: "M-342", subject: "math", block: 18, unit: "二次不等式", level: "標準", type: "choice", isProof: false,
    prompt: "二次不等式 $x^2 - 9x + 20 \\le 0$ の解はどれか。",
    choices: ["4 \\le x \\le 5", "x \\le 4, 5 \\le x", "-5 \\le x \\le -4", "x < 4, x > 5"], answer: "4 \\le x \\le 5",
    hint: "$(x - 4)(x - 5) \\le 0$。",
    explanation: "$4 \\le x \\le 5$。"
  },
  {
    id: "M-343", subject: "math", block: 18, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "直線 $6x - 3y + 12 = 0$ の傾きを求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$y = 2x + 4$。",
    explanation: "傾きは $2$。"
  },
  {
    id: "M-344", subject: "math", block: 18, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "円 $(x + 7)^2 + (y - 2)^2 = 36$ の半径を求めよ。",
    answer: "6", acceptedAnswers: ["6"],
    hint: "$r^2 = 36$。",
    explanation: "半径は $6$。"
  },
  {
    id: "M-345", subject: "math", block: 18, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\cos 150^\\circ$ の値を求めよ。（例: -sqrt(3)/2）",
    answer: "-sqrt(3)/2", acceptedAnswers: ["-sqrt(3)/2", "-\\sqrt{3}/2", "-√3/2"],
    hint: "$150^\\circ = 180^\\circ - 30^\\circ$。",
    explanation: "$\\cos 150^\\circ = -\\cos 30^\\circ = -\\frac{\\sqrt{3}}{2}$。"
  },
  {
    id: "M-346", subject: "math", block: 18, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_2 128 - \\log_2 16$ の値を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$7 - 4$。",
    explanation: "$\\log_2(128/16) = \\log_2 8 = 3$。"
  },
  {
    id: "M-347", subject: "math", block: 18, unit: "対数関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_5(x + 20) = 2$ を満たす $x$ を求めよ。",
    answer: "5", acceptedAnswers: ["5", "x=5"],
    hint: "$x + 20 = 25$。",
    explanation: "$x = 5$。"
  },
  {
    id: "M-348", subject: "math", block: 18, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "関数 $f(x) = x^3 - 12x^2 + 36x$ が極大値をとるときの $x$ の値を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$f'(x) = 3(x - 2)(x - 6) = 0$。",
    explanation: "$x = 2$ で極大値 $32$ をとる。"
  },
  {
    id: "M-349", subject: "math", block: 18, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^3 (x^2 - 3x + 2)\\,dx$ の値を求めよ。",
    answer: "3/2", acceptedAnswers: ["3/2", "1.5"],
    hint: "$\\left[\\frac{x^3}{3} - \\frac{3}{2}x^2 + 2x\\right]_0^3$。",
    explanation: "$9 - \\frac{27}{2} + 6 = \\frac{3}{2}$。"
  },
  {
    id: "M-350", subject: "math", block: 18, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 7x + 10$ と $x$ 軸で囲まれる図形の面積を求めよ。",
    answer: "9/2", acceptedAnswers: ["9/2", "4.5"],
    hint: "交点は $x = 2, 5$。",
    explanation: "$\\frac{1}{6} \\cdot 1 \\cdot (5 - 2)^3 = \\frac{9}{2}$。"
  },
  {
    id: "M-351", subject: "math", block: 18, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "等比数列 $2, 6, 18, \\dots$ の第4項を求めよ。",
    answer: "54", acceptedAnswers: ["54"],
    hint: "初項 $2$、公比 $3$。",
    explanation: "$2 \\cdot 3^3 = 54$。"
  },
  {
    id: "M-352", subject: "math", block: 18, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{6} (2k)$ の値を求めよ。",
    answer: "42", acceptedAnswers: ["42"],
    hint: "$2 \\cdot 21$。",
    explanation: "$42$。"
  },
  {
    id: "M-353", subject: "math", block: 18, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (4, 3), \\vec{b} = (2, -1)$ のとき、$\\vec{a}\\cdot\\vec{b}$ の値を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$4\\cdot 2 + 3(-1)$。",
    explanation: "$8 - 3 = 5$。"
  },
  {
    id: "M-354", subject: "math", block: 18, unit: "空間ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (0, 0, 7)$ の大きさ $|\\vec{a}|$ を求めよ。",
    answer: "7", acceptedAnswers: ["7"],
    hint: "$\\sqrt{0 + 0 + 49}$。",
    explanation: "$7$。"
  },
  {
    id: "M-355", subject: "math", block: 18, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "複素数 $z = -5 + 12i$ の絶対値 $|z|$ を求めよ。",
    answer: "13", acceptedAnswers: ["13"],
    hint: "$\\sqrt{(-5)^2 + 12^2}$。",
    explanation: "$\\sqrt{25 + 144} = 13$。"
  },
  {
    id: "M-356", subject: "math", block: 18, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{n\\to\\infty} \\frac{10n - 3}{5n + 1}$ の値を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "最高次の係数比 $\\frac{10}{5}$。",
    explanation: "$2$。"
  },
  {
    id: "M-357", subject: "math", block: 18, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = e^{-2x}$ の導関数 $f'(0)$ を求めよ。",
    answer: "-2", acceptedAnswers: ["-2"],
    hint: "$f'(x) = -2e^{-2x}$。",
    explanation: "$-2$。"
  },
  {
    id: "M-358", subject: "math", block: 18, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 (x + 2)\\,dx$ の値を求めよ。",
    answer: "5/2", acceptedAnswers: ["5/2", "2.5"],
    hint: "$\\left[\\frac{x^2}{2} + 2x\\right]_0^1$。",
    explanation: "$\\frac{1}{2} + 2 = \\frac{5}{2}$。"
  },
  {
    id: "M-359", subject: "math", block: 18, unit: "二次曲線", level: "標準", type: "fill", isProof: false,
    prompt: "楕円 $\\frac{x^2}{49} + \\frac{y^2}{25} = 1$ の長軸の長さを求めよ。",
    answer: "14", acceptedAnswers: ["14"],
    hint: "$a = 7$ なので $2a = 14$。",
    explanation: "$14$。"
  },
  {
    id: "M-360", subject: "math", block: 18, unit: "確率分布", level: "標準", type: "fill", isProof: false,
    prompt: "二項分布 $B(24, \\frac{1}{6})$ に従う確率変数 $X$ の期待値 $E(X)$ を求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "$np$。",
    explanation: "$24 \\cdot \\frac{1}{6} = 4$。"
  }
);
