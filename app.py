from flask import Flask, render_template, request, redirect, url_for, session
import requests

app = Flask(__name__)
app.secret_key = "dev"

@app.route("/", methods=["GET", "POST"])
def login():
    error = False

    if request.method == "POST":
        dni = request.form["dni"]
        codigo = request.form["codigo"]

        response = requests.post(
            "http://localhost:3000/validar-trabajador",
            json={
                "dni": dni,
                "codigo_trabajador": codigo
            }
        )

        resultado = response.json()

        if resultado.get("valido"):
            session["trabajador"] = resultado["trabajador"]
            return redirect(url_for("bienvenida"))
        else:
            error = True

    return render_template("login.html", error=error)

@app.route("/bienvenida")
def bienvenida():
    trabajador = session.get("trabajador")

    if not trabajador:
        return redirect(url_for("login"))

    return render_template("bienvenida.html", trabajador=trabajador)

if __name__ == "__main__":
    app.run(debug=True)
