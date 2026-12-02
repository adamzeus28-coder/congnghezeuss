const HTML_PAGE = `<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ZEUSS SHOP — HỆ THỐNG DỰ ĐOÁN AI VIP</title>
    <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
    <style>
        :root {
            --primary: #22d3ee;
            --secondary: #38bdf8;
            --sand: #fde68a;
            --coral: #fb7185;
            --gold: #f59e0b;
            --dark: #071e2b;
            --card: rgba(7, 29, 43, 0.78);
            --card-solid: #092436;
            --darker: #04131d;
            --light: #f0fdfa;
            --gray: #99c2cf;
            --border: rgba(103, 232, 249, 0.24);
            --success: #2dd4bf;
            --danger: #f43f5e;
            --warning: #fbbf24;
        }

        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Be Vietnam Pro', sans-serif; }
        body {
            background:
                radial-gradient(circle at 12% 10%, rgba(34, 211, 238, 0.22) 0%, transparent 38%),
                radial-gradient(circle at 88% 14%, rgba(251, 113, 133, 0.16) 0%, transparent 36%),
                radial-gradient(ellipse at 50% 100%, rgba(253, 230, 138, 0.14) 0%, rgba(6, 26, 39, 0.96) 55%, var(--darker) 100%);
            color: var(--light);
            min-height: 100vh;
            overflow-x: hidden;
        }
        .container { max-width: 1220px; margin: 0 auto; padding: 0 16px; }
        .hidden { display: none !important; }
        .btn {
            padding: 11px 19px; border-radius: 13px; border: 1px solid rgba(255,255,255,0.14);
            font-weight: 700; cursor: pointer; transition: 0.2s; font-size: 13.5px;
            display: inline-flex; align-items: center; justify-content: center; gap: 8px;
        }
        .btn-primary {
            background: linear-gradient(135deg, #22d3ee 0%, #0ea5e9 55%, #fde68a 145%);
            color: #031926;
        }
        .btn-dark {
            background: rgba(12, 42, 61, 0.8); color: #e0f2fe;
            border: 1px solid rgba(125, 211, 252, 0.25);
        }
        header {
            background: rgba(5, 22, 34, 0.82); backdrop-filter: blur(16px);
            position: sticky; top: 0; z-index: 100; border-bottom: 1px solid var(--border);
        }
        .header-inner { display: flex; justify-content: space-between; align-items: center; height: 70px; }
        .logo { display: flex; align-items: center; gap: 10px; }
        .logo img { height: 42px; width: 42px; border-radius: 12px; object-fit: cover; border: 1.5px solid var(--sand); }
        .logo-text { font-weight: 900; font-size: 19px; color: var(--primary); }
        .header-right { display: flex; align-items: center; gap: 10px; }
        .balance-badge {
            background: rgba(34, 211, 238, 0.15); border: 1px solid var(--border);
            padding: 7px 14px; border-radius: 99px; font-weight: 800; font-size: 13px;
        }
        .main-grid {
            display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 18px; margin: 24px 0 50px;
        }
        .card {
            background: var(--card); border: 1px solid var(--border);
            border-radius: 20px; padding: 20px;
        }
        .card h3 { margin-bottom: 12px; color: var(--sand); font-size: 17px; }
        .pred-box {
            margin-top: 14px; padding: 14px; border-radius: 14px;
            background: rgba(4, 19, 29, 0.85); border: 1px solid var(--border);
            font-size: 13.5px; line-height: 1.6; white-space: pre-wrap;
        }
        .auth-screen {
            position: fixed; inset: 0; background: var(--darker); z-index: 1000;
            display: flex; justify-content: center; align-items: center; padding: 16px;
        }
        .auth-box {
            background: var(--card-solid); padding: 28px 24px; border-radius: 22px;
            border: 1.5px solid var(--border); width: 100%; max-width: 390px; text-align: center;
        }
        .auth-box input {
            width: 100%; padding: 11px 13px; margin-bottom: 12px;
            background: rgba(4, 19, 29, 0.9); border: 1px solid var(--border);
            border-radius: 11px; color: #fff; font-size: 14px; outline: none;
        }
        .auth-toggle { margin-top: 14px; font-size: 13px; color: var(--sand); cursor: pointer; font-weight: 700; }
    </style>
</head>
<body>
    <div id="auth-screen" class="auth-screen">
        <div class="auth-box">
            <img src="https://cdn.phototourl.com/anon/2026-12-02-0a2699bf-66ac-4a37-984f-d8d5de017710.gif" style="width:68px;height:68px;border-radius:16px;border:2px solid var(--sand);margin-bottom:10px;" alt="ZeusS">
            <h2 id="auth-title" style="color:var(--primary);font-weight:900;margin-bottom:6px;">ĐĂNG NHẬP ZEUSS SHOP</h2>
            <p style="color:var(--gray);font-size:13px;margin-bottom:18px;">Hệ thống phân tích & dự đoán AI VIP</p>
            <input type="text" id="auth-user" placeholder="Tên tài khoản">
            <input type="password" id="auth-pass" placeholder="Mật khẩu">
            <button class="btn btn-primary" style="width:100%;" onclick="handleAuth()">XÁC NHẬN</button>
            <div class="auth-toggle" id="auth-toggle" onclick="toggleAuth()">Chưa có tài khoản? Đăng ký ngay</div>
            <div id="auth-msg" style="margin-top:10px;font-size:12.5px;color:#fda4af;"></div>
        </div>
    </div>

    <div id="app-shell" class="hidden">
        <header>
            <div class="container header-inner">
                <div class="logo">
                    <img src="https://cdn.phototourl.com/anon/2026-12-02-0a2699bf-66ac-4a37-984f-d8d5de017710.gif" alt="Logo">
                    <span class="logo-text">ZEUSS SHOP</span>
                </div>
                <div class="header-right">
                    <span class="balance-badge" id="user-info-badge">User</span>
                    <button class="btn btn-dark" onclick="logout()">Đăng xuất</button>
                </div>
            </div>
        </header>

        <main class="container main-grid">
            <section class="card">
                <h3><i class="fa-solid fa-robot"></i> BETVIP — TÀI XỈU / MD5</h3>
                <div style="display:flex;gap:10px;flex-wrap:wrap;">
                    <button class="btn btn-primary" onclick="fetchPred('betvip','tx')">Lấy dự đoán TX</button>
                    <button class="btn btn-dark" onclick="fetchPred('betvip','md5')">Lấy dự đoán MD5</button>
                </div>
                <div id="out-betvip" class="pred-box">Chưa có dữ liệu dự đoán.</div>
            </section>

            <section class="card">
                <h3><i class="fa-solid fa-bolt"></i> LC79 — TÀI XỈU / MD5</h3>
                <div style="display:flex;gap:10px;flex-wrap:wrap;">
                    <button class="btn btn-primary" onclick="fetchPred('lc79','tx')">Lấy dự đoán TX</button>
                    <button class="btn btn-dark" onclick="fetchPred('lc79','md5')">Lấy dự đoán MD5</button>
                </div>
                <div id="out-lc79" class="pred-box">Chưa có dữ liệu dự đoán.</div>
            </section>
        </main>
    </div>

    <script>
        let isRegister = false;
        let currentUser = localStorage.getItem("zeuss_user") || "";

        function toggleAuth() {
            isRegister = !isRegister;
            document.getElementById("auth-title").textContent = isRegister ? "ĐĂNG KÝ TÀI KHOẢN" : "ĐĂNG NHẬP ZEUSS SHOP";
            document.getElementById("auth-toggle").textContent = isRegister ? "Đã có tài khoản? Đăng nhập" : "Chưa có tài khoản? Đăng ký ngay";
            document.getElementById("auth-msg").textContent = "";
        }

        async function handleAuth() {
            const username = document.getElementById("auth-user").value.trim();
            const password = document.getElementById("auth-pass").value;
            const msgEl = document.getElementById("auth-msg");
            if (!username || !password) {
                msgEl.textContent = "Vui lòng nhập đầy đủ tài khoản và mật khẩu.";
                return;
            }
            const res = await fetch("/api/auth", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ action: isRegister ? "register" : "login", username, password })
            });
            const data = await res.json();
            if (!data.ok) {
                msgEl.textContent = data.error || "Thao tác thất bại.";
                return;
            }
            currentUser = data.username;
            localStorage.setItem("zeuss_user", currentUser);
            showApp();
        }

        function logout() {
            currentUser = "";
            localStorage.removeItem("zeuss_user");
            document.getElementById("app-shell").classList.add("hidden");
            document.getElementById("auth-screen").classList.remove("hidden");
        }

        function showApp() {
            document.getElementById("auth-screen").classList.add("hidden");
            document.getElementById("app-shell").classList.remove("hidden");
            document.getElementById("user-info-badge").textContent = "Xin chào: " + currentUser;
        }

        async function fetchPred(game, mode) {
            const boxId = game === "betvip" ? "out-betvip" : "out-lc79";
            const box = document.getElementById(boxId);
            box.textContent = "Đang tải dữ liệu " + game.toUpperCase() + " (" + mode.toUpperCase() + ")...";
            try {
                const res = await fetch("/api/predict?game=" + encodeURIComponent(game) + "&mode=" + encodeURIComponent(mode));
                const text = await res.text();
                try {
                    box.textContent = JSON.stringify(JSON.parse(text), null, 2);
                } catch {
                    box.textContent = text;
                }
            } catch (e) {
                box.textContent = "Lỗi kết nối API: " + e.message;
            }
        }

        if (currentUser) showApp();
    </script>
</body>
</html>`;

async function hashPassword(password) {
  const data = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(HTML_PAGE, {
        headers: { "Content-Type": "text/html; charset=utf-8" },
      });
    }

    if (url.pathname === "/api/auth" && request.method === "POST") {
      try {
        const body = await request.json();
        const action = body.action === "register" ? "register" : "login";
        const username = String(body.username || "").trim().toLowerCase();
        const password = String(body.password || "");

        if (!username || !password) {
          return Response.json({ ok: false, error: "Thiếu tài khoản hoặc mật khẩu" }, { status: 400 });
        }
        if (!env.ZEUSS_KV) {
          return Response.json({ ok: false, error: "Chưa gắn KV binding ZEUSS_KV" }, { status: 500 });
        }

        const kvKey = `user:${username}`;
        const existingRaw = await env.ZEUSS_KV.get(kvKey);
        const passHash = await hashPassword(password);

        if (action === "register") {
          if (existingRaw) {
            return Response.json({ ok: false, error: "Tài khoản đã tồn tại" }, { status: 409 });
          }
          await env.ZEUSS_KV.put(kvKey, JSON.stringify({ username, passHash, createdAt: Date.now() }));
          return Response.json({ ok: true, username });
        }

        if (!existingRaw) {
          return Response.json({ ok: false, error: "Tài khoản không tồn tại" }, { status: 404 });
        }
        const user = JSON.parse(existingRaw);
        if (user.passHash !== passHash) {
          return Response.json({ ok: false, error: "Sai mật khẩu" }, { status: 401 });
        }
        return Response.json({ ok: true, username });
      } catch (err) {
        return Response.json({ ok: false, error: String(err) }, { status: 500 });
      }
    }

    if (url.pathname === "/api/predict") {
      const game = (url.searchParams.get("game") || "betvip").toLowerCase();
      const mode = (url.searchParams.get("mode") || "tx").toLowerCase();

      const urls = {
        "betvip:tx": env.BETVIP_TX_URL,
        "betvip:md5": env.BETVIP_MD5_URL,
        "lc79:tx": env.LC79_TX_URL,
        "lc79:md5": env.LC79_MD5_URL,
      };

      const target = urls[`${game}:${mode}`];
      if (!target) {
        return Response.json({ ok: false, error: "Chưa cấu hình biến môi trường URL cho mục này" }, { status: 400 });
      }

      try {
        const upstream = await fetch(target, { headers: { Accept: "application/json, text/plain, */*" } });
        const content = await upstream.text();
        return new Response(content, {
          status: upstream.status,
          headers: {
            "Content-Type": upstream.headers.get("content-type") || "application/json; charset=utf-8",
            "Access-Control-Allow-Origin": "*",
          },
        });
      } catch (err) {
        return Response.json({ ok: false, error: "Không gọi được upstream API", detail: String(err) }, { status: 502 });
      }
    }

    return new Response("Not Found", { status: 404 });
  },
};
