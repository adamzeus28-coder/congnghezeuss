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
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: var(--darker); }
        ::-webkit-scrollbar-thumb { background: linear-gradient(180deg, var(--primary), var(--sand)); border-radius: 99px; }

        .container { max-width: 1220px; margin: 0 auto; padding: 0 16px 60px; }
        .hidden { display: none !important; }

        .btn {
            padding: 11px 19px; border-radius: 13px; border: 1px solid rgba(255,255,255,0.14);
            font-weight: 700; cursor: pointer; transition: all 0.24s cubic-bezier(0.22, 1, 0.36, 1);
            font-size: 13.5px; display: inline-flex; align-items: center; justify-content: center; gap: 8px;
            letter-spacing: 0.2px; position: relative; overflow: hidden;
        }
        .btn:active { transform: scale(0.97); }
        .btn-primary {
            background: linear-gradient(135deg, #22d3ee 0%, #0ea5e9 55%, #fde68a 145%);
            color: #031926; border-color: rgba(255,255,255,0.35);
            box-shadow: 0 8px 24px rgba(14, 165, 233, 0.28), inset 0 1px 0 rgba(255,255,255,0.55);
        }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 12px 30px rgba(34, 211, 238, 0.42); }
        .btn-success {
            background: linear-gradient(135deg, #14b8a6 0%, #0d9488 100%);
            color: #f0fdfa; border-color: rgba(153, 246, 228, 0.3);
        }
        .btn-danger {
            background: linear-gradient(135deg, #fb7185 0%, #e11d48 100%);
            color: #fff1f2; border-color: rgba(254, 205, 211, 0.3);
        }
        .btn-warning {
            background: linear-gradient(135deg, #fde68a 0%, #f59e0b 100%);
            color: #1c1917; border-color: rgba(254, 243, 199, 0.55);
        }
        .btn-dark {
            background: rgba(12, 42, 61, 0.72); backdrop-filter: blur(8px);
            color: #e0f2fe; border: 1px solid rgba(125, 211, 252, 0.22);
        }
        .btn-dark:hover { background: rgba(18, 62, 89, 0.9); border-color: var(--primary); }

        header {
            background: rgba(5, 22, 34, 0.78); backdrop-filter: blur(18px);
            position: sticky; top: 0; z-index: 100;
            border-bottom: 1px solid var(--border);
            box-shadow: 0 8px 32px rgba(2, 12, 20, 0.45);
        }
        .header-inner { display: flex; justify-content: space-between; align-items: center; height: 74px; }
        .header-left { display: flex; align-items: center; gap: 14px; }
        .menu-btn {
            width: 42px; height: 42px; border-radius: 13px;
            background: linear-gradient(145deg, rgba(34,211,238,0.16), rgba(253,230,138,0.08));
            border: 1px solid var(--border); display: flex; align-items: center; justify-content: center;
            font-size: 19px; cursor: pointer; color: var(--sand); transition: 0.22s;
        }
        .logo { display: flex; align-items: center; gap: 10px; cursor: pointer; text-decoration: none; }
        .logo img {
            height: 46px; width: 46px; border-radius: 13px; object-fit: cover;
            border: 1.5px solid var(--sand); box-shadow: 0 0 18px rgba(34, 211, 238, 0.32);
        }
        .logo-text {
            font-weight: 900; font-size: 20px; letter-spacing: 0.8px;
            background: linear-gradient(90deg, #fff, var(--primary), var(--sand));
            -webkit-background-clip: text; -webkit-text-fill-color: transparent;
        }
        .header-right { display: flex; align-items: center; gap: 10px; }
        .music-pill {
            background: rgba(253, 230, 138, 0.12); border: 1px solid rgba(253, 230, 138, 0.34);
            color: var(--sand); padding: 8px 13px; border-radius: 99px; font-size: 12px;
            font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 6px; transition: 0.22s;
        }
        .music-pill.playing {
            background: rgba(45, 212, 191, 0.18); border-color: rgba(45, 212, 191, 0.45); color: #99f6e4;
        }
        .balance-badge {
            background: linear-gradient(135deg, rgba(34,211,238,0.16), rgba(14,165,233,0.12));
            border: 1px solid rgba(103, 232, 249, 0.4);
            padding: 8px 15px; border-radius: 99px; font-weight: 800; color: #e0f2fe;
            font-size: 13px; display: flex; align-items: center; gap: 7px; cursor: pointer; transition: 0.22s;
        }
        .user-avatar-header {
            width: 40px; height: 40px; border-radius: 50%; border: 2px solid var(--sand);
            object-fit: cover; cursor: pointer; transition: 0.22s;
        }

        .sidebar-overlay {
            position: fixed; inset: 0; background: rgba(2, 13, 21, 0.72);
            backdrop-filter: blur(5px); z-index: 999; display: none;
        }
        .sidebar-overlay.active { display: block; }
        .sidebar {
            position: fixed; top: 0; left: -320px; width: 295px; height: 100vh;
            background: linear-gradient(180deg, #092638 0%, #051622 100%);
            z-index: 1000; transition: 0.32s cubic-bezier(0.4, 0, 0.2, 1);
            padding: 20px 15px; border-right: 1px solid var(--border);
            display: flex; flex-direction: column; overflow-y: auto;
        }
        .sidebar.active { left: 0; }
        .sidebar-profile-card {
            background: rgba(255, 255, 255, 0.04); border: 1px solid var(--border);
            border-radius: 18px; padding: 16px 12px; text-align: center; margin-bottom: 14px;
        }
        .profile-avatar {
            width: 70px; height: 70px; border-radius: 50%; border: 2.5px solid var(--sand);
            margin: 0 auto 8px; object-fit: cover; display: block;
        }
        .role-tag {
            display: inline-block; margin-top: 5px; padding: 3px 11px; border-radius: 99px;
            font-size: 11px; font-weight: 700; background: rgba(34, 211, 238, 0.16); color: var(--primary);
        }
        .vip-pill-small {
            display: inline-block; margin-top: 5px; padding: 3px 11px; border-radius: 99px;
            font-size: 11px; font-weight: 800; background: rgba(253, 230, 138, 0.18); color: var(--sand);
        }
        .sidebar-menu { display: flex; flex-direction: column; gap: 4px; flex: 1; }
        .sidebar-menu a {
            display: flex; align-items: center; gap: 12px; padding: 11px 14px;
            color: #e0f2fe; text-decoration: none; border-radius: 12px;
            transition: 0.2s; font-weight: 600; font-size: 13.5px; border: 1px solid transparent;
        }
        .sidebar-menu a i { width: 20px; text-align: center; color: var(--primary); font-size: 15px; }
        .sidebar-menu a:hover, .sidebar-menu a.active-link {
            background: linear-gradient(90deg, rgba(34, 211, 238, 0.18), rgba(253, 230, 138, 0.08));
            border-color: rgba(103, 232, 249, 0.25); color: #fff; transform: translateX(3px);
        }
        .sidebar-divider { height: 1px; background: rgba(153, 194, 207, 0.16); margin: 8px 0; }
        .sidebar-logout {
            margin-top: auto !important;
            background: rgba(251, 113, 133, 0.14) !important;
            border: 1px solid rgba(251, 113, 133, 0.35) !important;
            color: #fecdd3 !important;
        }

        .hero-banner {
            width: 100%; height: 264px;
            background: url('https://cdn.phototourl.com/anon/2026-12-02-0c7860aa-a9cc-475a-98ee-7563c8a09d6b.gif') center/cover no-repeat;
            border-radius: 22px; margin-top: 20px; position: relative; overflow: hidden;
            display: flex; align-items: center; justify-content: center;
            border: 1.5px solid rgba(253, 230, 138, 0.38);
            box-shadow: 0 18px 44px rgba(2, 16, 26, 0.65);
        }
        .hero-banner::after {
            content: ""; position: absolute; inset: 0;
            background: linear-gradient(180deg, rgba(6, 42, 62, 0.25) 0%, rgba(14, 116, 144, 0.38) 55%, rgba(4, 20, 32, 0.88) 100%);
        }
        .hero-overlay-content { position: relative; z-index: 2; text-align: center; padding: 20px; }
        .hero-pill {
            display: inline-block; padding: 6px 15px; border-radius: 99px;
            background: rgba(253, 230, 138, 0.2); backdrop-filter: blur(8px);
            border: 1px solid rgba(253, 230, 138, 0.5);
            color: var(--sand); font-size: 12px; font-weight: 800; letter-spacing: 1px; margin-bottom: 10px;
        }
        .hero-banner h1 { font-size: clamp(24px, 4vw, 40px); font-weight: 900; text-shadow: 0 4px 20px rgba(0,0,0,0.75); }
        .hero-sub { color: #e0f2fe; font-size: 14px; margin-top: 6px; }

        .quick-actions {
            display: grid; grid-template-columns: repeat(4, 1fr); gap: 11px; margin: 18px 0 28px;
        }
        @media (max-width: 900px) { .quick-actions { grid-template-columns: repeat(2, 1fr); } }
        .quick-card {
            background: var(--card); backdrop-filter: blur(12px);
            border: 1px solid var(--border); border-radius: 16px;
            padding: 13px 15px; display: flex; align-items: center; gap: 12px;
            cursor: pointer; transition: 0.24s;
        }
        .quick-card:hover { border-color: var(--sand); transform: translateY(-2px); }
        .quick-icon {
            width: 40px; height: 40px; border-radius: 12px; background: rgba(34,211,238,0.14);
            border: 1px solid rgba(103,232,249,0.22); color: var(--primary);
            display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0;
        }
        .quick-card h4 { font-size: 13.5px; font-weight: 700; color: #fff; }
        .quick-card p { font-size: 11px; color: var(--gray); margin-top: 2px; }

        .section-title {
            font-size: 20px; font-weight: 800; color: #fff; margin-bottom: 16px;
            display: flex; align-items: center; gap: 10px;
        }
        .section-title span {
            background: linear-gradient(90deg, var(--primary), var(--sand));
            -webkit-background-clip: text; -webkit-text-fill-color: transparent;
        }

        .games-grid {
            display: grid; grid-template-columns: repeat(auto-fit, minmax(330px, 1fr));
            gap: 22px; margin-bottom: 36px;
        }
        .game-card {
            background: linear-gradient(155deg, rgba(12, 47, 68, 0.88) 0%, rgba(6, 25, 39, 0.94) 100%);
            backdrop-filter: blur(14px); border-radius: 22px; overflow: hidden;
            border: 1.5px solid rgba(103, 232, 249, 0.25); transition: 0.3s;
            padding: 24px; display: flex; flex-direction: column; justify-content: space-between;
        }
        .game-card:hover { transform: translateY(-6px); border-color: var(--sand); }
        .game-card-top { display: flex; align-items: center; gap: 18px; margin-bottom: 18px; }
        .game-logo-wrap {
            width: 82px; height: 82px; border-radius: 18px; background: rgba(255,255,255,0.06);
            border: 1.5px solid rgba(253,230,138,0.4); padding: 8px;
            display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .game-logo-wrap img { width: 100%; height: 100%; object-fit: contain; border-radius: 12px; }
        .game-meta h3 { font-size: 22px; font-weight: 900; color: #fff; }
        .game-subtitle { color: var(--sand); font-weight: 800; font-size: 13px; margin-top: 5px; }
        .game-status-badge {
            display: inline-flex; align-items: center; gap: 6px; margin-top: 8px;
            padding: 4px 11px; border-radius: 99px; font-size: 11px; font-weight: 800;
        }
        .badge-online { background: rgba(45, 212, 191, 0.16); color: #99f6e4; border: 1px solid rgba(45,212,191,0.38); }
        .badge-maint { background: rgba(251, 113, 133, 0.18); color: #fecdd3; border: 1px solid rgba(251,113,133,0.42); }
        .game-card-footer {
            display: flex; justify-content: space-between; align-items: center;
            padding-top: 16px; border-top: 1px solid rgba(153, 194, 207, 0.16);
        }

        .top-nap-section { margin-top: 24px; }
        .top-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 12px; }
        .top-item {
            display: flex; justify-content: space-between; align-items: center;
            background: var(--card); padding: 14px 18px; border-radius: 15px;
            border: 1px solid rgba(103,232,249,0.14); border-left: 4px solid var(--primary);
        }
        .user-info { display: flex; align-items: center; gap: 12px; font-weight: 700; }
        .avatar {
            width: 36px; height: 36px; border-radius: 50%; background: #0e344b;
            display: flex; justify-content: center; align-items: center; font-weight: 800; font-size: 13px;
        }
        .amount { color: var(--success); font-weight: 800; font-size: 15px; }

        .modal {
            position: fixed; inset: 0; background: rgba(2, 13, 21, 0.84); backdrop-filter: blur(7px);
            z-index: 10002; display: none; justify-content: center; align-items: center; padding: 16px;
        }
        .modal.active { display: flex; }
        .modal-content {
            background: linear-gradient(170deg, #0b2b3f 0%, #071b28 100%);
            padding: 24px; border-radius: 22px; width: 100%; max-width: 520px;
            border: 1.5px solid rgba(103,232,249,0.35); text-align: center;
            max-height: 92vh; overflow-y: auto;
        }
        .modal-header {
            display: flex; justify-content: space-between; align-items: center;
            margin-bottom: 16px; padding-bottom: 12px; border-bottom: 1px solid rgba(153,194,207,0.16);
        }
        .modal-header h3 { color: var(--sand); font-size: 18px; font-weight: 800; }
        .close-x {
            background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.14);
            color: #fff; width: 34px; height: 34px; border-radius: 10px; cursor: pointer;
        }

        .vip-pkg-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; text-align: left; }
        @media (max-width: 560px) { .vip-pkg-grid { grid-template-columns: 1fr; } }
        .vip-pkg-card {
            background: rgba(12, 42, 61, 0.72); border: 1.5px solid rgba(103,232,249,0.16);
            border-radius: 16px; padding: 16px; position: relative;
            display: flex; flex-direction: column; justify-content: space-between;
        }
        .vip-pkg-card.recommended { border-color: var(--sand); }
        .rec-tag {
            position: absolute; top: -10px; right: 12px;
            background: linear-gradient(135deg, #fde68a, #f59e0b); color: #1c1917;
            font-size: 10px; font-weight: 900; padding: 3px 10px; border-radius: 99px;
        }
        .vip-pkg-name { font-size: 16px; font-weight: 800; color: #fff; margin-bottom: 4px; }
        .vip-pkg-price { font-size: 20px; font-weight: 900; color: var(--primary); margin-bottom: 6px; }
        .vip-pkg-desc { font-size: 12px; color: var(--gray); line-height: 1.5; margin-bottom: 14px; }

        .pred-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 16px; }
        .pred-tab {
            padding: 11px; border-radius: 13px; border: 1.5px solid rgba(103,232,249,0.2);
            background: rgba(12, 42, 61, 0.72); color: #bae6fd; font-weight: 800; cursor: pointer;
        }
        .pred-tab.active {
            background: linear-gradient(135deg, var(--primary), var(--sand)); color: #041926; border-color: transparent;
        }
        .pred-screen {
            background: rgba(5, 20, 31, 0.88); border: 1.5px solid rgba(103,232,249,0.28);
            border-radius: 18px; padding: 20px; text-align: center;
        }
        .pred-result-big {
            font-size: 36px; font-weight: 900; margin: 14px 0; padding: 14px;
            border-radius: 15px; letter-spacing: 2px;
        }
        @keyframes blinkTai {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.25; transform: scale(0.97); }
        }
        @keyframes blinkXiu {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.25; transform: scale(0.97); }
        }
        .res-tai {
            background: rgba(251, 113, 133, 0.24); color: #fda4af;
            border: 1.5px solid rgba(251, 113, 133, 0.6); animation: blinkTai 0.9s infinite ease-in-out;
        }
        .res-xiu {
            background: rgba(56, 189, 248, 0.24); color: #7dd3fc;
            border: 1.5px solid rgba(56, 189, 248, 0.6); animation: blinkXiu 0.9s infinite ease-in-out;
        }
        .res-wait { background: rgba(153, 194, 207, 0.14); color: #e0f2fe; border: 1px solid rgba(153,194,207,0.3); }

        .form-group { margin-bottom: 13px; text-align: left; }
        .form-group label { display: block; margin-bottom: 5px; font-weight: 700; font-size: 13px; color: #bae6fd; }
        .form-group input, .form-group textarea, .form-group select {
            width: 100%; padding: 11px 13px; background: rgba(7, 29, 43, 0.9);
            border: 1px solid rgba(103,232,249,0.25); border-radius: 11px; color: #fff; font-size: 14px; outline: none;
        }
        .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; text-align: left; margin-bottom: 16px; }
        .info-card {
            background: rgba(12, 42, 61, 0.72); border: 1px solid rgba(103,232,249,0.15);
            padding: 11px 13px; border-radius: 13px;
        }
        .info-card .lbl { font-size: 11px; color: var(--gray); margin-bottom: 4px; }
        .info-card .val { font-size: 13px; font-weight: 700; color: #fff; word-break: break-all; }
        .qr-box {
            background: #fff; padding: 14px; border-radius: 16px; display: inline-flex;
            align-items: center; justify-content: center; margin-top: 10px;
        }
        .bank-info {
            text-align: left; background: rgba(12, 42, 61, 0.78); padding: 14px 16px;
            border-radius: 13px; margin-top: 14px; font-size: 13px; line-height: 1.75;
        }

        .auth-screen {
            position: fixed; inset: 0;
            background: linear-gradient(180deg, #072638 0%, var(--darker) 100%);
            z-index: 10000; display: flex; justify-content: center; align-items: center; padding: 16px;
        }
        .auth-box {
            background: rgba(8, 32, 47, 0.92); padding: 34px 28px; border-radius: 24px;
            border: 1.5px solid rgba(253,230,138,0.38); width: 100%; max-width: 400px; text-align: center;
        }
        .auth-logo { width: 70px; height: 70px; border-radius: 18px; border: 2px solid var(--sand); margin: 0 auto 12px; object-fit: cover; }
        .auth-box input {
            width: 100%; padding: 12px 14px; margin-bottom: 13px; background: rgba(5, 20, 31, 0.9);
            border: 1px solid rgba(103,232,249,0.25); border-radius: 11px; color: #fff; outline: none; font-size: 14px;
        }
        .auth-toggle { margin-top: 15px; font-size: 13px; color: var(--sand); cursor: pointer; font-weight: 700; }

        .admin-tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; border-bottom: 1px solid rgba(153,194,207,0.16); padding-bottom: 12px; }
        .admin-tab-btn {
            padding: 8px 14px; border-radius: 10px; border: 1px solid rgba(103,232,249,0.2);
            background: rgba(12, 42, 61, 0.75); color: #bae6fd; cursor: pointer; font-weight: 700; font-size: 12.5px;
        }
        .admin-tab-btn.active { background: linear-gradient(135deg, var(--primary), var(--sand)); color: #041926; border-color: transparent; }
        .user-row-item {
            display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;
            background: rgba(12, 42, 61, 0.72); padding: 10px 14px; border-radius: 12px; margin-bottom: 8px; font-size: 13px;
        }
    </style>
</head>
<body>
    <audio id="bg-music" loop preload="auto">
        <source src="https://anytourl.com/s/89449965981754106" type="audio/mpeg">
    </audio>

    <div id="auth-screen" class="auth-screen">
        <div class="auth-box">
            <img src="https://cdn.phototourl.com/anon/2026-12-02-0a2699bf-66ac-4a37-984f-d8d5de017710.gif" class="auth-logo" alt="ZeusS Logo">
            <h2 id="auth-title" style="color:var(--primary); font-weight:900; margin-bottom:6px;">ĐĂNG NHẬP ZEUSS SHOP</h2>
            <p style="color:var(--gray); font-size:13px; margin-bottom:20px;">Hệ thống phân tích & dự đoán AI VIP</p>
            <input type="text" id="auth-user" placeholder="Tên tài khoản">
            <input type="tel" id="auth-phone" class="hidden" placeholder="Số điện thoại">
            <input type="email" id="auth-email" class="hidden" placeholder="Địa chỉ Email">
            <input type="password" id="auth-pass" placeholder="Mật khẩu">
            <button class="btn btn-primary" style="width:100%;" onclick="handleAuth()">XÁC NHẬN</button>
            <div class="auth-toggle" id="auth-toggle" onclick="toggleAuth()">Chưa có tài khoản? Đăng ký ngay</div>
            <div id="auth-err" style="color:#fda4af; font-size:12.5px; margin-top:10px;"></div>
        </div>
    </div>

    <div id="app-main" class="hidden">
        <div class="sidebar-overlay" id="sidebar-overlay" onclick="toggleSidebar()"></div>
        <aside class="sidebar" id="sidebar">
            <div class="sidebar-profile-card">
                <img id="sb-avatar" src="https://cdn.phototourl.com/anon/2026-12-02-0a2699bf-66ac-4a37-984f-d8d5de017710.gif" class="profile-avatar" alt="Avatar">
                <div id="sb-name" style="font-weight:800;font-size:15px;">User</div>
                <span class="role-tag" id="sb-role">Thành viên</span>
                <span class="vip-pill-small" id="sb-vip">Thường</span>
            </div>
            <nav class="sidebar-menu">
                <a href="#" class="active-link" onclick="closeSidebar()"><i class="fa-solid fa-house"></i> Trang chủ</a>
                <a href="#" onclick="openModal('profile-modal'); closeSidebar()"><i class="fa-solid fa-user"></i> Thông tin cá nhân</a>
                <a href="#" onclick="openModal('vip-modal'); closeSidebar()"><i class="fa-solid fa-crown"></i> Mua gói VIP</a>
                <a href="#" onclick="openModal('deposit-modal'); closeSidebar()"><i class="fa-solid fa-wallet"></i> Nạp tiền QR</a>
                <a href="#" id="admin-menu-link" class="hidden" onclick="openAdmin(); closeSidebar()"><i class="fa-solid fa-shield-halved"></i> Quản trị Admin</a>
                <div class="sidebar-divider"></div>
                <a href="#" class="sidebar-logout" onclick="logout()"><i class="fa-solid fa-right-from-bracket"></i> Đăng xuất</a>
            </nav>
        </aside>

        <header>
            <div class="container header-inner" style="padding-bottom:0;">
                <div class="header-left">
                    <button class="menu-btn" onclick="toggleSidebar()"><i class="fa-solid fa-bars"></i></button>
                    <a class="logo" href="#">
                        <img src="https://cdn.phototourl.com/anon/2026-12-02-0a2699bf-66ac-4a37-984f-d8d5de017710.gif" alt="Logo">
                        <span class="logo-text">ZEUSS SHOP</span>
                    </a>
                </div>
                <div class="header-right">
                    <button class="music-pill" id="music-btn" onclick="toggleMusic()"><i class="fa-solid fa-music"></i> Nhạc</button>
                    <div class="balance-badge" onclick="openModal('deposit-modal')"><i class="fa-solid fa-coins"></i> <span id="hdr-balance">0đ</span></div>
                    <img id="hdr-avatar" src="https://cdn.phototourl.com/anon/2026-12-02-0a2699bf-66ac-4a37-984f-d8d5de017710.gif" class="user-avatar-header" onclick="openModal('profile-modal')" alt="Avatar">
                </div>
            </div>
        </header>

        <div class="container">
            <section class="hero-banner">
                <div class="hero-overlay-content">
                    <span class="hero-pill"><i class="fa-solid fa-bolt"></i> AI ENGINE V4.0</span>
                    <h1>ZEUSS SHOP — DỰ ĐOÁN VIP</h1>
                    <p class="hero-sub" id="hero-notice-text">Hệ thống phân tích cầu Tài Xỉu & MD5 thời gian thực</p>
                </div>
            </section>

            <div class="quick-actions">
                <div class="quick-card" onclick="openModal('vip-modal')">
                    <div class="quick-icon"><i class="fa-solid fa-crown"></i></div>
                    <div><h4>Nâng cấp VIP</h4><p>Mở khóa dự đoán AI</p></div>
                </div>
                <div class="quick-card" onclick="openModal('deposit-modal')">
                    <div class="quick-icon"><i class="fa-solid fa-qrcode"></i></div>
                    <div><h4>Nạp tiền</h4><p>Cộng số dư nhanh</p></div>
                </div>
                <div class="quick-card" onclick="openModal('profile-modal')">
                    <div class="quick-icon"><i class="fa-solid fa-id-card"></i></div>
                    <div><h4>Tài khoản</h4><p>Xem gói & số dư</p></div>
                </div>
                <div class="quick-card" id="admin-quick-card" style="display:none;" onclick="openAdmin()">
                    <div class="quick-icon"><i class="fa-solid fa-gear"></i></div>
                    <div><h4>Admin Panel</h4><p>Quản lý user & shop</p></div>
                </div>
            </div>

            <h2 class="section-title"><i class="fa-solid fa-gamepad"></i> <span>DANH SÁCH HỆ THỐNG</span></h2>
            <div class="games-grid">
                <div class="game-card">
                    <div class="game-card-top">
                        <div class="game-logo-wrap"><img src="https://cdn.phototourl.com/anon/2026-12-02-0a2699bf-66ac-4a37-984f-d8d5de017710.gif" alt="BETVIP"></div>
                        <div class="game-meta">
                            <h3>BETVIP AI</h3>
                            <div class="game-subtitle">TÀI XỈU HŨ & MD5</div>
                            <span class="game-status-badge badge-online"><i class="fa-solid fa-circle"></i> HOẠT ĐỘNG</span>
                        </div>
                    </div>
                    <div class="game-card-footer">
                        <span style="color:var(--gray);font-size:12.5px;">Cập nhật liên tục</span>
                        <button class="btn btn-primary" onclick="openPredict('betvip')">Vào dự đoán</button>
                    </div>
                </div>

                <div class="game-card">
                    <div class="game-card-top">
                        <div class="game-logo-wrap"><img src="https://cdn.phototourl.com/anon/2026-12-02-0c7860aa-a9cc-475a-98ee-7563c8a09d6b.gif" alt="LC79"></div>
                        <div class="game-meta">
                            <h3>LC79 AI</h3>
                            <div class="game-subtitle">TÀI XỈU HŨ & MD5</div>
                            <span class="game-status-badge badge-online"><i class="fa-solid fa-circle"></i> HOẠT ĐỘNG</span>
                        </div>
                    </div>
                    <div class="game-card-footer">
                        <span style="color:var(--gray);font-size:12.5px;">Phân tích cầu AI</span>
                        <button class="btn btn-primary" onclick="openPredict('lc79')">Vào dự đoán</button>
                    </div>
                </div>
            </div>

            <section class="top-nap-section">
                <h2 class="section-title"><i class="fa-solid fa-trophy"></i> <span>TOP NẠP THÀNH VIÊN</span></h2>
                <div class="top-list" id="top-list"></div>
            </section>
        </div>
    </div>

    <div class="modal" id="predict-modal">
        <div class="modal-content">
            <div class="modal-header">
                <h3 id="pred-title">DỰ ĐOÁN AI</h3>
                <button class="close-x" onclick="closeModal('predict-modal')"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <div class="pred-tabs">
                <button class="pred-tab active" id="tab-tx" onclick="setPredMode('tx')">TÀI XỈU</button>
                <button class="pred-tab" id="tab-md5" onclick="setPredMode('md5')">MD5</button>
            </div>
            <div class="pred-screen">
                <div style="color:var(--gray);font-size:12.5px;" id="pred-meta">Phiên hiện tại: --</div>
                <div class="pred-result-big res-wait" id="pred-result">ĐANG TẢI...</div>
                <div style="color:#bae6fd;font-size:13px;margin-bottom:14px;" id="pred-detail">Nhấn làm mới để cập nhật tín hiệu</div>
                <button class="btn btn-primary" style="width:100%;" onclick="runPredict()"><i class="fa-solid fa-rotate"></i> Cập nhật dự đoán</button>
            </div>
        </div>
    </div>

    <div class="modal" id="vip-modal">
        <div class="modal-content" style="max-width:620px;">
            <div class="modal-header">
                <h3><i class="fa-solid fa-crown"></i> CHỌN GÓI VIP</h3>
                <button class="close-x" onclick="closeModal('vip-modal')"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <div class="vip-pkg-grid">
                <div class="vip-pkg-card">
                    <div>
                        <div class="vip-pkg-name">VIP 1 Ngày</div>
                        <div class="vip-pkg-price">20.000đ</div>
                        <div class="vip-pkg-desc">Mở khóa toàn bộ dự đoán TX & MD5 trong 24 giờ.</div>
                    </div>
                    <button class="btn btn-primary" onclick="buyVip('1d', 20000, 'VIP 1 Ngày')">Mua gói</button>
                </div>
                <div class="vip-pkg-card recommended">
                    <span class="rec-tag">PHỔ BIẾN</span>
                    <div>
                        <div class="vip-pkg-name">VIP 7 Ngày</div>
                        <div class="vip-pkg-price">100.000đ</div>
                        <div class="vip-pkg-desc">Tiết kiệm hơn, dùng đủ BETVIP & LC79 trong 7 ngày.</div>
                    </div>
                    <button class="btn btn-warning" onclick="buyVip('7d', 100000, 'VIP 7 Ngày')">Mua gói</button>
                </div>
                <div class="vip-pkg-card">
                    <div>
                        <div class="vip-pkg-name">VIP 30 Ngày</div>
                        <div class="vip-pkg-price">300.000đ</div>
                        <div class="vip-pkg-desc">Quyền truy cập AI VIP đầy đủ suốt 30 ngày.</div>
                    </div>
                    <button class="btn btn-primary" onclick="buyVip('30d', 300000, 'VIP 30 Ngày')">Mua gói</button>
                </div>
                <div class="vip-pkg-card">
                    <div>
                        <div class="vip-pkg-name">VIP Vĩnh Viễn</div>
                        <div class="vip-pkg-price">800.000đ</div>
                        <div class="vip-pkg-desc">Mở khóa trọn đời không giới hạn lượt xem.</div>
                    </div>
                    <button class="btn btn-success" onclick="buyVip('forever', 800000, 'VIP Vĩnh Viễn')">Mua gói</button>
                </div>
            </div>
        </div>
    </div>

    <div class="modal" id="deposit-modal">
        <div class="modal-content">
            <div class="modal-header">
                <h3><i class="fa-solid fa-wallet"></i> NẠP TIỀN ZEUSS SHOP</h3>
                <button class="close-x" onclick="closeModal('deposit-modal')"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <div class="form-group">
                <label>Số tiền muốn nạp (VNĐ)</label>
                <input type="number" id="dep-amount" value="50000" min="10000" step="10000" oninput="renderQr()">
            </div>
            <div class="qr-box" id="qr-container"></div>
            <div class="bank-info">
                <div>Tài khoản nhận: <b id="dep-user-label">--</b></div>
                <div>Nội dung chuyển khoản: <b id="dep-memo">ZEUSS NAP</b></div>
                <div style="color:var(--gray);font-size:12px;margin-top:6px;">Sau khi chuyển khoản, liên hệ Admin để duyệt cộng số dư vào tài khoản.</div>
            </div>
        </div>
    </div>

    <div class="modal" id="profile-modal">
        <div class="modal-content">
            <div class="modal-header">
                <h3><i class="fa-solid fa-user"></i> THÔNG TIN CÁ NHÂN</h3>
                <button class="close-x" onclick="closeModal('profile-modal')"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <div class="info-grid">
                <div class="info-card"><div class="lbl">Tài khoản</div><div class="val" id="pf-user">--</div></div>
                <div class="info-card"><div class="lbl">Số dư</div><div class="val" id="pf-balance">0đ</div></div>
                <div class="info-card"><div class="lbl">Gói VIP</div><div class="val" id="pf-vip">Thường</div></div>
                <div class="info-card"><div class="lbl">Vai trò</div><div class="val" id="pf-role">Member</div></div>
            </div>
            <button class="btn btn-primary" style="width:100%;" onclick="closeModal('profile-modal'); openModal('vip-modal')">Nâng cấp VIP</button>
        </div>
    </div>

    <div class="modal" id="admin-modal">
        <div class="modal-content" style="max-width:720px;">
            <div class="modal-header">
                <h3><i class="fa-solid fa-shield-halved"></i> QUẢN TRỊ ZEUSS SHOP</h3>
                <button class="close-x" onclick="closeModal('admin-modal')"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <div class="admin-tabs">
                <button class="admin-tab-btn active" id="atab-users" onclick="switchAdminTab('users')">Người dùng</button>
                <button class="admin-tab-btn" id="atab-notice" onclick="switchAdminTab('notice')">Thông báo</button>
            </div>
            <div id="admin-panel-users"></div>
            <div id="admin-panel-notice" class="hidden">
                <div class="form-group">
                    <label>Nội dung thông báo trang chủ</label>
                    <textarea id="adm-notice-input" rows="4"></textarea>
                </div>
                <button class="btn btn-primary" onclick="saveNotice()">Lưu thông báo</button>
            </div>
        </div>
    </div>

    <script>
        let isRegister = false;
        let currentGame = "betvip";
        let currentMode = "tx";
        let state = {
            token: localStorage.getItem("zeuss_token") || "",
            user: null,
            notice: "Hệ thống phân tích cầu Tài Xỉu & MD5 thời gian thực",
            topUsers: []
        };

        function fmtMoney(n) {
            return Number(n || 0).toLocaleString("vi-VN") + "đ";
        }

        function toggleAuth() {
            isRegister = !isRegister;
            document.getElementById("auth-title").textContent = isRegister ? "ĐĂNG KÝ ZEUSS SHOP" : "ĐĂNG NHẬP ZEUSS SHOP";
            document.getElementById("auth-toggle").textContent = isRegister ? "Đã có tài khoản? Đăng nhập" : "Chưa có tài khoản? Đăng ký ngay";
            document.getElementById("auth-phone").classList.toggle("hidden", !isRegister);
            document.getElementById("auth-email").classList.toggle("hidden", !isRegister);
            document.getElementById("auth-err").textContent = "";
        }

        async function handleAuth() {
            const username = document.getElementById("auth-user").value.trim();
            const password = document.getElementById("auth-pass").value;
            const phone = document.getElementById("auth-phone").value.trim();
            const email = document.getElementById("auth-email").value.trim();
            const errEl = document.getElementById("auth-err");

            if (!username || !password) {
                errEl.textContent = "Vui lòng nhập đầy đủ tài khoản và mật khẩu.";
                return;
            }

            const res = await fetch("/api/auth", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    action: isRegister ? "register" : "login",
                    username, password, phone, email
                })
            });
            const data = await res.json();
            if (!data.ok) {
                errEl.textContent = data.error || "Thao tác thất bại.";
                return;
            }
            state.token = data.token;
            localStorage.setItem("zeuss_token", data.token);
            await loadState();
        }

        function logout() {
            state.token = "";
            state.user = null;
            localStorage.removeItem("zeuss_token");
            document.getElementById("app-main").classList.add("hidden");
            document.getElementById("auth-screen").classList.remove("hidden");
        }

        async function loadState() {
            if (!state.token) return;
            const res = await fetch("/api/state", {
                headers: { Authorization: "Bearer " + state.token }
            });
            const data = await res.json();
            if (!data.ok) {
                logout();
                return;
            }
            state.user = data.user;
            state.notice = data.notice || state.notice;
            state.topUsers = data.topUsers || [];
            renderApp();
        }

        function renderApp() {
            const u = state.user;
            if (!u) return;
            document.getElementById("auth-screen").classList.add("hidden");
            document.getElementById("app-main").classList.remove("hidden");

            const isVip = u.vipUntil && (u.vipUntil === -1 || Date.now() < u.vipUntil);
            const vipLabel = u.vipUntil === -1 ? "VIP Vĩnh Viễn" : (isVip ? "Đang hoạt động VIP" : "Tài khoản Thường");

            document.getElementById("hdr-balance").textContent = fmtMoney(u.balance);
            document.getElementById("sb-name").textContent = u.username;
            document.getElementById("sb-role").textContent = u.isAdmin ? "Admin" : "Thành viên";
            document.getElementById("sb-vip").textContent = vipLabel;
            document.getElementById("hero-notice-text").textContent = state.notice;

            document.getElementById("pf-user").textContent = u.username;
            document.getElementById("pf-balance").textContent = fmtMoney(u.balance);
            document.getElementById("pf-vip").textContent = vipLabel;
            document.getElementById("pf-role").textContent = u.isAdmin ? "Admin" : "Thành viên";

            document.getElementById("admin-menu-link").classList.toggle("hidden", !u.isAdmin);
            document.getElementById("admin-quick-card").style.display = u.isAdmin ? "flex" : "none";

            const topEl = document.getElementById("top-list");
            if (!state.topUsers.length) {
                topEl.innerHTML = '<div class="top-item"><div class="user-info"><div class="avatar">Z</div><div>Chưa có dữ liệu nạp</div></div><div class="amount">0đ</div></div>';
            } else {
                topEl.innerHTML = state.topUsers.map((item, idx) =>
                    '<div class="top-item"><div class="user-info"><div class="avatar">#' + (idx + 1) + '</div><div>' + item.username + '</div></div><div class="amount">' + fmtMoney(item.deposited) + '</div></div>'
                ).join("");
            }
        }

        function toggleSidebar() {
            document.getElementById("sidebar").classList.toggle("active");
            document.getElementById("sidebar-overlay").classList.toggle("active");
        }
        function closeSidebar() {
            document.getElementById("sidebar").classList.remove("active");
            document.getElementById("sidebar-overlay").classList.remove("active");
        }
        function openModal(id) {
            document.getElementById(id).classList.add("active");
            if (id === "deposit-modal") renderQr();
        }
        function closeModal(id) {
            document.getElementById(id).classList.remove("active");
        }

        function renderQr() {
            const box = document.getElementById("qr-container");
            const amt = Number(document.getElementById("dep-amount").value || 50000);
            const uname = state.user ? state.user.username : "guest";
            document.getElementById("dep-user-label").textContent = uname;
            document.getElementById("dep-memo").textContent = "ZEUSS " + uname.toUpperCase() + " " + amt;
            box.innerHTML = "";
            if (window.QRCode) {
                new QRCode(box, { text: "ZEUSS|" + uname + "|" + amt, width: 150, height: 150 });
            }
        }

        async function buyVip(pkg, price, label) {
            const res = await fetch("/api/vip/buy", {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: "Bearer " + state.token },
                body: JSON.stringify({ pkg, price, label })
            });
            const data = await res.json();
            if (!data.ok) {
                alert(data.error || "Không thể mua VIP");
                return;
            }
            alert("Kích hoạt thành công " + label + "!");
            await loadState();
            closeModal("vip-modal");
        }

        function openPredict(game) {
            currentGame = game;
            currentMode = "tx";
            document.getElementById("pred-title").textContent = "DỰ ĐOÁN " + game.toUpperCase();
            document.getElementById("tab-tx").classList.add("active");
            document.getElementById("tab-md5").classList.remove("active");
            openModal("predict-modal");
            runPredict();
        }

        function setPredMode(mode) {
            currentMode = mode;
            document.getElementById("tab-tx").classList.toggle("active", mode === "tx");
            document.getElementById("tab-md5").classList.toggle("active", mode === "md5");
            runPredict();
        }

        async function runPredict() {
            const resEl = document.getElementById("pred-result");
            const metaEl = document.getElementById("pred-meta");
            const detEl = document.getElementById("pred-detail");
            resEl.className = "pred-result-big res-wait";
            resEl.textContent = "ĐANG PHÂN TÍCH...";

            try {
                const resp = await fetch("/api/predict?game=" + currentGame + "&mode=" + currentMode, {
                    headers: { Authorization: "Bearer " + state.token }
                });
                const data = await resp.json();
                if (!data.ok) {
                    resEl.textContent = "CHƯA MỞ VIP";
                    detEl.textContent = data.error || "Vui lòng nâng cấp VIP để xem dự đoán.";
                    return;
                }
                const raw = data.data || {};
                const pickText = String(raw.prediction || raw.du_doan || raw.ket_qua || raw.result || "TÀI").toUpperCase();
                const isXiu = pickText.includes("XỈU") || pickText.includes("XIU");
                resEl.className = "pred-result-big " + (isXiu ? "res-xiu" : "res-tai");
                resEl.textContent = isXiu ? "XỈU" : "TÀI";
                metaEl.textContent = currentGame.toUpperCase() + " • " + currentMode.toUpperCase() + (raw.phien || raw.session ? " • Phiên #" + (raw.phien || raw.session) : "");
                detEl.textContent = raw.reason || raw.phan_tich || raw.note || "Tín hiệu AI đã đồng bộ.";
            } catch (e) {
                resEl.className = "pred-result-big res-wait";
                resEl.textContent = "LỖI KẾT NỐI";
                detEl.textContent = e.message;
            }
        }

        async function openAdmin() {
            openModal("admin-modal");
            switchAdminTab("users");
            await refreshAdminUsers();
        }

        function switchAdminTab(tab) {
            document.getElementById("atab-users").classList.toggle("active", tab === "users");
            document.getElementById("atab-notice").classList.toggle("active", tab === "notice");
            document.getElementById("admin-panel-users").classList.toggle("hidden", tab !== "users");
            document.getElementById("admin-panel-notice").classList.toggle("hidden", tab !== "notice");
            if (tab === "notice") document.getElementById("adm-notice-input").value = state.notice;
        }

        async function refreshAdminUsers() {
            const res = await fetch("/api/admin/users", {
                headers: { Authorization: "Bearer " + state.token }
            });
            const data = await res.json();
            const wrap = document.getElementById("admin-panel-users");
            if (!data.ok) {
                wrap.innerHTML = "<p>Không có quyền truy cập.</p>";
                return;
            }
            wrap.innerHTML = (data.users || []).map((u) =>
                '<div class="user-row-item"><div><b>' + u.username + '</b> • Số dư: <span style="color:var(--success)">' + fmtMoney(u.balance) + '</span></div>' +
                '<div style="display:flex;gap:6px;"><button class="btn btn-success" style="padding:6px 10px;font-size:12px;" onclick="adminAddBalance(\'' + u.username + '\', 50000)">+50k</button>' +
                '<button class="btn btn-warning" style="padding:6px 10px;font-size:12px;" onclick="adminGrantVip(\'' + u.username + '\')">+7d VIP</button></div></div>'
            ).join("");
        }

        async function adminAddBalance(username, amount) {
            await fetch("/api/admin/balance", {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: "Bearer " + state.token },
                body: JSON.stringify({ username, amount })
            });
            await refreshAdminUsers();
            await loadState();
        }

        async function adminGrantVip(username) {
            await fetch("/api/admin/vip", {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: "Bearer " + state.token },
                body: JSON.stringify({ username, days: 7 })
            });
            await refreshAdminUsers();
            await loadState();
        }

        async function saveNotice() {
            const notice = document.getElementById("adm-notice-input").value;
            await fetch("/api/admin/notice", {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: "Bearer " + state.token },
                body: JSON.stringify({ notice })
            });
            await loadState();
            alert("Đã lưu thông báo!");
        }

        function toggleMusic() {
            const audio = document.getElementById("bg-music");
            const btn = document.getElementById("music-btn");
            if (audio.paused) {
                audio.play().catch(() => {});
                btn.classList.add("playing");
            } else {
                audio.pause();
                btn.classList.remove("playing");
            }
        }

        if (state.token) loadState();
    </script>
</body>
</html>`;

async function sha256(str) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function getBearerToken(request) {
  const auth = request.headers.get("Authorization") || "";
  return auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
}

async function getSessionUser(request, env) {
  const token = getBearerToken(request);
  if (!token || !env.ZEUSS_KV) return null;
  const username = await env.ZEUSS_KV.get(`session:${token}`);
  if (!username) return null;
  const raw = await env.ZEUSS_KV.get(`user:${username}`);
  if (!raw) return null;
  return JSON.parse(raw);
}

async function listAllUsers(env) {
  const list = await env.ZEUSS_KV.list({ prefix: "user:" });
  const users = [];
  for (const key of list.keys) {
    const raw = await env.ZEUSS_KV.get(key.name);
    if (raw) {
      const u = JSON.parse(raw);
      users.push({
        username: u.username,
        balance: Number(u.balance || 0),
        deposited: Number(u.deposited || 0),
        vipUntil: u.vipUntil || 0,
        isAdmin: Boolean(u.isAdmin)
      });
    }
  }
  return users;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(HTML_PAGE, {
        headers: { "Content-Type": "text/html; charset=utf-8" }
      });
    }

    if (!env.ZEUSS_KV) {
      return Response.json({ ok: false, error: "Chưa gắn KV binding ZEUSS_KV" }, { status: 500 });
    }

    if (url.pathname === "/api/auth" && request.method === "POST") {
      const body = await request.json();
      const action = body.action === "register" ? "register" : "login";
      const username = String(body.username || "").trim().toLowerCase();
      const password = String(body.password || "");
      if (!username || !password) {
        return Response.json({ ok: false, error: "Thiếu tài khoản hoặc mật khẩu" }, { status: 400 });
      }

      const key = `user:${username}`;
      const existingRaw = await env.ZEUSS_KV.get(key);
      const passHash = await sha256(password);
      const allUsers = await listAllUsers(env);

      if (action === "register") {
        if (existingRaw) {
          return Response.json({ ok: false, error: "Tài khoản đã tồn tại" }, { status: 409 });
        }
        const userObj = {
          username,
          passHash,
          phone: String(body.phone || ""),
          email: String(body.email || ""),
          balance: 0,
          deposited: 0,
          vipUntil: 0,
          isAdmin: allUsers.length === 0
        };
        await env.ZEUSS_KV.put(key, JSON.stringify(userObj));
        const token = crypto.randomUUID();
        await env.ZEUSS_KV.put(`session:${token}`, username);
        return Response.json({ ok: true, token, username });
      }

      if (!existingRaw) {
        return Response.json({ ok: false, error: "Tài khoản không tồn tại" }, { status: 404 });
      }
      const userObj = JSON.parse(existingRaw);
      if (userObj.passHash !== passHash) {
        return Response.json({ ok: false, error: "Sai mật khẩu" }, { status: 401 });
      }
      if (allUsers.length === 1 && !userObj.isAdmin) {
        userObj.isAdmin = true;
        await env.ZEUSS_KV.put(key, JSON.stringify(userObj));
      }
      const token = crypto.randomUUID();
      await env.ZEUSS_KV.put(`session:${token}`, username);
      return Response.json({ ok: true, token, username });
    }

    const user = await getSessionUser(request, env);

    if (url.pathname === "/api/state") {
      if (!user) return Response.json({ ok: false, error: "Chưa đăng nhập" }, { status: 401 });
      const notice = (await env.ZEUSS_KV.get("shop:notice")) || "Hệ thống phân tích cầu Tài Xỉu & MD5 thời gian thực";
      const users = await listAllUsers(env);
      const topUsers = users.sort((a, b) => b.deposited - a.deposited).slice(0, 6);
      return Response.json({
        ok: true,
        user: {
          username: user.username,
          balance: Number(user.balance || 0),
          deposited: Number(user.deposited || 0),
          vipUntil: user.vipUntil || 0,
          isAdmin: Boolean(user.isAdmin)
        },
        notice,
        topUsers
      });
    }

    if (url.pathname === "/api/vip/buy" && request.method === "POST") {
      if (!user) return Response.json({ ok: false, error: "Chưa đăng nhập" }, { status: 401 });
      const body = await request.json();
      const price = Number(body.price || 0);
      const pkg = String(body.pkg || "1d");
      if (price <= 0) return Response.json({ ok: false, error: "Gói không hợp lệ" }, { status: 400 });
      if (Number(user.balance || 0) < price) {
        return Response.json({ ok: false, error: "Số dư không đủ, vui lòng nạp thêm" }, { status: 400 });
      }

      user.balance = Number(user.balance || 0) - price;
      const now = Date.now();
      const base = user.vipUntil && user.vipUntil > now ? user.vipUntil : now;
      if (pkg === "forever") user.vipUntil = -1;
      else if (pkg === "30d") user.vipUntil = base + 30 * 86400000;
      else if (pkg === "7d") user.vipUntil = base + 7 * 86400000;
      else user.vipUntil = base + 86400000;

      await env.ZEUSS_KV.put(`user:${user.username}`, JSON.stringify(user));
      return Response.json({ ok: true, vipUntil: user.vipUntil, balance: user.balance });
    }

    if (url.pathname === "/api/predict") {
      if (!user) return Response.json({ ok: false, error: "Chưa đăng nhập" }, { status: 401 });
      const isVip = Boolean(user.isAdmin) || user.vipUntil === -1 || (Number(user.vipUntil || 0) > Date.now());
      if (!isVip) {
        return Response.json({ ok: false, error: "Bạn cần mua gói VIP để xem dự đoán" }, { status: 403 });
      }

      const game = (url.searchParams.get("game") || "betvip").toLowerCase();
      const mode = (url.searchParams.get("mode") || "tx").toLowerCase();
      const mapUrl = {
        "betvip:tx": env.BETVIP_TX_URL,
        "betvip:md5": env.BETVIP_MD5_URL,
        "lc79:tx": env.LC79_TX_URL,
        "lc79:md5": env.LC79_MD5_URL
      };
      const target = mapUrl[`${game}:${mode}`];
      if (!target) {
        return Response.json({ ok: false, error: "Chưa cấu hình URL API cho mục này" }, { status: 400 });
      }

      try {
        const up = await fetch(target, { headers: { Accept: "application/json, text/plain, */*" } });
        const txt = await up.text();
        let parsed = null;
        try { parsed = JSON.parse(txt); } catch { parsed = { prediction: txt }; }
        return Response.json({ ok: true, data: parsed });
      } catch (err) {
        return Response.json({ ok: false, error: "Không lấy được dữ liệu từ API", detail: String(err) }, { status: 502 });
      }
    }

    if (url.pathname === "/api/admin/users") {
      if (!user || !user.isAdmin) return Response.json({ ok: false, error: "Forbidden" }, { status: 403 });
      return Response.json({ ok: true, users: await listAllUsers(env) });
    }

    if (url.pathname === "/api/admin/balance" && request.method === "POST") {
      if (!user || !user.isAdmin) return Response.json({ ok: false, error: "Forbidden" }, { status: 403 });
      const body = await request.json();
      const targetName = String(body.username || "").trim().toLowerCase();
      const addAmt = Number(body.amount || 0);
      const raw = await env.ZEUSS_KV.get(`user:${targetName}`);
      if (!raw) return Response.json({ ok: false, error: "Không tìm thấy user" }, { status: 404 });
      const targetUser = JSON.parse(raw);
      targetUser.balance = Number(targetUser.balance || 0) + addAmt;
      if (addAmt > 0) targetUser.deposited = Number(targetUser.deposited || 0) + addAmt;
      await env.ZEUSS_KV.put(`user:${targetName}`, JSON.stringify(targetUser));
      return Response.json({ ok: true, user: targetUser });
    }

    if (url.pathname === "/api/admin/vip" && request.method === "POST") {
      if (!user || !user.isAdmin) return Response.json({ ok: false, error: "Forbidden" }, { status: 403 });
      const body = await request.json();
      const targetName = String(body.username || "").trim().toLowerCase();
      const days = Number(body.days || 7);
      const raw = await env.ZEUSS_KV.get(`user:${targetName}`);
      if (!raw) return Response.json({ ok: false, error: "Không tìm thấy user" }, { status: 404 });
      const targetUser = JSON.parse(raw);
      const base = targetUser.vipUntil && targetUser.vipUntil > Date.now() ? targetUser.vipUntil : Date.now();
      targetUser.vipUntil = base + days * 86400000;
      await env.ZEUSS_KV.put(`user:${targetName}`, JSON.stringify(targetUser));
      return Response.json({ ok: true, vipUntil: targetUser.vipUntil });
    }

    if (url.pathname === "/api/admin/notice" && request.method === "POST") {
      if (!user || !user.isAdmin) return Response.json({ ok: false, error: "Forbidden" }, { status: 403 });
      const body = await request.json();
      await env.ZEUSS_KV.put("shop:notice", String(body.notice || ""));
      return Response.json({ ok: true });
    }

    return new Response("Not Found", { status: 404 });
  }
};
