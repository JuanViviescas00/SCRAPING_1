require("dotenv").config()

const express = require("express")
const cors = require("cors")

const connectDB = require("./db/mongo")

const snapshotRoutes = require("./routes/snapshots")
const changesRoutes = require("./routes/changes")
const healthRoutes = require("./routes/health")

const app = express()

connectDB()

app.use(cors())
app.use(express.json())

app.use("/snapshots", snapshotRoutes)
app.use("/changes", changesRoutes)
app.use("/health", healthRoutes)

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`API corriendo en puerto ${PORT}`)
})