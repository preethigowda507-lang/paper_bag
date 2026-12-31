
from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import os
from datetime import datetime

app = Flask(__name__)

# Allow requests from the React development server
CORS(app, resources={
    r"/api/*": {"origins": ["http://localhost:5173"]}
})

DATABASE = os.path.join(
    os.path.dirname(os.path.abspath(__file__)),
    "enquiries.db"
)


def get_db_connection():
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    return connection


def initialize_database():
    connection = get_db_connection()

    connection.execute("""
        CREATE TABLE IF NOT EXISTS enquiries (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            phone TEXT NOT NULL,
            email TEXT,
            product TEXT,
            quantity TEXT,
            message TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
    """)

    connection.commit()
    connection.close()


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "KRAFT & CO. backend is running"
    })


@app.route("/api/enquiries", methods=["POST"])
def create_enquiry():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Invalid request data"}), 400

    name = str(data.get("name", "")).strip()
    phone = str(data.get("phone", "")).strip()
    email = str(data.get("email", "")).strip()
    product = str(data.get("product", "")).strip()
    quantity = str(data.get("quantity", "")).strip()
    message = str(data.get("message", "")).strip()

    if not name or not phone or not message:
        return jsonify({
            "error": "Name, phone and message are required."
        }), 400

    if len(name) > 100 or len(phone) > 30:
        return jsonify({"error": "Input is too long."}), 400

    if len(email) > 150 or len(product) > 150:
        return jsonify({"error": "Input is too long."}), 400

    if len(quantity) > 100 or len(message) > 3000:
        return jsonify({"error": "Input is too long."}), 400

    try:
        connection = get_db_connection()

        cursor = connection.execute("""
            INSERT INTO enquiries (
                name,
                phone,
                email,
                product,
                quantity,
                message,
                created_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?)
        """, (
            name,
            phone,
            email,
            product,
            quantity,
            message,
            datetime.now().isoformat(timespec="seconds")
        ))

        connection.commit()
        enquiry_id = cursor.lastrowid
        connection.close()

        return jsonify({
            "success": True,
            "message": "Enquiry saved successfully!",
            "enquiry_id": enquiry_id
        }), 201

    except sqlite3.Error:
        app.logger.exception("Database error")
        return jsonify({
            "error": "Unable to save enquiry. Please try again."
        }), 500


@app.route("/api/enquiries", methods=["GET"])
def get_enquiries():
    connection = get_db_connection()

    enquiries = connection.execute("""
        SELECT * FROM enquiries
        ORDER BY id DESC
    """).fetchall()

    connection.close()

    return jsonify([
        dict(enquiry) for enquiry in enquiries
    ])


initialize_database()


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )
