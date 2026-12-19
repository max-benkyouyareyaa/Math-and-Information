window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-501", subject: "math", block: 26, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 + 16x + 60$ の頂点の座標を求めよ。（例: (-8,-4)）",
    answer: "(-8,-4)", acceptedAnswers: ["(-8,-4)", "(-8, -4)"],
    hint: "平方完成して $y = (x + 8)^2 - 4$。",
    explanation: "頂点は $(-8, -4)$。"
  },
  {
    id: "M-502", subject: "math", block: 26, unit: "二次不等式", level: "標準", type: "choice", isProof: false,
    prompt: "二次不等式 $x^2 - 16x + 63 \\le 0$ の解はどれか。",
    choices: ["7 \\le x \\le 9", "x \\le 7, 9 \\le x", "-9 \\le x \\le -7", "x < 7, x > 9"], answer: "7 \\le x \\le 9",
    hint: "$(x - 7)(x - 9) \\le 0$。",
    explanation: "$7 \\le x \\le 9$。"
  },
  {
    id: "M-503", subject: "math", block: 26, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "直線 $9x - 3y + 27 = 0$ の $x$ 切片を求めよ。",
    answer: "-3", acceptedAnswers: ["-3"],
    hint: "$y = 0$ を代入。",
    explanation: "$9x + 27 = 0$ より $x = -3$。"
  },
  {
    id: "M-504", subject: "math", block: 26, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "円 $(x + 10)^2 + (y - 3)^2 = 169$ の半径を求めよ。",
    answer: "13", acceptedAnswers: ["13"],
    hint: "$r^2 = 169$。",
    explanation: "半径は $13$。"
  },
  {
    id: "M-505", subject: "math", block: 26, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\cos 330^\\circ$ の値を求めよ。（例: sqrt(3)/2）",
    answer: "sqrt(3)/2", acceptedAnswers: ["sqrt(3)/2", "\\sqrt{3}/2", "√3/2"],
    hint: "$330^\\circ = 360^\\circ - 30^\\circ$。",
    explanation: "$\\cos 330^\\circ = \\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$。"
  },
  {
    id: "M-506", subject: "math", block: 26, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_2 2048 - \\log_2 256$ の値を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$11 - 8$。",
    explanation: "$\\log_2(2048/256) = \\log_2 8 = 3$。"
  },
  {
    id: "M-507", subject: "math", block: 26, unit: "対数関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_3(2x + 1) = 4$ を満たす $x$ を求めよ。",
    answer: "40", acceptedAnswers: ["40", "x=40"],
    hint: "$2x + 1 = 81$。",
    explanation: "$2x = 80$ より $x = 40$。"
  },
  {
    id: "M-508", subject: "math", block: 26, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "関数 $f(x) = x^3 - 27x^2 + 216x$ が極小値をとるときの $x$ の値を求めよ。",
    answer: "12", acceptedAnswers: ["12"],
    hint: "$f'(x) = 3(x - 6)(x - 12) = 0$。",
    explanation: "$x = 12$ で極小値 $864$ をとる。"
  },
  {
    id: "M-509", subject: "math", block: 26, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^2 (3x^2 - 12x + 12)\\,dx$ の値を求めよ。",
    answer: "8", acceptedAnswers: ["8"],
    hint: "$[x^3 - 6x^2 + 12x]_0^2$。",
    explanation: "$(8 - 24 + 24) - 0 = 8$。"
  },
  {
    id: "M-510", subject: "math", block: 26, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 14x + 45$ と $x$ 軸で囲まれる図形の面積を求めよ。",
    answer: "32/3", acceptedAnswers: ["32/3"],
    hint: "交点は $x = 5, 9$。",
    explanation: "$\\frac{1}{6} \\cdot 1 \\cdot (9 - 5)^3 = \\frac{32}{3}$。"
  },
  {
    id: "M-511", subject: "math", block: 26, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "等比数列 $4, 12, 36, \\dots$ の第3項を求めよ。",
    answer: "36", acceptedAnswers: ["36"],
    hint: "初項 $4$、公比 $3$。",
    explanation: "$4 \\cdot 3^2 = 36$。"
  },
  {
    id: "M-512", subject: "math", block: 26, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{15} 1$ の値を求めよ。",
    answer: "15", acceptedAnswers: ["15"],
    hint: "$1$ を $15$ 回足す。",
    explanation: "$15$。"
  },
  {
    id: "M-513", subject: "math", block: 26, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (8, -3), \\vec{b} = (3, 8)$ のとき、$\\vec{a}\\cdot\\vec{b}$ の値を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$8\\cdot 3 + (-3)\\cdot 8$。",
    explanation: "$0$（垂直）。"
  },
  {
    id: "M-514", subject: "math", block: 26, unit: "空間ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (4, 8, -8)$ の大きさ $|\\vec{a}|$ を求めよ。",
    answer: "12", acceptedAnswers: ["12"],
    hint: "$\\sqrt{16 + 64 + 64}$。",
    explanation: "$\\sqrt{144} = 12$。"
  },
  {
    id: "M-515", subject: "math", block: 26, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "複素数 $z = -12 + 5i$ の絶対値 $|z|$ を求めよ。",
    answer: "13", acceptedAnswers: ["13"],
    hint: "$\\sqrt{144 + 25}$。",
    explanation: "$13$。"
  },
  {
    id: "M-516", subject: "math", block: 26, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{n\\to\\infty} \\frac{28n - 9}{7n + 2}$ の値を求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "最高次の係数比 $\\frac{28}{7}$。",
    explanation: "$4$。"
  },
  {
    id: "M-517", subject: "math", block: 26, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = e^{-5x}$ の導関数 $f'(0)$ を求めよ。",
    answer: "-5", acceptedAnswers: ["-5"],
    hint: "$f'(x) = -5e^{-5x}$。",
    explanation: "$-5$。"
  },
  {
    id: "M-518", subject: "math", block: 26, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 (9x + 1)\\,dx$ の値を求めよ。",
    answer: "11/2", acceptedAnswers: ["11/2", "5.5"],
    hint: "$\\left[\\frac{9}{2}x^2 + x\\right]_0^1$。",
    explanation: "$\\frac{9}{2} + 1 = \\frac{11}{2}$。"
  },
  {
    id: "M-519", subject: "math", block: 26, unit: "二次曲線", level: "標準", type: "fill", isProof: false,
    prompt: "楕円 $\\frac{x^2}{225} + \\frac{y^2}{144} = 1$ の焦点の $x$ 座標を正の値で求めよ。",
    answer: "9", acceptedAnswers: ["9"],
    hint: "$\\sqrt{225 - 144}$。",
    explanation: "$\\sqrt{81} = 9$。"
  },
  {
    id: "M-520", subject: "math", block: 26, unit: "確率分布", level: "標準", type: "fill", isProof: false,
    prompt: "二項分布 $B(42, \\frac{1}{7})$ に従う確率変数 $X$ の期待値 $E(X)$ を求めよ。",
    answer: "6", acceptedAnswers: ["6"],
    hint: "$np$。",
    explanation: "$42 \\cdot \\frac{1}{7} = 6$。"
  }
);
