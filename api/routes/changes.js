const express = require("express")
const router = express.Router()

const Change = require("../models/Change")

router.get("/", async (req, res) => {
    try {
        const { since, type } = req.query

        let filter = {}

        if (since) {
            filter.createdAt = {
                $gte: new Date(since)
            }
        }

        if (type) {
            filter.type = type
        }

        const changes = await Change.find(filter)

        res.json(changes)

    } catch (error) {
        res.status(500).json({
            error: "Error obteniendo cambios"
        })
    }
})

module.exports = router
