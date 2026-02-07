from flask import Flask, render_template, request, redirect, url_for
import os

app = Flask(__name__)

@app.get("/")
def index():
    return render_template("index.html")

@app.post("/answer")
def answer():
    choice = request.form.get("choice", "")
    if choice == "yes":
        return redirect(url_for("yes"))
    return redirect(url_for("index"))

@app.get("/yes")
def yes():
    return render_template("yes.html")

if __name__ == "__main__":
    port = int(os.environ.get('PORT', 5000))
    app.run(debug=True, host='0.0.0.0', port=port)
