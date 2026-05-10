# Flask 登录函数 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 实现 Flask + Flask-Login + 内存存储的 session-based 登录系统

**Architecture:** `app.py` 作为入口创建 Flask app 并注册 `auth` 蓝图；`auth/models.py` 用内存 dict 存储用户并做密码哈希；`auth/routes.py` 处理 /login、/logout、/register、/dashboard 路由；Jinja2 模板渲染登录页和仪表盘

**Tech Stack:** Python 3.x, Flask, Flask-Login, werkzeug.security, 内存 dict

---

### Task 1: 创建依赖文件

**Files:**
- Create: `requirements.txt`

- [ ] **Step 1: 写入 requirements.txt**

```bash
cat > requirements.txt << 'EOF'
flask
flask-login
EOF
```

- [ ] **Step 2: 安装依赖**

```bash
pip install -r requirements.txt
```

- [ ] **Step 3: Commit**

```bash
git add requirements.txt
git commit -m "chore: add flask and flask-login dependencies"
```

---

### Task 2: 创建 User 模型和内存存储

**Files:**
- Create: `auth/__init__.py`
- Create: `auth/models.py`

- [ ] **Step 1: 编写 auth/__init__.py**

```python
from flask import Blueprint
from flask_login import LoginManager

auth_bp = Blueprint('auth', __name__)
login_manager = LoginManager()
login_manager.login_view = 'auth.login'
login_manager.login_message = '请先登录'

@login_manager.user_loader
def load_user(user_id):
    from .models import users_db
    return users_db.get(user_id)
```

- [ ] **Step 2: 编写 auth/models.py**

```python
from flask_login import UserMixin
from werkzeug.security import generate_password_hash, check_password_hash

users_db = {}

class User(UserMixin):
    def __init__(self, id, username, password_hash):
        self.id = id
        self.username = username
        self.password_hash = password_hash

    @staticmethod
    def create(username, password):
        if username in users_db:
            return None
        user = User(username, username, generate_password_hash(password))
        users_db[username] = user
        return user

    @staticmethod
    def find_by_username(username):
        return users_db.get(username)

    def check_password(self, password):
        return check_password_hash(self.password_hash, password)
```

- [ ] **Step 3: 快速验证 User 模型**

```bash
python -c "
from auth.models import User
u = User.create('test', '123456')
assert u is not None
assert u.check_password('123456')
assert not u.check_password('wrong')
assert User.create('test', 'whatever') is None
assert User.find_by_username('test') is not None
print('OK')
"
```

- [ ] **Step 4: Commit**

```bash
git add auth/__init__.py auth/models.py
git commit -m "feat: add User model with in-memory storage"
```

---

### Task 3: 创建路由

**Files:**
- Create: `auth/routes.py`

- [ ] **Step 1: 编写 auth/routes.py**

```python
from flask import render_template, request, redirect, url_for, flash
from flask_login import login_user, logout_user, login_required, current_user
from . import auth_bp
from .models import User


@auth_bp.route('/login', methods=['GET', 'POST'])
def login():
    if current_user.is_authenticated:
        return redirect(url_for('auth.dashboard'))

    if request.method == 'POST':
        username = request.form.get('username', '').strip()
        password = request.form.get('password', '')

        user = User.find_by_username(username)
        if user is None:
            flash('用户不存在', 'error')
        elif not user.check_password(password):
            flash('密码错误', 'error')
        else:
            login_user(user)
            return redirect(url_for('auth.dashboard'))

    return render_template('login.html')


@auth_bp.route('/logout')
@login_required
def logout():
    logout_user()
    return redirect(url_for('auth.login'))


@auth_bp.route('/register', methods=['GET', 'POST'])
def register():
    if current_user.is_authenticated:
        return redirect(url_for('auth.dashboard'))

    if request.method == 'POST':
        username = request.form.get('username', '').strip()
        password = request.form.get('password', '')

        if not username or not password:
            flash('用户名和密码不能为空', 'error')
        else:
            user = User.create(username, password)
            if user is None:
                flash('用户已存在', 'error')
            else:
                flash('注册成功，请登录', 'success')
                return redirect(url_for('auth.login'))

    return render_template('register.html')


@auth_bp.route('/dashboard')
@login_required
def dashboard():
    return render_template('dashboard.html', username=current_user.username)
```

- [ ] **Step 2: 更新 auth/__init__.py 导入路由模块**

在 `auth/__init__.py` 末尾添加一行：

```python
from . import routes
```

- [ ] **Step 3: Commit**

```bash
git add auth/routes.py auth/__init__.py
git commit -m "feat: add login/logout/register/dashboard routes"
```

---

### Task 4: 创建应用入口

**Files:**
- Create: `app.py`

- [ ] **Step 1: 编写 app.py**

```python
from flask import Flask
from auth import auth_bp, login_manager

app = Flask(__name__)
app.secret_key = 'change-me-in-production'

app.register_blueprint(auth_bp)
login_manager.init_app(app)

if __name__ == '__main__':
    app.run(debug=True)
```

- [ ] **Step 2: Commit**

```bash
git add app.py
git commit -m "feat: add Flask app entry point"
```

---

### Task 5: 创建模板

**Files:**
- Create: `templates/login.html`
- Create: `templates/register.html`
- Create: `templates/dashboard.html`

- [ ] **Step 1: 编写 templates/login.html**

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>登录</title>
</head>
<body>
    <h1>登录</h1>

    {% with messages = get_flashed_messages(with_categories=true) %}
      {% if messages %}
        {% for category, message in messages %}
          <p style="color: {% if category == 'error' %}red{% else %}green{% endif %};">
            {{ message }}
          </p>
        {% endfor %}
      {% endif %}
    {% endwith %}

    <form method="post">
        <label>用户名：<input name="username" required></label><br>
        <label>密码：<input name="password" type="password" required></label><br>
        <button type="submit">登录</button>
    </form>

    <p>没有账号？<a href="{{ url_for('auth.register') }}">注册</a></p>
</body>
</html>
```

- [ ] **Step 2: 编写 templates/register.html**

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>注册</title>
</head>
<body>
    <h1>注册</h1>

    {% with messages = get_flashed_messages(with_categories=true) %}
      {% if messages %}
        {% for category, message in messages %}
          <p style="color: {% if category == 'error' %}red{% else %}green{% endif %};">
            {{ message }}
          </p>
        {% endfor %}
      {% endif %}
    {% endwith %}

    <form method="post">
        <label>用户名：<input name="username" required></label><br>
        <label>密码：<input name="password" type="password" required></label><br>
        <button type="submit">注册</button>
    </form>

    <p>已有账号？<a href="{{ url_for('auth.login') }}">登录</a></p>
</body>
</html>
```

- [ ] **Step 3: 编写 templates/dashboard.html**

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>仪表盘</title>
</head>
<body>
    <h1>欢迎，{{ username }}！</h1>
    <p>你已成功登录。</p>
    <a href="{{ url_for('auth.logout') }}">退出登录</a>
</body>
</html>
```

- [ ] **Step 4: Commit**

```bash
git add templates/
git commit -m "feat: add login, register, and dashboard templates"
```

---

### Task 6: 验证运行

- [ ] **Step 1: 启动应用**

```bash
python app.py
```

Expected: 服务启动在 http://127.0.0.1:5000

- [ ] **Step 2: 手动验证流程**

1. 访问 http://127.0.0.1:5000/register — 注册用户 `alice` / `123456`
2. 自动跳转到 /login — 输入 `alice` / `123456`
3. 登录成功跳转到 /dashboard — 显示 "欢迎，alice！"
4. 点击退出 — 回到 /login
5. 尝试访问 http://127.0.0.1:5000/dashboard — 重定向到 /login 并提示 "请先登录"
6. 用错误密码登录 — 显示 "密码错误"

---

### Task 7: 更新 CLAUDE.md

**Files:**
- Modify: `CLAUDE.md`

- [ ] **Step 1: 更新 CLAUDE.md**

```markdown
# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# 安装依赖
pip install -r requirements.txt

# 启动开发服务器
python app.py

# 快速验证 User 模型
python -c "
from auth.models import User
u = User.create('test', '123456')
assert u.check_password('123456')
print('OK')
"
```

## Architecture

Flask + Flask-Login session-based 登录系统。

- `app.py` — 入口，创建 Flask app，注册 auth 蓝图，初始化 LoginManager
- `auth/__init__.py` — Blueprint 和 LoginManager 定义，user_loader 回调
- `auth/models.py` — User 类（UserMixin），内存 dict 存储，密码哈希
- `auth/routes.py` — /login、/logout、/register、/dashboard 路由
- `templates/` — Jinja2 模板（login.html、register.html、dashboard.html）
```

- [ ] **Step 2: Commit**

```bash
git add CLAUDE.md
git commit -m "docs: update CLAUDE.md with project architecture"
```
