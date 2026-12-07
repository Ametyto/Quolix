from flask import Flask, render_template, url_for, request, session, redirect
from flask_sqlalchemy import SQLAlchemy
import os
import uuid


app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = f"sqlite:///{app.root_path}/instance/proj.db"
db = SQLAlchemy(app)
app.secret_key='xCPKHpbseH'
page_vars = dict()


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
    slotnum = 0
    if session.get('userid') is not None:
        page_vars['user'] = User.query.filter(User.id == session['userid']).first()
        page_vars['slots'] = {}
        slot_values = str(db.session.query(User).filter_by(id=session.get('userid')).first().slots)
        if slot_values == '' or slot_values == ';':
            slot_values = 'None'
            db.session.query(User).filter_by(id=session.get('userid')).first().slots = None
            db.session.commit
        if slot_values != 'None':
            slotnum = len(slot_values.split(sep=';'))-1
            for i in range (slotnum):
                slotval = slot_values.split(sep=';')[i].split(', ')
                page_vars['slots']['slot'+str(i)] = {
                            'dr_spec' : slotval[0],
                            'dr_base' : slotval[1],
                            'dr_eye' : slotval[2],
                            'dr_mut' : slotval[3],
                            'dr_name' : slotval[4]
                        }
    else:
        page_vars.clear()
        slotnum = 0
    return render_template("main.html",page_vars=page_vars)


@app.route('/signup', methods=['POST'])
def signup():
    login = str(request.form['login']).strip().lower()
    password = str(request.form['password']).strip()
    q = User.query
    if q.filter(User.login == login).count()>0:
        error = dict()
        error['title'] = "Произошла ошибка!"
        error['text'] = "Такой логин уже существует."
        return render_template('error.html', error=error)
    if len(password)==0 or len(login)==0:
        error = dict()
        error['title'] = "Произошла ошибка!"
        error['text'] = "Пароль или логин пуст."
        return render_template('error.html', error=error)
    new_user=User(login=login, password=password)
    db.session.add(new_user)
    db.session.commit()
    db.session.refresh(new_user)
    session['userid']=new_user.id
    return redirect(url_for('index'))


@app.route('/logout')
def logout():
    if session.get('userid') is not None:
        session.clear()
        page_vars.clear()
    return redirect(url_for('index'))


@app.route('/signin', methods=['POST'])
def signin():
    login = str(request.form['login']).strip().lower()
    password = str(request.form['password']).strip()
    q = User.query
    if q.filter((User.login==login) and (User.password==password)).count()<0:
        error = dict()
        error['title'] = "Произошла ошибка!"
        error['text'] = "Логин и пароль не совпадают или аккаунта не существует."
        return render_template('error.html', error=error)
    if len(password)==0 or len(login)==0:
        error = dict()
        error['title'] = "Произошла ошибка!"
        error['text'] = "Пароль или логин пуст."
        return render_template('error.html', error=error)
    new_user=q.filter((User.login==login) and (User.password==password)).first()
    session['userid']=new_user.id
    return redirect(url_for('index'))


@app.route('/search', methods=['POST'])
def search():
    if session.get('userid') is not None:
        login = str(request.form['nick']).strip().lower()
        q = User.query
        if q.filter(User.login==login).count()==0:
            error = dict()
            error['title'] = "Произошла ошибка!"
            error['text'] = "Такой пользователь не существует!"
            return render_template('error.html', error=error)
        page_vars['suser'] = User.query.filter(User.login == login).first()
        page_vars['sslots'] = {}
        slot_values = str(db.session.query(User).filter_by(login=login).first().slots)
        if slot_values != 'None':
            slotnum = len(slot_values.split(sep=';'))-1
            for i in range (slotnum):
                slotval = slot_values.split(sep=';')[i].split(', ')
                page_vars['sslots']['slot'+str(i)] = {
                            'dr_spec' : slotval[0],
                            'dr_base' : slotval[1],
                            'dr_eye' : slotval[2],
                            'dr_mut' : slotval[3],
                            'dr_name' : slotval[4]
                        }
    else:
        page_vars.clear()
    return redirect(url_for('index'))


@app.route('/confirm', methods=['POST'])
def confirm():
    if session.get('userid') is not None:
        name = str(request.form['us_name']).strip().lower()    
        descr = str(request.form['us_desc']).strip()
        q = User.query
        user_id = session.get('userid')
        user_obj = q.filter_by(id=user_id).first()

        if len(descr)>255:
            error = dict()
            error['title'] = "Произошла ошибка!"
            error['text'] = "Длина описания превышает 255 символов."
            return render_template('error.html', error=error)
        if q.filter(User.login == name).count()>0:
            error = dict()
            error['title'] = "Произошла ошибка!"
            error['text'] = "Такой логин уже существует."
            return render_template('error.html', error=error)
        
        if name=='':
            name = user_obj.login
        if descr=='':
            descr = user_obj.desc
            
        user = db.session.query(User).filter_by(id=user_id).first()
        user.login = name
        user.desc = descr
        db.session.commit()
    else:
        page_vars.clear()
    return redirect(url_for('index'))


@app.route('/uploadava', methods=['POST'])
def uploadava():
    if session.get('userid') is not None:
        if request.method == 'POST':
            user_id = session.get('userid')
            q = User.query
            if 'file' not in request.files:
                error = dict()
                error['title'] = "Произошла ошибка!"
                error['text'] = "Не удалось прочитать файл."
                return render_template('error.html', error=error)
            file = request.files['file']
            if file.filename =='':
                error = dict()
                error['title'] = "Произошла ошибка!"
                error['text'] = "Файл не выбран"
                return render_template('error.html', error=error)
            if q.filter(User.ava == file.filename).count()>0:
                splitted = file.filename.split(sep='.')
                file.filename = str(uuid.uuid1())+'.'+splitted[-1]
            file.save(os.path.join('static/pictures/userfiles/ava', file.filename))
            user = db.session.query(User).filter_by(id=user_id).first()
            user.ava = file.filename
            db.session.commit()
    else:
        page_vars.clear()
    return redirect(url_for('index'))


@app.route('/delete')
def delete():
    user_id = session.get('userid')
    if user_id is not None:
        user_obj = User.query.filter_by(id=user_id).first()
        if user_obj is None:
            session.clear()
            page_vars.clear()
        else:
            db.session.query(User).filter_by(id=user_id).delete()
            db.session.commit()
            session.clear()
            if 'user' in page_vars:
                page_vars.clear()
    else:
        page_vars.clear()
    
    #db.session.query(User).delete()
    #db.session.commit()
    return redirect(url_for('index'))


@app.route('/createdragon', methods=['POST'])
def createdragon():
    if session.get('userid') is not None:
        user_id = session.get('userid')
        user = db.session.query(User).filter_by(id=user_id).first()
        current_species = str(request.form['species']).strip()
        current_base = str(request.form['base']).strip()
        current_eye = str(request.form['eye']).strip()
        current_mutation = str(request.form.get('mutation')).strip()
        current_name = str(request.form.get('d_name')).strip()
        drvalues = current_species+', '+current_base+', '+current_eye+', '+current_mutation+', '+current_name+';'
        if user.slots == None:
            user.slots = drvalues
        else:
            user.slots = user.slots+drvalues
        db.session.commit()
    return redirect(url_for('index'))


@app.route('/deleteslot', methods=['POST'])
def deleteslot():
    if session.get('userid') is not None:
        user_id = session.get('userid')
        user = db.session.query(User).filter_by(id=user_id).first()
        slot_index = request.form.get('deleteslot').strip()
        slot_values = str(user.slots).split(sep=';')
        slot_values.pop(int(slot_index))
        new_values = ";".join(slot_values)
        user.slots = new_values
        db.session.commit()
    return redirect(url_for('index'))


if __name__ == "__main__":
    app.run(debug=True, use_reloader=True)