window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-221", subject: "math", block: 12, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = -2x^2 + 4x + 1$ の頂点の $y$ 座標を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "平方完成して $y = -2(x - 1)^2 + 3$。",
    explanation: "頂点は $(1, 3)$ なので $y$ 座標は $3$。"
  },
  {
    id: "M-222", subject: "math", block: 12, unit: "二次不等式", level: "標準", type: "choice", isProof: false,
    prompt: "二次不等式 $x^2 - 5x + 6 > 0$ の解はどれか。",
    choices: ["x < 2, 3 < x", "2 < x < 3", "x < -3, -2 < x", "x > 3"], answer: "x < 2, 3 < x",
    hint: "$(x - 2)(x - 3) > 0$。",
    explanation: "$x < 2$ または $3 < x$。"
  },
  {
    id: "M-223", subject: "math", block: 12, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "2点 $A(2, -1), B(6, 7)$ を結ぶ線分 $AB$ の傾きを求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$\\frac{7 - (-1)}{6 - 2}$。",
    explanation: "$\\frac{8}{4} = 2$。"
  },
  {
    id: "M-224", subject: "math", block: 12, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "円 $(x - 4)^2 + (y + 2)^2 = 25$ の中心の座標を求めよ。（例: (4,-2)）",
    answer: "(4,-2)", acceptedAnswers: ["(4,-2)", "(4, -2)"],
    hint: "$(x-a)^2 + (y-b)^2 = r^2$。",
    explanation: "中心は $(4, -2)$。"
  },
  {
    id: "M-225", subject: "math", block: 12, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\cos 225^\\circ$ の値を求めよ。（例: -sqrt(2)/2）",
    answer: "-sqrt(2)/2", acceptedAnswers: ["-sqrt(2)/2", "-\\sqrt{2}/2", "-√2/2"],
    hint: "$225^\\circ = 180^\\circ + 45^\\circ$。",
    explanation: "$\\cos 225^\\circ = -\\cos 45^\\circ = -\\frac{\\sqrt{2}}{2}$。"
  },
  {
    id: "M-226", subject: "math", block: 12, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_3 81$ の値を求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "$81 = 3^4$。",
    explanation: "$\\log_3 3^4 = 4$。"
  },
  {
    id: "M-227", subject: "math", block: 12, unit: "対数関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_2(3x - 1) = 3$ を満たす $x$ を求めよ。",
    answer: "3", acceptedAnswers: ["3", "x=3"],
    hint: "$3x - 1 = 8$。",
    explanation: "$3x = 9$ より $x = 3$。"
  },
  {
    id: "M-228", subject: "math", block: 12, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "関数 $f(x) = x^3 - 3x^2 - 9x$ が極大値をとるときの $x$ の値を求めよ。",
    answer: "-1", acceptedAnswers: ["-1"],
    hint: "$f'(x) = 3(x + 1)(x - 3) = 0$。",
    explanation: "$x = -1$ で極大値 $5$ をとる。"
  },
  {
    id: "M-229", subject: "math", block: 12, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^2 3x^2\\,dx$ の値を求めよ。",
    answer: "8", acceptedAnswers: ["8"],
    hint: "$[x^3]_0^2$。",
    explanation: "$2^3 - 0^3 = 8$。"
  },
  {
    id: "M-230", subject: "math", block: 12, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 5x + 4$ と $x$ 軸で囲まれる図形の面積を求めよ。",
    answer: "9/2", acceptedAnswers: ["9/2", "4.5"],
    hint: "交点は $x = 1, 4$。",
    explanation: "$\\frac{1}{6} \\cdot 1 \\cdot (4 - 1)^3 = \\frac{9}{2}$。"
  },
  {
    id: "M-231", subject: "math", block: 12, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "等比数列 $5, 15, 45, \\dots$ の第3項を求めよ。",
    answer: "45", acceptedAnswers: ["45"],
    hint: "初項 $5$、公比 $3$。",
    explanation: "$5 \\cdot 3^2 = 45$。"
  },
  {
    id: "M-232", subject: "math", block: 12, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{5} (k + 2)$ の値を求めよ。",
    answer: "25", acceptedAnswers: ["25"],
    hint: "$\\sum k + 2 \\cdot 5$。",
    explanation: "$15 + 10 = 25$。"
  },
  {
    id: "M-233", subject: "math", block: 12, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (-1, 3), \\vec{b} = (2, 1)$ のとき、$\\vec{a}\\cdot\\vec{b}$ の値を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "$(-1)\\cdot 2 + 3\\cdot 1$。",
    explanation: "$-2 + 3 = 1$。"
  },
  {
    id: "M-234", subject: "math", block: 12, unit: "空間ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (2, 2, 1)$ の大きさ $|\\vec{a}|$ を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$\\sqrt{4 + 4 + 1}$。",
    explanation: "$\\sqrt{9} = 3$。"
  },
  {
    id: "M-235", subject: "math", block: 12, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "複素数 $z = -4$ の絶対値 $|z|$ を求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "$|-4|$。",
    explanation: "$|z| = 4$。"
  },
  {
    id: "M-236", subject: "math", block: 12, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{n\\to\\infty} \\frac{5n^2 + 2}{n^2 + 1}$ の値を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "最高次の係数比 $\\frac{5}{1}$。",
    explanation: "$5$。"
  },
  {
    id: "M-237", subject: "math", block: 12, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = \\sin(2x)$ の導関数 $f'(0)$ を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$f'(x) = 2\\cos(2x)$。",
    explanation: "$2\\cos 0 = 2$。"
  },
  {
    id: "M-238", subject: "math", block: 12, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 2x\\,dx$ の値を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "$[x^2]_0^1$。",
    explanation: "$1 - 0 = 1$。"
  },
  {
    id: "M-239", subject: "math", block: 12, unit: "二次曲線", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y^2 = 12x$ の焦点の $x$ 座標を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$4p = 12 \\Rightarrow p = 3$。",
    explanation: "$3$。"
  },
  {
    id: "M-240", subject: "math", block: 12, unit: "確率分布", level: "標準", type: "fill", isProof: false,
    prompt: "二項分布 $B(15, \\frac{1}{5})$ に従う確率変数 $X$ の期待値 $E(X)$ を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$np$。",
    explanation: "$15 \\cdot \\frac{1}{5} = 3$。"
  }
);
