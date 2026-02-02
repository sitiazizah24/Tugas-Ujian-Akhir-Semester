const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", async (req, res) => {
    const response = await axios.get("http://backend:5000/tasks");

    let html = `
    <html>
    <head>
        <title>Manajemen Tugas</title>
        <style>
            body {
                font-family: Arial, sans-serif;
                background: #f2f4f7;
                padding: 30px;
            }
            .container {
                max-width: 900px;
                margin: auto;
            }
            h1 {
                text-align: center;
                margin-bottom: 30px;
            }
            .form-box {
                background: white;
                padding: 20px;
                border-radius: 8px;
                margin-bottom: 30px;
                box-shadow: 0 2px 6px rgba(0,0,0,0.1);
            }
            .form-box h3 {
                margin-bottom: 15px;
            }
            label {
                display: block;
                margin-top: 10px;
            }
            input {
                width: 100%;
                padding: 8px;
                margin-top: 5px;
            }
            button {
                margin-top: 15px;
                padding: 10px 16px;
                background: #007bff;
                color: white;
                border: none;
                border-radius: 5px;
                cursor: pointer;
            }
            .tasks {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
                gap: 20px;
            }
            .task-card {
                background: white;
                padding: 15px;
                border-radius: 8px;
                box-shadow: 0 2px 6px rgba(0,0,0,0.1);
            }
            .task-card h4 {
                margin-bottom: 8px;
            }
            .task-card p {
                font-size: 14px;
                color: #555;
            }
            .status-belum {
                color: #dc3545;
                font-weight: bold;
            }
            .status-selesai {
                color: #28a745;
                font-weight: bold;
            }
            .btn-selesai {
                margin-top: 10px;
                background: #28a745;
            }
        </style>
    </head>
    <body>
    <div class="container">

        <h1>Manajemen Tugas</h1>

        <!-- FORM TAMBAH TUGAS -->
        <div class="form-box">
            <h3>Tambah Tugas Baru</h3>
            <form method="POST" action="/tambah">
                <label>Judul Tugas</label>
                <input name="judul" required>

                <label>Deskripsi</label>
                <input name="deskripsi">

                <button type="submit">Tambah Tugas</button>
            </form>
        </div>

        <!-- DAFTAR TUGAS -->
        <div class="tasks">
    `;

    response.data.forEach(t => {
        html += `
        <div class="task-card">
            <h4>${t.judul}</h4>
            <p>${t.deskripsi || "Tidak ada deskripsi"}</p>
            <p>Status: 
                <span class="${t.status === "belum" ? "status-belum" : "status-selesai"}">
                    ${t.status}
                </span>
            </p>
        `;

        if (t.status === "belum") {
            html += `
            <form method="POST" action="/selesai">
                <input type="hidden" name="judul" value="${t.judul}">
                <button class="btn-selesai">Tandai Selesai</button>
            </form>
            `;
        }

        html += `
        </div>
        `;
    });

    html += `
        </div>

    </div>
    </body>
    </html>
    `;

    res.send(html);
});


app.post("/tambah", async (req, res) => {
    await axios.post("http://backend:5000/tasks", {
        judul: req.body.judul,
        deskripsi: req.body.deskripsi
    });
    res.redirect("/");
});


app.post("/selesai", async (req, res) => {
    await axios.post("http://backend:5000/tasks/selesai", {
        judul: req.body.judul
    });
    res.redirect("/");
});

app.listen(3000, () => {
    console.log("Frontend manajemen tugas aktif di port 3000");
});
