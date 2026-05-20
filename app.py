# # # # from flask import Flask
# # # # from flask_cors import CORS

# # # # from routes.auth import auth_bp
# # # # from routes.complaints import complaints_bp
# # # # from routes.maintenance import maintenance_bp

# # # # app = Flask(__name__)
# # # # CORS(app)

# # # # app.register_blueprint(auth_bp)
# # # # app.register_blueprint(complaints_bp)
# # # # app.register_blueprint(maintenance_bp)

# # # # @app.get("/")
# # # # def home():
# # # #     return {"message": "ECMMS API is running ✅"}

# # # # if __name__ == "__main__":
# # # #     app.run(debug=True, port=5000)

# # # from flask import Flask, render_template
# # # from flask_cors import CORS

# # # from routes.auth import auth_bp
# # # from routes.complaints import complaints_bp
# # # from routes.maintenance import maintenance_bp

# # # from routes.maintenance import maintenance_bp
# # # app.register_blueprint(maintenance_bp)

# # # app = Flask(__name__)
# # # CORS(app)

# # # # API blueprints
# # # app.register_blueprint(auth_bp)
# # # app.register_blueprint(complaints_bp)
# # # app.register_blueprint(maintenance_bp)

# # # # FRONTEND pages
# # # @app.get("/")
# # # def ui_home():
# # #     return render_template("index.html")

# # # @app.get("/dashboard")
# # # def ui_dashboard():
# # #     return render_template("dashboard.html")

# # # @app.get("/admin")
# # # def ui_admin():
# # #     return render_template("admin.html")

# # # @app.get("/technician")
# # # def ui_technician():
# # #     return render_template("technician.html")

# # # if __name__ == "__main__":
# # #     app.run(debug=True, port=5001)

# # # @app.route("/dashboard")
# # # def dashboard():
# # #     return render_template("dashboard.html")

# # # @app.route("/admin")
# # # def admin():
# # #     return render_template("admin.html")

# # # @app.route("/technician")
# # # def technician():
# # #     return render_template("technician.html")

# # # @app.route("/maintenance")
# # # def maintenance():
# # #     return render_template("maintenance.html")


# # from flask import Flask, render_template
# # from flask_cors import CORS

# # # ===== CREATE APP FIRST =====
# # app = Flask(__name__)
# # CORS(app)

# # # ===== IMPORT BLUEPRINTS AFTER app EXISTS =====
# # from routes.auth import auth_bp
# # from routes.complaints import complaints_bp
# # from routes.maintenance import maintenance_bp
# # from flask import Flask, render_template
# # # ===== REGISTER BLUEPRINTS =====
# # app.register_blueprint(auth_bp)
# # app.register_blueprint(complaints_bp)
# # app.register_blueprint(maintenance_bp)

# # # ===== FRONTEND ROUTES =====
# # @app.route("/")
# # def home():
# #     return render_template("index.html")

# # @app.route("/dashboard")
# # def dashboard():
# #     return render_template("dashboard.html")

# # @app.route("/admin")
# # def admin():
# #     return render_template("admin.html")

# # @app.route("/technician")
# # def technician():
# #     return render_template("technician.html")

# # @app.route("/maintenance")
# # def maintenance():
# #     return render_template("maintenance.html")



# # # ===== RUN SERVER =====
# # if __name__ == "__main__":
# #     app.run(port=5001, debug=True)


# from flask import Flask, render_template
# from flask_cors import CORS

# # ===== CREATE APP =====
# app = Flask(__name__, static_folder="static", template_folder="templates")

# CORS(app)

# # ===== IMPORT BLUEPRINTS =====
# from routes.auth import auth_bp
# from routes.complaints import complaints_bp
# from routes.maintenance import maintenance_bp

# # ===== REGISTER BLUEPRINTS =====
# app.register_blueprint(auth_bp)
# app.register_blueprint(complaints_bp)
# app.register_blueprint(maintenance_bp)

# # ===== FRONTEND ROUTES (ONLY ONE EACH) =====
# @app.route("/")
# def home():
#     return render_template("index.html")

# @app.route("/dashboard")
# def dashboard():
#     return render_template("dashboard.html")

# @app.route("/admin")
# def admin():
#     return render_template("admin.html")

# @app.route("/technician")
# def technician():
#     return render_template("technician.html")

# @app.route('/favicon.ico')
# def favicon():
#     return app.send_static_file('favicon.ico')

# # ===== RUN SERVER =====
# if __name__ == "__main__":
#     app.run(debug=True, port=5001)


from flask import Flask, render_template
from flask_cors import CORS

app = Flask(__name__, static_folder="static", template_folder="templates")
CORS(app)

from routes.auth import auth_bp
from routes.complaints import complaints_bp
from routes.maintenance import maintenance_bp

app.register_blueprint(auth_bp)
app.register_blueprint(complaints_bp)
app.register_blueprint(maintenance_bp)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/dashboard")
def dashboard():
    return render_template("dashboard.html")

@app.route("/admin")
def admin():
    return render_template("admin.html")

@app.route("/technician")
def technician():
    return render_template("technician.html")


if __name__ == "__main__":
    app.run(port=5001, debug=True)
