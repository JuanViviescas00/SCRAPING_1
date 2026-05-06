const express = require("express")
const router = express.Router()

const Snapshot = require("../models/Snapshot")
const Change = require("../models/Change")
const detectChanges = require("../services/diff")

router.post("/", async (req, res) => {
    try {
        const { source, products } = req.body

        if (!source || !Array.isArray(products)) {
            return res.status(400).json({
                error: "Payload invalido"
            })
        }

        const lastSnapshot = await Snapshot.findOne().sort({ createdAt: -1 })

        const snapshot = await Snapshot.create({
            source,
            products
        })

        let changes = []

        if (lastSnapshot) {
            changes = detectChanges(lastSnapshot.products, products)

            if (changes.length > 0) {
                await Change.insertMany(changes)
            }
        }

        res.status(201).json({
            message: "Snapshot guardado",
            changesDetected: changes.length,
            changes
        })

    } catch (error) {
        res.status(500).json({
            error: "Error interno"
        })
    }
})

module.exports = router
