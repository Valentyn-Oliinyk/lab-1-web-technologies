// --- Інструкція з використання ---
console.log(
`Функція triangle(value1, type1, value2, type2)
value – числове значення (довжина або кут у градусах)
type – один з: "leg", "hypotenuse", "adjacent angle", "opposite angle", "angle"

Приклади:
triangle(4, "leg", 8, "hypotenuse");
triangle(30, "angle", 10, "hypotenuse");
triangle(5, "leg", 6, "leg");`
);

function triangle(val1, type1, val2, type2) {
    // Нормалізація вхідних даних
    type1 = type1?.toLowerCase();
    type2 = type2?.toLowerCase();
    let a, b, c;       // сторони
    let alpha, beta;   // кути в градусах

    // --- Перевірка коректності типів ---
    const validTypes = ["leg", "hypotenuse", "adjacent angle", "opposite angle", "angle"];
    if (!validTypes.includes(type1) || !validTypes.includes(type2)) {
        console.log("❌ Помилка: неправильний тип аргументів. Перечитайте інструкцію.");
        return "failed";
    }

    // --- Перетворення кутів у радіани для обчислень ---
    const toRad = d => d * Math.PI / 180;
    const toDeg = r => r * 180 / Math.PI;

    // --- Перевірка числових значень ---
    if (val1 <= 0 || val2 <= 0) {
        console.log("❌ Значення мають бути додатні.");
        return "failed";
    }

    // --- Допоміжна функція для обчислення відсутніх сторін/кутів ---
    function calcFromLegHyp(leg, hyp) {
        if (leg >= hyp) {
            console.log("❌ Катет не може бути більшим або рівним гіпотенузі.");
            return null;
        }
        let other = Math.sqrt(hyp**2 - leg**2);
        let angleOpp = toDeg(Math.asin(leg / hyp));
        return {a: leg, b: other, c: hyp, alpha: angleOpp, beta: 90 - angleOpp};
    }

    function calcFromTwoLegs(l1, l2) {
        let hyp = Math.sqrt(l1**2 + l2**2);
        let angleOpp = toDeg(Math.asin(l1 / hyp));
        return {a: l1, b: l2, c: hyp, alpha: angleOpp, beta: 90 - angleOpp};
    }

    function calcFromHypAngle(hyp, angle) {
        if (angle >= 90) {
            console.log("❌ Кут повинен бути гострим (<90°).");
            return null;
        }
        let a1 = hyp * Math.sin(toRad(angle));
        let b1 = hyp * Math.cos(toRad(angle));
        return {a: a1, b: b1, c: hyp, alpha: angle, beta: 90 - angle};
    }

    function calcFromLegAngle(leg, angle, isAdjacent) {
        if (angle >= 90) {
            console.log("❌ Кут повинен бути гострим (<90°).");
            return null;
        }
        let hyp, other;
        if (isAdjacent) {
            hyp = leg / Math.cos(toRad(angle));
            other = hyp * Math.sin(toRad(angle));
            return {a: other, b: leg, c: hyp, alpha: 90 - angle, beta: angle};
        } else {
            hyp = leg / Math.sin(toRad(angle));
            other = hyp * Math.cos(toRad(angle));
            return {a: leg, b: other, c: hyp, alpha: angle, beta: 90 - angle};
        }
    }

    let result = null;

    // --- Усі можливі комбінації ---
    // 1) Катет + гіпотенуза
    if ((type1 === "leg" && type2 === "hypotenuse") || (type2 === "leg" && type1 === "hypotenuse")) {
        let leg = type1 === "leg" ? val1 : val2;
        let hyp = type1 === "hypotenuse" ? val1 : val2;
        result = calcFromLegHyp(leg, hyp);
    }

    // 2) Два катети
    else if (type1 === "leg" && type2 === "leg") {
        result = calcFromTwoLegs(val1, val2);
    }

    // 3) Гіпотенуза + гострий кут
    else if ((type1 === "hypotenuse" && ["angle","adjacent angle","opposite angle"].includes(type2)) ||
             (type2 === "hypotenuse" && ["angle","adjacent angle","opposite angle"].includes(type1))) {
        let hyp = type1 === "hypotenuse" ? val1 : val2;
        let ang = ["angle","adjacent angle","opposite angle"].includes(type1) ? val1 : val2;
        result = calcFromHypAngle(hyp, ang);
    }

    // 4) Катет + кут (adjacent/opposite)
    else if ((type1 === "leg" && ["adjacent angle","opposite angle"].includes(type2)) ||
             (type2 === "leg" && ["adjacent angle","opposite angle"].includes(type1))) {
        let leg = type1 === "leg" ? val1 : val2;
        let ang = ["adjacent angle","opposite angle"].includes(type1) ? val1 : val2;
        let isAdj = (type1 === "adjacent angle" || type2 === "adjacent angle");
        result = calcFromLegAngle(leg, ang, isAdj);
    }

    if (!result) {
        console.log("❌ Несумісна або невідома комбінація типів. Перечитайте інструкцію.");
        return "failed";
    }

    // --- Вивід результатів ---
    console.log("✅ Результати обчислення:");
    console.log(`a (катет) = ${result.a.toFixed(3)}`);
    console.log(`b (катет) = ${result.b.toFixed(3)}`);
    console.log(`c (гіпотенуза) = ${result.c.toFixed(3)}`);
    console.log(`alpha (кут навпроти a) = ${result.alpha.toFixed(3)}°`);
    console.log(`beta  (кут навпроти b) = ${result.beta.toFixed(3)}°`);

    return "success";
}
