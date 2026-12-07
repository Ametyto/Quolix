from flask import Flask, render_template, send_from_directory, url_for
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///proj.db'
db = SQLAlchemy(app)


class Useru(db.Model):
    userid = db.Column(db.Integer, primary_key=True)
    login = db.Column(db.String, nullable=False)
    password = db.Column(db.String, nullable=False)
    username = db.Column(db.String(20), nullable=False)
    slot1 = db.Column(db.Integer, primary_key=True)
    slot2 = db.Column(db.Integer, primary_key=True)
    slot3 = db.Column(db.Integer, primary_key=True)
    slot4 = db.Column(db.Integer, primary_key=True)
    slot5 = db.Column(db.Integer, primary_key=True)

    def __repr__(self):
        return '<Useru %r>' % self.id
    


@app.route('/')
def index():
    return render_template("main.html")

if __name__ == "__main__":
    app.run(debug=True, use_reloader=True)