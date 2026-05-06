function calculatePercentage(oldPrice, newPrice) {
    return Number((((newPrice - oldPrice) / oldPrice) * 100).toFixed(2))
}

function detectChanges(oldProducts, newProducts) {
    if (!oldProducts || oldProducts.length === 0) {
        return []
    }

    const changes = []

    const oldMap = new Map()
    const newMap = new Map()

    oldProducts.forEach(p => oldMap.set(p.title, p))
    newProducts.forEach(p => newMap.set(p.title, p))

    for (const [title, newProduct] of newMap.entries()) {
        if (!oldMap.has(title)) {
            changes.push({
                type: "new",
                product: newProduct
            })
            continue
        }

        const oldProduct = oldMap.get(title)

        if (oldProduct.price !== newProduct.price) {
            changes.push({
                type: "price",
                product: newProduct,
                oldPrice: oldProduct.price,
                newPrice: newProduct.price,
                percentage: calculatePercentage(oldProduct.price, newProduct.price)
            })
        }
    }

    for (const [title, oldProduct] of oldMap.entries()) {
        if (!newMap.has(title)) {
            changes.push({
                type: "removed",
                product: oldProduct
            })
        }
    }

    return changes
}

module.exports = detectChanges
