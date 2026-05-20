print(" complaints.py LOADED")

from flask import Blueprint, request, jsonify
from middleware.auth_guard import auth_required
from db import complaints_col, users_col, maintenance_col
from utils import now_iso, oid

complaints_bp = Blueprint("complaints", __name__, url_prefix="/api/complaints")

# =========================
# CONSUMER: CREATE COMPLAINT
# =========================
@complaints_bp.post("")
@complaints_bp.post("/")
@auth_required(roles=["CONSUMER"])
def create_complaint():
    data = request.json or {}

    category = data.get("category")
    description = data.get("description")
    priority = data.get("priority")
    location = data.get("locationText")

    if not all([category, description, priority, location]):
        return jsonify({"error": "All fields required"}), 400

    complaints_col.insert_one({
        "category": category,
        "description": description,
        "priority": priority,
        "locationText": location,
        "status": "PENDING",
        "consumerId": oid(request.user["userId"]),
        "assignedTechnicianId": None,
        "createdAt": now_iso(),
        "updatedAt": now_iso()
    })

    return jsonify({"message": "Complaint submitted successfully"}), 201


# =========================
# CONSUMER: MY COMPLAINTS
# =========================
@complaints_bp.get("/my")
@auth_required(roles=["CONSUMER"])
def my_complaints():
    uid = oid(request.user["userId"])
    items = list(complaints_col.find({"consumerId": uid}).sort("createdAt", -1))

    for c in items:
        c["_id"] = str(c["_id"])
        c["consumerId"] = str(c["consumerId"])
        if c.get("assignedTechnicianId"):
            c["assignedTechnicianId"] = str(c["assignedTechnicianId"])

    return jsonify(items), 200


# =========================
# ADMIN: VIEW ALL COMPLAINTS
# =========================
@complaints_bp.get("/")
@auth_required(roles=["ADMIN"])
def all_complaints():
    items = list(complaints_col.find().sort("createdAt", -1))

    for c in items:
        c["_id"] = str(c["_id"])
        if c.get("consumerId"):
            c["consumerId"] = str(c["consumerId"])
        if c.get("assignedTechnicianId"):
            c["assignedTechnicianId"] = str(c["assignedTechnicianId"])

    return jsonify(items), 200


# =========================
# ADMIN: ASSIGN TECHNICIAN
# =========================
@complaints_bp.patch("/<complaint_id>/assign")
@auth_required(roles=["ADMIN"])
def assign_technician(complaint_id):
    data = request.json or {}
    technician_id = data.get("technicianId")

    if not technician_id:
        return jsonify({"error": "technicianId required"}), 400

    tech = users_col.find_one({"_id": oid(technician_id), "role": "TECHNICIAN"})
    if not tech:
        return jsonify({"error": "Technician not found"}), 404

    res = complaints_col.update_one(
        {"_id": oid(complaint_id)},
        {"$set": {
            "assignedTechnicianId": oid(technician_id),
            "status": "ASSIGNED",
            "updatedAt": now_iso()
        }}
    )

    if res.matched_count == 0:
        return jsonify({"error": "Complaint not found"}), 404

    return jsonify({"message": "Technician assigned"}), 200


# =========================
# TECHNICIAN: VIEW ASSIGNED
# =========================
@complaints_bp.get("/assigned")
@auth_required(roles=["TECHNICIAN"])
def assigned_to_me():
    uid = oid(request.user["userId"])
    items = list(complaints_col.find({"assignedTechnicianId": uid}).sort("createdAt", -1))

    for c in items:
        c["_id"] = str(c["_id"])
        c["assignedTechnicianId"] = str(c["assignedTechnicianId"])
        if c.get("consumerId"):
            c["consumerId"] = str(c["consumerId"])

    return jsonify(items), 200


# =========================
# TECHNICIAN: UPDATE STATUS + MAINTENANCE
# =========================
@complaints_bp.patch("/<complaint_id>/status")
@auth_required(roles=["TECHNICIAN"])
def update_status(complaint_id):
    data = request.json or {}
    status = data.get("status")

    if status not in ["IN_PROGRESS", "RESOLVED"]:
        return jsonify({"error": "Invalid status"}), 400

    uid = oid(request.user["userId"])

    complaint = complaints_col.find_one_and_update(
        {"_id": oid(complaint_id), "assignedTechnicianId": uid},
        {"$set": {"status": status, "updatedAt": now_iso()}},
        return_document=True
    )

    if not complaint:
        return jsonify({"error": "Not assigned to you"}), 404

    if status == "RESOLVED":
        workDone = data.get("workDone")
        materialsUsed = data.get("materialsUsed")
        cost = data.get("cost")

        if not all([workDone, materialsUsed]) or cost is None:
            return jsonify({"error": "Maintenance details required"}), 400

        maintenance_col.insert_one({
            "complaintId": complaint["_id"],
            "technicianId": uid,
            "workDone": workDone,
            "materialsUsed": materialsUsed,
            "cost": cost,
            "createdAt": now_iso()
        })

    return jsonify({"message": "Status updated"}), 200


print(" complaints blueprint ACTIVE")
