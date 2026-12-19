window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-041", subject: "math", block: 3, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 6x + 5$ と $x$ 軸との共有点の $x$ 座標を小さい順にカンマ区切りで求めよ。",
    answer: "1,5", acceptedAnswers: ["1,5", "1, 5"],
    hint: "$(x-1)(x-5) = 0$。",
    explanation: "$x^2 - 6x + 5 = 0$ を解くと $x = 1, 5$。"
  },
  {
    id: "M-042", subject: "math", block: 3, unit: "剰余の定理", level: "標準", type: "fill", isProof: false,
    prompt: "整式 $P(x) = x^3 - 2x + 3$ を $x - 2$ で割った余りを求めよ。",
    answer: "7", acceptedAnswers: ["7"],
    hint: "剰余の定理より $P(2)$。",
    explanation: "$P(2) = 2^3 - 2\\cdot 2 + 3 = 8 - 4 + 3 = 7$。"
  },
  {
    id: "M-043", subject: "math", block: 3, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "点 $(1, 2)$ と直線 $3x - 4y + 10 = 0$ の距離を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "$\\frac{|3\\cdot 1 - 4\\cdot 2 + 10|}{\\sqrt{3^2 + (-4)^2}}$。",
    explanation: "$\\frac{|3 - 8 + 10|}{5} = \\frac{5}{5} = 1$。"
  },
  {
    id: "M-044", subject: "math", block: 3, unit: "円と直線", level: "標準", type: "choice", isProof: false,
    prompt: "円 $x^2 + y^2 = 1$ と直線 $y = x + k$ が接するとき、正の定数 $k$ はどれか。",
    choices: ["1", "\\sqrt{2}", "2", "\\sqrt{3}"], answer: "\\sqrt{2}",
    hint: "中心 $(0,0)$ と直線の距離が半径 $1$ に等しい。",
    explanation: "$\\frac{|k|}{\\sqrt{2}} = 1$ より $k = \\sqrt{2}$。"
  },
  {
    id: "M-045", subject: "math", block: 3, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\cos 75^\\circ$ を加法定理で求めよ。（例: (sqrt(6)-sqrt(2))/4）",
    answer: "(sqrt(6)-sqrt(2))/4",
    acceptedAnswers: ["(sqrt(6)-sqrt(2))/4", "(\\sqrt{6}-\\sqrt{2})/4", "(√6-√2)/4"],
    hint: "$75^\\circ = 45^\\circ + 30^\\circ$。",
    explanation: "$\\cos 45^\\circ\\cos 30^\\circ - \\sin 45^\\circ\\sin 30^\\circ = \\frac{\\sqrt{6}-\\sqrt{2}}{4}$。"
  },
  {
    id: "M-046", subject: "math", block: 3, unit: "指数関数", level: "基礎", type: "fill", isProof: false,
    prompt: "方程式 $2^{x+1} = 16$ を解け。",
    answer: "3", acceptedAnswers: ["3", "x=3"],
    hint: "$16 = 2^4$。",
    explanation: "$x + 1 = 4$ より $x = 3$。"
  },
  {
    id: "M-047", subject: "math", block: 3, unit: "対数関数", level: "標準", type: "fill", isProof: false,
    prompt: "方程式 $\\log_3(x - 1) = 2$ を解け。",
    answer: "10", acceptedAnswers: ["10", "x=10"],
    hint: "$x - 1 = 3^2$。",
    explanation: "$x - 1 = 9$ より $x = 10$（真数条件 $x > 1$ を満たす）。"
  },
  {
    id: "M-048", subject: "math", block: 3, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = x^3 - 3x^2 + 1$ の極大値を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "$f'(x) = 3x(x - 2) = 0$ より $x = 0$ で極大。",
    explanation: "$f(0) = 1$。"
  },
  {
    id: "M-049", subject: "math", block: 3, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = x^3 - 3x^2 + 1$ の極小値を求めよ。",
    answer: "-3", acceptedAnswers: ["-3"],
    hint: "$x = 2$ で極小。",
    explanation: "$f(2) = 8 - 12 + 1 = -3$。"
  },
  {
    id: "M-050", subject: "math", block: 3, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2$ と直線 $y = 4$ で囲まれる図形の面積を求めよ。",
    answer: "32/3", acceptedAnswers: ["32/3"],
    hint: "$\\frac{1}{6}|a|(β - α)^3$。",
    explanation: "交点は $x = \\pm 2$ なので $\\frac{1}{6} \\cdot 1 \\cdot 4^3 = \\frac{32}{3}$。"
  },
  {
    id: "M-051", subject: "math", block: 3, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "漸化式 $a_1 = 2, a_{n+1} = 3a_n$ の一般項 $a_n$ を求めよ。（例: 2*3^(n-1)）",
    answer: "2*3^(n-1)", acceptedAnswers: ["2*3^(n-1)", "2・3^(n-1)"],
    hint: "初項2、公比3の等比数列。",
    explanation: "$a_n = 2 \\cdot 3^{n-1}$。"
  },
  {
    id: "M-052", subject: "math", block: 3, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{5} k^2$ の値を求めよ。",
    answer: "55", acceptedAnswers: ["55"],
    hint: "$\\frac{1}{6}n(n+1)(2n+1)$。",
    explanation: "$\\frac{1}{6} \\cdot 5 \\cdot 6 \\cdot 11 = 55$。"
  },
  {
    id: "M-053", subject: "math", block: 3, unit: "ベクトル", level: "標準", type: "choice", isProof: false,
    prompt: "$\\vec{a} = (1, 2), \\vec{b} = (x, -1)$ が垂直であるとき $x$ はどれか。",
    choices: ["-2", "0", "1", "2"], answer: "2",
    hint: "内積 $\\vec{a}\\cdot\\vec{b} = 0$。",
    explanation: "$x - 2 = 0$ より $x = 2$。"
  },
  {
    id: "M-054", subject: "math", block: 3, unit: "複素数平面", level: "基礎", type: "fill", isProof: false,
    prompt: "複素数 $z = 3 - 4i$ の絶対値 $|z|$ を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$\\sqrt{3^2 + (-4)^2}$。",
    explanation: "$|z| = \\sqrt{9 + 16} = 5$。"
  },
  {
    id: "M-055", subject: "math", block: 3, unit: "極限", level: "基礎", type: "fill", isProof: false,
    prompt: "$\\lim_{n\\to\\infty} \\frac{3n + 1}{n + 2}$ の値を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "分母・分子を $n$ で割る。",
    explanation: "$\\lim_{n\\to\\infty} \\frac{3 + 1/n}{1 + 2/n} = 3$。"
  },
  {
    id: "M-056", subject: "math", block: 3, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = e^{2x}$ の導関数 $f'(0)$ を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$f'(x) = 2e^{2x}$。",
    explanation: "$f'(0) = 2e^0 = 2$。"
  },
  {
    id: "M-057", subject: "math", block: 3, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^{\\pi} \\sin x\\,dx$ の値を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$[-\\cos x]_0^{\\pi}$。",
    explanation: "$-(\\cos\\pi - \\cos 0) = -(-1 - 1) = 2$。"
  },
  {
    id: "M-058", subject: "math", block: 3, unit: "二次曲線", level: "基礎", type: "fill", isProof: false,
    prompt: "楕円 $\\frac{x^2}{9} + \\frac{y^2}{4} = 1$ の長軸の長さを求めよ。",
    answer: "6", acceptedAnswers: ["6"],
    hint: "$a = 3$ なので長軸は $2a$。",
    explanation: "$2 \\cdot 3 = 6$。"
  },
  {
    id: "M-059", subject: "math", block: 3, unit: "場合の数", level: "標準", type: "fill", isProof: false,
    prompt: "さいころを3回投げるとき、出る目の積が奇数になる場合の数を求めよ。",
    answer: "27", acceptedAnswers: ["27"],
    hint: "各回とも奇数（1, 3, 5 の3通り）。",
    explanation: "$3^3 = 27$。"
  },
  {
    id: "M-060", subject: "math", block: 3, unit: "確率", level: "標準", type: "fill", isProof: false,
    prompt: "事象 $A, B$ が排反で $P(A) = 0.3, P(B) = 0.5$ のとき $P(A \\cup B)$ を求めよ。",
    answer: "0.8", acceptedAnswers: ["0.8"],
    hint: "排反なので $P(A) + P(B)$。",
    explanation: "$0.3 + 0.5 = 0.8$。"
  }
);
