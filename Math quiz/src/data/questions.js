export const questionsData = {
    easy: Array.from({ length: 30 }, (_, i) => {
        const x = i + 12;
        const res = Math.floor((x * 13) / 4 + 55);
        return {
            q: `\\frac{${x} \\times 13}{4} + 55`,
            text: `(${x} * 13) / 4 + 55 = ?`,
            a: [res, res + 5, res - 3, 110].sort(() => Math.random() - 0.5),
            correct: res
        };
    }),

    medium: Array.from({ length: 30 }, (_, i) => {
        const a = i + 5;
        const res = (a * a) + Math.floor(Math.sqrt(144) * 8) - 21;
        return {
            q: `${a}^2 + \\sqrt{144} \\times 8 - 21`,
            text: `${a}² + √144 * 8 - 21 = ?`,
            a: [res, res + 15, res - 10, res + 40].sort(() => Math.random() - 0.5),
            correct: res
        };
    }),

    hard: [
        { q: "\\int x^n dx", text: "∫ x^n dx", a: ["\\frac{x^{n+1}}{n+1}+C", "\\frac{x^n}{n}+C", "nx^{n-1}+C", "x^{n+1}+C"], correct: "\\frac{x^{n+1}}{n+1}+C" },
        { q: "\\int \\frac{dx}{x}", text: "∫ dx/x", a: ["\\ln|x|+C", "x+C", "\\frac{1}{x^2}+C", "e^x+C"], correct: "\\ln|x|+C" },
        { q: "\\int e^x dx", text: "∫ e^x dx", a: ["e^x+C", "xe^x+C", "e^{x+1}+C", "\\frac{e^x}{x}+C"], correct: "e^x+C" },
        { q: "\\int a^x dx", text: "∫ a^x dx", a: ["\\frac{a^x}{\\ln a}+C", "a^x \\ln a+C", "a^x+C", "xa^{x-1}+C"], correct: "\\frac{a^x}{\\ln a}+C" },
        { q: "\\int \\sin x dx", text: "∫ sin x dx", a: ["-\\cos x+C", "\\cos x+C", "\\tan x+C", "-\sin x+C"], correct: "-\\cos x+C" },
        { q: "\\int \\cos x dx", text: "∫ cos x dx", a: ["\\sin x+C", "-\\sin x+C", "\\cos x+C", "\\tan x+C"], correct: "\\sin x+C" },
        { q: "\\int \\frac{dx}{\\cos^2 x}", text: "∫ dx/cos²x", a: ["\\text{tg } x+C", "-\\text{ctg } x+C", "\\sin x+C", "\\cos x+C"], correct: "\\text{tg } x+C" },
        { q: "\\int \\frac{dx}{\\sin^2 x}", text: "∫ dx/sin²x", a: ["-\\text{ctg } x+C", "\\text{tg } x+C", "\\cos x+C", "-\sin x+C"], correct: "-\\text{ctg } x+C" },
        { q: "\\int \\ln x dx", text: "∫ ln x dx", a: ["x \\ln x - x + C", "x \\ln x + x + C", "\\frac{1}{x}+C", "\\ln^2 x+C"], correct: "x \\ln x - x + C" },
        { q: "\\int \\frac{dx}{x^2+a^2}", text: "∫ dx/(x²+a²)", a: ["\\frac{1}{a} arctg\\frac{x}{a}+C", "arctg \\frac{x}{a}+C", "\\frac{1}{a} arcsin x+C", "\\ln|x^2+a^2|+C"], correct: "\\frac{1}{a} arctg\\frac{x}{a}+C" },
        { q: "\\int \\frac{dx}{x^2-a^2}", text: "∫ dx/(x²-a²)", a: ["\\frac{1}{2a}\\ln|\\frac{x-a}{x+a}|+C", "\\frac{1}{a}\\ln|x-a|+C", "arctg x+C", "\\frac{1}{2a}\\ln|\\frac{x+a}{x-a}|+C"], correct: "\\frac{1}{2a}\\ln|\\frac{x-a}{x+a}|+C" },
        { q: "\\int \\frac{dx}{\\sqrt{a^2-x^2}}", text: "∫ dx/√(a²-x²)", a: ["arcsin \\frac{x}{a}+C", "\\frac{1}{a} arcsin x+C", "arccos x+C", "arctg x+C"], correct: "arcsin \\frac{x}{a}+C" },
        { q: "\\int \\text{tg } x dx", text: "∫ tg x dx", a: ["-\\ln|\\cos x|+C", "\\ln|\\sin x|+C", "\\frac{1}{\\cos^2 x}+C", "\\text{ctg } x+C"], correct: "-\\ln|\\cos x|+C" },
        { q: "\\int \\text{ctg } x dx", text: "∫ ctg x dx", a: ["\\ln|\\sin x|+C", "-\\ln|\\cos x|+C", "-\sin x+C", "\\ln x+C"], correct: "\\ln|\\sin x|+C" },
        { q: "\\int \\frac{dx}{ax+b}", text: "∫ dx/(ax+b)", a: ["\\frac{1}{a}\\ln|ax+b|+C", "\\ln|ax+b|+C", "a\\ln|ax+b|+C", "ax+b+C"], correct: "\\frac{1}{a}\\ln|ax+b|+C" },
        { q: "\\int e^{ax} dx", text: "∫ e^{ax} dx", a: ["\\frac{1}{a}e^{ax}+C", "ae^{ax}+C", "e^{ax}+C", "e^a+C"], correct: "\\frac{1}{a}e^{ax}+C" },
        { q: "\\int \\arcsin x dx", text: "∫ arcsin x dx", a: ["x \\arcsin x + \\sqrt{1-x^2}+C", "x \\arcsin x - \\sqrt{1-x^2}+C", "\\frac{1}{\\sqrt{1-x^2}}+C", "arccos x+C"], correct: "x \\arcsin x + \\sqrt{1-x^2}+C" },
        { q: "\\int arctg x dx", text: "∫ arctg x dx", a: ["x arctg x - \\frac{1}{2}\\ln(1+x^2)+C", "x arctg x + C", "\\frac{1}{1+x^2}+C", "x^2+C"], correct: "x arctg x - \\frac{1}{2}\\ln(1+x^2)+C" },
        { q: "\\int \\frac{xdx}{x^2+a^2}", text: "∫ x dx/(x²+a²)", a: ["\\frac{1}{2}\\ln(x^2+a^2)+C", "\\ln(x^2+a^2)+C", "arctg x+C", "x\\ln x+C"], correct: "\\frac{1}{2}\\ln(x^2+a^2)+C" },
        { q: "\\int x e^x dx", text: "∫ x e^x dx", a: ["e^x(x-1)+C", "e^x(x+1)+C", "xe^x+C", "e^x+C"], correct: "e^x(x-1)+C" }
    ]
};