# Flask 登录函数设计文档

## 技术栈

- Python 3.x + Flask
- Flask-Login（session 管理）
- werkzeug.security（密码哈希）
- 内存 dict 存储用户（开发/演示用）

## 项目结构

```
Juju/
├── app.py              # 入口：创建 app、注册蓝图、secret_key
├── auth/
│   ├── __init__.py     # 蓝图定义
│   ├── models.py       # User 类(Flask-Login UserMixin)、内存存储
│   └── routes.py       # GET/POST /login、/logout、/register、/dashboard
├── templates/
│   ├── login.html      # 登录表单页
│   └── dashboard.html  # 登录后首页
└── requirements.txt    # flask, flask-login
```

## 数据流

1. `app.py` 创建 Flask app，注册 `auth` 蓝图，配置 secret_key
2. `models.py` 定义 User 类（继承 UserMixin），内存 dict 存储用户，提供 `find_by_username` / `create_user`
3. `routes.py` 定义路由：
   - `GET /login` — 渲染 login.html
   - `POST /login` — 验证表单提交的 username/password，成功则 `flask_login.login_user()` 并重定向到 `/dashboard`，失败返回错误信息
   - `GET /logout` — `flask_login.logout_user()` 并重定向回 `/login`
   - `GET /register` — 注册页（可选）
   - `POST /register` — 创建用户并重定向到 `/login`
   - `GET /dashboard` — 受保护页面，需 `@login_required`
4. 密码使用 `werkzeug.security.generate_password_hash()` 存储，`check_password_hash()` 验证

## 关键依赖

| 模块 | 用途 |
|------|------|
| flask | Web 框架 |
| flask-login | 用户 session 管理 |
| werkzeug | 密码加密(已随 Flask 安装) |

## 错误处理

- 用户名不存在 → "用户不存在"
- 密码错误 → "密码错误"
- 已登录用户访问 /login → 重定向到 /dashboard

## 不做的事

- 不涉及数据库迁移
- 不涉及邮箱验证、密码重置
- 不涉及 OAuth / 第三方登录
- 不涉及 CSRF token（后续可加 Flask-WTF）
