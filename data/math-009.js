window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-161", subject: "math", block: 9, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = -x^2 + 6x - 5$ の頂点の座標を求めよ。（例: (3,4)）",
    answer: "(3,4)", acceptedAnswers: ["(3,4)", "(3, 4)"],
    hint: "平方完成して $y = -(x - 3)^2 + 4$。",
    explanation: "頂点は $(3, 4)$。"
  },
  {
    id: "M-162", subject: "math", block: 9, unit: "二次不等式", level: "標準", type: "choice", isProof: false,
    prompt: "二次不等式 $x^2 - 2x - 3 \\le 0$ の解はどれか。",
    choices: ["-1 \\le x \\le 3", "x \\le -1, 3 \\le x", "-3 \\le x \\le 1", "x < -1, x > 3"], answer: "-1 \\le x \\le 3",
    hint: "$(x + 1)(x - 3) \\le 0$。",
    explanation: "放物線が $x$ 軸以下になる範囲は $-1 \\le x \\le 3$。"
  },
  {
    id: "M-163", subject: "math", block: 9, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "2点 $A(1, 3), B(5, -1)$ を結ぶ線分 $AB$ の長さを求めよ。（例: 4sqrt(2)）",
    answer: "4sqrt(2)", acceptedAnswers: ["4sqrt(2)", "4\\sqrt{2}", "4√2"],
    hint: "$\\sqrt{(5-1)^2 + (-1-3)^2}$。",
    explanation: "$\\sqrt{16 + 16} = 4\\sqrt{2}$。"
  },
  {
    id: "M-164", subject: "math", block: 9, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "円 $x^2 + y^2 = 16$ と直線 $y = 4$ の共有点の座標を求めよ。（例: (0,4)）",
    answer: "(0,4)", acceptedAnswers: ["(0,4)", "(0, 4)"],
    hint: "$x^2 + 16 = 16$ より $x = 0$。",
    explanation: "共有点は $(0, 4)$ の1点。"
  },
  {
    id: "M-165", subject: "math", block: 9, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$ を用いて、$\\sin\\theta = \\frac{3}{5}, \\cos\\theta = \\frac{4}{5}$ のとき $\\sin 2\\theta$ を求めよ。",
    answer: "24/25", acceptedAnswers: ["24/25"],
    hint: "$2 \\cdot \\frac{3}{5} \\cdot \\frac{4}{5}$。",
    explanation: "$\\frac{24}{25}$。"
  },
  {
    id: "M-166", subject: "math", block: 9, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_2 8 + \\log_2 4$ の値を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$3 + 2$。",
    explanation: "$\\log_2(8 \\cdot 4) = \\log_2 32 = 5$。"
  },
  {
    id: "M-167", subject: "math", block: 9, unit: "対数関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_3 x = -2$ を満たす $x$ を求めよ。（例: 1/9）",
    answer: "1/9", acceptedAnswers: ["1/9", "x=1/9"],
    hint: "$x = 3^{-2}$。",
    explanation: "$\\frac{1}{9}$。"
  },
  {
    id: "M-168", subject: "math", block: 9, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "関数 $f(x) = x^3 - 9x^2 + 24x$ が極大値をとるときの $x$ の値を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$f'(x) = 3(x - 2)(x - 4) = 0$。",
    explanation: "$x = 2$ で極大値 $20$ をとる。"
  },
  {
    id: "M-169", subject: "math", block: 9, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_{-1}^{2} 3x^2\\,dx$ の値を求めよ。",
    answer: "9", acceptedAnswers: ["9"],
    hint: "$[x^3]_{-1}^{2}$。",
    explanation: "$8 - (-1) = 9$。"
  },
  {
    id: "M-170", subject: "math", block: 9, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 3x$ と $x$ 軸で囲まれる図形の面積を求めよ。",
    answer: "9/2", acceptedAnswers: ["9/2", "4.5"],
    hint: "交点は $x = 0, 3$。",
    explanation: "$\\frac{1}{6} \\cdot 1 \\cdot 3^3 = \\frac{9}{2}$。"
  },
  {
    id: "M-171", subject: "math", block: 9, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "等差数列 $5, 8, 11, \\dots$ の第10項を求めよ。",
    answer: "32", acceptedAnswers: ["32"],
    hint: "$5 + (10 - 1)\\cdot 3$。",
    explanation: "$5 + 27 = 32$。"
  },
  {
    id: "M-172", subject: "math", block: 9, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{6} (k - 1)$ の値を求めよ。",
    answer: "15", acceptedAnswers: ["15"],
    hint: "$0 + 1 + 2 + 3 + 4 + 5$。",
    explanation: "$\\frac{5 \\cdot 6}{2} = 15$。"
  },
  {
    id: "M-173", subject: "math", block: 9, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (3, 4), \\vec{b} = (1, 2)$ のとき、$\\vec{a}\\cdot\\vec{b}$ の値を求めよ。",
    answer: "11", acceptedAnswers: ["11"],
    hint: "$3\\cdot 1 + 4\\cdot 2$。",
    explanation: "$3 + 8 = 11$。"
  },
  {
    id: "M-174", subject: "math", block: 9, unit: "空間ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (1, -2, 2)$ の大きさ $|\\vec{a}|$ を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$\\sqrt{1 + 4 + 4}$。",
    explanation: "$\\sqrt{9} = 3$。"
  },
  {
    id: "M-175", subject: "math", block: 9, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "複素数 $z = -3$ の絶対値 $|z|$ を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$|-3|$。",
    explanation: "$|z| = 3$。"
  },
  {
    id: "M-176", subject: "math", block: 9, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{n\\to\\infty} \\frac{n + 5}{2n - 1}$ の値を求めよ。",
    answer: "1/2", acceptedAnswers: ["1/2", "0.5"],
    hint: "分母・分子を $n$ で割る。",
    explanation: "$\\frac{1}{2}$。"
  },
  {
    id: "M-177", subject: "math", block: 9, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = \\log(2x)$ の導関数 $f'(1)$ を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "$f'(x) = \\frac{1}{x}$。",
    explanation: "$f'(1) = 1$。"
  },
  {
    id: "M-178", subject: "math", block: 9, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^{\\frac{\\pi}{4}} \\frac{1}{\\cos^2 x}\\,dx$ の値を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "$[\\tan x]_0^{\\pi/4}$。",
    explanation: "$\\tan\\frac{\\pi}{4} - \\tan 0 = 1$。"
  },
  {
    id: "M-179", subject: "math", block: 9, unit: "二次曲線", level: "標準", type: "fill", isProof: false,
    prompt: "楕円 $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$ の焦点の $x$ 座標を正の値で求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "$\\sqrt{25 - 9}$。",
    explanation: "$\\sqrt{16} = 4$。"
  },
  {
    id: "M-180", subject: "math", block: 9, unit: "確率分布", level: "標準", type: "fill", isProof: false,
    prompt: "二項分布 $B(6, \\frac{1}{2})$ に従う確率変数 $X$ の分散 $V(X)$ を求めよ。",
    answer: "3/2", acceptedAnswers: ["3/2", "1.5"],
    hint: "$np(1-p)$。",
    explanation: "$6 \\cdot \\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{3}{2}$。"
  }
);
