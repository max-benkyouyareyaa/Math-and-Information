window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  {
    id: "M-141", subject: "math", block: 8, unit: "二次関数", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = x^2 - 2x + 3$ の頂点の座標を求めよ。（例: (1,2)）",
    answer: "(1,2)", acceptedAnswers: ["(1,2)", "(1, 2)"],
    hint: "平方完成して $y = (x - 1)^2 + 2$。",
    explanation: "頂点は $(1, 2)$。"
  },
  {
    id: "M-142", subject: "math", block: 8, unit: "二次不等式", level: "標準", type: "choice", isProof: false,
    prompt: "二次不等式 $x^2 - 9 > 0$ の解はどれか。",
    choices: ["x < -3, 3 < x", "-3 < x < 3", "x > 3", "x < -3"], answer: "x < -3, 3 < x",
    hint: "$(x + 3)(x - 3) > 0$。",
    explanation: "下に凸の放物線が $x$ 軸より上にある範囲は $x < -3$ または $3 < x$。"
  },
  {
    id: "M-143", subject: "math", block: 8, unit: "図形と方程式", level: "標準", type: "fill", isProof: false,
    prompt: "2点 $A(0, 0), B(6, 8)$ を $1:2$ に内分する点の座標を求めよ。（例: (2,8/3)）",
    answer: "(2,8/3)", acceptedAnswers: ["(2,8/3)", "(2, 8/3)"],
    hint: "$\\frac{2A + 1B}{1 + 2}$。",
    explanation: "内分点は $\\left(2, \\frac{8}{3}\\right)$。"
  },
  {
    id: "M-144", subject: "math", block: 8, unit: "円の方程式", level: "標準", type: "fill", isProof: false,
    prompt: "円 $x^2 + y^2 = 9$ と直線 $x = 3$ の共有点の個数を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "半径 $3$ の円に接する直線。",
    explanation: "共有点は $(3, 0)$ の1個。"
  },
  {
    id: "M-145", subject: "math", block: 8, unit: "三角関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\cos 2\\theta = 2\\cos^2\\theta - 1$ を用いて、$\\cos\\theta = \\frac{1}{2}$ のとき $\\cos 2\\theta$ を求めよ。",
    answer: "-1/2", acceptedAnswers: ["-1/2", "-0.5"],
    hint: "$2(1/4) - 1$。",
    explanation: "$\\frac{1}{2} - 1 = -\\frac{1}{2}$。"
  },
  {
    id: "M-146", subject: "math", block: 8, unit: "指数・対数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_3 27 - \\log_3 9$ の値を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "$\\log_3(27/9) = \\log_3 3$。",
    explanation: "$3 - 2 = 1$。"
  },
  {
    id: "M-147", subject: "math", block: 8, unit: "対数関数", level: "標準", type: "fill", isProof: false,
    prompt: "$\\log_{10} x = 3$ を満たす $x$ を求めよ。",
    answer: "1000", acceptedAnswers: ["1000", "x=1000"],
    hint: "$x = 10^3$。",
    explanation: "$10^3 = 1000$。"
  },
  {
    id: "M-148", subject: "math", block: 8, unit: "微分法", level: "標準", type: "fill", isProof: false,
    prompt: "関数 $f(x) = x^3 - 3x^2$ が極小値をとるときの $x$ の値を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$f'(x) = 3x(x - 2) = 0$ より $x = 2$ で極小。",
    explanation: "$x = 2$ で極小値 $-4$ をとる。"
  },
  {
    id: "M-149", subject: "math", block: 8, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^2 (4x - x^2)\\,dx$ の値を求めよ。",
    answer: "16/3", acceptedAnswers: ["16/3"],
    hint: "$\\left[2x^2 - \\frac{x^3}{3}\\right]_0^2$。",
    explanation: "$8 - \\frac{8}{3} = \\frac{16}{3}$。"
  },
  {
    id: "M-150", subject: "math", block: 8, unit: "積分法", level: "標準", type: "fill", isProof: false,
    prompt: "放物線 $y = -x^2 + 4$ と $x$ 軸で囲まれる図形の面積を求めよ。",
    answer: "32/3", acceptedAnswers: ["32/3"],
    hint: "交点は $x = \\pm 2$。",
    explanation: "$\\frac{1}{6} \\cdot 1 \\cdot 4^3 = \\frac{32}{3}$。"
  },
  {
    id: "M-151", subject: "math", block: 8, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "等比数列 $1, 2, 4, 8, \\dots$ の第6項を求めよ。",
    answer: "32", acceptedAnswers: ["32"],
    hint: "$2^{6-1}$。",
    explanation: "$2^5 = 32$。"
  },
  {
    id: "M-152", subject: "math", block: 8, unit: "数列", level: "標準", type: "fill", isProof: false,
    prompt: "$\\sum_{k=1}^{3} (2k + 1)$ の値を求めよ。",
    answer: "15", acceptedAnswers: ["15"],
    hint: "$3 + 5 + 7$。",
    explanation: "$3 + 5 + 7 = 15$。"
  },
  {
    id: "M-153", subject: "math", block: 8, unit: "ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (2, -1), \\vec{b} = (3, 6)$ のとき、$\\vec{a}\\cdot\\vec{b}$ の値を求めよ。",
    answer: "0", acceptedAnswers: ["0"],
    hint: "$2\\cdot 3 + (-1)\\cdot 6$。",
    explanation: "$6 - 6 = 0$（垂直）。"
  },
  {
    id: "M-154", subject: "math", block: 8, unit: "空間ベクトル", level: "標準", type: "fill", isProof: false,
    prompt: "$\\vec{a} = (0, 3, 4)$ の大きさ $|\\vec{a}|$ を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$\\sqrt{0^2 + 3^2 + 4^2}$。",
    explanation: "$\\sqrt{25} = 5$。"
  },
  {
    id: "M-155", subject: "math", block: 8, unit: "複素数平面", level: "標準", type: "fill", isProof: false,
    prompt: "複素数 $z = 2i$ の絶対値 $|z|$ を求めよ。",
    answer: "2", acceptedAnswers: ["2"],
    hint: "$\\sqrt{0^2 + 2^2}$。",
    explanation: "$|z| = 2$。"
  },
  {
    id: "M-156", subject: "math", block: 8, unit: "極限", level: "標準", type: "fill", isProof: false,
    prompt: "$\\lim_{x\\to 2} (x^2 + 3x - 1)$ の値を求めよ。",
    answer: "9", acceptedAnswers: ["9"],
    hint: "そのまま $x = 2$ を代入。",
    explanation: "$4 + 6 - 1 = 9$。"
  },
  {
    id: "M-157", subject: "math", block: 8, unit: "微分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$f(x) = \\sin x + \\cos x$ の導関数 $f'(0)$ を求めよ。",
    answer: "1", acceptedAnswers: ["1"],
    hint: "$f'(x) = \\cos x - \\sin x$。",
    explanation: "$\\cos 0 - \\sin 0 = 1$。"
  },
  {
    id: "M-158", subject: "math", block: 8, unit: "積分法（数Ⅲ）", level: "標準", type: "fill", isProof: false,
    prompt: "$\\int_0^1 3e^{3x}\\,dx$ の値を求めよ。（例: e^3-1）",
    answer: "e^3-1", acceptedAnswers: ["e^3-1"],
    hint: "$[e^{3x}]_0^1$。",
    explanation: "$e^3 - e^0 = e^3 - 1$。"
  },
  {
    id: "M-159", subject: "math", block: 8, unit: "二次曲線", level: "標準", type: "fill", isProof: false,
    prompt: "双曲線 $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$ の焦点の $x$ 座標を正の値で求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$\\sqrt{9 + 16}$。",
    explanation: "$\\sqrt{25} = 5$。"
  },
  {
    id: "M-160", subject: "math", block: 8, unit: "確率分布", level: "標準", type: "fill", isProof: false,
    prompt: "二項分布 $B(20, \\frac{1}{4})$ に従う確率変数 $X$ の期待値 $E(X)$ を求めよ。",
    answer: "5", acceptedAnswers: ["5"],
    hint: "$np$。",
    explanation: "$20 \\cdot \\frac{1}{4} = 5$。"
  }
);
