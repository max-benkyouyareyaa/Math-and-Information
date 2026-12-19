window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-481", subject: "math", block: 25, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 20x + 96$ の頂点の座標を求めよ。（例: (10,-4)）",
    answer: "(10,-4)", acceptedAnswers: ["(10,-4)", "(10, -4)"],
    hint: "平方完成して $y = (x - 10)^2 - 4$。",
    explanation: "頂点は $(10, -4)$。"
  },
  {
    id: "M-482", subject: "math", block: 25, unit: "二次不等式", level: "標準", type: "choice", isProof: false,
    prompt: "二次不等式 $x^2 - 15x + 54 > 0$ の解はどれか。",
    choices: ["x < 6, 9 < x", "6 < x < 9", "x < -9, -6 < x", "x > 9"], answer: "x < 6, 9 < x",
    hint: "$(x - 6)(x - 9) > 0$。",
    explanation: "$x < 6$ または $9 < x$。"
  },
  {
    id: "M-483", subject: "math", block: 25, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "直線 $8x + 4y - 32 = 0$ の $y$ 切片を求めよ。",
    answer: "8", acceptedAnswers: ["8"],
    hint: "$x = 0$ を代入。",
    explanation: "$4y = 32$ より $y = 8$。"
  },
  {
    id: "M-484", subject: "math", block: 25, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "円 $(x - 9)^2 + (y + 2)^2 = 144$ の半径を求めよ。",
    answer: "12", acceptedAnswers: ["12"],
    hint: "$r^2 = 144$。",
    explanation: "半径は $12$。"
  },
  {
    id: "M-485", subject: "math", block: 25, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sin 330^\\circ$ の値を求めよ。（例: -1/2）",
    answer: "-1/2", acceptedAnswers: ["-1/2", "-0.5"],
    hint: "$330^\\circ = 360^\\circ - 30^\\circ$。",
    explanation: "$\\sin 330^\\circ = -\\sin 30^\\circ = -\\frac{1}{2}$。"
  },
  {
    id: "M-486", subject: "math", block: 25, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_4 64 + \\log_4 16$ の値を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$3 + 2$。",
    explanation: "$\\log_4(64 \\cdot 16) = 5$。"
  },
  {
    id: "M-487", subject: "math", block: 25, unit: "対数関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_2(4x - 8) = 4$ を満たす $x$ を求めよ。",
    answer: "6", acceptedAnswers: ["6", "x=6"],
    hint: "$4x - 8 = 16$。",
    explanation: "$4x = 24$ より $x = 6$。"
  },
  {
    id: "M-488", subject: "math", block: 25, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "関数 $f(x) = x^3 - 24x^2 + 180x$ が極大値をとるときの $x$ の値を求めよ。",
    answer: "6", acceptedAnswers: ["6"],
    hint: "$f'(x) = 3(x - 6)(x - 10) = 0$。",
    explanation: "$x = 6$ で極大値 $432$ をとる。"
  },
  {
    id: "M-489", subject: "math", block: 25, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 (8x^7 + 4x^3)\\,dx$ の値を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$[x^8 + x^4]_0^1$。",
    explanation: "$1 + 1 = 2$。"
  },
  {
    id: "M-490", subject: "math", block: 25, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = -x^2 + 36$ と $x$ 軸で囲まれる図形の面積を求めよ。",
    answer: "288", acceptedAnswers: ["288"],
    hint: "交点は $x = \\pm 6$。",
    explanation: "$\\frac{1}{6} \\cdot 1 \\cdot 12^3 = 288$。"
  },
  {
    id: "M-491", subject: "math", block: 25, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "等差数列 $9, 16, 23, \\dots$ の第5項を求めよ。",
    answer: "37", acceptedAnswers: ["37"],
    hint: "初項 $9$、公差 $7$。",
    explanation: "$9 + 4 \\cdot 7 = 37$。"
  },
  {
    id: "M-492", subject: "math", block: 25, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{14} 1$ の値を求めよ。",
    answer: "14", acceptedAnswers: ["14"],
    hint: "$1$ を $14$ 回足す。",
    explanation: "$14$。"
  },
  {
    id: "M-493", subject: "math", block: 25, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (5, -5), \\vec{b} = (4, 4)$ のとき、$\\vec{a}\\cdot\\vec{b}$ の値を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$5\\cdot 4 + (-5)\\cdot 4$。",
    explanation: "$0$（垂直）。"
  },
  {
    id: "M-494", subject: "math", block: 25, unit: "空間ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (6, 0, -8)$ の大きさ $|\\vec{a}|$ を求めよ。",
    answer: "10", acceptedAnswers: ["10"],
    hint: "$\\sqrt{36 + 0 + 64}$。",
    explanation: "$10$。"
  },
  {
    id: "M-495", subject: "math", block: 25, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "複素数 $z = -12i$ の絶対値 $|z|$ を求めよ。",
    answer: "12", acceptedAnswers: ["12"],
    hint: "$|-12i| = 12$。",
    explanation: "$12$。"
  },
  {
    id: "M-496", subject: "math", block: 25, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{n\\to\\infty} \\frac{24n + 5}{8n - 3}$ の値を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "最高次の係数比 $\\frac{24}{8}$。",
    explanation: "$3$。"
  },
  {
    id: "M-497", subject: "math", block: 25, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = \\sin(7x)$ の導関数 $f'(0)$ を求めよ。",
    answer: "7", acceptedAnswers: ["7"],
    hint: "$f'(x) = 7\\cos(7x)$。",
    explanation: "$7$。"
  },
  {
    id: "M-498", subject: "math", block: 25, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 (8x + 1)\\,dx$ の値を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$[4x^2 + x]_0^1$。",
    explanation: "$4 + 1 = 5$。"
  },
  {
    id: "M-499", subject: "math", block: 25, unit: "二次曲線", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y^2 = 32x$ の焦点の $x$ 座標を求めよ。",
    answer: "8", acceptedAnswers: ["8"],
    hint: "$4p = 32 \\Rightarrow p = 8$。",
    explanation: "$8$。"
  },
  {
    id: "M-500", subject: "math", block: 25, unit: "確率分布", level: "標準", type: "fill", isProof: false,
    prompt: "二項分布 $B(40, \\frac{1}{8})$ に従う確率変数 $X$ の期待値 $E(X)$ を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$np$。",
    explanation: "$40 \\cdot \\frac{1}{8} = 5$。"
  }
);
