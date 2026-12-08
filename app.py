from flask import Flask, render_template, url_for, request, session, redirect
from flask_sqlalchemy import SQLAlchemy
import os
import uuid
import secrets

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = f"sqlite:///{app.root_path}/instance/proj.db"
app.config['MAX_CONTENT_LENGTH'] = 2 * 1024 * 1024 
db = SQLAlchemy(app)

app.secret_key = secrets.token_hex(32)

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif'}
MAX_SLOTS = 15
   
def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def parse_slots(slots_str):
    """Безопасный разбор строки со слотами драконов в словарь."""
    slots_dict = {}
    if not slots_str or slots_str == ';':
        return slots_dict
    slot_list = [s for s in slots_str.split(';') if s]
    for i, slot_str in enumerate(slot_list):
        slotval = slot_str.split(', ')
        if len(slotval) >= 5:
            slots_dict[f'slot{i}'] = {
                'dr_spec': slotval[0],
                'dr_base': slotval[1],
                'dr_eye': slotval[2],
                'dr_mut': slotval[3],
                'dr_name': slotval[4]
            }
    return slots_dict

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    login = db.Column(db.String, nullable=False)
    password = db.Column(db.String, nullable=False)
    desc = db.Column(db.Text)
    ava = db.Column(db.String)
    slots = db.Column(db.String)

    def __repr__(self):
        return '<User %r>' % self.id

@app.route('/')
def index():
    page_vars = {}
    user_id = session.get('userid')
    if user_id is not None:
        user = User.query.filter_by(id=user_id).first()
        if user:
            page_vars['user'] = user
            page_vars['slots'] = parse_slots(user.slots)
        else:
            session.clear()
    return render_template("main.html", page_vars=page_vars)


@app.route('/signup', methods=['POST'])
def signup():
    login = str(request.form.get('login', '')).strip().lower()[:30]
    password = str(request.form.get('password', '')).strip()[:50]

    if len(password) == 0 or len(login) == 0:
        return render_template('error.html', error={
            'title': "Произошла ошибка!",
            'text': "Пароль или логин пуст."
        })

    if User.query.filter_by(login=login).first():
        return render_template('error.html', error={
            'title': "Произошла ошибка!",
            'text': "Такой логин уже существует."
        })

    new_user = User(login=login, password=password)
    db.session.add(new_user)
    db.session.commit()
    session['userid'] = new_user.id
    return redirect(url_for('index'))


@app.route('/logout')
def logout():
    session.clear()
    return redirect(url_for('index'))


@app.route('/signin', methods=['POST'])
def signin():
    login = str(request.form.get('login', '')).strip().lower()
    password = str(request.form.get('password', '')).strip()

    if len(password) == 0 or len(login) == 0:
        return render_template('error.html', error={
            'title': "Произошла ошибка!",
            'text': "Пароль или логин пуст."
        })
    user = User.query.filter_by(login=login, password=password).first()
    if not user:
        return render_template('error.html', error={
            'title': "Произошла ошибка!",
            'text': "Логин и пароль не совпадают или аккаунта не существует."
        })
    
    session['userid'] = user.id
    return redirect(url_for('index'))


@app.route('/search', methods=['POST'])
def search():
    user_id = session.get('userid')
    if user_id is None:
        return redirect(url_for('index'))

    login = str(request.form.get('nick', '')).strip().lower()
    suser = User.query.filter_by(login=login).first()
    if not suser:
        return render_template('error.html', error={
            'title': "Произошла ошибка!",
            'text': "Такой пользователь не существует!"
        })

    current_user = User.query.filter_by(id=user_id).first()
    page_vars = {
        'user': current_user,
        'slots': parse_slots(current_user.slots) if current_user else {},
        'suser': suser,
        'sslots': parse_slots(suser.slots)
    }
    return render_template("main.html", page_vars=page_vars)


@app.route('/confirm', methods=['POST'])
def confirm():
    user_id = session.get('userid')
    if user_id is not None:
        name = str(request.form.get('us_name', '')).strip().lower()[:30]
        descr = str(request.form.get('us_desc', '')).strip()
        user_obj = User.query.filter_by(id=user_id).first()

        if not user_obj:
            session.clear()
            return redirect(url_for('index'))

        if len(descr) > 255:
            return render_template('error.html', error={
                'title': "Произошла ошибка!",
                'text': "Длина описания превышает 255 символов."
            })

        if name != '' and name != user_obj.login and User.query.filter_by(login=name).first():
            return render_template('error.html', error={
                'title': "Произошла ошибка!",
                'text': "Такой логин уже существует."
            })

        if name != '':
            user_obj.login = name
        if descr != '':
            user_obj.desc = descr

        db.session.commit()
    return redirect(url_for('index'))


@app.route('/uploadava', methods=['POST'])
def uploadava():
    user_id = session.get('userid')
    if user_id is not None:
        if 'file' not in request.files:
            return render_template('error.html', error={
                'title': "Произошла ошибка!",
                'text': "Не удалось прочитать файл."
            })

        file = request.files['file']
        if file.filename == '':
            return render_template('error.html', error={
                'title': "Произошла ошибка!",
                'text': "Файл не выбран."
            })

        if not allowed_file(file.filename):
            return render_template('error.html', error={
                'title': "Произошла ошибка!",
                'text': "Разрешены только картинки (png, jpg, jpeg, gif, webp)."
            })

        ext = file.filename.rsplit('.', 1)[1].lower()
        safe_filename = f"{uuid.uuid4()}.{ext}"
        upload_folder = os.path.join(app.root_path, 'static/pictures/userfiles/ava')
        os.makedirs(upload_folder, exist_ok=True)
        file.save(os.path.join(upload_folder, safe_filename))

        user = User.query.filter_by(id=user_id).first()
        if user:
            if user.ava:
                old_path = os.path.join(upload_folder, user.ava)
                if os.path.exists(old_path):
                    os.remove(old_path)
            user.ava = safe_filename
            db.session.commit()
    return redirect(url_for('index'))


@app.route('/delete')
def delete():
    user_id = session.get('userid')
    if user_id is not None:
        user_obj = User.query.filter_by(id=user_id).first()
        if user_obj:
            if user_obj.ava:
                ava_path = os.path.join(app.root_path, 'static/pictures/userfiles/ava', user_obj.ava)
                if os.path.exists(ava_path):
                    os.remove(ava_path)
            db.session.delete(user_obj)
            db.session.commit()
        session.clear()
    return redirect(url_for('index'))


@app.route('/createdragon', methods=['POST'])
def createdragon():
    user_id = session.get('userid')
    if user_id is not None:
        user = User.query.filter_by(id=user_id).first()
        if user:
            current_slots = [s for s in (user.slots or '').split(';') if s]
            if len(current_slots) >= MAX_SLOTS:
                return render_template('error.html', error={
                    'title': "Лимит достигнут!",
                    'text': f"Можно создать не более {MAX_SLOTS} драконов."
                })

            def clean(val):
                return str(val or '').replace(',', '').replace(';', '').strip()[:40]

            current_species = clean(request.form.get('species'))
            current_base = clean(request.form.get('base'))
            current_eye = clean(request.form.get('eye'))
            current_mutation = clean(request.form.get('mutation'))
            current_name = clean(request.form.get('d_name'))

            drvalues = f"{current_species}, {current_base}, {current_eye}, {current_mutation}, {current_name};"
            user.slots = (user.slots or '') + drvalues
            db.session.commit()
    return redirect(url_for('index'))


@app.route('/deleteslot', methods=['POST'])
def deleteslot():
    user_id = session.get('userid')
    if user_id is not None:
        user = User.query.filter_by(id=user_id).first()
        raw_index = request.form.get('deleteslot', '').strip()
        if user and user.slots and raw_index.isdigit():
            slot_index = int(raw_index)
            slot_list = [s for s in user.slots.split(';') if s]
            if 0 <= slot_index < len(slot_list):
                slot_list.pop(slot_index)
                user.slots = ';'.join(slot_list) + ';' if slot_list else None
                db.session.commit()
    return redirect(url_for('index'))

if __name__ == "__main__":
    os.makedirs(os.path.join(app.root_path, 'instance'), exist_ok=True)
    
    with app.app_context():
        db.create_all()
        
    app.run(debug=False)