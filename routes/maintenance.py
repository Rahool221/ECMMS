# from flask import Blueprint, request, jsonify
# from db import maintenance_col, complaints_col
# from utils import now_iso, oid
# from middleware.auth_guard import auth_required

# maintenance_bp = Blueprint("maintenance", __name__, url_prefix="/api/maintenance")

# @maintenance_bp.post("/")
# @auth_required(roles=["TECHNICIAN"])
# def add_record():
#     data = request.json or {}
#     complaintId = data.get("complaintId")
#     workDone = data.get("workDone")

#     if not complaintId or not workDone:
#         return jsonify({"error": "complaintId and workDone required"}), 400

#     # must be assigned to technician
#     complaint = complaints_col.find_one({"_id": oid(complaintId)})
#     if not complaint:
#         return jsonify({"error": "Complaint not found"}), 404

#     if complaint.get("assignedTechnicianId") != request.user["userId"]:
#         return jsonify({"error": "Not assigned to you"}), 403

#     record = {
#         "complaintId": complaintId,
#         "technicianId": request.user["userId"],
#         "workDone": workDone,
#         "partsUsed": data.get("partsUsed", []),
#         "cost": data.get("cost", 0),
#         "startedAt": data.get("startedAt"),
#         "completedAt": data.get("completedAt"),
#         "createdAt": now_iso()
#     }
#     maintenance_col.insert_one(record)
#     return jsonify({"message": "Maintenance record saved"}), 201

# @maintenance_bp.get("/<complaint_id>")
# @auth_required(roles=["ADMIN", "TECHNICIAN", "CONSUMER"])
# def get_records(complaint_id):
#     items = list(maintenance_col.find({"complaintId": complaint_id}).sort("createdAt", -1))
#     for r in items:
#         r["_id"] = str(r["_id"])
#     return jsonify(items)

from flask import Blueprint, request, jsonify
from db import maintenance_col
from middleware.auth_guard import auth_required
from utils import oid, now_iso

maintenance_bp = Blueprint("maintenance", __name__, url_prefix="/api/maintenance")


@maintenance_bp.post("")
@auth_required(roles=["TECHNICIAN"])
def add_maintenance():
    data = request.json or {}

    complaintId = data.get("complaintId")
    workDone = data.get("workDone")
    materialsUsed = data.get("materialsUsed")
    cost = data.get("cost")

    if not complaintId or not workDone:
        return jsonify({"error": "complaintId and workDone required"}), 400

    record = {
        "complaintId": oid(complaintId),
        "technicianId": oid(request.user["userId"]),
        "workDone": workDone,
        "materialsUsed": materialsUsed,
        "cost": cost,
        "createdAt": now_iso()
    }

    maintenance_col.insert_one(record)

    return jsonify({"message": "Maintenance record added"}), 201
