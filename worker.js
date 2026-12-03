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
            --primary: #00f2fe;
            --secondary: #4facfe;
            --accent: #8b5cf6;
            --gold: #fbbf24;
            --dark: #0f172a;
            --card: rgba(15, 23, 42, 0.88);
            --card-solid: #11192e;
            --darker: #050914;
            --light: #f8fafc;
            --gray: #94a3b8;
            --border: rgba(0, 242, 254, 0.18);
            --success: #10b981;
            --danger: #ef4444;
            --warning: #f59e0b;
        }

        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Be Vietnam Pro', sans-serif; }
        body {
            background: radial-gradient(circle at top right, #0e1c38 0%, var(--darker) 48%, #03060e 100%);
            color: var(--light);
            min-height: 100vh;
            overflow-x: hidden;
        }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: var(--darker); }
        ::-webkit-scrollbar-thumb { background: rgba(0, 242, 254, 0.35); border-radius: 99px; }

        .container { max-width: 1220px; margin: 0 auto; padding: 0 16px; }
        .hidden { display: none !important; }

        .btn {
            padding: 11px 18px; border-radius: 11px; border: none; font-weight: 700;
            cursor: pointer; transition: transform 0.18s ease, box-shadow 0.18s ease, opacity 0.18s ease;
            font-size: 13.5px; display: inline-flex; align-items: center; justify-content: center; gap: 8px;
        }
        .btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none !important; }
        .btn-primary {
            background: linear-gradient(135deg, var(--primary), var(--secondary));
            color: #030712; box-shadow: 0 4px 18px rgba(0, 242, 254, 0.28);
        }
        .btn-primary:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(0, 242, 254, 0.45); }
        .btn-success { background: linear-gradient(135deg, #10b981, #059669); color: #fff; }
        .btn-danger { background: linear-gradient(135deg, #ef4444, #dc2626); color: #fff; }
        .btn-warning { background: linear-gradient(135deg, #f59e0b, #d97706); color: #000; }
        .btn-dark { background: #1e293b; color: #e2e8f0; border: 1px solid rgba(255,255,255,0.08); }
        .btn-dark:hover:not(:disabled) { background: #273549; border-color: var(--primary); }

        header {
            background: rgba(5, 9, 20, 0.86); backdrop-filter: blur(16px);
            position: sticky; top: 0; z-index: 100;
            border-bottom: 1px solid var(--border);
            box-shadow: 0 4px 30px rgba(0, 0, 0, 0.45);
        }
        .header-inner { display: flex; justify-content: space-between; align-items: center; height: 74px; }
        .header-left { display: flex; align-items: center; gap: 14px; }
        .menu-btn {
            width: 42px; height: 42px; border-radius: 12px; background: rgba(0, 242, 254, 0.08);
            border: 1px solid var(--border); display: flex; align-items: center; justify-content: center;
            font-size: 20px; cursor: pointer; color: var(--primary); transition: 0.2s;
        }
        .menu-btn:hover { background: rgba(0, 242, 254, 0.18); transform: scale(1.04); }
        .logo { display: flex; align-items: center; gap: 10px; cursor: pointer; text-decoration: none; }
        .logo img {
            height: 46px; width: 46px; border-radius: 12px; object-fit: cover;
            border: 1.5px solid var(--primary); box-shadow: 0 0 15px rgba(0, 242, 254, 0.35);
        }
        .logo-text {
            font-weight: 900; font-size: 20px; letter-spacing: 0.8px;
            background: linear-gradient(90deg, #fff, var(--primary));
            -webkit-background-clip: text; -webkit-text-fill-color: transparent;
        }
        .header-right { display: flex; align-items: center; gap: 10px; }
        .music-pill {
            background: rgba(139, 92, 246, 0.14); border: 1px solid rgba(139, 92, 246, 0.35);
            color: #c4b5fd; padding: 7px 12px; border-radius: 99px; font-size: 12px;
            font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 6px; transition: 0.2s;
        }
        .music-pill.playing {
            background: rgba(16, 185, 129, 0.16); border-color: rgba(16, 185, 129, 0.45); color: #6ee7b7;
        }
        .balance-badge {
            background: rgba(0, 242, 254, 0.1); border: 1px solid rgba(0, 242, 254, 0.35);
            padding: 7px 14px; border-radius: 99px; font-weight: 800; color: var(--primary);
            font-size: 13px; display: flex; align-items: center; gap: 6px; cursor: pointer;
        }
        .user-avatar-header {
            width: 40px; height: 40px; border-radius: 50%; border: 2px solid var(--primary);
            object-fit: cover; cursor: pointer; transition: 0.2s;
        }

        .sidebar-overlay {
            position: fixed; inset: 0; background: rgba(0, 0, 0, 0.68);
            backdrop-filter: blur(4px); z-index: 999; display: none;
        }
        .sidebar-overlay.active { display: block; }
        .sidebar {
            position: fixed; top: 0; left: -320px; width: 295px; height: 100vh;
            background: linear-gradient(180deg, #0c1428 0%, #070c1a 100%);
            z-index: 1000; transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            padding: 20px 15px; border-right: 1px solid var(--border);
            display: flex; flex-direction: column; overflow-y: auto;
        }
        .sidebar.active { left: 0; }
        .sidebar-profile-card {
            background: rgba(255, 255, 255, 0.03); border: 1px solid var(--border);
            border-radius: 16px; padding: 16px 12px; text-align: center; margin-bottom: 14px;
        }
        .profile-avatar {
            width: 70px; height: 70px; border-radius: 50%; border: 2.5px solid var(--primary);
            margin: 0 auto 8px; object-fit: cover; display: block;
            box-shadow: 0 0 20px rgba(0, 242, 254, 0.25);
        }
        .role-tag {
            display: inline-block; margin-top: 5px; padding: 3px 10px; border-radius: 99px;
            font-size: 11px; font-weight: 700; background: rgba(0, 242, 254, 0.14); color: var(--primary);
        }
        .vip-pill-small {
            display: inline-block; margin-top: 5px; padding: 3px 10px; border-radius: 99px;
            font-size: 11px; font-weight: 800; background: rgba(251, 191, 36, 0.16); color: #fbbf24;
        }
        .sidebar-menu { display: flex; flex-direction: column; gap: 3px; flex: 1; }
        .sidebar-menu a {
            display: flex; align-items: center; gap: 12px; padding: 11px 14px;
            color: #e2e8f0; text-decoration: none; border-radius: 11px;
            transition: 0.2s; font-weight: 600; font-size: 13.5px;
        }
        .sidebar-menu a i { width: 20px; text-align: center; color: var(--primary); font-size: 15px; }
        .sidebar-menu a:hover, .sidebar-menu a.active-link {
            background: linear-gradient(90deg, rgba(0, 242, 254, 0.16), rgba(79, 172, 254, 0.05));
            color: var(--primary); transform: translateX(3px);
        }
        .sidebar-divider { height: 1px; background: rgba(255,255,255,0.08); margin: 8px 0; }
        .sidebar-logout {
            margin-top: auto !important;
            background: rgba(239, 68, 68, 0.12) !important;
            border: 1px solid rgba(239, 68, 68, 0.28);
            color: #fca5a5 !important;
        }
        .sidebar-logout i { color: #ef4444 !important; }

        .hero-banner {
            width: 100%; height: 260px;
            background: url('https://cdn.phototourl.com/anon/2026-12-02-0c7860aa-a9cc-475a-98ee-7563c8a09d6b.gif') center/cover no-repeat;
            border-radius: 20px; margin-top: 20px; position: relative; overflow: hidden;
            display: flex; align-items: center; justify-content: center;
            border: 1.5px solid rgba(0, 242, 254, 0.35);
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.55);
        }
        .hero-banner::after {
            content: ""; position: absolute; inset: 0;
            background: linear-gradient(180deg, rgba(5,9,20,0.22) 0%, rgba(5,9,20,0.84) 100%);
        }
        .hero-overlay-content { position: relative; z-index: 2; text-align: center; padding: 20px; }
        .hero-pill {
            display: inline-block; padding: 5px 14px; border-radius: 99px;
            background: rgba(0, 242, 254, 0.18); border: 1px solid rgba(0, 242, 254, 0.45);
            color: var(--primary); font-size: 12px; font-weight: 800; letter-spacing: 1px; margin-bottom: 10px;
        }
        .hero-banner h1 { font-size: clamp(24px, 4vw, 40px); font-weight: 900; text-shadow: 0 4px 18px rgba(0,0,0,0.9); }
        .hero-sub { color: #cbd5e1; font-size: 14px; margin-top: 6px; }

        .quick-actions {
            display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; margin-top: 18px;
        }
        @media (max-width: 900px) { .quick-actions { grid-template-columns: repeat(2, 1fr); } }
        .quick-card {
            background: var(--card); border: 1px solid var(--border); border-radius: 14px;
            padding: 13px 14px; display: flex; align-items: center; gap: 11px;
            cursor: pointer; transition: 0.2s;
        }
        .quick-card:hover { border-color: var(--primary); transform: translateY(-2px); background: rgba(0,242,254,0.06); }
        .quick-icon {
            width: 38px; height: 38px; border-radius: 10px; background: rgba(0,242,254,0.12);
            color: var(--primary); display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0;
        }
        .quick-card h4 { font-size: 13.5px; font-weight: 700; }
        .quick-card p { font-size: 11px; color: var(--gray); margin-top: 2px; }

        .section-title {
            font-size: 20px; font-weight: 800; color: #fff; margin-bottom: 16px;
            display: flex; align-items: center; gap: 10px;
        }
        .section-title span {
            background: linear-gradient(90deg, var(--primary), var(--secondary));
            -webkit-background-clip: text; -webkit-text-fill-color: transparent;
        }

        .games-grid {
            display: grid; grid-template-columns: repeat(auto-fit, minmax(330px, 1fr));
            gap: 22px; margin-bottom: 50px;
        }
        .game-card {
            background: linear-gradient(160deg, #131d36 0%, #0b1224 100%);
            border-radius: 20px; overflow: hidden;
            border: 1.5px solid rgba(0, 242, 254, 0.22);
            transition: 0.3s; position: relative; padding: 24px;
            display: flex; flex-direction: column; justify-content: space-between;
            box-shadow: 0 10px 30px rgba(0,0,0,0.4);
        }
        .game-card:hover {
            transform: translateY(-6px); border-color: var(--primary);
            box-shadow: 0 16px 38px rgba(0, 242, 254, 0.22);
        }
        .game-card-top {
            display: flex; align-items: center; gap: 18px; margin-bottom: 18px;
        }
        .game-logo-wrap {
            width: 82px; height: 82px; border-radius: 18px;
            background: rgba(255,255,255,0.04); border: 1.5px solid rgba(0,242,254,0.35);
            padding: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;
            box-shadow: 0 6px 20px rgba(0, 242, 254, 0.16);
        }
        .game-logo-wrap img { width: 100%; height: 100%; object-fit: contain; border-radius: 12px; }
        .game-meta h3 { font-size: 22px; font-weight: 900; letter-spacing: 0.5px; color: #fff; }
        .game-subtitle {
            color: var(--primary); font-weight: 800; font-size: 13px;
            letter-spacing: 0.8px; margin-top: 5px;
        }
        .game-status-badge {
            display: inline-flex; align-items: center; gap: 6px; margin-top: 8px;
            padding: 4px 10px; border-radius: 99px; font-size: 11px; font-weight: 800;
        }
        .badge-online { background: rgba(16, 185, 129, 0.16); color: #34d399; border: 1px solid rgba(16,185,129,0.35); }
        .badge-maint { background: rgba(239, 68, 68, 0.18); color: #fca5a5; border: 1px solid rgba(239,68,68,0.4); }
        .game-card-footer {
            display: flex; justify-content: space-between; align-items: center;
            padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.08);
        }

        .top-nap-section { margin-top: 30px; }
        .top-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 12px; }
        .top-item {
            display: flex; justify-content: space-between; align-items: center;
            background: var(--card); padding: 14px 18px; border-radius: 14px;
            border: 1px solid rgba(255,255,255,0.06); border-left: 4px solid var(--primary);
        }
        .top-item:nth-child(1) { border-left-color: #ffd700; background: linear-gradient(90deg, rgba(255,215,0,0.12), var(--card-solid)); }
        .top-item:nth-child(2) { border-left-color: #c0c0c0; }
        .top-item:nth-child(3) { border-left-color: #cd7f32; }
        .user-info { display: flex; align-items: center; gap: 12px; font-weight: 700; }
        .avatar {
            width: 36px; height: 36px; border-radius: 50%; background: #1e293b;
            display: flex; justify-content: center; align-items: center; font-weight: 800; font-size: 13px;
        }
        .amount { color: var(--success); font-weight: 800; font-size: 15px; }

        .modal {
            position: fixed; inset: 0; background: rgba(0,0,0,0.84); backdrop-filter: blur(6px);
            z-index: 10002; display: none; justify-content: center; align-items: center; padding: 16px;
        }
        .modal.active { display: flex !important; }
        .modal-content {
            background: var(--card-solid); padding: 24px; border-radius: 20px; width: 100%;
            max-width: 500px; border: 1.5px solid var(--primary); text-align: center;
            max-height: 92vh; overflow-y: auto; box-shadow: 0 25px 60px rgba(0,0,0,0.75);
        }
        .modal-header {
            display: flex; justify-content: space-between; align-items: center;
            margin-bottom: 16px; padding-bottom: 12px; border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .modal-header h3 { color: var(--primary); font-size: 18px; font-weight: 800; }
        .close-x {
            background: rgba(255,255,255,0.07); border: none; color: #fff; width: 32px; height: 32px;
            border-radius: 8px; cursor: pointer; font-size: 16px;
        }

        .vip-pkg-grid {
            display: grid; grid-template-columns: 1fr 1fr; gap: 12px; text-align: left;
        }
        @media (max-width: 560px) { .vip-pkg-grid { grid-template-columns: 1fr; } }
        .vip-pkg-card {
            background: #18223a; border: 1.5px solid rgba(255,255,255,0.08);
            border-radius: 15px; padding: 16px; position: relative; transition: 0.2s;
            display: flex; flex-direction: column; justify-content: space-between;
        }
        .vip-pkg-card:hover { border-color: var(--primary); transform: translateY(-2px); }
        .vip-pkg-card.recommended {
            border-color: var(--gold);
            background: linear-gradient(160deg, rgba(251, 191, 36, 0.12), #18223a);
        }
        .rec-tag {
            position: absolute; top: -10px; right: 12px;
            background: linear-gradient(135deg, #fbbf24, #f59e0b);
            color: #000; font-size: 10px; font-weight: 900; padding: 3px 10px; border-radius: 99px;
        }
        .vip-pkg-name { font-size: 16px; font-weight: 800; color: #fff; margin-bottom: 4px; }
        .vip-pkg-price { font-size: 20px; font-weight: 900; color: var(--primary); margin-bottom: 6px; }
        .vip-pkg-desc { font-size: 12px; color: var(--gray); line-height: 1.5; margin-bottom: 14px; }

        .pred-tabs {
            display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 16px;
        }
        .pred-tab {
            padding: 11px; border-radius: 12px; border: 1.5px solid rgba(255,255,255,0.1);
            background: #18223a; color: #cbd5e1; font-weight: 800; cursor: pointer; font-size: 13.5px;
        }
        .pred-tab.active {
            background: linear-gradient(135deg, var(--primary), var(--secondary));
            color: #000; border-color: transparent;
        }
        .pred-screen {
            background: #0b1121; border: 1.5px solid rgba(0,242,254,0.28);
            border-radius: 16px; padding: 20px; text-align: center;
        }
        .pred-result-big {
            font-size: 36px; font-weight: 900; margin: 14px 0; padding: 14px;
            border-radius: 14px; letter-spacing: 2px;
        }
        @keyframes blinkTai {
            0%, 100% { opacity: 1; text-shadow: 0 0 18px rgba(239, 68, 68, 0.9), 0 0 36px rgba(239, 68, 68, 0.55); transform: scale(1); }
            50% { opacity: 0.25; text-shadow: none; transform: scale(0.97); }
        }
        @keyframes blinkXiu {
            0%, 100% { opacity: 1; text-shadow: 0 0 18px rgba(59, 130, 246, 0.9), 0 0 36px rgba(59, 130, 246, 0.55); transform: scale(1); }
            50% { opacity: 0.25; text-shadow: none; transform: scale(0.97); }
        }
        .res-tai {
            background: linear-gradient(145deg, rgba(239, 68, 68, 0.22), rgba(153, 27, 27, 0.12));
            color: #ef4444;
            border: 1.5px solid rgba(239, 68, 68, 0.55);
            animation: blinkTai 0.9s infinite ease-in-out;
        }
        .res-xiu {
            background: linear-gradient(145deg, rgba(59, 130, 246, 0.22), rgba(30, 64, 175, 0.12));
            color: #3b82f6;
            border: 1.5px solid rgba(59, 130, 246, 0.55);
            animation: blinkXiu 0.9s infinite ease-in-out;
        }
        .res-wait { background: rgba(148, 163, 184, 0.12); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); }

        .form-group { margin-bottom: 13px; text-align: left; }
        .form-group label { display: block; margin-bottom: 5px; font-weight: 700; font-size: 13px; color: #cbd5e1; }
        .form-group input, .form-group textarea, .form-group select {
            width: 100%; padding: 11px 13px; background: #1a243d; border: 1px solid #334155;
            border-radius: 10px; color: #fff; font-size: 14px; outline: none;
        }
        .form-group input:focus, .form-group textarea:focus { border-color: var(--primary); }

        .info-grid {
            display: grid; grid-template-columns: 1fr 1fr; gap: 10px; text-align: left; margin-bottom: 16px;
        }
        @media (max-width: 500px) { .info-grid { grid-template-columns: 1fr; } }
        .info-card {
            background: #18223a; border: 1px solid rgba(255,255,255,0.06);
            padding: 11px 13px; border-radius: 12px;
        }
        .info-card .lbl { font-size: 11px; color: var(--gray); margin-bottom: 4px; display: flex; align-items: center; gap: 6px; }
        .info-card .val { font-size: 13px; font-weight: 700; color: #fff; word-break: break-all; }

        .qr-box {
            background: #fff; padding: 14px; border-radius: 16px; display: inline-flex;
            align-items: center; justify-content: center; margin-top: 12px;
            box-shadow: 0 10px 30px rgba(0, 242, 254, 0.22);
        }
        .bank-info {
            text-align: left; background: #18223a; padding: 14px 16px; border-radius: 12px;
            margin-top: 14px; font-size: 13px; line-height: 1.75; border: 1px solid rgba(255,255,255,0.07);
        }
        .bank-info b { color: var(--primary); }
        .copy-chip {
            background: rgba(0,242,254,0.14); border: 1px solid rgba(0,242,254,0.35);
            color: var(--primary); padding: 2px 8px; border-radius: 6px; font-size: 11px;
            cursor: pointer; margin-left: 6px; font-weight: 700;
        }

        #notice-modal {
            position: fixed; inset: 0; background: rgba(0,0,0,0.82); backdrop-filter: blur(6px);
            z-index: 9999; display: flex; justify-content: center; align-items: center; padding: 16px;
        }
        .notice-box {
            background: var(--card-solid); padding: 26px; border-radius: 20px;
            border: 1.5px solid var(--primary); max-width: 480px; width: 100%; text-align: center;
        }
        .notice-content {
            background: rgba(255,255,255,0.04); padding: 15px; border-radius: 12px;
            margin: 14px 0 18px; text-align: left; white-space: pre-wrap; line-height: 1.6; font-size: 14px;
        }
        .auth-screen {
            position: fixed; inset: 0;
            background: radial-gradient(circle at center, #0e1c38 0%, var(--darker) 75%);
            z-index: 10000; display: flex; justify-content: center; align-items: center; padding: 16px;
        }
        .auth-box {
            background: var(--card-solid); padding: 34px 28px; border-radius: 22px;
            border: 1.5px solid var(--primary); width: 100%; max-width: 400px; text-align: center;
        }
        .auth-logo { width: 70px; height: 70px; border-radius: 18px; border: 2px solid var(--primary); margin: 0 auto 12px; object-fit: cover; }
        .auth-box input {
            width: 100%; padding: 12px 14px; margin-bottom: 13px; background: #1a243d;
            border: 1px solid #334155; border-radius: 10px; color: #fff; outline: none; font-size: 14px;
        }
        .auth-toggle { margin-top: 15px; font-size: 13px; color: var(--primary); cursor: pointer; font-weight: 600; }

        #admin-modal {
            position: fixed; inset: 0; background: rgba(0,0,0,0.88); backdrop-filter: blur(6px);
            z-index: 10001; display: none; justify-content: center; align-items: center; padding: 16px;
        }
        #admin-modal.active { display: flex !important; }
        .admin-box {
            background: var(--card-solid); padding: 24px; border-radius: 20px; width: 100%;
            max-width: 740px; max-height: 92vh; overflow-y: auto; border: 1.5px solid var(--primary);
        }
        .admin-tabs {
            display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px;
            border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 12px;
        }
        .admin-tab-btn {
            padding: 8px 13px; border-radius: 9px; border: 1px solid rgba(255,255,255,0.1);
            background: #1a243d; color: #cbd5e1; cursor: pointer; font-weight: 700; font-size: 12.5px;
        }
        .admin-tab-btn.active {
            background: linear-gradient(135deg, var(--primary), var(--secondary)); color: #000; border-color: transparent;
        }
        .user-row-item {
            display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;
            background: #18223a; padding: 10px 14px; border-radius: 10px; margin-bottom: 8px; font-size: 13px;
        }
        .tx-item {
            background: #18223a; border: 1px solid rgba(255,255,255,0.06);
            border-radius: 12px; padding: 13px; margin-bottom: 10px; text-align: left; font-size: 13px;
        }
        .tx-badge { display: inline-block; padding: 3px 9px; border-radius: 99px; font-size: 11px; font-weight: 800; }
        .tx-in { background: rgba(16,185,129,0.16); color: #34d399; }
        .tx-out { background: rgba(239,68,68,0.16); color: #f87171; }
    </style>
</head>
<body>

    <audio id="bg-music" loop preload="none">
        <source src="https://www.image2url.com/r2/default/audio/1795778850580-e48d61df-8f5f-4908-82f2-fa6326bdb4a6.mp3" type="audio/mpeg">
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
            <button class="btn btn-primary" style="width:100%;" id="auth-submit-btn" onclick="handleAuth()">XÁC NHẬN</button>
            <div class="auth-toggle" id="auth-toggle" onclick="toggleAuth()">Chưa có tài khoản? Đăng ký ngay</div>
        </div>
    </div>

    <div id="main-app" class="hidden">
        <header>
            <div class="container header-inner">
                <div class="header-left">
                    <div class="menu-btn" onclick="toggleSidebar()"><i class="fa-solid fa-bars"></i></div>
                    <a href="#" class="logo" onclick="goHome(event)">
                        <img src="https://cdn.phototourl.com/anon/2026-12-02-0a2699bf-66ac-4a37-984f-d8d5de017710.gif" alt="ZeusS Logo">
                        <span class="logo-text">ZEUSS SHOP</span>
                    </a>
                </div>
                <div class="header-right">
                    <div class="music-pill" id="music-toggle-btn" onclick="toggleMusicManual()">
                        <i class="fa-solid fa-music"></i> <span id="music-status-txt">Nhạc: Tắt</span>
                    </div>
                    <div class="balance-badge" onclick="openProfile()">
                        <i class="fa-solid fa-wallet"></i>
                        <span id="header-balance">0đ</span>
                    </div>
                    <img src="https://cdn.phototourl.com/anon/2026-12-02-9003d036-24fb-4f2e-9a11-0709f2bb4778.jpg" class="user-avatar-header" onclick="openProfile()" title="Hồ Sơ Cá Nhân">
                </div>
            </div>
        </header>

        <div class="sidebar-overlay" id="sidebar-overlay" onclick="toggleSidebar()"></div>
        <div class="sidebar" id="sidebar">
            <div class="sidebar-profile-card">
                <img src="https://cdn.phototourl.com/anon/2026-12-02-9003d036-24fb-4f2e-9a11-0709f2bb4778.jpg" class="profile-avatar">
                <h3 id="sidebar-username" style="font-size:17px;">User</h3>
                <div class="role-tag" id="sidebar-role">Thành viên</div><br>
                <div class="vip-pill-small" id="sidebar-vip-status">VIP: Chưa Kích Hoạt</div>
            </div>

            <div class="sidebar-menu">
                <a href="#" class="active-link" onclick="goHome(event); toggleSidebar();"><i class="fa-solid fa-house"></i> Trang chủ</a>
                <a href="#" onclick="toggleSidebar(); openBuyVipModal()"><i class="fa-solid fa-crown" style="color:#fbbf24;"></i> Mua Key VIP</a>
                <a href="#" onclick="toggleSidebar(); openEnterKeyModal()"><i class="fa-solid fa-key" style="color:#34d399;"></i> Nhập Key</a>
                <a href="#" onclick="toggleSidebar(); openProfile()"><i class="fa-solid fa-id-card"></i> Hồ Sơ Cá Nhân</a>
                <a href="#" onclick="toggleSidebar(); openDeposit()"><i class="fa-solid fa-qrcode"></i> Nạp tiền</a>
                <a href="#" onclick="toggleSidebar(); openHistory()"><i class="fa-solid fa-clock-rotate-left"></i> Lịch sử giao dịch</a>
                <a href="#" onclick="toggleSidebar(); openGiftcode()"><i class="fa-solid fa-gift"></i> Nhập Giftcode</a>
                <a href="https://t.me/cskhzeuss9" target="_blank" onclick="toggleSidebar()"><i class="fa-brands fa-telegram"></i> Hỗ Trợ (@cskhzeuss9)</a>
                <a href="#" id="admin-panel-btn" class="hidden" onclick="toggleSidebar(); openAdmin()"><i class="fa-solid fa-shield-halved" style="color: var(--warning);"></i> Admin Panel</a>
                
                <div class="sidebar-divider"></div>
                <a href="#" onclick="logout()" class="sidebar-logout"><i class="fa-solid fa-right-from-bracket"></i> Đăng xuất</a>
            </div>
        </div>

        <div class="container">
            <div class="hero-banner">
                <div class="hero-overlay-content">
                    <div class="hero-pill">⚡ CÔNG NGHỆ AI SOI CẦU REALTIME ⚡</div>
                    <h1>ZEUSS SHOP - TOOL AI SỐ 1</h1>
                    <p class="hero-sub">Phân tích dữ liệu API trực tiếp · Mở khóa Key VIP tức thì</p>
                </div>
            </div>

            <div class="quick-actions">
                <div class="quick-card" onclick="openBuyVipModal()">
                    <div class="quick-icon" style="color:#fbbf24; background:rgba(251,191,36,0.14);"><i class="fa-solid fa-crown"></i></div>
                    <div><h4>Mua Key VIP</h4><p>Gói từ 10,000đ</p></div>
                </div>
                <div class="quick-card" onclick="openEnterKeyModal()">
                    <div class="quick-icon" style="color:#34d399; background:rgba(16,185,129,0.14);"><i class="fa-solid fa-key"></i></div>
                    <div><h4>Nhập Key</h4><p>Kích hoạt gói VIP</p></div>
                </div>
                <div class="quick-card" onclick="openDeposit()">
                    <div class="quick-icon"><i class="fa-solid fa-qrcode"></i></div>
                    <div><h4>Nạp Tiền QR</h4><p>VietQR tự động</p></div>
                </div>
                <div class="quick-card" onclick="openGiftcode()">
                    <div class="quick-icon" style="color:#f472b6; background:rgba(244,114,182,0.14);"><i class="fa-solid fa-gift"></i></div>
                    <div><h4>Nhập Giftcode</h4><p>Nhận thưởng ví</p></div>
                </div>
                <div class="quick-card" onclick="openProfile()">
                    <div class="quick-icon" style="color:#a78bfa; background:rgba(139,92,246,0.14);"><i class="fa-solid fa-user-shield"></i></div>
                    <div><h4>Hồ Sơ Cá Nhân</h4><p>Gói VIP, IP & Bảo mật</p></div>
                </div>
            </div>

            <h2 class="section-title" style="margin-top: 32px;"><i class="fa-solid fa-robot" style="color: var(--primary); -webkit-text-fill-color: var(--primary);"></i> <span>DANH MỤC DỰ ĐOÁN AI VIP</span></h2>
            <div class="games-grid">
                <div class="game-card">
                    <div class="game-card-top">
                        <div class="game-logo-wrap">
                            <img src="https://cdn.phototourl.com/anon/2026-12-02-8216f9b5-bb97-42a2-8a60-8ec07eb1a4a8.jpg" alt="BET VIP">
                        </div>
                        <div class="game-meta">
                            <h3>BET VIP</h3>
                            <div class="game-subtitle">TÀI XỈU • TÀI XỈU MD5</div>
                            <div id="betvip-status-badge" class="game-status-badge badge-online">
                                <i class="fa-solid fa-circle-check"></i> Đang hoạt động
                            </div>
                        </div>
                    </div>
                    <div class="game-card-footer">
                        <span style="font-size:12.5px; color:var(--gray);"><i class="fa-solid fa-bolt" style="color:var(--primary);"></i> Kết nối API Realtime</span>
                        <button class="btn btn-primary" onclick="openPrediction('betvip')">
                            <i class="fa-solid fa-eye"></i> Xem Dự Đoán
                        </button>
                    </div>
                </div>

                <div class="game-card">
                    <div class="game-card-top">
                        <div class="game-logo-wrap">
                            <img src="https://cdn.phototourl.com/anon/2026-12-02-421e136b-feb0-4da7-81b9-f89b32d79da6.jpg" alt="LC79">
                        </div>
                        <div class="game-meta">
                            <h3>LC79</h3>
                            <div class="game-subtitle">TÀI XỈU • TÀI XỈU MD5</div>
                            <div id="lc79-status-badge" class="game-status-badge badge-online">
                                <i class="fa-solid fa-circle-check"></i> Đang hoạt động
                            </div>
                        </div>
                    </div>
                    <div class="game-card-footer">
                        <span style="font-size:12.5px; color:var(--gray);"><i class="fa-solid fa-bolt" style="color:var(--primary);"></i> Kết nối API Realtime</span>
                        <button class="btn btn-primary" onclick="openPrediction('lc79')">
                            <i class="fa-solid fa-eye"></i> Xem Dự Đoán
                        </button>
                    </div>
                </div>
            </div>

            <div class="top-nap-section" style="margin-bottom: 50px;">
                <h2 class="section-title"><i class="fa-solid fa-trophy" style="color: #ffd700; -webkit-text-fill-color: #ffd700;"></i> <span>TOP NẠP THÁNG NÀY</span></h2>
                <div class="top-list" id="top-nap-list"></div>
            </div>
        </div>
    </div>

    <div id="buy-vip-modal" class="modal">
        <div class="modal-content" style="max-width: 640px;">
            <div class="modal-header">
                <h3><i class="fa-solid fa-crown" style="color:#fbbf24;"></i> MUA KEY VIP KÍCH HOẠT DỰ ĐOÁN</h3>
                <button class="close-x" onclick="closeModal('buy-vip-modal')">✕</button>
            </div>
            <p style="font-size:13px; color:var(--gray); margin-bottom:16px;">Chọn gói Key VIP phù hợp. Sau khi mua hệ thống sẽ trả mã Key ngay để bạn kích hoạt tại mục <b>Nhập Key</b>.</p>

            <div class="vip-pkg-grid">
                <div class="vip-pkg-card">
                    <div>
                        <div class="vip-pkg-name">Gói 1: Thử Nghiệm</div>
                        <div class="vip-pkg-price">10,000đ</div>
                        <div class="vip-pkg-desc">Mở Khoá Dự Đoán VIP, Hạn Dùng 1 Ngày</div>
                    </div>
                    <button class="btn btn-primary" style="width:100%;" onclick="buyVipPackage('Thử Nghiệm', 10000, 24)">
                        <i class="fa-solid fa-cart-shopping"></i> Mua Gói Này
                    </button>
                </div>

                <div class="vip-pkg-card">
                    <div>
                        <div class="vip-pkg-name">Gói 2: Gói 1 Ngày</div>
                        <div class="vip-pkg-price">25,000đ</div>
                        <div class="vip-pkg-desc">Mở Khoá Dự Đoán VIP, Hạn Dùng 1 Ngày</div>
                    </div>
                    <button class="btn btn-primary" style="width:100%;" onclick="buyVipPackage('Gói 1 Ngày', 25000, 24)">
                        <i class="fa-solid fa-cart-shopping"></i> Mua Gói Này
                    </button>
                </div>

                <div class="vip-pkg-card">
                    <div>
                        <div class="vip-pkg-name">Gói 3: Tiết Kiệm (3 Ngày)</div>
                        <div class="vip-pkg-price">50,000đ</div>
                        <div class="vip-pkg-desc">Mở Khoá Dự Đoán VIP, Hạn Dùng 3 Ngày</div>
                    </div>
                    <button class="btn btn-primary" style="width:100%;" onclick="buyVipPackage('Tiết Kiệm 3 Ngày', 50000, 72)">
                        <i class="fa-solid fa-cart-shopping"></i> Mua Gói Này
                    </button>
                </div>

                <div class="vip-pkg-card recommended">
                    <span class="rec-tag">⭐ KHUYÊN DÙNG</span>
                    <div>
                        <div class="vip-pkg-name">Gói 4: Gói 1 Tuần</div>
                        <div class="vip-pkg-price" style="color:#fbbf24;">90,000đ</div>
                        <div class="vip-pkg-desc">Mở Khoá Dự Đoán VIP, Hạn Dùng 1 Tuần · Khuyên Dùng</div>
                    </div>
                    <button class="btn btn-warning" style="width:100%;" onclick="buyVipPackage('Gói 1 Tuần', 90000, 168)">
                        <i class="fa-solid fa-crown"></i> Mua Gói Khuyên Dùng
                    </button>
                </div>
            </div>

            <div id="purchased-key-box" class="hidden" style="margin-top:18px; background:#0b1121; border:1.5px solid var(--success); border-radius:14px; padding:16px; text-align:left;">
                <div style="color:var(--success); font-weight:800; font-size:14px; margin-bottom:6px;">
                    <i class="fa-solid fa-circle-check"></i> MUA KEY VIP THÀNH CÔNG!
                </div>
                <p style="font-size:12px; color:var(--gray); margin-bottom:8px;">Sao chép mã Key bên dưới và dán vào mục <b>Nhập Key</b> để kích hoạt:</p>
                <div style="display:flex; gap:8px; align-items:center;">
                    <input type="text" id="purchased-key-value" readonly style="flex:1; background:#18223a; border:1px solid var(--primary); color:var(--primary); padding:10px; border-radius:9px; font-weight:900; font-size:14px;">
                    <button class="btn btn-primary" onclick="copyText(document.getElementById('purchased-key-value').value)">Copy</button>
                    <button class="btn btn-success" onclick="closeModal('buy-vip-modal'); openEnterKeyModal(document.getElementById('purchased-key-value').value);">Kích Hoạt Luôn</button>
                </div>
            </div>
        </div>
    </div>

    <div id="enter-key-modal" class="modal">
        <div class="modal-content" style="max-width: 430px;">
            <div class="modal-header">
                <h3><i class="fa-solid fa-key" style="color:#34d399;"></i> NHẬP KEY KÍCH HOẠT VIP</h3>
                <button class="close-x" onclick="closeModal('enter-key-modal')">✕</button>
            </div>
            <p style="font-size:13px; color:var(--gray); margin-bottom:15px;">Dán mã Key VIP bạn vừa mua hoặc được Admin cấp để mở khóa tính năng <b>Xem Dự Đoán</b>.</p>
            <div class="form-group">
                <label>Mã Key VIP của bạn:</label>
                <input type="text" id="vip-key-input" placeholder="VD: ZEUSS-VIP-XXXXXXXX" style="text-align:center; font-weight:800; letter-spacing:1px; text-transform:uppercase;">
            </div>
            <button class="btn btn-success" style="width:100%;" id="btn-activate-key" onclick="activateVipKey()">
                <i class="fa-solid fa-bolt"></i> KÍCH HOẠT KEY NGAY
            </button>
        </div>
    </div>

    <div id="prediction-modal" class="modal">
        <div class="modal-content" style="max-width: 520px;">
            <div class="modal-header">
                <h3 id="pred-modal-title"><i class="fa-solid fa-robot"></i> DỰ ĐOÁN AI VIP</h3>
                <button class="close-x" onclick="closePredictionModal()">✕</button>
            </div>

            <div class="pred-tabs">
                <button class="pred-tab active" id="tab-btn-tx" onclick="switchGameTable('tx')">
                    <i class="fa-solid fa-dice"></i> BÀN TÀI XỈU
                </button>
                <button class="pred-tab" id="tab-btn-md5" onclick="switchGameTable('md5')">
                    <i class="fa-solid fa-shield-halved"></i> BÀN TÀI XỈU MD5
                </button>
            </div>

            <div class="pred-screen">
                <div style="display:flex; justify-content:space-between; align-items:center; font-size:12.5px; color:var(--gray); margin-bottom:10px; padding-bottom:10px; border-bottom:1px solid rgba(255,255,255,0.07);">
                    <span>Phiên: <b id="api-session-id" style="color:#fff;">#</b></span>
                    <span>Trạng thái: <b id="api-conn-status" style="color:var(--success);">● Đã đồng bộ API</b></span>
                </div>

                <div style="font-size:12.5px; color:var(--primary); font-weight:800; letter-spacing:1.2px;">CHỐT CỬA DỰ ĐOÁN</div>
                <div id="api-pred-box" class="pred-result-big res-wait">ĐANG QUÉT API...</div>

                <div class="info-card" style="margin-top:12px; background:linear-gradient(135deg, #16223d, #111a2e); border:1px solid rgba(0,242,254,0.2);">
                    <div class="lbl" style="font-size:12px;"><i class="fa-solid fa-gauge-high" style="color:var(--primary);"></i> Độ tin cậy</div>
                    <div class="val" id="api-confidence" style="color:var(--primary); font-size:18px;">--%</div>
                </div>

                <div style="margin-top:14px;">
                    <button class="btn btn-primary" style="width:100%;" id="btn-refresh-pred" onclick="refreshPredictionManual()">
                        <i class="fa-solid fa-rotate"></i> Làm mới dự đoán
                    </button>
                </div>
            </div>
        </div>
    </div>

    <div id="profile-modal" class="modal">
        <div class="modal-content" style="max-width: 540px;">
            <div class="modal-header">
                <h3><i class="fa-solid fa-id-card"></i> HỒ SƠ CÁ NHÂN</h3>
                <button class="close-x" onclick="closeModal('profile-modal')">✕</button>
            </div>

            <img src="https://cdn.phototourl.com/anon/2026-12-02-9003d036-24fb-4f2e-9a11-0709f2bb4778.jpg" class="profile-avatar">
            <h4 id="pf-user" style="font-size:18px; margin-bottom:4px;">User</h4>
            <div class="role-tag" id="pf-role" style="margin-bottom:16px;">Thành viên</div>

            <div class="info-grid">
                <div class="info-card">
                    <div class="lbl"><i class="fa-solid fa-wallet" style="color:var(--success);"></i> Số dư ví</div>
                    <div class="val" id="pf-balance" style="color:var(--success); font-size:15px;">0đ</div>
                </div>
                <div class="info-card">
                    <div class="lbl"><i class="fa-solid fa-crown" style="color:#fbbf24;"></i> Gói Vip</div>
                    <div class="val" id="pf-vip-status" style="color:#fbbf24;">Chưa Kích Hoạt</div>
                </div>
                <div class="info-card">
                    <div class="lbl"><i class="fa-solid fa-mobile-screen" style="color:var(--primary);"></i> Thiết bị hiện tại</div>
                    <div class="val" id="pf-device">Đang nhận diện...</div>
                </div>
                <div class="info-card">
                    <div class="lbl"><i class="fa-solid fa-globe" style="color:#38bdf8;"></i> Địa chỉ IP</div>
                    <div class="val" id="pf-ip">Đang tải...</div>
                </div>
                <div class="info-card" style="grid-column: 1 / -1;">
                    <div class="lbl"><i class="fa-solid fa-fingerprint" style="color:#a78bfa;"></i> Mã thiết bị</div>
                    <div class="val" id="pf-device-id">ZEUSS-XXXX</div>
                </div>
            </div>

            <div style="background:#18223a; padding:18px; border-radius:14px; border:1px solid rgba(255,255,255,0.07); text-align:left;">
                <h4 style="color:var(--primary); font-size:15px; margin-bottom:12px;"><i class="fa-solid fa-key"></i> ĐỔI MẬT KHẨU</h4>
                <div class="form-group">
                    <label>Mật khẩu cũ:</label>
                    <input type="password" id="old-pass" placeholder="Nhập mật khẩu cũ">
                </div>
                <div class="form-group">
                    <label>Mật khẩu muốn đổi:</label>
                    <input type="password" id="new-pass" placeholder="Nhập mật khẩu mới">
                </div>
                <div class="form-group" style="margin-bottom:14px;">
                    <label>Nhập lại mật khẩu muốn đổi:</label>
                    <input type="password" id="confirm-new-pass" placeholder="Nhập lại mật khẩu mới">
                </div>
                <button class="btn btn-primary" style="width:100%;" id="btn-change-pass" onclick="confirmChangePass()"><i class="fa-solid fa-floppy-disk"></i> LƯU MẬT KHẨU</button>
            </div>
        </div>
    </div>

    <div id="deposit-modal" class="modal">
        <div class="modal-content" style="max-width: 460px;">
            <div class="modal-header">
                <h3><i class="fa-solid fa-qrcode"></i> NẠP TIỀN TỰ ĐỘNG</h3>
                <button class="close-x" onclick="closeModal('deposit-modal')">✕</button>
            </div>
            <p style="font-size: 13px; color: var(--gray); margin-bottom: 14px;">Tối thiểu 10,000đ. Mã QR được tạo chuẩn EMVCo từ tài khoản Techcombank của bạn kèm sẵn số tiền & nội dung chuyển khoản.</p>
            
            <div class="form-group">
                <label>Nhập số tiền muốn nạp (VNĐ):</label>
                <input type="number" id="deposit-amount" placeholder="VD: 50000" min="10000" style="text-align:center; font-size:16px; font-weight:700;">
            </div>
            <button class="btn btn-primary" style="width: 100%;" onclick="generateQR()"><i class="fa-solid fa-wand-magic-sparkles"></i> TẠO MÃ QR CHUYỂN KHOẢN</button>
            
            <div id="qr-result" style="margin-top: 14px; display: none;">
                <div class="qr-box">
                    <div id="qrcode-canvas"></div>
                </div>
                <p style="font-size:11px; color:var(--success); margin-top:8px;"><i class="fa-solid fa-circle-check"></i> Quét trực tiếp bằng mọi App Ngân Hàng — tự động điền số tiền & nội dung</p>

                <div class="bank-info">
                    <p>Ngân hàng: <b>TECHCOMBANK (970407)</b></p>
                    <p>Số tài khoản: <b>8869147830</b> <button class="copy-chip" onclick="copyText('8869147830')">Copy STK</button></p>
                    <p>Chủ tài khoản: <b>TRA HUY CUONG</b></p>
                    <p>Số tiền: <b id="qr-amount-text" style="color:var(--warning);"></b></p>
                    <p>Nội dung CK: <b id="qr-content-text" style="color:var(--danger);"></b> <button class="copy-chip" id="copy-content-btn">Copy ND</button></p>
                </div>
                
                <button class="btn btn-success" style="width: 100%; margin-top: 14px;" onclick="showBillNotice()"><i class="fa-brands fa-telegram"></i> TÔI ĐÃ CHUYỂN TIỀN (GỬI BILL)</button>
            </div>
        </div>
    </div>

    <div id="giftcode-modal" class="modal">
        <div class="modal-content" style="max-width: 420px;">
            <div class="modal-header">
                <h3><i class="fa-solid fa-gift"></i> NHẬP GIFTCODE</h3>
                <button class="close-x" onclick="closeModal('giftcode-modal')">✕</button>
            </div>
            <p style="font-size:13px; color:var(--gray); margin-bottom:15px;">Nhập mã Giftcode để nhận tiền thưởng cộng trực tiếp vào ví.</p>
            <div class="form-group">
                <input type="text" id="giftcode-input" placeholder="Nhập mã Giftcode (VD: ZEUSS2026)" style="text-align:center; text-transform:uppercase; font-weight:800; letter-spacing:1px;">
            </div>
            <button class="btn btn-primary" style="width:100%;" id="btn-redeem-gift" onclick="redeemGiftcode()"><i class="fa-solid fa-check-circle"></i> NHẬN THƯỞNG NGAY</button>
        </div>
    </div>

    <div id="history-modal" class="modal">
        <div class="modal-content" style="max-width: 620px;">
            <div class="modal-header">
                <h3><i class="fa-solid fa-clock-rotate-left"></i> LỊCH SỬ GIAO DỊCH</h3>
                <button class="close-x" onclick="closeModal('history-modal')">✕</button>
            </div>
            <div id="history-list" style="max-height: 430px; overflow-y: auto;"></div>
        </div>
    </div>

    <div id="admin-modal">
        <div class="admin-box">
            <div class="modal-header">
                <h3><i class="fa-solid fa-shield-halved"></i> ADMIN PANEL — ZEUSS SHOP</h3>
                <button class="close-x" onclick="closeAdmin()">✕</button>
            </div>

            <div class="admin-tabs">
                <button class="admin-tab-btn active" onclick="switchAdminTab('tab-shop', this)"><i class="fa-solid fa-wrench"></i> Bảo Trì & Shop</button>
                <button class="admin-tab-btn" onclick="switchAdminTab('tab-genkey', this)"><i class="fa-solid fa-key"></i> Tạo Key VIP</button>
                <button class="admin-tab-btn" onclick="switchAdminTab('tab-balance', this)"><i class="fa-solid fa-coins"></i> Cộng / Trừ Tiền</button>
                <button class="admin-tab-btn" onclick="switchAdminTab('tab-users', this)"><i class="fa-solid fa-users-gear"></i> Khóa / Mở Tài Khoản</button>
                <button class="admin-tab-btn" onclick="switchAdminTab('tab-gift', this)"><i class="fa-solid fa-ticket"></i> Giftcode</button>
                <button class="admin-tab-btn" onclick="switchAdminTab('tab-lookup', this)"><i class="fa-solid fa-magnifying-glass"></i> Tra Cứu Lịch Sử User</button>
            </div>

            <div id="tab-shop" class="admin-tab-content">
                <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px; margin-bottom:14px;">
                    <div class="form-group">
                        <label><i class="fa-solid fa-server"></i> Trạng thái BET VIP:</label>
                        <select id="admin-maint-betvip">
                            <option value="false">🟢 Hoạt động bình thường</option>
                            <option value="true">🔴 Đang bảo trì BET VIP</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label><i class="fa-solid fa-server"></i> Trạng thái LC79:</label>
                        <select id="admin-maint-lc79">
                            <option value="false">🟢 Hoạt động bình thường</option>
                            <option value="true">🔴 Đang bảo trì LC79</option>
                        </select>
                    </div>
                </div>

                <div class="form-group">
                    <label>Thông báo trang chủ:</label>
                    <textarea id="admin-notice" rows="3"></textarea>
                </div>

                <div class="form-group">
                    <label>Top Nạp Tháng (Mỗi dòng: Tên - Số tiền):</label>
                    <textarea id="admin-top-nap" rows="4"></textarea>
                </div>
                <button class="btn btn-primary" style="width:100%;" onclick="saveAdmin()"><i class="fa-solid fa-floppy-disk"></i> LƯU CẤU HÌNH & BẢO TRÌ</button>
            </div>

            <div id="tab-genkey" class="admin-tab-content hidden">
                <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
                    <div class="form-group">
                        <label>Mã Key tùy chỉnh (để trống để tự random):</label>
                        <input type="text" id="adm-custom-key" placeholder="VD: ZEUSS-ADMIN-VIP" style="text-transform:uppercase;">
                    </div>
                    <div class="form-group">
                        <label>Tên gói hiển thị:</label>
                        <input type="text" id="adm-key-pkg-name" value="Key VIP Admin Cấp">
                    </div>
                    <div class="form-group">
                        <label>Thời hạn sử dụng (số):</label>
                        <input type="number" id="adm-key-duration-val" value="24" min="1">
                    </div>
                    <div class="form-group">
                        <label>Đơn vị thời hạn:</label>
                        <select id="adm-key-duration-unit">
                            <option value="hours">Giờ</option>
                            <option value="days">Ngày</option>
                        </select>
                    </div>
                </div>
                <button class="btn btn-primary" style="width:100%; margin-bottom:14px;" onclick="adminCreateCustomKey()">
                    <i class="fa-solid fa-wand-magic-sparkles"></i> TẠO KEY VIP NGAY
                </button>
                <h4 style="font-size:13.5px; color:var(--primary); margin-bottom:8px;">Danh sách Key VIP đã tạo:</h4>
                <div id="admin-vipkey-list" style="max-height:220px; overflow-y:auto;"></div>
            </div>

            <div id="tab-balance" class="admin-tab-content hidden">
                <div class="form-group">
                    <label>Tên tài khoản người dùng:</label>
                    <input type="text" id="adm-target-user" placeholder="Nhập username...">
                </div>
                <div class="form-group">
                    <label>Tên Admin thực hiện:</label>
                    <input type="text" id="adm-executor-name" placeholder="Nhập tên Admin">
                </div>
                <div class="form-group">
                    <label>Số tiền (VNĐ):</label>
                    <input type="number" id="adm-amount" placeholder="VD: 100000" min="1">
                </div>
                <div class="form-group">
                    <label>Lý do cộng / trừ tiền:</label>
                    <input type="text" id="adm-reason" placeholder="VD: Nạp tiền thành công / Hoàn tiền...">
                </div>
                <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px; margin-top:14px;">
                    <button class="btn btn-success" onclick="adminAdjustBalance('add')"><i class="fa-solid fa-plus-circle"></i> CỘNG TIỀN</button>
                    <button class="btn btn-danger" onclick="adminAdjustBalance('sub')"><i class="fa-solid fa-minus-circle"></i> TRỪ TIỀN</button>
                </div>
            </div>

            <div id="tab-users" class="admin-tab-content hidden">
                <div class="form-group">
                    <label>Tên tài khoản cần Khóa / Mở khóa:</label>
                    <input type="text" id="adm-lock-user" placeholder="Nhập username...">
                </div>
                <div class="form-group">
                    <label>Lý do khóa (nếu khóa):</label>
                    <input type="text" id="adm-lock-reason" placeholder="VD: Vi phạm quy định">
                </div>
                <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px; margin-bottom:16px;">
                    <button class="btn btn-danger" onclick="adminToggleLock(true)"><i class="fa-solid fa-lock"></i> KHÓA TÀI KHOẢN</button>
                    <button class="btn btn-success" onclick="adminToggleLock(false)"><i class="fa-solid fa-lock-open"></i> MỞ TÀI KHOẢN</button>
                </div>
                <div id="admin-user-list" style="max-height:220px; overflow-y:auto;"></div>
            </div>

            <div id="tab-gift" class="admin-tab-content hidden">
                <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
                    <div class="form-group">
                        <label>Mã Giftcode mới:</label>
                        <input type="text" id="adm-new-code" placeholder="VD: ZEUSSVIP99" style="text-transform:uppercase;">
                    </div>
                    <div class="form-group">
                        <label>Giá trị thưởng (VNĐ):</label>
                        <input type="number" id="adm-code-value" placeholder="VD: 20000">
                    </div>
                </div>
                <button class="btn btn-primary" style="width:100%; margin-bottom:14px;" onclick="adminCreateGiftcode()"><i class="fa-solid fa-plus"></i> TẠO MÃ GIFTCODE</button>
                <div id="admin-gift-list" style="max-height:200px; overflow-y:auto;"></div>
            </div>

            <div id="tab-lookup" class="admin-tab-content hidden">
                <div class="form-group">
                    <label>Chọn hoặc nhập tên tài khoản người dùng cần tra cứu:</label>
                    <div style="display:flex; gap:8px;">
                        <input type="text" id="adm-lookup-user" list="adm-user-datalist" placeholder="Nhập username...">
                        <datalist id="adm-user-datalist"></datalist>
                        <button class="btn btn-primary" onclick="adminLookupUserHistory()"><i class="fa-solid fa-search"></i> Tra Cứu</button>
                    </div>
                </div>
                <div id="adm-lookup-result" style="margin-top:12px;"></div>
            </div>
        </div>
    </div>

    <script>
        try { localStorage.removeItem('zeuss_shop_db_v3'); } catch (_) {}

        var musicStarted = false;
        var bgAudio = document.getElementById('bg-music');
        bgAudio.volume = 0.45;

        function startMusicOnFirstInteraction() {
            if (musicStarted) return;
            bgAudio.play().then(function() {
                musicStarted = true;
                updateMusicUI(true);
            }).catch(function() {});
        }
        function updateMusicUI(isPlaying) {
            var btn = document.getElementById('music-toggle-btn');
            var txt = document.getElementById('music-status-txt');
            if (!btn || !txt) return;
            btn.classList.toggle('playing', isPlaying);
            txt.innerText = isPlaying ? "Nhạc: Bật" : "Nhạc: Tắt";
        }
        function toggleMusicManual() {
            if (bgAudio.paused) {
                bgAudio.play().then(function() { musicStarted = true; updateMusicUI(true); }).catch(function() {});
            } else {
                bgAudio.pause();
                updateMusicUI(false);
            }
        }
        ['click', 'touchstart', 'keydown'].forEach(function(evt) {
            document.addEventListener(evt, startMusicOnFirstInteraction, { once: true });
        });

        var clientIP = "14.161.32.108";
        fetch("https://api.ipify.org?format=json").then(function(r) { return r.json(); }).then(function(d) { if (d && d.ip) clientIP = d.ip; }).catch(function() {});

        function getDeviceInfo() {
            var ua = navigator.userAgent;
            if (/iPhone/i.test(ua)) return "iPhone (iOS)";
            if (/iPad/i.test(ua)) return "iPad (iPadOS)";
            if (/Android/i.test(ua)) return "Điện thoại Android";
            if (/Windows/i.test(ua)) return "Windows PC";
            if (/Mac/i.test(ua)) return "MacBook / macOS";
            return "Trình duyệt Web";
        }
        function getOrCreateDeviceId() {
            var devId = null;
            try { devId = localStorage.getItem('zeuss_device_id'); } catch (_) {}
            if (!devId) {
                devId = "ZEUSS-" + Math.random().toString(36).substring(2, 6).toUpperCase() + "-" + Date.now().toString(36).slice(-4).toUpperCase();
                try { localStorage.setItem('zeuss_device_id', devId); } catch (_) {}
            }
            return devId;
        }

        var GAME_NAMES = {
            betvip: { name: "BET VIP" },
            lc79: { name: "LC79" }
        };

        var serverState = {
            currentUserObj: null,
            users: {},
            vipKeys: {},
            giftcodes: {},
            config: {
                notice: "",
                maint_betvip: false,
                maint_lc79: false,
                top_nap: []
            }
        };

        var currentUser = null;
        var sessionToken = "";
        try { sessionToken = localStorage.getItem('zeuss_session_token') || ""; } catch (_) {}
        var isLoginMode = true;
        var activeGameKey = "betvip";
        var activeTableType = "tx";
        var predPollTimer = null;
        var isFetchingPred = false;
        var isRefreshingState = false;

        function clearSavedSession() {
            currentUser = null;
            sessionToken = "";
            serverState.currentUserObj = null;
            try {
                localStorage.removeItem('zeuss_current_user');
                localStorage.removeItem('zeuss_session_token');
            } catch (_) {}
        }

        async function fetchWithTimeout(url, options, ms) {
            var timeoutMs = ms || 10000;
            var controller = new AbortController();
            var timer = setTimeout(function() { controller.abort(); }, timeoutMs);
            try {
                var opts = Object.assign({}, options || {}, { signal: controller.signal });
                return await fetch(url, opts);
            } finally {
                clearTimeout(timer);
            }
        }

        async function apiPost(path, payload) {
            if (!payload) payload = {};
            var bodyObj = Object.assign({}, payload, {
                sessionToken: payload.sessionToken || sessionToken
            });
            var res = await fetchWithTimeout(path, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(bodyObj)
            }, 10000);
            var data = await res.json();
            if (!res.ok || !data.ok) {
                throw new Error(data.error || "Lỗi máy chủ");
            }
            return data;
        }

        async function refreshServerState(username, token) {
            if (isRefreshingState) return null;
            var u = username || currentUser;
            var t = token || sessionToken;
            if (!u || !t) return null;
            isRefreshingState = true;
            try {
                var res = await fetchWithTimeout(
                    "/api/state?username=" + encodeURIComponent(u) +
                    "&sessionToken=" + encodeURIComponent(t) +
                    "&_t=" + Date.now(),
                    {},
                    8000
                );
                var d = await res.json();
                if (!res.ok || !d.ok || !d.user) {
                    throw new Error(d.error || "Phiên đăng nhập hết hạn hoặc không hợp lệ");
                }
                serverState.currentUserObj = d.user;
                currentUser = d.user.username || u;
                sessionToken = t;
                if (d.config) serverState.config = d.config;
                if (d.vipKeys) serverState.vipKeys = d.vipKeys;
                if (d.giftcodes) serverState.giftcodes = d.giftcodes;
                if (d.users) serverState.users = d.users;
                return d;
            } finally {
                isRefreshingState = false;
            }
        }

        function logServerActivity(action, detail) {
            if (!currentUser || !sessionToken) return;
            apiPost("/api/user/log", { username: currentUser, action: action, detail: detail || "" })
                .then(function(d) {
                    if (d && d.user) serverState.currentUserObj = d.user;
                })
                .catch(function() {});
        }

        function isUserVipActive(userObj) {
            if (!userObj) return false;
            if (userObj.role === 'admin') return true;
            return Boolean(userObj.vipExpiry && userObj.vipExpiry > Date.now());
        }

        function getUserVipLabel(userObj) {
            if (!userObj) return "Chưa Kích Hoạt";
            if (userObj.role === 'admin') return "VIP Admin (Vĩnh viễn)";
            if (userObj.vipExpiry && userObj.vipExpiry > Date.now()) {
                var expDate = new Date(userObj.vipExpiry).toLocaleString('vi-VN');
                return (userObj.vipPackage || 'Gói VIP') + " (HSD: " + expDate + ")";
            }
            return "Chưa Kích Hoạt";
        }

        window.onload = async function() {
            var loggedUser = null;
            var savedToken = null;
            try {
                loggedUser = localStorage.getItem('zeuss_current_user');
                savedToken = localStorage.getItem('zeuss_session_token');
            } catch (_) {}
            if (loggedUser && savedToken) {
                try {
                    var d = await refreshServerState(loggedUser, savedToken);
                    if (d && d.user && !d.user.locked) {
                        try {
                            localStorage.setItem('zeuss_current_user', currentUser);
                            localStorage.setItem('zeuss_session_token', sessionToken);
                        } catch (_) {}
                        showMainApp();
                        return;
                    }
                } catch (_) {
                    clearSavedSession();
                }
            }
            document.getElementById('auth-screen').classList.remove('hidden');
        };

        function toggleAuth() {
            isLoginMode = !isLoginMode;
            document.getElementById('auth-title').innerText = isLoginMode ? 'ĐĂNG NHẬP ZEUSS SHOP' : 'ĐĂNG KÝ TÀI KHOẢN';
            document.getElementById('auth-toggle').innerText = isLoginMode ? 'Chưa có tài khoản? Đăng ký ngay' : 'Đã có tài khoản? Đăng nhập';
            document.getElementById('auth-phone').classList.toggle('hidden', isLoginMode);
            document.getElementById('auth-email').classList.toggle('hidden', isLoginMode);
        }

        async function handleAuth() {
            startMusicOnFirstInteraction();
            var btn = document.getElementById('auth-submit-btn');
            if (btn.disabled) return;
            var u = document.getElementById('auth-user').value.trim();
            var p = document.getElementById('auth-pass').value;
            if (!u || !p) return alert("Vui lòng nhập đầy đủ tài khoản và mật khẩu!");

            var phone = document.getElementById('auth-phone').value.trim();
            var email = document.getElementById('auth-email').value.trim();

            if (!isLoginMode && (!phone || !email)) {
                return alert("Vui lòng nhập đầy đủ Số điện thoại và Email!");
            }

            btn.disabled = true;
            try {
                var data = await apiPost("/api/auth", {
                    action: isLoginMode ? "login" : "register",
                    username: u,
                    password: p,
                    phone: phone,
                    email: email,
                    ip: clientIP,
                    device: getDeviceInfo(),
                    deviceId: getOrCreateDeviceId()
                });

                if (data.config) serverState.config = data.config;
                if (data.vipKeys) serverState.vipKeys = data.vipKeys;
                if (data.giftcodes) serverState.giftcodes = data.giftcodes;

                if (isLoginMode) {
                    var actualName = (data.user && data.user.username) ? data.user.username : u;
                    serverState.currentUserObj = data.user;
                    currentUser = actualName;
                    sessionToken = data.sessionToken || "";
                    try {
                        localStorage.setItem('zeuss_current_user', actualName);
                        if (sessionToken) localStorage.setItem('zeuss_session_token', sessionToken);
                    } catch (_) {}
                    showMainApp();
                } else {
                    alert("Đăng ký tài khoản thành công! Vui lòng đăng nhập.");
                    document.getElementById('auth-phone').value = "";
                    document.getElementById('auth-email').value = "";
                    toggleAuth();
                }
            } catch (err) {
                alert("Lỗi: " + (err.message || "Không kết nối được máy chủ"));
            } finally {
                btn.disabled = false;
            }
        }

        function logout() {
            closePredictionModal();
            clearSavedSession();
            location.reload();
        }

        function goHome(e) {
            if (e) e.preventDefault();
            document.querySelectorAll('.modal').forEach(function(m) { m.classList.remove('active'); });
            document.getElementById('admin-modal').classList.remove('active');
            document.getElementById('sidebar').classList.remove('active');
            document.getElementById('sidebar-overlay').classList.remove('active');
            closePredictionModal();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function showMainApp() {
            document.getElementById('auth-screen').classList.add('hidden');
            document.getElementById('main-app').classList.remove('hidden');

            var user = serverState.currentUserObj;
            if (!user || user.locked) { logout(); return; }

            document.getElementById('header-balance').innerText = Number(user.balance || 0).toLocaleString('vi-VN') + 'đ';
            document.getElementById('sidebar-username').innerText = currentUser;
            document.getElementById('sidebar-role').innerText = user.role === 'admin' ? 'Quản trị viên (Admin)' : 'Thành viên ZeusS';
            document.getElementById('sidebar-vip-status').innerText = "Gói VIP: " + (isUserVipActive(user) ? "Đang Kích Hoạt" : "Chưa Kích Hoạt");

            if (user.role === 'admin') {
                document.getElementById('admin-panel-btn').classList.remove('hidden');
            } else {
                document.getElementById('admin-panel-btn').classList.add('hidden');
            }

            renderGameStatuses();
            renderTopNap();
            checkNotice();
        }

        function renderGameStatuses() {
            var bvBadge = document.getElementById('betvip-status-badge');
            var lcBadge = document.getElementById('lc79-status-badge');

            if (serverState.config.maint_betvip) {
                bvBadge.className = "game-status-badge badge-maint";
                bvBadge.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Đang bảo trì';
            } else {
                bvBadge.className = "game-status-badge badge-online";
                bvBadge.innerHTML = '<i class="fa-solid fa-circle-check"></i> Đang hoạt động';
            }

            if (serverState.config.maint_lc79) {
                lcBadge.className = "game-status-badge badge-maint";
                lcBadge.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Đang bảo trì';
            } else {
                lcBadge.className = "game-status-badge badge-online";
                lcBadge.innerHTML = '<i class="fa-solid fa-circle-check"></i> Đang hoạt động';
            }
        }

        function toggleSidebar() {
            document.getElementById('sidebar').classList.toggle('active');
            document.getElementById('sidebar-overlay').classList.toggle('active');
        }

        function openModal(id) {
            var el = document.getElementById(id);
            if (el) el.classList.add('active');
        }

        function closeModal(id) {
            var el = document.getElementById(id);
            if (el) el.classList.remove('active');
        }

        function checkNotice() {
            var lastSeen = 0;
            try { lastSeen = parseInt(sessionStorage.getItem('zeuss_notice_seen') || '0'); } catch (_) {}
            if (serverState.config.notice && (Date.now() - lastSeen > 6 * 60 * 60 * 1000)) {
                document.getElementById('notice-text').innerText = serverState.config.notice;
                document.getElementById('notice-modal').classList.remove('hidden');
            }
        }
        function closeNotice() {
            try { sessionStorage.setItem('zeuss_notice_seen', String(Date.now())); } catch (_) {}
            document.getElementById('notice-modal').classList.add('hidden');
        }

        function renderTopNap() {
            var list = document.getElementById('top-nap-list');
            list.innerHTML = '';
            (serverState.config.top_nap || []).forEach(function(item, index) {
                var badgeStyle = "background:#1e293b; color:#fff;";
                if (index === 0) badgeStyle = "background:linear-gradient(135deg,#ffd700,#f59e0b); color:#000;";
                if (index === 1) badgeStyle = "background:linear-gradient(135deg,#e2e8f0,#94a3b8); color:#000;";
                if (index === 2) badgeStyle = "background:linear-gradient(135deg,#d97706,#92400e); color:#fff;";

                list.innerHTML +=
                    '<div class="top-item">' +
                        '<div class="user-info">' +
                            '<div class="avatar" style="' + badgeStyle + '">#' + (index + 1) + '</div>' +
                            '<span>' + item.name + '</span>' +
                        '</div>' +
                        '<div class="amount">' + Number(item.amount || 0).toLocaleString('vi-VN') + 'đ</div>' +
                    '</div>';
            });
        }

        function openBuyVipModal() {
            document.getElementById('purchased-key-box').classList.add('hidden');
            openModal('buy-vip-modal');
        }

        async function buyVipPackage(pkgName, price, hours) {
            var user = serverState.currentUserObj;
            if (!user) return;
            if (Number(user.balance || 0) < price) {
                alert("Số dư ví không đủ (" + price.toLocaleString('vi-VN') + "đ)!\nVui lòng nạp thêm tiền vào tài khoản.");
                closeModal('buy-vip-modal');
                openDeposit();
                return;
            }

            if (!confirm('Xác nhận mua "' + pkgName + '" với giá ' + price.toLocaleString('vi-VN') + 'đ?')) return;

            try {
                var data = await apiPost("/api/user/buy-vip", {
                    username: currentUser,
                    pkgName: pkgName,
                    price: price,
                    hours: hours
                });
                serverState.currentUserObj = data.user;
                if (data.key && data.keyInfo) serverState.vipKeys[data.key] = data.keyInfo;
                showMainApp();

                document.getElementById('purchased-key-value').value = data.key;
                document.getElementById('purchased-key-box').classList.remove('hidden');
                alert('Mua thành công "' + pkgName + '"!\nMã Key VIP của bạn: ' + data.key);
            } catch (err) {
                alert("Lỗi mua Key VIP: " + err.message);
            }
        }

        function openEnterKeyModal(prefillKey) {
            document.getElementById('vip-key-input').value = prefillKey || "";
            openModal('enter-key-modal');
        }

        async function activateVipKey() {
            var btn = document.getElementById('btn-activate-key');
            if (btn && btn.disabled) return;
            var keyCode = document.getElementById('vip-key-input').value.trim().toUpperCase();
            if (!keyCode) return alert("Vui lòng nhập mã Key VIP!");

            if (btn) btn.disabled = true;
            try {
                var data = await apiPost("/api/user/activate-key", {
                    username: currentUser,
                    keyCode: keyCode
                });
                serverState.currentUserObj = data.user;
                if (data.keyInfo) serverState.vipKeys[keyCode] = data.keyInfo;
                closeModal('enter-key-modal');
                showMainApp();
                alert('Kích hoạt thành công "' + data.user.vipPackage + '"!\nHạn sử dụng đến: ' + new Date(data.user.vipExpiry).toLocaleString('vi-VN'));
            } catch (err) {
                alert("Lỗi kích hoạt Key: " + err.message);
            } finally {
                if (btn) btn.disabled = false;
            }
        }

        function openPrediction(gameKey) {
            var user = serverState.currentUserObj;

            if (gameKey === 'betvip' && serverState.config.maint_betvip) {
                return alert("⚠️ Hệ thống BET VIP đang bảo trì để nâng cấp thuật toán! Vui lòng quay lại sau.");
            }
            if (gameKey === 'lc79' && serverState.config.maint_lc79) {
                return alert("⚠️ Hệ thống LC79 đang bảo trì để nâng cấp thuật toán! Vui lòng quay lại sau.");
            }

            if (!isUserVipActive(user)) {
                if (confirm("🔒 Bạn chưa kích hoạt Gói VIP!\nBạn cần mua Key VIP và nhập Key để mở khóa Xem Dự Đoán.\n\nBấm OK để đi tới trang Mua Key VIP ngay.")) {
                    openBuyVipModal();
                }
                return;
            }

            activeGameKey = gameKey;
            activeTableType = "tx";
            logServerActivity("Mở bảng dự đoán " + GAME_NAMES[gameKey].name, "Bàn: Tài Xỉu");
            document.getElementById('pred-modal-title').innerHTML = '<i class="fa-solid fa-robot"></i> DỰ ĐOÁN ' + GAME_NAMES[gameKey].name;
            document.getElementById('tab-btn-tx').classList.add('active');
            document.getElementById('tab-btn-md5').classList.remove('active');
            document.getElementById('api-pred-box').className = "pred-result-big res-wait";
            document.getElementById('api-pred-box').innerText = "ĐANG QUÉT API...";
            openModal('prediction-modal');

            fetchPredictionData();
            if (predPollTimer) clearInterval(predPollTimer);
            predPollTimer = setInterval(fetchPredictionData, 4000);
            refreshServerState(currentUser).then(function() { showMainApp(); }).catch(function() {});
        }

        function closePredictionModal() {
            closeModal('prediction-modal');
            isFetchingPred = false;
            if (predPollTimer) {
                clearInterval(predPollTimer);
                predPollTimer = null;
            }
        }

        function switchGameTable(tbl) {
            if (activeTableType === tbl) return;
            activeTableType = tbl;
            logServerActivity("Chuyển bàn dự đoán " + GAME_NAMES[activeGameKey].name, tbl === "md5" ? "Bàn: Tài Xỉu MD5" : "Bàn: Tài Xỉu");
            document.getElementById('tab-btn-tx').classList.toggle('active', tbl === 'tx');
            document.getElementById('tab-btn-md5').classList.toggle('active', tbl === 'md5');
            fetchPredictionData(true);
        }

        function refreshPredictionManual() {
            var statusEl = document.getElementById('api-conn-status');
            if (statusEl) {
                statusEl.style.color = "var(--primary)";
                statusEl.innerText = "● Đang làm mới dự đoán...";
            }
            fetchPredictionData(true);
        }

        async function fetchPredictionData(force) {
            if (isFetchingPred && !force) return;
            isFetchingPred = true;
            var boxEl = document.getElementById('api-pred-box');
            var statusEl = document.getElementById('api-conn-status');

            try {
                var res = await fetchWithTimeout(
                    "/api/predict?game=" + encodeURIComponent(activeGameKey) + "&mode=" + encodeURIComponent(activeTableType) + "&_t=" + Date.now(),
                    {},
                    6000
                );
                var wrapper = await res.json();
                if (!res.ok || !wrapper.ok) {
                    throw new Error(wrapper.error || "Lỗi API");
                }
                var data = wrapper.data || {};

                statusEl.style.color = "var(--success)";
                statusEl.innerText = "● Đã đồng bộ API";

                var sessionVal = data.phien_tiep_theo || data.phien || data.session || data.id || data.phien_sau || "";
                var rawPred = String(data.du_doan || data.prediction || data.predict || data.ket_qua_du_doan || data.chot || data.result || "").trim();
                var upperPred = rawPred.toUpperCase();

                var confVal = data.ty_le || data.confidence || data.do_tin_cay || data.percent || null;
                if (!confVal && typeof data.win === "number" && typeof data.lose === "number" && (data.win + data.lose) > 0) {
                    confVal = ((data.win / (data.win + data.lose)) * 100).toFixed(1) + "%";
                }
                if (!confVal) confVal = "85%";

                document.getElementById('api-session-id').innerText = sessionVal !== "" ? "#" + sessionVal : "#";
                document.getElementById('api-confidence').innerText = String(confVal).indexOf('%') !== -1 ? confVal : confVal + "%";

                if (upperPred.indexOf("TAI") !== -1 || upperPred.indexOf("TÀI") !== -1) {
                    boxEl.className = "pred-result-big res-tai";
                    boxEl.innerText = "TÀI";
                } else if (upperPred.indexOf("XIU") !== -1 || upperPred.indexOf("XỈU") !== -1) {
                    boxEl.className = "pred-result-big res-xiu";
                    boxEl.innerText = "XỈU";
                } else {
                    boxEl.className = "pred-result-big res-wait";
                    boxEl.innerText = rawPred || "ĐANG PHÂN TÍCH";
                }
            } catch (err) {
                statusEl.style.color = "var(--warning)";
                statusEl.innerText = "● " + (err && err.name === "AbortError" ? "Quá hạn phản hồi, đang thử lại..." : (err.message || "Đang thử lại kết nối..."));
            } finally {
                isFetchingPred = false;
            }
        }

        function openProfile() {
            var user = serverState.currentUserObj;
            if (!user) return;
            document.getElementById('pf-user').innerText = currentUser;
            document.getElementById('pf-role').innerText = user.role === 'admin' ? 'Quản trị viên (Admin)' : 'Thành viên ZeusS';
            document.getElementById('pf-balance').innerText = Number(user.balance || 0).toLocaleString('vi-VN') + 'đ';

            var vipEl = document.getElementById('pf-vip-status');
            vipEl.innerText = getUserVipLabel(user);
            vipEl.style.color = isUserVipActive(user) ? "var(--success)" : "var(--warning)";

            document.getElementById('pf-device').innerText = getDeviceInfo();
            document.getElementById('pf-ip').innerText = clientIP;
            document.getElementById('pf-device-id').innerText = getOrCreateDeviceId();

            document.getElementById('old-pass').value = '';
            document.getElementById('new-pass').value = '';
            document.getElementById('confirm-new-pass').value = '';
            openModal('profile-modal');
            refreshServerState(currentUser).then(function() { showMainApp(); }).catch(function() {});
        }

        async function confirmChangePass() {
            var btn = document.getElementById('btn-change-pass');
            if (btn && btn.disabled) return;
            var oldP = document.getElementById('old-pass').value;
            var newP = document.getElementById('new-pass').value;
            var confirmP = document.getElementById('confirm-new-pass').value;

            if (!oldP || !newP || !confirmP) return alert("Vui lòng nhập đầy đủ các trường mật khẩu!");
            if (newP.length < 1) return alert("Mật khẩu mới không được để trống!");
            if (newP !== confirmP) return alert("Nhập lại mật khẩu muốn đổi không khớp!");

            if (btn) btn.disabled = true;
            try {
                var data = await apiPost("/api/user/change-password", {
                    username: currentUser,
                    oldPassword: oldP,
                    newPassword: newP,
                    ip: clientIP,
                    device: getDeviceInfo()
                });
                serverState.currentUserObj = data.user;
                alert("Đã lưu mật khẩu mới lên máy chủ thành công!");
                document.getElementById('old-pass').value = '';
                document.getElementById('new-pass').value = '';
                document.getElementById('confirm-new-pass').value = '';
            } catch (err) {
                alert("Lỗi đổi mật khẩu: " + err.message);
            } finally {
                if (btn) btn.disabled = false;
            }
        }

        function calcCRC16(str) {
            var crc = 0xFFFF;
            for (var i = 0; i < str.length; i++) {
                crc ^= str.charCodeAt(i) << 8;
                for (var j = 0; j < 8; j++) {
                    if ((crc & 0x8000) !== 0) crc = (crc << 1) ^ 0x1021;
                    else crc <<= 1;
                }
            }
            return (crc & 0xFFFF).toString(16).toUpperCase().padStart(4, '0');
        }

        function tlv(tag, value) {
            var len = value.length.toString().padStart(2, '0');
            return tag + len + value;
        }

        function buildVietQRPayload(amount, addInfo) {
            var bankBin = "970407";
            var accountNo = "8869147830";
            var beneficiary = tlv("00", bankBin) + tlv("01", accountNo);
            var merchantAccountInfo = tlv("00", "A000000727") + tlv("01", beneficiary) + tlv("02", "QRIBFTTA");
            var additionalData = tlv("08", addInfo);
            var payloadNoCrc =
                tlv("00", "01") +
                tlv("01", "12") +
                tlv("38", merchantAccountInfo) +
                tlv("53", "704") +
                tlv("54", String(amount)) +
                tlv("58", "VN") +
                tlv("62", additionalData) +
                "6304";
            return payloadNoCrc + calcCRC16(payloadNoCrc);
        }

        function openDeposit() {
            openModal('deposit-modal');
            document.getElementById('qr-result').style.display = 'none';
        }

        function generateQR() {
            var amount = parseInt(document.getElementById('deposit-amount').value);
            if (!amount || amount < 10000) {
                return alert("Số tiền nạp tối thiểu là 10,000đ!");
            }

            var content = "NAP " + currentUser;
            var emvPayload = buildVietQRPayload(amount, content);

            var qrContainer = document.getElementById('qrcode-canvas');
            qrContainer.innerHTML = "";
            if (typeof QRCode !== "undefined") {
                new QRCode(qrContainer, {
                    text: emvPayload,
                    width: 220,
                    height: 220,
                    colorDark: "#000000",
                    colorLight: "#ffffff",
                    correctLevel: QRCode.CorrectLevel.M
                });
            }

            document.getElementById('qr-content-text').innerText = content;
            document.getElementById('qr-amount-text').innerText = amount.toLocaleString('vi-VN') + 'đ';
            document.getElementById('copy-content-btn').onclick = function() { copyText(content); };
            logServerActivity("Tạo mã QR nạp tiền", "Số tiền: " + amount.toLocaleString('vi-VN') + "đ | Nội dung: " + content);
            document.getElementById('qr-result').style.display = 'block';
        }

        function copyText(txt) {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(txt).then(function() {
                    alert("Đã sao chép: " + txt);
                }).catch(function() {
                    prompt("Sao chép nội dung bên dưới:", txt);
                });
            } else {
                prompt("Sao chép nội dung bên dưới:", txt);
            }
        }

        function showBillNotice() {
            alert("Vui lòng gửi ảnh chụp bill chuyển khoản cho Admin @cskhzeuss9 qua Telegram để được cộng tiền ngay!");
            window.open("https://t.me/cskhzeuss9", "_blank");
        }

        function openGiftcode() {
            document.getElementById('giftcode-input').value = '';
            openModal('giftcode-modal');
        }

        async function redeemGiftcode() {
            var btn = document.getElementById('btn-redeem-gift');
            if (btn && btn.disabled) return;
            var code = document.getElementById('giftcode-input').value.trim().toUpperCase();
            if (!code) return alert("Vui lòng nhập mã Giftcode!");

            if (btn) btn.disabled = true;
            try {
                var data = await apiPost("/api/user/redeem-giftcode", {
                    username: currentUser,
                    code: code
                });
                serverState.currentUserObj = data.user;
                if (data.gift) serverState.giftcodes[code] = data.gift;
                closeModal('giftcode-modal');
                showMainApp();
                alert("Chúc mừng! Bạn nhận được +" + Number(data.amount || 0).toLocaleString('vi-VN') + "đ từ Giftcode " + code + "!");
            } catch (err) {
                alert("Lỗi nhận Giftcode: " + err.message);
            } finally {
                if (btn) btn.disabled = false;
            }
        }

        function renderHistoryList() {
            var list = document.getElementById('history-list');
            var txs = (serverState.currentUserObj && serverState.currentUserObj.transactions) || [];
            list.innerHTML = '';

            if (txs.length === 0) {
                list.innerHTML = '<p style="text-align:center; color:var(--gray); padding:24px;">Chưa có lịch sử giao dịch nào.</p>';
            } else {
                txs.slice().reverse().forEach(function(tx) {
                    var isIn = tx.direction === "IN";
                    var sign = isIn ? "+" : "-";
                    var badgeClass = isIn ? "tx-in" : "tx-out";
                    var badgeLabel = isIn ? "CỘNG / KÍCH HOẠT" : "THANH TOÁN";
                    var amtText = tx.amount > 0 ? (sign + Number(tx.amount).toLocaleString('vi-VN') + 'đ') : '0đ';
                    var amtColor = isIn ? 'var(--success)' : 'var(--danger)';

                    list.innerHTML +=
                        '<div class="tx-item">' +
                            '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">' +
                                '<span class="tx-badge ' + badgeClass + '">' + badgeLabel + '</span>' +
                                '<span style="font-size:11px; color:var(--gray);">' + tx.date + ' · #' + tx.id + '</span>' +
                            '</div>' +
                            '<div style="display:flex; justify-content:space-between; align-items:center;">' +
                                '<b style="font-size:14px;">' + tx.title + '</b>' +
                                '<b style="color:' + amtColor + '; font-size:15px;">' + amtText + '</b>' +
                            '</div>' +
                            (tx.detail ?
                                '<details style="margin-top:8px;">' +
                                    '<summary style="cursor:pointer; color:var(--primary); font-size:12px; font-weight:700;">Xem chi tiết giao dịch</summary>' +
                                    '<pre style="font-size:12px; color:#6ee7b7; margin-top:6px; background:#070c1a; padding:10px; border-radius:8px; white-space:pre-wrap; word-break:break-all;">' + tx.detail + '</pre>' +
                                '</details>' : '') +
                        '</div>';
                });
            }
        }

        function openHistory() {
            renderHistoryList();
            openModal('history-modal');
            refreshServerState(currentUser).then(function() { renderHistoryList(); }).catch(function() {});
        }

        function populateUserDatalist() {
            var dl = document.getElementById('adm-user-datalist');
            if (!dl) return;
            dl.innerHTML = "";
            Object.keys(serverState.users || {}).forEach(function(u) {
                var opt = document.createElement('option');
                opt.value = u;
                dl.appendChild(opt);
            });
        }

        function findServerUserByName(uname) {
            var target = String(uname || "").trim().toLowerCase();
            if (!target) return null;
            var entries = Object.entries(serverState.users || {});
            for (var i = 0; i < entries.length; i++) {
                var k = entries[i][0];
                var v = entries[i][1];
                if (k.toLowerCase() === target || String(v.username || "").toLowerCase() === target) {
                    return { key: k, user: v };
                }
            }
            return null;
        }

        function adminLookupUserHistory(presetUser) {
            populateUserDatalist();
            var inputEl = document.getElementById('adm-lookup-user');
            var rawInput = presetUser || inputEl.value;
            if (presetUser) inputEl.value = presetUser;

            var box = document.getElementById('adm-lookup-result');
            var found = findServerUserByName(rawInput);
            if (!found) {
                box.innerHTML = '<p style="color:var(--danger); font-size:13px;">Không tìm thấy tài khoản người dùng này trên máy chủ!</p>';
                return;
            }

            var uname = found.user.username || found.key;
            var u = found.user;
            var logs = (u.activityLogs || []).slice().reverse();
            var txs = (u.transactions || []).slice().reverse();

            var logsHtml = logs.length === 0
                ? '<p style="color:var(--gray); font-size:12px;">Chưa có nhật ký hoạt động.</p>'
                : logs.map(function(l) {
                    return '<div class="tx-item" style="margin-bottom:8px;">' +
                        '<div style="display:flex; justify-content:space-between; font-size:11px; color:var(--gray);">' +
                            '<b style="color:var(--primary);">' + l.action + '</b>' +
                            '<span>' + l.time + '</span>' +
                        '</div>' +
                        '<div style="font-size:12px; color:#e2e8f0; margin-top:4px; word-break:break-all;">' + (l.detail || '') + '</div>' +
                    '</div>';
                }).join('');

            var txsHtml = txs.length === 0
                ? '<p style="color:var(--gray); font-size:12px;">Chưa có giao dịch nào.</p>'
                : txs.map(function(t) {
                    var tAmt = t.amount > 0 ? ((t.direction === 'IN' ? '+' : '-') + Number(t.amount).toLocaleString('vi-VN') + 'đ') : '0đ';
                    var tCol = t.direction === 'IN' ? 'var(--success)' : 'var(--danger)';
                    return '<div class="tx-item" style="margin-bottom:8px;">' +
                        '<div style="display:flex; justify-content:space-between; font-size:11px; color:var(--gray);">' +
                            '<span>#' + t.id + '</span>' +
                            '<span>' + t.date + '</span>' +
                        '</div>' +
                        '<div style="display:flex; justify-content:space-between; margin-top:3px;">' +
                            '<b>' + t.title + '</b>' +
                            '<span style="color:' + tCol + '; font-weight:800;">' + tAmt + '</span>' +
                        '</div>' +
                        (t.detail ? '<pre style="font-size:11.5px; color:#93c5fd; margin-top:5px; white-space:pre-wrap;">' + t.detail + '</pre>' : '') +
                    '</div>';
                }).join('');

            box.innerHTML =
                '<div class="info-grid" style="margin-bottom:14px;">' +
                    '<div class="info-card">' +
                        '<div class="lbl">Tên tài khoản / Vai trò</div>' +
                        '<div class="val">' + uname + ' (' + (u.role || 'user') + ')</div>' +
                    '</div>' +
                    '<div class="info-card">' +
                        '<div class="lbl">Số dư hiện tại</div>' +
                        '<div class="val" style="color:var(--success);">' + Number(u.balance || 0).toLocaleString('vi-VN') + 'đ</div>' +
                    '</div>' +
                    '<div class="info-card">' +
                        '<div class="lbl">Số điện thoại</div>' +
                        '<div class="val">' + (u.phone || 'Chưa cập nhật') + '</div>' +
                    '</div>' +
                    '<div class="info-card">' +
                        '<div class="lbl">Email</div>' +
                        '<div class="val">' + (u.email || 'Chưa cập nhật') + '</div>' +
                    '</div>' +
                    '<div class="info-card">' +
                        '<div class="lbl">Trạng thái tài khoản</div>' +
                        '<div class="val" style="color:' + (u.locked ? 'var(--danger)' : 'var(--success)') + ';">' + (u.locked ? 'Đã khóa (' + (u.lockReason || '') + ')' : 'Hoạt động') + '</div>' +
                    '</div>' +
                    '<div class="info-card">' +
                        '<div class="lbl">Gói VIP</div>' +
                        '<div class="val" style="color:#fbbf24;">' + getUserVipLabel(u) + '</div>' +
                    '</div>' +
                '</div>' +
                '<h4 style="font-size:13.5px; color:var(--primary); margin-bottom:8px;"><i class="fa-solid fa-list-check"></i> Toàn bộ hoạt động trên web (' + logs.length + '):</h4>' +
                '<div style="max-height:220px; overflow-y:auto; margin-bottom:14px;">' + logsHtml + '</div>' +
                '<h4 style="font-size:13.5px; color:var(--gold); margin-bottom:8px;"><i class="fa-solid fa-receipt"></i> Lịch sử giao dịch & Key (' + txs.length + '):</h4>' +
                '<div style="max-height:200px; overflow-y:auto;">' + txsHtml + '</div>';
        }

        async function loadAdminAllFromServer() {
            var res = await fetchWithTimeout(
                "/api/admin/all?adminUsername=" + encodeURIComponent(currentUser) +
                "&sessionToken=" + encodeURIComponent(sessionToken) +
                "&_t=" + Date.now(),
                {},
                10000
            );
            var data = await res.json();
            if (!res.ok || !data.ok) {
                throw new Error(data.error || "Không tải được dữ liệu Admin từ máy chủ");
            }
            serverState.users = data.users || {};
            serverState.vipKeys = data.vipKeys || {};
            serverState.giftcodes = data.giftcodes || {};
            if (data.config) serverState.config = data.config;
            if (serverState.users[currentUser]) {
                serverState.currentUserObj = serverState.users[currentUser];
            }
        }

        function fillAdminForm() {
            document.getElementById('admin-maint-betvip').value = String(Boolean(serverState.config.maint_betvip));
            document.getElementById('admin-maint-lc79').value = String(Boolean(serverState.config.maint_lc79));
            document.getElementById('admin-notice').value = serverState.config.notice || "";
            document.getElementById('adm-executor-name').value = currentUser;

            var topStr = "";
            (serverState.config.top_nap || []).forEach(function(t) { topStr += t.name + " - " + t.amount + "\n"; });
            document.getElementById('admin-top-nap').value = topStr;

            populateUserDatalist();
            renderAdminVipKeyList();
            renderAdminUserList();
            renderAdminGiftList();
        }

        async function openAdmin() {
            fillAdminForm();
            document.getElementById('admin-modal').classList.add('active');
            try {
                await loadAdminAllFromServer();
                fillAdminForm();
            } catch (err) {
                alert("Lỗi đồng bộ Admin Panel: " + err.message);
            }
        }

        function closeAdmin() { document.getElementById('admin-modal').classList.remove('active'); }

        function switchAdminTab(tabId, btnEl) {
            document.querySelectorAll('.admin-tab-content').forEach(function(el) { el.classList.add('hidden'); });
            document.querySelectorAll('.admin-tab-btn').forEach(function(b) { b.classList.remove('active'); });
            document.getElementById(tabId).classList.remove('hidden');
            btnEl.classList.add('active');
        }

        async function saveAdmin() {
            var maint_betvip = document.getElementById('admin-maint-betvip').value === "true";
            var maint_lc79 = document.getElementById('admin-maint-lc79').value === "true";
            var notice = document.getElementById('admin-notice').value;

            var topLines = document.getElementById('admin-top-nap').value.split('\n');
            var newTop = [];
            topLines.forEach(function(line) {
                if (line.trim()) {
                    var parts = line.split('-');
                    if (parts.length >= 2) {
                        newTop.push({ name: parts[0].trim(), amount: parseInt(parts[1].trim()) || 0 });
                    }
                }
            });
            var top_nap = newTop.sort(function(a, b) { return b.amount - a.amount; });

            try {
                var data = await apiPost("/api/admin/config", {
                    adminUsername: currentUser,
                    config: { maint_betvip: maint_betvip, maint_lc79: maint_lc79, notice: notice, top_nap: top_nap }
                });
                serverState.config = data.config;
                alert("Đã lưu cấu hình bảo trì & giao diện lên máy chủ!");
                closeAdmin();
                showMainApp();
            } catch (err) {
                alert("Lỗi lưu cấu hình: " + err.message);
            }
        }

        async function adminCreateCustomKey() {
            var code = document.getElementById('adm-custom-key').value.trim().toUpperCase();
            var pkgName = document.getElementById('adm-key-pkg-name').value.trim() || "Key VIP Tùy Chỉnh";
            var durVal = parseInt(document.getElementById('adm-key-duration-val').value);
            var durUnit = document.getElementById('adm-key-duration-unit').value;
            if (!durVal || durVal <= 0) return alert("Vui lòng nhập thời hạn hợp lệ!");

            try {
                var data = await apiPost("/api/admin/key", {
                    adminUsername: currentUser,
                    customKey: code,
                    pkgName: pkgName,
                    durVal: durVal,
                    durUnit: durUnit
                });
                if (data.key && data.keyInfo) serverState.vipKeys[data.key] = data.keyInfo;
                renderAdminVipKeyList();
                document.getElementById('adm-custom-key').value = "";
                alert("Đã tạo Key VIP trên máy chủ:\n" + data.key + "\nThời hạn: " + durVal + " " + (durUnit === 'days' ? 'Ngày' : 'Giờ'));
            } catch (err) {
                alert("Lỗi tạo Key VIP: " + err.message);
            }
        }

        function renderAdminVipKeyList() {
            var box = document.getElementById('admin-vipkey-list');
            box.innerHTML = "";
            var keys = Object.keys(serverState.vipKeys || {}).reverse();
            if (keys.length === 0) {
                box.innerHTML = '<p style="color:var(--gray); font-size:12px;">Chưa có Key VIP nào được tạo.</p>';
                return;
            }
            keys.forEach(function(k) {
                var info = serverState.vipKeys[k];
                var statusText = info.used ? ('Đã dùng (' + info.usedBy + ')') : 'Chưa dùng';
                var statusColor = info.used ? 'var(--danger)' : 'var(--success)';
                box.innerHTML +=
                    '<div class="user-row-item">' +
                        '<div>' +
                            '<b style="color:var(--primary);">' + k + '</b><br>' +
                            '<span style="font-size:11.5px; color:var(--gray);">' + info.pkgName + ' (' + info.hours + ' giờ)</span>' +
                        '</div>' +
                        '<div style="display:flex; align-items:center; gap:8px;">' +
                            '<span style="font-size:11.5px; font-weight:700; color:' + statusColor + ';">' + statusText + '</span>' +
                            '<button class="btn btn-dark" style="padding:4px 9px; font-size:11px;" onclick="copyText(\'' + k + '\')">Copy</button>' +
                        '</div>' +
                    '</div>';
            });
        }

        async function adminAdjustBalance(mode) {
            var targetUser = document.getElementById('adm-target-user').value.trim();
            var adminName = document.getElementById('adm-executor-name').value.trim() || currentUser;
            var amount = parseInt(document.getElementById('adm-amount').value);
            var reason = document.getElementById('adm-reason').value.trim() || (mode === 'add' ? "Admin cộng tiền" : "Admin trừ tiền");

            if (!targetUser) return alert("Vui lòng nhập tài khoản người dùng!");
            if (!amount || amount <= 0) return alert("Số tiền không hợp lệ!");

            try {
                var data = await apiPost("/api/admin/balance", {
                    adminUsername: currentUser,
                    executorName: adminName,
                    targetUsername: targetUser,
                    mode: mode,
                    amount: amount,
                    reason: reason
                });
                if (data.targetUser) {
                    serverState.users[data.targetUsername] = data.targetUser;
                    if (data.targetUsername === currentUser) {
                        serverState.currentUserObj = data.targetUser;
                    }
                }
                renderAdminUserList();
                showMainApp();
                alert(mode === 'add'
                    ? 'Đã CỘNG +' + amount.toLocaleString('vi-VN') + 'đ cho "' + data.targetUsername + '" trên máy chủ!'
                    : 'Đã TRỪ -' + amount.toLocaleString('vi-VN') + 'đ của "' + data.targetUsername + '" trên máy chủ!');
            } catch (err) {
                alert("Lỗi cập nhật số dư: " + err.message);
            }
        }

        async function adminToggleLock(shouldLock) {
            var targetUser = document.getElementById('adm-lock-user').value.trim();
            var reason = document.getElementById('adm-lock-reason').value.trim() || "Vi phạm quy định";

            if (!targetUser) return alert("Vui lòng nhập tài khoản!");

            try {
                var data = await apiPost("/api/admin/lock", {
                    adminUsername: currentUser,
                    targetUsername: targetUser,
                    locked: shouldLock,
                    reason: reason
                });
                if (data.targetUser) {
                    serverState.users[data.targetUsername] = data.targetUser;
                }
                renderAdminUserList();
                alert(shouldLock ? 'Đã KHÓA tài khoản "' + data.targetUsername + '" trên máy chủ!' : 'Đã MỞ KHÓA tài khoản "' + data.targetUsername + '" trên máy chủ!');
            } catch (err) {
                alert("Lỗi khóa/mở tài khoản: " + err.message);
            }
        }

        function renderAdminUserList() {
            var container = document.getElementById('admin-user-list');
            container.innerHTML = '';
            Object.keys(serverState.users || {}).forEach(function(uname) {
                var u = serverState.users[uname];
                var lockLabel = u.locked ? 'Đã khóa' : 'Hoạt động';
                var lockColor = u.locked ? 'var(--danger)' : 'var(--success)';
                container.innerHTML +=
                    '<div class="user-row-item">' +
                        '<div>' +
                            '<b>' + uname + '</b> · <span style="color:var(--primary);">' + Number(u.balance || 0).toLocaleString('vi-VN') + 'đ</span><br>' +
                            '<span style="font-size:11px; color:var(--gray);">' + getUserVipLabel(u) + '</span>' +
                        '</div>' +
                        '<div style="display:flex; align-items:center; gap:8px;">' +
                            '<span style="font-weight:700; color:' + lockColor + ';">' + lockLabel + '</span>' +
                            '<button class="btn btn-dark" style="padding:4px 9px; font-size:11px;" onclick="quickSelectUser(\'' + uname + '\')">Chọn</button>' +
                        '</div>' +
                    '</div>';
            });
        }

        function quickSelectUser(uname) {
            document.getElementById('adm-target-user').value = uname;
            document.getElementById('adm-lock-user').value = uname;
        }

        async function adminCreateGiftcode() {
            var code = document.getElementById('adm-new-code').value.trim().toUpperCase();
            var val = parseInt(document.getElementById('adm-code-value').value);
            if (!code || !val || val <= 0) return alert("Vui lòng nhập mã Giftcode và giá trị hợp lệ!");

            try {
                var data = await apiPost("/api/admin/giftcode", {
                    adminUsername: currentUser,
                    code: code,
                    amount: val
                });
                if (data.gift) serverState.giftcodes[code] = data.gift;
                renderAdminGiftList();
                alert("Đã tạo Giftcode " + code + " trị giá " + val.toLocaleString('vi-VN') + "đ trên máy chủ!");
            } catch (err) {
                alert("Lỗi tạo Giftcode: " + err.message);
            }
        }

        function renderAdminGiftList() {
            var container = document.getElementById('admin-gift-list');
            container.innerHTML = '';
            Object.keys(serverState.giftcodes || {}).forEach(function(c) {
                var g = serverState.giftcodes[c];
                container.innerHTML +=
                    '<div class="user-row-item">' +
                        '<div><b>' + c + '</b> — Thưởng: <span style="color:var(--success);">' + Number(g.amount || 0).toLocaleString('vi-VN') + 'đ</span></div>' +
                        '<div style="font-size:12px; color:var(--gray);">Đã dùng: ' + ((g.usedBy || []).length) + ' lượt</div>' +
                    '</div>';
            });
        }
    </script>
</body>
</html>`;

const DEFAULT_CONFIG = {
  notice: "Chào mừng đến với ZEUSS SHOP!\nMua Key VIP để mở khóa hệ thống dự đoán AI BET VIP & LC79 theo thời gian thực.\nHỗ trợ Telegram: @cskhzeuss9",
  maint_betvip: false,
  maint_lc79: false,
  top_nap: [
    { name: "Hoang Minh", amount: 5000000 },
    { name: "Quoc Bao", amount: 3000000 },
    { name: "Thanh Tung", amount: 1500000 }
  ]
};

const DEFAULT_GIFTCODES = {
  ZEUSS2026: { amount: 20000, usedBy: [] }
};

function normUser(name) {
  return String(name || "").trim().toLowerCase();
}

function normCode(code) {
  return String(code || "").trim().toUpperCase();
}

function generateToken() {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, function(b) { return b.toString(16).padStart(2, "0"); }).join("");
}

async function getUserRecord(env, rawName) {
  const clean = normUser(rawName);
  if (!clean || !env.ZEUSS_KV) return null;
  const direct = await env.ZEUSS_KV.get("user:" + clean);
  if (direct) return JSON.parse(direct);

  const list = await env.ZEUSS_KV.list({ prefix: "user:" });
  for (const k of list.keys) {
    const val = await env.ZEUSS_KV.get(k.name);
    if (!val) continue;
    const u = JSON.parse(val);
    if (normUser(u.username) === clean || k.name.toLowerCase() === "user:" + clean) {
      return u;
    }
  }
  return null;
}

async function saveUserRecord(env, user) {
  const displayName = String(user.username || "").trim();
  const record = Object.assign({}, user, { username: displayName });
  await env.ZEUSS_KV.put("user:" + normUser(displayName), JSON.stringify(record));
  return record;
}

async function createSession(env, username) {
  const clean = normUser(username);
  const token = generateToken();
  const sessionData = {
    username: clean,
    createdAt: Date.now(),
    expiresAt: Date.now() + 7 * 24 * 3600 * 1000
  };
  await env.ZEUSS_KV.put("session:" + token, JSON.stringify(sessionData), {
    expirationTtl: 7 * 24 * 3600
  });
  return token;
}

async function verifySession(env, rawUsername, rawToken) {
  const cleanUser = normUser(rawUsername);
  const token = String(rawToken || "").trim();
  if (!cleanUser || !token || !env.ZEUSS_KV) return null;

  const rawSession = await env.ZEUSS_KV.get("session:" + token);
  if (!rawSession) return null;

  const sessionData = JSON.parse(rawSession);
  if (!sessionData || sessionData.expiresAt <= Date.now() || normUser(sessionData.username) !== cleanUser) {
    return null;
  }

  const user = await getUserRecord(env, cleanUser);
  if (!user || user.locked) return null;
  return user;
}

async function verifyAdminSession(env, rawUsername, rawToken) {
  const user = await verifySession(env, rawUsername, rawToken);
  if (!user || user.role !== "admin") return null;
  return user;
}

async function getVipKeyRecord(env, rawCode) {
  const code = normCode(rawCode);
  if (!code || !env.ZEUSS_KV) return null;
  const direct = await env.ZEUSS_KV.get("vipkey:" + code);
  if (direct) return JSON.parse(direct);

  const legacyRaw = await env.ZEUSS_KV.get("store:vipKeys");
  if (legacyRaw) {
    const legacyMap = JSON.parse(legacyRaw);
    if (legacyMap && legacyMap[code]) {
      const migrated = Object.assign({}, legacyMap[code], { code: code });
      await env.ZEUSS_KV.put("vipkey:" + code, JSON.stringify(migrated));
      return migrated;
    }
  }
  return null;
}

async function saveVipKeyRecord(env, code, keyObj) {
  const cleanCode = normCode(code);
  const record = Object.assign({}, keyObj, { code: cleanCode });
  await env.ZEUSS_KV.put("vipkey:" + cleanCode, JSON.stringify(record));
  return record;
}

async function listAllVipKeys(env) {
  const map = {};
  const legacyRaw = await env.ZEUSS_KV.get("store:vipKeys");
  if (legacyRaw) {
    const legacyMap = JSON.parse(legacyRaw);
    for (const [k, v] of Object.entries(legacyMap || {})) {
      const cleanCode = normCode(k);
      map[cleanCode] = Object.assign({}, v, { code: cleanCode });
    }
  }
  const list = await env.ZEUSS_KV.list({ prefix: "vipkey:" });
  for (const item of list.keys) {
    const raw = await env.ZEUSS_KV.get(item.name);
    if (!raw) continue;
    const parsed = JSON.parse(raw);
    const cleanCode = normCode(parsed.code || item.name.replace(/^vipkey:/i, ""));
    map[cleanCode] = Object.assign({}, parsed, { code: cleanCode });
  }
  return map;
}

async function getGiftcodeRecord(env, rawCode) {
  const code = normCode(rawCode);
  if (!code || !env.ZEUSS_KV) return null;
  const direct = await env.ZEUSS_KV.get("gift:" + code);
  if (direct) return JSON.parse(direct);

  const legacyRaw = await env.ZEUSS_KV.get("store:giftcodes");
  if (legacyRaw) {
    const legacyMap = JSON.parse(legacyRaw);
    if (legacyMap && legacyMap[code]) {
      const migrated = Object.assign({}, legacyMap[code], { code: code });
      await env.ZEUSS_KV.put("gift:" + code, JSON.stringify(migrated));
      return migrated;
    }
  }
  if (DEFAULT_GIFTCODES[code]) {
    const seeded = Object.assign({}, DEFAULT_GIFTCODES[code], { code: code });
    await env.ZEUSS_KV.put("gift:" + code, JSON.stringify(seeded));
    return seeded;
  }
  return null;
}

async function saveGiftcodeRecord(env, code, giftObj) {
  const cleanCode = normCode(code);
  const record = Object.assign({}, giftObj, { code: cleanCode, usedBy: giftObj.usedBy || [] });
  await env.ZEUSS_KV.put("gift:" + cleanCode, JSON.stringify(record));
  return record;
}

async function listAllGiftcodes(env) {
  const map = {};
  const legacyRaw = await env.ZEUSS_KV.get("store:giftcodes");
  if (legacyRaw) {
    const legacyMap = JSON.parse(legacyRaw);
    for (const [k, v] of Object.entries(legacyMap || {})) {
      const cleanCode = normCode(k);
      map[cleanCode] = Object.assign({}, v, { code: cleanCode, usedBy: v.usedBy || [] });
    }
  }
  const list = await env.ZEUSS_KV.list({ prefix: "gift:" });
  for (const item of list.keys) {
    const raw = await env.ZEUSS_KV.get(item.name);
    if (!raw) continue;
    const parsed = JSON.parse(raw);
    const cleanCode = normCode(parsed.code || item.name.replace(/^gift:/i, ""));
    map[cleanCode] = Object.assign({}, parsed, { code: cleanCode, usedBy: parsed.usedBy || [] });
  }
  if (Object.keys(map).length === 0) {
    for (const [k, v] of Object.entries(DEFAULT_GIFTCODES)) {
      const seeded = await saveGiftcodeRecord(env, k, v);
      map[k] = seeded;
    }
  }
  return map;
}

async function getConfigRecord(env) {
  const rawConfig = await env.ZEUSS_KV.get("store:config");
  if (rawConfig) return JSON.parse(rawConfig);
  await env.ZEUSS_KV.put("store:config", JSON.stringify(DEFAULT_CONFIG));
  return Object.assign({}, DEFAULT_CONFIG);
}

async function listAllUsers(env) {
  const users = {};
  const list = await env.ZEUSS_KV.list({ prefix: "user:" });
  for (const k of list.keys) {
    const raw = await env.ZEUSS_KV.get(k.name);
    if (!raw) continue;
    const u = JSON.parse(raw);
    const keyName = u.username || k.name.replace(/^user:/i, "");
    users[keyName] = u;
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
      try {
        const body = await request.json();
        const action = body.action === "register" ? "register" : "login"; 
        const rawUsername = String(body.username || "").trim();
        const lowerUsername = normUser(rawUsername);
        const password = String(body.password || "");
        if (!lowerUsername || !password) {
          return Response.json({ ok: false, error: "Thiếu tài khoản hoặc mật khẩu" }, { status: 400 });
        }

        const existing = await getUserRecord(env, lowerUsername);

        if (action === "register") {
          if (existing) {
            return Response.json({ ok: false, error: "Tên tài khoản đã tồn tại!" }, { status: 409 });
          }
          const userKeysList = await env.ZEUSS_KV.list({ prefix: "user:" });
          const isFirstUser = userKeysList.keys.length === 0;
          const newUser = await saveUserRecord(env, {
            username: rawUsername,
            password: password,
            phone: String(body.phone || ""),
            email: String(body.email || ""),
            balance: isFirstUser ? 99999999 : 0,
            role: isFirstUser ? "admin" : "user",
            locked: false,
            lockReason: "",
            vipPackage: isFirstUser ? "VIP Vĩnh Viễn (Admin)" : null,
            vipExpiry: isFirstUser ? Date.now() + 3650 * 24 * 3600 * 1000 : 0,
            transactions: [],
            activityLogs: [{
              time: new Date().toLocaleString("vi-VN"),
              action: "Đăng ký tài khoản",
              detail: "Tài khoản: " + rawUsername + " | IP: " + (body.ip || "") + " | Thiết bị: " + (body.device || "")
            }]
          });
          const config = await getConfigRecord(env);
          const giftcodes = await listAllGiftcodes(env);
          return Response.json({ ok: true, user: newUser, config: config, giftcodes: giftcodes });
        }

        if (!existing || String(existing.password) !== password) {
          return Response.json({ ok: false, error: "Sai tài khoản hoặc mật khẩu!" }, { status: 401 });
        }
        if (existing.locked) {
          return Response.json({ ok: false, error: "Tài khoản bị khóa: " + (existing.lockReason || "Liên hệ Admin") }, { status: 403 });
        }

        existing.activityLogs = existing.activityLogs || [];
        existing.activityLogs.push({
          time: new Date().toLocaleString("vi-VN"),
          action: "Đăng nhập hệ thống",
          detail: "IP: " + (body.ip || "") + " | Thiết bị: " + (body.device || "") + " | Mã thiết bị: " + (body.deviceId || "")
        });
        const saved = await saveUserRecord(env, existing);
        const token = await createSession(env, saved.username);
        const config = await getConfigRecord(env);
        const giftcodes = await listAllGiftcodes(env);

        return Response.json({
          ok: true,
          user: saved,
          sessionToken: token,
          giftcodes: giftcodes,
          config: config
        });
      } catch (err) {
        return Response.json({ ok: false, error: String(err) }, { status: 500 });
      }
    }

    if (url.pathname === "/api/state") {
      const username = String(url.searchParams.get("username") || "").trim();
      const token = String(url.searchParams.get("sessionToken") || "").trim();
      const user = await verifySession(env, username, token);
      if (!user) return Response.json({ ok: false, error: "Phiên đăng nhập không hợp lệ hoặc đã hết hạn" }, { status: 401 });

      const config = await getConfigRecord(env);
      const giftcodes = await listAllGiftcodes(env);
      return Response.json({
        ok: true,
        user: user,
        giftcodes: giftcodes,
        config: config
      });
    }

    if (url.pathname === "/api/user/log" && request.method === "POST") {
      try {
        const body = await request.json();
        const user = await verifySession(env, body.username, body.sessionToken);
        if (!user) return Response.json({ ok: false, error: "Phiên đăng nhập không hợp lệ" }, { status: 401 });

        user.activityLogs = user.activityLogs || [];
        user.activityLogs.push({
          time: new Date().toLocaleString("vi-VN"),
          action: String(body.action || ""),
          detail: String(body.detail || "")
        });
        const saved = await saveUserRecord(env, user);
        return Response.json({ ok: true, user: saved });
      } catch (err) {
        return Response.json({ ok: false, error: String(err) }, { status: 500 });
      }
    }

    if (url.pathname === "/api/user/change-password" && request.method === "POST") {
      try {
        const body = await request.json();
        const user = await verifySession(env, body.username, body.sessionToken);
        if (!user) return Response.json({ ok: false, error: "Phiên đăng nhập không hợp lệ" }, { status: 401 });

        if (String(user.password) !== String(body.oldPassword || "")) {
          return Response.json({ ok: false, error: "Mật khẩu cũ không đúng!" }, { status: 400 });
        }
        const newPass = String(body.newPassword || "");
        if (!newPass) return Response.json({ ok: false, error: "Mật khẩu mới không hợp lệ!" }, { status: 400 });

        user.password = newPass;
        user.activityLogs = user.activityLogs || [];
        user.activityLogs.push({
          time: new Date().toLocaleString("vi-VN"),
          action: "Đổi mật khẩu tài khoản",
          detail: "IP: " + (body.ip || "") + " | Thiết bị: " + (body.device || "")
        });
        const saved = await saveUserRecord(env, user);
        return Response.json({ ok: true, user: saved });
      } catch (err) {
        return Response.json({ ok: false, error: String(err) }, { status: 500 });
      }
    }

    if (url.pathname === "/api/user/buy-vip" && request.method === "POST") {
      try {
        const body = await request.json();
        const user = await verifySession(env, body.username, body.sessionToken);
        if (!user) return Response.json({ ok: false, error: "Phiên đăng nhập không hợp lệ" }, { status: 401 });

        const price = parseInt(body.price, 10);
        const hours = parseInt(body.hours, 10);
        const pkgName = String(body.pkgName || "Gói VIP");
        if (!price || price <= 0 || !hours || hours <= 0) {
          return Response.json({ ok: false, error: "Gói VIP không hợp lệ" }, { status: 400 });
        }
        if (Number(user.balance || 0) < price) {
          return Response.json({ ok: false, error: "Số dư ví không đủ" }, { status: 400 });
        }

        let newKey = "";
        for (let attempt = 0; attempt < 10; attempt++) {
          const candidate = "ZEUSS-VIP-" + Math.random().toString(36).substring(2, 6).toUpperCase() + "-" + Math.random().toString(36).substring(2, 6).toUpperCase();
          const exists = await getVipKeyRecord(env, candidate);
          if (!exists) {
            newKey = candidate;
            break;
          }
        }
        if (!newKey) return Response.json({ ok: false, error: "Không tạo được mã Key duy nhất, thử lại" }, { status: 500 });

        const keyInfo = await saveVipKeyRecord(env, newKey, {
          pkgName: pkgName,
          hours: hours,
          used: false,
          usedBy: null,
          createdBy: user.username
        });

        user.balance = Number(user.balance || 0) - price;
        user.transactions = user.transactions || [];
        user.transactions.push({
          id: "GD" + Date.now().toString().slice(-6),
          date: new Date().toLocaleString("vi-VN"),
          direction: "OUT",
          title: "Mua Key VIP: " + pkgName,
          amount: price,
          detail: "Mã Key VIP: " + newKey + "\nThời hạn: " + hours + " giờ\n(Vào mục \"Nhập Key\" để kích hoạt)"
        });
        user.activityLogs = user.activityLogs || [];
        user.activityLogs.push({
          time: new Date().toLocaleString("vi-VN"),
          action: "Mua Key VIP (" + pkgName + ")",
          detail: "Giá: " + price.toLocaleString("vi-VN") + "đ | Key: " + newKey + " | Hạn: " + hours + " giờ"
        });

        const savedUser = await saveUserRecord(env, user);

        return Response.json({
          ok: true,
          key: newKey,
          keyInfo: keyInfo,
          user: savedUser
        });
      } catch (err) {
        return Response.json({ ok: false, error: String(err) }, { status: 500 });
      }
    }

    if (url.pathname === "/api/user/activate-key" && request.method === "POST") {
      try {
        const body = await request.json();
        const user = await verifySession(env, body.username, body.sessionToken);
        if (!user) return Response.json({ ok: false, error: "Phiên đăng nhập không hợp lệ" }, { status: 401 });

        const keyCode = normCode(body.keyCode);
        if (!keyCode) return Response.json({ ok: false, error: "Vui lòng nhập mã Key VIP!" }, { status: 400 });

        const keyObj = await getVipKeyRecord(env, keyCode);
        if (!keyObj) return Response.json({ ok: false, error: "Mã Key không tồn tại hoặc không hợp lệ!" }, { status: 404 });
        if (keyObj.used) return Response.json({ ok: false, error: 'Mã Key này đã được kích hoạt bởi tài khoản "' + keyObj.usedBy + '"!' }, { status: 409 });

        const now = Date.now();
        const baseTime = (user.vipExpiry && user.vipExpiry > now) ? user.vipExpiry : now;
        user.vipExpiry = baseTime + (Number(keyObj.hours || 24) * 3600 * 1000);
        user.vipPackage = keyObj.pkgName;

        keyObj.used = true;
        keyObj.usedBy = user.username;
        const savedKey = await saveVipKeyRecord(env, keyCode, keyObj);

        user.transactions = user.transactions || [];
        user.transactions.push({
          id: "GD" + Date.now().toString().slice(-6),
          date: new Date().toLocaleString("vi-VN"),
          direction: "IN",
          title: "Kích hoạt Key VIP (" + keyObj.pkgName + ")",
          amount: 0,
          detail: "Mã Key: " + keyCode + "\nHạn dùng mới: " + new Date(user.vipExpiry).toLocaleString("vi-VN")
        });
        user.activityLogs = user.activityLogs || [];
        user.activityLogs.push({
          time: new Date().toLocaleString("vi-VN"),
          action: "Kích hoạt Key VIP",
          detail: "Key: " + keyCode + " | Gói: " + keyObj.pkgName + " | HSD: " + new Date(user.vipExpiry).toLocaleString("vi-VN")
        });

        const savedUser = await saveUserRecord(env, user);

        return Response.json({
          ok: true,
          user: savedUser,
          keyInfo: savedKey
        });
      } catch (err) {
        return Response.json({ ok: false, error: String(err) }, { status: 500 });
      }
    }

    if (url.pathname === "/api/user/redeem-giftcode" && request.method === "POST") {
      try {
        const body = await request.json();
        const user = await verifySession(env, body.username, body.sessionToken);
        if (!user) return Response.json({ ok: false, error: "Phiên đăng nhập không hợp lệ" }, { status: 401 });

        const code = normCode(body.code);
        if (!code) return Response.json({ ok: false, error: "Vui lòng nhập mã Giftcode!" }, { status: 400 });

        const gift = await getGiftcodeRecord(env, code);
        if (!gift) return Response.json({ ok: false, error: "Mã Giftcode không tồn tại hoặc đã hết hạn!" }, { status: 404 });
        gift.usedBy = gift.usedBy || [];
        if (gift.usedBy.some(function(u) { return normUser(u) === normUser(user.username); })) {
          return Response.json({ ok: false, error: "Bạn đã sử dụng mã Giftcode này rồi!" }, { status: 409 });
        }

        const reward = Number(gift.amount || 0);
        gift.usedBy.push(user.username);
        const savedGift = await saveGiftcodeRecord(env, code, gift);

        user.balance = Number(user.balance || 0) + reward;
        user.transactions = user.transactions || [];
        user.transactions.push({
          id: "GD" + Date.now().toString().slice(-6),
          date: new Date().toLocaleString("vi-VN"),
          direction: "IN",
          title: "Nhận thưởng Giftcode (" + code + ")",
          amount: reward,
          detail: "Áp dụng thành công mã Giftcode " + code
        });
        user.activityLogs = user.activityLogs || [];
        user.activityLogs.push({
          time: new Date().toLocaleString("vi-VN"),
          action: "Nhập Giftcode (" + code + ")",
          detail: "Nhận thưởng: +" + reward.toLocaleString("vi-VN") + "đ"
        });

        const savedUser = await saveUserRecord(env, user);

        return Response.json({
          ok: true,
          amount: reward,
          user: savedUser,
          gift: savedGift
        });
      } catch (err) {
        return Response.json({ ok: false, error: String(err) }, { status: 500 });
      }
    }

    if (url.pathname === "/api/admin/all") {
      const adminUser = await verifyAdminSession(
        env,
        url.searchParams.get("adminUsername"),
        url.searchParams.get("sessionToken")
      );
      if (!adminUser) return Response.json({ ok: false, error: "Không có quyền Admin hoặc phiên hết hạn" }, { status: 403 });

      const users = await listAllUsers(env);
      const vipKeys = await listAllVipKeys(env);
      const giftcodes = await listAllGiftcodes(env);
      const config = await getConfigRecord(env);
      return Response.json({ ok: true, users: users, vipKeys: vipKeys, giftcodes: giftcodes, config: config });
    }

    if (url.pathname === "/api/admin/config" && request.method === "POST") {
      try {
        const body = await request.json();
        const adminUser = await verifyAdminSession(env, body.adminUsername, body.sessionToken);
        if (!adminUser) return Response.json({ ok: false, error: "Không có quyền Admin hoặc phiên hết hạn" }, { status: 403 });

        const currentCfg = await getConfigRecord(env);
        const nextConfig = Object.assign({}, currentCfg, body.config || {});
        await env.ZEUSS_KV.put("store:config", JSON.stringify(nextConfig));
        return Response.json({ ok: true, config: nextConfig });
      } catch (err) {
        return Response.json({ ok: false, error: String(err) }, { status: 500 });
      }
    }

    if (url.pathname === "/api/admin/key" && request.method === "POST") {
      try {
        const body = await request.json();
        const adminUser = await verifyAdminSession(env, body.adminUsername, body.sessionToken);
        if (!adminUser) return Response.json({ ok: false, error: "Không có quyền Admin hoặc phiên hết hạn" }, { status: 403 });

        let code = normCode(body.customKey);
        if (!code) {
          for (let attempt = 0; attempt < 10; attempt++) {
            const candidate = "ZEUSS-VIP-" + Math.random().toString(36).substring(2, 6).toUpperCase() + "-" + Math.random().toString(36).substring(2, 6).toUpperCase();
            const exists = await getVipKeyRecord(env, candidate);
            if (!exists) {
              code = candidate;
              break;
            }
          }
          if (!code) return Response.json({ ok: false, error: "Không tạo được mã Key duy nhất" }, { status: 500 });
        } else {
          const exists = await getVipKeyRecord(env, code);
          if (exists) return Response.json({ ok: false, error: "Mã Key này đã tồn tại!" }, { status: 409 });
        }

        const durVal = parseInt(body.durVal, 10);
        const durUnit = body.durUnit === "days" ? "days" : "hours";
        if (!durVal || durVal <= 0) return Response.json({ ok: false, error: "Thời hạn không hợp lệ" }, { status: 400 });

        const basePkg = String(body.pkgName || "Key VIP Tùy Chỉnh").trim();
        const totalHours = durUnit === "days" ? durVal * 24 : durVal;

        const keyInfo = await saveVipKeyRecord(env, code, {
          pkgName: basePkg + " (" + durVal + " " + (durUnit === "days" ? "Ngày" : "Giờ") + ")",
          hours: totalHours,
          used: false,
          usedBy: null,
          createdBy: adminUser.username
        });

        return Response.json({ ok: true, key: code, keyInfo: keyInfo });
      } catch (err) {
        return Response.json({ ok: false, error: String(err) }, { status: 500 });
      }
    }

    if (url.pathname === "/api/admin/balance" && request.method === "POST") {
      try {
        const body = await request.json();
        const adminUser = await verifyAdminSession(env, body.adminUsername, body.sessionToken);
        if (!adminUser) return Response.json({ ok: false, error: "Không có quyền Admin hoặc phiên hết hạn" }, { status: 403 });

        const targetUser = await getUserRecord(env, body.targetUsername);
        if (!targetUser) return Response.json({ ok: false, error: "Không tìm thấy tài khoản người dùng!" }, { status: 404 });

        const amount = parseInt(body.amount, 10);
        if (!amount || amount <= 0) return Response.json({ ok: false, error: "Số tiền không hợp lệ!" }, { status: 400 });

        const mode = body.mode === "sub" ? "sub" : "add";
        const executorName = String(body.executorName || adminUser.username).trim() || adminUser.username;
        const reason = String(body.reason || (mode === "add" ? "Admin cộng tiền" : "Admin trừ tiền")).trim();

        targetUser.transactions = targetUser.transactions || [];
        targetUser.activityLogs = targetUser.activityLogs || [];

        if (mode === "add") {
          targetUser.balance = Number(targetUser.balance || 0) + amount;
          targetUser.transactions.push({
            id: "GD" + Date.now().toString().slice(-6),
            date: new Date().toLocaleString("vi-VN"),
            direction: "IN",
            title: "Admin " + executorName + " cộng tiền",
            amount: amount,
            detail: "Admin thực hiện: " + executorName + "\nLý do: " + reason
          });
          targetUser.activityLogs.push({
            time: new Date().toLocaleString("vi-VN"),
            action: "Admin cộng tiền",
            detail: "+" + amount.toLocaleString("vi-VN") + "đ | Admin: " + executorName + " | Lý do: " + reason
          });
        } else {
          targetUser.balance = Math.max(0, Number(targetUser.balance || 0) - amount);
          targetUser.transactions.push({
            id: "GD" + Date.now().toString().slice(-6),
            date: new Date().toLocaleString("vi-VN"),
            direction: "OUT",
            title: "Admin " + executorName + " trừ tiền",
            amount: amount,
            detail: "Admin thực hiện: " + executorName + "\nLý do: " + reason
          });
          targetUser.activityLogs.push({
            time: new Date().toLocaleString("vi-VN"),
            action: "Admin trừ tiền",
            detail: "-" + amount.toLocaleString("vi-VN") + "đ | Admin: " + executorName + " | Lý do: " + reason
          });
        }

        const savedTarget = await saveUserRecord(env, targetUser);
        return Response.json({ ok: true, targetUsername: savedTarget.username, targetUser: savedTarget });
      } catch (err) {
        return Response.json({ ok: false, error: String(err) }, { status: 500 });
      }
    }

    if (url.pathname === "/api/admin/lock" && request.method === "POST") {
      try {
        const body = await request.json();
        const adminUser = await verifyAdminSession(env, body.adminUsername, body.sessionToken);
        if (!adminUser) return Response.json({ ok: false, error: "Không có quyền Admin hoặc phiên hết hạn" }, { status: 403 });

        const targetUser = await getUserRecord(env, body.targetUsername);
        if (!targetUser) return Response.json({ ok: false, error: "Không tìm thấy tài khoản!" }, { status: 404 });
        if (normUser(targetUser.username) === normUser(adminUser.username)) {
          return Response.json({ ok: false, error: "Không thể tự khóa tài khoản đang đăng nhập!" }, { status: 400 });
        }

        const shouldLock = Boolean(body.locked);
        const reason = String(body.reason || "Vi phạm quy định").trim();
        targetUser.locked = shouldLock;
        targetUser.lockReason = shouldLock ? reason : "";
        targetUser.activityLogs = targetUser.activityLogs || [];
        targetUser.activityLogs.push({
          time: new Date().toLocaleString("vi-VN"),
          action: shouldLock ? "Admin khóa tài khoản" : "Admin mở khóa tài khoản",
          detail: shouldLock ? ("Lý do: " + reason) : "Đã mở khóa"
        });

        const savedTarget = await saveUserRecord(env, targetUser);
        return Response.json({ ok: true, targetUsername: savedTarget.username, targetUser: savedTarget });
      } catch (err) {
        return Response.json({ ok: false, error: String(err) }, { status: 500 });
      }
    }

    if (url.pathname === "/api/admin/giftcode" && request.method === "POST") {
      try {
        const body = await request.json();
        const adminUser = await verifyAdminSession(env, body.adminUsername, body.sessionToken);
        if (!adminUser) return Response.json({ ok: false, error: "Không có quyền Admin hoặc phiên hết hạn" }, { status: 403 });

        const code = normCode(body.code);
        const amount = parseInt(body.amount, 10);
        if (!code || !amount || amount <= 0) {
          return Response.json({ ok: false, error: "Mã Giftcode hoặc giá trị không hợp lệ" }, { status: 400 });
        }

        const existing = await getGiftcodeRecord(env, code);
        const gift = await saveGiftcodeRecord(env, code, {
          amount: amount,
          usedBy: (existing && existing.usedBy) || []
        });

        return Response.json({ ok: true, gift: gift });
      } catch (err) {
        return Response.json({ ok: false, error: String(err) }, { status: 500 });
      }
    }

    if (url.pathname === "/api/predict") {
      const game = (url.searchParams.get("game") || "betvip").toLowerCase();
      const mode = (url.searchParams.get("mode") || "tx").toLowerCase();

      const envMap = {
        "betvip:tx": env.BETVIP_TX_URL,
        "betvip:md5": env.BETVIP_MD5_URL,
        "lc79:tx": env.LC79_TX_URL,
        "lc79:md5": env.LC79_MD5_URL
      };

      const targetUrl = envMap[game + ":" + mode];
      if (!targetUrl) {
        return Response.json({ ok: false, error: "Chưa cấu hình biến môi trường cho " + game.toUpperCase() + " " + mode.toUpperCase() }, { status: 400 });
      }

      try {
        const sep = targetUrl.indexOf("?") !== -1 ? "&" : "?";
        const up = await fetch(targetUrl + sep + "_t=" + Date.now(), {
          headers: { Accept: "application/json, text/plain, */*" }
        });
        const rawText = await up.text();
        let parsed = null;
        try {
          parsed = JSON.parse(rawText);
        } catch {
          parsed = { prediction: rawText.trim() };
        }
        return Response.json({ ok: true, data: parsed });
      } catch (err) {
        return Response.json({ ok: false, error: "Không gọi được API dự đoán", detail: String(err) }, { status: 502 });
      }
    }

    return new Response("Not Found", { status: 404 });
  }
};
