/* ==========================================================================
   ZX Launcher — Animated Showcase Controller (ES Module)
   Pure Vanilla JS • Zero Dependencies • Smooth Material 3 Expressive Motion
   ========================================================================== */

import { renderQrSvg, MAX_QR_UTF8_BYTES } from "./qr.js";

const I18N = {
  th: {
    skip_link: "ข้ามไปยังเนื้อหาหลัก",
    nav_aria: "การนำทางหลัก",
    nav_menu_aria: "เปิดเมนูนำทาง",
    nav_overview: "ภาพรวม",
    nav_features: "ฟีเจอร์",
    nav_widgets: "13 วิดเจ็ต",
    nav_studio: "สตูดิโอพรีเซต",
    nav_privacy: "ความเป็นส่วนตัว",
    nav_guide: "คู่มือติดตั้ง",
    nav_download: "ดาวน์โหลด",
    lang_switch_aria: "สลับภาษาเป็นอังกฤษ",
    theme_btn_aria: "ปรับแต่งธีม Material You",
    theme_title: "ธีม Material You",
    btn_close: "ปิด",
    theme_mode_label: "โหมดหน้าจอ",
    theme_system: "ระบบ",
    theme_light: "สว่าง",
    theme_dark: "มืด",
    theme_seed_label: "ชุดสี Dynamic Color",
    seed_sky: "Sky Blue",
    seed_emerald: "Emerald Mist",
    seed_amber: "Sunset Amber",
    seed_sakura: "Sakura Coral",
    cta_download_short: "ดาวน์โหลด APK",
    hero_title: "หน้าจอหลัก Android ที่สวย ลื่น และใส่ใจทุกจังหวะ",
    hero_desc: "ZX Launcher v16.7.3 ผสานจุดแข็งเต็มรูปแบบของ Lawnchair 16 และ AOSP Launcher3 (ตารางไอคอนยืดหยุ่น จอพับ Icon Packs ฟอนต์กำหนดเอง Smartspace ผู้ให้บริการค้นหากว่า 20 ราย และ Gestures) เข้ากับความสามารถเฉพาะของ ZX Launcher ทั้ง Material 3 Expressive, Edge Glow, Glass & Blur (Liquid Glass), 13 วิดเจ็ตในตัว 5 สไตล์พื้นผิว, Focus Session, Smart Routines 2.0, Command Palette 2.0, Notification Digest และ Preset Recipes QR",
    cta_download: "ดาวน์โหลด v16.7.3 APK",
    cta_studio: "ลอง Preset Studio",
    cta_explore: "สำรวจฟีเจอร์เด่น",
    cta_github: "ซอร์สโค้ด GitHub",
    chip_version: "v16.7.3 Pre-release",
    chip_android: "Android 8.0+ (API 26+)",
    chip_widgets: "13 วิดเจ็ตในตัว",
    phone_aria: "ภาพตัวอย่างหน้าจอหลัก ZX Launcher พร้อมแสงขอบจอ Edge Glow และ ZX Smart Stack",
    phone_search_hint: "ค้นหาแอป • คำนวณ • แปลงหน่วย",
    phone_hint: "ดีไซน์หน้าจอหลักพร้อม Edge Glow & Smart Stack อัตโนมัติ",
    btn_pause_motion: "หยุดแอนิเมชัน",
    btn_play_motion: "เล่นแอนิเมชัน",
    feat_eyebrow: "ความสามารถครบชุด • ฐานเดิม + ZX",
    feat_title: "รวมฟีเจอร์จาก Lawnchair 16, AOSP Launcher3 และ ZX Launcher ไว้ครบในที่เดียว",
    feat_subtitle: "ทั้งความสามารถหลักของระบบเดิมอย่างตารางไอคอน จอพับ Icon Packs ฟอนต์ Smartspace ค้นหา 20+ รายการ และ Gestures ผสานกับดีไซน์ Material 3 Expressive และเครื่องมือเฉพาะของ ZX Launcher",
    feat_filter_aria: "กรองหมวดหมู่ฟีเจอร์",
    ff_all: "ทั้งหมด (10)",
    ff_home: "หน้าจอและดีไซน์",
    ff_search: "ค้นหาและท่าทาง",
    ff_wellbeing: "เครื่องมือและสุขภาพ",
    ff_system: "ความปลอดภัยและระบบ",
    f1_title: "หน้าจอหลัก ตารางไอคอน และ Dock",
    f1_desc: "ปรับตารางหน้าโฮมและรองรับจอพับ (Folded/Unfolded), Dock หลายแถว/หลายหน้าปรับพื้นหลังและมุมโค้งได้, วิดเจ็ตซ้อนทับ/ยืดขยายอิสระ, โฟลเดอร์ปรับทรงได้พร้อม Cover Mode, ล็อกผังหน้าจอ, Auto-Pack และรวมโฟลเดอร์อัตโนมัติ",
    f2_title: "ไอคอน รูปทรง ฟอนต์ และธีมสีระบบ",
    f2_desc: "รองรับ Icon Packs ภายนอก, Themed Icons จัดลำดับความสำคัญได้ (รองรับย้อนหลัง Android 12L ลงมา), ปรับรูปทรงไอคอน/มุมโค้ง, เปลี่ยนฟอนต์หัวข้อ/เนื้อหา/หน้าโฮม, จุดแจ้งเตือน (Notification Dots) และ Material You Dynamic Color",
    f3_title: "ลิ้นชักแอป โฟลเดอร์ และแท็บหมวดหมู่",
    f3_desc: "ปรับคอลัมน์ ความสูงแถว ความโปร่งใส จำตำแหน่งเลื่อนและแถบสกรอลล์, แนะนำแอป (App Predictions), สร้างโฟลเดอร์ในลิ้นชักแอป พร้อม Custom Tabs บน/ล่าง, จัดหมวดอัตโนมัติ, Uncategorized Queue และล้างแอปที่ถอนการติดตั้ง",
    f4_title: "Smartspace (At a Glance) & ทางลัดแอป",
    f4_desc: "Smartspace ในตัวแสดงวันที่ เวลา ปฏิทิน แบตเตอรี่ เพลงที่กำลังเล่น และไฟฉาย พร้อมรองรับ Smartspacer เต็มรูปแบบ, ฟีดปัดซ้ายหน้าแรก และเมนู App Shortcuts / Launcher Popup แบบสปริง",
    f5_title: "ค้นหาครอบจักรวาล & Command Palette",
    f5_desc: "แถบค้นหา Dock (QSB) เลือกได้กว่า 20 ผู้ให้บริการ (Google, DuckDuckGo, Brave, Firefox, Kagi, Sesame, Pixel Search ฯลฯ) ค้นหาในเครื่อง (แอป รายชื่อ ไฟล์ ตั้งค่า เครื่องคิดเลข) เสริมด้วย ZX Command Palette คำนวณส่วนลด หารบิล EN/TH และแปลงสกุลเงินออฟไลน์",
    f6_title: "ท่าทางสั่งงานและเขย่าเครื่อง",
    f6_desc: "ตั้งค่าท่าทางบนหน้าโฮมครบครัน ทั้งแตะสองครั้ง (Double Tap), ปัดขึ้น/ลง 1 และ 2 นิ้ว, แตะปุ่มโฮม และ Shake to Action เพื่อล็อกจอ ดึงแจ้งเตือน เปิด Quick Settings, ไฟฉาย, กล้อง, Command Palette หรือ Panic Lock",
    f7_title: "Edge Glow, Glass & Blur & สปริงโมชัน",
    f7_desc: "แสงขอบจอโค้งตามมุมฮาร์ดแวร์ 4 ด้าน (3 สไตล์หลัก), Glass & Blur ทั่วทั้งลอนเชอร์ (Standard / Liquid Glass, เกรนพื้นผิว และ fallback Live Wallpaper ผ่าน Shizuku), One-Tap Preset Modes และแอนิเมชันสปริง 90/120Hz จาก ZXMotionSpecs",
    f8_title: "Mindful Launch, โฟกัส & Smart Routines",
    f8_desc: "พักหายใจ 3–10 วิก่อนเปิดแอปที่ดึงดูดความสนใจพร้อมสิทธิ์ผ่าน 5/15 นาที, กราฟเวลาใช้งาน 7 วัน (Weekly Insights), โควต้ารายวัน, Focus Mode และ ZX Smart Routines สลับโหมดอัตโนมัติตามเวลา ชาร์จแบต หรือแบตต่ำ",
    f9_title: "แถบข้าง, Smart App Vault & Quick Tiles",
    f9_desc: "Edge Sidebar & Quick Launch Pad, Smart App Vault (คลิปบอร์ด โน้ต Snippets ล็อกลายนิ้วมือ เว็บแอปปักหมุด และ Offline QR), RAM & Storage Booster แบบ On-Demand, ไทล์ Caffeine/Focus/Vault/RAM และ Smart Battery Saver (<20%)",
    f10_title: "ความปลอดภัย, .zxbackup & อัปเดตยืนยันตัวตน",
    f10_desc: "Protected Apps Hub รวม App Lock, Hidden Space + Decoy PIN และ Notification Vault (AES-256-GCM), Permission Audit, Panic Lock, สำรองข้อมูลเข้ารหัส .zxbackup พร้อม Layout Profiles, Auto-Backup 3 ชุด, Crash Catcher และอัปเดต GitHub ตรวจลายเซ็น SHA-256",
    wid_eyebrow: "ชุดวิดเจ็ตในตัว",
    wid_title: "13 วิดเจ็ตสไตล์ Material You",
    wid_subtitle: "ปรับความโปร่งใสตามระบบของแอป รองรับ TalkBack และสลับโหมดอัปเดตเฉพาะตอนเปิดจอเมื่อแบตเตอรี่ต่ำ",
    wid_new_badge: "อัปเกรดใน v16.7.0 • Material 3 + 8 การ์ด",
    wid_stack_desc: "รวม 8 การ์ดไว้ในวิดเจ็ตเดียว ทั้ง Glance, Now Playing, Battery, Screen Time, Calendar, Quick Note, Habit & Countdown และ Focus Timer พร้อม 5 สไตล์พื้นผิว Material 3 เลือกเปิดและจัดลำดับการ์ดได้เอง",
    wid_filter_aria: "กรองหมวดหมู่วิดเจ็ต",
    wf_all: "ทั้งหมด (13)",
    wf_time: "เวลา & Glance",
    wf_wellbeing: "โฟกัส & สถานะ",
    wf_tools: "เครื่องมือด่วน",
    w1_desc: "นาฬิกา วันที่ และสถานะแบตเตอรี่สไตล์มินิมอล",
    w2_desc: "นาฬิกาแนวตั้งขนาดใหญ่คมชัด",
    w3_desc: "นาฬิกาเข็มสไตล์โมเดิร์น",
    w4_desc: "เกจวัดระดับแบตเตอรี่แบบเห็นชัดทันที",
    w5_desc: "การ์ดปฏิทินและวันที่ประจำวัน",
    w6_desc: "จดโน้ตด่วนและซิงก์สองทางกับ Smart App Vault",
    w7_desc: "ปุ่มลัดสลับการตั้งค่าด่วนพร้อมแรงสั่นตอบสนอง",
    w8_desc: "แถบค้นหาทรงแคปซูล เลือกเปิด Command Palette ได้",
    w9_desc: "แสดงสถานะทรัพยากรเครื่องบนหน้าโฮม",
    w10_desc: "เวลาหน้าจอวันนี้ แอปยอดนิยม และสวิตช์โหมดโฟกัส",
    w11_desc: "เช็กอินนิสัยประจำวันหรือนับถอยหลังวันสำคัญ",
    w12_desc: "ควบคุมเพลงพร้อมปกอัลบั้ม",
    w13_desc: "รวม 8 การ์ดสำคัญ เลือกเปิด-ปิดและจัดลำดับได้ พร้อมสลับตามบริบทอัตโนมัติ",
    studio_eyebrow: "Eco Bridge • Live QR",
    studio_title: "Material 3 Edge Glow & Preset Studio",
    studio_subtitle: "ออกแบบพรีเซตแสงขอบจอ, เบลอพื้นหลัง และสไตล์วิดเจ็ต Material 3 บนเว็บ แล้วสแกน QR เพื่อนำเข้า ZX Launcher ได้ทันทีโดยไม่ต้องใช้เซิร์ฟเวอร์",
    studio_name_label: "ชื่อพรีเซต",
    studio_glow_enable: "เปิด Edge Glow",
    studio_blur_enable: "เปิดเบลอพื้นหลัง",
    studio_glow_style: "รูปแบบแสงขอบจอ",
    studio_color_mode: "โหมดสี",
    studio_color_preset: "ชุดสี Edge Glow",
    studio_glow_width: "ความหนาแสงขอบจอ",
    studio_blur_intensity: "ระดับความเบลอ",
    studio_widget_surface: "สไตล์พื้นผิววิดเจ็ต Material 3",
    studio_refresh_label: "ความถี่อัปเดตวิดเจ็ต",
    studio_motion_enable: "Expressive Motion",
    studio_battery_enable: "Smart Battery Saver",
    studio_qr_hint: "สแกนด้วยกล้องหรือวางลิงก์ใน ZX Launcher → Preset Modes → Import Recipe",
    studio_open_app: "เปิดใน ZX Launcher",
    studio_copy_link: "คัดลอกลิงก์",
    studio_download_file: "ดาวน์โหลด .zxpreset",
    studio_copied_msg: "คัดลอกลิงก์พรีเซตแล้ว",
    studio_qr_overflow: "ข้อมูลยาวเกินขนาด QR กรุณาลดความยาวชื่อพรีเซตหรือใช้ปุ่มคัดลอกลิงก์",
    guide_eyebrow: "ช่วยเหลือ & แก้ปัญหา",
    guide_title: "คู่มือการติดตั้งและตั้งค่าเฉพาะแบรนด์",
    guide_subtitle: "รวมวิธีแก้สิทธิ์ที่ถูกจำกัดบน Android 13–15, ปิดการฆ่าแอปเบื้องหลัง และการนำเข้าพรีเซตอย่างปลอดภัย",
    guide_expand_all: "เปิดทุกหัวข้อ",
    guide_collapse_all: "พับทุกหัวข้อ",
    guide_q1_title: "Android 13–15: การตั้งค่าที่ถูกจำกัด (Restricted Settings)",
    guide_q1_body: "เมื่อติดตั้ง APK จาก GitHub โดยตรง ระบบอาจล็อกสิทธิ์ Accessibility หรือ Notification Access ไว้ชั่วคราว ให้ไปที่ การตั้งค่า → แอป → ZX Launcher → กดจุดสามจุดมุมขวาบน → อนุญาตการตั้งค่าที่ถูกจำกัด (Allow restricted settings) แล้วจึงกลับมาเปิดสิทธิ์ที่ต้องการ",
    guide_q2_title: "Xiaomi / Samsung / OPPO / Realme / Vivo / OnePlus: ป้องกันแอปถูกปิด",
    guide_q2_body: "หากวิดเจ็ตหยุดอัปเดต Focus Session ถูกตัด หรือ Notification Digest ไม่แจ้งเตือน ให้ตั้งค่าแบตเตอรี่ของ ZX Launcher เป็น ไม่จำกัด (Unrestricted) เปิด Autostart บน HyperOS/ColorOS/FuntouchOS และล็อกแอปในหน้า Recents เฉพาะเมื่อต้องการความต่อเนื่อง",
    guide_q3_title: "ตรวจสอบ SHA-256 และการสำรองข้อมูล .zxbackup v2",
    guide_q3_body: "ตัวอัปเดตในแอปตรวจสอบลายเซ็น APK และ SHA-256 แบบ Fail-closed เสมอก่อนติดตั้ง และไฟล์ .zxbackup v2 รองรับการเข้ารหัสแบบสตรีมมิงพร้อมเก็บรวม Layout, Widgets, Smart Routines และประวัติ Focus Session",
    guide_q4_title: "การแชร์และนำเข้าพรีเซตจาก Preset Studio (QR / .zxpreset)",
    guide_q4_body: "ลิงก์ zxlauncher://import-preset?data=ZXP1_... และไฟล์ .zxpreset เก็บเฉพาะค่าตกแต่งหน้าจอ (ไม่มีข้อมูลส่วนตัวหรือสิทธิ์ใดๆ) และทุกการนำเข้าจะเปิดหน้ายืนยันพรีวิวให้ผู้ใช้เลือก Apply หรือ Save Only ด้วยตนเองเสมอ",
    priv_eyebrow: "ความปลอดภัยและสิทธิ์",
    priv_title: "ความเป็นส่วนตัวที่คุณควบคุมได้ทุกอย่าง",
    priv_subtitle: "ทุกสิทธิ์ที่ละเอียดอ่อนเป็นทางเลือก เปิดทำงานเฉพาะเมื่อคุณเลือกใช้ และปิดการทำงานเบื้องหลังทั้งหมดเป็นค่าเริ่มต้น",
    sec1_title: "Protected Apps Hub",
    sec1_desc: "รวม App Lock, Hidden Space พร้อม Decoy PIN และ Notification Vault ไว้ในหน้าเดียวหลัง Biometric / PIN",
    sec2_title: "Permission & Privacy Audit",
    sec2_desc: "สแกนแบบ On-Demand ตรวจแอปที่ได้รับสิทธิ์ GPS, กล้อง, ไมค์ หรือรายชื่อ พร้อมปุ่มปกป้องแอปในคลิกเดียว",
    sec3_title: "Panic Lock & Security Log",
    sec3_desc: "เข้ารหัส PIN ด้วย salted PBKDF2-HMAC-SHA256 เก็บบันทึกความพยายามปลดล็อกผิด และล็อกฉุกเฉินในคลิกเดียว",
    sec4_title: "Unified ZxSecurityGate",
    sec4_desc: "ป้องกันการจับภาพหน้าจอด้วย FLAG_SECURE ล็อกอัตโนมัติเมื่อปิดหน้าจอ และเข้ารหัส Notification Vault ด้วย AES-256-GCM",
    perm_table_title: "ตารางสรุปสิทธิ์ที่แอปใช้งาน",
    perm_table_sub: "โปร่งใส ชัดเจน ไม่มีบริการแอบทำงาน",
    btn_view_changelog: "ดูบันทึกการอัปเดต v16.7.3",
    th_perm: "สิทธิ์ / ฟีเจอร์",
    th_purpose: "วัตถุประสงค์",
    th_req: "ความจำเป็น",
    p1_desc: "นับเวลาใช้งานแอปรายวันและ 7 วัน สำหรับ App Usage Timer, Insights และ Focus Mode",
    p2_desc: "ซ่อนและเก็บประวัติแจ้งเตือนของแอปที่ล็อกใน Notification Vault (ปิดไว้เป็นค่าเริ่มต้น)",
    p3_desc: "ติดตั้งอัปเดต APK ที่ตรวจลายเซ็น SHA-256 แล้วจาก GitHub Releases ภายในแอป",
    p4_desc: "ยืนยันตัวตนด้วยลายนิ้วมือ ใบหน้า หรือรหัสเครื่องสำหรับ Protected Apps และ Vault",
    p5_desc: "สั่งล็อกหน้าจอผ่านท่าทาง (Gestures) หรือการเขย่าเครื่อง (Shake to Action)",
    p6_desc: "เปิดหน้าจอค้างไว้ระหว่างที่ผู้ใช้เปิดไทล์ Caffeine บนแถบตั้งค่าด่วน และปิดอัตโนมัติเมื่อล็อกจอ",
    p7_desc: "เปิดไฟฉายจากแถบข้าง/เขย่าเครื่อง และเคลียร์โปรเซสเมื่อผู้ใช้กด Boost RAM",
    status_opt: "ทางเลือก",
    status_auto: "อัตโนมัติ",
    dl_title: "พร้อมใช้งาน ZX Launcher v16.7.3",
    dl_desc: "ติดตั้งแยกจาก Lawnchair ได้อย่างปลอดภัยด้วยแพ็กเกจเฉพาะ com.zzxxzzxxzx.zxlauncher และเปิดใช้งาน First-Run Setup Wizard 30 วินาที",
    dl_btn_release: "ไปที่ GitHub Releases",
    dl_btn_notes: "อ่าน Release Notes",
    s1_title: "ดาวน์โหลดไฟล์ APK",
    s1_desc: "รับไฟล์ ZXLauncher.16.apk ล่าสุดจากหน้า GitHub Releases",
    s2_title: "ติดตั้งลงบนอุปกรณ์",
    s2_desc: "รองรับ Android 8.0 (API 26) ขึ้นไป และรองรับ Dynamic Color บน Android 12+",
    s3_title: "ตั้งเป็นหน้าจอหลักเริ่มต้น",
    s3_desc: "ไปที่ การตั้งค่า → แอป → แอปเริ่มต้น → แอปหน้าแรก แล้วเลือก ZX Launcher",
    s4_title: "เลือกเปิดเฉพาะสิทธิ์ที่ต้องการ",
    s4_desc: "ปรับโหมดเริ่มต้นผ่าน Setup Wizard 4 ขั้นตอน แล้วสนุกกับลอนเชอร์ของคุณ",
    footer_credits: "พัฒนาต่อยอดจาก Lawnchair 16 (16-dev) และ AOSP Launcher3 • ดูแลโดย zzxxzzxxzx • สัญญาอนุญาต Apache License 2.0",
    cl_dialog_title: "บันทึกการเปลี่ยนแปลง ZX Launcher",
    cl_1673_1: "แก้ไขหน้า Create/Restore Backup แนวตั้งให้เลื่อนได้ รองรับ imePadding() ไม่บังช่องรหัสผ่านหรือปุ่ม และซ่อนกล่องพรีวิวว่างของไฟล์ Auto-Backup/Layout Profile",
    cl_1673_2: "เพิ่มความปลอดภัยการกู้คืน: ตรวจสอบ launcher.db ในโฟลเดอร์ชั่วคราวก่อนเขียนทับฐานข้อมูลจริง ใช้ URL-safe Base64 และล้างไฟล์ถอดรหัสชั่วคราวอัตโนมัติ",
    cl_1673_3: "ปรับปรุง Auto-Backup ให้เผยแพร่ไฟล์ใหม่ก่อนลบไฟล์เดิม รันปุ่มสำรองตอนนี้บน app scope และแสดงข้อความ error ล่าสุดในหน้าตั้งค่า",
    cl_1673_4: "แก้ป้ายใช้งานอยู่ใน Layout Profiles ไม่ให้ถูกชื่อยาวดันตกขอบ เสริมความเสถียรการเปลี่ยนชื่อ/ลบ และเพิ่มคำแปล EN/TH 5 คีย์",
    cl_1672_1: "ใช้ระบบ Glass & Blur จาก Lawnchair ต้นน้ำเต็มรูปแบบ (Standard / Liquid Glass, เกรนพื้นผิว และ fallback Live Wallpaper ผ่าน Shizuku) แทนระบบเบลอเดิมที่ซ้ำกัน",
    cl_1672_2: "เพิ่มตัวเลือกซ่อนแอป Private Space ในผลค้นหา (#7802) ทำงานร่วมกับ Hidden Space และ App Lock ของ ZX",
    cl_1672_3: "ซิงก์ Lawnchair 16-dev 43 commits (แก้ lifecycle วิดเจ็ต, predictions, โฟลเดอร์, gestures, Gradle และเพิ่มคำแปลไทย 42 คีย์)",
    cl_1672_4: "เชื่อม Preset Modes / Onboarding / Backup กับ Glass & Blur อย่างปลอดภัยบน Main thread และอัปเดตกฎ ProGuard ให้ตรงกัน",
    cl_1671_1: "จัดระเบียบหน้า Settings ใหม่เป็น 3 หมวด Material 3 Expressive (การปรับแต่ง, การควบคุมและความเป็นส่วนตัว, ระบบ) ย้าย Setup Wizard ไปเมนูเพิ่มเติม และปรับมาตรฐานไอคอนลูกศร/เส้นแบ่ง",
    cl_1671_2: "ลบเมนูที่ไม่ได้ใช้ รายการซ้ำซ้อน และคำอธิบายเก่าทั่วหน้าตั้งค่า โดยคงลิงก์ตรง zxlauncher://settings/... ทั้งหมดไว้ครบถ้วน",
    cl_1671_3: "รวมรายการค้นหาการตั้งค่าที่ซ้ำกัน 6 รายการโดยคงคีย์เวิร์ดไทย/อังกฤษครบถ้วน และซ่อน Quickstep / Recents อัตโนมัติเมื่อเครื่องไม่รองรับ",
    cl_1671_4: "เชื่อมต่อสวิตช์ searchResultApps ให้การปิดผลลัพธ์แอปในการค้นหาลิ้นชักแอปทำงานได้ถูกต้อง",
    cl_1670_1: "ยกเครื่องวิดเจ็ตทั้ง 13 ตัวเป็น Material 3 Expressive พร้อม 5 สไตล์พื้นผิว นาฬิกาเข็ม 12 แฉก และ ZX Smart Stack 8-in-1",
    cl_1670_2: "Focus Session / Deep Work Timer พร้อม QS Tile, Edge Sidebar tile และกราฟ Focus Minutes ใน Weekly Insights",
    cl_1670_3: "ZX Smart Routines 2.0: เพิ่มทริกเกอร์ Bluetooth Audio & Manual, สลับ Layout Profile และคืนค่าสถานะเดิม",
    cl_1670_4: "Quick Command Palette 2.0: คำสั่ง note/todo/focus/mode/profile, ค้นหาคลิปบอร์ด/ช็อตคัต และ Custom Aliases",
    cl_1670_5: "Scheduled Notification Digest & Shareable Preset Recipes (ZXP1_ / .zxpreset / Offline QR v1–14)",
    cl_1670_6: "ศูนย์รวม Icon Swipe Actions, 5 ZX Gestures ใหม่, 111 คำแปล EN/TH และ CI Quality Gates พร้อม 10 ชุดทดสอบ",
    cl_1660_1: "Mindful Launch: พักหายใจ 3s / 5s / 8s / 10s ก่อนเปิดแอปที่เลือก พร้อมตัวนับรายวันและสิทธิ์ผ่าน 5 / 15 นาที",
    cl_1660_2: "ZX Smart Routines: อัตโนมัติตามช่วงเวลา การชาร์จ และแบตต่ำ เพื่อสลับ Preset, Focus และ Mindful",
    cl_1660_3: "Quick Command Palette อัปเกรด: คำนวณ %/ส่วนลด, หารบิล EN/TH, แปลงสกุลเงินออฟไลน์, Quick Actions และ Search Pill trigger",
    cl_1660_4: "ZX Smart Stack Widget (วิดเจ็ตที่ 13) รวม 6 การ์ดพร้อม Smart Context อัตโนมัติ",
    cl_1660_5: "First-Run Setup Wizard 4 ขั้นตอน, JVM Unit Tests บน CI และซิงก์ต้นน้ำ Lawnchair 16-dev 16 commits",
    cl_1652_1: "จัดลำดับความสำคัญ Themed Icons พร้อมรองรับไอคอน Monochrome ย้อนหลัง Android 12L ลงมา",
    cl_1652_2: "หน้าต่าง Customize Folder พร้อมสวิตช์ Cover Mode และ Room checkpoint ก่อนสำรองข้อมูล",
    cl_1651_1: "เสริมความปลอดภัย Fail-closed APK signature, .zxbackup v2 streaming crypto และ ZxSecurityGate",
    cl_1651_2: "แปลภาษาไทยครบถ้วนใน values-th และปรับปรุงการเข้าถึง TalkBack ทั้ง 12 วิดเจ็ตเดิม",
    cl_1650_1: "เปิดตัว Quick Command Palette, Pinned Snippets, Offline QR Share และ One-Tap Preset Modes",
    cl_1650_2: "เพิ่ม Security Log, Panic Lock และ 3 วิดเจ็ตใหม่ (Screen Time, Habit, Now Playing)",
    cl_1649_1: "ยกเครื่องดีไซน์ Material 3 Expressive & ZXMotionSpecs ทั่วทั้งแอป พร้อมการ์ด 28dp และ aura หมุนในหน้า About"
  },
  en: {
    skip_link: "Skip to main content",
    nav_aria: "Primary navigation",
    nav_menu_aria: "Open navigation menu",
    nav_overview: "Overview",
    nav_features: "Features",
    nav_widgets: "13 Widgets",
    nav_studio: "Preset Studio",
    nav_privacy: "Privacy",
    nav_guide: "Install Guide",
    nav_download: "Download",
    lang_switch_aria: "Switch language to Thai",
    theme_btn_aria: "Customize Material You theme",
    theme_title: "Material You Theme",
    btn_close: "Close",
    theme_mode_label: "Display Mode",
    theme_system: "System",
    theme_light: "Light",
    theme_dark: "Dark",
    theme_seed_label: "Dynamic Color Seed",
    seed_sky: "Sky Blue",
    seed_emerald: "Emerald Mist",
    seed_amber: "Sunset Amber",
    seed_sakura: "Sakura Coral",
    cta_download_short: "Download APK",
    hero_title: "The Android launcher crafted for calm, speed, and Material 3.",
    hero_desc: "ZX Launcher v16.7.3 combines the full power of Lawnchair 16 and AOSP Launcher3 (flexible grids, foldables, Icon Packs, custom fonts, Smartspace, 20+ search providers, and gestures) with ZX Launcher's upgrades: launcher-wide Glass & Blur (Liquid Glass), Material 3 Expressive widgets (5 surface styles), Edge Glow, 13 native widgets, Focus Session, Smart Routines 2.0, Command Palette 2.0, Notification Digest, and Preset Recipes QR.",
    cta_download: "Download v16.7.3 APK",
    cta_studio: "Try Preset Studio",
    cta_explore: "Explore Features",
    cta_github: "GitHub Source",
    chip_version: "v16.7.3 Pre-release",
    chip_android: "Android 8.0+ (API 26+)",
    chip_widgets: "13 Native Widgets",
    phone_aria: "ZX Launcher home screen preview featuring Edge Glow and ZX Smart Stack",
    phone_search_hint: "Search apps • Math • Convert",
    phone_hint: "Home screen design with Edge Glow & auto Smart Stack",
    btn_pause_motion: "Pause animation",
    btn_play_motion: "Play animation",
    feat_eyebrow: "Complete Capabilities • Base + ZX",
    feat_title: "Lawnchair 16, AOSP Launcher3, and ZX Launcher unified in one place",
    feat_subtitle: "From upstream staples like flexible grids, foldables, Icon Packs, custom fonts, Smartspace, 20+ search providers, and gestures to ZX Launcher's Material 3 Expressive polish and tools.",
    feat_filter_aria: "Filter features by category",
    ff_all: "All (10)",
    ff_home: "Home & Visuals",
    ff_search: "Search & Gestures",
    ff_wellbeing: "Tools & Wellbeing",
    ff_system: "Privacy & System",
    f1_title: "Home Screen, Grid & Dock",
    f1_desc: "Flexible grid with foldable folded/unfolded layouts, multi-row/multi-page Dock with custom background, radius, and insets, resizable/overlapping widgets, customizable folders with Cover Mode, Layout Lock, Auto-Pack, and Auto-Group.",
    f2_title: "Icons, Shapes, Fonts & Dynamic Theme",
    f2_desc: "Third-party Icon Packs, Themed Icons with reorderable source priority (backported to Android 12L and below), custom Icon Shapes and corner radii, custom heading/body/workspace fonts, Notification Dots, and Material You Dynamic Color.",
    f3_title: "App Drawer, Folders & Custom Tabs",
    f3_desc: "Adjustable drawer columns, row height, opacity, remember scroll position & scrollbar, App Predictions/Suggestions, App Drawer Folders, plus top/bottom spring Custom Tabs, Auto-Categorize, Uncategorized Queue, and uninstall auto-cleanup.",
    f4_title: "Smartspace (At a Glance) & App Shortcuts",
    f4_desc: "Built-in Smartspace showing date, time, calendar, battery status, Now Playing, and torch with full Smartspacer support, swipe feed integration, and spring-animated long-press App Shortcuts & Launcher Popup.",
    f5_title: "Universal Search & Command Palette",
    f5_desc: "Dock Search Bar (QSB) with 20+ search providers (Google, DuckDuckGo, Brave, Firefox, Kagi, Sesame, Pixel Search, etc.) and local search (apps, contacts, files, settings, calculator), paired with ZX Command Palette for discount math, EN/TH bill split, and offline currency.",
    f6_title: "Gestures, Shortcuts & Shake to Action",
    f6_desc: "Full Home Screen gestures: Double Tap, 1- and 2-finger Swipe Up/Down, Home Button tap, and Shake to Action to lock screen, open notifications/Quick Settings, launch apps/shortcuts, torch, camera, Command Palette, or Panic Lock.",
    f7_title: "Edge Glow, Glass & Blur & Expressive Motion",
    f7_desc: "True 4-corner hardware-rounded Edge Glow (3 core styles), launcher-wide Glass & Blur (Standard / Liquid Glass, grain texture, and Shizuku live wallpaper fallback), One-Tap Preset Modes, and 90/120Hz ZXMotionSpecs springs with ZXHaptics.",
    f8_title: "Mindful Launch, Wellbeing & Smart Routines",
    f8_desc: "Optional 3–10s breathing pause before distracting apps with 5/15m passes, 7-day Weekly Usage Insights chart, per-app daily quotas, Focus Mode, and zero-idle-drain ZX Smart Routines (schedule/charging/low battery).",
    f9_title: "Edge Sidebar, Smart App Vault & Quick Tiles",
    f9_desc: "Edge Sidebar & Quick Launch Pad, Smart App Vault (clipboard, notes, biometric Snippets, pinned Web Apps, offline QR), on-demand RAM & Storage Booster, Caffeine/Focus/Vault/RAM QS Tiles, and Smart Battery Saver (<20%).",
    f10_title: "Privacy Hub, .zxbackup & Verified Updates",
    f10_desc: "Protected Apps Hub uniting Biometric App Lock, Hidden Space + Decoy PIN, and AES-256-GCM Notification Vault, Permission Audit, Panic Lock, encrypted .zxbackup with Layout Profiles, 3-snapshot Auto-Backup, Crash Catcher, and SHA-256 verified GitHub Updater.",
    wid_eyebrow: "Native Widget Suite",
    wid_title: "13 Material You Widgets",
    wid_subtitle: "Hooks into the app's background transparency system, includes TalkBack labels, and switches to Screen-On Only updates on low battery.",
    wid_new_badge: "Upgraded in v16.7.0 • Material 3 + 8 Cards",
    wid_stack_desc: "All-in-one 8-card stack cycling Glance, Now Playing, Battery, Screen Time, Calendar, Quick Note, Habit & Countdown, and Focus Timer with 5 Material 3 surface styles and custom enable/reorder.",
    wid_filter_aria: "Filter widgets by category",
    wf_all: "All (13)",
    wf_time: "Time & Glance",
    wf_wellbeing: "Focus & Status",
    wf_tools: "Quick Tools",
    w1_desc: "Minimal clock, date, and battery status",
    w2_desc: "Bold high-contrast vertical clock",
    w3_desc: "Modern analog dial styled with Material You",
    w4_desc: "At-a-glance battery level gauge",
    w5_desc: "Clean daily calendar and date card",
    w6_desc: "Quick notes synced two-way with Smart App Vault",
    w7_desc: "Quick system shortcuts with tactile haptics",
    w8_desc: "Minimal capsule search with Command Palette trigger",
    w9_desc: "On-home device RAM and storage snapshot",
    w10_desc: "Today's screen time, top apps, and Focus toggle",
    w11_desc: "Daily habit streak check-in or date countdown",
    w12_desc: "Playback controls with album art support",
    w13_desc: "All-in-one customizable 8-card stack with reorder and Smart Context",
    studio_eyebrow: "Eco Bridge • Live QR",
    studio_title: "Material 3 Edge Glow & Preset Studio",
    studio_subtitle: "Design your Edge Glow, background blur, and Material 3 widget surface style on the web, then scan the offline QR to import directly into ZX Launcher.",
    studio_name_label: "Preset Name",
    studio_glow_enable: "Enable Edge Glow",
    studio_blur_enable: "Enable Background Blur",
    studio_glow_style: "Glow Style",
    studio_color_mode: "Color Mode",
    studio_color_preset: "Edge Glow Color Preset",
    studio_glow_width: "Glow Thickness",
    studio_blur_intensity: "Blur Intensity",
    studio_widget_surface: "Material 3 Widget Surface Style",
    studio_refresh_label: "Widget Refresh Interval",
    studio_motion_enable: "Expressive Motion",
    studio_battery_enable: "Smart Battery Saver",
    studio_qr_hint: "Scan with your camera or paste into ZX Launcher → Preset Modes → Import Recipe",
    studio_open_app: "Open in ZX Launcher",
    studio_copy_link: "Copy Link",
    studio_download_file: "Download .zxpreset",
    studio_copied_msg: "Copied preset link",
    studio_qr_overflow: "Payload exceeds QR capacity. Shorten the preset name or use Copy Link.",
    guide_eyebrow: "Help & Troubleshooting",
    guide_title: "Install & OEM Setup Guide",
    guide_subtitle: "Fix Android 13–15 Restricted Settings, prevent OEM background killing, and import preset recipes safely.",
    guide_expand_all: "Expand all",
    guide_collapse_all: "Collapse all",
    guide_q1_title: "Android 13–15: Restricted Settings",
    guide_q1_body: "When sideloading an APK from GitHub, Android may temporarily lock Accessibility or Notification Access. Go to Settings → Apps → ZX Launcher → tap the 3-dot menu → Allow restricted settings, then enable the permission.",
    guide_q2_title: "Xiaomi / Samsung / OPPO / Realme / Vivo / OnePlus: Background Limits",
    guide_q2_body: "If widgets stop updating, Focus Session stops early, or Notification Digest misses a slot, set ZX Launcher battery mode to Unrestricted and enable Autostart on HyperOS/ColorOS/FuntouchOS.",
    guide_q3_title: "SHA-256 Verification & .zxbackup v2",
    guide_q3_body: "The in-app updater performs fail-closed APK signature and SHA-256 checks before installing. .zxbackup v2 uses streaming encryption and covers layouts, widgets, Smart Routines, and Focus Session history.",
    guide_q4_title: "Sharing & Importing Preset Studio Recipes (QR / .zxpreset)",
    guide_q4_body: "zxlauncher://import-preset?data=ZXP1_... links and .zxpreset files carry only non-sensitive visual settings. Every import shows a confirmation preview so you always choose Apply or Save Only.",
    priv_eyebrow: "Security & Permissions",
    priv_title: "Privacy designed around your control",
    priv_subtitle: "Sensitive permissions are strictly optional, enabled only when you choose, with zero background wakeups when disabled.",
    sec1_title: "Protected Apps Hub",
    sec1_desc: "Biometric/PIN-gated hub uniting App Lock, Hidden Space with Decoy PIN, and Notification Vault.",
    sec2_title: "Permission & Privacy Audit",
    sec2_desc: "On-demand scanner listing apps with GPS, camera, mic, or contacts access plus one-tap protection.",
    sec3_title: "Panic Lock & Security Log",
    sec3_desc: "Salted PBKDF2-HMAC-SHA256 PIN hashing, local failed-unlock log, and one-tap emergency lock.",
    sec4_title: "Unified ZxSecurityGate",
    sec4_desc: "Applies FLAG_SECURE, auto-relocks on screen off, and encrypts Notification Vault with AES-256-GCM.",
    perm_table_title: "Permissions Overview",
    perm_table_sub: "Transparent, minimal, and opt-in",
    btn_view_changelog: "View v16.7.3 Changelog",
    th_perm: "Permission / Feature",
    th_purpose: "Purpose",
    th_req: "Required?",
    p1_desc: "Measures daily & 7-day usage for App Usage Timer, Insights, and Focus Mode.",
    p2_desc: "Archives & hides notifications for locked apps in Notification Vault (off by default).",
    p3_desc: "Installs SHA-256 verified APK updates downloaded from GitHub Releases.",
    p4_desc: "Authenticates Protected Apps, App Lock, Hidden Space, and Notification Vault.",
    p5_desc: "Locks the screen via gestures or Shake to Action.",
    p6_desc: "Keeps screen awake while the Caffeine QS tile is active; auto-stops on screen off.",
    p7_desc: "Toggles camera torch from sidebar/shake and clears background apps on demand.",
    status_opt: "Optional",
    status_auto: "Automatic",
    dl_title: "Ready to try ZX Launcher v16.7.3",
    dl_desc: "Installs safely alongside Lawnchair using isolated package com.zzxxzzxxzx.zxlauncher with a 30-second Setup Wizard.",
    dl_btn_release: "Open GitHub Releases",
    dl_btn_notes: "Read Release Notes",
    s1_title: "Download the APK",
    s1_desc: "Grab the latest ZXLauncher.16.apk from GitHub Releases.",
    s2_title: "Install on your device",
    s2_desc: "Supports Android 8.0 (API 26+) with Dynamic Color on Android 12+.",
    s3_title: "Set as Default Home App",
    s3_desc: "Settings → Apps → Default apps → Home app → select ZX Launcher.",
    s4_title: "Enable only what you need",
    s4_desc: "Walk through the 4-step Setup Wizard and make the home screen yours.",
    footer_credits: "Built on Lawnchair 16 (16-dev) and AOSP Launcher3 • Maintained by zzxxzzxxzx • Licensed under Apache License 2.0",
    cl_dialog_title: "ZX Launcher Changelog",
    cl_1673_1: "Fixed portrait scrolling and imePadding() on Create/Restore Backup so password inputs and action buttons are never clipped, and hid blank 1×1 previews for Auto-Backups and Layout Profiles.",
    cl_1673_2: "Hardened restore safety by staging and validating launcher.db before overwriting live databases, switching to URL-safe Base64 navigation URIs, and cleaning up decrypted temp files automatically.",
    cl_1673_3: "Improved Auto-Backup to publish new snapshots before removing prior same-day files, run manual Back Up Now on an app-lifetime scope, and display the latest error inline.",
    cl_1673_4: "Prevented long Layout Profile names from clipping the Active badge, hardened rename/delete/switch handling, and added 5 synchronized EN/TH backup strings.",
    cl_1672_1: "Adopted upstream Lawnchair's launcher-wide Glass & Blur (Standard / Liquid Glass, grain texture, and Shizuku live wallpaper fallback), removing duplicate ZX Background Blur code.",
    cl_1672_2: "Added Hide Private Space apps in search results (#7802) alongside ZX Hidden Space and App Lock filters.",
    cl_1672_3: "Synced 43 upstream Lawnchair 16-dev commits (widget lifecycle, predictions, folders, gestures, Gradle cleanup, and 42 new Thai strings).",
    cl_1672_4: "Wired Preset Modes, Onboarding, and Backup restore to Glass & Blur safely on the Main thread with synced ProGuard rules.",
    cl_1671_1: "Reorganized Settings Dashboard into 3 labeled Material 3 Expressive sections (Personalization, Controls & Privacy, System), moved Setup Wizard to overflow, and standardized chevrons/dividers.",
    cl_1671_2: "Removed dead, unused, and duplicate settings entries across Home Screen, Gestures, Privacy, Preset Modes, Tools, and Wellbeing while keeping all zxlauncher://settings/... deep links intact.",
    cl_1671_3: "Merged 6 duplicate Settings Search entries preserving all EN/TH keywords, fixed category badges, and gated Quickstep / Recents when unavailable.",
    cl_1671_4: "Wired searchResultApps toggle into local drawer search so disabling app results takes effect properly.",
    cl_1670_1: "Material 3 Expressive overhaul across all 13 widgets with 5 surface styles, 12-lobe analog clock, and 8-in-1 ZX Smart Stack.",
    cl_1670_2: "Focus Session / Deep Work Timer with QS Tile, live Edge Sidebar tile, and Weekly Insights Focus Minutes card.",
    cl_1670_3: "ZX Smart Routines 2.0: Bluetooth Audio & Manual triggers, Layout Profile switching, and state snapshot restore.",
    cl_1670_4: "Quick Command Palette 2.0: note/todo/focus/mode/profile actions, clipboard/shortcut search, and Custom Aliases.",
    cl_1670_5: "Scheduled Notification Digest & Shareable Preset Recipes (ZXP1_ / .zxpreset / Offline QR v1–14).",
    cl_1670_6: "Icon Swipe Actions hub, 5 new ZX gestures, 111 EN/TH strings, and CI quality gates with 10 JVM test suites.",
    cl_1660_1: "Mindful Launch: optional 3s / 5s / 8s / 10s breathing pause, daily open counter, and 5 / 15 min passes.",
    cl_1660_2: "ZX Smart Routines: schedule, charging, and low-battery automation for Preset Modes, Focus, and Mindful.",
    cl_1660_3: "Upgraded Command Palette: %/discount math, EN/TH bill split, offline currency rates, quick actions, and Search Pill trigger.",
    cl_1660_4: "ZX Smart Stack Widget (13th widget) cycling 6 cards with optional Smart Context.",
    cl_1660_5: "4-step First-Run Setup Wizard, 6 CI JVM unit test suites, and 16 upstream Lawnchair 16-dev commits.",
    cl_1652_1: "Reorderable Themed Icons priority with backported monochrome icons for Android 12L and below.",
    cl_1652_2: "Customize Folder dialog with inline Cover Mode toggle and Room checkpoint before backup.",
    cl_1651_1: "Fail-closed APK signature checks, .zxbackup v2 streaming crypto, and unified ZxSecurityGate.",
    cl_1651_2: "Consolidated Thai localization (values-th) and TalkBack polish across widgets.",
    cl_1650_1: "Introduced Quick Command Palette, Pinned Snippets, Offline QR Share, and Preset Modes.",
    cl_1650_2: "Added Security Log, Panic Lock, and 3 widgets (Screen Time, Habit, Now Playing).",
    cl_1649_1: "App-wide Material 3 Expressive & ZXMotionSpecs overhaul with 28dp cards and rotating About aura."
  }
};

const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function withViewTransition(fn) {
  if (typeof document.startViewTransition === "function" && !prefersReducedMotion()) {
    document.startViewTransition(fn);
  } else {
    fn();
  }
}

let currentLang = (() => {
  try {
    const saved = localStorage.getItem("zx-lang");
    if (saved === "th" || saved === "en") return saved;
  } catch (_) {}
  return "th";
})();

// ── 1. Auto-Cycling Smart Stack Showcase (with silky cross-fade) ──────────
const STACK_CARDS = {
  th: [
    { label: "Glance", main: "09:41", sub: "ศุกร์ 25 ธ.ค. • แบต 88%" },
    { label: "Now Playing", main: "Calm Focus", sub: "Lo-Fi Radio • กำลังเล่น" },
    { label: "Battery", main: "88%", sub: "31°C • ใช้งานได้อีก ~11 ชม." },
    { label: "Screen Time", main: "2ชม. 14น.", sub: "ลดลง 18% จากเมื่อวาน" },
    { label: "Calendar", main: "25 ธ.ค.", sub: "ไม่มีนัดหมายในช่วงเช้า" },
    { label: "Quick Note", main: "เตรียมปล่อยเว็บ", sub: "ซิงก์กับ Smart App Vault" }
  ],
  en: [
    { label: "Glance", main: "09:41", sub: "Fri, 25 Dec • Battery 88%" },
    { label: "Now Playing", main: "Calm Focus", sub: "Lo-Fi Radio • Playing" },
    { label: "Battery", main: "88%", sub: "31°C • ~11h remaining" },
    { label: "Screen Time", main: "2h 14m", sub: "18% lower than yesterday" },
    { label: "Calendar", main: "25 Dec", sub: "Clear morning schedule" },
    { label: "Quick Note", main: "Ship site", sub: "Synced with Smart App Vault" }
  ]
};

let stackIndex = 0;
let stackTimer = null;
let motionPaused = false;

function writeStackDom() {
  const card = STACK_CARDS[currentLang][stackIndex % 6];
  const pairs = [
    ["hero-stack-label", "hero-stack-main", "hero-stack-sub", "hero-stack-dots"],
    ["spot-stack-label", "spot-stack-main", "spot-stack-sub", "spot-stack-dots"]
  ];
  for (const [lId, mId, sId, dId] of pairs) {
    const l = document.getElementById(lId);
    const m = document.getElementById(mId);
    const s = document.getElementById(sId);
    const d = document.getElementById(dId);
    if (l) l.textContent = card.label;
    if (m) m.textContent = card.main;
    if (s) s.textContent = card.sub;
    if (d) {
      Array.from(d.children).forEach((dot, i) => {
        dot.classList.toggle("is-on", i === stackIndex % 6);
      });
    }
  }
}

function advanceSmartStack() {
  const bodies = [document.getElementById("hero-stack-body"), document.getElementById("spot-stack-body")].filter(Boolean);
  bodies.forEach((b) => b.classList.add("is-swapping"));
  setTimeout(() => {
    stackIndex = (stackIndex + 1) % 6;
    writeStackDom();
    bodies.forEach((b) => b.classList.remove("is-swapping"));
  }, 220);
}

function syncStackAutoTimer() {
  if (stackTimer) {
    clearInterval(stackTimer);
    stackTimer = null;
  }
  if (!motionPaused && !prefersReducedMotion()) {
    stackTimer = setInterval(advanceSmartStack, 3600);
  }
}

// ── 2. Language Switcher ──────────────────────────────────────────────────
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  try { localStorage.setItem("zx-lang", lang); } catch (_) {}
  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.dataset.i18nAria;
    if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
  });
  const langLabel = document.getElementById("lang-label");
  if (langLabel) langLabel.textContent = lang === "th" ? "TH · EN" : "EN · TH";
  document.title = lang === "th"
    ? "ZX Launcher — ลอนเชอร์ Android สไตล์ Material 3 Expressive"
    : "ZX Launcher — Material 3 Expressive Android Launcher";
  writeStackDom();
  updateMotionButtonLabel();
  measureHeaderNav();
}

// ── 3. Theme Mode & Material You Seed Controller (with View Transitions) ──
const metaScheme = document.querySelector('meta[name="color-scheme"]');

function setColorScheme(choice) {
  withViewTransition(() => {
    if (choice === "system") {
      metaScheme.content = "light dark";
      try { localStorage.removeItem("zx-color-scheme"); } catch (_) {}
    } else {
      metaScheme.content = choice;
      try { localStorage.setItem("zx-color-scheme", choice); } catch (_) {}
    }
    document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.themeChoice === choice));
    });
  });
}

function setSeed(seed) {
  withViewTransition(() => {
    if (seed === "sky") {
      delete document.documentElement.dataset.seed;
    } else {
      document.documentElement.dataset.seed = seed;
    }
    try { localStorage.setItem("zx-seed", seed); } catch (_) {}
    document.querySelectorAll("[data-seed-choice]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.seedChoice === seed));
    });
  });
}

function syncThemeControlsFromStorage() {
  let scheme = "system";
  let seed = "sky";
  try {
    const s = localStorage.getItem("zx-color-scheme");
    if (s === "light" || s === "dark") scheme = s;
    const sd = localStorage.getItem("zx-seed");
    if (sd && ["sky", "emerald", "amber", "sakura"].includes(sd)) seed = sd;
  } catch (_) {}
  document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.themeChoice === scheme));
  });
  document.querySelectorAll("[data-seed-choice]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.seedChoice === seed));
  });
}

window.addEventListener("storage", (e) => {
  if (e.key === "zx-color-scheme" || e.key === "zx-seed") {
    if (e.key === "zx-color-scheme") {
      metaScheme.content = (e.newValue === "light" || e.newValue === "dark") ? e.newValue : "light dark";
    }
    if (e.key === "zx-seed") {
      if (e.newValue && e.newValue !== "sky") document.documentElement.dataset.seed = e.newValue;
      else delete document.documentElement.dataset.seed;
    }
    syncThemeControlsFromStorage();
  }
});

// ── 4. Responsive Navbar, Popover ARIA & Scrollspy ────────────────────────
const headerEl = document.getElementById("site-header");
const headerInner = headerEl.querySelector(".header-inner");
const siteMenu = document.getElementById("site-menu");
const menuBtn = document.getElementById("menu-button");
const themeBtn = document.getElementById("theme-studio-btn");
const themePopover = document.getElementById("theme-popover");
let lastCollapsedWidth = 0;

function measureHeaderNav(force = false) {
  const isWide = headerEl.classList.contains("is-wide");
  const curWidth = headerEl.clientWidth;
  if (!force && !isWide && curWidth <= lastCollapsedWidth && lastCollapsedWidth > 0) return;

  const wasOpen = siteMenu.hasAttribute("popover") && siteMenu.matches(":popover-open");
  headerEl.classList.add("is-measuring");
  headerEl.classList.add("is-wide");
  siteMenu.removeAttribute("popover");

  const fits = headerInner.scrollWidth <= headerInner.clientWidth + 1;
  if (fits) {
    lastCollapsedWidth = 0;
  } else {
    headerEl.classList.remove("is-wide");
    siteMenu.setAttribute("popover", "auto");
    lastCollapsedWidth = curWidth;
    if (wasOpen && typeof siteMenu.showPopover === "function") {
      try { siteMenu.showPopover(); } catch (_) {}
    }
  }
  requestAnimationFrame(() => headerEl.classList.remove("is-measuring"));
}

const headerResizeObserver = new ResizeObserver(() => measureHeaderNav());
headerResizeObserver.observe(headerEl);
headerResizeObserver.observe(siteMenu);

siteMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    if (!headerEl.classList.contains("is-wide") && typeof siteMenu.hidePopover === "function") {
      try { siteMenu.hidePopover(); } catch (_) {}
    }
  });
});

if (menuBtn) {
  siteMenu?.addEventListener("toggle", (e) => {
    menuBtn.setAttribute("aria-expanded", String(e.newState === "open"));
  });
}
if (themeBtn) {
  themePopover?.addEventListener("toggle", (e) => {
    themeBtn.setAttribute("aria-expanded", String(e.newState === "open"));
  });
}

// Scrollspy
const navLinks = Array.from(siteMenu.querySelectorAll("a[href^='#']"));
const sections = Array.from(document.querySelectorAll("main section[id]"));
if (CSS.supports("scroll-target-group: auto")) {
  const syncAriaCurrent = () => {
    const active = siteMenu.querySelector("a:target-current");
    navLinks.forEach((link) => {
      link.setAttribute("aria-current", link === active ? "true" : "false");
    });
  };
  syncAriaCurrent();
  document.addEventListener("scrollend", syncAriaCurrent);
} else {
  const spy = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((link) => {
          const isActive = link.getAttribute("href") === `#${id}`;
          link.classList.toggle("target-current", isActive);
          link.setAttribute("aria-current", String(isActive));
        });
      }
    }
  }, { rootMargin: "-42% 0px -50% 0px", threshold: 0 });
  sections.forEach((sec) => spy.observe(sec));
}

// ── 5. Scroll Progress Bar Fallback & Elevated Header Class ───────────────
const supportsNativeScroll = CSS.supports("(animation-timeline: scroll()) and (animation-range: 0% 100%)");
let scrollRaf = false;

function updateScrollChrome() {
  scrollRaf = false;
  const y = window.scrollY || 0;
  headerEl.classList.toggle("is-scrolled", y > 24);
  if (!supportsNativeScroll) {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    document.documentElement.style.setProperty("--scroll-progress", String(Math.min(1, y / max)));
  }
}

window.addEventListener("scroll", () => {
  if (!scrollRaf) {
    scrollRaf = true;
    requestAnimationFrame(updateScrollChrome);
  }
}, { passive: true });
updateScrollChrome();

// ── 6. Silky Scroll-Triggered Staggered Reveals ───────────────────────────
const revealEls = Array.from(document.querySelectorAll(".reveal"));
if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
  revealEls.forEach((el) => el.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver((entries, obs) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    }
  }, { threshold: 0.08, rootMargin: "0px 0px -32px 0px" });

  // Immediately show elements already inside or above the viewport on load
  const vh = window.innerHeight || 900;
  revealEls.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < vh * 0.96) {
      el.classList.add("is-visible");
    } else {
      revealObserver.observe(el);
    }
  });
}

// ── 7. Damped 3D Magnetic Tilt on Hero Phone (Desktop Hover Only) ─────────
const phoneStage = document.getElementById("phone-stage");
const heroPhone = document.getElementById("hero-phone");
if (phoneStage && heroPhone && matchMedia("(hover: hover)").matches) {
  let targetX = 0, targetY = 0, curX = 0, curY = 0, tiltRaf = null;

  const stepTilt = () => {
    curX += (targetX - curX) * 0.12;
    curY += (targetY - curY) * 0.12;
    heroPhone.style.setProperty("--tilt-x", `${curX.toFixed(2)}deg`);
    heroPhone.style.setProperty("--tilt-y", `${curY.toFixed(2)}deg`);
    if (Math.abs(targetX - curX) > 0.02 || Math.abs(targetY - curY) > 0.02) {
      tiltRaf = requestAnimationFrame(stepTilt);
    } else {
      tiltRaf = null;
    }
  };

  phoneStage.addEventListener("pointermove", (e) => {
    if (motionPaused || prefersReducedMotion()) return;
    const r = phoneStage.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    targetY = px * 8;
    targetX = -py * 8;
    if (!tiltRaf) tiltRaf = requestAnimationFrame(stepTilt);
  });

  phoneStage.addEventListener("pointerleave", () => {
    targetX = 0;
    targetY = 0;
    if (!tiltRaf) tiltRaf = requestAnimationFrame(stepTilt);
  });
}

// ── 8. Pause / Play Ambient Motion (WCAG 2.2.2) ───────────────────────────
const toggleMotionBtn = document.getElementById("toggle-motion-btn");

function updateMotionButtonLabel() {
  const lbl = document.getElementById("toggle-motion-label");
  if (!lbl) return;
  lbl.textContent = I18N[currentLang][motionPaused ? "btn_play_motion" : "btn_pause_motion"];
}

toggleMotionBtn?.addEventListener("click", () => {
  motionPaused = !motionPaused;
  document.body.classList.toggle("motion-paused", motionPaused);
  if (motionPaused && heroPhone) {
    heroPhone.style.setProperty("--tilt-x", "0deg");
    heroPhone.style.setProperty("--tilt-y", "0deg");
  }
  updateMotionButtonLabel();
  syncStackAutoTimer();
});

// ── 9. Feature & 13-Widget Category Filter Chips (View Transition enhanced) ─
document.querySelectorAll("[data-feature-filter]").forEach((chip) => {
  chip.addEventListener("click", () => {
    const filter = chip.dataset.featureFilter;
    withViewTransition(() => {
      document.querySelectorAll("[data-feature-filter]").forEach((c) => {
        c.setAttribute("aria-pressed", String(c === chip));
      });
      document.querySelectorAll("#features-grid .feature-card").forEach((card) => {
        const cats = (card.dataset.fcat || "").split(" ");
        const show = filter === "all" || cats.includes(filter);
        card.hidden = !show;
        if (show) card.classList.add("is-visible");
      });
    });
  });
});

document.querySelectorAll("[data-widget-filter]").forEach((chip) => {
  chip.addEventListener("click", () => {
    const filter = chip.dataset.widgetFilter;
    withViewTransition(() => {
      document.querySelectorAll("[data-widget-filter]").forEach((c) => {
        c.setAttribute("aria-pressed", String(c === chip));
      });
      document.querySelectorAll("#widgets-grid .widget-card").forEach((card) => {
        const cats = (card.dataset.cat || "").split(" ");
        const show = filter === "all" || cats.includes(filter);
        card.hidden = !show;
        if (show) card.classList.add("is-visible");
      });
    });
  });
});

// ── 10. Native Modal Dialog (Changelog) + Fallbacks ───────────────────────
const changelogDialog = document.getElementById("changelog-dialog");
let supportsDisplayTransition;

function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) return false;
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay();
}

async function closeTopLayer(dialog) {
  if (!dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 400))
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }
  dialog.close();
}

if (!("commandForElement" in HTMLButtonElement.prototype)) {
  document.querySelectorAll('[command="show-modal"][commandfor="changelog-dialog"]').forEach((btn) => {
    btn.addEventListener("click", () => changelogDialog.showModal());
  });
  document.querySelectorAll('[command="close"][commandfor="changelog-dialog"]').forEach((btn) => {
    btn.addEventListener("click", () => closeTopLayer(changelogDialog));
  });
}

changelogDialog?.addEventListener("cancel", (e) => {
  e.preventDefault();
  closeTopLayer(changelogDialog);
});

changelogDialog?.addEventListener("close", () => {
  changelogDialog.returnValue = "";
});

if (!("closedBy" in HTMLDialogElement.prototype) && changelogDialog) {
  let pressedOutside = false;
  const outside = (e) => {
    const r = changelogDialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  changelogDialog.addEventListener("pointerdown", (e) => { pressedOutside = outside(e); });
  changelogDialog.addEventListener("pointerup", (e) => {
    if (pressedOutside && outside(e)) closeTopLayer(changelogDialog);
  });
}

// ── 11. Wire Controls & Initialize ────────────────────────────────────────
document.getElementById("lang-toggle")?.addEventListener("click", () => {
  applyLanguage(currentLang === "th" ? "en" : "th");
});

document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
  btn.addEventListener("click", () => setColorScheme(btn.dataset.themeChoice));
});

document.querySelectorAll("[data-seed-choice]").forEach((btn) => {
  btn.addEventListener("click", () => setSeed(btn.dataset.seedChoice));
});

syncThemeControlsFromStorage();
applyLanguage(currentLang);
syncStackAutoTimer();
measureHeaderNav(true);

// ── 12. Interactive Material 3 Preset Studio & Offline QR Encoder ─────────
const GLOW_PRESET_COLORS = {
  CYBER_BLUE: "#2979FF",
  NEON_AURORA: "#00E676",
  SUNSET_GOLD: "#FF9100",
  EMERALD_MIST: "#1DE9B6",
  SAKURA_GLOW: "#FF80AB",
  RGB_RAINBOW: "#D500F9"
};

function encodeUtf8Base64Url(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

function buildPresetRecipeFromStudio() {
  const nameInput = document.getElementById("studio-name");
  const glowEnabledEl = document.getElementById("studio-glow-enabled");
  const blurEnabledEl = document.getElementById("studio-blur-enabled");
  const glowStyleEl = document.getElementById("studio-glow-style");
  const colorModeEl = document.getElementById("studio-color-mode");
  const glowWidthEl = document.getElementById("studio-glow-width");
  const blurIntensityEl = document.getElementById("studio-blur-intensity");
  const refreshEl = document.getElementById("studio-refresh");
  const motionEl = document.getElementById("studio-motion");
  const batteryEl = document.getElementById("studio-battery");
  const activePresetBtn = document.querySelector("[data-glow-preset][aria-pressed='true']");
  const activeSurfaceBtn = document.querySelector("[data-surface-style][aria-pressed='true']");

  const cleanName = (nameInput?.value ?? "").replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim().slice(0, 40) || "My Expressive Setup";
  return {
    v: 1,
    n: cleanName,
    ge: Boolean(glowEnabledEl?.checked),
    gs: glowStyleEl?.value || "AMBIENT_BLOOM",
    gm: colorModeEl?.value || "SYSTEM_DYNAMIC",
    gp: activePresetBtn?.dataset.glowPreset || "CYBER_BLUE",
    gw: Math.max(2, Math.min(12, Number(glowWidthEl?.value || 5))),
    be: Boolean(blurEnabledEl?.checked),
    bi: Math.max(0, Math.min(100, Math.round(Number(blurIntensityEl?.value || 45)))),
    em: Boolean(motionEl?.checked),
    sb: Boolean(batteryEl?.checked),
    wr: refreshEl?.value || "smart_screen_on",
    ws: activeSurfaceBtn?.dataset.surfaceStyle || "surface_tonal"
  };
}

function syncSliderVisuals(slider, outputEl, unitText) {
  if (!slider) return;
  slider.style.setProperty("--control-value", slider.value);
  slider.style.setProperty("--attr-min", slider.min || "0");
  slider.style.setProperty("--attr-max", slider.max || "100");
  slider.setAttribute("aria-valuetext", unitText);
  if (outputEl) outputEl.textContent = unitText;
}

function updateStudioOutput() {
  const studioForm = document.getElementById("studio-form");
  if (!studioForm) return;

  const recipe = buildPresetRecipeFromStudio();
  const widthSlider = document.getElementById("studio-glow-width");
  const blurSlider = document.getElementById("studio-blur-intensity");
  syncSliderVisuals(widthSlider, document.getElementById("studio-glow-width-out"), `${recipe.gw.toFixed(1)}dp`);
  syncSliderVisuals(blurSlider, document.getElementById("studio-blur-intensity-out"), `${recipe.bi}%`);

  const previewGlow = document.getElementById("studio-preview-glow");
  const previewWidget = document.getElementById("studio-preview-widget");
  const previewStyle = document.getElementById("studio-preview-style-label");
  const previewName = document.getElementById("studio-preview-name");
  const previewMeta = document.getElementById("studio-preview-meta");

  const glowColor = recipe.gm === "SYSTEM_DYNAMIC"
    ? "var(--md-primary)"
    : (GLOW_PRESET_COLORS[recipe.gp] || "#2979FF");
  if (previewGlow) {
    previewGlow.style.setProperty("--preview-glow-color", glowColor);
    previewGlow.style.setProperty("--preview-glow-width", `${recipe.gw}px`);
    previewGlow.style.setProperty("--preview-glow-opacity", recipe.ge ? "0.9" : "0");
  }
  if (previewWidget) {
    previewWidget.dataset.surface = recipe.ws;
    previewWidget.style.setProperty("--preview-blur-px", recipe.be ? `${Math.round(recipe.bi * 0.22)}px` : "0px");
  }
  if (previewStyle) previewStyle.textContent = recipe.ws.replaceAll("_", " ").toUpperCase();
  if (previewName) previewName.textContent = recipe.n;
  if (previewMeta) {
    const styleNice = recipe.gs.replaceAll("_", " ").toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
    previewMeta.textContent = `${styleNice} • ${recipe.gw.toFixed(1)}dp • Blur ${recipe.be ? `${recipe.bi}%` : "Off"}`;
  }

  const token = `ZXP1_${encodeUtf8Base64Url(JSON.stringify(recipe))}`;
  const deepLink = `zxlauncher://import-preset?data=${token}`;
  const linkInput = document.getElementById("studio-recipe-link");
  const openLink = document.getElementById("studio-open-link");
  const qrBox = document.getElementById("studio-qr-box");
  if (linkInput) linkInput.value = deepLink;
  if (openLink) openLink.href = deepLink;

  if (qrBox) {
    const byteLen = new TextEncoder().encode(deepLink).length;
    const svg = byteLen <= MAX_QR_UTF8_BYTES
      ? renderQrSvg(deepLink, { label: `QR Code for ${recipe.n}` })
      : "";
    if (svg) {
      qrBox.innerHTML = svg;
    } else {
      qrBox.textContent = I18N[currentLang]?.studio_qr_overflow || "Payload exceeds QR capacity.";
    }
  }
}

document.getElementById("studio-form")?.addEventListener("input", updateStudioOutput);
document.getElementById("studio-form")?.addEventListener("change", updateStudioOutput);
document.querySelectorAll("[data-glow-preset]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-glow-preset]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    const modeSelect = document.getElementById("studio-color-mode");
    if (modeSelect) modeSelect.value = "PRESET";
    updateStudioOutput();
  });
});
document.querySelectorAll("[data-surface-style]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-surface-style]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    updateStudioOutput();
  });
});
document.getElementById("studio-download-btn")?.addEventListener("click", () => {
  const recipe = buildPresetRecipeFromStudio();
  const slug = recipe.n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "zx-preset";
  const blob = new Blob([JSON.stringify(recipe, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${slug}.zxpreset`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

// ── 13. Modern Web Guidance Copy Button (command="--copy" + fallback) ─────
let copyTipTimer = null;
let copyTipFlip = false;

function legacyCopyText(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.cssText = "position:fixed;inset-block-start:-9999px;opacity:0;";
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try { ok = document.execCommand("copy"); } catch (_) {}
  ta.remove();
  return ok;
}

async function handleCopyCommand(target) {
  const text = target && "value" in target ? target.value : (target?.textContent || "");
  if (!text) return;
  let ok = false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      ok = true;
    } else {
      ok = legacyCopyText(text);
    }
  } catch (_) {
    ok = legacyCopyText(text);
  }
  const tip = document.getElementById("studio-copy-tip");
  if (tip && ok) {
    copyTipFlip = !copyTipFlip;
    const msg = I18N[currentLang]?.studio_copied_msg || "Copied";
    tip.textContent = copyTipFlip ? `${msg}\u00A0` : msg;
    tip.classList.add("is-shown");
    clearTimeout(copyTipTimer);
    copyTipTimer = setTimeout(() => {
      tip.classList.remove("is-shown");
    }, 1800);
  }
}

document.addEventListener("command", (e) => {
  if (e.command === "--copy") handleCopyCommand(e.target);
});
if (!("CommandEvent" in window)) {
  document.querySelectorAll('[command="--copy"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("commandfor");
      if (targetId) handleCopyCommand(document.getElementById(targetId));
    });
  });
}

// ── 14. Native Accordion Expand/Collapse All Control ──────────────────────
const guideAccordion = document.getElementById("guide-accordion");
const guideToggleBtn = document.getElementById("guide-toggle-all");

function syncGuideToggleAllLabel() {
  if (!guideAccordion || !guideToggleBtn) return;
  const items = Array.from(guideAccordion.querySelectorAll("details"));
  const allOpen = items.length > 0 && items.every((d) => d.open);
  guideToggleBtn.setAttribute("aria-expanded", String(allOpen));
  const key = allOpen ? "guide_collapse_all" : "guide_expand_all";
  guideToggleBtn.textContent = I18N[currentLang]?.[key] || (allOpen ? "Collapse all" : "Expand all");
}

guideToggleBtn?.addEventListener("click", () => {
  if (!guideAccordion) return;
  const items = Array.from(guideAccordion.querySelectorAll("details"));
  const nextOpen = !items.every((d) => d.open);
  items.forEach((d) => { d.open = nextOpen; });
  syncGuideToggleAllLabel();
});
guideAccordion?.querySelectorAll("details").forEach((d) => {
  d.addEventListener("toggle", syncGuideToggleAllLabel);
});
document.getElementById("lang-toggle")?.addEventListener("click", () => {
  syncGuideToggleAllLabel();
  updateStudioOutput();
});

// ── 15. Live GitHub Release Sync (10-min sessionStorage cache) ────────────
const RELEASE_CACHE_KEY = "zx_latest_releases_v1";
const RELEASE_CACHE_TTL_MS = 10 * 60 * 1000;

async function syncLatestGitHubReleases() {
  let releases = null;
  try {
    const cachedRaw = sessionStorage.getItem(RELEASE_CACHE_KEY);
    if (cachedRaw) {
      const parsed = JSON.parse(cachedRaw);
      if (Date.now() - parsed.ts < RELEASE_CACHE_TTL_MS && Array.isArray(parsed.data)) {
        releases = parsed.data;
      }
    }
  } catch (_) {}

  if (!releases) {
    try {
      const res = await fetch("https://api.github.com/repos/zzxxzzxxzx/ZX-Launcher/releases?per_page=5", {
        signal: typeof AbortSignal?.timeout === "function" ? AbortSignal.timeout(6000) : undefined
      });
      if (!res.ok) return;
      const data = await res.json();
      if (!Array.isArray(data) || data.length === 0) return;
      releases = data;
      try {
        sessionStorage.setItem(RELEASE_CACHE_KEY, JSON.stringify({ ts: Date.now(), data }));
      } catch (_) {}
    } catch (_) {
      return;
    }
  }

  const extractDisplayVersion = (rel) => {
    const rawName = String(rel?.name || "").trim();
    const rawTag = String(rel?.tag_name || "").trim();
    const matched = rawName.match(/v\d+\.\d+\.\d+/i) || rawTag.match(/v\d+\.\d+\.\d+/i);
    return matched ? matched[0] : (rawTag || rawName);
  };

  const latest = releases[0];
  const tag = extractDisplayVersion(latest);
  if (!tag) return;
  const label = latest.prerelease ? `${tag} Pre-release` : tag;
  const apkAsset = Array.isArray(latest.assets)
    ? latest.assets.find((a) => typeof a.name === "string" && a.name.endsWith(".apk"))
    : null;
  const dlUrl = apkAsset?.browser_download_url || latest.html_url;

  const chip = document.getElementById("hero-version-chip");
  const heroBtn = document.getElementById("hero-download-btn");
  const heroLbl = document.getElementById("hero-download-label");
  const dlTitle = document.getElementById("dl-title");
  const dlMeta = document.getElementById("dl-meta");
  const dlBtn = document.getElementById("dl-release-btn");

  if (chip) chip.textContent = label;
  if (heroBtn && dlUrl) heroBtn.href = dlUrl;
  if (heroLbl) heroLbl.textContent = currentLang === "th" ? `ดาวน์โหลด ${tag} APK` : `Download ${tag} APK`;
  if (dlTitle) dlTitle.textContent = currentLang === "th" ? `พร้อมใช้งาน ZX Launcher ${tag}` : `Ready to try ZX Launcher ${tag}`;
  if (dlBtn && dlUrl) dlBtn.href = dlUrl;
  if (dlMeta && apkAsset) {
    const sizeMb = (Number(apkAsset.size || 0) / (1024 * 1024)).toFixed(1);
    const dateStr = String(latest.published_at || "").slice(0, 10);
    dlMeta.textContent = `${apkAsset.name} • ${sizeMb} MB${dateStr ? ` • ${dateStr}` : ""} • Android 8.0+`;
  }

  // Safely prepend live release cards using DOM APIs (no raw innerHTML on markdown body)
  const listEl = document.getElementById("changelog-dialog-body");
  if (listEl && !listEl.dataset.liveSynced) {
    const frag = document.createDocumentFragment();
    releases.slice(0, 3).forEach((rel) => {
      const art = document.createElement("article");
      art.className = "cl-version";
      const head = document.createElement("div");
      head.className = "cl-version-head";
      const h2 = document.createElement("h2");
      const relVer = extractDisplayVersion(rel) || "Release";
      h2.textContent = `${relVer}${rel.prerelease ? " (Pre-release)" : ""}`;
      const dt = document.createElement("span");
      dt.className = "cl-date";
      dt.textContent = String(rel.published_at || "").slice(0, 10);
      head.append(h2, dt);
      art.appendChild(head);

      const lines = String(rel.body || "")
        .split("\n")
        .map((l) => l.replace(/^[-*#>\s]+/, "").trim())
        .filter((l) => l.length > 0)
        .slice(0, 5);
      if (lines.length > 0) {
        const ul = document.createElement("ul");
        lines.forEach((line) => {
          const li = document.createElement("li");
          li.textContent = line;
          ul.appendChild(li);
        });
        art.appendChild(ul);
      }
      frag.appendChild(art);
    });
    listEl.replaceChildren(frag);
    listEl.dataset.liveSynced = "1";
  }
}

updateStudioOutput();
syncGuideToggleAllLabel();
syncLatestGitHubReleases();
