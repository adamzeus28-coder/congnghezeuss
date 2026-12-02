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

        .container { max-width: 1220px; margin: 0 auto; padding: 0 16px; }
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
        .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 12px 30px rgba(34, 211, 238, 0.42), inset 0 1px 0 rgba(255,255,255,0.75);
        }
        .btn-success {
            background: linear-gradient(135deg, #14b8a6 0%, #0d9488 100%);
            color: #f0fdfa; border-color: rgba(153, 246, 228, 0.3);
            box-shadow: 0 8px 20px rgba(20, 184, 166, 0.25);
        }
        .btn-success:hover { transform: translateY(-2px); box-shadow: 0 10px 26px rgba(45, 212, 191, 0.38); }
        .btn-danger {
            background: linear-gradient(135deg, #fb7185 0%, #e11d48 100%);
            color: #fff1f2; border-color: rgba(254, 205, 211, 0.3);
            box-shadow: 0 8px 20px rgba(225, 29, 72, 0.25);
        }
        .btn-danger:hover { transform: translateY(-2px); box-shadow: 0 10px 26px rgba(251, 113, 133, 0.38); }
        .btn-warning {
            background: linear-gradient(135deg, #fde68a 0%, #f59e0b 100%);
            color: #1c1917; border-color: rgba(254, 243, 199, 0.55);
            box-shadow: 0 8px 22px rgba(245, 158, 11, 0.28);
        }
        .btn-warning:hover { transform: translateY(-2px); box-shadow: 0 12px 28px rgba(251, 191, 36, 0.42); }
        .btn-dark {
            background: rgba(12, 42, 61, 0.72); backdrop-filter: blur(8px);
            color: #e0f2fe; border: 1px solid rgba(125, 211, 252, 0.22);
        }
        .btn-dark:hover {
            background: rgba(18, 62, 89, 0.9); border-color: var(--primary);
            box-shadow: 0 6px 18px rgba(34, 211, 238, 0.16);
        }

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
            box-shadow: inset 0 1px 0 rgba(255,255,255,0.2);
        }
        .menu-btn:hover { background: rgba(34, 211, 238, 0.24); transform: translateY(-1px); color: #fff; }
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
        .music-pill:hover { background: rgba(253, 230, 138, 0.2); transform: translateY(-1px); }
        .music-pill.playing {
            background: rgba(45, 212, 191, 0.18); border-color: rgba(45, 212, 191, 0.45); color: #99f6e4;
        }
        .balance-badge {
            background: linear-gradient(135deg, rgba(34,211,238,0.16), rgba(14,165,233,0.12));
            border: 1px solid rgba(103, 232, 249, 0.4);
            padding: 8px 15px; border-radius: 99px; font-weight: 800; color: #e0f2fe;
            font-size: 13px; display: flex; align-items: center; gap: 7px; cursor: pointer; transition: 0.22s;
            box-shadow: inset 0 1px 0 rgba(255,255,255,0.22);
        }
        .balance-badge:hover { border-color: var(--sand); transform: translateY(-1px); }
        .user-avatar-header {
            width: 40px; height: 40px; border-radius: 50%; border: 2px solid var(--sand);
            object-fit: cover; cursor: pointer; transition: 0.22s; box-shadow: 0 0 14px rgba(253,230,138,0.25);
        }
        .user-avatar-header:hover { transform: scale(1.06); }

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
            box-shadow: 0 0 22px rgba(34, 211, 238, 0.28);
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
        .sidebar-logout i { color: #fb7185 !important; }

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
            display: grid; grid-template-columns: repeat(4, 1fr); gap: 11px; margin-top: 18px;
        }
        @media (max-width: 900px) { .quick-actions { grid-template-columns: repeat(2, 1fr); } }
        .quick-card {
            background: var(--card); backdrop-filter: blur(12px);
            border: 1px solid var(--border); border-radius: 16px;
            padding: 13px 15px; display: flex; align-items: center; gap: 12px;
            cursor: pointer; transition: 0.24s; box-shadow: inset 0 1px 0 rgba(255,255,255,0.08);
        }
        .quick-card:hover {
            border-color: var(--sand); transform: translateY(-2px);
            background: linear-gradient(135deg, rgba(34,211,238,0.14), rgba(253,230,138,0.08));
        }
        .quick-icon {
            width: 40px; height: 40px; border-radius: 12px; background: rgba(34,211,238,0.14);
            border: 1px solid rgba(103,232,249,0.22);
            color: var(--primary); display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0;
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
            gap: 22px; margin-bottom: 50px;
        }
        .game-card {
            background: linear-gradient(155deg, rgba(12, 47, 68, 0.88) 0%, rgba(6, 25, 39, 0.94) 100%);
            backdrop-filter: blur(14px);
            border-radius: 22px; overflow: hidden;
            border: 1.5px solid rgba(103, 232, 249, 0.25);
            transition: 0.3s cubic-bezier(0.22, 1, 0.36, 1); position: relative; padding: 24px;
            display: flex; flex-direction: column; justify-content: space-between;
            box-shadow: 0 14px 34px rgba(2, 15, 25, 0.5), inset 0 1px 0 rgba(255,255,255,0.12);
        }
        .game-card:hover {
            transform: translateY(-6px); border-color: var(--sand);
            box-shadow: 0 20px 42px rgba(34, 211, 238, 0.22);
        }
        .game-card-top {
            display: flex; align-items: center; gap: 18px; margin-bottom: 18px;
        }
        .game-logo-wrap {
            width: 82px; height: 82px; border-radius: 18px;
            background: rgba(255,255,255,0.06); border: 1.5px solid rgba(253,230,138,0.4);
            padding: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;
            box-shadow: 0 8px 22px rgba(34, 211, 238, 0.16);
        }
        .game-logo-wrap img { width: 100%; height: 100%; object-fit: contain; border-radius: 12px; }
        .game-meta h3 { font-size: 22px; font-weight: 900; letter-spacing: 0.5px; color: #fff; }
        .game-subtitle {
            color: var(--sand); font-weight: 800; font-size: 13px;
            letter-spacing: 0.8px; margin-top: 5px;
        }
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

        .top-nap-section { margin-top: 30px; }
        .top-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 12px; }
        .top-item {
            display: flex; justify-content: space-between; align-items: center;
            background: var(--card); backdrop-filter: blur(10px);
            padding: 14px 18px; border-radius: 15px;
            border: 1px solid rgba(103,232,249,0.14); border-left: 4px solid var(--primary);
        }
        .top-item:nth-child(1) { border-left-color: var(--sand); background: linear-gradient(90deg, rgba(253,230,138,0.14), var(--card-solid)); }
        .top-item:nth-child(2) { border-left-color: #bae6fd; }
        .top-item:nth-child(3) { border-left-color: var(--coral); }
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
        .modal-content {
            background: linear-gradient(170deg, #0b2b3f 0%, #071b28 100%);
            padding: 24px; border-radius: 22px; width: 100%;
            max-width: 500px; border: 1.5px solid rgba(103,232,249,0.35); text-align: center;
            max-height: 92vh; overflow-y: auto; box-shadow: 0 28px 64px rgba(0,0,0,0.75);
        }
        .modal-header {
            display: flex; justify-content: space-between; align-items: center;
            margin-bottom: 16px; padding-bottom: 12px; border-bottom: 1px solid rgba(153,194,207,0.16);
        }
        .modal-header h3 { color: var(--sand); font-size: 18px; font-weight: 800; }
        .close-x {
            background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.14);
            color: #fff; width: 34px; height: 34px;
            border-radius: 10px; cursor: pointer; font-size: 15px; transition: 0.2s;
        }
        .close-x:hover { background: rgba(251,113,133,0.25); border-color: var(--coral); }

        .vip-pkg-grid {
            display: grid; grid-template-columns: 1fr 1fr; gap: 12px; text-align: left;
        }
        @media (max-width: 560px) { .vip-pkg-grid { grid-template-columns: 1fr; } }
        .vip-pkg-card {
            background: rgba(12, 42, 61, 0.72); border: 1.5px solid rgba(103,232,249,0.16);
            border-radius: 16px; padding: 16px; position: relative; transition: 0.22s;
            display: flex; flex-direction: column; justify-content: space-between;
        }
        .vip-pkg-card:hover { border-color: var(--primary); transform: translateY(-2px); }
        .vip-pkg-card.recommended {
            border-color: var(--sand);
            background: linear-gradient(160deg, rgba(253, 230, 138, 0.14), rgba(12, 42, 61, 0.85));
        }
        .rec-tag {
            position: absolute; top: -10px; right: 12px;
            background: linear-gradient(135deg, #fde68a, #f59e0b);
            color: #1c1917; font-size: 10px; font-weight: 900; padding: 3px 10px; border-radius: 99px;
        }
        .vip-pkg-name { font-size: 16px; font-weight: 800; color: #fff; margin-bottom: 4px; }
        .vip-pkg-price { font-size: 20px; font-weight: 900; color: var(--primary); margin-bottom: 6px; }
        .vip-pkg-desc { font-size: 12px; color: var(--gray); line-height: 1.5; margin-bottom: 14px; }

        .pred-tabs {
            display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 16px;
        }
        .pred-tab {
            padding: 11px; border-radius: 13px; border: 1.5px solid rgba(103,232,249,0.2);
            background: rgba(12, 42, 61, 0.72); color: #bae6fd; font-weight: 800; cursor: pointer; font-size: 13.5px; transition: 0.2s;
        }
        .pred-tab.active {
            background: linear-gradient(135deg, var(--primary), var(--sand));
            color: #041926; border-color: transparent; box-shadow: 0 6px 20px rgba(34,211,238,0.28);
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
            0%, 100% { opacity: 1; text-shadow: 0 0 18px rgba(251, 113, 133, 0.9), 0 0 36px rgba(251, 113, 133, 0.55); transform: scale(1); }
            50% { opacity: 0.25; text-shadow: none; transform: scale(0.97); }
        }
        @keyframes blinkXiu {
            0%, 100% { opacity: 1; text-shadow: 0 0 18px rgba(56, 189, 248, 0.9), 0 0 36px rgba(56, 189, 248, 0.55); transform: scale(1); }
            50% { opacity: 0.25; text-shadow: none; transform: scale(0.97); }
        }
        .res-tai {
            background: linear-gradient(145deg, rgba(251, 113, 133, 0.24), rgba(190, 18, 60, 0.14));
            color: #fda4af;
            border: 1.5px solid rgba(251, 113, 133, 0.6);
            animation: blinkTai 0.9s infinite ease-in-out;
        }
        .res-xiu {
            background: linear-gradient(145deg, rgba(56, 189, 248, 0.24), rgba(3, 105, 161, 0.14));
            color: #7dd3fc;
            border: 1.5px solid rgba(56, 189, 248, 0.6);
            animation: blinkXiu 0.9s infinite ease-in-out;
        }
        .res-wait { background: rgba(153, 194, 207, 0.14); color: #e0f2fe; border: 1px solid rgba(153,194,207,0.3); }

        .form-group { margin-bottom: 13px; text-align: left; }
        .form-group label { display: block; margin-bottom: 5px; font-weight: 700; font-size: 13px; color: #bae6fd; }
        .form-group input, .form-group textarea, .form-group select {
            width: 100%; padding: 11px 13px; background: rgba(7, 29, 43, 0.9); border: 1px solid rgba(103,232,249,0.25);
            border-radius: 11px; color: #fff; font-size: 14px; outline: none; transition: 0.2s;
        }
        .form-group input:focus, .form-group textarea:focus, .form-group select:focus {
            border-color: var(--sand); box-shadow: 0 0 0 3px rgba(253,230,138,0.14);
        }

        .info-grid {
            display: grid; grid-template-columns: 1fr 1fr; gap: 10px; text-align: left; margin-bottom: 16px;
        }
        @media (max-width: 500px) { .info-grid { grid-template-columns: 1fr; } }
        .info-card {
            background: rgba(12, 42, 61, 0.72); border: 1px solid rgba(103,232,249,0.15);
            padding: 11px 13px; border-radius: 13px;
        }
        .info-card .lbl { font-size: 11px; color: var(--gray); margin-bottom: 4px; display: flex; align-items: center; gap: 6px; }
        .info-card .val { font-size: 13px; font-weight: 700; color: #fff; word-break: break-all; }

        .qr-box {
            background: #fff; padding: 14px; border-radius: 16px; display: inline-flex;
            align-items: center; justify-content: center; margin-top: 12px;
            box-shadow: 0 10px 30px rgba(34, 211, 238, 0.25);
        }
        .bank-info {
            text-align: left; background: rgba(12, 42, 61, 0.78); padding: 14px 16px; border-radius: 13px;
            margin-top: 14px; font-size: 13px; line-height: 1.75; border: 1px solid rgba(103,232,249,0.18);
        }
        .bank-info b { color: var(--primary); }
        .copy-chip {
            background: rgba(253,230,138,0.16); border: 1px solid rgba(253,230,138,0.4);
            color: var(--sand); padding: 2px 9px; border-radius: 7px; font-size: 11px;
            cursor: pointer; margin-left: 6px; font-weight: 700;
        }

        #notice-modal {
            position: fixed; inset: 0; background: rgba(2, 13, 21, 0.84); backdrop-filter: blur(7px);
            z-index: 9999; display: flex; justify-content: center; align-items: center; padding: 16px;
        }
        .notice-box {
            background: linear-gradient(170deg, #0b2b3f 0%, #071b28 100%); padding: 26px; border-radius: 22px;
            border: 1.5px solid var(--sand); max-width: 480px; width: 100%; text-align: center;
        }
        .notice-content {
            background: rgba(255,255,255,0.05); padding: 15px; border-radius: 13px;
            margin: 14px 0 18px; text-align: left; white-space: pre-wrap; line-height: 1.6; font-size: 14px;
        }
        .auth-screen {
            position: fixed; inset: 0;
            background:
                radial-gradient(circle at 20% 20%, rgba(34, 211, 238, 0.22), transparent 45%),
                radial-gradient(circle at 80% 80%, rgba(253, 230, 138, 0.16), transparent 45%),
                linear-gradient(180deg, #072638 0%, var(--darker) 100%);
            z-index: 10000; display: flex; justify-content: center; align-items: center; padding: 16px;
        }
        .auth-box {
            background: rgba(8, 32, 47, 0.92); backdrop-filter: blur(16px);
            padding: 34px 28px; border-radius: 24px;
            border: 1.5px solid rgba(253,230,138,0.38); width: 100%; max-width: 400px; text-align: center;
            box-shadow: 0 24px 60px rgba(0,0,0,0.6);
        }
        .auth-logo { width: 70px; height: 70px; border-radius: 18px; border: 2px solid var(--sand); margin: 0 auto 12px; object-fit: cover; }
        .auth-box input {
            width: 100%; padding: 12px 14px; margin-bottom: 13px; background: rgba(5, 20, 31, 0.9);
            border: 1px solid rgba(103,232,249,0.25); border-radius: 11px; color: #fff; outline: none; font-size: 14px;
        }
        .auth-box input:focus { border-color: var(--sand); }
        .auth-toggle { margin-top: 15px; font-size: 13px; color: var(--sand); cursor: pointer; font-weight: 700; }

        #admin-modal {
            position: fixed; inset: 0; background: rgba(2, 13, 21, 0.88); backdrop-filter: blur(7px);
            z-index: 10001; display: none; justify-content: center; align-items: center; padding: 16px;
        }
        .admin-box {
            background: linear-gradient(170deg, #0b2b3f 0%, #071b28 100%); padding: 24px; border-radius: 22px; width: 100%;
            max-width: 740px; max-height: 92vh; overflow-y: auto; border: 1.5px solid rgba(103,232,249,0.35);
        }
        .admin-tabs {
            display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px;
            border-bottom: 1px solid rgba(153,194,207,0.16); padding-bottom: 12px;
        }
        .admin-tab-btn {
            padding: 8px 14px; border-radius: 10px; border: 1px solid rgba(103,232,249,0.2);
            background: rgba(12, 42, 61, 0.75); color: #bae6fd; cursor: pointer; font-weight: 700; font-size: 12.5px; transition: 0.2s;
        }
        .admin-tab-btn.active {
            background: linear-gradient(135deg, var(--primary), var(--sand)); color: #041926; border-color: transparent;
        }
        .user-row-item {
            display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;
            background: rgba(12, 42, 61, 0.72); padding: 10px 14px; border-radius: 12px; margin-bottom: 8px; font-size: 13px;
            border: 1px solid rgba(103,232,249,0.12);
        }
        .tx-item {
            background: rgba(12, 42, 61, 0.72); border: 1px solid rgba(103,232,249,0.14);
            border-radius: 13px; padding: 13px; margin-bottom: 10px; text-align: left; font-size: 13px;
        }
        .tx-badge { display: inline-block; padding: 3px 9px; border-radius: 99px; font-size: 11px; font-weight: 800; }
        .tx-in { background: rgba(45,212,191,0.18); color: #99f6e4; }
        .tx-out { background: rgba(251,113,133,0.18); color: #fecdd3; }
    </style>
</head>
<body>
    <audio id="bg-music" loop preload="auto">
        <source src="https://anytourl.com/s/89449965981754106" type="audio/mpeg">
    </audio>

    <div id="notice-modal" class="hidden">
        <div class="notice-box">
            <h2 style="color:var(--primary);"><i class="fa-solid fa-bullhorn"></i> THÔNG BÁO ZEUSS SHOP</h2>
            <div class="notice-content" id="notice-text"></div>
            <button class="btn btn-primary" style="width:100%;" onclick="closeNotice()">OK, ĐÃ HIỂU</button>
        </div>
    </div>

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
        </div>
    </div>
</body>
</html>`;
