from flask import Flask, request, jsonify
from pymongo import MongoClient
from datetime import datetime

app = Flask(__name__)


client = MongoClient("mongodb://mongo:27017/")
db = client["tugas_db"]
tasks_col = db["tasks"]


@app.route("/")
def home():
    return {"status": "Backend manajemen tugas aktif"}


@app.route("/tasks", methods=["POST"])
def tambah_tugas():
    data = request.json
    data["status"] = "belum"
    data["tanggal"] = datetime.now().strftime("%Y-%m-%d")
    tasks_col.insert_one(data)
    return {"status": "Tugas ditambahkan"}


@app.route("/tasks", methods=["GET"])
def get_tasks():
    data = list(tasks_col.find({}, {"_id": 0}))
    return jsonify(data)


@app.route("/tasks/selesai", methods=["POST"])
def selesai_tugas():
    judul = request.json["judul"]
    tasks_col.update_one(
        {"judul": judul},
        {"$set": {"status": "selesai"}}
    )
    return {"status": "Tugas diselesaikan"}

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
