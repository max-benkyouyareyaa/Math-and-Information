window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-181", subject: "math", block: 10, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = 2x^2 - 8x + 9$ の頂点の座標を求めよ。（例: (2,1)）",
    answer: "(2,1)", acceptedAnswers: ["(2,1)", "(2, 1)"],
    hint: "平方完成して $y = 2(x - 2)^2 + 1$。",
    explanation: "頂点は $(2, 1)$。"
  },
  {
    id: "M-182", subject: "math", block: 10, unit: "二次不等式", level: "標準", type: "choice", isProof: false,
    prompt: "二次不等式 $x^2 - 6x + 8 < 0$ の解はどれか。",
    choices: ["2 < x < 4", "x < 2, 4 < x", "-4 < x < -2", "x > 4"], answer: "2 < x < 4",
    hint: "$(x - 2)(x - 4) < 0$。",
    explanation: "放物線が $x$ 軸より下にある範囲は $2 < x < 4$。"
  },
  {
    id: "M-183", subject: "math", block: 10, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "直線 $x + 2y - 4 = 0$ の傾きを求めよ。（例: -1/2）",
    answer: "-1/2", acceptedAnswers: ["-1/2", "-0.5"],
    hint: "$y = -\\frac{1}{2}x + 2$。",
    explanation: "傾きは $-\\frac{1}{2}$。"
  },
  {
    id: "M-184", subject: "math", block: 10, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "円 $(x + 3)^2 + (y - 1)^2 = 4$ の半径を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$r^2 = 4$。",
    explanation: "半径は $2$。"
  },
  {
    id: "M-185", subject: "math", block: 10, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\cos 120^\\circ + \\sin 210^\\circ$ の値を求めよ。",
    answer: "-1", acceptedAnswers: ["-1"],
    hint: "$\\cos 120^\\circ = -\\frac{1}{2}$, $\\sin 210^\\circ = -\\frac{1}{2}$。",
    explanation: "$-\\frac{1}{2} + \\left(-\\frac{1}{2}\\right) = -1$。"
  },
  {
    id: "M-186", subject: "math", block: 10, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_4 64$ の値を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$64 = 4^3$。",
    explanation: "$\\log_4 4^3 = 3$。"
  },
  {
    id: "M-187", subject: "math", block: 10, unit: "対数関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_5(2x + 1) = 1$ を満たす $x$ を求めよ。",
    answer: "2", acceptedAnswers: ["2", "x=2"],
    hint: "$2x + 1 = 5$。",
    explanation: "$2x = 4$ より $x = 2$。"
  },
  {
    id: "M-188", subject: "math", block: 10, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "関数 $f(x) = x^3 - 3x^2 - 9x + 5$ が極小値をとるときの $x$ の値を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$f'(x) = 3(x + 1)(x - 3) = 0$。",
    explanation: "$x = 3$ で極小値 $-22$ をとる。"
  },
  {
    id: "M-189", subject: "math", block: 10, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^2 (x^2 + 1)\\,dx$ の値を求めよ。",
    answer: "14/3", acceptedAnswers: ["14/3"],
    hint: "$\\left[\\frac{x^3}{3} + x\\right]_0^2$。",
    explanation: "$\\frac{8}{3} + 2 = \\frac{14}{3}$。"
  },
  {
    id: "M-190", subject: "math", block: 10, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 4x$ と $x$ 軸で囲まれる図形の面積を求めよ。",
    answer: "32/3", acceptedAnswers: ["32/3"],
    hint: "交点は $x = 0, 4$。",
    explanation: "$\\frac{1}{6} \\cdot 1 \\cdot 4^3 = \\frac{32}{3}$。"
  },
  {
    id: "M-191", subject: "math", block: 10, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "等比数列 $3, 6, 12, \\dots$ の初項から第4項までの和を求めよ。",
    answer: "45", acceptedAnswers: ["45"],
    hint: "$3 + 6 + 12 + 24$。",
    explanation: "$3(2^4 - 1)/(2 - 1) = 45$。"
  },
  {
    id: "M-192", subject: "math", block: 10, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{8} 1$ の値を求めよ。",
    answer: "8", acceptedAnswers: ["8"],
    hint: "$1$ を $8$ 回足す。",
    explanation: "$1 \\cdot 8 = 8$。"
  },
  {
    id: "M-193", subject: "math", block: 10, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (-2, 3), \\vec{b} = (3, 2)$ のとき、$\\vec{a}\\cdot\\vec{b}$ の値を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$(-2)\\cdot 3 + 3\\cdot 2$。",
    explanation: "$-6 + 6 = 0$（垂直）。"
  },
  {
    id: "M-194", subject: "math", block: 10, unit: "空間ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (3, 0, 4)$ の大きさ $|\\vec{a}|$ を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$\\sqrt{9 + 0 + 16}$。",
    explanation: "$\\sqrt{25} = 5$。"
  },
  {
    id: "M-195", subject: "math", block: 10, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "複素数 $z = 3 + 4i$ の共役な複素数 $\\bar{z}$ を書け。（例: 3-4i）",
    answer: "3-4i", acceptedAnswers: ["3-4i"],
    hint: "虚部の符号を変える。",
    explanation: "$\\bar{z} = 3 - 4i$。"
  },
  {
    id: "M-196", subject: "math", block: 10, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{n\\to\\infty} \\frac{4n^2 - n}{2n^2 + 3}$ の値を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "最高次の係数比 $\\frac{4}{2}$。",
    explanation: "$2$。"
  },
  {
    id: "M-197", subject: "math", block: 10, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = e^{-x}$ の導関数 $f'(0)$ を求めよ。",
    answer: "-1", acceptedAnswers: ["-1"],
    hint: "$f'(x) = -e^{-x}$。",
    explanation: "$-e^0 = -1$。"
  },
  {
    id: "M-198", subject: "math", block: 10, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^2 \\frac{1}{x + 2}\\,dx$ の値を求めよ。（例: log2）",
    answer: "log2", acceptedAnswers: ["log2", "ln2", "\\log 2"],
    hint: "$[\\log|x+2|]_0^2$。",
    explanation: "$\\log 4 - \\log 2 = \\log 2$。"
  },
  {
    id: "M-199", subject: "math", block: 10, unit: "二次曲線", level: "標準", type: "fill", isProof: false,
    prompt: "双曲線 $\\frac{x^2}{16} - \\frac{y^2}{9} = 1$ の焦点の $x$ 座標を正の値で求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$\\sqrt{16 + 9}$。",
    explanation: "$\\sqrt{25} = 5$。"
  },
  {
    id: "M-200", subject: "math", block: 10, unit: "確率分布", level: "標準", type: "fill", isProof: false,
    prompt: "二項分布 $B(9, \\frac{1}{3})$ に従う確率変数 $X$ の分散 $V(X)$ を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$np(1-p)$。",
    explanation: "$9 \\cdot \\frac{1}{3} \\cdot \\frac{2}{3} = 2$。"
  }
);
