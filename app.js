/* ==========================================================================
   ZX Launcher — Material 3 Expressive Website Controller (ES Module)
   Zero Dependencies • Bilingual TH/EN • Offline Preset Studio QR
   ========================================================================== */

import { renderQrSvg, MAX_QR_UTF8_BYTES } from "./qr.js";

const I18N = {
  th: {
    skip_link: "ข้ามไปยังเนื้อหาหลัก",
    nav_aria: "การนำทางหลัก",
    nav_menu_aria: "เปิดเมนูนำทาง",
    nav_overview: "ภาพรวม",
    nav_features: "ฟีเจอร์",
    nav_widgets: "วิดเจ็ต",
    nav_studio: "พรีเซต",
    nav_guide: "คู่มือ",
    lang_switch_aria: "สลับภาษาเป็นอังกฤษ",
    theme_btn_aria: "ปรับแต่งธีม Material You",
    theme_title: "ธีม Material You",
    btn_close: "ปิด",
    theme_mode_label: "โหมดหน้าจอ",
    theme_system: "ระบบ",
    theme_light: "สว่าง",
    theme_dark: "มืด",
    theme_seed_label: "ชุดสี Dynamic Color",
    cta_download_short: "ดาวน์โหลด",
    hero_title: "หน้าจอหลัก Android ที่เรียบง่าย สะอาด และลื่นไหล",
    hero_desc: "พัฒนาต่อยอดจาก Lawnchair 16 และ AOSP Launcher3 ในดีไซน์ Material 3 Expressive พร้อม 13 วิดเจ็ตในตัว Glass & Blur, Focus Session และความเป็นส่วนตัวที่ควบคุมได้เอง",
    cta_download: "ดาวน์โหลด v16.7.3 APK",
    cta_github: "ซอร์สโค้ด GitHub",
    chip_version: "v16.7.3 Pre-release",
    chip_android: "Android 8.0+",
    phone_aria: "ตัวอย่างหน้าจอหลัก ZX Launcher",
    stack_dots_aria: "สลับการ์ด Smart Stack",
    stack_pause_aria: "หยุดการสลับการ์ดอัตโนมัติ",
    stack_play_aria: "เล่นการสลับการ์ดอัตโนมัติ",
    phone_search_hint: "ค้นหาแอปหรือคำสั่ง…",
    phone_hint: "แตะจุดบน Smart Stack หรือกด ⌘K เพื่อลอง Command Palette 2.0",
    phone_demo_aria: "ทดลองเอฟเฟกต์หน้าจอ",
    demo_seed: "Dynamic Color",
    demo_glow: "Edge Glow",
    demo_wall: "วอลเปเปอร์",
    hl_aria: "ไฮไลต์สำคัญ",
    hl_widgets: "วิดเจ็ตในตัว",
    hl_search: "ตัวค้นหาและคำสั่ง",
    hl_sha: "ตรวจลายเซ็นอัปเดต",
    hl_trackers: "ตัวติดตาม • โอเพนซอร์ส",
    cmd_open_aria: "เปิด Command Palette (Ctrl+K)",
    cmd_title: "Command Palette 2.0",
    cmd_placeholder: "พิมพ์คำสั่ง, ชื่อส่วน หรือคำนวณ เช่น 128 * 4 หรือ 15% of 200…",
    cmd_empty: "ไม่พบคำสั่งที่ตรงกัน",
    cmd_list_aria: "คำสั่งด่วน",
    cmd_hint: "ใช้ ↑↓ เลือก • Enter เพื่อทำงาน • Esc เพื่อปิด",
    feat_title: "ฟีเจอร์หลัก",
    feat_subtitle: "รวมจุดแข็งของ Lawnchair 16 เข้ากับเครื่องมือเฉพาะของ ZX Launcher อย่างลงตัว",
    f1_title: "หน้าโฮมและลิ้นชักแอป",
    f1_desc: "ตารางยืดหยุ่น รองรับจอพับ โฟลเดอร์ Cover Mode แท็บลิ้นชักกำหนดเอง Icon Packs ฟอนต์กำหนดเอง และ Smartspace",
    f2_title: "ค้นหาและท่าทางสั่งงาน",
    f2_desc: "ผู้ให้บริการค้นหากว่า 20 ราย, Command Palette 2.0 สำหรับคำนวณและรันคำสั่งด่วน พร้อม Gestures และ Shake to Action",
    f3_title: "Glass & Blur และ Edge Glow",
    f3_desc: "พื้นผิว Standard / Liquid Glass ทั่วทั้งลอนเชอร์ แสงขอบจอโค้งตามมุมเครื่อง และ One-Tap Preset Modes",
    f4_title: "13 วิดเจ็ต Material 3",
    f4_desc: "วิดเจ็ตในตัว 5 สไตล์พื้นผิว รวม ZX Smart Stack 8-in-1 ปรับความโปร่งใสอัตโนมัติและประหยัดแบตเตอรี่",
    f5_title: "โฟกัสและ Smart Routines",
    f5_desc: "Mindful Launch, Focus Session, สรุปเวลาหน้าจอ 7 วัน และ Routines สลับโหมดอัตโนมัติตามเวลา ชาร์จ หรือ Bluetooth",
    f6_title: "ความปลอดภัยและสำรองข้อมูล",
    f6_desc: "App Lock, Hidden Space + Decoy PIN, Notification Vault, ไฟล์สำรองเข้ารหัส .zxbackup และอัปเดตตรวจ SHA-256",
    wid_title: "13 วิดเจ็ตในตัว",
    wid_subtitle: "ปรับสีตามธีม Material You อัตโนมัติ พร้อม ZX Smart Stack ที่รวม 8 การ์ดไว้ในวิดเจ็ตเดียว",
    wid_filter_aria: "กรองหมวดหมู่วิดเจ็ต",
    wf_all: "ทั้งหมด (13)",
    wf_time: "เวลา & Glance",
    wf_wellbeing: "โฟกัส & สถานะ",
    wf_tools: "เครื่องมือด่วน",
    w1_desc: "นาฬิกา วันที่ และแบตเตอรี่",
    w2_desc: "นาฬิกาแนวตั้งขนาดใหญ่คมชัด",
    w3_desc: "นาฬิกาเข็มสไตล์โมเดิร์น",
    w4_desc: "เกจวัดระดับแบตเตอรี่ชัดเจน",
    w5_desc: "การ์ดปฏิทินและวันที่ประจำวัน",
    w6_desc: "จดโน้ตด่วนซิงก์กับ Vault",
    w7_desc: "ปุ่มลัดตั้งค่าด่วนพร้อมแรงสั่น",
    w8_desc: "แถบค้นหาและ Command Palette",
    w9_desc: "สถานะ RAM และพื้นที่เก็บข้อมูล",
    w10_desc: "เวลาหน้าจอและสวิตช์โฟกัส",
    w11_desc: "เช็กอินนิสัยหรือนับถอยหลัง",
    w12_desc: "ควบคุมเพลงพร้อมปกอัลบั้ม",
    w13_desc: "รวม 8 การ์ดสำคัญ เลือกเปิด-ปิดและจัดลำดับได้เอง พร้อมสลับตามบริบทอัตโนมัติ",
    studio_title: "Preset Studio & QR",
    studio_subtitle: "ปรับ Edge Glow, ความเบลอ และพื้นผิววิดเจ็ต Material 3 แล้วสแกน QR เพื่อนำเข้า ZX Launcher แบบออฟไลน์",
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
    studio_qr_hint: "สแกนด้วยกล้องหรือวางลิงก์ใน Preset Modes → Import Recipe",
    studio_open_app: "เปิดในแอป",
    studio_copy_link: "คัดลอกลิงก์",
    studio_download_file: ".zxpreset",
    studio_quick_label: "พรีเซตเริ่มต้น",
    studio_dynamic_hint: "กำลังใช้สีระบบ — แตะชุดสีเพื่อสลับเป็น Color Preset",
    studio_import_btn: "นำเข้า",
    studio_import_aria: "วางลิงก์ ZXP1_ หรือโค้ดพรีเซต",
    studio_import_apply: "โหลด",
    studio_import_file: "เลือกไฟล์ .zxpreset",
    studio_import_ok: "นำเข้าพรีเซตเรียบร้อยแล้ว",
    studio_import_err: "รูปแบบ ZXP1_ หรือ .zxpreset ไม่ถูกต้อง",
    studio_copied_msg: "คัดลอกแล้ว",
    studio_qr_overflow: "ข้อมูลยาวเกินขนาด QR กรุณาลดชื่อพรีเซตหรือใช้ปุ่มคัดลอกลิงก์",
    guide_title: "ความเป็นส่วนตัวและคู่มือติดตั้ง",
    guide_subtitle: "สิทธิ์ทั้งหมดเป็นทางเลือก พร้อมวิธีตั้งค่าที่จำเป็นสำหรับ Android 13–16 และเครื่องแต่ละแบรนด์",
    perm_table_title: "สิทธิ์ที่แอปใช้งาน",
    th_perm: "สิทธิ์",
    th_purpose: "วัตถุประสงค์",
    th_req: "สถานะ",
    p1_desc: "นับเวลาใช้งานแอปและ Focus Mode",
    p2_desc: "ซ่อนแจ้งเตือนใน Notification Vault",
    p3_desc: "อัปเดต APK ที่ตรวจ SHA-256 แล้ว",
    p4_desc: "ปลดล็อก Protected Apps และ Vault",
    p5_desc: "ล็อกหน้าจอด้วยท่าทางหรือเขย่าเครื่อง",
    p6_desc: "เปิดหน้าจอค้างไว้เมื่อเปิดไทล์",
    status_opt: "ทางเลือก",
    guide_q1_title: "Android 13–16: การตั้งค่าที่ถูกจำกัด",
    guide_q1_body: "ไปที่ การตั้งค่า → แอป → ZX Launcher → จุดสามจุดมุมขวาบน → อนุญาตการตั้งค่าที่ถูกจำกัด (Allow restricted settings) ก่อนเปิด Accessibility หรือ Notification Access",
    guide_q2_title: "ป้องกันแอปถูกปิดเบื้องหลัง (OEM)",
    guide_q2_body: "บน Xiaomi, Samsung, OPPO, Realme, Vivo และ OnePlus ให้ตั้งค่าแบตเตอรี่เป็น ไม่จำกัด (Unrestricted) และเปิด Autostart เพื่อให้วิดเจ็ตและ Focus Session ทำงานต่อเนื่อง",
    guide_q3_title: "ตรวจสอบ SHA-256 และ .zxbackup v2",
    guide_q3_body: "ตัวอัปเดตในแอปตรวจลายเซ็น APK และ SHA-256 แบบ Fail-closed เสมอ และไฟล์ .zxbackup v2 เข้ารหัสแบบสตรีมมิงครอบคลุม Layout, Widgets และ Routines",
    guide_q4_title: "นำเข้าพรีเซตจาก QR / .zxpreset",
    guide_q4_body: "ลิงก์ ZXP1_ และไฟล์ .zxpreset เก็บเฉพาะค่าตกแต่งหน้าจอ ไม่มีข้อมูลส่วนตัว ทุกการนำเข้าจะแสดงพรีวิวให้คุณยืนยันก่อนใช้งานเสมอ",
    dl_title: "พร้อมใช้งาน ZX Launcher v16.7.3",
    dl_desc: "ติดตั้งแยกจาก Lawnchair ได้อย่างปลอดภัยด้วยแพ็กเกจ com.zzxxzzxxzx.zxlauncher",
    dl_btn_release: "ดาวน์โหลด APK",
    dl_btn_notes: "ดูบันทึกการเปลี่ยนแปลง",
    channel_switch_aria: "เลือกช่องทางเวอร์ชัน",
    channel_pre: "Pre-release",
    channel_stable: "Stable",
    s1_title: "ดาวน์โหลดไฟล์ APK",
    s1_desc: "รับไฟล์ ZXLauncher.16.apk ล่าสุดจาก GitHub Releases",
    s2_title: "ติดตั้งลงบนอุปกรณ์",
    s2_desc: "รองรับ Android 8.0+ และ Dynamic Color บน Android 12+",
    s3_title: "ตั้งเป็นหน้าจอหลักเริ่มต้น",
    s3_desc: "การตั้งค่า → แอป → แอปเริ่มต้น → แอปหน้าแรก",
    s4_title: "เลือกเปิดเฉพาะสิทธิ์ที่ต้องการ",
    s4_desc: "ตั้งค่าเริ่มต้นผ่าน Setup Wizard 4 ขั้นตอน",
    footer_credits: "พัฒนาต่อยอดจาก Lawnchair 16 และ AOSP Launcher3 • Apache License 2.0",
    cl_dialog_title: "บันทึกการเปลี่ยนแปลง ZX Launcher",
    cl_1673_1: "แก้ไขหน้า Create/Restore Backup แนวตั้งให้เลื่อนได้ รองรับ imePadding() และซ่อนพรีวิวว่าง",
    cl_1673_2: "ตรวจสอบ launcher.db ก่อนเขียนทับฐานข้อมูลจริง ใช้ URL-safe Base64 และล้างไฟล์ชั่วคราวอัตโนมัติ",
    cl_1673_3: "ปรับปรุง Auto-Backup ให้เผยแพร่ไฟล์ใหม่ก่อนลบไฟล์เดิม และแสดงข้อความ error ล่าสุดในหน้าตั้งค่า",
    cl_1673_4: "แก้ป้ายใช้งานอยู่ใน Layout Profiles ไม่ให้ถูกชื่อยาวดันตกขอบ และเพิ่มคำแปล EN/TH",
    cl_1672_1: "ใช้ระบบ Glass & Blur จาก Lawnchair ต้นน้ำเต็มรูปแบบ (Standard / Liquid Glass และ fallback Shizuku)",
    cl_1672_2: "เพิ่มตัวเลือกซ่อนแอป Private Space ในผลค้นหา (#7802)",
    cl_1672_3: "ซิงก์ Lawnchair 16-dev 43 commits พร้อมคำแปลไทย 42 คีย์",
    cl_1671_1: "จัดระเบียบหน้า Settings ใหม่เป็น 3 หมวด Material 3 Expressive",
    cl_1671_2: "ลบเมนูที่ไม่ได้ใช้และรายการซ้ำซ้อนทั่วหน้าตั้งค่า",
    cl_1671_3: "รวมรายการค้นหาการตั้งค่าที่ซ้ำกันและเชื่อมต่อสวิตช์ searchResultApps",
    cl_1670_1: "ยกเครื่องวิดเจ็ตทั้ง 13 ตัวเป็น Material 3 Expressive พร้อม 5 สไตล์พื้นผิวและ ZX Smart Stack 8-in-1",
    cl_1670_2: "เพิ่ม Focus Session, Smart Routines 2.0, Command Palette 2.0 และ Notification Digest",
    cl_1670_3: "เปิดตัว Preset Recipes QR (ZXP1_ / .zxpreset) แบบออฟไลน์",
    fab_top_aria: "กลับขึ้นด้านบน"
  },
  en: {
    skip_link: "Skip to main content",
    nav_aria: "Primary navigation",
    nav_menu_aria: "Open navigation menu",
    nav_overview: "Overview",
    nav_features: "Features",
    nav_widgets: "Widgets",
    nav_studio: "Presets",
    nav_guide: "Guide",
    lang_switch_aria: "Switch language to Thai",
    theme_btn_aria: "Customize Material You theme",
    theme_title: "Material You Theme",
    btn_close: "Close",
    theme_mode_label: "Display Mode",
    theme_system: "System",
    theme_light: "Light",
    theme_dark: "Dark",
    theme_seed_label: "Dynamic Color",
    cta_download_short: "Download",
    hero_title: "A clean, fast Android launcher built with Material 3",
    hero_desc: "Built on Lawnchair 16 and AOSP Launcher3 with Material 3 Expressive design, 13 native widgets, Glass & Blur, Focus Session, and opt-in privacy controls.",
    cta_download: "Download v16.7.3 APK",
    cta_github: "GitHub Source",
    chip_version: "v16.7.3 Pre-release",
    chip_android: "Android 8.0+",
    phone_aria: "ZX Launcher home screen preview",
    stack_dots_aria: "Switch Smart Stack card",
    stack_pause_aria: "Pause auto-cycling cards",
    stack_play_aria: "Resume auto-cycling cards",
    phone_search_hint: "Search apps or commands…",
    phone_hint: "Tap Smart Stack dots or press ⌘K to try Command Palette 2.0",
    phone_demo_aria: "Preview screen effects",
    demo_seed: "Dynamic Color",
    demo_glow: "Edge Glow",
    demo_wall: "Wallpaper",
    hl_aria: "Key highlights",
    hl_widgets: "Native Widgets",
    hl_search: "Search & Commands",
    hl_sha: "Verified Updates",
    hl_trackers: "Trackers • Open Source",
    cmd_open_aria: "Open Command Palette (Ctrl+K)",
    cmd_title: "Command Palette 2.0",
    cmd_placeholder: "Type a command, section, or math like 128 * 4 or 15% of 200…",
    cmd_empty: "No matching commands found",
    cmd_list_aria: "Quick commands",
    cmd_hint: "↑↓ Navigate • Enter Run • Esc Close",
    feat_title: "Core Features",
    feat_subtitle: "Lawnchair 16 fundamentals paired with focused ZX Launcher tools.",
    f1_title: "Home Screen & App Drawer",
    f1_desc: "Flexible grids, foldable support, Cover Mode folders, custom drawer tabs, Icon Packs, custom fonts, and Smartspace.",
    f2_title: "Search & Gestures",
    f2_desc: "20+ search providers, Command Palette 2.0 for math and quick actions, plus gestures and Shake to Action.",
    f3_title: "Glass & Blur & Edge Glow",
    f3_desc: "Launcher-wide Standard / Liquid Glass surfaces, hardware-rounded Edge Glow, and One-Tap Preset Modes.",
    f4_title: "13 Material 3 Widgets",
    f4_desc: "5 surface styles including the 8-in-1 ZX Smart Stack with adaptive transparency and battery-aware refresh.",
    f5_title: "Focus & Smart Routines",
    f5_desc: "Mindful Launch, Focus Session, 7-day usage insights, and automatic schedule, charging, or Bluetooth routines.",
    f6_title: "Privacy & Backup",
    f6_desc: "App Lock, Hidden Space with Decoy PIN, Notification Vault, encrypted .zxbackup files, and SHA-256 updates.",
    wid_title: "13 Native Widgets",
    wid_subtitle: "Automatically follows your Material You theme, led by the 8-in-1 ZX Smart Stack.",
    wid_filter_aria: "Filter widgets by category",
    wf_all: "All (13)",
    wf_time: "Time & Glance",
    wf_wellbeing: "Focus & Status",
    wf_tools: "Quick Tools",
    w1_desc: "Clock, date, and battery status",
    w2_desc: "Bold high-contrast vertical clock",
    w3_desc: "Modern analog clock dial",
    w4_desc: "At-a-glance battery gauge",
    w5_desc: "Daily calendar and date card",
    w6_desc: "Quick notes synced with Vault",
    w7_desc: "Tactile system toggle shortcuts",
    w8_desc: "Search pill & Command Palette",
    w9_desc: "RAM and storage snapshot",
    w10_desc: "Screen time and Focus toggle",
    w11_desc: "Habit streaks or date countdown",
    w12_desc: "Playback controls with art",
    w13_desc: "Customizable 8-card stack with reorder and optional Smart Context.",
    studio_title: "Preset Studio & QR",
    studio_subtitle: "Configure Edge Glow, blur, and Material 3 widget surfaces, then scan the offline QR to import into ZX Launcher.",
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
    studio_qr_hint: "Scan with your camera or paste in Preset Modes → Import Recipe",
    studio_open_app: "Open in App",
    studio_copy_link: "Copy Link",
    studio_download_file: ".zxpreset",
    studio_quick_label: "Quick Presets",
    studio_dynamic_hint: "Follows system color — tap a preset to switch to Color Preset",
    studio_import_btn: "Import",
    studio_import_aria: "Paste ZXP1_ link or preset code",
    studio_import_apply: "Load",
    studio_import_file: "Choose .zxpreset file",
    studio_import_ok: "Preset imported into studio",
    studio_import_err: "Invalid ZXP1_ link or .zxpreset file",
    studio_copied_msg: "Copied",
    studio_qr_overflow: "Payload exceeds QR capacity. Shorten the name or use Copy Link.",
    guide_title: "Privacy & Setup Guide",
    guide_subtitle: "Every sensitive permission is optional, with quick setup tips for Android 13–16 and OEM devices.",
    perm_table_title: "Permissions",
    th_perm: "Permission",
    th_purpose: "Purpose",
    th_req: "Status",
    p1_desc: "App usage timer and Focus Mode",
    p2_desc: "Hides alerts in Notification Vault",
    p3_desc: "Installs SHA-256 verified APKs",
    p4_desc: "Unlocks Protected Apps and Vault",
    p5_desc: "Locks screen via gestures or shake",
    p6_desc: "Keeps screen awake for Caffeine tile",
    status_opt: "Optional",
    guide_q1_title: "Android 13–16: Restricted Settings",
    guide_q1_body: "Go to Settings → Apps → ZX Launcher → 3-dot menu → Allow restricted settings before enabling Accessibility or Notification Access.",
    guide_q2_title: "Prevent OEM Background Killing",
    guide_q2_body: "On Xiaomi, Samsung, OPPO, Realme, Vivo, and OnePlus, set battery mode to Unrestricted and enable Autostart so widgets and Focus Session stay active.",
    guide_q3_title: "SHA-256 Checks & .zxbackup v2",
    guide_q3_body: "The in-app updater uses fail-closed APK signature and SHA-256 verification. .zxbackup v2 encrypts layouts, widgets, and routines via streaming crypto.",
    guide_q4_title: "Importing Presets (QR / .zxpreset)",
    guide_q4_body: "ZXP1_ links and .zxpreset files store only non-sensitive visual preferences, and every import requires preview confirmation before applying.",
    dl_title: "Ready to try ZX Launcher v16.7.3",
    dl_desc: "Installs safely alongside Lawnchair using isolated package com.zzxxzzxxzx.zxlauncher.",
    dl_btn_release: "Download APK",
    dl_btn_notes: "Release Notes",
    channel_switch_aria: "Select release channel",
    channel_pre: "Pre-release",
    channel_stable: "Stable",
    s1_title: "Download the APK",
    s1_desc: "Grab the latest ZXLauncher.16.apk from GitHub Releases.",
    s2_title: "Install on your device",
    s2_desc: "Supports Android 8.0+ with Dynamic Color on Android 12+.",
    s3_title: "Set as Default Home App",
    s3_desc: "Settings → Apps → Default apps → Home app.",
    s4_title: "Enable only what you need",
    s4_desc: "Configure quickly with the 4-step Setup Wizard.",
    footer_credits: "Built on Lawnchair 16 and AOSP Launcher3 • Apache License 2.0",
    cl_dialog_title: "ZX Launcher Changelog",
    cl_1673_1: "Fixed portrait scrolling and imePadding() on Create/Restore Backup and hid blank 1×1 previews.",
    cl_1673_2: "Validated launcher.db in staging before replacing live data, using URL-safe Base64 and automatic temp cleanup.",
    cl_1673_3: "Hardened Auto-Backup replacement order and surfaced the latest error inline.",
    cl_1673_4: "Prevented long Layout Profile names from clipping the Active badge and added EN/TH strings.",
    cl_1672_1: "Adopted upstream Lawnchair's Glass & Blur (Standard / Liquid Glass and Shizuku live wallpaper fallback).",
    cl_1672_2: "Added Hide Private Space apps in search results (#7802).",
    cl_1672_3: "Synced 43 upstream Lawnchair 16-dev commits plus 42 Thai strings.",
    cl_1671_1: "Reorganized Settings into 3 clean Material 3 Expressive sections.",
    cl_1671_2: "Removed unused and duplicate settings entries across the dashboard.",
    cl_1671_3: "Merged duplicate Settings Search items and wired searchResultApps toggle.",
    cl_1670_1: "Material 3 Expressive overhaul for all 13 widgets with 5 surface styles and 8-in-1 ZX Smart Stack.",
    cl_1670_2: "Added Focus Session, Smart Routines 2.0, Command Palette 2.0, and Notification Digest.",
    cl_1670_3: "Launched offline Preset Recipes QR (ZXP1_ / .zxpreset).",
    fab_top_aria: "Back to top"
  }
};

const SEED_LIST = ["sky", "emerald", "amber", "sakura", "lavender", "crimson", "teal", "mono"];
const SEED_HEX = {
  sky: "#1E90FF",
  emerald: "#00897B",
  amber: "#D97706",
  sakura: "#C2185B",
  lavender: "#6750A4",
  crimson: "#C62828",
  teal: "#006A6A",
  mono: "#525866"
};

const STACK_CARDS = {
  th: [
    { label: "Glance", main: "09:41", sub: "ศุกร์ 25 ธ.ค. • แบต 88%" },
    { label: "Now Playing", main: "Calm Focus", sub: "Lo-Fi Radio • กำลังเล่น" },
    { label: "Battery", main: "88%", sub: "31°C • ใช้งานได้ ~11 ชม." },
    { label: "Screen Time", main: "2ชม. 14น.", sub: "ลดลง 18% จากเมื่อวาน" },
    { label: "Calendar", main: "25 ธ.ค.", sub: "ไม่มีนัดหมายในช่วงเช้า" },
    { label: "Quick Note", main: "เตรียมปล่อยเว็บ", sub: "ซิงก์กับ Vault" },
    { label: "Focus Timer", main: "25:00", sub: "โฟกัสลึก • ปิดกั้นแจ้งเตือน" },
    { label: "Habit & Countdown", main: "14 วัน", sub: "อ่านหนังสือ 20 น. • เช็กอินแล้ว" }
  ],
  en: [
    { label: "Glance", main: "09:41", sub: "Fri, 25 Dec • Battery 88%" },
    { label: "Now Playing", main: "Calm Focus", sub: "Lo-Fi Radio • Playing" },
    { label: "Battery", main: "88%", sub: "31°C • ~11h remaining" },
    { label: "Screen Time", main: "2h 14m", sub: "18% lower than yesterday" },
    { label: "Calendar", main: "25 Dec", sub: "Clear morning schedule" },
    { label: "Quick Note", main: "Ship site", sub: "Synced with Vault" },
    { label: "Focus Timer", main: "25:00", sub: "Deep Work • Shielding alerts" },
    { label: "Habit & Countdown", main: "14 Days", sub: "Read 20m • Checked in" }
  ]
};

let currentLang = (() => {
  try {
    const saved = localStorage.getItem("zx-lang");
    if (saved === "th" || saved === "en") return saved;
  } catch (_) {}
  return "th";
})();

let stackIndex = 0;
let activeReleaseChannel = "prerelease";
const releaseChannels = {
  prerelease: {
    tag: "v16.7.3",
    prerelease: true,
    dlUrl: "https://github.com/zzxxzzxxzx/ZX-Launcher/releases",
    metaText: "ZXLauncher.16.apk • Android 8.0+ (API 26+) • Apache 2.0"
  },
  stable: {
    tag: "v16.5.0",
    prerelease: false,
    dlUrl: "https://github.com/zzxxzzxxzx/ZX-Launcher/releases/download/v16.5.0/ZXLauncher.16.apk",
    metaText: "ZXLauncher.16.apk • 18.4 MB • 2026-12-18 • Android 8.0+"
  }
};

const prefersReducedMotion = () =>
  typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const supportsViewTransitions = () =>
  typeof document.startViewTransition === "function" && !prefersReducedMotion();

function replayAnimationClass(el, className) {
  if (!el || prefersReducedMotion()) return;
  el.classList.remove(className);
  void el.offsetWidth;
  el.classList.add(className);
}

// ── 1. Live Clocks, Dates & Smart Stack 8-in-1 ────────────────────────────
function syncLiveClocksAndDates() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const timeStr = `${hh}:${mm}`;

  const statusTime = document.getElementById("phone-status-time");
  const wHh = document.getElementById("w-live-hh");
  const wMm = document.getElementById("w-live-mm");
  const vHh = document.getElementById("w-vert-hh");
  const vMm = document.getElementById("w-vert-mm");
  if (statusTime) statusTime.textContent = timeStr;
  if (wHh) wHh.textContent = hh;
  if (wMm) wMm.textContent = mm;
  if (vHh) vHh.textContent = hh;
  if (vMm) vMm.textContent = mm;

  let shortDateEn = "Fri, 25 Dec";
  let shortDateTh = "ศ. 25 ธ.ค.";
  let calShortTh = "25 ธ.ค.";
  let calShortEn = "25 Dec";
  let calMonth = "DEC 2026";
  let calDay = String(now.getDate());
  let calWeekday = "Friday";

  try {
    shortDateEn = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short" }).format(now);
    shortDateTh = new Intl.DateTimeFormat("th-TH", { weekday: "short", day: "numeric", month: "short" }).format(now);
    calShortTh = new Intl.DateTimeFormat("th-TH", { day: "numeric", month: "short" }).format(now);
    calShortEn = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" }).format(now);
    const locale = currentLang === "th" ? "th-TH" : "en-US";
    calMonth = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" }).format(now).toUpperCase();
    calWeekday = new Intl.DateTimeFormat(locale, { weekday: "long" }).format(now);
  } catch (_) {}

  STACK_CARDS.th[0] = { label: "Glance", main: timeStr, sub: `${shortDateTh} • แบต 88%` };
  STACK_CARDS.en[0] = { label: "Glance", main: timeStr, sub: `${shortDateEn} • Battery 88%` };
  STACK_CARDS.th[4] = { label: "Calendar", main: calShortTh, sub: "ไม่มีนัดหมายในช่วงเช้า" };
  STACK_CARDS.en[4] = { label: "Calendar", main: calShortEn, sub: "Clear morning schedule" };

  const glanceDateEl = document.getElementById("w-glance-date");
  if (glanceDateEl) {
    glanceDateEl.textContent = `${currentLang === "th" ? shortDateTh : shortDateEn} • 88%`;
  }
  const calMonthEl = document.getElementById("w-cal-month");
  const calDayEl = document.getElementById("w-cal-day");
  const calWeekdayEl = document.getElementById("w-cal-weekday");
  if (calMonthEl) calMonthEl.textContent = calMonth;
  if (calDayEl) calDayEl.textContent = calDay;
  if (calWeekdayEl) calWeekdayEl.textContent = calWeekday;

  if (stackIndex === 0 || stackIndex === 4) {
    updateStackView();
  }
}

const stackCardEl = document.querySelector(".smart-stack-card");
const stackPauseBtn = document.getElementById("stack-pause-btn");
let stackAutoTimer = null;
let stackHoverPaused = false;
let stackUserPaused = false;

function isStackPaused() {
  return stackHoverPaused || stackUserPaused;
}

function updateStackPauseButton() {
  if (!stackPauseBtn) return;
  stackPauseBtn.classList.toggle("is-paused", stackUserPaused);
  const key = stackUserPaused ? "stack_play_aria" : "stack_pause_aria";
  stackPauseBtn.setAttribute("aria-label", I18N[currentLang]?.[key] || (stackUserPaused ? "Resume" : "Pause"));
}

function renderStackDots() {
  const dotsWrap = document.getElementById("hero-stack-dots");
  if (!dotsWrap) return;
  if (dotsWrap.children.length === 0) {
    STACK_CARDS[currentLang].forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "stack-dot";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-label", item.label);
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (idx === stackIndex) return;
        const dir = idx > stackIndex ? "next" : "prev";
        stackIndex = idx;
        updateStackView(dir);
        restartStackAutoCycle();
      });
      btn.addEventListener("keydown", (e) => {
        const total = STACK_CARDS[currentLang].length;
        let nextIdx = null;
        if (e.key === "ArrowRight") nextIdx = (idx + 1) % total;
        else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + total) % total;
        else if (e.key === "Home") nextIdx = 0;
        else if (e.key === "End") nextIdx = total - 1;
        if (nextIdx !== null) {
          e.preventDefault();
          const dir = nextIdx > stackIndex ? "next" : "prev";
          stackIndex = nextIdx;
          updateStackView(dir);
          dotsWrap.children[nextIdx]?.focus();
          restartStackAutoCycle();
        }
      });
      dotsWrap.appendChild(btn);
    });
  }
  Array.from(dotsWrap.children).forEach((dot, idx) => {
    dot.setAttribute("aria-selected", String(idx === stackIndex));
    dot.setAttribute("aria-label", STACK_CARDS[currentLang][idx].label);
  });
}

function updateStackView(direction = null) {
  const card = STACK_CARDS[currentLang][stackIndex] || STACK_CARDS[currentLang][0];
  const label = document.getElementById("hero-stack-label");
  const main = document.getElementById("hero-stack-main");
  const sub = document.getElementById("hero-stack-sub");
  const body = document.getElementById("hero-stack-body");
  if (label) label.textContent = card.label;
  if (main) main.textContent = card.main;
  if (sub) sub.textContent = card.sub;
  if (body && direction) {
    body.classList.remove("is-swap-next", "is-swap-prev");
    replayAnimationClass(body, direction === "prev" ? "is-swap-prev" : "is-swap-next");
  }
  renderStackDots();
}

function restartStackAutoCycle() {
  clearInterval(stackAutoTimer);
  const bar = document.getElementById("hero-stack-progress-bar");
  if (prefersReducedMotion()) {
    if (bar) bar.classList.remove("is-running");
    return;
  }
  if (bar) {
    bar.classList.remove("is-running");
    void bar.offsetWidth;
    if (!isStackPaused()) bar.classList.add("is-running");
  }
  if (isStackPaused()) return;
  stackAutoTimer = setInterval(() => {
    if (document.hidden || isStackPaused()) return;
    stackIndex = (stackIndex + 1) % STACK_CARDS[currentLang].length;
    updateStackView("next");
    if (bar) {
      bar.classList.remove("is-running");
      void bar.offsetWidth;
      bar.classList.add("is-running");
    }
  }, 4500);
}

if (stackPauseBtn) {
  stackPauseBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    stackUserPaused = !stackUserPaused;
    updateStackPauseButton();
    restartStackAutoCycle();
  });
}

if (stackCardEl) {
  stackCardEl.addEventListener("click", (e) => {
    if (e.target.closest(".stack-dot") || e.target.closest("#stack-pause-btn")) return;
    stackIndex = (stackIndex + 1) % STACK_CARDS[currentLang].length;
    updateStackView("next");
    restartStackAutoCycle();
  });
  stackCardEl.addEventListener("pointerenter", () => {
    stackHoverPaused = true;
    clearInterval(stackAutoTimer);
    document.getElementById("hero-stack-progress-bar")?.classList.remove("is-running");
  });
  stackCardEl.addEventListener("pointerleave", () => {
    stackHoverPaused = false;
    restartStackAutoCycle();
  });
  stackCardEl.addEventListener("focusin", () => {
    stackHoverPaused = true;
    clearInterval(stackAutoTimer);
    document.getElementById("hero-stack-progress-bar")?.classList.remove("is-running");
  });
  stackCardEl.addEventListener("focusout", () => {
    stackHoverPaused = false;
    restartStackAutoCycle();
  });
}

// ── 2. Sliding M3 Active Indicators (Nav & Segmented Controls) ────────────
const headerEl = document.getElementById("site-header");
const headerInner = headerEl?.querySelector(".header-inner");
const siteMenu = document.getElementById("site-menu");
const menuBtn = document.getElementById("menu-button");
const themeBtn = document.getElementById("theme-studio-btn");
const themePopover = document.getElementById("theme-popover");

function updateNavIndicator(explicitLink = null) {
  if (!headerEl || !siteMenu) return;
  if (!headerEl.classList.contains("is-wide")) {
    siteMenu.classList.remove("has-indicator");
    siteMenu.style.setProperty("--nav-pill-o", "0");
    return;
  }
  const active = explicitLink || siteMenu.querySelector("a.target-current") || siteMenu.querySelector("a");
  if (!active || active.offsetWidth === 0) {
    siteMenu.style.setProperty("--nav-pill-o", "0");
    return;
  }
  siteMenu.style.setProperty("--nav-pill-x", `${active.offsetLeft}px`);
  siteMenu.style.setProperty("--nav-pill-w", `${active.offsetWidth}px`);
  siteMenu.style.setProperty("--nav-pill-o", "1");
  siteMenu.classList.add("has-indicator");
}

function updateSegmentedIndicator(group) {
  if (!group) return;
  const active = group.querySelector("button[aria-pressed='true']");
  if (!active || active.offsetWidth === 0) return;
  group.style.setProperty("--seg-x", `${active.offsetLeft}px`);
  group.style.setProperty("--seg-w", `${active.offsetWidth}px`);
  group.style.setProperty("--seg-o", "1");
  group.classList.add("has-indicator");
}

function updateAllSegmentedIndicators() {
  document.querySelectorAll(".m3-segmented").forEach(updateSegmentedIndicator);
}

// ── 3. Language Switcher (TH / EN) ────────────────────────────────────────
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
  if (langLabel) langLabel.textContent = lang === "th" ? "TH / EN" : "EN / TH";
  const cmdInput = document.getElementById("cmd-input");
  if (cmdInput) cmdInput.placeholder = dict.cmd_placeholder;
  document.title = lang === "th"
    ? "ZX Launcher — ลอนเชอร์ Android สไตล์ Material 3"
    : "ZX Launcher — Material 3 Android Launcher";

  updateStackPauseButton();
  syncLiveClocksAndDates();
  updateStackView();
  applyLiveReleaseLabels();
  updateStudioOutput();
  measureHeaderNav();
  requestAnimationFrame(() => {
    updateNavIndicator();
    updateAllSegmentedIndicators();
  });
}

function applyLiveReleaseLabels() {
  const info = releaseChannels[activeReleaseChannel] || releaseChannels.prerelease;
  const { tag, prerelease, dlUrl, metaText } = info;
  const chip = document.getElementById("hero-version-chip");
  const heroBtn = document.getElementById("hero-download-btn");
  const heroLbl = document.getElementById("hero-download-label");
  const dlTitle = document.getElementById("dl-title");
  const dlMeta = document.getElementById("dl-meta");
  const dlBtn = document.getElementById("dl-release-btn");
  const dlLbl = document.getElementById("dl-release-label");

  if (chip) chip.textContent = prerelease ? `${tag} Pre-release` : `${tag} Stable`;
  if (heroBtn && dlUrl) heroBtn.href = dlUrl;
  const btnText = currentLang === "th" ? `ดาวน์โหลด ${tag} APK` : `Download ${tag} APK`;
  if (heroLbl) heroLbl.textContent = btnText;
  if (dlLbl) dlLbl.textContent = btnText;
  if (dlTitle) dlTitle.textContent = currentLang === "th" ? `พร้อมใช้งาน ZX Launcher ${tag}` : `Ready to try ZX Launcher ${tag}`;
  if (dlBtn && dlUrl) dlBtn.href = dlUrl;
  if (dlMeta && metaText) dlMeta.textContent = metaText;

  document.querySelectorAll("[data-channel-ver='prerelease']").forEach((el) => {
    el.textContent = releaseChannels.prerelease.tag;
  });
  document.querySelectorAll("[data-channel-ver='stable']").forEach((el) => {
    el.textContent = releaseChannels.stable.tag;
  });
  document.querySelectorAll("[data-release-channel]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.releaseChannel === activeReleaseChannel));
  });
  document.querySelectorAll(".channel-switch").forEach(updateSegmentedIndicator);
}

function setReleaseChannel(channel) {
  if (channel !== "prerelease" && channel !== "stable") return;
  if (activeReleaseChannel === channel) return;
  activeReleaseChannel = channel;
  applyLiveReleaseLabels();
  ["hero-version-chip", "hero-download-label", "dl-title", "dl-meta", "dl-release-label"].forEach((id) => {
    replayAnimationClass(document.getElementById(id), "is-bump");
  });
}

// ── 4. Material You Color Scheme, Dynamic Seeds & Circular Reveal ─────────
const metaScheme = document.querySelector('meta[name="color-scheme"]');

function syncThemeColorMeta() {
  const bg = getComputedStyle(document.documentElement).getPropertyValue("--md-bg").trim();
  if (!bg) return;
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.setAttribute("content", bg);
  });
}

function syncDemoSeedControls(seed) {
  const seedBtn = document.getElementById("demo-seed-btn");
  const seedDot = document.getElementById("demo-seed-dot");
  if (seedBtn) seedBtn.setAttribute("aria-pressed", String(seed !== "sky"));
  if (seedDot) seedDot.style.setProperty("--seed-dot-color", SEED_HEX[seed] || SEED_HEX.sky);
}

function runThemeTransition(originEl, updateFn) {
  if (!supportsViewTransitions() || !originEl) {
    updateFn();
    syncThemeColorMeta();
    return;
  }
  const rect = originEl.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );
  const root = document.documentElement;
  root.style.setProperty("--vt-x", `${x}px`);
  root.style.setProperty("--vt-y", `${y}px`);
  root.style.setProperty("--vt-r", `${endRadius}px`);
  root.classList.add("is-theme-vt");

  const transition = document.startViewTransition(() => {
    updateFn();
    syncThemeColorMeta();
  });
  transition.finished.finally(() => {
    root.classList.remove("is-theme-vt");
  });
}

function setColorScheme(choice, originEl = null) {
  runThemeTransition(originEl, () => {
    if (choice === "system") {
      if (metaScheme) metaScheme.content = "light dark";
      delete document.documentElement.dataset.theme;
      try { localStorage.removeItem("zx-color-scheme"); } catch (_) {}
    } else {
      if (metaScheme) metaScheme.content = choice;
      document.documentElement.dataset.theme = choice;
      try { localStorage.setItem("zx-color-scheme", choice); } catch (_) {}
    }
    document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.themeChoice === choice));
    });
    const themeGroup = themePopover?.querySelector(".m3-segmented");
    if (themeGroup) updateSegmentedIndicator(themeGroup);
  });
}

function setSeed(seed, originEl = null) {
  const safeSeed = SEED_LIST.includes(seed) ? seed : "sky";
  runThemeTransition(originEl, () => {
    if (safeSeed === "sky") {
      delete document.documentElement.dataset.seed;
    } else {
      document.documentElement.dataset.seed = safeSeed;
    }
    try { localStorage.setItem("zx-seed", safeSeed); } catch (_) {}
    document.querySelectorAll("[data-seed-choice]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.seedChoice === safeSeed));
    });
    syncDemoSeedControls(safeSeed);
  });
}

function syncThemeControlsFromStorage() {
  let scheme = "system";
  let seed = "sky";
  try {
    const s = localStorage.getItem("zx-color-scheme");
    if (s === "light" || s === "dark") scheme = s;
    const sd = localStorage.getItem("zx-seed");
    if (sd && SEED_LIST.includes(sd)) seed = sd;
  } catch (_) {}
  document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.themeChoice === scheme));
  });
  document.querySelectorAll("[data-seed-choice]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.seedChoice === seed));
  });
  syncDemoSeedControls(seed);
  syncThemeColorMeta();
}

window.matchMedia?.("(prefers-color-scheme: dark)").addEventListener("change", () => {
  if (!document.documentElement.dataset.theme) syncThemeColorMeta();
});

// ── 5. Top-Layer Transitions Helper (Dialogs & Popovers) ──────────────────
let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    return false;
  }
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
  return Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());
}

async function closeTopLayer(element) {
  if (!element) return;
  const isDialog = element.tagName === "DIALOG";
  if (isDialog && !element.open) return;
  if (!isDialog && !element.matches?.(":popover-open")) return;

  if (!supportsTopLayerExit() && !prefersReducedMotion()) {
    element.setAttribute("data-closing", "");
    const animations = element.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 800))
      ]);
    }
    if (!element.hasAttribute("data-closing")) return;
    element.removeAttribute("data-closing");
  }

  if (isDialog) element.close();
  else if (typeof element.hidePopover === "function") element.hidePopover();
}

function syncModalOpenClass() {
  const anyOpen = Boolean(document.querySelector("dialog[open]"));
  document.documentElement.classList.toggle("has-modal-open", anyOpen);
}

function wireModalDialog(dialog) {
  if (!dialog) return;
  dialog.addEventListener("close", () => {
    dialog.removeAttribute("data-closing");
    dialog.returnValue = "";
    syncModalOpenClass();
  });
  dialog.addEventListener("cancel", (event) => {
    if (!supportsTopLayerExit()) {
      event.preventDefault();
      closeTopLayer(dialog);
    }
  });
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    let pressedOutside = false;
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    dialog.addEventListener("pointerdown", (e) => { pressedOutside = isOutside(e); });
    dialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && isOutside(e)) closeTopLayer(dialog);
    });
  }
}

function openModalDialog(dialog) {
  if (!dialog || dialog.open) return;
  dialog.removeAttribute("data-closing");
  dialog.showModal();
  syncModalOpenClass();
}

// ── 6. Responsive Top App Bar & Unified Scrollspy ─────────────────────────
let lastCollapsedWidth = 0;

function measureHeaderNav(force = false) {
  if (!headerEl || !headerInner || !siteMenu) return;
  const isWide = headerEl.classList.contains("is-wide");
  const curWidth = headerEl.clientWidth;
  if (!force && !isWide && curWidth <= lastCollapsedWidth && lastCollapsedWidth > 0) return;

  const wasOpen = siteMenu.hasAttribute("popover") && siteMenu.matches(":popover-open");
  headerEl.classList.add("is-measuring", "is-wide");
  siteMenu.removeAttribute("popover");

  if (headerInner.scrollWidth <= headerInner.clientWidth + 1) {
    lastCollapsedWidth = 0;
  } else {
    headerEl.classList.remove("is-wide");
    siteMenu.setAttribute("popover", "auto");
    lastCollapsedWidth = curWidth;
    if (wasOpen && typeof siteMenu.showPopover === "function") {
      try { siteMenu.showPopover(); } catch (_) {}
    }
  }
  requestAnimationFrame(() => {
    headerEl.classList.remove("is-measuring");
    updateNavIndicator();
  });
}

if (headerEl && siteMenu) {
  const ro = new ResizeObserver(() => {
    measureHeaderNav();
    updateAllSegmentedIndicators();
  });
  ro.observe(headerEl);
  ro.observe(siteMenu);

  if (menuBtn) {
    siteMenu.addEventListener("toggle", (e) => {
      menuBtn.setAttribute("aria-expanded", String(e.newState === "open"));
    });
  }
}

if (themeBtn && themePopover) {
  themePopover.addEventListener("toggle", (e) => {
    const isOpen = e.newState === "open";
    themeBtn.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) {
      themePopover.removeAttribute("data-closing");
      requestAnimationFrame(() => {
        const seg = themePopover.querySelector(".m3-segmented");
        if (seg) updateSegmentedIndicator(seg);
      });
    }
  });

  themePopover.querySelectorAll('[popovertarget="theme-popover"][popovertargetaction="hide"]').forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (!supportsTopLayerExit()) {
        e.preventDefault();
        closeTopLayer(themePopover);
      }
    });
  });

  document.addEventListener("pointerdown", (e) => {
    if (!themePopover.matches?.(":popover-open")) return;
    if (themePopover.contains(e.target) || themeBtn.contains(e.target)) return;
    closeTopLayer(themePopover);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && themePopover.matches?.(":popover-open")) {
      closeTopLayer(themePopover);
    }
  });
}

if (headerEl) {
  const onScrollHeader = () => headerEl.classList.toggle("is-scrolled", window.scrollY > 12);
  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();
}

// Unified Scrollspy (runs in all browsers so desktop sliding nav pill stays synced)
if (siteMenu) {
  const navLinks = Array.from(siteMenu.querySelectorAll("a[href^='#']"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  let navLockUntil = 0;

  const setActiveNavLink = (id) => {
    let activeLink = null;
    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("target-current", active);
      if (active) {
        link.setAttribute("aria-current", "location");
        activeLink = link;
      } else {
        link.removeAttribute("aria-current");
      }
    });
    updateNavIndicator(activeLink);
  };

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const id = link.getAttribute("href")?.slice(1);
      if (id) {
        navLockUntil = Date.now() + 700;
        setActiveNavLink(id);
      }
      if (!headerEl.classList.contains("is-wide") && typeof siteMenu.hidePopover === "function") {
        try { siteMenu.hidePopover(); } catch (_) {}
      }
    });
  });

  if ("IntersectionObserver" in window && sections.length > 0) {
    const spy = new IntersectionObserver((entries) => {
      if (Date.now() < navLockUntil) return;
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          if (navLinks.some((l) => l.getAttribute("href") === `#${id}`)) {
            setActiveNavLink(id);
          }
        }
      }
    }, { rootMargin: "-38% 0px -52% 0px", threshold: 0 });
    sections.forEach((sec) => spy.observe(sec));
  }

  window.addEventListener("scroll", () => {
    if (Date.now() < navLockUntil) return;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
    if (atBottom && navLinks.length > 0) {
      const lastId = navLinks[navLinks.length - 1].getAttribute("href")?.slice(1);
      if (lastId) setActiveNavLink(lastId);
    } else if (window.scrollY < 100 && sections[0]) {
      setActiveNavLink(sections[0].id);
    }
  }, { passive: true });

  if (sections[0]) setActiveNavLink(sections[0].id);
}

// ── 7. Widget Category Filter (View Transitions + Stagger Fallback) ───────
const widgetCards = Array.from(document.querySelectorAll("#widgets-grid .widget-card"));

document.querySelectorAll("[data-widget-filter]").forEach((chip) => {
  chip.addEventListener("click", () => {
    const filter = chip.dataset.widgetFilter;
    document.querySelectorAll("[data-widget-filter]").forEach((c) => {
      c.setAttribute("aria-pressed", String(c === chip));
    });

    const applyFilter = (withFallbackAnim = false) => {
      let visibleIdx = 0;
      widgetCards.forEach((card) => {
        const cats = (card.dataset.cat || "").split(" ");
        const show = filter === "all" || cats.includes(filter);
        card.hidden = !show;
        if (show) {
          card.classList.remove("m3-reveal");
          card.classList.add("is-bar-ready");
          card.style.removeProperty("--reveal-delay");
          if (withFallbackAnim && !prefersReducedMotion()) {
            card.style.setProperty("--filter-delay", `${Math.min(visibleIdx * 30, 240)}ms`);
            replayAnimationClass(card, "is-filter-enter");
          }
          visibleIdx++;
        }
      });
    };

    if (!supportsViewTransitions()) {
      applyFilter(true);
      return;
    }

    widgetCards.forEach((card, idx) => {
      card.style.viewTransitionName = `zx-widget-${idx}`;
    });
    const transition = document.startViewTransition(() => {
      applyFilter(false);
    });
    transition.finished.finally(() => {
      widgetCards.forEach((card) => {
        card.style.viewTransitionName = "";
      });
    });
  });
});

document.querySelectorAll(".w-pill-dot").forEach((pill) => {
  pill.addEventListener("click", () => {
    const nextState = pill.getAttribute("aria-pressed") !== "true";
    pill.setAttribute("aria-pressed", String(nextState));
    pill.classList.toggle("is-on", nextState);
  });
});

// ── 8. Native Modal Dialog (Changelog) ────────────────────────────────────
const changelogDialog = document.getElementById("changelog-dialog");
wireModalDialog(changelogDialog);

document.querySelectorAll('[command="show-modal"][commandfor="changelog-dialog"]').forEach((btn) => {
  btn.addEventListener("click", () => {
    changelogDialog?.removeAttribute("data-closing");
    if (!("commandForElement" in HTMLButtonElement.prototype)) {
      openModalDialog(changelogDialog);
    } else {
      requestAnimationFrame(syncModalOpenClass);
    }
  });
});

document.querySelectorAll('[command="close"][commandfor="changelog-dialog"]').forEach((btn) => {
  btn.addEventListener("click", (e) => {
    if (!("commandForElement" in HTMLButtonElement.prototype) || !supportsTopLayerExit()) {
      e.preventDefault();
      closeTopLayer(changelogDialog);
    }
  });
});

// ── 9. Preset Studio & Offline QR (1:1 Compatible with ZXP1_) ─────────────
const GLOW_PRESET_COLORS = {
  CYBER_BLUE: "#2979FF",
  NEON_AURORA: "#00E676",
  SUNSET_GOLD: "#FF9100",
  EMERALD_MIST: "#1DE9B6",
  SAKURA_GLOW: "#FF80AB",
  RGB_RAINBOW: "#D500F9"
};

const GLOW_PRESET_GRADIENTS = {
  CYBER_BLUE: "#00E5FF, #2979FF, #00E5FF",
  NEON_AURORA: "#00E676, #00B0FF, #D500F9, #00E676",
  SUNSET_GOLD: "#FF9100, #FF3D00, #FFD740, #FF9100",
  EMERALD_MIST: "#1DE9B6, #00BFA5, #1DE9B6",
  SAKURA_GLOW: "#FF80AB, #EA80FC, #FF80AB",
  RGB_RAINBOW: "#FF1744, #FF9100, #FFEA00, #00E676, #00B0FF, #D500F9, #FF1744"
};

function encodeUtf8Base64Url(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

function normalizeRefreshKey(raw) {
  const key = String(raw || "").trim().toLowerCase();
  if (key === "smart" || key === "smart_screen_on") return "smart_screen_on";
  if (key === "15m" || key === "minutes_15") return "minutes_15";
  if (key === "30m" || key === "minutes_30") return "minutes_30";
  if (key === "60m" || key === "1h" || key === "hour_1") return "hour_1";
  if (key === "manual" || key === "manual_only") return "manual_only";
  return "";
}

function buildPresetRecipeFromStudio() {
  const nameInput = document.getElementById("studio-name");
  const cleanName = (nameInput?.value ?? "").replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim().slice(0, 40) || "My Expressive Setup";
  return {
    v: 1,
    n: cleanName,
    ge: Boolean(document.getElementById("studio-glow-enabled")?.checked),
    gs: document.getElementById("studio-glow-style")?.value || "AMBIENT_BLOOM",
    gm: document.getElementById("studio-color-mode")?.value || "SYSTEM_DYNAMIC",
    gp: document.querySelector("[data-glow-preset][aria-pressed='true']")?.dataset.glowPreset || "CYBER_BLUE",
    gw: Math.max(2, Math.min(12, Number(document.getElementById("studio-glow-width")?.value || 5))),
    be: Boolean(document.getElementById("studio-blur-enabled")?.checked),
    bi: Math.max(0, Math.min(100, Math.round(Number(document.getElementById("studio-blur-intensity")?.value || 45)))),
    em: Boolean(document.getElementById("studio-motion")?.checked),
    sb: Boolean(document.getElementById("studio-battery")?.checked),
    wr: document.getElementById("studio-refresh")?.value || "smart_screen_on",
    ws: document.querySelector("[data-surface-style][aria-pressed='true']")?.dataset.surfaceStyle || "surface_tonal"
  };
}

let studioInitialized = false;
let prevGlowWidth = "";
let prevBlurIntensity = "";
let prevSurfaceStyle = "";
let qrBounceTimer = null;

function syncSliderFill(el) {
  if (!el) return;
  const min = Number(el.min || 0);
  const max = Number(el.max || 100);
  const val = Number(el.value || 0);
  const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
  el.style.setProperty("--slider-pct", `${Math.max(0, Math.min(100, pct)).toFixed(1)}%`);
}

function clearQuickPresetHighlight() {
  document.querySelectorAll("[data-quick-preset]").forEach((b) => {
    b.setAttribute("aria-pressed", "false");
  });
}

function syncStudioControlStates(recipe) {
  const glowOff = !recipe.ge;
  const blurOff = !recipe.be;
  const isDynamic = recipe.gm === "SYSTEM_DYNAMIC";

  const glowStyleEl = document.getElementById("studio-glow-style");
  const colorModeEl = document.getElementById("studio-color-mode");
  const glowWidthEl = document.getElementById("studio-glow-width");
  const blurIntEl = document.getElementById("studio-blur-intensity");

  if (glowStyleEl) glowStyleEl.disabled = glowOff;
  if (colorModeEl) colorModeEl.disabled = glowOff;
  if (glowWidthEl) glowWidthEl.disabled = glowOff;
  if (blurIntEl) blurIntEl.disabled = blurOff;

  document.querySelectorAll("[data-glow-preset]").forEach((btn) => {
    btn.disabled = glowOff;
  });

  document.getElementById("studio-glow-selects")?.classList.toggle("is-disabled", glowOff);
  document.getElementById("studio-glow-width-field")?.classList.toggle("is-disabled", glowOff);
  document.getElementById("studio-blur-intensity-field")?.classList.toggle("is-disabled", blurOff);

  const presetField = document.getElementById("studio-glow-preset-field");
  if (presetField) {
    presetField.classList.toggle("is-disabled", glowOff);
    presetField.classList.toggle("is-dynamic-mode", !glowOff && isDynamic);
  }
  const hint = document.getElementById("studio-preset-mode-hint");
  if (hint) hint.hidden = glowOff || !isDynamic;
}

function updateStudioOutput() {
  if (!document.getElementById("studio-form")) return;
  const recipe = buildPresetRecipeFromStudio();
  syncStudioControlStates(recipe);

  const wSlider = document.getElementById("studio-glow-width");
  const bSlider = document.getElementById("studio-blur-intensity");
  syncSliderFill(wSlider);
  syncSliderFill(bSlider);

  const wOut = document.getElementById("studio-glow-width-out");
  const bOut = document.getElementById("studio-blur-intensity-out");
  const wText = `${recipe.gw.toFixed(1)}dp`;
  const bText = `${recipe.bi}%`;
  if (wOut) {
    wOut.textContent = wText;
    if (studioInitialized && prevGlowWidth && prevGlowWidth !== wText) {
      replayAnimationClass(wOut, "is-bump");
    }
    prevGlowWidth = wText;
  }
  if (bOut) {
    bOut.textContent = bText;
    if (studioInitialized && prevBlurIntensity && prevBlurIntensity !== bText) {
      replayAnimationClass(bOut, "is-bump");
    }
    prevBlurIntensity = bText;
  }
  wSlider?.setAttribute("aria-valuetext", `${recipe.gw.toFixed(1)} dp`);
  bSlider?.setAttribute("aria-valuetext", `${recipe.bi} percent`);

  const previewGlow = document.getElementById("studio-preview-glow");
  const previewWidget = document.getElementById("studio-preview-widget");
  const previewStyle = document.getElementById("studio-preview-style-label");
  const previewName = document.getElementById("studio-preview-name");
  const previewMeta = document.getElementById("studio-preview-meta");

  const isDynamic = recipe.gm === "SYSTEM_DYNAMIC";
  const glowColor = isDynamic ? "var(--md-primary)" : (GLOW_PRESET_COLORS[recipe.gp] || "#2979FF");
  const glowGradient = isDynamic
    ? "var(--md-primary), var(--md-tertiary), var(--md-primary)"
    : (GLOW_PRESET_GRADIENTS[recipe.gp] || GLOW_PRESET_GRADIENTS.CYBER_BLUE);

  if (previewGlow) {
    previewGlow.style.setProperty("--preview-glow-color", glowColor);
    previewGlow.style.setProperty("--preview-glow-gradient", glowGradient);
    previewGlow.style.setProperty("--preview-glow-width", `${recipe.gw}px`);
    previewGlow.style.setProperty("--preview-glow-opacity", recipe.ge ? "0.85" : "0");
    previewGlow.dataset.glowStyle = recipe.gs;
    previewGlow.dataset.glowPreset = isDynamic ? "SYSTEM_DYNAMIC" : recipe.gp;
    previewGlow.dataset.motion = recipe.em && recipe.ge ? "on" : "off";
  }
  if (previewWidget) {
    previewWidget.dataset.surface = recipe.ws;
    previewWidget.style.setProperty("--preview-blur-px", recipe.be ? `${Math.round(recipe.bi * 0.2)}px` : "0px");
    if (studioInitialized && prevSurfaceStyle && prevSurfaceStyle !== recipe.ws) {
      replayAnimationClass(previewWidget, "is-bump");
    }
    prevSurfaceStyle = recipe.ws;
  }
  if (previewStyle) previewStyle.textContent = recipe.ws.replaceAll("_", " ").toUpperCase();
  if (previewName) previewName.textContent = recipe.n;
  if (previewMeta) {
    const styleNice = recipe.gs.replaceAll("_", " ").toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
    previewMeta.textContent = `${styleNice} • ${recipe.gw.toFixed(1)}dp • Blur ${recipe.be ? `${recipe.bi}%` : "Off"}`;
  }

  const deepLink = `zxlauncher://import-preset?data=ZXP1_${encodeUtf8Base64Url(JSON.stringify(recipe))}`;
  const linkInput = document.getElementById("studio-recipe-link");
  const openLink = document.getElementById("studio-open-link");
  const qrBox = document.getElementById("studio-qr-box");
  if (linkInput) linkInput.value = deepLink;
  if (openLink) openLink.href = deepLink;

  if (qrBox) {
    const byteLen = new TextEncoder().encode(deepLink).length;
    const byteBadge = document.getElementById("studio-byte-badge");
    if (byteBadge) {
      byteBadge.textContent = `${byteLen} / ${MAX_QR_UTF8_BYTES} B`;
      byteBadge.dataset.state = byteLen > MAX_QR_UTF8_BYTES ? "over" : (byteLen > MAX_QR_UTF8_BYTES * 0.85 ? "warn" : "ok");
    }
    const svg = byteLen <= MAX_QR_UTF8_BYTES
      ? renderQrSvg(deepLink, { label: `QR Code for ${recipe.n}` })
      : "";
    if (svg) qrBox.innerHTML = svg;
    else qrBox.textContent = I18N[currentLang]?.studio_qr_overflow || "Payload exceeds QR capacity.";

    if (studioInitialized) {
      clearTimeout(qrBounceTimer);
      qrBounceTimer = setTimeout(() => replayAnimationClass(qrBox, "is-updated"), 140);
    }
  }
  studioInitialized = true;
}

const studioForm = document.getElementById("studio-form");
studioForm?.addEventListener("input", () => {
  clearQuickPresetHighlight();
  updateStudioOutput();
});
studioForm?.addEventListener("change", () => {
  clearQuickPresetHighlight();
  updateStudioOutput();
});
document.querySelectorAll("[data-glow-preset]").forEach((btn) => {
  btn.addEventListener("click", () => {
    clearQuickPresetHighlight();
    document.querySelectorAll("[data-glow-preset]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    const modeSelect = document.getElementById("studio-color-mode");
    if (modeSelect) modeSelect.value = "PRESET";
    updateStudioOutput();
  });
});
document.querySelectorAll("[data-surface-style]").forEach((btn) => {
  btn.addEventListener("click", () => {
    clearQuickPresetHighlight();
    document.querySelectorAll("[data-surface-style]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    updateStudioOutput();
  });
});

const QUICK_PRESETS = {
  minimal_tonal: {
    n: "Minimal Tonal", ge: true, gs: "AMBIENT_BLOOM", gm: "SYSTEM_DYNAMIC",
    gp: "CYBER_BLUE", gw: 4, be: true, bi: 55, em: true, sb: true,
    wr: "smart_screen_on", ws: "surface_tonal"
  },
  cyber_neon: {
    n: "Cyber Neon", ge: true, gs: "AURORA_SWEEP", gm: "PRESET",
    gp: "CYBER_BLUE", gw: 7.5, be: true, bi: 35, em: true, sb: false,
    wr: "minutes_15", ws: "outlined_glass"
  },
  sakura_bloom: {
    n: "Sakura Bloom", ge: true, gs: "RIPPLE_PULSE", gm: "PRESET",
    gp: "SAKURA_GLOW", gw: 6, be: true, bi: 50, em: true, sb: true,
    wr: "smart_screen_on", ws: "primary_tonal"
  },
  battery_saver: {
    n: "Battery Saver", ge: false, gs: "AMBIENT_BLOOM", gm: "SYSTEM_DYNAMIC",
    gp: "EMERALD_MIST", gw: 3, be: false, bi: 0, em: false, sb: true,
    wr: "minutes_30", ws: "surface_tonal"
  }
};

const VALID_GLOW_STYLES = new Set(["AMBIENT_BLOOM", "AURORA_SWEEP", "RIPPLE_PULSE"]);
const VALID_COLOR_MODES = new Set(["SYSTEM_DYNAMIC", "PRESET"]);
const VALID_GLOW_PRESETS = new Set(Object.keys(GLOW_PRESET_COLORS));
const VALID_SURFACES = new Set(["surface_tonal", "primary_tonal", "secondary_tonal", "tertiary_tonal", "outlined_glass"]);

function applyRecipeToStudio(data, { fromQuickPreset = false } = {}) {
  if (!data || typeof data !== "object") return false;
  if (!fromQuickPreset) clearQuickPresetHighlight();
  const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val; };
  const setChk = (id, val) => { const el = document.getElementById(id); if (el) el.checked = Boolean(val); };

  if (typeof data.n === "string" && data.n.trim()) setVal("studio-name", data.n.trim().slice(0, 40));
  if ("ge" in data) setChk("studio-glow-enabled", data.ge);
  if (VALID_GLOW_STYLES.has(data.gs)) setVal("studio-glow-style", data.gs);
  if (VALID_COLOR_MODES.has(data.gm)) setVal("studio-color-mode", data.gm);
  if (VALID_GLOW_PRESETS.has(data.gp)) {
    document.querySelectorAll("[data-glow-preset]").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.glowPreset === data.gp));
    });
  }
  if (Number.isFinite(Number(data.gw))) {
    setVal("studio-glow-width", String(Math.max(2, Math.min(12, Number(data.gw)))));
  }
  if ("be" in data) setChk("studio-blur-enabled", data.be);
  if (Number.isFinite(Number(data.bi))) {
    setVal("studio-blur-intensity", String(Math.max(0, Math.min(100, Math.round(Number(data.bi))))));
  }
  if ("em" in data) setChk("studio-motion", data.em);
  if ("sb" in data) setChk("studio-battery", data.sb);
  const normRefresh = normalizeRefreshKey(data.wr);
  if (normRefresh) setVal("studio-refresh", normRefresh);
  if (VALID_SURFACES.has(data.ws)) {
    document.querySelectorAll("[data-surface-style]").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.surfaceStyle === data.ws));
    });
  }
  updateStudioOutput();
  return true;
}

function decodePresetInput(raw) {
  let trimmed = String(raw || "").trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("{")) {
    try { return JSON.parse(trimmed); } catch (_) { return null; }
  }
  try {
    if (trimmed.includes("%")) trimmed = decodeURIComponent(trimmed);
  } catch (_) {}
  const idx = trimmed.indexOf("ZXP1_");
  if (idx === -1) return null;
  const token = trimmed.slice(idx + 5).split(/[&#\s]/)[0];
  try {
    const b64 = token.replaceAll("-", "+").replaceAll("_", "/") + "=".repeat((4 - (token.length % 4)) % 4);
    const binary = atob(b64);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch (_) {
    return null;
  }
}

document.querySelectorAll("[data-quick-preset]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const preset = QUICK_PRESETS[btn.dataset.quickPreset];
    if (!preset) return;
    document.querySelectorAll("[data-quick-preset]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    applyRecipeToStudio(preset, { fromQuickPreset: true });
  });
});

const importToggleBtn = document.getElementById("studio-import-toggle");
const importPanel = document.getElementById("studio-import-panel");
const importInput = document.getElementById("studio-import-input");
const importStatus = document.getElementById("studio-import-status");

function setImportStatus(ok) {
  if (!importStatus) return;
  importStatus.textContent = ok
    ? (I18N[currentLang]?.studio_import_ok || "Imported")
    : (I18N[currentLang]?.studio_import_err || "Invalid preset");
  importStatus.dataset.state = ok ? "ok" : "err";
}

importToggleBtn?.addEventListener("click", () => {
  if (!importPanel) return;
  const willOpen = !importPanel.classList.contains("is-open");
  importPanel.classList.toggle("is-open", willOpen);
  importPanel.inert = !willOpen;
  importToggleBtn.setAttribute("aria-expanded", String(willOpen));
  if (willOpen) setTimeout(() => importInput?.focus(), 60);
});

document.getElementById("studio-import-apply")?.addEventListener("click", () => {
  const decoded = decodePresetInput(importInput?.value);
  if (decoded && applyRecipeToStudio(decoded)) {
    setImportStatus(true);
    if (importInput) importInput.value = "";
  } else {
    setImportStatus(false);
  }
});

document.getElementById("studio-import-file")?.addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    const text = await file.text();
    const decoded = decodePresetInput(text);
    setImportStatus(Boolean(decoded && applyRecipeToStudio(decoded)));
  } catch (_) {
    setImportStatus(false);
  } finally {
    e.target.value = "";
  }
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

let copyTipTimer = null;
async function handleCopyCommand(target) {
  const text = target && "value" in target ? target.value : (target?.textContent || "");
  if (!text) return;
  let ok = false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      ok = true;
    }
  } catch (_) {}
  if (!ok) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;inset-block-start:-9999px;opacity:0;";
    document.body.appendChild(ta);
    ta.select();
    try { ok = document.execCommand("copy"); } catch (_) {}
    ta.remove();
  }
  const tip = document.getElementById("studio-copy-tip");
  if (tip && ok) {
    tip.textContent = I18N[currentLang]?.studio_copied_msg || "Copied";
    tip.classList.add("is-shown");
    clearTimeout(copyTipTimer);
    copyTipTimer = setTimeout(() => tip.classList.remove("is-shown"), 1800);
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

// ── 10. Live GitHub Release Sync (10-min sessionStorage cache) ────────────
const RELEASE_CACHE_KEY = "zx_latest_releases_v2";
const RELEASE_CACHE_TTL_MS = 10 * 60 * 1000;
const BUILTIN_CHANGELOG_VERSION = "v16.7.3";

function cleanReleaseLine(line) {
  const trimmed = line.trim();
  if (!trimmed || /^#{1,6}\s/.test(trimmed) || /^[-*_]{3,}$/.test(trimmed)) return "";
  return trimmed
    .replace(/^[-*+]\s+/, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function compareSemver(a, b) {
  const pa = String(a || "").replace(/^v/i, "").split(".").map(Number);
  const pb = String(b || "").replace(/^v/i, "").split(".").map(Number);
  for (let i = 0; i < 3; i++) {
    const diff = (pa[i] || 0) - (pb[i] || 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

async function syncLatestGitHubReleases() {
  let releases = null;
  let stableRel = null;
  try {
    const cached = sessionStorage.getItem(RELEASE_CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Date.now() - parsed.ts < RELEASE_CACHE_TTL_MS && Array.isArray(parsed.data)) {
        releases = parsed.data;
        stableRel = parsed.stable || null;
      }
    }
  } catch (_) {}

  if (!releases) {
    try {
      const opts = {
        signal: typeof AbortSignal?.timeout === "function" ? AbortSignal.timeout(6000) : undefined
      };
      const [listRes, stableRes] = await Promise.allSettled([
        fetch("https://api.github.com/repos/zzxxzzxxzx/ZX-Launcher/releases?per_page=5", opts),
        fetch("https://api.github.com/repos/zzxxzzxxzx/ZX-Launcher/releases/latest", opts)
      ]);
      if (listRes.status !== "fulfilled" || !listRes.value.ok) return;
      const data = await listRes.value.json();
      if (!Array.isArray(data) || data.length === 0) return;
      releases = data;
      if (stableRes.status === "fulfilled" && stableRes.value.ok) {
        stableRel = await stableRes.value.json();
      }
      try {
        sessionStorage.setItem(RELEASE_CACHE_KEY, JSON.stringify({ ts: Date.now(), data, stable: stableRel }));
      } catch (_) {}
    } catch (_) {
      return;
    }
  }

  const extractVersion = (rel) => {
    const raw = `${rel?.name || ""} ${rel?.tag_name || ""}`;
    const m = raw.match(/v\d+\.\d+\.\d+/i);
    return m ? m[0] : (rel?.tag_name || rel?.name || "");
  };

  const getApkAsset = (rel) =>
    Array.isArray(rel?.assets)
      ? rel.assets.find((a) => typeof a.name === "string" && a.name.endsWith(".apk"))
      : null;

  const latest = releases[0];
  const tag = extractVersion(latest);
  if (!tag) return;
  const apkAsset = getApkAsset(latest);
  const dlUrl = apkAsset?.browser_download_url || latest.html_url;

  const formatMeta = (rel, asset) => asset
    ? `${asset.name} • ${(Number(asset.size || 0) / (1024 * 1024)).toFixed(1)} MB${rel?.published_at ? ` • ${String(rel.published_at).slice(0, 10)}` : ""} • Android 8.0+`
    : "";

  releaseChannels.prerelease = {
    tag,
    prerelease: Boolean(latest.prerelease),
    dlUrl,
    metaText: formatMeta(latest, apkAsset) || releaseChannels.prerelease.metaText
  };

  const stableCandidate = stableRel || releases.find((r) => !r.prerelease);
  if (stableCandidate) {
    const stableTag = extractVersion(stableCandidate);
    const stableAsset = getApkAsset(stableCandidate);
    if (stableTag) {
      releaseChannels.stable = {
        tag: stableTag,
        prerelease: false,
        dlUrl: stableAsset?.browser_download_url || stableCandidate.html_url,
        metaText: formatMeta(stableCandidate, stableAsset) || releaseChannels.stable.metaText
      };
    }
  }
  applyLiveReleaseLabels();

  const listEl = document.getElementById("changelog-dialog-body");
  if (listEl && !listEl.dataset.liveSynced && compareSemver(tag, BUILTIN_CHANGELOG_VERSION) > 0) {
    const frag = document.createDocumentFragment();
    releases
      .filter((rel) => compareSemver(extractVersion(rel), BUILTIN_CHANGELOG_VERSION) > 0)
      .slice(0, 3)
      .forEach((rel) => {
        const art = document.createElement("article");
        art.className = "cl-version";
        const head = document.createElement("div");
        head.className = "cl-version-head";
        const h3 = document.createElement("h3");
        h3.textContent = `${extractVersion(rel) || "Release"}${rel.prerelease ? " (Pre-release)" : ""}`;
        const dt = document.createElement("span");
        dt.className = "cl-date";
        dt.textContent = String(rel.published_at || "").slice(0, 10);
        head.append(h3, dt);
        art.appendChild(head);

        const lines = String(rel.body || "")
          .split("\n")
          .map(cleanReleaseLine)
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
    listEl.prepend(frag);
    listEl.dataset.liveSynced = "1";
  }
}

// ── 11. Material 3 Expressive Motion Engine ───────────────────────────────
// 11a. Hold-Aware Pointer-Originating M3 Ink Ripple
const RIPPLE_SELECTOR = [
  ".btn",
  ".m3-icon-btn",
  ".m3-text-btn",
  ".filter-chip",
  ".m3-segmented button",
  ".swatch-btn",
  ".site-menu a",
  ".w-pill-dot",
  ".smart-stack-card",
  ".accordion summary",
  ".step-item",
  ".m3-fab",
  ".studio-file-btn",
  ".phone-demo-chip",
  ".phone-search-pill",
  ".w-search-pill",
  ".phone-app"
].join(", ");

document.addEventListener("pointerdown", (e) => {
  if (prefersReducedMotion() || e.button !== 0) return;
  const target = e.target.closest(RIPPLE_SELECTOR);
  if (!target || target.disabled) return;

  if (!target.classList.contains("m3-fab")) {
    target.classList.add("m3-ripple-host");
  }
  const rect = target.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 2.25;
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const ripple = document.createElement("span");
  ripple.className = "m3-ripple";
  ripple.style.width = `${size}px`;
  ripple.style.height = `${size}px`;
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;
  target.appendChild(ripple);

  const startedAt = performance.now();
  let released = false;
  const release = () => {
    if (released) return;
    released = true;
    const wait = Math.max(0, 140 - (performance.now() - startedAt));
    setTimeout(() => {
      ripple.classList.add("is-fading");
      setTimeout(() => ripple.remove(), 320);
    }, wait);
  };

  window.addEventListener("pointerup", release, { once: true });
  window.addEventListener("pointercancel", release, { once: true });
  target.addEventListener("pointerleave", release, { once: true });
  setTimeout(release, 1600);
});

// 11b. Feature Card Spotlight & rAF-Lerped Hero Phone 3D Tilt
if (window.matchMedia?.("(pointer: fine)").matches) {
  document.querySelectorAll(".feature-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      if (prefersReducedMotion()) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
      card.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
    });
  });

  const phoneFrame = document.querySelector(".phone-frame");
  const phoneStage = document.querySelector(".phone-stage");
  if (phoneFrame && phoneStage) {
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = null;

    const tickTilt = () => {
      curX += (targetX - curX) * 0.16;
      curY += (targetY - curY) * 0.16;
      phoneFrame.style.setProperty("--tilt-x", `${curX.toFixed(2)}deg`);
      phoneFrame.style.setProperty("--tilt-y", `${curY.toFixed(2)}deg`);
      if (Math.abs(targetX - curX) > 0.01 || Math.abs(targetY - curY) > 0.01) {
        rafId = requestAnimationFrame(tickTilt);
      } else {
        rafId = null;
      }
    };

    phoneStage.addEventListener("pointermove", (e) => {
      if (prefersReducedMotion()) return;
      const r = phoneFrame.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      targetX = Math.max(-10, Math.min(10, -ny * 8));
      targetY = Math.max(-12, Math.min(12, nx * 10));
      phoneFrame.classList.add("is-tilting");
      if (!rafId) rafId = requestAnimationFrame(tickTilt);
    });

    phoneStage.addEventListener("pointerleave", () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      targetX = 0;
      targetY = 0;
      curX = 0;
      curY = 0;
      phoneFrame.classList.remove("is-tilting");
      phoneFrame.style.setProperty("--tilt-x", "0deg");
      phoneFrame.style.setProperty("--tilt-y", "0deg");
    });
  }
}

// 11c. Scroll Progress Fallback & Floating Back-to-Top FAB
const fabTop = document.getElementById("fab-top");
const scrollProgressEl = document.getElementById("scroll-progress");
const hasNativeScrollTimeline = CSS.supports?.("(animation-timeline: scroll()) and (animation-range: 0% 100%)");

let scrollTicking = false;
function updateScrollDecor() {
  scrollTicking = false;
  const y = window.scrollY;
  if (fabTop) {
    const show = y > 420;
    fabTop.classList.toggle("is-visible", show);
    fabTop.setAttribute("aria-hidden", String(!show));
    fabTop.tabIndex = show ? 0 : -1;
  }
  if (scrollProgressEl && !hasNativeScrollTimeline) {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollProgressEl.style.setProperty("--scroll-progress", String(Math.min(1, y / max)));
  }
}

window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    scrollTicking = true;
    requestAnimationFrame(updateScrollDecor);
  }
}, { passive: true });
updateScrollDecor();

fabTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
});

// 11d. Leak-Free Scroll Reveal Engine + Rolling Metric Count-Up
function animateCountUp(el) {
  const target = Number(el.dataset.countTarget);
  const suffix = el.dataset.countSuffix || "";
  if (!Number.isFinite(target) || prefersReducedMotion()) {
    el.textContent = `${target}${suffix}`;
    return;
  }
  const duration = 650;
  const start = performance.now();
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const step = (now) => {
    const p = Math.min(1, (now - start) / duration);
    const val = Math.round(target * easeOut(p));
    el.textContent = `${val}${suffix}`;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function finalizeReveal(el, delayMs) {
  el.classList.add("is-revealed");
  if (el.classList.contains("widget-card")) {
    el.classList.add("is-bar-ready");
  }
  const cleanup = () => {
    el.classList.remove("m3-reveal", "is-revealed");
    el.style.removeProperty("--reveal-delay");
  };
  const onEnd = (e) => {
    if (e.target === el && e.propertyName === "opacity") {
      el.removeEventListener("transitionend", onEnd);
      cleanup();
    }
  };
  el.addEventListener("transitionend", onEnd);
  setTimeout(() => {
    el.removeEventListener("transitionend", onEnd);
    cleanup();
  }, delayMs + 850);
}

if (!prefersReducedMotion() && "IntersectionObserver" in window) {
  const revealTargets = Array.from(document.querySelectorAll(
    ".section-header, .highlight-pill, #widgets .m3-chip-row, .feature-card, .widget-card, .studio-controls, .studio-preview-frame, .studio-qr-card, .perm-card, .accordion details, .download-card, .step-item, .footer-inner"
  ));

  const pendingReveal = new Set();

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        io.unobserve(entry.target);
        pendingReveal.delete(entry.target);
        const delayMs = parseInt(entry.target.style.getPropertyValue("--reveal-delay") || "0", 10) || 0;
        finalizeReveal(entry.target, delayMs);
      }
    });
  }, { rootMargin: "0px 0px -4% 0px", threshold: 0.04 });

  const flushPassedReveals = () => {
    if (pendingReveal.size === 0) return;
    const limit = window.innerHeight * 0.98;
    pendingReveal.forEach((el) => {
      if (el.getBoundingClientRect().top < limit) {
        io.unobserve(el);
        pendingReveal.delete(el);
        const delayMs = parseInt(el.style.getPropertyValue("--reveal-delay") || "0", 10) || 0;
        finalizeReveal(el, delayMs);
      }
    });
  };
  window.addEventListener("scroll", flushPassedReveals, { passive: true });

  revealTargets.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      if (el.classList.contains("widget-card")) el.classList.add("is-bar-ready");
      return;
    }
    const parent = el.parentElement;
    if (parent) {
      const idx = Array.from(parent.children).indexOf(el);
      el.style.setProperty("--reveal-delay", `${Math.min(idx * 60, 360)}ms`);
    }
    el.classList.add("m3-reveal");
    pendingReveal.add(el);
    io.observe(el);
  });

  const strip = document.querySelector(".highlights-strip");
  if (strip) {
    const countTargets = Array.from(strip.querySelectorAll("[data-count-target]"));
    let counted = false;
    const runCounts = () => {
      if (counted) return;
      counted = true;
      countTargets.forEach(animateCountUp);
    };
    const countIo = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        countIo.disconnect();
        runCounts();
      }
    }, { threshold: 0.25 });
    countIo.observe(strip);
  }
} else {
  widgetCards.forEach((c) => c.classList.add("is-bar-ready"));
}

// 11e. Sync Widget 03 Scalloped Analog Clock with Local Time
(function syncAnalogClockWidget() {
  const now = new Date();
  const sec = now.getSeconds();
  const min = now.getMinutes();
  const hr = now.getHours() % 12;
  const secEl = document.querySelector(".w-analog-clock .clock-hand-sec");
  const minEl = document.querySelector(".w-analog-clock .clock-hand-min");
  const hrEl = document.querySelector(".w-analog-clock .clock-hand-hour");
  const minAngle = min * 6 + sec * 0.1;
  const hrAngle = hr * 30 + min * 0.5;
  if (prefersReducedMotion()) {
    if (secEl) { secEl.style.transformOrigin = "40px 40px"; secEl.style.transform = `rotate(${sec * 6}deg)`; }
    if (minEl) { minEl.style.transformOrigin = "40px 40px"; minEl.style.transform = `rotate(${minAngle.toFixed(1)}deg)`; }
    if (hrEl) { hrEl.style.transformOrigin = "40px 40px"; hrEl.style.transform = `rotate(${hrAngle.toFixed(1)}deg)`; }
  } else {
    if (secEl) secEl.style.animationDelay = `-${sec}s`;
    if (minEl) minEl.style.animationDelay = `-${min * 60 + sec}s`;
    if (hrEl) hrEl.style.animationDelay = `-${hr * 3600 + min * 60 + sec}s`;
  }
})();

setInterval(() => {
  if (!document.hidden) syncLiveClocksAndDates();
}, 15000);

// ── 12. Wire Core Controls & Initialize ───────────────────────────────────
document.getElementById("lang-toggle")?.addEventListener("click", () => {
  const next = currentLang === "th" ? "en" : "th";
  if (supportsViewTransitions()) {
    document.startViewTransition(() => applyLanguage(next));
  } else {
    applyLanguage(next);
  }
});
document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
  btn.addEventListener("click", () => setColorScheme(btn.dataset.themeChoice, btn));
});
document.querySelectorAll("[data-seed-choice]").forEach((btn) => {
  btn.addEventListener("click", () => setSeed(btn.dataset.seedChoice, btn));
});
document.querySelectorAll("[data-release-channel]").forEach((btn) => {
  btn.addEventListener("click", () => setReleaseChannel(btn.dataset.releaseChannel));
});

// ── 13. Interactive Hero Phone Demo Controls & App Icon Actions ───────────
(function initPhoneInteractions() {
  const screen = document.querySelector(".phone-screen");
  const seedBtn = document.getElementById("demo-seed-btn");
  const glowBtn = document.getElementById("demo-glow-btn");
  const wallBtn = document.getElementById("demo-wall-btn");
  if (!screen) return;

  const walls = ["default", "tonal", "contrast"];
  let wallIdx = 0;

  seedBtn?.addEventListener("click", () => {
    const cur = document.documentElement.dataset.seed || "sky";
    const nextSeed = SEED_LIST[(SEED_LIST.indexOf(cur) + 1) % SEED_LIST.length];
    setSeed(nextSeed, seedBtn);
  });

  glowBtn?.addEventListener("click", () => {
    const next = glowBtn.getAttribute("aria-pressed") !== "true";
    glowBtn.setAttribute("aria-pressed", String(next));
    screen.classList.toggle("is-glow-off", !next);
  });

  wallBtn?.addEventListener("click", () => {
    wallIdx = (wallIdx + 1) % walls.length;
    const mode = walls[wallIdx];
    screen.dataset.wall = mode;
    wallBtn.setAttribute("aria-pressed", String(mode !== "default"));
  });

  const actionTargets = {
    focus: "#features",
    vault: "#features",
    glow: "#studio",
    widgets: "#widgets",
    lock: "#guide",
    routines: "#features",
    update: "#download"
  };

  document.querySelectorAll(".phone-app[data-phone-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      replayAnimationClass(btn, "is-app-tap");
      const action = btn.dataset.phoneAction;
      if (action === "theme") {
        if (themePopover?.matches?.(":popover-open")) {
          closeTopLayer(themePopover);
        } else if (typeof themePopover?.showPopover === "function") {
          try { themePopover.showPopover(); } catch (_) {}
        }
        return;
      }
      const selector = actionTargets[action];
      if (selector) {
        document.querySelector(selector)?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
      }
    });
  });
})();

// ── 14. Interactive Command Palette 2.0 (CSP-Safe Math + Full A11y) ───────
(function initCommandPalette() {
  const dialog = document.getElementById("cmd-dialog");
  const input = document.getElementById("cmd-input");
  const listEl = document.getElementById("cmd-list");
  const calcEl = document.getElementById("cmd-calc-result");
  const emptyEl = document.getElementById("cmd-empty");
  if (!dialog || !input || !listEl) return;

  wireModalDialog(dialog);

  let activeIdx = 0;
  let currentItems = [];
  let lastMathVal = "";

  const getCommands = () => [
    {
      id: "dl-pre",
      th: `ดาวน์โหลด ${releaseChannels.prerelease.tag} (Pre-release)`,
      en: `Download ${releaseChannels.prerelease.tag} (Pre-release)`,
      tag: "APK",
      run: () => {
        setReleaseChannel("prerelease");
        document.getElementById("download")?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
      }
    },
    {
      id: "dl-stable",
      th: `ดาวน์โหลด ${releaseChannels.stable.tag} (Stable)`,
      en: `Download ${releaseChannels.stable.tag} (Stable)`,
      tag: "Stable",
      run: () => {
        setReleaseChannel("stable");
        document.getElementById("download")?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
      }
    },
    {
      id: "go-studio",
      th: "ไปที่ Preset Studio & QR",
      en: "Jump to Preset Studio & QR",
      tag: "Studio",
      run: () => document.getElementById("studio")?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" })
    },
    {
      id: "go-widgets",
      th: "ดูวิดเจ็ตทั้ง 13 ตัว",
      en: "Explore 13 Native Widgets",
      tag: "Widgets",
      run: () => document.getElementById("widgets")?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" })
    },
    {
      id: "toggle-theme",
      th: "สลับโหมดหน้าจอ สว่าง / มืด",
      en: "Toggle Light / Dark Mode",
      tag: "Theme",
      run: () => {
        const isDark = metaScheme?.content === "dark" ||
          (metaScheme?.content === "light dark" && window.matchMedia("(prefers-color-scheme: dark)").matches);
        setColorScheme(isDark ? "light" : "dark", document.getElementById("theme-studio-btn"));
      }
    },
    {
      id: "seed-cycle",
      th: "เปลี่ยนชุดสี Dynamic Color ถัดไป",
      en: "Cycle Dynamic Color Seed",
      tag: "Color",
      run: () => {
        const cur = document.documentElement.dataset.seed || "sky";
        setSeed(SEED_LIST[(SEED_LIST.indexOf(cur) + 1) % SEED_LIST.length], document.getElementById("theme-studio-btn"));
      }
    },
    {
      id: "toggle-lang",
      th: "Switch Language to English",
      en: "สลับภาษาเป็นภาษาไทย",
      tag: "TH/EN",
      run: () => {
        const next = currentLang === "th" ? "en" : "th";
        if (supportsViewTransitions()) document.startViewTransition(() => applyLanguage(next));
        else applyLanguage(next);
      }
    },
    {
      id: "open-cl",
      th: "เปิดบันทึกการเปลี่ยนแปลง (Changelog)",
      en: "Open Release Changelog",
      tag: "Notes",
      run: () => openModalDialog(changelogDialog)
    }
  ];

  // CSP-safe recursive-descent arithmetic evaluator + percentage shortcuts
  function evalMath(raw) {
    const trimmed = String(raw || "").trim().replace(/×/g, "*").replace(/÷/g, "/");
    if (!trimmed) return null;

    // Shortcut 1: "15% of 200" or "15% ของ 200"
    const pctOfMatch = trimmed.match(/^(-?\d+(?:\.\d+)?)\s*%\s*(?:of|ของ)\s*(-?\d+(?:\.\d+)?)$/i);
    if (pctOfMatch) {
      const res = (Number(pctOfMatch[1]) / 100) * Number(pctOfMatch[2]);
      return Number.isFinite(res) ? formatNum(res) : null;
    }

    // Shortcut 2: "1200 - 15%" or "1000 + 7%"
    const addPctMatch = trimmed.match(/^(-?\d+(?:\.\d+)?)\s*([+-])\s*(\d+(?:\.\d+)?)\s*%$/);
    if (addPctMatch) {
      const base = Number(addPctMatch[1]);
      const delta = (Number(addPctMatch[3]) / 100) * base;
      const res = addPctMatch[2] === "+" ? base + delta : base - delta;
      return Number.isFinite(res) ? formatNum(res) : null;
    }

    if (!/^[\d+\-*/().%\s]+$/.test(trimmed) || !/[+\-*/%]/.test(trimmed)) return null;

    const tokens = [];
    let i = 0;
    while (i < trimmed.length) {
      const ch = trimmed[i];
      if (/\s/.test(ch)) { i++; continue; }
      if ("+-*/()%".includes(ch)) {
        tokens.push({ type: "op", value: ch });
        i++;
        continue;
      }
      if (/\d|\./.test(ch)) {
        let num = "";
        let dots = 0;
        while (i < trimmed.length && (/\d/.test(trimmed[i]) || trimmed[i] === ".")) {
          if (trimmed[i] === ".") dots++;
          if (dots > 1) return null;
          num += trimmed[i++];
        }
        const parsed = Number(num);
        if (!Number.isFinite(parsed)) return null;
        tokens.push({ type: "num", value: parsed });
        continue;
      }
      return null;
    }

    let pos = 0;
    const peek = () => tokens[pos];
    const consume = () => tokens[pos++];

    function parseExpr() {
      let left = parseTerm();
      while (peek()?.type === "op" && (peek().value === "+" || peek().value === "-")) {
        const op = consume().value;
        const right = parseTerm();
        left = op === "+" ? left + right : left - right;
      }
      return left;
    }

    function parseTerm() {
      let left = parseUnary();
      while (peek()?.type === "op" && (peek().value === "*" || peek().value === "/" || peek().value === "%")) {
        const op = consume().value;
        const right = parseUnary();
        if ((op === "/" || op === "%") && right === 0) throw new Error("div0");
        left = op === "*" ? left * right : (op === "/" ? left / right : left % right);
      }
      return left;
    }

    function parseUnary() {
      if (peek()?.type === "op" && peek().value === "+") { consume(); return parseUnary(); }
      if (peek()?.type === "op" && peek().value === "-") { consume(); return -parseUnary(); }
      return parsePrimary();
    }

    function parsePrimary() {
      const tok = consume();
      if (!tok) throw new Error("eof");
      if (tok.type === "num") return tok.value;
      if (tok.type === "op" && tok.value === "(") {
        const val = parseExpr();
        const close = consume();
        if (!close || close.type !== "op" || close.value !== ")") throw new Error("paren");
        return val;
      }
      throw new Error("unexpected");
    }

    try {
      const val = parseExpr();
      if (pos !== tokens.length || typeof val !== "number" || !Number.isFinite(val)) return null;
      return formatNum(val);
    } catch (_) {
      return null;
    }
  }

  function formatNum(val) {
    return Number.isInteger(val) ? String(val) : String(Number(val.toFixed(6)));
  }

  function render() {
    const q = input.value.trim().toLowerCase();
    input.placeholder = I18N[currentLang]?.cmd_placeholder || input.placeholder;

    const mathVal = evalMath(input.value);
    if (calcEl) {
      if (mathVal !== null) {
        calcEl.hidden = false;
        calcEl.replaceChildren();
        const exprSpan = document.createElement("span");
        exprSpan.className = "cmd-calc-expr";
        exprSpan.textContent = `${input.value.trim()} =`;
        const valStrong = document.createElement("strong");
        valStrong.textContent = mathVal;
        calcEl.append(exprSpan, valStrong);
        if (lastMathVal !== mathVal) {
          replayAnimationClass(valStrong, "is-bump");
          lastMathVal = mathVal;
        }
      } else {
        calcEl.hidden = true;
        lastMathVal = "";
      }
    }

    const cmds = getCommands();
    currentItems = q
      ? cmds.filter((c) => `${c.th} ${c.en} ${c.tag}`.toLowerCase().includes(q))
      : cmds;
    activeIdx = Math.min(activeIdx, Math.max(0, currentItems.length - 1));

    listEl.replaceChildren();
    currentItems.forEach((item, idx) => {
      const li = document.createElement("li");
      li.id = `cmd-opt-${idx}`;
      li.setAttribute("role", "option");
      li.className = "cmd-item";
      li.setAttribute("aria-selected", String(idx === activeIdx));
      const label = document.createElement("span");
      label.textContent = currentLang === "th" ? item.th : item.en;
      const badge = document.createElement("span");
      badge.className = "cmd-item-tag";
      badge.textContent = item.tag;
      li.append(label, badge);
      li.addEventListener("mouseenter", () => {
        activeIdx = idx;
        updateActiveHighlight();
      });
      li.addEventListener("click", () => runItem(item));
      listEl.appendChild(li);
    });

    if (emptyEl) {
      emptyEl.hidden = currentItems.length > 0 || mathVal !== null;
    }
    syncActiveDescendant();
  }

  function syncActiveDescendant() {
    if (currentItems.length > 0 && listEl.children[activeIdx]) {
      input.setAttribute("aria-activedescendant", listEl.children[activeIdx].id);
    } else {
      input.removeAttribute("aria-activedescendant");
    }
  }

  function updateActiveHighlight(scroll = false) {
    Array.from(listEl.children).forEach((li, idx) => {
      const isSelected = idx === activeIdx;
      li.setAttribute("aria-selected", String(isSelected));
      if (isSelected && scroll) li.scrollIntoView({ block: "nearest" });
    });
    syncActiveDescendant();
  }

  async function runItem(item) {
    await closeTopLayer(dialog);
    if (item) item.run();
  }

  function openCmd() {
    if (!dialog.open) {
      input.value = "";
      activeIdx = 0;
      lastMathVal = "";
      render();
      openModalDialog(dialog);
      input.focus();
    }
  }

  ["header-cmd-btn", "phone-cmd-trigger", "widget-cmd-trigger"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", openCmd);
  });
  document.getElementById("cmd-close-btn")?.addEventListener("click", () => closeTopLayer(dialog));
  input.addEventListener("input", () => { activeIdx = 0; render(); });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" && currentItems.length) {
      e.preventDefault();
      activeIdx = (activeIdx + 1) % currentItems.length;
      updateActiveHighlight(true);
    } else if (e.key === "ArrowUp" && currentItems.length) {
      e.preventDefault();
      activeIdx = (activeIdx - 1 + currentItems.length) % currentItems.length;
      updateActiveHighlight(true);
    } else if (e.key === "Enter" && currentItems[activeIdx]) {
      e.preventDefault();
      runItem(currentItems[activeIdx]);
    }
  });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (dialog.open) closeTopLayer(dialog);
      else openCmd();
    }
  });
})();

// ── 15. Initial Boot & ?preset= URL Hydration ─────────────────────────────
syncThemeControlsFromStorage();
applyLanguage(currentLang);
measureHeaderNav(true);
restartStackAutoCycle();
syncLatestGitHubReleases();

document.fonts?.ready?.then(() => {
  measureHeaderNav(true);
  updateNavIndicator();
  updateAllSegmentedIndicators();
});
window.addEventListener("resize", () => {
  updateNavIndicator();
  updateAllSegmentedIndicators();
}, { passive: true });

try {
  const urlPreset = new URLSearchParams(window.location.search).get("preset");
  if (urlPreset) {
    const decoded = decodePresetInput(urlPreset);
    if (decoded) applyRecipeToStudio(decoded);
  }
} catch (_) {}
