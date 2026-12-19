window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-001", subject: "math", block: 1, unit: "二次関数", level: "基礎", type: "choice", isProof: false,
    prompt: "二次関数 $f(x) = x^2 - 4x + 7$ の最小値を求めよ。",
    choices: ["1", "3", "7", "11"], answer: "3",
    hint: "平方完成して頂点の $y$ 座標を求める。",
    explanation: "$f(x) = (x - 2)^2 + 3$ より、$x = 2$ で最小値 $3$。"
  },
  {
    id: "M-002", subject: "math", block: 1, unit: "二次関数", level: "基礎", type: "fill", isProof: false,
    prompt: "放物線 $y = 2(x + 1)^2 - 5$ の軸の方程式を求めよ。（例: x=1）",
    answer: "x=-1", acceptedAnswers: ["x=-1", "-1"],
    hint: "頂点は $(-1, -5)$。",
    explanation: "軸は直線 $x = -1$。"
  },
  {
    id: "M-003", subject: "math", block: 1, unit: "二次方程式", level: "基礎", type: "choice", isProof: false,
    prompt: "二次方程式 $x^2 - 5x + 6 = 0$ の解はどれか。",
    choices: ["x = -2, -3", "x = 2, 3", "x = 1, 6", "x = -1, -6"], answer: "x = 2, 3",
    hint: "因数分解 $(x-2)(x-3)=0$。",
    explanation: "$(x-2)(x-3)=0$ より $x = 2, 3$。"
  },
  {
    id: "M-004", subject: "math", block: 1, unit: "判別式", level: "標準", type: "fill", isProof: false,
    prompt: "二次方程式 $x^2 + 2kx + 9 = 0$ が重解をもつとき、正の定数 $k$ を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "判別式 $D/4 = k^2 - 9 = 0$。",
    explanation: "$D/4 = k^2 - 9 = 0$ より $k = \\pm 3$。$k > 0$ なので $k = 3$。"
  },
  {
    id: "M-005", subject: "math", block: 1, unit: "二次不等式", level: "基礎", type: "choice", isProof: false,
    prompt: "二次不等式 $x^2 - x - 6 < 0$ の解はどれか。",
    choices: ["-2 < x < 3", "-3 < x < 2", "x < -2, 3 < x", "x < -3, 2 < x"], answer: "-2 < x < 3",
    hint: "$(x+2)(x-3) < 0$。",
    explanation: "下に凸の放物線が $x$ 軸より下にある範囲は $-2 < x < 3$。"
  },
  {
    id: "M-006", subject: "math", block: 1, unit: "三角比", level: "基礎", type: "fill", isProof: false,
    prompt: "$\\sin 30^\\circ + \\cos 60^\\circ$ の値を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "$\\sin 30^\\circ = 1/2$, $\\cos 60^\\circ = 1/2$。",
    explanation: "$\\frac{1}{2} + \\frac{1}{2} = 1$。"
  },
  {
    id: "M-007", subject: "math", block: 1, unit: "三角比", level: "標準", type: "choice", isProof: false,
    prompt: "$0^\\circ \\le \\theta \\le 180^\\circ$ で $\\cos\\theta = -\\frac{1}{2}$ のとき $\\theta$ はどれか。",
    choices: ["60°", "120°", "135°", "150°"], answer: "120°",
    hint: "単位円の $x$ 座標が $-1/2$。",
    explanation: "$\\cos 120^\\circ = -\\frac{1}{2}$。"
  },
  {
    id: "M-008", subject: "math", block: 1, unit: "三角比の相互関係", level: "標準", type: "fill", isProof: false,
    prompt: "$0^\\circ < \\theta < 90^\\circ$ で $\\sin\\theta = \\frac{3}{5}$ のとき $\\tan\\theta$ を求めよ。（例: 3/4）",
    answer: "3/4", acceptedAnswers: ["3/4"],
    hint: "$\\cos\\theta = \\sqrt{1 - (3/5)^2} = 4/5$。",
    explanation: "$\\cos\\theta = \\frac{4}{5}$ より $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{3}{4}$。"
  },
  {
    id: "M-009", subject: "math", block: 1, unit: "正弦・余弦定理", level: "標準", type: "fill", isProof: false,
    prompt: "$\\triangle ABC$ で $a = 7, b = 5, c = 8$ のとき $\\cos A$ を求めよ。（例: 1/2）",
    answer: "1/2", acceptedAnswers: ["1/2"],
    hint: "$\\cos A = (b^2 + c^2 - a^2)/(2bc)$。",
    explanation: "$\\cos A = \\frac{25 + 64 - 49}{2 \\cdot 5 \\cdot 8} = \\frac{40}{80} = \\frac{1}{2}$。"
  },
  {
    id: "M-010", subject: "math", block: 1, unit: "集合と命題", level: "基礎", type: "choice", isProof: false,
    prompt: "実数 $x$ について「$x = 2$」は「$x^2 = 4$」であるための何条件か。",
    choices: ["必要十分条件", "十分条件であるが必要条件ではない", "必要条件であるが十分条件ではない", "どちらでもない"],
    answer: "十分条件であるが必要条件ではない",
    hint: "$x=2 \\Rightarrow x^2=4$ は真、逆は偽。",
    explanation: "$x=-2$ の反例があるため、十分条件だが逆は成り立たない。"
  },
  {
    id: "M-011", subject: "math", block: 1, unit: "場合の数", level: "基礎", type: "fill", isProof: false,
    prompt: "6人から3人を選ぶ組合せの総数を求めよ。",
    answer: "20", acceptedAnswers: ["20"],
    hint: "${}_6C_3$。",
    explanation: "${}_6C_3 = \\frac{6 \\cdot 5 \\cdot 4}{3 \\cdot 2 \\cdot 1} = 20$。"
  },
  {
    id: "M-012", subject: "math", block: 1, unit: "確率", level: "基礎", type: "fill", isProof: false,
    prompt: "大小2個のさいころを同時に投げるとき、目の和が7になる確率を求めよ。（例: 1/6）",
    answer: "1/6", acceptedAnswers: ["1/6"],
    hint: "全36通り中、(1,6),(2,5),(3,4),(4,3),(5,2),(6,1) の6通り。",
    explanation: "$\\frac{6}{36} = \\frac{1}{6}$。"
  },
  {
    id: "M-013", subject: "math", block: 1, unit: "データの分析", level: "基礎", type: "fill", isProof: false,
    prompt: "データ $2, 4, 6, 8, 10$ の平均値を求めよ。",
    answer: "6", acceptedAnswers: ["6"],
    hint: "合計を5で割る。",
    explanation: "$(2+4+6+8+10)/5 = 30/5 = 6$。"
  },
  {
    id: "M-014", subject: "math", block: 1, unit: "指数・対数", level: "基礎", type: "fill", isProof: false,
    prompt: "$\\log_2 8 + \\log_2 4$ の値を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$\\log_2 8 = 3, \\log_2 4 = 2$。",
    explanation: "$3 + 2 = 5$。"
  },
  {
    id: "M-015", subject: "math", block: 1, unit: "三角関数", level: "基礎", type: "fill", isProof: false,
    prompt: "$\\sin^2 \\frac{\\pi}{6} + \\cos^2 \\frac{\\pi}{6}$ の値を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "$\\sin^2 x + \\cos^2 x = 1$。",
    explanation: "恒等式より $1$。"
  },
  {
    id: "M-016", subject: "math", block: 1, unit: "微分法", level: "基礎", type: "choice", isProof: false,
    prompt: "$f(x) = x^3 - 3x$ の導関数 $f'(x)$ はどれか。",
    choices: ["3x^2 - 3", "3x^2 - 3x", "x^2 - 3", "3x - 3"], answer: "3x^2 - 3",
    hint: "$(x^n)' = nx^{n-1}$。",
    explanation: "$f'(x) = 3x^2 - 3$。"
  },
  {
    id: "M-017", subject: "math", block: 1, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^2 3x^2\\,dx$ の値を求めよ。",
    answer: "8", acceptedAnswers: ["8"],
    hint: "$[x^3]_0^2$。",
    explanation: "$[x^3]_0^2 = 8 - 0 = 8$。"
  },
  {
    id: "M-018", subject: "math", block: 1, unit: "数列", level: "基礎", type: "fill", isProof: false,
    prompt: "初項 $3$、公差 $4$ の等差数列の第10項を求めよ。",
    answer: "39", acceptedAnswers: ["39"],
    hint: "$a_n = 3 + (n-1)\\cdot 4$。",
    explanation: "$a_{10} = 3 + 9 \\cdot 4 = 39$。"
  },
  {
    id: "M-019", subject: "math", block: 1, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (2, 3), \\vec{b} = (-1, 4)$ の内積 $\\vec{a}\\cdot\\vec{b}$ を求めよ。",
    answer: "10", acceptedAnswers: ["10"],
    hint: "$2(-1) + 3\\cdot 4$。",
    explanation: "$\\vec{a}\\cdot\\vec{b} = -2 + 12 = 10$。"
  },
  {
    id: "M-020", subject: "math", block: 1, unit: "複素数と方程式", level: "基礎", type: "fill", isProof: false,
    prompt: "$i^2 = -1$ のとき、$(1 + i)(1 - i)$ の値を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "和と差の積 $1 - i^2$。",
    explanation: "$(1+i)(1-i) = 1 - i^2 = 1 - (-1) = 2$。"
  }
);
