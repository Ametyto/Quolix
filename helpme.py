import sqlite3
db = sqlite3.connect("server.db")
sql = db.cursor()
sql.execute("""CREATE TABLE IF NOT EXISTS users (login TEXT, password TEXT, id BIGINT)""")

def reg():
    user_login = input('Login: ')
    user_password = input('Password: ')

    sql.execute(f"SELECT login FROM users WHERE login = '{user_login}'")
    if sql.fetchone() is None:
        sql.execute(f"INSERT INTO users VALUES (?, ?, ?)", (user_login, user_password, 1))
        db.commit()
        print('Заметано')
    else:
        print('Такая запись уже есть')
    for value in sql.execute("SELECT * FROM users"):
        print(value)

def log():
    user_login = input('Ваш логин: ')
    user_password = input('Ваш пароль: ')
    if sql.fetchone() is None:
        print('Логин не найден')
        reg()
    else:
        print('Успешно')

reg()