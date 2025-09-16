# backend/app.py
from flask import Flask, request, jsonify
from flask_cors import CORS
import os, json

app = Flask(__name__)
CORS(app)  # allow frontend to call this API

USERS_FILE = "users.json"

# load users from file or create default
if os.path.exists(USERS_FILE):
    with open(USERS_FILE, "r") as f:
        try:
            users = json.load(f)
        except:
            users = {}
else:
    users = {"test@example.com": "123456"}  # sample user
    with open(USERS_FILE, "w") as f:
        json.dump(users, f, indent=2)

# sample buildings list (you can change coords to your campus)
buildings = [
    {"name": "Main Block", "lat": 28.5450, "lng": 77.1920, "desc": "Central classrooms & admin"},
    {"name": "Library", "lat": 28.5460, "lng": 77.1930, "desc": "Open 8am–10pm"},
    {"name": "Cafeteria", "lat": 28.5446, "lng": 77.1917, "desc": "Food court & coffee"},
    {"name": "Admin Office", "lat": 28.5456, "lng": 77.1940, "desc": "Office hours 9am–5pm"}
]

@app.route("/")
def root():
    return "MapMyCampus backend is running"

# ----- Signup -----
@app.route("/signup", methods=["POST"])
def signup():
    data = request.json or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""
    if not email or not password:
        return jsonify({"success": False, "message": "Email and password required"}), 400
    if email in users:
        return jsonify({"success": False, "message": "User already exists"}), 409
    # basic password length check
    if len(password) < 4:
        return jsonify({"success": False, "message": "Password too short"}), 400

    users[email] = password
    with open(USERS_FILE, "w") as f:
        json.dump(users, f, indent=2)
    return jsonify({"success": True, "message": "Signup successful", "email": email}), 201

# ----- Login -----
@app.route("/login", methods=["POST"])
def login():
    data = request.json or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""
    if not email or not password:
        return jsonify({"success": False, "message": "Email and password required"}), 400
    if users.get(email) == password:
        return jsonify({"success": True, "message": "Login successful", "email": email})
    return jsonify({"success": False, "message": "Invalid email or password"}), 401

# ----- Get buildings -----
@app.route("/buildings", methods=["GET"])
def get_buildings():
    return jsonify({"success": True, "buildings": buildings})

# ----- Get user info by email -----
@app.route("/user", methods=["GET"])
def get_user():
    email = (request.args.get("email") or "").strip().lower()
    if not email:
        return jsonify({"success": False, "message": "email query param required"}), 400
    if email in users:
        # extend later with more profile fields
        return jsonify({"success": True, "user": {"email": email}})
    return jsonify({"success": False, "message": "User not found"}), 404

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=True)