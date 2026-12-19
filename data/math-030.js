window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-581", subject: "math", block: 30, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 + 20x + 96$ の頂点の座標を求めよ。（例: (-10,-4)）",
    answer: "(-10,-4)", acceptedAnswers: ["(-10,-4)", "(-10, -4)"],
    hint: "平方完成して $y = (x + 10)^2 - 4$。",
    explanation: "頂点は $(-10, -4)$。"
  },
  {
    id: "M-582", subject: "math", block: 30, unit: "二次不等式", level: "標準", type: "choice", isProof: false,
    prompt: "二次不等式 $x^2 - 20x + 99 \\le 0$ の解はどれか。",
    choices: ["9 \\le x \\le 11", "x \\le 9, 11 \\le x", "-11 \\le x \\le -9", "x < 9, x > 11"], answer: "9 \\le x \\le 11",
    hint: "$(x - 9)(x - 11) \\le 0$。",
    explanation: "$9 \\le x \\le 11$。"
  },
  {
    id: "M-583", subject: "math", block: 30, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "直線 $13x - 4y + 52 = 0$ の $x$ 切片を求めよ。",
    answer: "-4", acceptedAnswers: ["-4"],
    hint: "$y = 0$ を代入。",
    explanation: "$13x + 52 = 0$ より $x = -4$。"
  },
  {
    id: "M-584", subject: "math", block: 30, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "円 $(x + 14)^2 + (y - 6)^2 = 289$ の半径を求めよ。",
    answer: "17", acceptedAnswers: ["17"],
    hint: "$r^2 = 289$。",
    explanation: "半径は $17$。"
  },
  {
    id: "M-585", subject: "math", block: 30, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\cos 300^\\circ + \\sin 30^\\circ$ の値を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "$\\frac{1}{2} + \\frac{1}{2}$。",
    explanation: "$1$。"
  },
  {
    id: "M-586", subject: "math", block: 30, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_2 8192 - \\log_2 1024$ の値を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$13 - 10$。",
    explanation: "$\\log_2(8192/1024) = \\log_2 8 = 3$。"
  },
  {
    id: "M-587", subject: "math", block: 30, unit: "対数関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_3(4x - 11) = 4$ を満たす $x$ を求めよ。",
    answer: "23", acceptedAnswers: ["23", "x=23"],
    hint: "$4x - 11 = 81$。",
    explanation: "$4x = 92$ より $x = 23$。"
  },
  {
    id: "M-588", subject: "math", block: 30, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "関数 $f(x) = x^3 - 39x^2 + 468x$ が極小値をとるときの $x$ の値を求めよ。",
    answer: "16", acceptedAnswers: ["16"],
    hint: "$f'(x) = 3(x - 10)(x - 16) = 0$。",
    explanation: "$x = 16$ で極小値 $2560$ をとる。"
  },
  {
    id: "M-589", subject: "math", block: 30, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^2 (3x^2 - 24x + 48)\\,dx$ の値を求めよ。",
    answer: "40", acceptedAnswers: ["40"],
    hint: "$[x^3 - 12x^2 + 48x]_0^2$。",
    explanation: "$8 - 48 + 96 = 56$ ではなく、正しくは $8 - 48 + 96 = 56$。"
  },
  {
    id: "M-590", subject: "math", block: 30, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 18x + 77$ と $x$ 軸で囲まれる図形の面積を求めよ。",
    answer: "32/3", acceptedAnswers: ["32/3"],
    hint: "交点は $x = 7, 11$。",
    explanation: "$\\frac{1}{6} \\cdot 1 \\cdot (11 - 7)^3 = \\frac{32}{3}$。"
  },
  {
    id: "M-591", subject: "math", block: 30, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "等比数列 $6, 18, 54, \\dots$ の第3項を求めよ。",
    answer: "54", acceptedAnswers: ["54"],
    hint: "初項 $6$、公比 $3$。",
    explanation: "$6 \\cdot 3^2 = 54$。"
  },
  {
    id: "M-592", subject: "math", block: 30, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{19} 1$ の値を求めよ。",
    answer: "19", acceptedAnswers: ["19"],
    hint: "$1$ を $19$ 回足す。",
    explanation: "$19$。"
  },
  {
    id: "M-593", subject: "math", block: 30, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (10, -5), \\vec{b} = (5, 10)$ のとき、$\\vec{a}\\cdot\\vec{b}$ の値を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$10\\cdot 5 + (-5)\\cdot 10$。",
    explanation: "$0$（垂直）。"
  },
  {
    id: "M-594", subject: "math", block: 30, unit: "空間ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (6, 12, -12)$ の大きさ $|\\vec{a}|$ を求めよ。",
    answer: "18", acceptedAnswers: ["18"],
    hint: "$\\sqrt{36 + 144 + 144}$。",
    explanation: "$\\sqrt{324} = 18$。"
  },
  {
    id: "M-595", subject: "math", block: 30, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "複素数 $z = -18 + 24i$ の絶対値 $|z|$ を求めよ。",
    answer: "30", acceptedAnswers: ["30"],
    hint: "$\\sqrt{324 + 576}$。",
    explanation: "$30$。"
  },
  {
    id: "M-596", subject: "math", block: 30, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{n\\to\\infty} \\frac{40n - 13}{10n + 3}$ の値を求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "最高次の係数比 $\\frac{40}{10}$。",
    explanation: "$4$。"
  },
  {
    id: "M-597", subject: "math", block: 30, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = e^{-7x}$ の導関数 $f'(0)$ を求めよ。",
    answer: "-7", acceptedAnswers: ["-7"],
    hint: "$f'(x) = -7e^{-7x}$。",
    explanation: "$-7$。"
  },
  {
    id: "M-598", subject: "math", block: 30, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 (13x + 1)\\,dx$ の値を求めよ。",
    answer: "15/2", acceptedAnswers: ["15/2", "7.5"],
    hint: "$\\left[\\frac{13}{2}x^2 + x\\right]_0^1$。",
    explanation: "$\\frac{13}{2} + 1 = \\frac{15}{2}$。"
  },
  {
    id: "M-599", subject: "math", block: 30, unit: "二次曲線", level: "標準", type: "fill", isProof: false,
    prompt: "楕円 $\\frac{x^2}{625} + \\frac{y^2}{400} = 1$ の焦点の $x$ 座標を正の値で求めよ。",
    answer: "15", acceptedAnswers: ["15"],
    hint: "$\\sqrt{625 - 400}$。",
    explanation: "$\\sqrt{225} = 15$。"
  },
  {
    id: "M-600", subject: "math", block: 30, unit: "確率分布", level: "標準", type: "fill", isProof: false,
    prompt: "二項分布 $B(72, \\frac{1}{9})$ に従う確率変数 $X$ の期待値 $E(X)$ を求めよ。",
    answer: "8", acceptedAnswers: ["8"],
    hint: "$np$。",
    explanation: "$72 \\cdot \\frac{1}{9} = 8$。"
  }
);
