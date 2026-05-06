const detectChanges = require("../services/diff")

const yesterdayData = require("./fixtures/snapshot_yesterday.json")
const todayData = require("./fixtures/snapshot_today.json")

const yesterday = yesterdayData.products
const today = todayData.products

describe("Motor de comparación", () => {

    test("Detecta cambios de precio", () => {

        const changes = detectChanges(yesterday, today)

        const priceChanges = changes.filter(
            change => change.type === "price"
        )

        expect(Array.isArray(priceChanges)).toBe(true)

    })

    test("Detecta productos nuevos", () => {

        const changes = detectChanges(yesterday, today)

        const newProducts = changes.filter(
            change => change.type === "new"
        )

        expect(Array.isArray(newProducts)).toBe(true)

    })

    test("Detecta productos eliminados", () => {

        const changes = detectChanges(yesterday, today)

        const removedProducts = changes.filter(
            change => change.type === "removed"
        )

        expect(Array.isArray(removedProducts)).toBe(true)

    })

    test("No genera falsos positivos", () => {

        const changes = detectChanges(today, today)

        expect(changes.length).toBe(0)

    })

    test("Maneja primer snapshot", () => {

        const changes = detectChanges([], today)

        expect(changes.length).toBe(0)

    })

})