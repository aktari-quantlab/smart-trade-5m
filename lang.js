// ==============================================================================
// مخزن دو قسمته پاک‌شونده (فارسی / انگلیسی) - دستیار هوشمند ۵ بازاری
// ==============================================================================

const LANG_DB = {
  fa: {
    dir: "rtl",
    flag: "🇮🇷",
    short: "FA",
    app_title: "دستیار هوشمند ۵ بازاری",
    lang_label: "زبان برنامه:",
    gate_title: "🔐 احراز هویت و کنترل مجوز دسترسی",
    gate_desc: "دسترسی به این سامانه نیازمند تایید و صدور مجوز از سوی مدیر است. لطفاً شناسه کاربری و گذرواژه خود را وارد نمایید:",
    gate_uid: "شناسه کاربری:",
    gate_name: "گذرواژه:",
    gate_btn: "🔍 بررسی مجوز / ثبت درخواست",
    support_lbl: "ارتباط با پشتیبانی:",
    terms_title: "⚠️ هشدار مهم ریسک و قوانین استفاده از دستیار هوشمند ۵ بازاری",
    terms_intro: "لطفاً پیش از ورود به برنامه، موارد زیر را به دقت مطالعه و تایید نمایید:",
    terms_1: "ریسک بالای معاملات اهرمی: معاملات فیوچرز دارای ریسک بالای از دست رفتن سرمایه هستند و عملکرد گذشته تضمینی برای سود آینده نیست.",
    terms_2: "مسئولیت کامل کاربر: تمامی تصمیمات معاملاتی، تنظیم اهرم، حد ضرر و فعال‌سازی ترید خودکار بر عهده شخص شماست.",
    terms_3: "دیتابیس اختصاصی و امنیت: هر کاربر موظف است دیتابیس Google Apps Script اختصاصی خود را متصل کند.",
    terms_4: "محدودیت دسترسی API صرافی: هنگام ساخت کلید API در صرافی، گزینه برداشت وجه (Withdraw) را هرگز فعال نکنید.",
    terms_chk: "تمامی هشدارها و قوانین فوق را مطالعه کردم و با مسئولیت کامل خود می‌پذیرم.",
    terms_btn: "✅ تایید قوانین و ورود به برنامه",
    status_lbl: "📊 وضعیت:",
    vix_lbl: "📉 شاخص ترس (VIX):",
    market_lbl: "🌐 بازار:",
    calm_lbl: "⏳ آرامش:",
    all_news_btn: "📜 همه اخبار",
    news_link_btn: "🔗 متن خبر",
    news_calm_title: "🛡️ سپر خبری فعال — وضعیت {mkt} آرام و بدون شوک خبری است",
    news_calm_desc: "در حال حاضر هیچ خبر مهم یا هشدار فوری برای این بازار ثبت نشده است؛ پایش خودکار ادامه دارد.",
    shield_normal: "🟢 عادی",
    shield_caution: "🟡 احتیاط نسبی",
    shield_danger: "🔴 تلاطم شدید",
    eta_stable: "پایدار",
    eta_closed_fmt: "بسته ({d} روز تعطیلی)",
    eta_holiday_fmt: "{h}h + {d} روز تعطیلی",
    eta_hours_fmt: "حدود {h} ساعت",
    tab_market: "📊 بازار و تنظیمات",
    tab_chart: "📈 نمودار گرافیکی",
    tab_missed: "🔔 اعلان‌های از دست رفته",
    tab_history: "📜 تاریخچه و اکسل",
    active_bal_lbl: "💰 موجودی فعال:",
    vault_bal_lbl: "🏦 صندوق امن:",
    sim_tag: "(شبیه‌ساز)",
    no_api_tag: "(صرافی متصل نیست)",
    edit_free: "ویرایش آزاد",
    edit_locked: "ویرایش قفل",
    mode_trade: "🟢 حالت ترید",
    mode_explore: "🧭 حالت کاوش",
    help_btn: "❓ راهنما",
    mkt_btc: "₿ بیت‌کوین",
    mkt_gold: "🪙 طلا",
    mkt_sp500: "📈 S&P 500",
    mkt_usdjpy: "💱 دلار/ین",
    mkt_oil: "🛢️ نفت",
    trend_title: "وضعیت روند اصلی",
    bullish: "صعودی",
    bearish: "نزولی",
    ema_ind_lbl: "اندیکاتور EMA(100)",
    rsi_ind_lbl: "اندیکاتور RSI(14)",
    sup_title: "🟢 حمایت‌های کلیدی",
    sup_sub: "(زیر قیمت)",
    res_title: "🔴 مقاومت‌های کلیدی",
    res_sub: "(بالای قیمت)",
    open_pos_title: "⚡ پوزیشن‌های باز فعال",
    btn_start_trade: "🚀 باز کردن / شروع ترید",
    btn_close_pos: "🛑 بستن پوزیشن‌ها / توقف",
    active_count_fmt: "{n} پوزیشن فعال",
    no_open_pos: "در حال حاضر معامله بازی وجود ندارد.",
    th_row: "ردیف",
    th_time: "زمان",
    th_time_oc: "زمان (باز / بسته)",
    th_symbol: "نماد",
    th_exec: "نوع اجرا",
    th_dir_tf: "جهت / اهرم / تایم‌فریم",
    th_dir_tf_rr: "جهت / اهرم / تایم‌فریم / R:R",
    th_margin: "سرمایه",
    th_entry_mrg: "مبلغ ورودی",
    th_sug_mrg: "مبلغ پیشنهادی",
    th_fee: "کارمزد",
    th_est: "ورود / SL / TP",
    th_pnl: "سود و زیان",
    th_net_pnl: "سود / زیان",
    th_returned: "به صندوق",
    th_active_bal: "موجودی فعال",
    th_vault: "صندوق امن",
    th_fund_if: "صندوق (اولیه / نهایی)",
    th_result: "نتیجه",
    settings_title: "⚙️ تنظیمات بازار، صرافی و صندوق ذخیره سود (ذخیره خودکار)",
    lbl_acct_mode: "نوع حساب / پول معاملاتی",
    opt_paper: "☁️ شبیه‌ساز داخلی ابری ($100)",
    opt_vst: "🧪 پول مجازی صرافی (VST)",
    opt_usdt: "💵 پول واقعی (USDT)",
    lbl_mkt_select: "انتخاب بازار و حالت ترید",
    opt_auto5: "🌟 سبد هوشمند ۵ بازاری",
    opt_btc: "₿ بیت‌کوین (BTC/USDT)",
    opt_gold: "🪙 طلا (GOLD / XAUT)",
    opt_oil: "🛢️ نفت خام (WTI / OIL)",
    opt_sp500: "📈 شاخص بورس آمریکا (S&P 500)",
    opt_usdjpy: "💱 دلار / ین ژاپن (USD/JPY)",
    lbl_tf: "تایم‌فریم تحلیل",
    lbl_lev_single_fmt: "اهرم تک‌بازار (بهینه: {opt}x | سقف: {max}x)",
    lbl_lev_auto_fmt: "اهرم خودکار ({mkt})",
    lbl_lev_locked5: "اهرم تک‌بازار (قفل در سبد ۵ بازاری)",
    lbl_ema_fmt: "دوره EMA (بهینه: {opt})",
    lbl_rsi_fmt: "دوره RSI (بهینه: {opt})",
    lbl_atr_fmt: "ضریب حد ضرر ATR (بهینه: {opt})",
    test_badge: "🚨 هشدار: این قسمت برای تست است",
    lbl_alloc_mode: "نحوه ورود سرمایه در هر معامله",
    opt_alloc_smart: "تخصیص هوشمند و پویای استراتژی",
    opt_alloc_pct: "درصدی از کل موجودی فعال (%)",
    opt_alloc_fix: "مبلغ ثابت دلاری ($)",
    opt_alloc_all: "کل موجودی صرافی (All-In)",
    lbl_alloc_pct: "مقدار درصد سرمایه (%)",
    lbl_alloc_fix: "مبلغ ثابت هر معامله ($) — حدود ۲۰٪ سرمایه پایه",
    lbl_vault_mode: "صندوق ذخیره سود (داخل صرافی)",
    opt_vault_on: "فعال (قفل حسابداری سود)",
    opt_vault_off: "غیرفعال (مرکب)",
    lbl_base_cap: "سرمایه پایه صندوق ($)",
    lbl_vault_pct: "درصد سود به صندوق (۰ تا ۱۰۰٪)",
    lbl_auto_trade: "معامله خودکار",
    opt_auto_off: "خاموش (دستی)",
    opt_auto_on: "روشن (اجرای خودکار)",
    api_box_title: "🔑 انتخاب صرافی و کلیدهای اتصال API",
    api_not_set: "🔴 وارد نشده",
    api_ok: "🟢 متصل و محافظت‌شده",
    ip_status_lbl: "🌍 وضعیت IP فعلی شما:",
    ip_allowed: "مجاز",
    ip_blocked: "IP تحریمی/مسدود!",
    ex_5mkt_ok: "✅ پشتیبانی کامل از هر ۵ بازار",
    ex_5mkt_part: "⚠️ فقط کریپتو و طلا (بدون نفت، S&P500 و ین)",
    lbl_ex_select: "انتخاب صرافی معاملاتی",
    opt_ex_bingx: "صرافی بینگ‌ایکس (BingX) — پشتیبانی کامل ۵ بازار + حساب آزمایشی VST (نیازمند VPN غیرایران)",
    opt_ex_coinex: "صرافی کوین‌اکس (CoinEx) — فقط ارز دیجیتال و طلا (فاقد نفت، بورس آمریکا و ین)",
    opt_ex_mexc: "صرافی مک‌سی (MEXC) — فقط ارز دیجیتال و طلا (حساسیت شدید به IP ایران و نیاز به احراز هویت)",
    opt_ex_paper: "شبیه‌ساز داخلی ابری ($100 مجازی) — تمرین بدون نیاز به صرافی، API و فیلترشکن",
    lbl_api_key: "کلید API صرافی",
    lbl_api_sec: "کلید Secret صرافی",
    btn_reg_api: "🔐 بررسی قوانین صرافی، کنترل IP و ثبت اتصال",
    terms_accepted_lbl: "قوانین مورد تایید است",
    about_btn: "👨‍💻 درباره طراح و اطلاعات برنامه",
    sys_settings_btn: "⚙️ تنظیمات و وضعیت سیستم",
    chart_title: "📈 نمودار قیمت",
    chk_live: "قیمت لحظه‌ای",
    chk_ema: "خط EMA",
    chk_sup: "حمایت‌ها",
    chk_res: "مقاومت‌ها",
    chk_rsi: "پنجره RSI",
    chart_locked: "نمودار قفل",
    chart_unlocked: "نمودار آزاد",
    chart_reset: "⟲ پیش‌فرض",
    chart_hint: "👆 برای مشاهده جزئیات کامل، روی هر کندل یا خط حمایت/مقاومت کلیک یا لمس کنید (یا با دو انگشت / درگ موس زوم و جابجا شوید).",
    bt_title: "🧪 آزمایشگاه بک‌تست جامع",
    bt_basis_manual: "🖐️ مبنای دستی (متفاوت با خودکار)",
    bt_basis_auto5: "🤖 مبنای خودکار (۵ بازاری)",
    bt_basis_auto1: "🤖 مبنای خودکار (تکی)",
    bt_init_cap: "💰 سرمایه اولیه ($):",
    bt_risky_on: "جهت⚠️باز",
    bt_risky_off: "جهت⚠️بسته",
    bt_run_btn: "▶️ اجرای بک‌تست روی تنظیمات فعلی",
    bt_trades_lbl: "📊 معاملات:",
    bt_wr_lbl: "🎯 نرخ برد:",
    bt_ret_lbl: "📈 بازده کل:",
    bt_src_lbl: "📡 منابع داده کندل‌ها:",
    missed_title: "🔔 اعلان‌های از دست رفته و وضعیت صندوق امن",
    filter_all_mkts: "🌐 همه بازارها",
    del_sel_btn: "🗑️ حذف موارد انتخاب‌شده",
    no_missed_msg: "اعلان از دست رفته‌ای با این فیلتر ثبت نشده است.",
    audit_title: "📊 پایش نرخ برد مستقل استراتژی ۵ بازاری (مقایسه با مرجع ۷۰.۲٪)",
    audit_ok: "✅ هم‌راستا با بک‌تست",
    audit_warn: "⚠️ هشدار بازنگری استراتژی",
    hist_title: "📜 گزارش کامل معاملات و صندوق امن",
    excel_btn: "📥 اکسل",
    no_trades_msg: "هنوز معامله‌ای ثبت نشده است.",
    exec_manual: "🖐️ دستی",
    exec_auto: "🤖 خودکار",
    close_btn: "بستن",
    modal_start_title: "🚀 تایید پارامترها و شروع ترید",
    modal_start_btn: "✅ تایید و شروع ترید",
    modal_close_title: "مرکز مدیریت، توقف خودکار و بستن پوزیشن‌های باز",
    modal_close_sub: "پوزیشن‌های مورد نظر را تیک بزنید تا با قیمت لحظه‌ای تسویه شوند",
    modal_close_btn: "🛑 بستن پوزیشن‌های انتخاب‌شده",
    modal_sys_title: "⚙️ تنظیمات و وضعیت سیستم",
    sys_alert_sec: "🔔 تنظیمات هشدار، ویبره و بیدارسازی گوشی",
    sys_sound_lbl: "اعلان مرورگر و ویبره",
    sys_miss_lbl: "هشدار موقعیت از دست رفته",
    opt_on_sound: "روشن (پخش اعلان و ویبره)",
    opt_on_miss: "روشن (اعلام فرصت‌ها)",
    opt_off: "خاموش",
    btn_wake_test: "🔔 تست بیدارسازی گوشی (۱۰ ثانیه)",
    sys_tz_sec: "🕒 تنظیمات منطقه زمانی و نوع تقویم نمایشی (بدون تغییر در دیتابیس)",
    sys_tz_lbl: "منطقه زمانی نمایش ساعت‌ها",
    sys_cal_lbl: "نوع تقویم تاریخ (نمایش و اکسل)",
    tz_utc: "🌐 زمان فعلی سیستم (UTC)",
    tz_tehran: "🇮🇷 تهران (ایران — +03:30)",
    tz_dubai: "🇦🇪 دبی (امارات — +04:00)",
    tz_istanbul: "🇹🇷 استانبول (ترکیه — +03:00)",
    tz_london: "🇬🇧 لندن (انگلیس — GMT/BST)",
    tz_berlin: "🇩🇪 فرانکفورت / آمستردام (اروپا)",
    tz_ny: "🇺🇸 نیویورک (بازار آمریکا — EST)",
    tz_tokyo: "🇯🇵 توکیو (ژاپن — +09:00)",
    cal_greg_btn: "📅 تقویم میلادی (روز-ماه)",
    cal_jalali_btn: "📅 تقویم هجری شمسی",
    sys_db_sec: "🗄️ اتصال دیتابیس اختصاصی",
    db_connected_badge: "🟢 متصل به دیتابیس شخصی",
    db_disconnected_badge: "🔴 متصل نیست",
    btn_auto_google: "🔐 ساخت خودکار گوگل‌شیت و اتصال با حساب گوگل",
    lbl_webapp_url: "آدرس اتصال دیتابیس اختصاصی (Web App URL):",
    btn_connect_db: "🔗 اتصال و ذخیره",
    btn_connected_db: "✓ متصل و ذخیره شده",
    chk_db_notif: "اعلان صوتی و ویبره هنگام قطع یا وصل شدن دیتابیس",
    active_word: "فعال",
    inactive_word: "غیرفعال",
    sys_tg_sec: "📨 اتصال ربات گزارش‌دهنده تلگرام",
    tg_connected_badge: "🟢 متصل و آماده",
    tg_disconnected_badge: "🔴 متصل نیست",
    btn_tg_guide: "📘 راهنمای ساخت ربات",
    lbl_tg_send: "ارسال گزارش به تلگرام",
    lbl_tg_token: "توکن ربات تلگرام (Bot Token)",
    lbl_tg_chat: "شناسه عددی چت (Chat ID)",
    btn_test_tg: "📨 تست و ثبت اتصال تلگرام",
    btn_sim_sig: "🧪 تست شبیه‌سازی سیگنال",
    db_word: "دیتابیس",
    tg_word: "تلگرام",
    ex_word: "صرافی"
  },
  en: {
    dir: "ltr",
    flag: "🇺🇸",
    short: "EN",
    app_title: "SmartTrade 5M | AI Trading Assistant",
    lang_label: "Language:",
    gate_title: "🔐 Authentication & Access Control",
    gate_desc: "Access to this platform requires administrator approval. Please enter your User ID and Password:",
    gate_uid: "User ID:",
    gate_name: "Password:",
    gate_btn: "🔍 Verify Access / Request License",
    support_lbl: "Support Contact:",
    terms_title: "⚠️ Risk Disclosure & Terms of Use",
    terms_intro: "Please read and accept the following terms before entering the platform:",
    terms_1: "High Leverage Risk: Futures trading carries high risk of capital loss; past performance does not guarantee future results.",
    terms_2: "Full User Responsibility: All trading decisions, leverage, stop-loss, and auto-trading activation are solely your responsibility.",
    terms_3: "Dedicated Database & Security: Each user must connect their own private Google Apps Script database.",
    terms_4: "Exchange API Restriction: Never enable Withdrawal permissions when creating exchange API keys.",
    terms_chk: "I have read and accept all risks and terms above with full responsibility.",
    terms_btn: "✅ Accept Terms & Enter Platform",
    status_lbl: "📊 Status:",
    vix_lbl: "📉 Fear Index (VIX):",
    market_lbl: "🌐 Market:",
    calm_lbl: "⏳ Calm ETA:",
    all_news_btn: "📜 All News",
    news_link_btn: "🔗 Read News",
    news_calm_title: "🛡️ News Shield Active — {mkt} is calm with no news shocks",
    news_calm_desc: "No major news or urgent alerts recorded for this market; automated monitoring continues.",
    shield_normal: "🟢 Normal",
    shield_caution: "🟡 Caution",
    shield_danger: "🔴 High Turbulence",
    eta_stable: "Stable",
    eta_closed_fmt: "Closed ({d}d Holiday)",
    eta_holiday_fmt: "{h}h + {d}d Holiday",
    eta_hours_fmt: "~{h} hours",
    tab_market: "📊 Markets & Settings",
    tab_chart: "📈 Live Chart",
    tab_missed: "🔔 Missed Signals",
    tab_history: "📜 History & Excel",
    active_bal_lbl: "💰 Active Bal:",
    vault_bal_lbl: "🏦 Safe Vault:",
    sim_tag: "(Simulator)",
    no_api_tag: "(Exchange Disconnected)",
    edit_free: "Edit Unlocked",
    edit_locked: "Edit Locked",
    mode_trade: "🟢 Trade Mode",
    mode_explore: "🧭 Explore Mode",
    help_btn: "❓ Guide",
    mkt_btc: "₿ Bitcoin",
    mkt_gold: "🪙 Gold",
    mkt_sp500: "📈 S&P 500",
    mkt_usdjpy: "💱 USD/JPY",
    mkt_oil: "🛢️ Oil",
    trend_title: "Primary Trend",
    bullish: "Bullish",
    bearish: "Bearish",
    ema_ind_lbl: "EMA(100) Indicator",
    rsi_ind_lbl: "RSI(14) Indicator",
    sup_title: "🟢 Key Supports",
    sup_sub: "(Below Price)",
    res_title: "🔴 Key Resistances",
    res_sub: "(Above Price)",
    open_pos_title: "⚡ Active Open Positions",
    btn_start_trade: "🚀 Open / Start Trade",
    btn_close_pos: "🛑 Close Positions / Stop",
    active_count_fmt: "{n} Active",
    no_open_pos: "No active open positions at the moment.",
    th_row: "#",
    th_time: "Time",
    th_time_oc: "Time (Open / Close)",
    th_symbol: "Symbol",
    th_exec: "Execution",
    th_dir_tf: "Side / Lev / TF",
    th_dir_tf_rr: "Side / Lev / TF / R:R",
    th_margin: "Margin",
    th_entry_mrg: "Entry Margin",
    th_sug_mrg: "Suggested Margin",
    th_fee: "Fee",
    th_est: "Entry / SL / TP",
    th_pnl: "PnL",
    th_net_pnl: "Net PnL",
    th_returned: "Returned",
    th_active_bal: "Active Bal",
    th_vault: "Safe Vault",
    th_fund_if: "Margin (Init / Final)",
    th_result: "Result",
    settings_title: "⚙️ Market, Exchange & Vault Settings (Auto-Save)",
    lbl_acct_mode: "Account / Currency Mode",
    opt_paper: "☁️ Cloud Paper Simulator ($100)",
    opt_vst: "🧪 Exchange Demo (VST)",
    opt_usdt: "💵 Real Money (USDT)",
    lbl_mkt_select: "Market & Trading Mode",
    opt_auto5: "🌟 Smart 5-Market Portfolio",
    opt_btc: "₿ Bitcoin (BTC/USDT)",
    opt_gold: "🪙 Gold (GOLD / XAUT)",
    opt_oil: "🛢️ Crude Oil (WTI / OIL)",
    opt_sp500: "📈 US Stock Index (S&P 500)",
    opt_usdjpy: "💱 US Dollar / Yen (USD/JPY)",
    lbl_tf: "Analysis Timeframe",
    lbl_lev_single_fmt: "Single Leverage (Optimal: {opt}x | Max: {max}x)",
    lbl_lev_auto_fmt: "Auto Leverage ({mkt})",
    lbl_lev_locked5: "Single Leverage (Locked in 5-Market)",
    lbl_ema_fmt: "EMA Period (Optimal: {opt})",
    lbl_rsi_fmt: "RSI Period (Optimal: {opt})",
    lbl_atr_fmt: "ATR Stop-Loss Mult (Optimal: {opt})",
    test_badge: "🚨 Warning: Test Mode Active",
    lbl_alloc_mode: "Position Sizing Method",
    opt_alloc_smart: "Smart Dynamic Strategy Sizing",
    opt_alloc_pct: "Percentage of Active Balance (%)",
    opt_alloc_fix: "Fixed Dollar Amount ($)",
    opt_alloc_all: "Full Exchange Balance (All-In)",
    lbl_alloc_pct: "Capital Percentage (%)",
    lbl_alloc_fix: "Fixed Amount per Trade ($) — ~20% Base Capital",
    lbl_vault_mode: "Profit Safe Vault (In-Exchange)",
    opt_vault_on: "Active (Accounting Profit Lock)",
    opt_vault_off: "Inactive (Compound)",
    lbl_base_cap: "Vault Base Capital ($)",
    lbl_vault_pct: "Profit Share to Vault (%)",
    lbl_auto_trade: "Auto Trading",
    opt_auto_off: "OFF (Manual)",
    opt_auto_on: "ON (Auto Execute)",
    api_box_title: "🔑 Exchange Selection & API Keys",
    api_not_set: "🔴 Not Configured",
    api_ok: "🟢 Connected & Protected",
    ip_status_lbl: "🌍 Your Current IP:",
    ip_allowed: "Allowed",
    ip_blocked: "Restricted / Blocked IP!",
    ex_5mkt_ok: "✅ Full Support for All 5 Markets",
    ex_5mkt_part: "⚠️ Crypto & Gold Only (No Oil, S&P500, USD/JPY)",
    lbl_ex_select: "Select Trading Exchange",
    opt_ex_bingx: "BingX Exchange — Full 5-Market Support + VST Demo (Non-IR VPN Required)",
    opt_ex_coinex: "CoinEx Exchange — Crypto & Gold Only (No Oil, S&P500, USD/JPY)",
    opt_ex_mexc: "MEXC Exchange — Crypto & Gold Only (Strict IP & KYC Rules)",
    opt_ex_paper: "Cloud Paper Simulator ($100 Virtual) — Practice Without Exchange, API or VPN",
    lbl_api_key: "Exchange API Key",
    lbl_api_sec: "Exchange Secret Key",
    btn_reg_api: "🔐 Verify Exchange Rules, IP & Save API",
    terms_accepted_lbl: "Terms & Conditions Accepted",
    about_btn: "👨‍💻 About Architect & App Info",
    sys_settings_btn: "⚙️ System Settings & Status",
    chart_title: "📈 Price Chart",
    chk_live: "Live Price",
    chk_ema: "EMA Line",
    chk_sup: "Supports",
    chk_res: "Resistances",
    chk_rsi: "RSI Panel",
    chart_locked: "Chart Locked",
    chart_unlocked: "Chart Unlocked",
    chart_reset: "⟲ Reset",
    chart_hint: "👆 Click or tap any Candle or Support/Resistance line to inspect full details (pinch or drag to zoom & pan).",
    bt_title: "🧪 Comprehensive Backtest Lab",
    bt_basis_manual: "🖐️ Manual Basis (Differs from Auto)",
    bt_basis_auto5: "🤖 Auto Basis (5-Market)",
    bt_basis_auto1: "🤖 Auto Basis (Single)",
    bt_init_cap: "💰 Initial Capital ($):",
    bt_risky_on: "Risky Dir: ON",
    bt_risky_off: "Risky Dir: OFF",
    bt_run_btn: "▶️ Run Backtest on Current Settings",
    bt_trades_lbl: "📊 Trades:",
    bt_wr_lbl: "🎯 Win Rate:",
    bt_ret_lbl: "📈 Total Return:",
    bt_src_lbl: "📡 Candle Data Sources:",
    missed_title: "🔔 Missed Signals & Safe Vault Status",
    filter_all_mkts: "🌐 All Markets",
    del_sel_btn: "🗑️ Delete Selected",
    no_missed_msg: "No missed signals recorded for this filter.",
    audit_title: "📊 5-Market Strategy Win-Rate Audit (vs 70.2% Benchmark)",
    audit_ok: "✅ Aligned with Backtest",
    audit_warn: "⚠️ Strategy Review Alert",
    hist_title: "📜 Complete Trade History & Safe Vault Report",
    excel_btn: "📥 Excel",
    no_trades_msg: "No trades recorded yet.",
    exec_manual: "🖐️ Manual",
    exec_auto: "🤖 Auto",
    close_btn: "Close",
    modal_start_title: "🚀 Confirm Parameters & Start Trade",
    modal_start_btn: "✅ Confirm & Start Trade",
    modal_close_title: "Auto-Stop & Close Open Positions Center",
    modal_close_sub: "Select positions to settle at live market price",
    modal_close_btn: "🛑 Close Selected Positions",
    modal_sys_title: "⚙️ System Settings & Status",
    sys_alert_sec: "🔔 Alert, Vibration & Phone Wake Settings",
    sys_sound_lbl: "Browser Alert & Vibration",
    sys_miss_lbl: "Missed Opportunity Alert",
    opt_on_sound: "ON (Alert Sound & Vibration)",
    opt_on_miss: "ON (Notify Opportunities)",
    opt_off: "OFF",
    btn_wake_test: "🔔 Test Phone Wake-Up (10s)",
    sys_tz_sec: "🕒 Timezone & Display Calendar Settings (UI Only)",
    sys_tz_lbl: "Display Timezone",
    sys_cal_lbl: "Calendar Format (Display & Excel)",
    tz_utc: "🌐 System UTC Time (UTC)",
    tz_tehran: "🇮🇷 Tehran (Iran — +03:30)",
    tz_dubai: "🇦🇪 Dubai (UAE — +04:00)",
    tz_istanbul: "🇹🇷 Istanbul (Turkey — +03:00)",
    tz_london: "🇬🇧 London (UK — GMT/BST)",
    tz_berlin: "🇩🇪 Frankfurt / Amsterdam (EU)",
    tz_ny: "🇺🇸 New York (US Market — EST)",
    tz_tokyo: "🇯🇵 Tokyo (Japan — +09:00)",
    cal_greg_btn: "📅 Gregorian Calendar",
    cal_jalali_btn: "📅 Persian (Jalali) Calendar",
    sys_db_sec: "🗄️ Dedicated Database Connection",
    db_connected_badge: "🟢 Connected to Private DB",
    db_disconnected_badge: "🔴 Not Connected",
    btn_auto_google: "🔐 Auto-Create & Connect Google Sheet",
    lbl_webapp_url: "Dedicated Database Web App URL:",
    btn_connect_db: "🔗 Connect & Save",
    btn_connected_db: "✓ Connected & Saved",
    chk_db_notif: "Sound & vibration alert on database disconnect/reconnect",
    active_word: "Active",
    inactive_word: "Inactive",
    sys_tg_sec: "📨 Telegram Reporter Bot Connection",
    tg_connected_badge: "🟢 Connected & Ready",
    tg_disconnected_badge: "🔴 Not Connected",
    btn_tg_guide: "📘 Bot Setup Guide",
    lbl_tg_send: "Send Reports to Telegram",
    lbl_tg_token: "Telegram Bot Token",
    lbl_tg_chat: "Telegram Chat ID",
    btn_test_tg: "📨 Test & Save Telegram",
    btn_sim_sig: "🧪 Test Simulated Signal",
    db_word: "Database",
    tg_word: "Telegram",
    ex_word: "Exchange"
  }
};

let ACTIVE_LANG_CODE = "fa";
let ACTIVE_LANG_DICT = new Object();

function loadLanguageIntoActiveStore(langCode) {
  const code = (langCode === "en") ? "en" : "fa";
  ACTIVE_LANG_DICT = new Object();
  ACTIVE_LANG_CODE = code;
  const src = LANG_DB[code] || LANG_DB.fa;
  Object.keys(src).forEach(k => { ACTIVE_LANG_DICT[k] = src[k]; });
}

function getCurrentUiLang() {
  const saved = localStorage.getItem("t5_ui_lang") || "fa";
  return (saved === "en") ? "en" : "fa";
}

function L(key, vars) {
  const cur = getCurrentUiLang();
  if (ACTIVE_LANG_CODE !== cur || !ACTIVE_LANG_DICT[key]) {
    loadLanguageIntoActiveStore(cur);
  }
  let str = ACTIVE_LANG_DICT[key] !== undefined ? ACTIVE_LANG_DICT[key] : (LANG_DB.fa[key] || key);
  if (vars && typeof vars === "object") {
    Object.keys(vars).forEach(k => {
      str = str.split("{" + k + "}").join(String(vars[k]));
    });
  }
  return str;
}

function alignAllSelectsByMajority(rootEl) {
  const scope = rootEl || document;
  const rtlRe = /[\u0600-\u06FF]/;
  scope.querySelectorAll("select").forEach(sel => {
    if (sel.id === "gate-lang-select") {
      sel.style.direction = "ltr";
      sel.style.textAlign = "left";
      return;
    }
    const opts = Array.from(sel.options || new Array());
    if (!opts.length) return;
    let rtlCnt = 0;
    opts.forEach(o => { if (rtlRe.test(String(o.textContent || ""))) rtlCnt++; });
    const isRtl = (rtlCnt / opts.length) > 0.5;
    const d = isRtl ? "rtl" : "ltr";
    const al = isRtl ? "right" : "left";
    sel.style.direction = d;
    sel.style.textAlign = al;
    opts.forEach(o => { o.style.direction = d; o.style.textAlign = al; });
  });
}

let CACHED_FA_HELP_HTML = "";
let CACHED_FA_ABOUT_HTML = "";
let CACHED_FA_TG_GUIDE_HTML = "";

function applyUiLanguage(langCode, persistToDb) {
  const code = (langCode === "en") ? "en" : "fa";
  localStorage.setItem("t5_ui_lang", code);

  // ۱. پاکسازی کامل مقادیر زبان قبلی از مخزن فعال و بارگذاری زبان جدید
  ACTIVE_LANG_DICT = new Object();
  loadLanguageIntoActiveStore(code);
  const cfg = ACTIVE_LANG_DICT;

  document.documentElement.lang = code;
  document.documentElement.dir = cfg.dir;
  document.title = L("app_title");

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if (k) el.textContent = L(k);
  });

  const expBtn = document.getElementById("btn-explore-mode");
  if (expBtn) {
    const isExpNow = (typeof isExploreMode !== "undefined" && isExploreMode);
    expBtn.innerHTML = isExpNow ? L("mode_explore") : L("mode_trade");
  }

  const gateSel = document.getElementById("gate-lang-select");
  if (gateSel && gateSel.value !== code) gateSel.value = code;

  const topLangBtn = document.getElementById("btn-ui-lang-switch");
  if (topLangBtn) {
    topLangBtn.innerHTML = `<span>${cfg.flag}</span><span style="font-size:10px;">${cfg.short}</span>`;
  }

  // ۲. تغییر خودکار پیش‌فرض تقویم و ساعت بر اساس زبان انتخابی (فارسی: شمسی + تهران | انگلیسی: میلادی + UTC)
  if (persistToDb || localStorage.getItem("t5_user_manual_time_pref") !== "1") {
    localStorage.removeItem("t5_user_manual_time_pref");
    if (code === "en") {
      localStorage.setItem("t5_display_cal", "GREG");
      localStorage.setItem("t5_display_tz", "UTC");
    } else {
      localStorage.setItem("t5_display_cal", "JALALI");
      localStorage.setItem("t5_display_tz", "Asia/Tehran");
    }
    if (typeof initDisplayTimePrefsUI === "function") initDisplayTimePrefsUI();
    if (typeof refreshAllVisibleTimes === "function") refreshAllVisibleTimes();
  }

  alignAllSelectsByMajority(document);
  localizeModalAndHelpPanels(code);
  if (typeof initDbConnNotifUI === "function") initDbConnNotifUI();
  if (typeof applyChartLockUI === "function") applyChartLockUI();
  if (typeof syncNumericDisplayDigits === "function") syncNumericDisplayDigits();

  if (persistToDb && typeof triggerAutoSave === "function") {
    triggerAutoSave(true);
  }
}

function localizeModalAndHelpPanels(code) {
  const hp = document.getElementById("help-panel");
  if (hp) {
    if (!CACHED_FA_HELP_HTML) CACHED_FA_HELP_HTML = hp.innerHTML;
    if (code === "fa") {
      hp.innerHTML = CACHED_FA_HELP_HTML;
      hp.dataset.enReady = "0";
      return;
    }
  }
  const abModal = document.getElementById("about-modal");
  if (abModal) {
    if (!CACHED_FA_ABOUT_HTML) CACHED_FA_ABOUT_HTML = abModal.innerHTML;
    if (code === "fa") {
      abModal.innerHTML = CACHED_FA_ABOUT_HTML;
      abModal.dataset.enReady = "0";
      return;
    }
  }
  const tgPanel = document.getElementById("tg-guide-panel");
  if (tgPanel) {
    if (!CACHED_FA_TG_GUIDE_HTML) CACHED_FA_TG_GUIDE_HTML = tgPanel.innerHTML;
    if (code === "fa") {
      tgPanel.innerHTML = CACHED_FA_TG_GUIDE_HTML;
      tgPanel.dataset.enReady = "0";
      return;
    }
  }
  if (code !== "en") return;
  if (hp && hp.dataset.enReady !== "1") {
    hp.dataset.enReady = "1";
    hp.innerHTML =
      "<div style='display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; border-bottom:1px solid #334155; padding-bottom:6px;'>" +
        "<b style='color:#fbbf24; font-size:13px;'>📘 Comprehensive Guide: 5-Market Strategy, Cloud Schedule & Security Rules</b>" +
        "<button type='button' onclick='toggleHelp()' style='background:#ef4444; color:white; border:none; border-radius:4px; padding:2px 8px; cursor:pointer;'>Close</button>" +
      "</div>" +
      "<div style='margin-bottom:8px;'>" +
        "<b>1. Automated Cloud Engine Schedule (Cloudflare Workers 24/7):</b><br>" +
        "• <b>Every 3 Minutes:</b> Live price sync, SL/TP monitoring, 50% partial profit-taking, trailing stop, market-specific news scanner, VIX fear index, and dynamic <b>WTI Oil Production Floor</b> calculation.<br>" +
        "• <b>Every 5 New Trades & 1st of Each Month:</b> Independent win-rate audit of the 5-Market Strategy against the 2020–Present benchmark (<b>161 baseline trades at 70.2% win rate</b>) with automatic dashboard & Telegram reports.<br>" +
        "• <b>Every 6 Hours:</b> Automated monitoring of exchange compliance rules, restricted IP countries, and non-KYC deposit/withdrawal limits." +
      "</div>" +
      "<div style='margin-bottom:8px; overflow-x:auto;'>" +
        "<b>2. Standard 5-Market Strategy Matrix (Timeframes, Leverage & Entry Rules):</b>" +
        "<table style='width:100%; border-collapse:collapse; font-size:11px; margin-top:4px; background:#1e293b;'>" +
          "<thead><tr style='background:#0284c7; color:white;'><th>Parameter</th><th>₿ BTC</th><th>🪙 GOLD</th><th>🛢️ OIL</th><th>📈 S&amp;P 500</th><th>💱 USD/JPY</th></tr></thead>" +
          "<tbody>" +
            "<tr><td><b>Standard Timeframe</b></td><td style='color:#4ade80;'><b>4h</b> (Green)</td><td style='color:#4ade80;'><b>1d</b> (Green)</td><td style='color:#4ade80;'><b>1d</b> (Green)</td><td style='color:#4ade80;'><b>1d</b> (Green)</td><td style='color:#4ade80;'><b>1d</b> (Green)</td></tr>" +
            "<tr><td><b>Auto Leverage</b></td><td style='color:#4ade80;'>2x to 4x</td><td style='color:#4ade80;'>4x / 3x</td><td style='color:#4ade80;'>3x ($64 Floor)</td><td style='color:#4ade80;'>4x / 3x</td><td style='color:#4ade80;'>5x</td></tr>" +
            "<tr><td><b>Allowed Direction</b></td><td>LONG Only</td><td>LONG / SHORT</td><td>LONG / SHORT</td><td>LONG / SHORT</td><td>LONG Only</td></tr>" +
            "<tr><td><b>Position Sizing</b></td><td colspan='5' style='color:#4ade80;'>Dynamic <b>8% to 44%</b> of active balance with a strict <b>4.2% max risk cap</b> per trade</td></tr>" +
          "</tbody>" +
        "</table>" +
      "</div>" +
      "<ul style='margin:0; padding-left:18px; line-height:1.85;'>" +
        "<li><b>3. Exchange Selection & IP Security:</b> <b>BingX</b> is the only supported exchange offering all 5 markets (both real USDT and virtual VST), but strictly blocks IPs from <b>Iran, US, Canada, China, and Hong Kong</b>. Always connect via a static VPN in an allowed country (such as Germany or the Netherlands).</li>" +
        "<li><b>4. Virtual Safe Vault Inside Exchange:</b> 10% of winning trade profits are locked in the bot's accounting vault without any external transfer, protecting profits from future market risk.</li>" +
        "<li><b>5. Instant Phone Wake-Up in Deep Sleep (Web Push):</b> Open <b>⚙️ System Settings & Status</b> and tap <b>🔔 Test Phone Wake-Up (10s)</b>, then lock your screen immediately so a real cloud push notification wakes your phone after 10 seconds.</li>" +
        "<li><b>6. Dual-Mode Toggle («🟢 Trade Mode» vs. «🧭 Explore Mode»):</b> In <b>Trade Mode</b>, every setting change is saved and synced across all your devices. Switching to <b>🧭 Explore Mode</b> pauses database syncing so you can freely test markets, timeframes, charts, news, and parameter sensitivities without affecting live trades; returning to <b>🟢 Trade Mode</b> automatically restores your active trading settings.</li>" +
        "<li><b>7. Direction Rules (<code>LONG / SHORT</code>) & Auto SL/TP Optimization:</b> In the Smart 5-Market Portfolio, historically unprofitable directions (shorting BTC and USD/JPY) are blocked for capital safety; however, in <b>Manual Mode and the Backtest Lab</b> both <b>LONG</b> and <b>SHORT</b> are open across all 5 markets, with historically risky directions flagged with <b>⚠️</b>. Duplicate signals are prevented until an active position closes, while breakeven/trailing SL and TP optimization run continuously.</li>" +
        "<li><b>8. Quick Reset to Optimal Market Defaults:</b> To quickly restore all analytical parameters (Timeframe, EMA, RSI, ATR multiplier, and Leverage) to any market's optimal baseline, simply switch to another market in <b>Market & Trading Mode</b> and switch back.</li>" +
        "<li><b>9. Parameter Color Zones & Scientific Manual Ranges:</b>" +
          "<br>• <span style='color:#4ade80; font-weight:bold;'>🟢 Green Box (Optimal Statistical Zone 2020–2026):</span> Represents validated peak settings; includes <b>EMA</b> within <code>±10%</code> of optimal, <b>RSI</b> within <code>±1</code> unit, <b>ATR Multiplier</b> within <code>±12%</code>, <b>Leverage</b> at or below standard market leverage, and <b>Position Size</b> up to <code>44%</code>." +
          "<br>• <span style='color:#fb923c; font-weight:bold;'>🟠 Orange Box (Moderate Deviation / Caution):</span> <b>EMA</b> deviation of <code>10%–35%</code>, <b>RSI</b> deviation of <code>2–3</code> units, <b>ATR</b> deviation of <code>12%–35%</code>, or borderline timeframes." +
          "<br>• <span style='color:#f87171; font-weight:bold;'>🔴 Red Box (High-Risk Zone with Safety Clamp):</span> <b>EMA</b> and <b>ATR</b> deviation of <code>35%–55%</code> and <b>RSI</b> deviation of <code>4–6</code> units; to prevent severe drawdowns, inputs beyond <code>±55%</code> (or <code>±6</code> RSI units) are automatically clamped at the safe boundary.</li>" +
      "</ul>";
  }

  if (abModal && abModal.dataset.enReady !== "1") {
    abModal.dataset.enReady = "1";
    const h3 = abModal.querySelector("h3");
    const clsB = abModal.querySelector("button");
    const ps = abModal.querySelectorAll("p");
    const links = abModal.querySelectorAll("a");
    if (h3) h3.textContent = "👨‍💻 About AKTari Quant Lab & SmartTrade 5M";
    if (clsB) clsB.textContent = "Close";
    if (ps[0]) ps[0].innerHTML = "This multi-market monitoring, analysis, and automated execution platform covering 5 major global asset classes (Crypto, Gold, Crude Oil, S&P 500, and USD/JPY) was architected and engineered by <b style='color:#fbbf24;'>AKTari Quant Lab</b> powered by <b style='color:#38bdf8;'>Artificial Intelligence</b>.";
    if (ps[1]) ps[1].textContent = "Its core mission is combining statistically validated multi-market strategies with an AI News & VIX Fear Shield, dynamic anti-shock position sizing, and Safe Vault profit protection for long-term sustainability.";
    if (links[0]) links[0].textContent = "📨 Telegram Support: @AKTari_Quant_Support_bot";
    if (links[1]) links[1].textContent = "✉️ Email: aktari.quantlab@gmail.com";
  }

  if (tgPanel && tgPanel.dataset.enReady !== "1") {
    tgPanel.dataset.enReady = "1";
    tgPanel.innerHTML =
      "<div style='display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; border-bottom:1px solid #334155; padding-bottom:4px;'>" +
        "<b style='color:#38bdf8; font-size:12px;'>🤖 Step-by-Step Guide: Creating Your Telegram Bot & Getting Token / Chat ID</b>" +
        "<button type='button' onclick='toggleTgGuide()' style='background:#ef4444; color:white; border:none; border-radius:4px; padding:2px 8px; cursor:pointer; font-size:10.5px;'>Close</button>" +
      "</div>" +
      "<ol style='margin:0; padding-left:18px; line-height:1.85; font-size:11.5px;'>" +
        "<li><b>Step 1 (Create Bot & Get Bot Token):</b> Open Telegram, search for the verified <code>@BotFather</code> account, and tap <b>Start</b>.</li>" +
        "<li>Send the command <code>/newbot</code>, then enter a display name for your bot (e.g. <code>My Trade Alert</code>).</li>" +
        "<li>Next, choose a unique username ending in <code>bot</code> (e.g. <code>AliTrade2026_bot</code>). BotFather will immediately send a long API token (such as <code>7123456789:AAH...</code>). Copy and paste it into the <b>Telegram Bot Token</b> field.</li>" +
        "<li><b>Step 2 (Activate Your Bot):</b> In that same BotFather message, tap your bot's link (<code>t.me/YourBotName</code>) and tap <b>Start</b> inside your new bot chat (Telegram blocks messages until you press Start).</li>" +
        "<li><b>Step 3 (Get Your Numeric Chat ID):</b> Search for <code>@userinfobot</code> in Telegram and tap <b>Start</b>; it will immediately display your numeric <b>Id</b> (e.g. <code>123456789</code>). Copy and paste it into the <b>Telegram Chat ID</b> field.</li>" +
        "<li><b>Step 4 (Test Connection):</b> Set <b>Send Reports to Telegram</b> to <b>Active</b> and tap <b>📨 Test & Save Telegram</b> to receive a confirmation message.</li>" +
      "</ol>";
  }
}

function translateModalTextEn(htmlStr) {
  if (getCurrentUiLang() !== "en" || !htmlStr) return htmlStr;
  const pairs = [
    ["این بازار هم‌اکنون در سبد هوشمند ۵ بازاری فعال است!", "This market is already active inside the Smart 5-Market Portfolio!"],
    ["بازار انتخابی شما", "Your selected market"],
    ["به صورت اتوماتیک جزئی از", "is already managed automatically as part of"],
    ["معاملات ۵ بازاری", "the 5-Market Portfolio"],
    ["است که از قبل باز و فعال می‌باشد؛ بنابراین هیچ اقدام جدیدی برای شروع مجدد آن انجام نشد.", "which is currently active; no duplicate start action was triggered."],
    ["سبد / بازار انتخابی:", "Selected Portfolio / Market:"],
    ["صرافی / حساب:", "Exchange / Account:"],
    ["حالت اجرا:", "Execution Mode:"],
    ["ترید خودکار هوشمند", "Smart Automated Trading"],
    ["کل ۵ بازار", "All 5 Markets"],
    ["فقط بازار انتخابی", "Selected Market Only"],
    ["تایم‌فریم و اهرم:", "Timeframe & Leverage:"],
    ["استاندارد ۵ بازاری (BTC: 4h | سایر: 1d | اهرم 2x–5x)", "5-Market Standard (BTC: 4h | Others: 1d | Lev 2x–5x)"],
    ["نحوه ورود سرمایه:", "Position Sizing:"],
    ["صندوق امن حفظ سود:", "Safe Profit Vault:"],
    ["فعال (", "Active ("],
    ["٪ از سود)", "% of profit)"],
    ["غیرفعال", "Inactive"],
    ["حالت ترید دستی", "Manual Trade Mode"],
    ["سیگنال‌های مقرون‌به‌صرفه بر اساس قیمت لحظه‌ای:", "Profitable signals based on live market price:"],
    ["در حال حاضر هیچ پوزیشن پیشنهادی که با استراتژی این برنامه از نظر قیمتی و نسبت سود به زیان در این بازار مقرون‌به‌صرفه باشد، وجود ندارد.", "No pending signal currently meets the price and Risk:Reward criteria for profitable entry in this market."],
    ["ورود / ‏SL / ‏TP:", "Entry / SL / TP:"],
    ["ورود / SL / TP:", "Entry / SL / TP:"],
    ["زمان شکار:", "Signal Entry:"],
    ["سرمایه اولیه:", "Initial Margin:"],
    ["کارمزد:", "Fee:"],
    ["سود/زیان لحظه‌ای (با کسر کارمزد):", "Live Net PnL (After Fees):"],
    ["مبلغ نهایی لحظه‌ای:", "Live Final Value:"],
    ["سبد هوشمند ۵ بازاری", "Smart 5-Market Portfolio"],
    ["روشن (در حال پایش)", "ON (Monitoring)"],
    ["خاموش (متوقف)", "OFF (Stopped)"],
    ["در حال حاضر پوزیشن باز در انتظار برای سبد ۵ بازاری وجود ندارد.", "No open positions currently active for the 5-Market Portfolio."],
    ["معاملات خودکار تک‌بازار (تفکیک بازارها)", "Single-Market Auto Trading (Per Asset)"],
    ["روشن (خودکار تکی)", "ON (Single Auto)"],
    ["پوزیشن بازی در انتظار نیست.", "No open positions waiting."],
    ["پوزیشن‌های بازشده توسط کاربر (حالت دستی)", "User-Opened Positions (Manual Mode)"],
    ["در حال حاضر هیچ معامله خودکار فعالی یا پوزیشن بازی برای مدیریت وجود ندارد.", "No active automated strategy or open positions to manage right now."],
    ["پوزیشن برای بستن انتخاب شده", "position(s) selected to close"],
    ["پوزیشن انتخاب شده", "position(s) selected"],
    ["سیگنال‌های در انتظار (اعلان‌های از دست رفته) آماده باز شدن فوری:", "Pending signals (missed alerts) ready for instant entry:"],
    ["امتیاز:", "Score:"],
    ["بازار انتخابی شما", "Your selected market"],
    ["در حال حاضر پوزیشن باز در انتظار برای سبد ۵ بازاری وجود ندارد.", "No open positions currently active for the 5-Market Portfolio."]
  ];
  let out = String(htmlStr);
  pairs.forEach(([fa, en]) => { out = out.split(fa).join(en); });
  return out;
}

document.addEventListener("DOMContentLoaded", () => {
  const hpInit = document.getElementById("help-panel");
  if (hpInit && !CACHED_FA_HELP_HTML) CACHED_FA_HELP_HTML = hpInit.innerHTML;
  const abInit = document.getElementById("about-modal");
  if (abInit && !CACHED_FA_ABOUT_HTML) CACHED_FA_ABOUT_HTML = abInit.innerHTML;
  const tgInit = document.getElementById("tg-guide-panel");
  if (tgInit && !CACHED_FA_TG_GUIDE_HTML) CACHED_FA_TG_GUIDE_HTML = tgInit.innerHTML;
});

loadLanguageIntoActiveStore(getCurrentUiLang());
