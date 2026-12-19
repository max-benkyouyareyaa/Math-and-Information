window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-121", subject: "math", block: 7, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "$1 \\le x \\le 4$ における $f(x) = x^2 - 4x + 6$ の最小値を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "平方完成すると $f(x) = (x - 2)^2 + 2$。頂点 $x = 2$ は区間内。",
    explanation: "$x = 2$ で最小値 $2$。"
  },
  {
    id: "M-122", subject: "math", block: 7, unit: "二次不等式", level: "標準", type: "choice", isProof: false,
    prompt: "二次不等式 $x^2 - 4x + 4 \\le 0$ の解はどれか。",
    choices: ["x = 2", "すべての実数", "解なし", "x \\le 2"], answer: "x = 2",
    hint: "$(x - 2)^2 \\le 0$。",
    explanation: "平方の値は $0$ 以上なので、成り立つのは $x = 2$ のみ。"
  },
  {
    id: "M-123", subject: "math", block: 7, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "直線 $y = 3x - 2$ と平行で、原点を通る直線の方程式を $y=ax$ の形で書け。",
    answer: "y=3x", acceptedAnswers: ["y=3x"],
    hint: "傾きは同じ $3$。",
    explanation: "$y = 3x$。"
  },
  {
    id: "M-124", subject: "math", block: 7, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "円 $(x - 1)^2 + (y - 2)^2 = 9$ と直線 $y = 2$ の共有点の $x$ 座標を小さい順にカンマ区切りで求めよ。",
    answer: "-2,4", acceptedAnswers: ["-2,4", "-2, 4"],
    hint: "$(x - 1)^2 = 9$。",
    explanation: "$x - 1 = \\pm 3$ より $x = -2, 4$。"
  },
  {
    id: "M-125", subject: "math", block: 7, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sin\\frac{\\pi}{12}$ を加法定理で求めよ。（例: (sqrt(6)-sqrt(2))/4）",
    answer: "(sqrt(6)-sqrt(2))/4",
    acceptedAnswers: ["(sqrt(6)-sqrt(2))/4", "(\\sqrt{6}-\\sqrt{2})/4", "(√6-√2)/4"],
    hint: "$\\frac{\\pi}{12} = \\frac{\\pi}{3} - \\frac{\\pi}{4}$。",
    explanation: "$\\sin\\frac{\\pi}{3}\\cos\\frac{\\pi}{4} - \\cos\\frac{\\pi}{3}\\sin\\frac{\\pi}{4} = \\frac{\\sqrt{6}-\\sqrt{2}}{4}$。"
  },
  {
    id: "M-126", subject: "math", block: 7, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_5 125$ の値を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$125 = 5^3$。",
    explanation: "$\\log_5 5^3 = 3$。"
  },
  {
    id: "M-127", subject: "math", block: 7, unit: "対数関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_2 x = 5$ を満たす $x$ を求めよ。",
    answer: "32", acceptedAnswers: ["32", "x=32"],
    hint: "$x = 2^5$。",
    explanation: "$2^5 = 32$。"
  },
  {
    id: "M-128", subject: "math", block: 7, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "関数 $f(x) = x^3 - 12x$ が極大値をとるときの $x$ の値を求めよ。",
    answer: "-2", acceptedAnswers: ["-2"],
    hint: "$f'(x) = 3(x^2 - 4) = 0$ より $x = -2$ で極大。",
    explanation: "$x = -2$ で極大値 $16$ をとる。"
  },
  {
    id: "M-129", subject: "math", block: 7, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_1^3 (3x^2 - 2x)\\,dx$ の値を求めよ。",
    answer: "18", acceptedAnswers: ["18"],
    hint: "$[x^3 - x^2]_1^3$。",
    explanation: "$(27 - 9) - (1 - 1) = 18$。"
  },
  {
    id: "M-130", subject: "math", block: 7, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 1$ と $x$ 軸で囲まれる図形の面積を求めよ。",
    answer: "4/3", acceptedAnswers: ["4/3"],
    hint: "交点は $x = \\pm 1$。",
    explanation: "$\\frac{1}{6} \\cdot 1 \\cdot (1 - (-1))^3 = \\frac{4}{3}$。"
  },
  {
    id: "M-131", subject: "math", block: 7, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "等差数列 $2, 6, 10, \\dots$ の第1項から第5項までの和を求めよ。",
    answer: "50", acceptedAnswers: ["50"],
    hint: "初項 $2$、末項 $18$、項数 $5$。",
    explanation: "$\\frac{5(2 + 18)}{2} = 50$。"
  },
  {
    id: "M-132", subject: "math", block: 7, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "漸化式 $a_1 = 3, a_{n+1} = a_n + 5$ の一般項 $a_n$ を求めよ。（例: 5n-2）",
    answer: "5n-2", acceptedAnswers: ["5n-2"],
    hint: "初項 $3$、公差 $5$ の等差数列。",
    explanation: "$a_n = 3 + (n - 1)\\cdot 5 = 5n - 2$。"
  },
  {
    id: "M-133", subject: "math", block: 7, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (1, -2), \\vec{b} = (4, 2)$ のとき、$\\vec{a}\\cdot\\vec{b}$ の値を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$1\\cdot 4 + (-2)\\cdot 2$。",
    explanation: "$4 - 4 = 0$（垂直）。"
  },
  {
    id: "M-134", subject: "math", block: 7, unit: "空間ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (2, -1, 2)$ の大きさ $|\\vec{a}|$ を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$\\sqrt{4 + 1 + 4}$。",
    explanation: "$\\sqrt{9} = 3$。"
  },
  {
    id: "M-135", subject: "math", block: 7, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "複素数 $z = -1 + i$ の絶対値 $|z|$ を求めよ。（例: sqrt(2)）",
    answer: "sqrt(2)", acceptedAnswers: ["sqrt(2)", "\\sqrt{2}", "√2"],
    hint: "$\\sqrt{(-1)^2 + 1^2}$。",
    explanation: "$|z| = \\sqrt{2}$。"
  },
  {
    id: "M-136", subject: "math", block: 7, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{n\\to\\infty} \\frac{2n^2 + 3}{5n^2 - 1}$ の値を求めよ。",
    answer: "2/5", acceptedAnswers: ["2/5", "0.4"],
    hint: "分母・分子を $n^2$ で割る。",
    explanation: "$\\frac{2}{5}$。"
  },
  {
    id: "M-137", subject: "math", block: 7, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = \\cos(2x)$ の導関数 $f'\\left(\\frac{\\pi}{4}\\right)$ を求めよ。",
    answer: "-2", acceptedAnswers: ["-2"],
    hint: "$f'(x) = -2\\sin(2x)$。",
    explanation: "$-2\\sin\\frac{\\pi}{2} = -2$。"
  },
  {
    id: "M-138", subject: "math", block: 7, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 2x e^{x^2}\\,dx$ の値を求めよ。（例: e-1）",
    answer: "e-1", acceptedAnswers: ["e-1"],
    hint: "置換積分または合成関数の微分逆算 $[e^{x^2}]_0^1$。",
    explanation: "$e^1 - e^0 = e - 1$。"
  },
  {
    id: "M-139", subject: "math", block: 7, unit: "二次曲線", level: "標準", type: "fill", isProof: false,
    prompt: "楕円 $\\frac{x^2}{16} + \\frac{y^2}{9} = 1$ の短軸の長さを求めよ。",
    answer: "6", acceptedAnswers: ["6"],
    hint: "$b = 3$ なので短軸は $2b$。",
    explanation: "$2 \\cdot 3 = 6$。"
  },
  {
    id: "M-140", subject: "math", block: 7, unit: "確率分布", level: "標準", type: "fill", isProof: false,
    prompt: "二項分布 $B(12, \\frac{1}{3})$ に従う確率変数 $X$ の期待値 $E(X)$ を求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "$np$。",
    explanation: "$12 \\cdot \\frac{1}{3} = 4$。"
  }
);
