window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-061", subject: "math", block: 4, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 + 2x + 3$ を $x$ 軸方向に $-1$、$y$ 軸方向に $2$ 平行移動した放物線の頂点の座標を求めよ。（例: (-2,4)）",
    answer: "(-2,4)", acceptedAnswers: ["(-2,4)", "(-2, 4)"],
    hint: "元の頂点は $(-1, 2)$。",
    explanation: "$x$ 座標は $-1 + (-1) = -2$、$y$ 座標は $2 + 2 = 4$ なので $(-2, 4)$。"
  },
  {
    id: "M-062", subject: "math", block: 4, unit: "因数定理", level: "標準", type: "fill", isProof: false,
    prompt: "整式 $P(x) = x^3 - 3x - 2$ の因数である一次式を1つ答えよ。（例: x+1）",
    answer: "x+1", acceptedAnswers: ["x+1", "x-2"],
    hint: "$P(-1) = -1 + 3 - 2 = 0$。",
    explanation: "因数定理より $x + 1$（また $P(2) = 0$ より $x - 2$ も因数）。"
  },
  {
    id: "M-063", subject: "math", block: 4, unit: "図形と方程式", level: "標準", type: "choice", isProof: false,
    prompt: "2直線 $2x + y - 1 = 0$ と $x - 2y + 3 = 0$ の関係はどれか。",
    choices: ["平行である", "一致する", "垂直に交わる", "垂直ではないが交わる"], answer: "垂直に交わる",
    hint: "法線ベクトルの内積 $2\\cdot 1 + 1\\cdot(-2) = 0$。",
    explanation: "傾きが $-2$ と $\\frac{1}{2}$ で積が $-1$ なので垂直に交わる。"
  },
  {
    id: "M-064", subject: "math", block: 4, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "中心 $(2, -3)$、半径 $4$ の円の方程式を $(x-a)^2+(y-b)^2=r^2$ の形で書け。",
    answer: "(x-2)^2+(y+3)^2=16", acceptedAnswers: ["(x-2)^2+(y+3)^2=16"],
    hint: "$r^2 = 16$。",
    explanation: "$(x - 2)^2 + (y + 3)^2 = 16$。"
  },
  {
    id: "M-065", subject: "math", block: 4, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\cos 2\\theta = 1 - 2\\sin^2\\theta$ を用いて、$\\sin\\theta = \\frac{1}{3}$ のとき $\\cos 2\\theta$ を求めよ。",
    answer: "7/9", acceptedAnswers: ["7/9"],
    hint: "$1 - 2(1/9)$。",
    explanation: "$1 - \\frac{2}{9} = \\frac{7}{9}$。"
  },
  {
    id: "M-066", subject: "math", block: 4, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_2 3 \\cdot \\log_3 4$ の値を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "底の変換公式。",
    explanation: "$\\frac{\\log 3}{\\log 2} \\cdot \\frac{\\log 4}{\\log 3} = \\log_2 4 = 2$。"
  },
  {
    id: "M-067", subject: "math", block: 4, unit: "対数不等式", level: "標準", type: "choice", isProof: false,
    prompt: "$\\log_{1/2} x > -1$ を満たす $x$ の範囲はどれか。",
    choices: ["0 < x < 2", "x > 2", "x < 2", "0 < x < 1/2"], answer: "0 < x < 2",
    hint: "底が $1$ より小さいので不等号が逆転。真数条件 $x > 0$ も忘れない。",
    explanation: "$\\log_{1/2} x > \\log_{1/2} 2$ より $0 < x < 2$。"
  },
  {
    id: "M-068", subject: "math", block: 4, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "曲線 $y = x^3 - 3x$ の変曲点（または接線傾き最小点）の $y$ 座標を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$y'' = 6x = 0$ より $x = 0$。",
    explanation: "$x = 0$ のとき $y = 0$。"
  },
  {
    id: "M-069", subject: "math", block: 4, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 (2x + 1)\\,dx$ の値を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$[x^2 + x]_0^1$。",
    explanation: "$1 + 1 = 2$。"
  },
  {
    id: "M-070", subject: "math", block: 4, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 2x$ と $x$ 軸で囲まれる図形の面積を求めよ。",
    answer: "4/3", acceptedAnswers: ["4/3"],
    hint: "交点は $x = 0, 2$。",
    explanation: "$\\frac{1}{6} \\cdot 1 \\cdot (2 - 0)^3 = \\frac{4}{3}$。"
  },
  {
    id: "M-071", subject: "math", block: 4, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "漸化式 $a_1 = 1, a_{n+1} = a_n + 2n$ のとき $a_4$ を求めよ。",
    answer: "13", acceptedAnswers: ["13"],
    hint: "$a_2=3, a_3=7, a_4=13$。",
    explanation: "階差数列の和より $a_4 = 1 + (2 + 4 + 6) = 13$。"
  },
  {
    id: "M-072", subject: "math", block: 4, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{4} k^3$ の値を求めよ。",
    answer: "100", acceptedAnswers: ["100"],
    hint: "$\\left\\{\\frac{n(n+1)}{2}\\right\\}^2$。",
    explanation: "$(1 + 2 + 3 + 4)^2 = 10^2 = 100$。"
  },
  {
    id: "M-073", subject: "math", block: 4, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$|\\vec{a}| = 2, |\\vec{b}| = 3$ でなす角が $60^\\circ$ のとき $\\vec{a}\\cdot\\vec{b}$ を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$|\\vec{a}||\\vec{b}|\\cos 60^\\circ$。",
    explanation: "$2 \\cdot 3 \\cdot \\frac{1}{2} = 3$。"
  },
  {
    id: "M-074", subject: "math", block: 4, unit: "空間ベクトル", level: "基礎", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (1, 2, 2)$ の大きさ $|\\vec{a}|$ を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$\\sqrt{1^2 + 2^2 + 2^2}$。",
    explanation: "$\\sqrt{9} = 3$。"
  },
  {
    id: "M-075", subject: "math", block: 4, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "$z = 1 + i$ の偏角 $\\arg z$ を弧度法で求めよ（$0 \\le \\theta < 2\\pi$）。（例: pi/4）",
    answer: "pi/4", acceptedAnswers: ["pi/4", "\\pi/4", "π/4"],
    hint: "$\\sqrt{2}(\\cos\\frac{\\pi}{4} + i\\sin\\frac{\\pi}{4})$。",
    explanation: "$\\arg z = \\frac{\\pi}{4}$。"
  },
  {
    id: "M-076", subject: "math", block: 4, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{x\\to 1} \\frac{x^2 - 1}{x - 1}$ の値を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "約分して $x + 1$ に代入。",
    explanation: "$\\lim_{x\\to 1} (x + 1) = 2$。"
  },
  {
    id: "M-077", subject: "math", block: 4, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = \\sin(3x)$ の導関数 $f'(0)$ を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "$f'(x) = 3\\cos(3x)$。",
    explanation: "$f'(0) = 3\\cos 0 = 3$。"
  },
  {
    id: "M-078", subject: "math", block: 4, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 e^x\\,dx$ の値を求めよ。（例: e-1）",
    answer: "e-1", acceptedAnswers: ["e-1"],
    hint: "$[e^x]_0^1$。",
    explanation: "$e^1 - e^0 = e - 1$。"
  },
  {
    id: "M-079", subject: "math", block: 4, unit: "二次曲線", level: "基礎", type: "fill", isProof: false,
    prompt: "双曲線 $\\frac{x^2}{4} - \\frac{y^2}{9} = 1$ の漸近線の傾きを正の値で求めよ。（例: 3/2）",
    answer: "3/2", acceptedAnswers: ["3/2"],
    hint: "$y = \\pm \\frac{b}{a}x$。",
    explanation: "$\\frac{3}{2}$。"
  },
  {
    id: "M-080", subject: "math", block: 4, unit: "条件付き確率", level: "標準", type: "fill", isProof: false,
    prompt: "$P(A) = 0.4, P(A \\cap B) = 0.2$ のとき条件付き確率 $P_A(B)$ を求めよ。",
    answer: "1/2", acceptedAnswers: ["1/2", "0.5"],
    hint: "$P(A \\cap B) / P(A)$。",
    explanation: "$\\frac{0.2}{0.4} = \\frac{1}{2}$。"
  }
);
