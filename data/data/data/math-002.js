window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-021", subject: "math", block: 2, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "$0 \\le x \\le 3$ における $f(x) = x^2 - 4x + 5$ の最大値を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "頂点は $(2, 1)$。区間端の $x=0$ と $x=3$ を比べる。",
    explanation: "$f(0)=5, f(2)=1, f(3)=2$ なので最大値は $5$。"
  },
  {
    id: "M-022", subject: "math", block: 2, unit: "二次不等式", level: "標準", type: "choice", isProof: false,
    prompt: "すべての実数 $x$ で $x^2 + 2x + a > 0$ が成り立つ $a$ の範囲はどれか。",
    choices: ["a > 1", "a \\ge 1", "a < 1", "a > 0"], answer: "a > 1",
    hint: "判別式 $D/4 = 1 - a < 0$。",
    explanation: "常に正になる条件は $D/4 = 1 - a < 0$ より $a > 1$。"
  },
  {
    id: "M-023", subject: "math", block: 2, unit: "三角比", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sin 150^\\circ - \\cos 120^\\circ$ の値を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "$\\sin 150^\\circ = 1/2$, $\\cos 120^\\circ = -1/2$。",
    explanation: "$\\frac{1}{2} - \\left(-\\frac{1}{2}\\right) = 1$。"
  },
  {
    id: "M-024", subject: "math", block: 2, unit: "図形の計量", level: "標準", type: "fill", isProof: false,
    prompt: "$\\triangle ABC$ で $b = 4, c = 6, A = 60^\\circ$ のとき面積を求めよ。",
    answer: "6\\sqrt{3}", acceptedAnswers: ["6\\sqrt{3}", "6√3"],
    hint: "$S = \\frac{1}{2}bc\\sin A$。",
    explanation: "$S = \\frac{1}{2} \\cdot 4 \\cdot 6 \\cdot \\frac{\\sqrt{3}}{2} = 6\\sqrt{3}$。"
  },
  {
    id: "M-025", subject: "math", block: 2, unit: "集合と命題", level: "基礎", type: "choice", isProof: false,
    prompt: "「$x^2 = 9 \\Rightarrow x = 3$」の対偶として正しいものはどれか。",
    choices: ["x \\neq 3 \\Rightarrow x^2 \\neq 9", "x = 3 \\Rightarrow x^2 = 9", "x^2 \\neq 9 \\Rightarrow x \\neq 3", "x \\neq 3 \\Rightarrow x^2 = 9"],
    answer: "x \\neq 3 \\Rightarrow x^2 \\neq 9",
    hint: "結論の否定 $\\Rightarrow$ 仮定の否定。",
    explanation: "対偶は「$x \\neq 3$ ならば $x^2 \\neq 9$」。"
  },
  {
    id: "M-026", subject: "math", block: 2, unit: "順列・組合せ", level: "標準", type: "fill", isProof: false,
    prompt: "5人が一列に並ぶ順列の総数を求めよ。",
    answer: "120", acceptedAnswers: ["120"],
    hint: "$5! = 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1$。",
    explanation: "$5! = 120$。"
  },
  {
    id: "M-027", subject: "math", block: 2, unit: "確率", level: "標準", type: "fill", isProof: false,
    prompt: "赤玉3個、白玉2個が入った袋から同時に2個取り出すとき、2個とも赤玉である確率を求めよ。",
    answer: "3/10", acceptedAnswers: ["3/10"],
    hint: "${}_3C_2 / {}_5C_2$。",
    explanation: "$\\frac{3}{10}$。"
  },
  {
    id: "M-028", subject: "math", block: 2, unit: "図形の性質", level: "基礎", type: "fill", isProof: false,
    prompt: "円に内接する四角形 $ABCD$ で $\\angle A = 75^\\circ$ のとき $\\angle C$ の大きさを求めよ。",
    answer: "105", acceptedAnswers: ["105", "105°"],
    hint: "向かい合う角の和は $180^\\circ$。",
    explanation: "$\\angle C = 180^\\circ - 75^\\circ = 105^\\circ$。"
  },
  {
    id: "M-029", subject: "math", block: 2, unit: "整数の性質", level: "基礎", type: "fill", isProof: false,
    prompt: "$72$ の正の約数の個数を求めよ。",
    answer: "12", acceptedAnswers: ["12"],
    hint: "$72 = 2^3 \\cdot 3^2$。",
    explanation: "$(3+1)(2+1) = 12$。"
  },
  {
    id: "M-030", subject: "math", block: 2, unit: "式と証明", level: "基礎", type: "fill", isProof: false,
    prompt: "$(a + b)^3$ の展開式における $a^2 b$ の係数を求めよ。",
    answer: "3", acceptedAnswers: ["3"],
    hint: "二項定理の ${}_3C_1$。",
    explanation: "$(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$ より $3$。"
  },
  {
    id: "M-031", subject: "math", block: 2, unit: "図形と方程式", level: "基礎", type: "fill", isProof: false,
    prompt: "2点 $A(1, 2), B(4, 6)$ の間の距離を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$\\sqrt{(4-1)^2 + (6-2)^2}$。",
    explanation: "$\\sqrt{3^2 + 4^2} = 5$。"
  },
  {
    id: "M-032", subject: "math", block: 2, unit: "円の方程式", level: "基礎", type: "fill", isProof: false,
    prompt: "円 $x^2 + y^2 = 25$ 上の点 $(3, 4)$ における接線の方程式を求めよ。（例: 3x+4y=25）",
    answer: "3x+4y=25", acceptedAnswers: ["3x+4y=25"],
    hint: "$x_1 x + y_1 y = r^2$。",
    explanation: "$3x + 4y = 25$。"
  },
  {
    id: "M-033", subject: "math", block: 2, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sin 15^\\circ \\cos 15^\\circ$ の値を求めよ。（2倍角の公式）",
    answer: "1/4", acceptedAnswers: ["1/4"],
    hint: "$\\sin 30^\\circ = 2\\sin 15^\\circ \\cos 15^\\circ$。",
    explanation: "$\\frac{1}{2}\\sin 30^\\circ = \\frac{1}{4}$。"
  },
  {
    id: "M-034", subject: "math", block: 2, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_{10} 2 + \\log_{10} 5$ の値を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "$\\log_{10}(2 \\cdot 5)$。",
    explanation: "$\\log_{10} 10 = 1$。"
  },
  {
    id: "M-035", subject: "math", block: 2, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "曲線 $y = x^2$ 上の点 $(1, 1)$ における接線の傾きを求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$y' = 2x$ に $x=1$ を代入。",
    explanation: "傾きは $2 \\cdot 1 = 2$。"
  },
  {
    id: "M-036", subject: "math", block: 2, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_{-1}^{1} (x^2 + 1)\\,dx$ の値を求めよ。",
    answer: "8/3", acceptedAnswers: ["8/3"],
    hint: "偶関数なので $2\\int_0^1 (x^2+1)\\,dx$。",
    explanation: "$2\\left[\\frac{x^3}{3} + x\\right]_0^1 = \\frac{8}{3}$。"
  },
  {
    id: "M-037", subject: "math", block: 2, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "初項 $2$、公比 $3$ の等比数列の初項から第4項までの和を求めよ。",
    answer: "80", acceptedAnswers: ["80"],
    hint: "$2(3^4 - 1)/(3 - 1)$。",
    explanation: "$2 + 6 + 18 + 54 = 80$。"
  },
  {
    id: "M-038", subject: "math", block: 2, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{10} k$ の値を求めよ。",
    answer: "55", acceptedAnswers: ["55"],
    hint: "$n(n+1)/2$。",
    explanation: "$10 \\cdot 11 / 2 = 55$。"
  },
  {
    id: "M-039", subject: "math", block: 2, unit: "ベクトル", level: "基礎", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (3, -4)$ の大きさ $|\\vec{a}|$ を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$\\sqrt{3^2 + (-4)^2}$。",
    explanation: "$\\sqrt{9+16} = 5$。"
  },
  {
    id: "M-040", subject: "math", block: 2, unit: "確率分布", level: "基礎", type: "fill", isProof: false,
    prompt: "期待値 $E(X) = 4$ のとき、$E(3X + 2)$ の値を求めよ。",
    answer: "14", acceptedAnswers: ["14"],
    hint: "$aE(X)+b$。",
    explanation: "$3 \\cdot 4 + 2 = 14$。"
  }
);
