window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-101", subject: "math", block: 6, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 4x + 6$ が直線 $y = 2x - 3$ と接するかどうかを調べるため、$x^2 - 6x + 9 = 0$ の判別式 $D$ の値を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$D = (-6)^2 - 4\\cdot 1\\cdot 9$。",
    explanation: "$D = 36 - 36 = 0$ より接する。"
  },
  {
    id: "M-102", subject: "math", block: 6, unit: "解と係数の関係", level: "標準", type: "fill", isProof: false,
    prompt: "二次方程式 $x^2 - 5x + 2 = 0$ の2つの解を $\\alpha, \\beta$ とするとき、$\\alpha + \\beta$ の値を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "解と係数の関係より $\\alpha + \\beta = -\\frac{b}{a}$。",
    explanation: "$\\alpha + \\beta = 5$。"
  },
  {
    id: "M-103", subject: "math", block: 6, unit: "解と係数の関係", level: "標準", type: "fill", isProof: false,
    prompt: "二次方程式 $x^2 - 5x + 2 = 0$ の2つの解を $\\alpha, \\beta$ とするとき、$\\alpha^2 + \\beta^2$ の値を求めよ。",
    answer: "21", acceptedAnswers: ["21"],
    hint: "$(\\alpha + \\beta)^2 - 2\\alpha\\beta$。",
    explanation: "$5^2 - 2\\cdot 2 = 25 - 4 = 21$。"
  },
  {
    id: "M-104", subject: "math", block: 6, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "2点 $A(-2, 1), B(4, 7)$ を結ぶ線分 $AB$ の中点の座標を求めよ。（例: (1,4)）",
    answer: "(1,4)", acceptedAnswers: ["(1,4)", "(1, 4)"],
    hint: "$\\left(\\frac{-2+4}{2}, \\frac{1+7}{2}\\right)$。",
    explanation: "中点は $(1, 4)$。"
  },
  {
    id: "M-105", subject: "math", block: 6, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "2つの円 $(x-1)^2 + y^2 = 1$ と $(x-5)^2 + y^2 = 9$ の中心間距離を求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "$|5 - 1|$。",
    explanation: "中心は $(1, 0)$ と $(5, 0)$ なので距離は $4$。"
  },
  {
    id: "M-106", subject: "math", block: 6, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\tan\\alpha = 1, \\tan\\beta = 2$ のとき、$\\tan(\\alpha + \\beta)$ を求めよ。",
    answer: "-3", acceptedAnswers: ["-3"],
    hint: "$\\frac{\\tan\\alpha + \\tan\\beta}{1 - \\tan\\alpha\\tan\\beta}$。",
    explanation: "$\\frac{1 + 2}{1 - 1\\cdot 2} = \\frac{3}{-1} = -3$。"
  },
  {
    id: "M-107", subject: "math", block: 6, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$4^x = 8$ を満たす $x$ を求めよ。（例: 3/2）",
    answer: "3/2", acceptedAnswers: ["3/2", "1.5"],
    hint: "$2^{2x} = 2^3$。",
    explanation: "$2x = 3$ より $x = \\frac{3}{2}$。"
  },
  {
    id: "M-108", subject: "math", block: 6, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "曲線 $y = x^3 - 6x^2 + 9x$ の接線の傾きが最小になるときの $x$ 座標を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$y' = 3x^2 - 12x + 9 = 3(x-2)^2 - 3$。",
    explanation: "$x = 2$ で接線の傾きは最小値 $-3$ をとる。"
  },
  {
    id: "M-109", subject: "math", block: 6, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_{-2}^{2} x^3\\,dx$ の値を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "奇関数の対称区間積分は $0$。",
    explanation: "$\\left[\\frac{x^4}{4}\\right]_{-2}^{2} = 4 - 4 = 0$。"
  },
  {
    id: "M-110", subject: "math", block: 6, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "2曲線 $y = x^2$ と $y = -x^2 + 2$ で囲まれる図形の面積を求めよ。",
    answer: "8/3", acceptedAnswers: ["8/3"],
    hint: "交点は $x = \\pm 1$、差の関数は $2 - 2x^2$。",
    explanation: "$\\int_{-1}^{1} (2 - 2x^2)\\,dx = 2\\left[2x - \\frac{2}{3}x^3\\right]_0^1 = \\frac{8}{3}$。"
  },
  {
    id: "M-111", subject: "math", block: 6, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "階差数列 $b_n = 3n$ をもつ数列 $\\{a_n\\}$ で $a_1 = 1$ のとき、$a_4$ を求めよ。",
    answer: "19", acceptedAnswers: ["19"],
    hint: "$a_4 = a_1 + (b_1 + b_2 + b_3)$。",
    explanation: "$b_1 = 3, b_2 = 6, b_3 = 9$ より $a_4 = 1 + 18 = 19$。"
  },
  {
    id: "M-112", subject: "math", block: 6, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "無限等比級数 $\\sum_{n=1}^{\\infty} \\left(\\frac{1}{2}\\right)^n$ の和を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "$\\frac{a}{1 - r}$ で $a = 1/2, r = 1/2$。",
    explanation: "$\\frac{1/2}{1 - 1/2} = 1$。"
  },
  {
    id: "M-113", subject: "math", block: 6, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (2, 1), \\vec{b} = (1, 3)$ のとき、$\\vec{a} + 2\\vec{b}$ の $x$ 成分を求めよ。",
    answer: "4", acceptedAnswers: ["4"],
    hint: "$2 + 2\\cdot 1$。",
    explanation: "$\\vec{a} + 2\\vec{b} = (4, 7)$ なので $x$ 成分は $4$。"
  },
  {
    id: "M-114", subject: "math", block: 6, unit: "空間ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "2点 $A(1, 0, 2), B(3, 2, 0)$ の間の距離を求めよ。",
    answer: "2\\sqrt{3}", acceptedAnswers: ["2\\sqrt{3}", "2√3"],
    hint: "$\\sqrt{2^2 + 2^2 + (-2)^2}$。",
    explanation: "$\\sqrt{12} = 2\\sqrt{3}$。"
  },
  {
    id: "M-115", subject: "math", block: 6, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "複素数 $z = 1 + \\sqrt{3}i$ の絶対値 $|z|$ を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$\\sqrt{1^2 + (\\sqrt{3})^2}$。",
    explanation: "$|z| = \\sqrt{4} = 2$。"
  },
  {
    id: "M-116", subject: "math", block: 6, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{x\\to 0} \\frac{e^x - 1}{x}$ の値を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "$x = 0$ における $e^x$ の微分係数。",
    explanation: "$\\lim_{x\\to 0} \\frac{e^x - 1}{x} = 1$。"
  },
  {
    id: "M-117", subject: "math", block: 6, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = x e^x$ の導関数 $f'(0)$ を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "積の微分法より $f'(x) = (x + 1)e^x$。",
    explanation: "$f'(0) = 1 \\cdot e^0 = 1$。"
  },
  {
    id: "M-118", subject: "math", block: 6, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^{\\frac{\\pi}{2}} \\cos x\\,dx$ の値を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "$[\\sin x]_0^{\\pi/2}$。",
    explanation: "$\\sin\\frac{\\pi}{2} - \\sin 0 = 1$。"
  },
  {
    id: "M-119", subject: "math", block: 6, unit: "二次曲線", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y^2 = 4x$ の準線の方程式を求めよ。（例: x=-1）",
    answer: "x=-1", acceptedAnswers: ["x=-1"],
    hint: "$p = 1$ なので準線は $x = -p$。",
    explanation: "準線は $x = -1$。"
  },
  {
    id: "M-120", subject: "math", block: 6, unit: "確率分布", level: "標準", type: "fill", isProof: false,
    prompt: "二項分布 $B(10, \\frac{1}{2})$ に従う確率変数 $X$ の期待値 $E(X)$ を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$np$。",
    explanation: "$E(X) = 10 \\cdot \\frac{1}{2} = 5$。"
  }
);
