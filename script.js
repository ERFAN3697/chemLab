/* =========================================================
   VIRTUAL CHEM LAB — Bilingual Interactive Simulation Engine
   Persian (fa, RTL) default + English (en, LTR) switch
   Pure Vanilla JavaScript (HTML5 Canvas, SVG, Web Audio)
   ========================================================= */

(() => {
  'use strict';

  const EXPERIMENT_IDS = [
    'acid-base',
    'element-combiner',
    'reaction-observer',
    'water-electrolysis',
    'molecule-builder',
    'flame-test',
    'equation-balancer',
    'endo-exo',
    'temp-rate',
    'rate-factors'
  ];

  /* ---------------------------------------------------------
     BILINGUAL DICTIONARY (fa / en)
     --------------------------------------------------------- */
  const I18N = {
    fa: {
      page_title: 'VIRTUAL CHEM LAB — آزمایشگاه مجازی شیمی',
      skip_link: 'پرش به فضای آزمایشگاه',
      brand_sub: 'آزمایشگاه مجازی شیمی',
      nav_overview: 'نمای کلی',
      nav_dashboard: 'داشبورد آزمایشگاه',
      nav_experiments: 'آزمایش‌ها',
      exp_name_acid_base: 'تشخیص اسید و باز',
      exp_name_element_combiner: 'ترکیب‌کننده عناصر',
      exp_name_reaction_observer: 'مشاهده‌گر واکنش شیمیایی',
      exp_name_water_electrolysis: 'الکترولیز آب',
      exp_name_molecule_builder: 'سازنده مولکول سه‌بعدی',
      exp_name_flame_test: 'آزمون شعله',
      exp_name_equation_balancer: 'موازنه معادله‌های شیمیایی',
      exp_name_endo_exo: 'واکنش‌های گرماده و گرماگیر',
      exp_name_temp_rate: 'تأثیر دما بر سرعت واکنش',
      exp_name_rate_factors: 'عوامل مؤثر بر سرعت واکنش',
      sound_on: 'جلوه‌های صوتی: روشن',
      sound_off: 'جلوه‌های صوتی: خاموش',
      sound_title_on: 'صدا: روشن',
      sound_title_off: 'صدا: خاموش',
      lang_btn_label: 'English',
      lang_btn_mobile: 'EN',
      lang_btn_aria: 'تغییر زبان به انگلیسی',
      btn_lab_guide: 'راهنما و ایمنی آزمایشگاه',
      status_ready: 'آزمایشگاه آماده · حالت شبیه‌سازی آموزشی',
      status_active_prefix: 'ماژول فعال · ',
      hero_mol_btn: 'نمایشگر سه‌بعدی مولکول',
      stat_total_label: 'آزمایش‌های موجود',
      stat_total_detail: 'ماژول تعاملی',
      stat_elements_label: 'عناصر و معرف‌ها',
      stat_elements_detail: 'عناصر و محلول‌ها',
      stat_models_label: 'ترکیبات و مدل‌ها',
      stat_models_detail: 'ترکیب و مدل سه‌بعدی',
      stat_status_label: 'وضعیت آزمایشگاه',
      stat_status_detail: 'آفلاین و فعال',
      stat_ready: 'آماده',
      modules_heading: 'آزمایش‌های تعاملی شیمی',
      modules_subtitle: 'یک ماژول را انتخاب کنید تا مستقیماً وارد فضای آزمایش شوید.',
      cat_analytical: 'شیمی تجزیه',
      cat_atomic: 'جدول تناوبی و پیوند',
      cat_kinetics: 'واکنش‌های شیمیایی',
      cat_electro: 'الکتروشیمی',
      cat_geometry: 'هندسه مولکولی',
      cat_geometry_vsepr: 'هندسه مولکولی و VSEPR',
      cat_spectroscopy: 'طیف‌سنجی نشری',
      card_desc_01: 'سنجش pH محلول‌ها با شناساگرهای رنگی در بازه ۰ تا ۱۴.',
      card_desc_02: 'ترکیب عناصر جدول تناوبی و نمایش نام، فرمول و نوع پیوند ترکیب.',
      card_desc_03: 'مشاهده واکنش‌های همراه با حباب گاز، تغییر رنگ یا تشکیل رسوب.',
      card_desc_04: 'تجزیه الکتریکی آب به هیدروژن و اکسیژن با نسبت حجمی ۲ به ۱.',
      card_desc_05: 'چرخش سه‌بعدی مولکول‌ها و بررسی هندسه و زاویه پیوندها.',
      card_desc_06: 'مشاهده رنگ شعله و طول موج نشری کاتیون‌های فلزی.',
      cat_stoichiometry: 'استوکیومتری و موازنه',
      cat_thermo: 'ترمودینامیک و انرژی',
      cat_rate_temp: 'سینتیک و دمای واکنش',
      cat_rate_factors: 'سینتیک شیمیایی',
      card_desc_eq_bal: 'تنظیم ضرایب استوکیومتری و بررسی لحظه‌ای شمار اتم‌ها در دو سوی واکنش.',
      card_desc_endo_exo: 'مشاهده تغییر دمای محلول و نمودار آنتالپی در واکنش‌های گرماده و گرماگیر.',
      card_desc_temp_rate: 'شبیه‌سازی نظریه برخورد ذرات، انرژی جنبشی و نمودار سرعت با تغییر دما.',
      card_desc_rate_factors: 'بررسی تعاملی اثر غلظت، سطح تماس، دما و کاتالیزور روی سرعت واکنش.',
      btn_start_exp: 'شروع آزمایش',
      btn_open_short: 'ورود',
      ptable_search_ph: 'جستجوی عنصر (مثلاً آهن، Fe، 26)...',
      rx_observed_tag: 'مشاهده شد',
      ec_empty_title: 'آماده ترکیب عناصر',
      ec_empty_badge: 'در انتظار انتخاب',
      ec_empty_explain: 'یک تا چهار عنصر را از جدول تناوبی انتخاب کنید یا از میان ترکیبات پرکاربرد پایین صفحه یک نمونه برگزینید.',
      btn_lab_notes: 'جزوه علمی آزمایش',
      btn_back_dash: 'بازگشت به داشبورد',
      edu_objective: 'هدف آزمایش',
      edu_explanation: 'توضیح علمی',
      edu_result: 'نتیجه مشاهده‌شده',
      edu_conclusion: 'نتیجه‌گیری',
      edu_fact: 'نکته علمی جالب',

      /* Exp 1 */
      exp1_sim_label: 'شبیه‌سازی آموزشی · مقادیر تقریبی pH',
      exp1_full_title: 'تشخیص‌گر اسید و باز',
      exp1_stage_label: 'لوله آزمایش مجازی و میز شناساگر pH',
      ind_universal: 'شناساگر عمومی',
      ind_litmus: 'کاغذ تورنسل',
      ind_phenol: 'فنل‌فتالئین',
      exp1_measured_ph: 'مقدار تقریبی pH و pOH',
      exp1_class_label: 'دسته‌بندی',
      exp1_select_sub_prompt: 'یک ماده انتخاب کنید',
      scale_strong_acid: 'اسیدی قوی',
      scale_neutral: 'خنثی',
      scale_strong_base: 'بازی قوی',
      exp1_obs_title: 'مشاهده شناساگر',
      exp1_idle_explain: 'یک محلول را از قفسه انتخاب کنید تا به لوله آزمایش ریخته شود و تغییر رنگ شناساگر را ببینید.',
      exp1_select_title: 'انتخاب ماده آزمایشی',
      exp1_select_hint: 'یک محلول انتخاب کنید تا pH آن سنجیده شود.',
      sub_battery_acid: 'اسید سولفوریک رقیق (شبیه‌سازی)',
      sub_lemon: 'آب لیمو',
      sub_vinegar: 'سرکه سفید',
      sub_coffee: 'قهوه سیاه',
      sub_coffee_f: 'اسیدهای آلی ضعیف',
      sub_milk: 'شیر تازه',
      sub_milk_f: 'اسید لاکتیک ضعیف',
      sub_water: 'آب خالص مقطر',
      sub_seawater: 'آب دریا',
      sub_seawater_f: 'املاح و یون کربنات',
      sub_baking_soda: 'محلول جوش شیرین',
      sub_ammonia: 'محلول آمونیاک (شبیه‌سازی)',
      sub_bleach: 'سفیدکننده رقیق (شبیه‌سازی)',
      btn_reset_apparatus: 'بازنشانی دستگاه',
      exp1_obj: 'اندازه‌گیری تقریبی pH محلول‌ها با شناساگرهای رنگی و دسته‌بندی اسیدی، خنثی یا بازی.',
      exp1_sci: 'مقیاس ۰ تا ۱۴ غلظت H⁺ را نشان می‌دهد: اسیدها (pH < 7)، خنثی (pH = 7) و بازها (pH > 7).',
      exp1_conc: 'تغییر رنگ شناساگر در بازه مشخص pH، ماهیت اسیدی یا بازی محلول را آشکار می‌کند.',
      exp1_fact: 'هر یک واحد کاهش pH به معنی ۱۰ برابر شدن اسیدیته است (آب لیمو ۱۰ برابر اسیدی‌تر از سرکه است).',
      exp1_edu_idle: 'یکی از محلول‌های بالا را انتخاب کنید.',
      ab_btn_drop: 'چکاندن قطره شناساگر',
      ab_btn_dip: 'فروبردن کاغذ تورنسل',
      ab_btn_dilute: 'رقیق‌سازی (+H₂O)',
      ab_scale_legend_universal: 'شناساگر عمومی: تغییر رنگ پیوسته از قرمز (اسید قوی) تا سبز (خنثی) و بنفش (باز قوی).',
      ab_scale_legend_litmus: 'کاغذ تورنسل: در اسید قرمز، در حالت خنثی بنفش و در باز آبی می‌شود (عدد دقیق pH را نشان نمی‌دهد).',
      ab_scale_legend_phenol: 'فنل‌فتالئین: تا پیش از pH ≈ ۸٫۲ بی‌رنگ است و از ۸٫۲ به بالا صورتی تا ارغوانی می‌شود.',

      /* Exp 2 */
      exp2_full_title: 'ترکیب‌کننده عناصر',
      exp2_ptable_label: 'جدول تناوبی کامل (۱۱۸ عنصر)',
      fam_nonmetal: 'نافلز واکنش‌پذیر',
      fam_alkali: 'فلز قلیایی',
      fam_alkaline: 'قلیایی خاکی',
      fam_metalloid: 'شبه‌فلز',
      fam_halogen: 'هالوژن',
      fam_noble: 'گاز نجیب',
      fam_transition: 'فلز واسطه',
      fam_post_transition: 'فلز پس‌واسطه',
      fam_lanthanide: 'لانتانید',
      fam_actinide: 'اکتینید',
      exp2_chamber_title: 'محفظه ترکیب عناصر',
      btn_clear_sel: 'پاک کردن',
      exp2_chamber_hint: '۲ تا ۴ عنصر انتخاب کنید.',
      exp2_empty_slots: 'هنوز عنصری انتخاب نشده است.',
      ec_open_ptable: 'انتخاب عنصر',
      ec_done_picking: 'مشاهده مدل',
      btn_analyze_combine: 'تحلیل و ترکیب عناصر',
      exp2_analysis_caption: 'نام و فرمول ترکیب',
      exp2_presets_caption: 'ترکیبات پرکاربرد',
      comp_chip_H2O: 'H₂O (آب)',
      comp_chip_CO2: 'CO₂ (کربن دی‌اکسید)',
      comp_chip_CH4: 'CH₄ (متان)',
      comp_chip_NaCl: 'NaCl (سدیم کلرید)',
      comp_chip_Fe2O3: 'Fe₂O₃ (زنگ آهن)',
      comp_chip_CuSO4: 'CuSO₄ (مس سولفات)',
      comp_chip_NaHCO3: 'NaHCO₃ (جوش شیرین)',
      comp_chip_H2SO4: 'H₂SO₄ (سولفوریک اسید)',
      comp_chip_NH3: 'NH₃ (آمونیاک)',
      comp_chip_HCl: 'HCl (هیدروژن کلرید)',
      comp_chip_CaCO3: 'CaCO₃ (کلسیم کربنات)',
      comp_chip_MgO: 'MgO (منیزیم اکسید)',
      exp2_obj: 'ساخت ترکیبات شیمیایی و آلیاژها از عناصر جدول تناوبی و تشخیص پیوند یونی و کووالانسی.',
      exp2_sci: 'نافلزها با اشتراک الکترون پیوند کووالانسی (CO₂) و فلزها با انتقال الکترون به نافلزها ترکیب یونی (NaCl) می‌سازند.',
      exp2_conc: 'پایداری ترکیب به الکترون‌های ظرفیت وابسته است؛ گازهای نجیب (He، Ne، Ar) واکنش نمی‌دهند.',
      exp2_fact: 'سدیم فلزی واکنش‌پذیر و کلر گازی سمی است، اما ترکیب یونی آن‌ها همان نمک خوراکی (NaCl) است.',
      exp2_edu_idle: 'عناصر دلخواه را از جدول انتخاب کنید.',
      ec_view_2d: 'نمای دو‌بعدی',
      ec_view_3d: 'نمای سه‌بعدی',
      ec_3d_drag_hint: 'برای چرخش بکشید',

      /* Exp 3 */
      exp3_sim_label: 'فقط شبیه‌سازی بصری آموزشی',
      exp3_full_title: 'مشاهده‌گر واکنش‌های شیمیایی',
      rx_safe_tag: 'مدل شبیه‌سازی ایمن',
      rx_eq_caption: 'معادله موازنه‌شده واکنش',
      rx_reactants_label: 'واکنش‌دهنده‌ها',
      rx_products_label: 'فرآورده‌ها',
      rx_choose_title: 'انتخاب واکنش آموزشی',
      rx_choose_hint: 'یک واکنش انتخاب کنید و دکمه شروع را بزنید.',
      rx_opt1_t: 'سرکه و جوش شیرین',
      rx_opt1_s: 'آزاد شدن حباب‌های گاز CO₂',
      rx_opt2_t: 'تیتراسیون با شناساگر اسید-باز',
      rx_opt2_s: 'تغییر رنگ فنل‌فتالئین از بی‌رنگ به ارغوانی',
      rx_opt3_t: 'تشکیل رسوب کلسیم کربنات',
      rx_opt3_s: 'ترکیب دو محلول شفاف و تشکیل رسوب سفید CaCO₃',
      rx_opt4_t: 'مدل آهن و مس(II) سولفات',
      rx_opt4_s: 'تغییر رنگ آبی به سبز کمرنگ و رسوب مس',
      rx_opt5_t: 'فلز روی و اسید کلریدریک',
      rx_opt5_s: 'آزاد شدن حباب‌های گاز هیدروژن (H₂)',
      rx_progress_label: 'پیشرفت واکنش',
      rx_mol_explain_title: 'توضیح در سطح مولکولی',
      btn_start_rx: 'شروع واکنش',
      btn_reacting: 'در حال انجام واکنش...',
      btn_run_again: 'اجرای مجدد',
      btn_reset_vessel: 'بازنشانی ظرف',
      rx_state_ready: 'آماده',
      rx_state_reacting: 'در حال واکنش',
      rx_state_complete: 'تکمیل شد',
      rx_beaker_label: 'بشر واکنش ۲۵۰ میلی‌لیتری',
      exp3_obj: 'مشاهده نشانه‌های تغییر شیمیایی مانند خروج گاز، تغییر رنگ و تشکیل رسوب.',
      exp3_sci: 'در واکنش‌های شیمیایی، پیوندهای قبلی شکسته و اتم‌ها با آرایش تازه فرآورده‌ها را می‌سازند.',
      exp3_conc: 'حباب گاز، تغییر رنگ و ته‌نشینی رسوب نشانه مستقیم تشکیل مواد جدید هستند.',
      exp3_fact: 'واکنش رسوبی کلسیم کربنات در طبیعت عامل ساخت غارهای آهکی و صدف‌های دریایی است.',
      exp3_edu_idle: 'یک واکنش را اجرا کنید.',

      /* Exp 4 */
      exp4_sim_label: 'مدل بصری آموزشی',
      exp4_full_title: 'شبیه‌سازی الکترولیز آب',
      exp4_stage_label: 'سلول الکترولیز مجازی (مدل هافمن)',
      exp4_eq_caption: 'معادله موازنه‌شده تجزیه آب',
      exp4_controls_title: 'کنترل توان و حجم گازها',
      exp4_controls_hint: 'منبع تغذیه را روشن کنید تا تولید H₂ و O₂ را ببینید.',
      elx_h2_label: 'هیدروژن (H₂) · کاتد',
      elx_o2_label: 'اکسیژن (O₂) · آند',
      elx_ratio_label: 'نسبت حجم (H₂ : O₂)',
      elx_voltage_label: 'ولتاژ شبیه‌سازی‌شده DC',
      elx_cathode_title: 'کاهش در کاتد (−):',
      elx_anode_title: 'اکسایش در آند (+):',
      elx_summary_title: 'خلاصه فرآیند',
      elx_process_body: 'جریان برق آب را به گاز هیدروژن و اکسیژن تجزیه می‌کند؛ حجم H₂ همیشه دو برابر O₂ است.',
      btn_reset_cell: 'بازنشانی سلول',
      elx_play: 'شروع الکترولیز',
      elx_pause: 'توقف الکترولیز',
      elx_full: 'مخزن پر شد (بازنشانی)',
      elx_running: 'در حال اجرا',
      elx_paused: 'متوقف',
      elx_canvas_h2: 'کاتد H₂ (−)',
      elx_canvas_o2: 'آند O₂ (+)',
      elx_canvas_electrolyte: 'H₂O + الکترولیت رقیق',
      exp4_obj: 'تجزیه آب با انرژی الکتریکی و تایید نسبت حجمی ۲ به ۱ گازهای هیدروژن و اکسیژن.',
      exp4_sci: 'در کاتد گاز H₂ و در آند گاز O₂ آزاد می‌شود و طبق قانون آووگادرو نسبت حجم آن‌ها ۲ به ۱ است.',
      exp4_conc: 'نسبت حجمی ۲ به ۱ مستقیماً فرمول شیمیایی آب (H₂O) را اثبات می‌کند.',
      exp4_fact: 'ایستگاه فضایی بین‌المللی اکسیژن تنفسی فضانوردان را با الکترولیز آب تولید می‌کند.',
      exp4_edu_idle: 'شبیه‌سازی را اجرا کنید تا تجمع گازها را ببینید.',

      /* Exp 5 */
      exp5_full_title: 'سازنده و نمایشگر سه‌بعدی مولکول',
      exp5_stage_label: 'نمای سه‌بعدی تعاملی · برای چرخش بکشید',
      mol_autorotate_on: 'چرخش خودکار: روشن',
      mol_autorotate_off: 'چرخش خودکار: خاموش',
      mol_labels_on: 'برچسب اتم‌ها: روشن',
      mol_labels_off: 'برچسب اتم‌ها: خاموش',
      mol_canvas_hint: 'برای چرخش بکشید · اسکرول یا + / − برای بزرگ‌نمایی',
      atom_h: 'هیدروژن (H)',
      atom_c: 'کربن (C)',
      atom_o: 'اکسیژن (O)',
      atom_n: 'نیتروژن (N)',
      mol_select_title: 'انتخاب مولکول پیش‌فرض',
      mol_select_hint: 'مولکول را انتخاب کنید تا هندسه و زاویه پیوندها را ببینید.',
      mol_name_H2O: 'آب',
      mol_name_CO2: 'کربن دی‌اکسید',
      mol_name_CH4: 'متان',
      mol_name_NH3: 'آمونیاک',
      mol_name_C2H4: 'اتن (اتیلن)',
      mol_name_C2H5OH: 'اتانول',
      mol_formula_cap: 'فرمول',
      mol_atoms_cap: 'تعداد اتم‌ها',
      mol_bonds_cap: 'تعداد پیوندها',
      mol_geom_label: 'شکل هندسی:',
      mol_angle_label: 'زاویه پیوند:',
      mol_struct_title: 'توضیح ساختار مولکولی',
      btn_reset_camera: 'بازنشانی زاویه دید',
      exp5_obj: 'مشاهده ساختار سه‌بعدی مولکول‌ها و درک زاویه پیوند بر اساس نظریه VSEPR.',
      exp5_sci: 'جفت الکترون‌های لایه ظرفیت اطراف اتم مرکزی با کمترین دافعه در فضا چیده می‌شوند.',
      exp5_conc: 'وجود جفت الکترون ناپیوندی شکل آب را خمیده (۱۰۴٫۵°) و CO₂ را خطی (۱۸۰°) می‌کند.',
      exp5_fact: 'تقارن چهاروجهی متان (۱۰۹٫۵°) آن را ناقطبی می‌کند، در حالی که آب خمیده بشدت قطبی است.',
      exp5_edu_idle: 'یک مولکول را انتخاب و در فضای سه‌بعدی بررسی کنید.',

      /* Exp 6 */
      exp6_sim_label: 'شبیه‌سازی بصری آموزشی',
      exp6_full_title: 'آزمون شعله و طیف نشری فلزات',
      exp6_stage_label: 'چراغ بونزن مجازی و میله پلاتینی',
      fl_ion_cap: 'یون فلزی / نمونه',
      fl_color_cap: 'رنگ شعله',
      fl_wave_cap: 'طول موج غالب',
      fl_select_title: 'انتخاب نمک برای آزمون شعله',
      fl_select_hint: 'یک نمک فلزی انتخاب کنید تا رنگ شعله اختصاصی آن دیده شود.',
      fl_sample_Li: 'لیتیم کلرید (Li⁺)',
      fl_sample_Na: 'سدیم کلرید (Na⁺)',
      fl_sample_K: 'پتاسیم کلرید (K⁺)',
      fl_sample_Ca: 'کلسیم کلرید (Ca²⁺)',
      fl_sample_Cu: 'مس(II) سولفات (Cu²⁺)',
      fl_sample_B: 'بوریک اسید (B)',
      fl_explain_title: 'توضیح کوانتومی و نشری',
      fl_reset_btn: 'پاک کردن میله (شعله آبی خالص)',
      exp6_obj: 'شناسایی یون‌های فلزی از روی رنگ اختصاصی شعله و طول موج نشری.',
      exp6_sci: 'گرمای شعله الکترون‌ها را برانگیخته می‌کند و هنگام بازگشت به تراز پایه، نور رنگی تابش می‌شود.',
      exp6_conc: 'رنگ شعله مانند اثر انگشت اتمی برای تشخیص عناصر فلزی عمل می‌کند.',
      exp6_fact: 'رنگ‌های قرمز، زرد و آبی-سبز آتش‌بازی‌ها بر پایه آزمون شعله نمک‌های لیتیم، سدیم و مس است.',

      /* Modals & Toasts */
      btn_close_notes: 'بستن جزوه',
      toast_select_el_title: 'انتخاب عناصر',
      toast_select_el_msg: 'ابتدا یک یا چند عنصر (تا ۴ عنصر) را از جدول تناوبی انتخاب کنید.',
      aria_open_menu: 'باز کردن منو',
      aria_close_menu: 'بستن منو',
      aria_zoom_out: 'کوچک‌نمایی',
      aria_zoom_in: 'بزرگ‌نمایی',
      aria_close_modal: 'بستن پنجره',

      /* Equation Balancer */
      eqb_sim_label: 'قانون پایستگی جرم لاووازیه',
      eqb_full_title: 'نرم‌افزار موازنه معادله‌های شیمیایی',
      eqb_reactants_side: 'واکنش‌دهنده‌ها (سمت چپ)',
      eqb_products_side: 'فرآورده‌ها (سمت راست)',
      eqb_col_el: 'عنصر',
      eqb_col_left: 'سمت چپ',
      eqb_col_ratio: 'تراز اتمی',
      eqb_col_right: 'سمت راست',
      eqb_col_state: 'وضعیت',
      eqb_hint_title: 'راهنمای موازنه',
      eqb_select_title: 'انتخاب معادله تمرین',
      eqb_select_hint: 'ضرایب را طوری تنظیم کنید که شمار اتم‌های هر عنصر در دو طرف برابر شود.',
      eqb_custom_label: 'یا معادله دلخواه خود را وارد کنید:',
      eqb_load_btn: 'بارگذاری',
      eqb_custom_hint: 'فرمت نمونه: H2 + O2 -> H2O یا Ca(OH)2 + HCl -> CaCl2 + H2O',
      eqb_btn_check: 'بررسی موازنه',
      eqb_btn_hint: 'راهنما',
      eqb_btn_auto: 'موازنه خودکار',
      eqb_btn_reset: 'بازنشانی ضرایب',
      eqb_status_balanced: 'موازنه است ✓',
      eqb_status_unbalanced: 'نیاز به موازنه',
      eqb_obj: 'تمرین تنظیم ضرایب استوکیومتری و برقراری قانون پایستگی جرم در معادله‌های شیمیایی.',
      eqb_sci: 'در هر واکنش شیمیایی اتم‌ها ساخته یا نابود نمی‌شوند؛ بنابراین شمار اتم‌های هر عنصر در دو سوی معادله باید برابر باشد.',
      eqb_conc: 'برای موازنه فقط ضرایب پشت فرمول تغییر می‌کنند و زیروندهای داخل فرمول شیمیایی ثابت می‌مانند.',
      eqb_fact: 'روش جبری حل دستگاه معادلات خطی می‌تواند هر معادله شیمیایی معتبر را با ساده‌ترین نسبت صحیح موازنه کند.',

      /* Endo / Exo */
      ee_sim_label: 'شبیه‌سازی آنتالپی (ΔH) و تغییر دما',
      ee_full_title: 'شبیه‌ساز واکنش‌های گرماده و گرماگیر',
      ee_stage_label: 'کالری‌متر و نمودار انرژی پتانسیل',
      ee_temp_cap: 'دمای محلول (T)',
      ee_dh_cap: 'تغییر آنتالپی (ΔH)',
      ee_heat_flow_cap: 'جهت جریان گرما',
      ee_select_title: 'انتخاب واکنش گرمایی',
      ee_select_hint: 'یک واکنش انتخاب کنید تا جهت انتقال گرما و نمودار انرژی آن را ببینید.',
      ee_init_temp_label: 'دمای اولیه محیط',
      ee_amount_label: 'مقدار واکنش‌دهنده',
      ee_energy_explain_title: 'تحلیل انرژی و پیوندها',
      ee_type_exo: 'گرماده (Exothermic)',
      ee_type_endo: 'گرماگیر (Endothermic)',
      ee_flow_exo: 'به محیط (دما ↑)',
      ee_flow_endo: 'از محیط (دما ↓)',
      ee_obj: 'مقایسه جریان گرما، تغییر دمای محیط و نمودار انرژی در واکنش‌های گرماده و گرماگیر.',
      ee_sci: 'اگر انرژی آزادشده از تشکیل پیوندهای جدید بیشتر از انرژی لازم برای شکستن پیوندها باشد، واکنش گرماده (ΔH < 0) است و برعکس.',
      ee_conc: 'در واکنش گرماده سطح انرژی فرآورده‌ها پایین‌تر از واکنش‌دهنده‌هاست و دمای محیط بالا می‌رود؛ در گرماگیر برعکس.',
      ee_fact: 'کیسه‌های سرد امدادی از انحلال گرماگیر آمونیوم نیترات در آب برای کاهش سریع دما استفاده می‌کنند.',

      /* Temp & Rate */
      tr_sim_label: 'مدل نظریه برخورد و معادله آرنیوس',
      tr_full_title: 'شبیه‌سازی تأثیر دما بر سرعت واکنش',
      tr_stage_label: 'محفظه برخورد ذرات (A + B → C)',
      tr_part_a: 'واکنش‌دهنده A',
      tr_part_b: 'واکنش‌دهنده B',
      tr_part_c: 'فرآورده C',
      tr_controls_title: 'کنترل دما و مشاهده برخوردها',
      tr_controls_hint: 'دما را تغییر دهید و ببینید چگونه سرعت ذرات و تعداد برخوردهای مؤثر دگرگون می‌شود.',
      tr_temp_label: 'دمای محفظه',
      tr_preset_cold: 'سرد (15°C)',
      tr_preset_room: 'اتاق (25°C)',
      tr_preset_warm: 'گرم (55°C)',
      tr_preset_hot: 'داغ (85°C)',
      tr_eff_cap: 'برخورد مؤثر',
      tr_total_cap: 'کل برخوردها',
      tr_ke_cap: 'انرژی جنبشی نسبی',
      tr_progress_cap: 'پیشرفت تبدیل',
      tr_ref_toggle_on: 'منحنی مرجع 25°C: روشن',
      tr_ref_toggle_off: 'منحنی مرجع 25°C: خاموش',
      tr_ref_toggle: 'منحنی مرجع 25°C: روشن',
      tr_explain_title: 'تحلیل برخورد مؤثر',
      btn_start_sim: 'شروع شبیه‌سازی',
      btn_pause_sim: 'توقف موقت',
      tr_obj: 'درک رابطه دما با انرژی جنبشی ذرات، فراوانی برخورد و سرعت واکنش‌های شیمیایی.',
      tr_sci: 'افزایش دما سرعت حرکت ذرات و سهم ذرات دارای انرژی بیشتر از انرژی فعال‌سازی (Ea) را به‌طور نمایی افزایش می‌دهد.',
      tr_conc: 'برخورد فقط زمانی به تولید فرآورده منجر می‌شود که انرژی برخورد کافی و جهت‌گیری مناسب باشد.',
      tr_fact: 'در بسیاری از واکنش‌ها، افزایش تنها ۱۰ درجه سانتی‌گراد دما سرعت واکنش را تقریباً ۲ برابر می‌کند.',

      /* Rate Factors */
      rf_sim_label: 'غلظت · سطح تماس · دما · کاتالیزور',
      rf_full_title: 'عوامل مؤثر بر سرعت واکنش‌های شیمیایی',
      rf_stage_label: 'ظرف واکنش و سرنگ جمع‌آوری گاز CO₂',
      rf_tab_rate: 'حجم گاز − زمان',
      rf_tab_ea: 'نمودار انرژی (Ea)',
      rf_model_rx_cap: 'واکنش مدل آزمایشگاه',
      rf_controls_title: 'تنظیم متغیرهای واکنش',
      rf_controls_hint: 'هر عامل را تغییر دهید و نمودار فعلی را با حالت پایه (خط‌چین) مقایسه کنید.',
      rf_f_conc: 'غلظت',
      rf_f_surface: 'سطح تماس',
      rf_f_temp: 'دما',
      rf_f_catalyst: 'کاتالیزور',
      rf_conc_label: 'غلظت اسید (HCl)',
      rf_surface_label: 'سطح تماس ماده جامد (CaCO₃)',
      rf_surf_chunk: 'تکه بزرگ',
      rf_surf_crushed: 'خردشده',
      rf_surf_powder: 'پودر نرم',
      rf_temp_label: 'دمای محلول',
      rf_cat_label: 'کاتالیزور مناسب',
      rf_cat_sub: 'کاهش انرژی فعال‌سازی (Ea)',
      rf_cat_on: 'فعال',
      rf_cat_off: 'غیرفعال',
      rf_rate_cap: 'سرعت نسبی',
      rf_vol_cap: 'گاز CO₂ تولیدی',
      rf_time_cap: 'زمان تخمینی اتمام',
      rf_ea_cap: 'انرژی فعال‌سازی',
      rf_explain_title: 'اثر عامل انتخاب‌شده',
      rf_btn_reset: 'بازگشت به حالت پایه',
      rf_obj: 'بررسی مقایسه‌ای چهار عامل اصلی مؤثر بر سرعت واکنش: غلظت، سطح تماس، دما و کاتالیزور.',
      rf_sci: 'غلظت و سطح تماس شمار برخوردها را، دما انرژی و فراوانی برخورد را، و کاتالیزور مسیر واکنش را با Ea کمتر فراهم می‌کند.',
      rf_conc: 'هیچ‌یک از این عوامل مقدار نهایی فرآورده را تغییر نمی‌دهند (با مقدار واکنش‌دهنده محدودکننده ثابت)؛ فقط سرعت رسیدن به آن را عوض می‌کنند.',
      rf_fact: 'آنزیم‌های بدن ما کاتالیزورهای زیستی هستند که واکنش‌های حیاتی را در دمای ۳۷ درجه میلیون‌ها بار سریع‌تر می‌کنند.'
    },

    en: {
      page_title: 'VIRTUAL CHEM LAB — Interactive Chemistry Laboratory',
      skip_link: 'Skip to laboratory workspace',
      brand_sub: 'Interactive Science Bench',
      nav_overview: 'Overview',
      nav_dashboard: 'Lab Dashboard',
      nav_experiments: 'Experiments',
      exp_name_acid_base: 'Acid & Base Detector',
      exp_name_element_combiner: 'Element Combiner',
      exp_name_reaction_observer: 'Reaction Observer',
      exp_name_water_electrolysis: 'Water Electrolysis',
      exp_name_molecule_builder: '3D Molecule Builder',
      exp_name_flame_test: 'Flame Test',
      exp_name_equation_balancer: 'Equation Balancer',
      exp_name_endo_exo: 'Exo & Endo Reactions',
      exp_name_temp_rate: 'Temperature & Rate',
      exp_name_rate_factors: 'Factors Affecting Rate',
      sound_on: 'Sound Effects: On',
      sound_off: 'Sound Effects: Off',
      sound_title_on: 'Sound Effects: On',
      sound_title_off: 'Sound Effects: Off',
      lang_btn_label: 'فارسی',
      lang_btn_mobile: 'فا',
      lang_btn_aria: 'Switch language to Persian',
      btn_lab_guide: 'Lab Safety & Guide',
      status_ready: 'Laboratory Ready · Educational Simulation Mode',
      status_active_prefix: 'Active Module · ',
      hero_mol_btn: '3D Molecule Viewer',
      stat_total_label: 'Available Experiments',
      stat_total_detail: 'Interactive modules',
      stat_elements_label: 'Elements & Reagents',
      stat_elements_detail: 'Elements & test solutions',
      stat_models_label: 'Compounds & Models',
      stat_models_detail: 'Compounds & 3D shapes',
      stat_status_label: 'Laboratory Status',
      stat_status_detail: 'Offline & active',
      stat_ready: 'Ready',
      modules_heading: 'Interactive Chemistry Lab',
      modules_subtitle: 'Pick a module below to launch the experiment directly.',
      cat_analytical: 'Analytical Chemistry',
      cat_atomic: 'Periodic Table & Bonding',
      cat_kinetics: 'Chemical Reactions',
      cat_electro: 'Electrochemistry',
      cat_geometry: 'Molecular Geometry',
      cat_geometry_vsepr: 'Molecular Geometry & VSEPR',
      cat_spectroscopy: 'Emission Spectroscopy',
      card_desc_01: 'Measure pH of solutions from 0 to 14 with virtual color indicators.',
      card_desc_02: 'Combine periodic elements to get compound names, formulas, and bond types.',
      card_desc_03: 'Watch safe reactions with gas bubbles, indicator shifts, and precipitates.',
      card_desc_04: 'Split water with electric current and verify the 2:1 H₂ to O₂ gas ratio.',
      card_desc_05: 'Rotate 3D molecules and inspect bond angles and VSEPR geometry.',
      card_desc_06: 'Test metal salts in a Bunsen flame and view emission colors.',
      cat_stoichiometry: 'Stoichiometry & Balancing',
      cat_thermo: 'Thermodynamics & Energy',
      cat_rate_temp: 'Kinetics & Temperature',
      cat_rate_factors: 'Chemical Kinetics',
      card_desc_eq_bal: 'Adjust stoichiometric coefficients and verify live atom counts on both sides.',
      card_desc_endo_exo: 'Explore temperature shifts and enthalpy diagrams for exothermic and endothermic reactions.',
      card_desc_temp_rate: 'Simulate collision theory, kinetic energy, and reaction curves across temperatures.',
      card_desc_rate_factors: 'Compare concentration, surface area, temperature, and catalyst effects on rate.',
      btn_start_exp: 'Start Experiment',
      btn_open_short: 'Open',
      ptable_search_ph: 'Search element (e.g. Iron, Fe, 26)...',
      rx_observed_tag: 'Observed',
      ec_empty_title: 'Ready to Combine',
      ec_empty_badge: 'Awaiting Elements',
      ec_empty_explain: 'Pick 1 to 4 elements from the periodic table above, or choose a common compound preset below.',
      btn_lab_notes: 'Detailed Lab Notes',
      btn_back_dash: 'Back to Dashboard',
      edu_objective: 'Objective',
      edu_explanation: 'Scientific Explanation',
      edu_result: 'Observed Result',
      edu_conclusion: 'Conclusion',
      edu_fact: 'Interesting Scientific Fact',

      /* Exp 1 */
      exp1_sim_label: 'Educational Simulation · Approximate pH Values',
      exp1_full_title: 'Acid and Base Detector',
      exp1_stage_label: 'Virtual Test Tube & pH Indicator Bench',
      ind_universal: 'Universal',
      ind_litmus: 'Litmus Paper',
      ind_phenol: 'Phenolphthalein',
      exp1_measured_ph: 'Measured pH & pOH',
      exp1_class_label: 'Classification',
      exp1_select_sub_prompt: 'Select a substance',
      scale_strong_acid: 'Strongly Acidic',
      scale_neutral: 'Neutral',
      scale_strong_base: 'Strongly Basic',
      exp1_obs_title: 'Indicator Observation',
      exp1_idle_explain: 'Choose a substance from the rack to pour it into the test tube and release pH indicator drops.',
      exp1_select_title: 'Select Virtual Substance',
      exp1_select_hint: 'Click any solution to check its approximate pH.',
      sub_battery_acid: 'Dilute Sulfuric Acid',
      sub_lemon: 'Lemon Juice',
      sub_vinegar: 'White Vinegar',
      sub_coffee: 'Black Coffee',
      sub_coffee_f: 'Weak Organic Acids',
      sub_milk: 'Fresh Milk',
      sub_milk_f: 'Mild Lactic Acid',
      sub_water: 'Pure Distilled Water',
      sub_seawater: 'Seawater',
      sub_seawater_f: 'Dissolved Salts & CO₃²⁻',
      sub_baking_soda: 'Baking Soda Solution',
      sub_ammonia: 'Ammonia Solution',
      sub_bleach: 'Dilute Bleach (Simulated)',
      btn_reset_apparatus: 'Reset Apparatus',
      exp1_obj: 'Measure solution pH with indicators and classify samples as acidic, neutral, or basic.',
      exp1_sci: 'The 0–14 pH scale tracks H⁺ concentration: acids (< 7), neutral (7), and bases (> 7).',
      exp1_conc: 'Indicator color shifts identify whether a solution is acidic, neutral, or basic.',
      exp1_fact: 'Each 1-unit drop in pH means 10× higher acidity (lemon juice is 10× more acidic than vinegar).',
      exp1_edu_idle: 'Select a solution above.',
      ab_btn_drop: 'Add Indicator Drop',
      ab_btn_dip: 'Dip Litmus Strip',
      ab_btn_dilute: 'Dilute (+H₂O)',
      ab_scale_legend_universal: 'Universal Indicator: continuous spectrum from red (strong acid) to green (neutral) and violet (strong base).',
      ab_scale_legend_litmus: 'Litmus Paper: turns red in acids, stays purple at neutral, turns blue in bases (does not give exact pH).',
      ab_scale_legend_phenol: 'Phenolphthalein: colorless below pH 8.2; turns soft pink to deep magenta above pH 8.2.',

      /* Exp 2 */
      exp2_full_title: 'Element Combiner',
      exp2_ptable_label: 'Full Periodic Table (118 Elements)',
      fam_nonmetal: 'Reactive Nonmetal',
      fam_alkali: 'Alkali Metal',
      fam_alkaline: 'Alkaline Earth',
      fam_metalloid: 'Metalloid',
      fam_halogen: 'Halogen',
      fam_noble: 'Noble Gas',
      fam_transition: 'Transition Metal',
      fam_post_transition: 'Post-Transition',
      fam_lanthanide: 'Lanthanide',
      fam_actinide: 'Actinide',
      exp2_chamber_title: 'Element Synthesis Chamber',
      btn_clear_sel: 'Clear',
      exp2_chamber_hint: 'Select 2–4 elements.',
      exp2_empty_slots: 'No elements selected yet.',
      ec_open_ptable: 'Pick Element',
      ec_done_picking: 'View Model',
      btn_analyze_combine: 'Analyze & Combine Elements',
      exp2_analysis_caption: 'Compound Name & Formula',
      exp2_presets_caption: 'Common Compounds',
      comp_chip_H2O: 'H₂O (Water)',
      comp_chip_CO2: 'CO₂ (Carbon Dioxide)',
      comp_chip_CH4: 'CH₄ (Methane)',
      comp_chip_NaCl: 'NaCl (Sodium Chloride)',
      comp_chip_Fe2O3: 'Fe₂O₃ (Iron Oxide)',
      comp_chip_CuSO4: 'CuSO₄ (Copper Sulfate)',
      comp_chip_NaHCO3: 'NaHCO₃ (Baking Soda)',
      comp_chip_H2SO4: 'H₂SO₄ (Sulfuric Acid)',
      comp_chip_NH3: 'NH₃ (Ammonia)',
      comp_chip_HCl: 'HCl (Hydrogen Chloride)',
      comp_chip_CaCO3: 'CaCO₃ (Calcium Carbonate)',
      comp_chip_MgO: 'MgO (Magnesium Oxide)',
      exp2_obj: 'Combine periodic elements into stable compounds or alloys and identify ionic vs. covalent bonds.',
      exp2_sci: 'Nonmetals share electrons covalently (CO₂), while metals transfer electrons to nonmetals in ionic salts (NaCl).',
      exp2_conc: 'Valence shells govern stability; noble gases (He, Ne, Ar) remain unreactive.',
      exp2_fact: 'Reactive sodium metal and toxic chlorine gas combine into ordinary table salt (NaCl).',
      exp2_edu_idle: 'Select elements from the table above.',
      ec_view_2d: '2D View',
      ec_view_3d: '3D View',
      ec_3d_drag_hint: 'Drag to rotate',

      /* Exp 3 */
      exp3_sim_label: 'Visual Educational Simulation Only',
      exp3_full_title: 'Chemical Reaction Observer',
      rx_safe_tag: 'Simulated Safe Model',
      rx_eq_caption: 'Balanced Chemical Equation',
      rx_reactants_label: 'Reactants',
      rx_products_label: 'Products',
      rx_choose_title: 'Choose Educational Reaction',
      rx_choose_hint: 'Select a reaction and press Start.',
      rx_opt1_t: 'Vinegar & Baking Soda',
      rx_opt1_s: 'Effervescent CO₂ gas evolution',
      rx_opt2_t: 'Acid-Base Indicator Titration',
      rx_opt2_s: 'Phenolphthalein colorless-to-magenta transition',
      rx_opt3_t: 'Calcium Carbonate Precipitation',
      rx_opt3_s: 'Two clear solutions forming white CaCO₃(s)',
      rx_opt4_t: 'Iron & Copper(II) Sulfate Model',
      rx_opt4_s: 'Blue-to-green solution shift & copper deposit',
      rx_opt5_t: 'Zinc Metal & Hydrochloric Acid',
      rx_opt5_s: 'Vigorous hydrogen gas (H₂) bubble evolution',
      rx_progress_label: 'Reaction Progress',
      rx_mol_explain_title: 'Molecular-Level Explanation',
      btn_start_rx: 'Start Reaction',
      btn_reacting: 'Reacting...',
      btn_run_again: 'Run Again',
      btn_reset_vessel: 'Reset Vessel',
      rx_state_ready: 'Ready',
      rx_state_reacting: 'Reacting',
      rx_state_complete: 'Complete',
      rx_beaker_label: '250 mL Reaction Beaker',
      exp3_obj: 'Spot observable signs of chemical change: gas evolution, color shift, and precipitation.',
      exp3_sci: 'Chemical bonds break and atoms rearrange into new products with different properties.',
      exp3_conc: 'Fizzing gas, sudden color shifts, and solid precipitates show new substances forming.',
      exp3_fact: 'Calcium carbonate precipitation is the same chemistry that forms limestone caves and seashells.',
      exp3_edu_idle: 'Run a reaction above.',

      /* Exp 4 */
      exp4_sim_label: 'Visual Educational Model',
      exp4_full_title: 'Water Electrolysis Simulation',
      exp4_stage_label: 'Hofmann-Style Virtual Electrolysis Cell',
      exp4_eq_caption: 'Balanced Decomposition Equation',
      exp4_controls_title: 'Power & Gas Telemetry',
      exp4_controls_hint: 'Start the DC supply to collect H₂ and O₂ gas bubbles.',
      elx_h2_label: 'Hydrogen (H₂) · Cathode',
      elx_o2_label: 'Oxygen (O₂) · Anode',
      elx_ratio_label: 'Volume Ratio (H₂ : O₂)',
      elx_voltage_label: 'Simulated DC Voltage',
      elx_cathode_title: 'Cathode (−) Reduction:',
      elx_anode_title: 'Anode (+) Oxidation:',
      elx_summary_title: 'Process Summary',
      elx_process_body: 'Electric current decomposes water into hydrogen and oxygen gas in a 2:1 volume ratio.',
      btn_reset_cell: 'Reset Cell',
      elx_play: 'Play Electrolysis',
      elx_pause: 'Pause Electrolysis',
      elx_full: 'Tank Full (Reset)',
      elx_running: 'Running',
      elx_paused: 'Paused',
      elx_canvas_h2: 'H₂ Cathode (−)',
      elx_canvas_o2: 'O₂ Anode (+)',
      elx_canvas_electrolyte: 'H₂O + trace electrolyte',
      exp4_obj: 'Split water into hydrogen and oxygen with electric current and confirm the 2:1 volume ratio.',
      exp4_sci: 'Cathode reduction produces H₂ while anode oxidation releases O₂ in equal molar volumes.',
      exp4_conc: 'The 2:1 gas ratio directly confirms the chemical formula H₂O.',
      exp4_fact: 'The International Space Station produces breathable oxygen via solar-powered water electrolysis.',
      exp4_edu_idle: 'Start electrolysis to observe gas collection.',

      /* Exp 5 */
      exp5_full_title: '3D Molecule Builder & Viewer',
      exp5_stage_label: 'Interactive 3D Viewport · Drag to Rotate',
      mol_autorotate_on: 'Auto-Rotate: On',
      mol_autorotate_off: 'Auto-Rotate: Off',
      mol_labels_on: 'Labels: On',
      mol_labels_off: 'Labels: Off',
      mol_canvas_hint: 'Drag to rotate · Scroll or + / − to zoom',
      atom_h: 'Hydrogen (H)',
      atom_c: 'Carbon (C)',
      atom_o: 'Oxygen (O)',
      atom_n: 'Nitrogen (N)',
      mol_select_title: 'Select Predefined Molecule',
      mol_select_hint: 'Pick a molecule to inspect 3D geometry and bond angles.',
      mol_name_H2O: 'Water',
      mol_name_CO2: 'Carbon Dioxide',
      mol_name_CH4: 'Methane',
      mol_name_NH3: 'Ammonia',
      mol_name_C2H4: 'Ethene (Ethylene)',
      mol_name_C2H5OH: 'Ethanol',
      mol_formula_cap: 'Formula',
      mol_atoms_cap: 'Total Atoms',
      mol_bonds_cap: 'Total Bonds',
      mol_geom_label: 'Geometry:',
      mol_angle_label: 'Bond Angle:',
      mol_struct_title: 'Structural Explanation',
      btn_reset_camera: 'Reset Camera View',
      exp5_obj: 'Explore 3D molecular geometry and VSEPR bond angles.',
      exp5_sci: 'Valence electron pairs around the central atom arrange themselves to minimize repulsion.',
      exp5_conc: 'Lone electron pairs make H₂O bent (104.5°), whereas CO₂ stays linear (180°).',
      exp5_fact: 'Symmetric tetrahedral methane (109.5°) is nonpolar, while bent water is strongly polar.',
      exp5_edu_idle: 'Select a molecule above to inspect its 3D shape.',

      /* Exp 6 */
      exp6_sim_label: 'Visual Educational Simulation',
      exp6_full_title: 'Flame Test & Atomic Emission',
      exp6_stage_label: 'Virtual Bunsen Burner & Platinum Loop',
      fl_ion_cap: 'Metal Ion / Sample',
      fl_color_cap: 'Flame Color',
      fl_wave_cap: 'Dominant Wavelength',
      fl_select_title: 'Select Salt Sample for Flame Test',
      fl_select_hint: 'Pick a metal salt to observe its characteristic flame color.',
      fl_sample_Li: 'Lithium Chloride (Li⁺)',
      fl_sample_Na: 'Sodium Chloride (Na⁺)',
      fl_sample_K: 'Potassium Chloride (K⁺)',
      fl_sample_Ca: 'Calcium Chloride (Ca²⁺)',
      fl_sample_Cu: 'Copper(II) Sulfate (Cu²⁺)',
      fl_sample_B: 'Boric Acid (B)',
      fl_explain_title: 'Quantum Emission Explanation',
      fl_reset_btn: 'Clean Wire (Pure Blue Flame)',
      exp6_obj: 'Identify metal cations by their characteristic flame color and emission wavelength.',
      exp6_sci: 'Flame heat excites electrons; dropping back to lower levels emits specific photon wavelengths.',
      exp6_conc: 'Each element’s flame color serves as an atomic fingerprint.',
      exp6_fact: 'Firework colors come from the same emission physics—red from lithium, yellow from sodium, and green-blue from copper.',

      /* Modals & Toasts */
      btn_close_notes: 'Close Notes',
      toast_select_el_title: 'Select Elements',
      toast_select_el_msg: 'Pick 1 to 4 elements from the periodic table first.',
      aria_open_menu: 'Open menu',
      aria_close_menu: 'Close menu',
      aria_zoom_out: 'Zoom out',
      aria_zoom_in: 'Zoom in',
      aria_close_modal: 'Close modal',

      /* Equation Balancer */
      eqb_sim_label: 'Law of Conservation of Mass',
      eqb_full_title: 'Chemical Equation Balancer',
      eqb_reactants_side: 'Reactants (Left)',
      eqb_products_side: 'Products (Right)',
      eqb_col_el: 'Element',
      eqb_col_left: 'Left',
      eqb_col_ratio: 'Atom Balance',
      eqb_col_right: 'Right',
      eqb_col_state: 'Status',
      eqb_hint_title: 'Balancing Hint',
      eqb_select_title: 'Choose Practice Equation',
      eqb_select_hint: 'Adjust the coefficients until every element has equal atoms on both sides.',
      eqb_custom_label: 'Or enter a custom equation:',
      eqb_load_btn: 'Load',
      eqb_custom_hint: 'Example: H2 + O2 -> H2O or Ca(OH)2 + HCl -> CaCl2 + H2O',
      eqb_btn_check: 'Check Balance',
      eqb_btn_hint: 'Hint',
      eqb_btn_auto: 'Auto-Balance',
      eqb_btn_reset: 'Reset Coefficients',
      eqb_status_balanced: 'Balanced ✓',
      eqb_status_unbalanced: 'Unbalanced',
      eqb_obj: 'Practice setting stoichiometric coefficients to satisfy conservation of mass.',
      eqb_sci: 'Atoms are neither created nor destroyed in a chemical reaction, so every element count must match on both sides.',
      eqb_conc: 'Only coefficients in front of formulas may change; chemical subscripts define the substance itself.',
      eqb_fact: 'Solving a homogeneous linear system finds the smallest whole-number coefficients for any valid reaction.',

      /* Endo / Exo */
      ee_sim_label: 'Enthalpy (ΔH) & Temperature Shift',
      ee_full_title: 'Exothermic & Endothermic Simulator',
      ee_stage_label: 'Calorimeter & Potential Energy Profile',
      ee_temp_cap: 'Solution Temp (T)',
      ee_dh_cap: 'Enthalpy Change (ΔH)',
      ee_heat_flow_cap: 'Heat Flow',
      ee_select_title: 'Select Thermal Reaction',
      ee_select_hint: 'Choose a reaction to observe heat transfer direction and enthalpy profile.',
      ee_init_temp_label: 'Initial Ambient Temp',
      ee_amount_label: 'Reactant Amount',
      ee_energy_explain_title: 'Energy & Bond Analysis',
      ee_type_exo: 'Exothermic',
      ee_type_endo: 'Endothermic',
      ee_flow_exo: 'Out to surroundings (T ↑)',
      ee_flow_endo: 'In from surroundings (T ↓)',
      ee_obj: 'Compare heat flow, temperature change, and enthalpy diagrams in exothermic and endothermic processes.',
      ee_sci: 'When bond-forming releases more energy than bond-breaking absorbs, ΔH < 0 (exothermic). Otherwise ΔH > 0 (endothermic).',
      ee_conc: 'Products lie lower in energy than reactants for exothermic reactions and higher for endothermic ones.',
      ee_fact: 'Instant cold packs rely on the endothermic dissolution of ammonium nitrate in water.',

      /* Temp & Rate */
      tr_sim_label: 'Collision Theory & Arrhenius Model',
      tr_full_title: 'Effect of Temperature on Reaction Rate',
      tr_stage_label: 'Particle Collision Chamber (A + B → C)',
      tr_part_a: 'Reactant A',
      tr_part_b: 'Reactant B',
      tr_part_c: 'Product C',
      tr_controls_title: 'Temperature & Collision Controls',
      tr_controls_hint: 'Adjust temperature to observe particle speed and effective collision frequency.',
      tr_temp_label: 'Chamber Temperature',
      tr_preset_cold: 'Cold (15°C)',
      tr_preset_room: 'Room (25°C)',
      tr_preset_warm: 'Warm (55°C)',
      tr_preset_hot: 'Hot (85°C)',
      tr_eff_cap: 'Effective Collisions',
      tr_total_cap: 'Total Collisions',
      tr_ke_cap: 'Relative Kinetic Energy',
      tr_progress_cap: 'Conversion Progress',
      tr_ref_toggle_on: '25°C Reference Curve: On',
      tr_ref_toggle_off: '25°C Reference Curve: Off',
      tr_ref_toggle: '25°C Reference Curve: On',
      tr_explain_title: 'Collision Analysis',
      btn_start_sim: 'Start Simulation',
      btn_pause_sim: 'Pause',
      tr_obj: 'Understand how temperature affects kinetic energy, collision frequency, and reaction rate.',
      tr_sci: 'Higher temperature raises particle speed and exponentially increases the fraction of collisions exceeding activation energy (Ea).',
      tr_conc: 'Only collisions with sufficient energy and proper orientation produce product molecules.',
      tr_fact: 'Many chemical reactions roughly double in rate for every 10°C increase in temperature.',

      /* Rate Factors */
      rf_sim_label: 'Concentration · Surface Area · Temp · Catalyst',
      rf_full_title: 'Factors Affecting Reaction Rate',
      rf_stage_label: 'Reaction Vessel & CO₂ Gas Syringe',
      rf_tab_rate: 'Gas Volume vs Time',
      rf_tab_ea: 'Energy Profile (Ea)',
      rf_model_rx_cap: 'Model Lab Reaction',
      rf_controls_title: 'Reaction Variables',
      rf_controls_hint: 'Modify any variable to compare against the dashed baseline curve.',
      rf_f_conc: 'Concentration',
      rf_f_surface: 'Surface Area',
      rf_f_temp: 'Temperature',
      rf_f_catalyst: 'Catalyst',
      rf_conc_label: 'Acid Concentration (HCl)',
      rf_surface_label: 'Solid Surface Area (CaCO₃)',
      rf_surf_chunk: 'Large Chunk',
      rf_surf_crushed: 'Crushed',
      rf_surf_powder: 'Fine Powder',
      rf_temp_label: 'Solution Temperature',
      rf_cat_label: 'Suitable Catalyst',
      rf_cat_sub: 'Lowers Activation Energy (Ea)',
      rf_cat_on: 'Active',
      rf_cat_off: 'Inactive',
      rf_rate_cap: 'Relative Rate',
      rf_vol_cap: 'CO₂ Produced',
      rf_time_cap: 'Est. Completion',
      rf_ea_cap: 'Activation Energy',
      rf_explain_title: 'Effect of Selected Factor',
      rf_btn_reset: 'Reset to Baseline',
      rf_obj: 'Compare the four main factors affecting reaction rate: concentration, surface area, temperature, and catalysts.',
      rf_sci: 'Concentration and surface area increase collision frequency, temperature raises kinetic energy, and catalysts provide a lower-Ea pathway.',
      rf_conc: 'With the same limiting reactant amount, these factors change how fast equilibrium or completion is reached—not final yield.',
      rf_fact: 'Enzymes are biological catalysts that accelerate essential reactions in living cells by millions of times.'
    }
  };

  function t(key) {
    const lang = state.lang === 'en' ? 'en' : 'fa';
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function getExpName(id) {
    const map = {
      'acid-base': 'exp_name_acid_base',
      'element-combiner': 'exp_name_element_combiner',
      'reaction-observer': 'exp_name_reaction_observer',
      'water-electrolysis': 'exp_name_water_electrolysis',
      'molecule-builder': 'exp_name_molecule_builder',
      'flame-test': 'exp_name_flame_test',
      'equation-balancer': 'exp_name_equation_balancer',
      'endo-exo': 'exp_name_endo_exo',
      'temp-rate': 'exp_name_temp_rate',
      'rate-factors': 'exp_name_rate_factors'
    };
    return t(map[id] || id);
  }

  /* ---------------------------------------------------------
     IN-MEMORY UI STATE (Zero Progress Tracking or Storage)
     --------------------------------------------------------- */
  const state = {
    lang: 'fa',
    soundEnabled: false
  };

  let currentView = 'dashboard';
  let activeModalKey = null;

  /* ---------------------------------------------------------
     WEB AUDIO SYNTHESIZER (Disabled by default)
     --------------------------------------------------------- */
  let audioCtx = null;

  function playTone(type) {
    if (!state.soundEnabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === 'click') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(680, now + 0.06);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (type === 'drop') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(420, now);
        osc.frequency.exponentialRampToValueAtTime(790, now + 0.12);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (type === 'complete') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.09);
        osc.frequency.setValueAtTime(783.99, now + 0.18);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
        osc.start(now);
        osc.stop(now + 0.38);
      }
    } catch {
      // Ignore Web Audio failures gracefully
    }
  }

  function updateSoundUI() {
    document.querySelectorAll('.sound-toggle-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(state.soundEnabled));
      btn.title = state.soundEnabled ? t('sound_title_on') : t('sound_title_off');
      const offIcon = btn.querySelector('.sound-icon-off');
      const onIcon = btn.querySelector('.sound-icon-on');
      const label = btn.querySelector('.sound-label-text');
      if (offIcon && onIcon) {
        offIcon.classList.toggle('hidden', state.soundEnabled);
        onIcon.classList.toggle('hidden', !state.soundEnabled);
      }
      if (label) {
        label.textContent = state.soundEnabled ? t('sound_on') : t('sound_off');
      }
    });
  }

  function updateLangUI() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'fa' ? 'rtl' : 'ltr';
    document.title = t('page_title');

    document.querySelectorAll('.lang-toggle-btn').forEach((btn) => {
      const isCompact = btn.closest('.mobile-header') !== null;
      btn.textContent = isCompact ? t('lang_btn_mobile') : t('lang_btn_label');
      btn.setAttribute('aria-label', t('lang_btn_aria'));
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (key) el.setAttribute('aria-label', t(key));
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });
  }

  function setupHiDpiCanvas(canvas, logicalW, logicalH) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(logicalW * dpr);
    const targetH = Math.round(logicalH * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  function drawRoundRect(ctx, x, y, w, h, radii) {
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, w, h, radii);
      return;
    }
    const r = Array.isArray(radii) ? radii : [radii, radii, radii, radii];
    const [tl, tr, br, bl] = [r[0] || 0, r[1] || 0, r[2] || 0, r[3] || 0];
    ctx.moveTo(x + tl, y);
    ctx.lineTo(x + w - tr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + tr);
    ctx.lineTo(x + w, y + h - br);
    ctx.quadraticCurveTo(x + w, y + h, x + w - br, y + h);
    ctx.lineTo(x + bl, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - bl);
    ctx.lineTo(x, y + tl);
    ctx.quadraticCurveTo(x, y, x + tl, y);
  }

  /* ---------------------------------------------------------
     TOAST NOTIFICATIONS
     --------------------------------------------------------- */
  function showToast(title, message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    const strong = document.createElement('strong');
    strong.textContent = title;
    const span = document.createElement('span');
    span.textContent = message;
    toast.appendChild(strong);
    toast.appendChild(span);
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 200ms, transform 200ms';
      setTimeout(() => toast.remove(), 220);
    }, 3600);
  }

  /* ---------------------------------------------------------
     NAVIGATION & DRAWER
     --------------------------------------------------------- */
  function updateTopStatusLabel() {
    const statusLabel = document.getElementById('lab-status-indicator');
    if (!statusLabel) return;
    statusLabel.textContent =
      currentView === 'dashboard'
        ? t('status_ready')
        : `${t('status_active_prefix')}${getExpName(currentView)}`;
  }

  function pauseInactiveSimulations(nextViewId) {
    if (nextViewId !== 'reaction-observer' && rxRunning) {
      rxRunning = false;
      if (rxRafId) {
        cancelAnimationFrame(rxRafId);
        rxRafId = null;
      }
      const rxStart = document.getElementById('rx-start-btn');
      if (rxStart && rxProgress < 1) rxStart.disabled = false;
      updateReactionTextUI();
    }
    if (nextViewId !== 'water-electrolysis' && elxRunning) {
      elxRunning = false;
      if (elxRafId) {
        cancelAnimationFrame(elxRafId);
        elxRafId = null;
      }
      updateElectrolysisUI();
    }
    if (nextViewId !== 'endo-exo' && eeRunning) {
      eeRunning = false;
      eeLastTs = 0;
      if (eeRaf) {
        cancelAnimationFrame(eeRaf);
        eeRaf = null;
      }
      updateEndoExoUI();
    }
    if (nextViewId !== 'temp-rate' && trRunning) {
      trRunning = false;
      trLastTs = 0;
      if (trRaf) {
        cancelAnimationFrame(trRaf);
        trRaf = null;
      }
      updateTempRateUI();
    }
    if (nextViewId !== 'rate-factors' && rfRunning) {
      rfRunning = false;
      rfLastTs = 0;
      if (rfRaf) {
        cancelAnimationFrame(rfRaf);
        rfRaf = null;
      }
      updateRateFactorsUI();
    }
    if (nextViewId !== 'element-combiner') {
      if (typeof closePeriodicTableModal === 'function') closePeriodicTableModal();
      if (typeof closeEcBondPopover === 'function') closeEcBondPopover();
    }
  }

  function navigateTo(viewId) {
    if (viewId !== 'dashboard' && !EXPERIMENT_IDS.includes(viewId)) {
      viewId = 'dashboard';
    }
    pauseInactiveSimulations(viewId);
    currentView = viewId;

    document.querySelectorAll('.lab-view').forEach((sec) => {
      const match = sec.id === `view-${viewId}`;
      sec.hidden = !match;
      sec.classList.toggle('active', match);
    });

    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === viewId);
    });

    updateTopStatusLabel();
    closeMobileDrawer();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (viewId === 'reaction-observer') drawReactionFrame();
    if (viewId === 'water-electrolysis') drawElectrolysisFrame();
    if (viewId === 'molecule-builder') drawMoleculeFrame();
    if (viewId === 'flame-test') drawFlameFrame(0);
    if (viewId === 'endo-exo') drawEndoExoFrame();
    if (viewId === 'temp-rate') { drawTempRateCanvas(); drawTempRateGraph(); }
    if (viewId === 'rate-factors') { drawRateFactorsCanvas(); drawRateFactorsGraph(); }
  }

  function openMobileDrawer() {
    const sidebar = document.getElementById('lab-sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const menuBtn = document.getElementById('mobile-menu-btn');
    if (sidebar) {
      sidebar.classList.add('open');
      sidebar.removeAttribute('aria-hidden');
    }
    if (backdrop) backdrop.hidden = false;
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('drawer-open');
  }

  function closeMobileDrawer() {
    const sidebar = document.getElementById('lab-sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const menuBtn = document.getElementById('mobile-menu-btn');
    if (sidebar) {
      sidebar.classList.remove('open');
      if (window.innerWidth <= 860) {
        sidebar.setAttribute('aria-hidden', 'true');
      } else {
        sidebar.removeAttribute('aria-hidden');
      }
    }
    if (backdrop) backdrop.hidden = true;
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('drawer-open');
  }

  /* ---------------------------------------------------------
     MODALS (Deep Dive Lab Notes & Reset Confirmation)
     --------------------------------------------------------- */
  const LAB_NOTES = {
    fa: {
      guide: {
        title: 'راهنمای ایمنی و شبیه‌سازی آزمایشگاه',
        html: `
          <h3>به آزمایشگاه مجازی شیمی خوش آمدید</h3>
          <p>تمامی شبیه‌سازهای این برنامه به‌صورت مدل‌های آموزشی طراحی شده‌اند تا دانش‌آموزان بتوانند رفتار مولکول‌ها، استوکیومتری و پدیده‌های شیمیایی را در محیطی ایمن مشاهده کنند.</p>
          <h3>محیط آزمایش آزاد و بدون ذخیره‌سازی</h3>
          <ul>
            <li>این برنامه هیچ‌گونه پیشرفت، گزارش یا داده‌ای را ذخیره نمی‌کند؛ هر بار که صفحه را رفرش کنید آزمایشگاه به‌طور کامل آماده بازدیدکننده بعدی است.</li>
            <li>برنامه کاملاً آفلاین است و به اینترنت، حساب کاربری یا سرور نیازی ندارد.</li>
            <li>در صورت تمایل می‌توانید جلوه‌های صوتی ظریف را از منو فعال یا خاموش کنید.</li>
          </ul>
          <h3>توضیح ایمنی</h3>
          <p>این شبیه‌سازها مفاهیم شیمی را به‌صورت بصری نمایش می‌دهند و دستورالعمل عملی برای کار با مواد شیمیایی واقعی یا خطرناک ارائه نمی‌کنند.</p>
        `
      },
      'acid-base': {
        title: 'جزوه علمی: اسیدها، بازها و شناساگرها',
        html: `
          <h3>درک مقیاس pH</h3>
          <p>مقیاس pH غلظت یون‌های هیدروژن (<span class="ltr-isolate">H⁺</span>) در محلول آبی را می‌سنجد: <strong class="ltr-isolate">pH = −log₁₀[H⁺]</strong>. مقادیر کمتر از ۷ اسیدی، دقیقاً ۷ خنثی و بیشتر از ۷ بازی (قلیایی) هستند.</p>
          <h3>شناساگرها چگونه عمل می‌کنند؟</h3>
          <ul>
            <li><strong>شناساگر عمومی:</strong> ترکیبی از چند رنگینه است که به‌تدریج از قرمز (اسید قوی) به نارنجی/زرد (اسید ضعیف)، سبز (خنثی)، آبی (باز ضعیف) و بنفش (باز قوی) تغییر رنگ می‌دهد.</li>
            <li><strong>کاغذ تورنسل:</strong> در محیط اسیدی قرمز مرجانی و در محیط بازی آبی می‌شود.</li>
            <li><strong>فنل‌فتالئین:</strong> در محیط اسیدی و خنثی بی‌رنگ است و در pH بالاتر از ۸٫۲ به رنگ صورتی-ارغوانی درمی‌آید.</li>
          </ul>
        `
      },
      'element-combiner': {
        title: 'جزوه علمی: روندهای تناوبی و پیوند شیمیایی',
        html: `
          <h3>چرا عناصر با هم ترکیب می‌شوند؟</h3>
          <p>اتم‌ها تمایل دارند با گرفتن، از دست دادن یا به اشتراک گذاشتن الکترون‌های ظرفیت، به آرایش الکترونی پایدار گازهای نجیب دست یابند.</p>
          <h3>انواع پیوندهای بررسی‌شده</h3>
          <ul>
            <li><strong>پیوند کووالانسی:</strong> نافلزها جفت الکترون به اشتراک می‌گذارند (مانند H₂O، CO₂، CH₄، NH₃).</li>
            <li><strong>پیوند یونی:</strong> فلزها به نافلزها الکترون منتقل می‌کنند و یون‌های مثبت و منفی با جاذبه الکترواستاتیک در کنار هم قرار می‌گیرند (مانند NaCl و MgO).</li>
            <li><strong>چرا برخی ترکیب‌ها پایدار نیستند؟</strong> گازهای نجیب لایه ظرفیت کامل دارند و واکنش نمی‌دهند؛ همچنین دو فلز به تنهایی ترکیب مولکولی ساده نمی‌سازند.</li>
          </ul>
        `
      },
      'reaction-observer': {
        title: 'جزوه علمی: نشانه‌های واکنش شیمیایی',
        html: `
          <h3>تشخیص تغییر شیمیایی</h3>
          <p>برخلاف تغییرات فیزیکی (مانند ذوب شدن یخ)، در واکنش‌های شیمیایی اتم‌ها بازآرایی می‌شوند و مواد کاملاً جدیدی می‌سازند.</p>
          <ul>
            <li><strong>آزاد شدن گاز:</strong> خروج حباب‌های گاز درون مایع بدون حرارت دادن (تولید CO₂ در واکنش سرکه و جوش شیرین).</li>
            <li><strong>تغییر رنگ:</strong> جذب طول‌موج‌های متفاوت نور توسط مولکول‌های جدید (تغییر رنگ شناساگر یا جابه‌جایی یون فلز واسطه).</li>
            <li><strong>تشکیل رسوب:</strong> واکنش دو محلول شفاف که به تشکیل جامد نامحلول (CaCO₃) و ته‌نشینی آن می‌انجامد.</li>
          </ul>
        `
      },
      'water-electrolysis': {
        title: 'جزوه علمی: الکترولیز و استوکیومتری',
        html: `
          <h3>تجزیه آب با جریان الکتریکی</h3>
          <p>مولکول آب بسیار پایدار است و شکستن پیوندهای O–H آن نیازمند انرژی خارجی مانند جریان مستقیم برق (DC) است.</p>
          <ul>
            <li><strong>کاتد (−):</strong> الکترون‌ها وارد آب شده و گاز هیدروژن (H₂) آزاد می‌کنند.</li>
            <li><strong>آند (+):</strong> الکترون‌ها از مولکول آب گرفته شده و گاز اکسیژن (O₂) تولید می‌شود.</li>
            <li><strong>نسبت ۲ به ۱:</strong> از آنجا که هر مولکول H₂O دو اتم هیدروژن به ازای یک اتم اکسیژن دارد، حجم گاز H₂ همواره دو برابر O₂ است.</li>
          </ul>
        `
      },
      'molecule-builder': {
        title: 'جزوه علمی: هندسه سه‌بعدی مولکول (VSEPR)',
        html: `
          <h3>نظریه دافعه جفت الکترون‌های لایه ظرفیت</h3>
          <p>جفت الکترون‌های اطراف اتم مرکزی بار منفی دارند و تا جای ممکن در فضای سه‌بعدی از یکدیگر فاصله می‌گیرند.</p>
          <ul>
            <li><strong>خطی (۱۸۰°):</strong> کربن دی‌اکسید (CO₂) دو پیوند دوگانه در دو سوی مخالف کربن دارد.</li>
            <li><strong>خمیده (۱۰۴٫۵°):</strong> آب (H₂O) دو جفت الکترون ناپیوندی روی اکسیژن دارد که پیوندهای O–H را به پایین فشار می‌دهند.</li>
            <li><strong>هرمی مثلثی (۱۰۷°):</strong> آمونیاک (NH₃) یک جفت ناپیوندی در بالای نیتروژن دارد.</li>
            <li><strong>چهاروجهی (۱۰۹٫۵°):</strong> متان (CH₄) چهار پیوند یکسان C–H را به‌طور متقارن در فضا پخش می‌کند.</li>
          </ul>
        `
      },
      'flame-test': {
        title: 'جزوه علمی: آزمون شعله و طیف نشری اتمی',
        html: `
          <h3>چرا نمک‌های فلزی رنگ شعله را تغییر می‌دهند؟</h3>
          <p>در دمای بالای شعله بونزن، الکترون‌های ظرفیت کاتیون‌های فلزی با جذب انرژی حرارتی به ترازهای انرژی بالاتر (حالت برانگیخته) می‌پرند.</p>
          <ul>
            <li><strong>بازگشت و گسیل فوتون:</strong> الکترون در حالت برانگیخته ناپایدار است و با بازگشت به تراز پایه، فوتون نوری با انرژی دقیقاً برابر اختلاف دو تراز آزاد می‌کند.</li>
            <li><strong>اثر انگشت عنصری:</strong> لیتیم قرمز زرشکی، سدیم زرد طلایی، پتاسیم بنفش کمرنگ و مس آبی-سبز ایجاد می‌کنند.</li>
          </ul>
        `
      },
      'equation-balancer': {
        title: 'جزوه علمی: موازنه معادله‌های شیمیایی و پایستگی جرم',
        html: `
          <h3>قانون پایستگی جرم لاووازیه</h3>
          <p>در یک واکنش شیمیایی بسته، جرم کل فرآورده‌ها دقیقاً برابر جرم کل واکنش‌دهنده‌هاست؛ یعنی هیچ اتمی نابود یا خودبه‌خود ساخته نمی‌شود.</p>
          <h3>راهبرد گام‌به‌گام موازنه</h3>
          <ul>
            <li><strong>از پیچیده‌ترین ترکیب شروع کنید:</strong> معمولاً عنصرهایی که تنها در یک ترکیب در هر طرف حضور دارند را اول موازنه کنید.</li>
            <li><strong>اکسیژن و هیدروژن را آخر بگذارید:</strong> چون در چندین ترکیب ظاهر می‌شوند، پس از تثبیت فلزات و نافلزات دیگر به‌سادگی تنظیم می‌شوند.</li>
            <li><strong>هرگز زیروندها را تغییر ندهید:</strong> تغییر <span class="ltr-isolate">H₂O</span> به <span class="ltr-isolate">H₂O₂</span> ماهیت شیمیایی ماده را عوض می‌کند.</li>
          </ul>
        `
      },
      'endo-exo': {
        title: 'جزوه علمی: واکنش‌های گرماده و گرماگیر',
        html: `
          <h3>آنتالپی و انرژی پیوندها</h3>
          <p>شکستن پیوندهای شیمیایی همواره نیازمند جذب انرژی است و تشکیل پیوندهای جدید همواره انرژی آزاد می‌کند.</p>
          <ul>
            <li><strong>واکنش گرماده (<span class="ltr-isolate">ΔH &lt; 0</span>):</strong> انرژی آزادشده در تشکیل فرآورده‌ها بیشتر است و مازاد آن به شکل گرما به محیط داده می‌شود (دماسنج بالا می‌رود).</li>
            <li><strong>واکنش گرماگیر (<span class="ltr-isolate">ΔH &gt; 0</span>):</strong> انرژی بیشتری برای شکستن پیوندها جذب می‌شود و دمای محیط اطراف افت می‌کند.</li>
          </ul>
        `
      },
      'temp-rate': {
        title: 'جزوه علمی: تأثیر دما و نظریه برخورد',
        html: `
          <h3>چرا دما سرعت را به‌شدت تغییر می‌دهد؟</h3>
          <p>بر اساس نظریه برخورد، دو شرط لازم برای انجام واکنش عبارت‌اند از: انرژی برخورد حداقل برابر انرژی فعال‌سازی (<span class="ltr-isolate">Eₐ</span>) و جهت‌گیری فضایی مناسب.</p>
          <ul>
            <li>افزایش دما سرعت میانگین ذرات را بالا می‌برد و شمار برخوردها در واحد زمان افزایش می‌یابد.</li>
            <li>اثر مهم‌تر، رشد نمایی درصد ذراتی است که انرژی جنبشی آن‌ها از سد <span class="ltr-isolate">Eₐ</span> عبور می‌کند (رابطه آرنیوس).</li>
          </ul>
        `
      },
      'rate-factors': {
        title: 'جزوه علمی: عوامل مؤثر بر سرعت واکنش‌های شیمیایی',
        html: `
          <h3>چهار عامل کلیدی سینتیک</h3>
          <ul>
            <li><strong>غلظت:</strong> افزایش تعداد ذرات در واحد حجم احتمال برخورد مؤثر را بالا می‌برد.</li>
            <li><strong>سطح تماس:</strong> خرد کردن یا پودر کردن ماده جامد سطح برخورد با واکنش‌دهنده مایع یا گاز را چندین برابر می‌کند.</li>
            <li><strong>دما:</strong> هم فرکانس برخوردها و هم سهم برخوردهای پرانرژی را افزایش می‌دهد.</li>
            <li><strong>کاتالیزور:</strong> بدون آنکه خود مصرف شود، مسیر جایگزینی با انرژی فعال‌سازی (<span class="ltr-isolate">Eₐ</span>) کمتر فراهم می‌کند.</li>
          </ul>
        `
      }
    },
    en: {
      guide: {
        title: 'Laboratory Safety & Simulation Guide',
        html: `
          <h3>Welcome to Virtual Chem Lab</h3>
          <p>Every simulation in this application is an educational model designed to help students visualize molecular behavior, chemical stoichiometry, and laboratory observation safely.</p>
          <h3>Stateless Interactive Sandbox</h3>
          <ul>
            <li>No user progress, logs, or data are saved—refreshing the page immediately provides a clean laboratory bench for the next visitor.</li>
            <li>You do not need an internet connection, account, or external server—everything runs locally.</li>
            <li>Toggle subtle audio feedback anytime using the Sound Effects button in the navigation panel.</li>
          </ul>
          <h3>Safety Disclaimer</h3>
          <p>These simulations illustrate high-school chemistry concepts visually and do not provide instructions for handling hazardous chemicals in real life.</p>
        `
      },
      'acid-base': {
        title: 'Lab Notes: Acids, Bases & Indicators',
        html: `
          <h3>Understanding the pH Scale</h3>
          <p>The pH scale measures the concentration of hydrogen ions (H⁺) in an aqueous solution: <strong>pH = −log₁₀[H⁺]</strong>. Values below 7 are acidic, 7 is neutral, and values above 7 are basic (alkaline).</p>
          <h3>How Indicators Work</h3>
          <ul>
            <li><strong>Universal Indicator:</strong> A blend of dyes that shifts smoothly across red (strong acid), orange/yellow (weak acid), green (neutral), blue (weak base), and violet (strong base).</li>
            <li><strong>Litmus Paper:</strong> Turns coral-red in acidic solutions and blue in basic solutions.</li>
            <li><strong>Phenolphthalein:</strong> Remains clear/colorless in acidic and neutral solutions, turning bright pink-magenta above pH 8.2.</li>
          </ul>
        `
      },
      'element-combiner': {
        title: 'Lab Notes: Periodic Trends & Chemical Bonding',
        html: `
          <h3>Why Do Elements Combine?</h3>
          <p>Atoms tend to gain, lose, or share valence electrons so their outermost shell resembles the stable electron configuration of a noble gas.</p>
          <h3>Types of Bonds Explored</h3>
          <ul>
            <li><strong>Covalent Bonding:</strong> Nonmetals share electron pairs (e.g., H₂O, CO₂, CH₄, NH₃).</li>
            <li><strong>Ionic Bonding:</strong> Metals transfer electrons to nonmetals, creating positively and negatively charged ions held together by electrostatic attraction (e.g., NaCl, MgO).</li>
            <li><strong>Why Some Combinations Do Not Form Compounds:</strong> Noble gases already have full outer shells, and two metals do not typically form simple molecular compounds together.</li>
          </ul>
        `
      },
      'reaction-observer': {
        title: 'Lab Notes: Signs of a Chemical Reaction',
        html: `
          <h3>Recognizing Chemical Change</h3>
          <p>Unlike physical changes (such as melting ice), chemical reactions rearrange atoms into entirely new substances.</p>
          <ul>
            <li><strong>Gas Evolution:</strong> Bubbles forming inside a liquid without heating (CO₂ in vinegar + baking soda).</li>
            <li><strong>Color Change:</strong> New molecules absorb different wavelengths of light (indicator titration or transition-metal ion exchange).</li>
            <li><strong>Precipitation:</strong> Two clear aqueous solutions react to form an insoluble solid (CaCO₃) that clouds the liquid and settles to the bottom.</li>
          </ul>
        `
      },
      'water-electrolysis': {
        title: 'Lab Notes: Electrolysis & Stoichiometry',
        html: `
          <h3>Splitting Water with Electricity</h3>
          <p>Water is chemically very stable, so breaking its O–H bonds requires an external energy source such as direct electric current.</p>
          <ul>
            <li><strong>Cathode (−):</strong> Electrons enter the water, reducing hydrogen into H₂ gas bubbles.</li>
            <li><strong>Anode (+):</strong> Electrons are drawn out of water molecules, releasing O₂ gas bubbles.</li>
            <li><strong>2:1 Ratio:</strong> Because every H₂O molecule yields twice as many H atoms as O atoms, twice as many moles—and twice the gas volume—of H₂ form compared to O₂.</li>
          </ul>
        `
      },
      'molecule-builder': {
        title: 'Lab Notes: 3D Molecular Geometry (VSEPR)',
        html: `
          <h3>Valence Shell Electron Pair Repulsion</h3>
          <p>Electron pairs around a central atom carry negative charge and push away from one another as far as 3D geometry allows.</p>
          <ul>
            <li><strong>Linear (180°):</strong> Carbon dioxide (CO₂) has two double-bond regions on opposite sides of carbon.</li>
            <li><strong>Bent (104.5°):</strong> Water (H₂O) has two lone pairs on oxygen that push the two hydrogen atoms downward.</li>
            <li><strong>Trigonal Pyramidal (107°):</strong> Ammonia (NH₃) has one lone pair on top of nitrogen.</li>
            <li><strong>Tetrahedral (109.5°):</strong> Methane (CH₄) spreads four identical C–H bonds evenly in 3D space.</li>
          </ul>
        `
      },
      'flame-test': {
        title: 'Lab Notes: Flame Test & Atomic Emission',
        html: `
          <h3>Why Do Metal Salts Color a Flame?</h3>
          <p>Inside a hot Bunsen burner flame, thermal energy excites valence electrons in metal ions to higher energy orbitals.</p>
          <ul>
            <li><strong>Photon Emission:</strong> Excited electrons quickly fall back to lower energy states, emitting photons whose wavelength corresponds exactly to the energy gap.</li>
            <li><strong>Elemental Fingerprints:</strong> Lithium glows crimson, sodium produces bright yellow-orange (~589 nm), potassium emits pale lilac, and copper produces vivid blue-green.</li>
          </ul>
        `
      },
      'equation-balancer': {
        title: 'Lab Notes: Equation Balancing & Conservation of Mass',
        html: `
          <h3>Lavoisier's Law</h3>
          <p>In any closed chemical reaction, total mass and exact atom counts of every element are strictly conserved between reactants and products.</p>
          <h3>Step-by-Step Strategy</h3>
          <ul>
            <li><strong>Start with unique elements:</strong> Balance elements appearing in only one compound on each side first.</li>
            <li><strong>Leave H and O for last:</strong> They frequently appear in multiple species and settle naturally afterward.</li>
            <li><strong>Never edit subscripts:</strong> Changing <span class="ltr-isolate">H₂O</span> to <span class="ltr-isolate">H₂O₂</span> turns water into hydrogen peroxide.</li>
          </ul>
        `
      },
      'endo-exo': {
        title: 'Lab Notes: Exothermic & Endothermic Processes',
        html: `
          <h3>Enthalpy & Bond Energy</h3>
          <p>Breaking bonds absorbs energy, while forming new bonds releases energy.</p>
          <ul>
            <li><strong>Exothermic (<span class="ltr-isolate">ΔH &lt; 0</span>):</strong> Net energy leaves the system as heat, raising the surroundings' temperature.</li>
            <li><strong>Endothermic (<span class="ltr-isolate">ΔH &gt; 0</span>):</strong> Net energy is absorbed from the surroundings, causing temperature to drop.</li>
          </ul>
        `
      },
      'temp-rate': {
        title: 'Lab Notes: Temperature & Collision Theory',
        html: `
          <h3>Why Does Temperature Accelerate Reactions?</h3>
          <p>Effective collisions require kinetic energy at or above activation energy (<span class="ltr-isolate">Eₐ</span>) and proper molecular orientation.</p>
          <ul>
            <li>Higher temperature increases average particle speed and collision frequency.</li>
            <li>Even more importantly, it exponentially expands the fraction of particles able to clear <span class="ltr-isolate">Eₐ</span> (Arrhenius law).</li>
          </ul>
        `
      },
      'rate-factors': {
        title: 'Lab Notes: Four Factors Affecting Reaction Rate',
        html: `
          <h3>Controlling Chemical Kinetics</h3>
          <ul>
            <li><strong>Concentration:</strong> More particles per unit volume increase collision frequency.</li>
            <li><strong>Surface Area:</strong> Powdering a solid dramatically expands exposed contact area.</li>
            <li><strong>Temperature:</strong> Boosts both collision frequency and the share of energetic collisions.</li>
            <li><strong>Catalyst:</strong> Provides an alternate pathway with lower activation energy (<span class="ltr-isolate">Eₐ</span>) without being consumed.</li>
          </ul>
        `
      }
    }
  };

  function openModal(noteKey) {
    activeModalKey = noteKey || 'guide';
    const modal = document.getElementById('lab-modal');
    const title = document.getElementById('modal-title');
    const body = document.getElementById('modal-body');
    const langNotes = LAB_NOTES[state.lang] || LAB_NOTES.fa;
    const note = langNotes[activeModalKey] || langNotes.guide;
    if (!modal || !title || !body) return;
    title.textContent = note.title;
    body.innerHTML = note.html;
    modal.hidden = false;
  }

  function closeModal() {
    const modal = document.getElementById('lab-modal');
    if (modal) modal.hidden = true;
    activeModalKey = null;
  }

  /* ---------------------------------------------------------
     EXPERIMENT 1: ACID AND BASE DETECTOR
     --------------------------------------------------------- */
  const SUBSTANCES = {
    'battery-acid': {
      ph: 1.0,
      classKey: 'acidic',
      baseColor: 'rgba(203, 213, 225, 0.24)',
      universalColor: '#ef4444',
      litmusColor: '#fb7185',
      phenolColor: 'rgba(203, 213, 225, 0.24)',
      bubbles: true,
      fa: {
        name: 'اسید سولفوریک رقیق (شبیه‌سازی)',
        category: 'اسیدی',
        explanation: 'محلول بشدت اسیدی با غلظت بسیار بالای یون هیدروژن (H⁺). شناساگر عمومی را به قرمز روشن تغییر می‌دهد.'
      },
      en: {
        name: 'Dilute Sulfuric Acid (Simulated)',
        category: 'Acidic',
        explanation: 'Strongly acidic solution with a very high concentration of hydrogen ions (H⁺). Universal indicator turns bright red.'
      }
    },
    'lemon-juice': {
      ph: 2.2,
      classKey: 'acidic',
      baseColor: 'rgba(254, 240, 138, 0.34)',
      universalColor: '#f97316',
      litmusColor: '#fb7185',
      phenolColor: 'rgba(254, 240, 138, 0.34)',
      bubbles: false,
      fa: {
        name: 'آب لیمو',
        category: 'اسیدی',
        explanation: 'حاوی سیتریک اسید است که طعم ترش مرکبات را ایجاد می‌کند و شناساگر عمومی را نارنجی-قرمز می‌نماید.'
      },
      en: {
        name: 'Lemon Juice',
        category: 'Acidic',
        explanation: 'Contains citric acid, which gives citrus fruit its sour taste and shifts universal indicator to vibrant orange-red.'
      }
    },
    vinegar: {
      ph: 2.9,
      classKey: 'acidic',
      baseColor: 'rgba(203, 213, 225, 0.24)',
      universalColor: '#fb923c',
      litmusColor: '#fb7185',
      phenolColor: 'rgba(203, 213, 225, 0.24)',
      bubbles: false,
      fa: {
        name: 'سرکه سفید',
        category: 'اسیدی',
        explanation: 'محلول آبی حدود ۵٪ استیک اسید (CH₃COOH) که به‌طور جزئی در آب یونیزه می‌شود و pH نزدیک به ۲٫۹ دارد.'
      },
      en: {
        name: 'White Vinegar',
        category: 'Acidic',
        explanation: 'An aqueous solution of ~5% acetic acid (CH₃COOH). It partially ionizes in water, giving an acidic pH near 2.9.'
      }
    },
    coffee: {
      ph: 5.0,
      classKey: 'acidic',
      baseColor: 'rgba(146, 84, 46, 0.68)',
      universalColor: '#eab308',
      litmusColor: '#fda4af',
      phenolColor: 'rgba(146, 84, 46, 0.68)',
      bubbles: false,
      fa: {
        name: 'قهوه سیاه',
        category: 'اسیدی',
        explanation: 'به دلیل وجود اسیدهای آلی طبیعی و کلروژنیک اسید در دانه‌های برشته‌شده قهوه، کمی اسیدی است.'
      },
      en: {
        name: 'Black Coffee',
        category: 'Acidic',
        explanation: 'Mildly acidic due to natural chlorogenic and organic acids extracted from roasted coffee beans.'
      }
    },
    milk: {
      ph: 6.6,
      classKey: 'acidic',
      baseColor: 'rgba(241, 245, 249, 0.72)',
      universalColor: '#84cc16',
      litmusColor: '#fda4af',
      phenolColor: 'rgba(241, 245, 249, 0.72)',
      bubbles: false,
      fa: {
        name: 'شیر تازه',
        category: 'اسیدی ملایم',
        explanation: 'شیر تازه به دلیل وجود مقادیر جزئی اسید لاکتیک و کازئین، اندکی اسیدی (pH ≈ ۶٫۶) است.'
      },
      en: {
        name: 'Fresh Milk',
        category: 'Slightly Acidic',
        explanation: 'Fresh milk is very slightly acidic (pH ≈ 6.6) because of trace lactic acid and dissolved casein proteins.'
      }
    },
    'pure-water': {
      ph: 7.0,
      classKey: 'neutral',
      baseColor: 'rgba(186, 230, 253, 0.24)',
      universalColor: '#10b981',
      litmusColor: '#a78bfa',
      phenolColor: 'rgba(186, 230, 253, 0.24)',
      bubbles: false,
      fa: {
        name: 'آب خالص مقطر',
        category: 'خنثی',
        explanation: 'در آب خالص غلظت یون‌های H⁺ و OH⁻ برابر است (۱۰⁻⁷ مول بر لیتر) و دقیقاً در pH=7.0 خنثی محسوب می‌شود.'
      },
      en: {
        name: 'Pure Distilled Water',
        category: 'Neutral',
        explanation: 'Pure water has equal concentrations of H⁺ and OH⁻ ions (10⁻⁷ mol/L each), making it strictly neutral at pH 7.0.'
      }
    },
    seawater: {
      ph: 8.1,
      classKey: 'basic',
      baseColor: 'rgba(186, 230, 253, 0.30)',
      universalColor: '#06b6d4',
      litmusColor: '#38bdf8',
      phenolColor: 'rgba(186, 230, 253, 0.30)',
      bubbles: false,
      fa: {
        name: 'آب دریا',
        category: 'بازی',
        explanation: 'یون‌های محلول کربنات و بی‌کربنات آب دریا را اندکی بازی کرده و pH آن را حدود ۸٫۱ نگه می‌دارند.'
      },
      en: {
        name: 'Seawater',
        category: 'Basic',
        explanation: 'Dissolved carbonate and bicarbonate ions buffer ocean water slightly above neutral at roughly pH 8.1.'
      }
    },
    'baking-soda': {
      ph: 8.5,
      classKey: 'basic',
      baseColor: 'rgba(203, 213, 225, 0.25)',
      universalColor: '#3b82f6',
      litmusColor: '#38bdf8',
      phenolColor: '#f472b6',
      bubbles: false,
      fa: {
        name: 'محلول جوش شیرین',
        category: 'بازی',
        explanation: 'سدیم بی‌کربنات (NaHCO₃) با آب واکنش جزئی داده و یون هیدروکسید (OH⁻) تولید می‌کند و شناساگر عمومی را آبی می‌کند.'
      },
      en: {
        name: 'Baking Soda Solution',
        category: 'Basic',
        explanation: 'Sodium bicarbonate (NaHCO₃) reacts slightly with water to form hydroxide ions (OH⁻), turning universal indicator blue.'
      }
    },
    ammonia: {
      ph: 11.5,
      classKey: 'basic',
      baseColor: 'rgba(203, 213, 225, 0.24)',
      universalColor: '#8b5cf6',
      litmusColor: '#60a5fa',
      phenolColor: '#ec4899',
      bubbles: false,
      fa: {
        name: 'محلول آمونیاک (شبیه‌سازی)',
        category: 'بازی',
        explanation: 'آمونیاک (NH₃) از آب پروتون می‌گیرد و با تولید یون هیدروکسید، محلولی قویاً بازی با pH حدود ۱۱٫۵ می‌سازد.'
      },
      en: {
        name: 'Ammonia Solution (Simulated)',
        category: 'Basic',
        explanation: 'Ammonia (NH₃) accepts protons from water to produce hydroxide ions, creating a strongly basic solution near pH 11.5.'
      }
    },
    bleach: {
      ph: 12.5,
      classKey: 'basic',
      baseColor: 'rgba(241, 245, 249, 0.26)',
      universalColor: '#7c3aed',
      litmusColor: '#3b82f6',
      phenolColor: '#db2777',
      bubbles: false,
      fa: {
        name: 'سفیدکننده رقیق (شبیه‌سازی)',
        category: 'بازی قوی',
        explanation: 'محلول سدیم هیپوکلریت (NaClO) دارای خاصیت قلیایی قوی است و شناساگر عمومی را به بنفش تیره تغییر می‌دهد.'
      },
      en: {
        name: 'Dilute Bleach (Simulated)',
        category: 'Strongly Basic',
        explanation: 'Sodium hypochlorite solution (NaClO) is strongly alkaline (pH ≈ 12.5), shifting universal indicator to deep violet.'
      }
    }
  };

  let abCurrentSubstance = null;
  let abCurrentIndicator = 'universal';
  let abDilutionStep = 0;

  function getEffectivePh(basePh, dilutionStep) {
    if (!dilutionStep) return basePh;
    const h0 = Math.pow(10, -basePh);
    const oh0 = Math.pow(10, -(14 - basePh));
    const net0 = h0 - oh0;
    const factor = Math.pow(5, dilutionStep);
    const net = net0 / factor;
    const h = (net + Math.sqrt(net * net + 4e-14)) / 2;
    return Math.max(0, Math.min(14, -Math.log10(h)));
  }

  function lerpColorHex(hexA, hexB, tRatio) {
    const a = parseInt(hexA.slice(1), 16);
    const b = parseInt(hexB.slice(1), 16);
    const r = Math.round(((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * tRatio);
    const g = Math.round(((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * tRatio);
    const bl = Math.round((a & 255) + ((b & 255) - (a & 255)) * tRatio);
    return `rgb(${r}, ${g}, ${bl})`;
  }

  function getUniversalColorAtPh(ph) {
    const stops = [
      [0.0, '#ef4444'],
      [2.2, '#f97316'],
      [4.5, '#eab308'],
      [6.4, '#84cc16'],
      [7.0, '#10b981'],
      [8.1, '#06b6d4'],
      [9.2, '#3b82f6'],
      [11.3, '#6366f1'],
      [13.0, '#7c3aed']
    ];
    if (ph <= stops[0][0]) return stops[0][1];
    for (let i = 1; i < stops.length; i++) {
      if (ph <= stops[i][0]) {
        const span = stops[i][0] - stops[i - 1][0];
        const ratio = (ph - stops[i - 1][0]) / span;
        return lerpColorHex(stops[i - 1][1], stops[i][1], ratio);
      }
    }
    return stops[stops.length - 1][1];
  }

  function getLitmusColorAtPh(ph) {
    if (ph < 4.5) return '#fb7185';
    if (ph < 6.8) return '#fda4af';
    if (ph <= 7.2) return '#a78bfa';
    if (ph < 10.5) return '#38bdf8';
    return '#3b82f6';
  }

  function getPhenolColorAtPh(ph, baseColor) {
    if (ph < 8.2) return baseColor;
    if (ph < 9.5) return '#f472b6';
    if (ph < 11.8) return '#ec4899';
    return '#db2777';
  }

  function formatIonExp(expVal) {
    const supMap = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '.': '·' };
    const str = (-expVal).toFixed(1);
    const sup = [...str].map((c) => supMap[c] || c).join('');
    return `10${sup} M`;
  }

  function getTubeLiquidTopY() {
    return abCurrentSubstance ? 138 - abDilutionStep * 14 : 246;
  }

  function triggerRipplesAtMeniscus(topY) {
    const r1 = document.getElementById('ab-ripple-1');
    const r2 = document.getElementById('ab-ripple-2');
    [r1, r2].forEach((r) => {
      if (!r) return;
      r.setAttribute('cy', String(topY));
      r.classList.remove('rippling');
      void r.offsetWidth;
      r.classList.add('rippling');
    });
  }

  function triggerDropperAnimation(dropColor, plumeColor, showPlume) {
    const dropper = document.getElementById('ab-dropper');
    const drop = document.getElementById('ab-drop');
    const plume = document.getElementById('ab-plume');
    const topY = getTubeLiquidTopY();
    if (!dropper || !drop) return;
    drop.setAttribute('fill', dropColor);
    dropper.classList.remove('dripping');
    void dropper.offsetWidth;
    dropper.classList.add('dripping');

    if (plume) {
      plume.classList.remove('blooming');
      if (showPlume) {
        plume.setAttribute('cy', String(topY + 12));
        plume.setAttribute('fill', plumeColor);
        void plume.offsetWidth;
        plume.classList.add('blooming');
      }
    }
    setTimeout(() => triggerRipplesAtMeniscus(topY), 240);
  }

  function triggerLitmusAnimation() {
    const litmusGroup = document.getElementById('ab-litmus-strip');
    if (!litmusGroup || !abCurrentSubstance) return;
    litmusGroup.classList.add('is-dipped');
    litmusGroup.classList.remove('dipping');
    void litmusGroup.offsetWidth;
    litmusGroup.classList.add('dipping');
    setTimeout(() => triggerRipplesAtMeniscus(getTubeLiquidTopY()), 220);
  }

  function triggerDilutionAnimation() {
    const stream = document.getElementById('ab-water-stream');
    const topY = getTubeLiquidTopY();
    if (stream) {
      stream.setAttribute('y2', String(topY));
      stream.classList.remove('pouring');
      void stream.offsetWidth;
      stream.classList.add('pouring');
    }
    triggerRipplesAtMeniscus(topY);
  }

  function triggerActiveIndicatorAnimation(sub, effectivePh) {
    if (!sub) return;
    if (abCurrentIndicator === 'litmus') {
      triggerLitmusAnimation();
      return;
    }
    if (abCurrentIndicator === 'universal') {
      const targetColor = abDilutionStep > 0 ? getUniversalColorAtPh(effectivePh) : sub.universalColor;
      // Universal indicator itself is emerald-green in the dropper before reacting with the sample
      triggerDropperAnimation('#10b981', targetColor, true);
      return;
    }
    // Phenolphthalein reagent in dropper is colorless; blooms pink only at pH >= 8.2
    const phenolTarget = getPhenolColorAtPh(effectivePh, sub.baseColor);
    const turnsPink = effectivePh >= 8.2;
    triggerDropperAnimation('rgba(226, 232, 240, 0.92)', phenolTarget, turnsPink);
  }

  function renderAcidBaseView() {
    const dropper = document.getElementById('ab-dropper');
    const dropperReagent = document.getElementById('ab-dropper-reagent');
    const liquidRect = document.getElementById('ab-liquid-rect');
    const meniscus = document.getElementById('ab-meniscus');
    const litmusGroup = document.getElementById('ab-litmus-strip');
    const litmusTip = document.getElementById('ab-litmus-tip');
    const litmusWickStop = document.getElementById('ab-litmus-wick-stop');
    const bubblesGroup = document.getElementById('ab-bubbles-group');
    const volumeTag = document.getElementById('ab-volume-tag');
    const phDisplay = document.getElementById('ab-ph-value');
    const pohDisplay = document.getElementById('ab-poh-value');
    const classBadge = document.getElementById('ab-classification');
    const indResultTag = document.getElementById('ab-indicator-result-tag');
    const ionH = document.getElementById('ab-ion-h');
    const ionOh = document.getElementById('ab-ion-oh');
    const ionBarH = document.getElementById('ab-ion-bar-h');
    const ionBarOh = document.getElementById('ab-ion-bar-oh');
    const scaleBar = document.getElementById('ab-scale-bar');
    const phenolThreshold = document.getElementById('ab-phenol-threshold');
    const scaleLegend = document.getElementById('ab-scale-legend');
    const marker = document.getElementById('ab-scale-marker');
    const explanation = document.getElementById('ab-explanation');
    const eduResult = document.getElementById('ab-edu-result');
    const retestBtn = document.getElementById('ab-retest-btn');
    const diluteBtn = document.getElementById('ab-dilute-btn');

    if (dropper) {
      dropper.classList.toggle('is-hidden', abCurrentIndicator === 'litmus');
    }
    if (dropperReagent) {
      dropperReagent.setAttribute(
        'fill',
        abCurrentIndicator === 'phenolphthalein' ? 'rgba(226, 232, 240, 0.42)' : '#10b981'
      );
    }
    if (scaleBar) {
      scaleBar.className = `ph-scale-bar mode-${abCurrentIndicator}`;
    }
    if (phenolThreshold) {
      phenolThreshold.hidden = abCurrentIndicator !== 'phenolphthalein';
    }
    if (scaleLegend) {
      const legendKey =
        abCurrentIndicator === 'litmus'
          ? 'ab_scale_legend_litmus'
          : abCurrentIndicator === 'phenolphthalein'
            ? 'ab_scale_legend_phenol'
            : 'ab_scale_legend_universal';
      scaleLegend.textContent = t(legendKey);
    }
    if (retestBtn) {
      retestBtn.textContent = t(abCurrentIndicator === 'litmus' ? 'ab_btn_dip' : 'ab_btn_drop');
      retestBtn.disabled = !abCurrentSubstance;
    }
    if (diluteBtn) {
      diluteBtn.disabled = !abCurrentSubstance || abDilutionStep >= 3;
    }

    if (!abCurrentSubstance) {
      if (liquidRect) {
        liquidRect.setAttribute('y', '246');
        liquidRect.setAttribute('fill', 'rgba(203, 213, 225, 0.24)');
      }
      if (meniscus) meniscus.setAttribute('cy', '246');
      if (litmusGroup) {
        litmusGroup.setAttribute('opacity', '0');
        litmusGroup.classList.remove('is-dipped');
      }
      if (bubblesGroup) bubblesGroup.setAttribute('opacity', '0');
      if (volumeTag) volumeTag.textContent = '0 mL';
      if (phDisplay) phDisplay.textContent = '--';
      if (pohDisplay) pohDisplay.textContent = 'pOH: --';
      if (classBadge) {
        classBadge.className = 'ph-class-badge';
        classBadge.textContent = t('exp1_select_sub_prompt');
      }
      if (indResultTag) indResultTag.textContent = '';
      if (ionH) ionH.textContent = '[H⁺] = --';
      if (ionOh) ionOh.textContent = '[OH⁻] = --';
      if (ionBarH) ionBarH.style.width = '50%';
      if (ionBarOh) ionBarOh.style.width = '50%';
      if (marker) marker.style.opacity = '0';
      if (explanation) explanation.textContent = t('exp1_idle_explain');
      if (eduResult) eduResult.textContent = t('exp1_edu_idle');
      return;
    }

    const sub = SUBSTANCES[abCurrentSubstance];
    if (!sub) return;
    const loc = sub[state.lang] || sub.fa;
    const effectivePh = getEffectivePh(sub.ph, abDilutionStep);
    const effectivePoh = 14 - effectivePh;
    const effectiveClass = effectivePh < 6.95 ? 'acidic' : effectivePh > 7.05 ? 'basic' : 'neutral';
    const topY = getTubeLiquidTopY();
    const volMl = 20 + abDilutionStep * 20;

    if (liquidRect) liquidRect.setAttribute('y', String(topY));
    if (meniscus) meniscus.setAttribute('cy', String(topY));
    if (volumeTag) volumeTag.textContent = abDilutionStep > 0 ? `${volMl} mL (${Math.pow(5, abDilutionStep)}× H₂O)` : '20 mL';
    if (bubblesGroup) bubblesGroup.setAttribute('opacity', sub.bubbles && abDilutionStep < 2 ? '1' : '0');

    const litmusColor = abDilutionStep > 0 ? getLitmusColorAtPh(effectivePh) : sub.litmusColor;
    const universalColor = abDilutionStep > 0 ? getUniversalColorAtPh(effectivePh) : sub.universalColor;
    const phenolColor = getPhenolColorAtPh(effectivePh, sub.baseColor);

    if (abCurrentIndicator === 'universal') {
      if (liquidRect) liquidRect.setAttribute('fill', universalColor);
      if (litmusGroup) {
        litmusGroup.setAttribute('opacity', '0');
        litmusGroup.classList.remove('is-dipped');
      }
    } else if (abCurrentIndicator === 'litmus') {
      if (liquidRect) liquidRect.setAttribute('fill', sub.baseColor);
      if (litmusGroup) {
        litmusGroup.setAttribute('opacity', '1');
        litmusGroup.classList.add('is-dipped');
      }
      if (litmusTip) litmusTip.setAttribute('fill', litmusColor);
      if (litmusWickStop) litmusWickStop.setAttribute('stop-color', litmusColor);
    } else {
      if (liquidRect) liquidRect.setAttribute('fill', phenolColor);
      if (litmusGroup) {
        litmusGroup.setAttribute('opacity', '0');
        litmusGroup.classList.remove('is-dipped');
      }
    }

    if (phDisplay) phDisplay.textContent = `pH ${effectivePh.toFixed(1)}`;
    if (pohDisplay) pohDisplay.textContent = `pOH ${effectivePoh.toFixed(1)}`;

    if (classBadge) {
      classBadge.className = `ph-class-badge ${effectiveClass}`;
      const iconChar = effectiveClass === 'acidic' ? '▲' : effectiveClass === 'neutral' ? '●' : '◆';
      const catLabel =
        abDilutionStep === 0
          ? loc.category
          : state.lang === 'fa'
            ? effectiveClass === 'acidic'
              ? 'اسیدی رقیق‌شده'
              : effectiveClass === 'basic'
                ? 'بازی رقیق‌شده'
                : 'خنثی'
            : effectiveClass === 'acidic'
              ? 'Diluted Acidic'
              : effectiveClass === 'basic'
                ? 'Diluted Basic'
                : 'Neutral';
      classBadge.textContent = `${iconChar} ${catLabel}`;
    }

    if (indResultTag) {
      if (abCurrentIndicator === 'litmus') {
        indResultTag.textContent =
          state.lang === 'fa'
            ? effectiveClass === 'acidic'
              ? 'تغییر رنگ کاغذ: قرمز (اسیدی)'
              : effectiveClass === 'basic'
                ? 'تغییر رنگ کاغذ: آبی (بازی)'
                : 'تغییر رنگ کاغذ: بنفش (خنثی)'
            : effectiveClass === 'acidic'
              ? 'Paper result: Red (Acidic)'
              : effectiveClass === 'basic'
                ? 'Paper result: Blue (Basic)'
                : 'Paper result: Purple (Neutral)';
      } else if (abCurrentIndicator === 'phenolphthalein') {
        indResultTag.textContent =
          state.lang === 'fa'
            ? effectivePh >= 8.2
              ? 'پاسخ معرف: صورتی / ارغوانی (pH ≥ 8.2)'
              : 'پاسخ معرف: بی‌رنگ (pH < 8.2)'
            : effectivePh >= 8.2
              ? 'Indicator: Pink / Magenta (pH ≥ 8.2)'
              : 'Indicator: Colorless (pH < 8.2)';
      } else {
        indResultTag.textContent =
          state.lang === 'fa' ? 'تطبیق طیف کامل pH (۰ تا ۱۴)' : 'Full 0–14 spectrum match';
      }
    }

    if (ionH) ionH.textContent = `[H⁺] = ${formatIonExp(effectivePh)}`;
    if (ionOh) ionOh.textContent = `[OH⁻] = ${formatIonExp(effectivePoh)}`;
    if (ionBarH && ionBarOh) {
      const hPct = Math.max(6, Math.min(94, ((14 - effectivePh) / 14) * 100));
      ionBarH.style.width = `${hPct.toFixed(1)}%`;
      ionBarOh.style.width = `${(100 - hPct).toFixed(1)}%`;
    }

    if (marker) {
      marker.style.left = `${(effectivePh / 14) * 100}%`;
      marker.style.opacity = '1';
    }

    const dilutionNoteFa =
      abDilutionStep > 0
        ? ` رقیق‌سازی با آب مقطر غلظت یون‌ها را کاهش داد و pH را از ${sub.ph.toFixed(1)} به ${effectivePh.toFixed(1)} (نزدیک‌تر به ۷) آورد.`
        : '';
    const dilutionNoteEn =
      abDilutionStep > 0
        ? ` Adding distilled water lowered ion concentration and shifted pH from ${sub.ph.toFixed(1)} toward 7.0 (now ${effectivePh.toFixed(1)}).`
        : '';

    let indNote = loc.explanation;
    if (abCurrentIndicator === 'universal') {
      indNote =
        state.lang === 'fa'
          ? `${loc.explanation}${dilutionNoteFa}`
          : `${loc.explanation}${dilutionNoteEn}`;
    } else if (abCurrentIndicator === 'litmus') {
      if (state.lang === 'fa') {
        indNote =
          effectiveClass === 'acidic'
            ? `مایع رنگ طبیعی خود را حفظ می‌کند و فقط بخش خیس‌خورده کاغذ تورنسل به قرمز تغییر رنگ می‌دهد (اسیدی).${dilutionNoteFa} ${loc.explanation}`
            : effectiveClass === 'basic'
              ? `مایع رنگ طبیعی خود را حفظ می‌کند و فقط بخش خیس‌خورده کاغذ تورنسل آبی می‌شود (بازی).${dilutionNoteFa} ${loc.explanation}`
              : `در محیط خنثی رنگ کاغذ تورنسل بنفش/بدون تغییر می‌ماند.${dilutionNoteFa} ${loc.explanation}`;
      } else {
        indNote =
          effectiveClass === 'acidic'
            ? `The solution keeps its natural appearance while only the dipped litmus paper turns coral-red (acidic).${dilutionNoteEn} ${loc.explanation}`
            : effectiveClass === 'basic'
              ? `The solution keeps its natural appearance while only the dipped litmus paper turns blue (basic).${dilutionNoteEn} ${loc.explanation}`
              : `In neutral water the dipped litmus paper remains purple/unchanged.${dilutionNoteEn} ${loc.explanation}`;
      }
    } else {
      if (state.lang === 'fa') {
        indNote =
          effectivePh >= 8.2
            ? `چکاندن فنل‌فتالئین بی‌رنگ در ${loc.name} به دلیل pH ≥ 8.2 ابر صورتی-ارغوانی ایجاد می‌کند.${dilutionNoteFa} ${loc.explanation}`
            : `به دلیل داشتن pH زیر ۸٫۲، فنل‌فتالئین در ${loc.name} هیچ تغییر رنگی ایجاد نمی‌کند و محلول بی‌رنگ می‌ماند.${dilutionNoteFa} ${loc.explanation}`;
      } else {
        indNote =
          effectivePh >= 8.2
            ? `Colorless phenolphthalein blooms bright pink-magenta in ${loc.name} because pH ≥ 8.2.${dilutionNoteEn} ${loc.explanation}`
            : `Because pH is below 8.2, colorless phenolphthalein stays unreactive and shows no pink shift in ${loc.name}.${dilutionNoteEn} ${loc.explanation}`;
      }
    }

    if (explanation) explanation.textContent = indNote;
    if (eduResult) {
      eduResult.textContent =
        state.lang === 'fa'
          ? `آخرین نمونه: ${loc.name} · pH = ${effectivePh.toFixed(1)} · pOH = ${effectivePoh.toFixed(1)}${abDilutionStep > 0 ? ` (رقیق‌شده تا ${volMl} mL)` : ''}.`
          : `Latest sample: ${loc.name} · pH = ${effectivePh.toFixed(1)} · pOH = ${effectivePoh.toFixed(1)}${abDilutionStep > 0 ? ` (diluted to ${volMl} mL)` : ''}.`;
    }
  }

  function initAcidBase() {
    document.querySelectorAll('#ab-substance-list .substance-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.substance;
        if (!SUBSTANCES[key]) return;
        abCurrentSubstance = key;
        abDilutionStep = 0;

        document.querySelectorAll('#ab-substance-list .substance-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderAcidBaseView();
        triggerActiveIndicatorAnimation(SUBSTANCES[key], SUBSTANCES[key].ph);
        playTone('drop');
      });
    });

    document.querySelectorAll('.indicator-tabs .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        abCurrentIndicator = btn.dataset.indicator || 'universal';
        document.querySelectorAll('.indicator-tabs .seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
        playTone('click');
        renderAcidBaseView();
        if (abCurrentSubstance && SUBSTANCES[abCurrentSubstance]) {
          const sub = SUBSTANCES[abCurrentSubstance];
          triggerActiveIndicatorAnimation(sub, getEffectivePh(sub.ph, abDilutionStep));
        }
      });
    });

    const retestBtn = document.getElementById('ab-retest-btn');
    if (retestBtn) {
      retestBtn.addEventListener('click', () => {
        if (!abCurrentSubstance || !SUBSTANCES[abCurrentSubstance]) return;
        const sub = SUBSTANCES[abCurrentSubstance];
        triggerActiveIndicatorAnimation(sub, getEffectivePh(sub.ph, abDilutionStep));
        playTone('drop');
      });
    }

    const diluteBtn = document.getElementById('ab-dilute-btn');
    if (diluteBtn) {
      diluteBtn.addEventListener('click', () => {
        if (!abCurrentSubstance || !SUBSTANCES[abCurrentSubstance] || abDilutionStep >= 3) return;
        abDilutionStep += 1;
        renderAcidBaseView();
        triggerDilutionAnimation();
        playTone('drop');
      });
    }

    const resetBtn = document.getElementById('ab-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        abCurrentSubstance = null;
        abDilutionStep = 0;
        document.querySelectorAll('#ab-substance-list .substance-btn').forEach((b) => b.classList.remove('active'));
        playTone('click');
        renderAcidBaseView();
      });
    }

    renderAcidBaseView();
  }

  /* ---------------------------------------------------------
     EXPERIMENT 2: ELEMENT COMBINER & PERIODIC TABLE
     --------------------------------------------------------- */
  const ELEMENTS = [
    { z: 1, sym: 'H', mass: '1.008', row: 1, col: 1, fam: 'nonmetal', role: 'nonmetal', ox: 1, negOx: -1, color: '#e2e8f0',
      fa: { name: 'هیدروژن', famLabel: 'نافلز واکنش‌پذیر', desc: 'سبک‌ترین عنصر جهان با ۱ الکترون ظرفیت. در آب، متان و اسیدها پیوند کووالانسی می‌سازد.' },
      en: { name: 'Hydrogen', famLabel: 'Reactive Nonmetal', desc: 'Lightest element with 1 valence electron. Forms covalent bonds in water, methane, and acids.' } },
    { z: 2, sym: 'He', mass: '4.0026', row: 1, col: 18, fam: 'noble', role: 'noble', ox: 0, color: '#a855f7',
      fa: { name: 'هلیم', famLabel: 'گاز نجیب', desc: 'لایه ظرفیت پر (1s²) سبب می‌شود هلیم در شرایط عادی از نظر شیمیایی بی‌اثر باشد.' },
      en: { name: 'Helium', famLabel: 'Noble Gas', desc: 'Full 1s² valence shell makes helium chemically inert under normal laboratory conditions.' } },
    { z: 3, sym: 'Li', mass: '6.94', row: 2, col: 1, fam: 'alkali', role: 'metal', ox: 1, color: '#f43f5e',
      fa: { name: 'لیتیم', famLabel: 'فلز قلیایی', desc: 'فلز قلیایی نرم با ۱ الکترون ظرفیت که به آسانی یون Li⁺ تشکیل می‌دهد.' },
      en: { name: 'Lithium', famLabel: 'Alkali Metal', desc: 'Soft alkali metal with 1 valence electron; readily loses an electron to form Li⁺ ions.' } },
    { z: 4, sym: 'Be', mass: '9.0122', row: 2, col: 2, fam: 'alkaline', role: 'metal', ox: 2, color: '#f59e0b',
      fa: { name: 'بریلیم', famLabel: 'فلز قلیایی خاکی', desc: 'فلز قلیایی خاکی سبک با ۲ الکترون در لایه ظرفیت (یون Be²⁺).' },
      en: { name: 'Beryllium', famLabel: 'Alkaline Earth', desc: 'Lightweight alkaline earth metal with 2 valence electrons (Be²⁺).' } },
    { z: 5, sym: 'B', mass: '10.81', row: 2, col: 13, fam: 'metalloid', role: 'metalloid', ox: 3, color: '#14b8a6',
      fa: { name: 'بور', famLabel: 'شبه‌فلز', desc: 'شبه‌فلز سخت با ظرفیت ۳ که در ساخت شیشه‌های آزمایشگاهی بوروسیلیکات به کار می‌رود.' },
      en: { name: 'Boron', famLabel: 'Metalloid', desc: 'Hard metalloid (valence 3) used in borosilicate laboratory glassware.' } },
    { z: 6, sym: 'C', mass: '12.011', row: 2, col: 14, fam: 'nonmetal', role: 'nonmetal', ox: 4, negOx: -4, color: '#475569',
      fa: { name: 'کربن', famLabel: 'نافلز واکنش‌پذیر', desc: 'ستون فقرات شیمی آلی با ۴ الکترون ظرفیت و توانایی تشکیل پیوندهای یگانه، دوگانه و سه‌گانه.' },
      en: { name: 'Carbon', famLabel: 'Reactive Nonmetal', desc: 'Backbone of organic chemistry with 4 valence electrons capable of forming single, double, and triple bonds.' } },
    { z: 7, sym: 'N', mass: '14.007', row: 2, col: 15, fam: 'nonmetal', role: 'nonmetal', ox: 3, negOx: -3, color: '#3b82f6',
      fa: { name: 'نیتروژن', famLabel: 'نافلز واکنش‌پذیر', desc: '۷۸٪ اتمسفر زمین را تشکیل می‌دهد و معمولاً با گرفتن یا اشتراک ۳ الکترون به هشت‌تایی می‌رسد.' },
      en: { name: 'Nitrogen', famLabel: 'Reactive Nonmetal', desc: 'Makes up 78% of Earth’s atmosphere; commonly forms 3 covalent bonds or nitride ions (N³⁻).' } },
    { z: 8, sym: 'O', mass: '15.999', row: 2, col: 16, fam: 'nonmetal', role: 'nonmetal', ox: -2, negOx: -2, color: '#ef4444',
      fa: { name: 'اکسیژن', famLabel: 'نافلز واکنش‌پذیر', desc: 'نافلز بسیار الکترونگاتیو و ضروری برای تنفس و احتراق؛ یون اکسید O²⁻ یا ۲ پیوند کووالانسی می‌سازد.' },
      en: { name: 'Oxygen', famLabel: 'Reactive Nonmetal', desc: 'Highly electronegative nonmetal essential for respiration and combustion; forms O²⁻ or 2 covalent bonds.' } },
    { z: 9, sym: 'F', mass: '18.998', row: 2, col: 17, fam: 'halogen', role: 'nonmetal', ox: -1, negOx: -1, color: '#22d3ee',
      fa: { name: 'فلوئور', famLabel: 'هالوژن', desc: 'الکترونگاتیوترین عنصر جدول که با گرفتن ۱ الکترون یون فلوئورید (F⁻) می‌سازد.' },
      en: { name: 'Fluorine', famLabel: 'Halogen', desc: 'Most electronegative element; eagerly gains 1 electron to form fluoride ions (F⁻).' } },
    { z: 10, sym: 'Ne', mass: '20.180', row: 2, col: 18, fam: 'noble', role: 'noble', ox: 0, color: '#a855f7',
      fa: { name: 'نئون', famLabel: 'گاز نجیب', desc: 'گاز نجیب بی‌اثر با آرایش کامل هشت‌تایی در لایه ظرفیت.' },
      en: { name: 'Neon', famLabel: 'Noble Gas', desc: 'Inert noble gas with a complete octet of 8 valence electrons.' } },
    { z: 11, sym: 'Na', mass: '22.990', row: 3, col: 1, fam: 'alkali', role: 'metal', ox: 1, color: '#8b5cf6',
      fa: { name: 'سدیم', famLabel: 'فلز قلیایی', desc: 'فلز قلیایی واکنش‌پذیر که با اهدای ۱ الکترون به نافلزها، کاتیون پایدار Na⁺ می‌سازد.' },
      en: { name: 'Sodium', famLabel: 'Alkali Metal', desc: 'Reactive alkali metal that transfers 1 electron to nonmetals to form Na⁺.' } },
    { z: 12, sym: 'Mg', mass: '24.305', row: 3, col: 2, fam: 'alkaline', role: 'metal', ox: 2, color: '#f59e0b',
      fa: { name: 'منیزیم', famLabel: 'فلز قلیایی خاکی', desc: 'یون Mg²⁺ تشکیل می‌دهد و با اکسیژن و هالوژن‌ها ترکیبات یونی محکم می‌سازد.' },
      en: { name: 'Magnesium', famLabel: 'Alkaline Earth', desc: 'Forms Mg²⁺ ions and reacts readily with oxygen and halogens to form ionic solids.' } },
    { z: 13, sym: 'Al', mass: '26.982', row: 3, col: 13, fam: 'post-transition', role: 'metal', ox: 3, color: '#64748b',
      fa: { name: 'آلومینیوم', famLabel: 'فلز پس‌واسطه', desc: 'فلز سبک و مقاوم که معمولاً با از دست دادن ۳ الکترون، کاتیون Al³⁺ تشکیل می‌دهد.' },
      en: { name: 'Aluminum', famLabel: 'Post-Transition Metal', desc: 'Lightweight metal that typically forms +3 cations (Al³⁺).' } },
    { z: 14, sym: 'Si', mass: '28.085', row: 3, col: 14, fam: 'metalloid', role: 'metalloid', ox: 4, color: '#14b8a6',
      fa: { name: 'سیلیسیم', famLabel: 'شبه‌فلز', desc: 'شبه‌فلز نیمه‌رسانا با ۴ الکترون ظرفیت؛ در کوارتز و ماسه به شکل SiO₂ یافت می‌شود.' },
      en: { name: 'Silicon', famLabel: 'Metalloid', desc: 'Semiconductor metalloid with 4 valence electrons; forms quartz and sand (SiO₂).' } },
    { z: 15, sym: 'P', mass: '30.974', row: 3, col: 15, fam: 'nonmetal', role: 'nonmetal', ox: 3, negOx: -3, color: '#fb923c',
      fa: { name: 'فسفر', famLabel: 'نافلز واکنش‌پذیر', desc: 'عنصری حیاتی در ساختار DNA و ATP؛ با کلر، اکسیژن و فلزات ترکیبات متنوع می‌سازد.' },
      en: { name: 'Phosphorus', famLabel: 'Reactive Nonmetal', desc: 'Essential element in DNA and ATP; forms covalent halides, oxides, and phosphides.' } },
    { z: 16, sym: 'S', mass: '32.06', row: 3, col: 16, fam: 'nonmetal', role: 'nonmetal', ox: 4, negOx: -2, color: '#eab308',
      fa: { name: 'گوگرد', famLabel: 'نافلز واکنش‌پذیر', desc: 'نافلز زردرنگ گروه ۱۶ که با فلزات سولفید (S²⁻) و با اکسیژن اکسیدها و سولفات‌ها می‌سازد.' },
      en: { name: 'Sulfur', famLabel: 'Reactive Nonmetal', desc: 'Yellow Group 16 nonmetal forming sulfides (S²⁻) with metals and oxides/sulfates with oxygen.' } },
    { z: 17, sym: 'Cl', mass: '35.45', row: 3, col: 17, fam: 'halogen', role: 'nonmetal', ox: -1, negOx: -1, color: '#10b981',
      fa: { name: 'کلر', famLabel: 'هالوژن', desc: 'هالوژن واکنش‌پذیری که با گرفتن ۱ الکترون یون کلرید (Cl⁻) را می‌سازد.' },
      en: { name: 'Chlorine', famLabel: 'Halogen', desc: 'Reactive halogen that gains 1 electron to form chloride ions (Cl⁻).' } },
    { z: 18, sym: 'Ar', mass: '39.948', row: 3, col: 18, fam: 'noble', role: 'noble', ox: 0, color: '#a855f7',
      fa: { name: 'آرگون', famLabel: 'گاز نجیب', desc: 'سومین گاز فراوان جو زمین که از نظر شیمیایی بی‌اثر است.' },
      en: { name: 'Argon', famLabel: 'Noble Gas', desc: 'Third most abundant atmospheric gas; chemically inert.' } },
    { z: 19, sym: 'K', mass: '39.098', row: 4, col: 1, fam: 'alkali', role: 'metal', ox: 1, color: '#a78bfa',
      fa: { name: 'پتاسیم', famLabel: 'فلز قلیایی', desc: 'فلز قلیایی بسیار واکنش‌پذیر (K⁺) ضروری برای تعادل مایعات سلولی و پیام‌های عصبی.' },
      en: { name: 'Potassium', famLabel: 'Alkali Metal', desc: 'Highly reactive alkali metal (K⁺) essential for nerve impulses and electrolyte balance.' } },
    { z: 20, sym: 'Ca', mass: '40.078', row: 4, col: 2, fam: 'alkaline', role: 'metal', ox: 2, color: '#f59e0b',
      fa: { name: 'کلسیم', famLabel: 'فلز قلیایی خاکی', desc: 'یون Ca²⁺ می‌سازد و در ساختار استخوان‌ها، صدف‌ها و سنگ آهک (CaCO₃) حضور دارد.' },
      en: { name: 'Calcium', famLabel: 'Alkaline Earth', desc: 'Forms Ca²⁺ ions; builds bones, shells, and limestone (CaCO₃).' } },
    { z: 26, sym: 'Fe', mass: '55.845', row: 4, col: 8, fam: 'transition', role: 'metal', ox: 3, color: '#64748b',
      fa: { name: 'آهن', famLabel: 'فلز واسطه', desc: 'فلز واسطه با یون‌های Fe²⁺ و Fe³⁺؛ با اکسیژن زنگ آهن (Fe₂O₃) و با کربن فولاد می‌سازد.' },
      en: { name: 'Iron', famLabel: 'Transition Metal', desc: 'Transition metal (Fe²⁺ / Fe³⁺) central to hemoglobin, rust (Fe₂O₃), and steel alloys.' } },
    { z: 29, sym: 'Cu', mass: '63.546', row: 4, col: 11, fam: 'transition', role: 'metal', ox: 2, color: '#d97706',
      fa: { name: 'مس', famLabel: 'فلز واسطه', desc: 'فلز واسطه سرخرنگ (Cu²⁺)؛ نمک‌های آبی‌رنگ CuSO₄ و همراه با روی آلیاژ برنج می‌سازد.' },
      en: { name: 'Copper', famLabel: 'Transition Metal', desc: 'Conductive reddish metal (Cu²⁺) forming blue CuSO₄ salts and brass alloy with zinc.' } },
    { z: 30, sym: 'Zn', mass: '65.38', row: 4, col: 12, fam: 'transition', role: 'metal', ox: 2, color: '#64748b',
      fa: { name: 'روی', famLabel: 'فلز واسطه', desc: 'فلز واسطه‌ای با یون پایدار Zn²⁺ که در گالوانیزه کردن فولاد و ساخت پیل‌های الکتروشیمیایی به کار می‌رود.' },
      en: { name: 'Zinc', famLabel: 'Transition Metal', desc: 'Transition metal forming Zn²⁺ ions, used in galvanizing steel and galvanic cells.' } },
    { z: 35, sym: 'Br', mass: '79.904', row: 4, col: 17, fam: 'halogen', role: 'nonmetal', ox: -1, negOx: -1, color: '#b45309',
      fa: { name: 'برم', famLabel: 'هالوژن', desc: 'تنها عنصر نافلز مایع در دمای اتاق که با فلزات نمک‌های برمید (Br⁻) می‌سازد.' },
      en: { name: 'Bromine', famLabel: 'Halogen', desc: 'Only liquid nonmetal at room temperature; forms ionic bromide salts (Br⁻) with metals.' } },
    { z: 47, sym: 'Ag', mass: '107.87', row: 5, col: 11, fam: 'transition', role: 'metal', ox: 1, color: '#94a3b8',
      fa: { name: 'نقره', famLabel: 'فلز واسطه', desc: 'دارای بیشترین رسانایی الکتریکی در میان تمام عناصر؛ کاتیون Ag⁺ می‌سازد.' },
      en: { name: 'Silver', famLabel: 'Transition Metal', desc: 'Highest electrical conductivity of any element; typically forms Ag⁺ cations.' } },
    { z: 53, sym: 'I', mass: '126.90', row: 5, col: 17, fam: 'halogen', role: 'nonmetal', ox: -1, negOx: -1, color: '#7c3aed',
      fa: { name: 'ید', famLabel: 'هالوژن', desc: 'هالوژن سنگین که با فلزات قلیایی نمک‌های یدید (مانند KI) می‌سازد و برای تیروئید ضروری است.' },
      en: { name: 'Iodine', famLabel: 'Halogen', desc: 'Heavy halogen forming iodide salts (like KI) and essential for thyroid hormones.' } }
  ];

  // Family metadata for the remaining 92 IUPAC elements
  const EXTRA_FAMILY_META = {
    nonmetal: { fa: 'نافلز واکنش‌پذیر', en: 'Reactive Nonmetal' },
    alkali: { fa: 'فلز قلیایی', en: 'Alkali Metal' },
    alkaline: { fa: 'فلز قلیایی خاکی', en: 'Alkaline Earth' },
    metalloid: { fa: 'شبه‌فلز', en: 'Metalloid' },
    halogen: { fa: 'هالوژن', en: 'Halogen' },
    noble: { fa: 'گاز نجیب', en: 'Noble Gas' },
    transition: { fa: 'فلز واسطه', en: 'Transition Metal' },
    'post-transition': { fa: 'فلز پس‌واسطه', en: 'Post-Transition Metal' },
    lanthanide: { fa: 'لانتانید', en: 'Lanthanide' },
    actinide: { fa: 'اکتینید', en: 'Actinide' }
  };

  // [z, sym, mass, row, col, fam, role, ox, negOx, color, faName, enName, faDesc, enDesc]
  const EXTRA_ELEMENTS_118 = [
    // Period 4
    [21, 'Sc', '44.956', 4, 3, 'transition', 'metal', 3, 0, '#64748b', 'اسکاندیم', 'Scandium', 'فلز واسطه سبک که در آلیاژهای هوافضا به کار می‌رود.', 'Lightweight transition metal used in aerospace alloys.'],
    [22, 'Ti', '47.867', 4, 4, 'transition', 'metal', 4, 0, '#94a3b8', 'تیتانیم', 'Titanium', 'فلز سبک، بسیار مقاوم در برابر خوردگی و زیست‌سازگار.', 'Strong, lightweight, corrosion-resistant metal used in implants and aircraft.'],
    [23, 'V', '50.942', 4, 5, 'transition', 'metal', 5, 0, '#64748b', 'وانادیم', 'Vanadium', 'فلز واسطه سخت که در تولید فولادهای مقاوم به کار می‌رود.', 'Hard transition metal that strengthens steel alloys.'],
    [24, 'Cr', '51.996', 4, 6, 'transition', 'metal', 3, 0, '#94a3b8', 'کروم', 'Chromium', 'فلز براق و ضدزنگ؛ ترکیبات آن رنگ‌های درخشان ایجاد می‌کنند.', 'Lustrous metal famous for stainless steel and vivid compounds.'],
    [25, 'Mn', '54.938', 4, 7, 'transition', 'metal', 2, 0, '#64748b', 'منگنز', 'Manganese', 'در فولادسازی، باتری‌های خشک و آنزیم‌های زیستی نقش دارد.', 'Key element in steelmaking, batteries, and biological enzymes.'],
    [27, 'Co', '58.933', 4, 9, 'transition', 'metal', 2, 0, '#3b82f6', 'کبالت', 'Cobalt', 'فلز فرومغناطیس که در رنگدانه‌های آبی و باتری‌های لیتیومی کاربرد دارد.', 'Ferromagnetic metal used in blue pigments and lithium-ion batteries.'],
    [28, 'Ni', '58.693', 4, 10, 'transition', 'metal', 2, 0, '#64748b', 'نیکل', 'Nickel', 'فلز مقاوم در برابر خوردگی که در آلیاژهای فولاد ضدزنگ و سکه به کار می‌رود.', 'Corrosion-resistant metal used in stainless steel and coins.'],
    [31, 'Ga', '69.723', 4, 13, 'post-transition', 'metal', 3, 0, '#14b8a6', 'گالیم', 'Gallium', 'فلزی نرم که کمی بالاتر از دمای اتاق (۲۹٫۸°C) ذوب می‌شود.', 'Soft metal that melts just above room temperature (29.8 °C).'],
    [32, 'Ge', '72.630', 4, 14, 'metalloid', 'metalloid', 4, 0, '#0d9488', 'ژرمانیم', 'Germanium', 'شبه‌فلز نیمه‌رسانا که در فیبر نوری و تجهیزات الکترونیکی کاربرد دارد.', 'Semiconductor metalloid used in fiber optics and infrared lenses.'],
    [33, 'As', '74.922', 4, 15, 'metalloid', 'metalloid', 3, -3, '#14b8a6', 'آرسنیک', 'Arsenic', 'شبه‌فلز سمی که در برخی نیمه‌رساناها مانند گالیم آرسنید استفاده می‌شود.', 'Toxic metalloid used in GaAs semiconductors and alloys.'],
    [34, 'Se', '78.971', 4, 16, 'nonmetal', 'nonmetal', 4, -2, '#f97316', 'سلنیم', 'Selenium', 'نافلز نیمه‌رسانا با کاربرد در سلول‌های خورشیدی و تغذیه سلولی.', 'Nonmetal used in solar cells, glass decolorizing, and enzymes.'],
    [36, 'Kr', '83.798', 4, 18, 'noble', 'noble', 0, 0, '#818cf8', 'کریپتون', 'Krypton', 'گاز نجیب بی‌اثر که در لامپ‌های تخلیه الکتریکی و لیزرها کاربرد دارد.', 'Inert noble gas used in flash lamps and specialized lighting.'],

    // Period 5
    [37, 'Rb', '85.468', 5, 1, 'alkali', 'metal', 1, 0, '#e11d48', 'روبیدیم', 'Rubidium', 'فلز قلیایی بسیار واکنش‌پذیر که در ساعت‌های اتمی به کار می‌رود.', 'Highly reactive alkali metal used in precision atomic clocks.'],
    [38, 'Sr', '87.62', 5, 2, 'alkaline', 'metal', 2, 0, '#f59e0b', 'استرانسیم', 'Strontium', 'فلز قلیایی خاکی که رنگ قرمز درخشانی در شعله ایجاد می‌کند.', 'Alkaline earth metal that produces a crimson flame test color.'],
    [39, 'Y', '88.906', 5, 3, 'transition', 'metal', 3, 0, '#64748b', 'ایتریم', 'Yttrium', 'در ساخت فسفرهای LED، لیزرها و ابررساناهای دما‌بالا کاربرد دارد.', 'Used in LED phosphors, lasers, and high-temperature superconductors.'],
    [40, 'Zr', '91.224', 5, 4, 'transition', 'metal', 4, 0, '#94a3b8', 'زیرکونیم', 'Zirconium', 'فلز مقاوم در برابر حرارت و خوردگی با کاربرد در راکتورهای هسته‌ای.', 'Heat- and corrosion-resistant metal used in nuclear cladding.'],
    [41, 'Nb', '92.906', 5, 5, 'transition', 'metal', 5, 0, '#64748b', 'نیوبیم', 'Niobium', 'فلز ابررسانا که در آهنرباهای دستگاه MRI به کار می‌رود.', 'Superconducting metal used in MRI magnets and specialty steels.'],
    [42, 'Mo', '95.95', 5, 6, 'transition', 'metal', 6, 0, '#64748b', 'مولیبدن', 'Molybdenum', 'نقطه ذوب بسیار بالایی دارد و برای تقویت فولاد ضروری است.', 'High-melting transition metal vital for alloy steels and enzymes.'],
    [43, 'Tc', '[98]', 5, 7, 'transition', 'metal', 7, 0, '#64748b', 'تکنسیم', 'Technetium', 'سبک‌ترین عنصر رادیواکتیو با کاربرد گسترده در تصویربرداری پزشکی.', 'Lightest radioactive element; widely used in medical imaging.'],
    [44, 'Ru', '101.07', 5, 8, 'transition', 'metal', 3, 0, '#64748b', 'روتنیم', 'Ruthenium', 'فلز گروه پلاتین که به عنوان کاتالیزور و در اتصالات الکتریکی کاربرد دارد.', 'Platinum-group metal used in catalysts and electrical contacts.'],
    [45, 'Rh', '102.91', 5, 9, 'transition', 'metal', 3, 0, '#94a3b8', 'رودیم', 'Rhodium', 'فلزی نادر و بسیار بازتابنده با کاربرد در مبدل‌های کاتالیزوری.', 'Rare reflective metal essential in automotive catalytic converters.'],
    [46, 'Pd', '106.42', 5, 10, 'transition', 'metal', 2, 0, '#94a3b8', 'پالادیم', 'Palladium', 'کاتالیزور مؤثر در واکنش‌های هیدروژن‌دار کردن و پیل‌های سوختی.', 'Key catalyst for organic synthesis and fuel cells.'],
    [48, 'Cd', '112.41', 5, 12, 'transition', 'metal', 2, 0, '#64748b', 'کادمیم', 'Cadmium', 'فلز نرم و سمی با کاربرد پیشین در باتری‌های NiCd و رنگدانه‌ها.', 'Soft toxic metal historically used in NiCd batteries and pigments.'],
    [49, 'In', '114.82', 5, 13, 'post-transition', 'metal', 3, 0, '#14b8a6', 'ایندیم', 'Indium', 'فلز نرم با کاربرد گسترده در صفحه‌نمایش‌های لمسی (ITO).', 'Soft metal critical for transparent touchscreens (ITO).'],
    [50, 'Sn', '118.71', 5, 14, 'post-transition', 'metal', 4, 0, '#64748b', 'قلع', 'Tin', 'در ساخت برنز، لحیم و پوشش ضدزنگ قوطی‌ها به کار می‌رود.', 'Used in bronze alloys, solder, and protective tinplate coatings.'],
    [51, 'Sb', '121.76', 5, 15, 'metalloid', 'metalloid', 3, 0, '#0d9488', 'آنتیموان', 'Antimony', 'شبه‌فلز با کاربرد در بازدارنده‌های شعله و آلیاژهای باتری.', 'Metalloid used in flame retardants and lead-acid battery alloys.'],
    [52, 'Te', '127.60', 5, 16, 'metalloid', 'metalloid', 4, -2, '#14b8a6', 'تلوریم', 'Tellurium', 'شبه‌فلز نادر که در پنل‌های خورشیدی و آلیاژها استفاده می‌شود.', 'Rare metalloid used in thermoelectric devices and solar panels.'],
    [54, 'Xe', '131.29', 5, 18, 'noble', 'noble', 0, 0, '#6366f1', 'زنون', 'Xenon', 'گاز نجیب سنگین که در لامپ‌های پرنور و پیشرانه‌های یونی کاربرد دارد.', 'Heavy noble gas used in arc lamps and spacecraft ion thrusters.'],

    // Period 6 (57–71 are placed in the Lanthanides row)
    [55, 'Cs', '132.91', 6, 1, 'alkali', 'metal', 1, 0, '#e11d48', 'سزیم', 'Cesium', 'فلز قلیایی بسیار واکنش‌پذیر و استاندارد اصلی در ساعت‌های اتمی.', 'Extremely reactive alkali metal defining the SI second in atomic clocks.'],
    [56, 'Ba', '137.33', 6, 2, 'alkaline', 'metal', 2, 0, '#d97706', 'باریم', 'Barium', 'فلز قلیایی خاکی که رنگ سبز در شعله می‌دهد؛ ترکیبات آن در تصویربرداری گوارشی به کار می‌روند.', 'Alkaline earth metal producing a green flame; BaSO₄ aids X-ray imaging.'],
    [72, 'Hf', '178.49', 6, 4, 'transition', 'metal', 4, 0, '#64748b', 'هافنیم', 'Hafnium', 'جاذب قوی نوترون با کاربرد در میله‌های کنترل راکتور و تراشه‌ها.', 'Neutron absorber used in nuclear control rods and microchips.'],
    [73, 'Ta', '180.95', 6, 5, 'transition', 'metal', 5, 0, '#64748b', 'تانتالم', 'Tantalum', 'فلز بسیار مقاوم در برابر اسید با کاربرد در خازن‌های الکترونیکی.', 'Acid-resistant metal used in compact electronic capacitors.'],
    [74, 'W', '183.84', 6, 6, 'transition', 'metal', 6, 0, '#475569', 'تنگستن', 'Tungsten', 'بالاترین نقطه ذوب را در میان تمام فلزات (۳۴۲۲°C) دارد.', 'Highest melting point of all metals (3422 °C); used in filaments and tools.'],
    [75, 'Re', '186.21', 6, 7, 'transition', 'metal', 7, 0, '#64748b', 'رنیم', 'Rhenium', 'فلز بسیار نادر و مقاوم در دماهای بالا برای سوپرآلیاژهای موتور جت.', 'Rare refractory metal used in jet-engine superalloys.'],
    [76, 'Os', '190.23', 6, 8, 'transition', 'metal', 4, 0, '#475569', 'اسمیم', 'Osmium', 'چگال‌ترین عنصر طبیعی شناخته‌شده روی زمین.', 'Densest naturally occurring element on Earth.'],
    [77, 'Ir', '192.22', 6, 9, 'transition', 'metal', 4, 0, '#64748b', 'ایریدیم', 'Iridium', 'یکی از مقاوم‌ترین فلزات در برابر خوردگی در دمای بالا.', 'One of the most corrosion-resistant elements even at high heat.'],
    [78, 'Pt', '195.08', 6, 10, 'transition', 'metal', 2, 0, '#cbd5e1', 'پلاتین', 'Platinum', 'فلز نجیب و کاتالیزور عالی در شیمی، جواهرات و پزشکی.', 'Dense noble metal valued as a catalyst, in jewelry, and in medicine.'],
    [79, 'Au', '196.97', 6, 11, 'transition', 'metal', 3, 0, '#eab308', 'طلا', 'Gold', 'فلز نجیب زردرنگ، بسیار چکش‌خوار و مقاوم در برابر اکسایش.', 'Ductile yellow noble metal highly resistant to oxidation and corrosion.'],
    [80, 'Hg', '200.59', 6, 12, 'transition', 'metal', 2, 0, '#94a3b8', 'جیوه', 'Mercury', 'تنها فلزی که در دمای اتاق به حالت مایع است.', 'The only metallic element that is liquid at room temperature.'],
    [81, 'Tl', '204.38', 6, 13, 'post-transition', 'metal', 1, 0, '#0d9488', 'تالیم', 'Thallium', 'فلز نرم و سمی با کاربرد محدود در اپتیک و تصویربرداری قلب.', 'Soft toxic metal used in specialized optics and cardiac imaging.'],
    [82, 'Pb', '207.2', 6, 14, 'post-transition', 'metal', 2, 0, '#475569', 'سرب', 'Lead', 'فلز سنگین و نرم با کاربرد در محافظ پرتو و باتری‌های خودرو.', 'Dense soft metal used for radiation shielding and car batteries.'],
    [83, 'Bi', '208.98', 6, 15, 'post-transition', 'metal', 3, 0, '#14b8a6', 'بیسموت', 'Bismuth', 'فلز سنگین کم‌سم که بلورهای رنگین‌کمانی زیبایی تشکیل می‌دهد.', 'Low-toxicity heavy metal forming iridescent hopper crystals.'],
    [84, 'Po', '[209]', 6, 16, 'post-transition', 'metal', 4, 0, '#0d9488', 'پولونیم', 'Polonium', 'عنصر نادر و به‌شدت رادیواکتیو کشف‌شده توسط ماری کوری.', 'Rare, intensely radioactive element discovered by Marie Curie.'],
    [85, 'At', '[210]', 6, 17, 'halogen', 'nonmetal', -1, -1, '#7c3aed', 'استاتین', 'Astatine', 'نادرترین هالوژن طبیعی که بسیار ناپایدار و رادیواکتیو است.', 'Rarest naturally occurring halogen; intensely radioactive.'],
    [86, 'Rn', '[222]', 6, 18, 'noble', 'noble', 0, 0, '#6366f1', 'رادون', 'Radon', 'گاز نجیب سنگین و رادیواکتیو حاصل از واپاشی رادیم.', 'Heavy radioactive noble gas formed from the decay of radium.'],

    // Period 7 (89–103 are placed in the Actinides row)
    [87, 'Fr', '[223]', 7, 1, 'alkali', 'metal', 1, 0, '#f43f5e', 'فرانسیم', 'Francium', 'فلز قلیایی بسیار نادر و رادیواکتیو با نیمه‌عمر کوتاه.', 'Extremely rare, short-lived radioactive alkali metal.'],
    [88, 'Ra', '[226]', 7, 2, 'alkaline', 'metal', 2, 0, '#f59e0b', 'رادیم', 'Radium', 'فلز قلیایی خاکی رادیواکتیو که به طور طبیعی می‌درخشد.', 'Radioactive alkaline earth metal discovered in pitchblende ore.'],
    [104, 'Rf', '[267]', 7, 4, 'transition', 'metal', 4, 0, '#64748b', 'رادرفوردیم', 'Rutherfordium', 'عنصر مصنوعی فرااورانیم نام‌گذاری‌شده به یاد ارنست رادرفورد.', 'Synthetic superheavy element named after Ernest Rutherford.'],
    [105, 'Db', '[268]', 7, 5, 'transition', 'metal', 5, 0, '#64748b', 'دابنیم', 'Dubnium', 'عنصر مصنوعی کوتاه‌عمر گروه ۵ که در شتاب‌دهنده‌ها ساخته می‌شود.', 'Short-lived synthetic Group 5 transition metal.'],
    [106, 'Sg', '[269]', 7, 6, 'transition', 'metal', 6, 0, '#64748b', 'سیبورگیم', 'Seaborgium', 'عنصر مصنوعی گروه ۶ نام‌گذاری‌شده به افتخار گلن سیبورگ.', 'Synthetic Group 6 element named after Glenn T. Seaborg.'],
    [107, 'Bh', '[270]', 7, 7, 'transition', 'metal', 7, 0, '#64748b', 'بوهریم', 'Bohrium', 'عنصر مصنوعی سنگین نام‌گذاری‌شده به یاد نیلز بور.', 'Synthetic superheavy element named after Niels Bohr.'],
    [108, 'Hs', '[277]', 7, 8, 'transition', 'metal', 8, 0, '#64748b', 'هاسیم', 'Hassium', 'عنصر مصنوعی گروه ۸ با نیمه‌عمر بسیار کوتاه.', 'Very short-lived synthetic Group 8 element.'],
    [109, 'Mt', '[278]', 7, 9, 'transition', 'metal', 3, 0, '#64748b', 'مایتنریم', 'Meitnerium', 'عنصر مصنوعی نام‌گذاری‌شده به افتخار فیزیکدان لیزه مایتنر.', 'Synthetic element named in honor of physicist Lise Meitner.'],
    [110, 'Ds', '[281]', 7, 10, 'transition', 'metal', 2, 0, '#64748b', 'دارمشتاتیم', 'Darmstadtium', 'عنصر مصنوعی فوق‌سنگین ساخته‌شده در آزمایشگاه GSI.', 'Synthetic superheavy element created at GSI in Darmstadt.'],
    [111, 'Rg', '[282]', 7, 11, 'transition', 'metal', 1, 0, '#64748b', 'رونتگنیم', 'Roentgenium', 'عنصر مصنوعی گروه ۱۱ نام‌گذاری‌شده به یاد ویلهلم رونتگن.', 'Synthetic Group 11 element named after Wilhelm Röntgen.'],
    [112, 'Cn', '[285]', 7, 12, 'transition', 'metal', 2, 0, '#64748b', 'کوپرنیسیم', 'Copernicium', 'عنصر فوق‌سنگین فرار نام‌گذاری‌شده به یاد نیکلاس کوپرنیک.', 'Volatile superheavy element named after Nicolaus Copernicus.'],
    [113, 'Nh', '[286]', 7, 13, 'post-transition', 'metal', 1, 0, '#14b8a6', 'نیهونیم', 'Nihonium', 'عنصر مصنوعی گروه ۱۳ کشف‌شده در مؤسسه RIKEN ژاپن.', 'Synthetic Group 13 element discovered at RIKEN in Japan.'],
    [114, 'Fl', '[289]', 7, 14, 'post-transition', 'metal', 2, 0, '#14b8a6', 'فلروویم', 'Flerovium', 'عنصر مصنوعی گروه ۱۴ نزدیک به جزیره پایداری هسته‌ای.', 'Synthetic Group 14 element near the predicted island of stability.'],
    [115, 'Mc', '[290]', 7, 15, 'post-transition', 'metal', 1, 0, '#14b8a6', 'مسکوویم', 'Moscovium', 'عنصر فوق‌سنگین گروه ۱۵ با نیمه‌عمر کسری از ثانیه.', 'Superheavy Group 15 element decaying in fractions of a second.'],
    [116, 'Lv', '[293]', 7, 16, 'post-transition', 'metal', 2, 0, '#14b8a6', 'لیورموریم', 'Livermorium', 'عنصر مصنوعی گروه ۱۶ نام‌گذاری‌شده به یاد آزمایشگاه لیورمور.', 'Synthetic Group 16 element named after Livermore Laboratory.'],
    [117, 'Ts', '[294]', 7, 17, 'halogen', 'nonmetal', -1, -1, '#7c3aed', 'تنسین', 'Tennessine', 'دومین عنصر سنگین جدول در گروه هالوژن‌ها.', 'Second-heaviest known element, sitting in the halogen group.'],
    [118, 'Og', '[294]', 7, 18, 'noble', 'noble', 0, 0, '#6366f1', 'اوگانسون', 'Oganesson', 'سنگین‌ترین عنصر شناخته‌شده جدول تناوبی با عدد اتمی ۱۱۸.', 'Heaviest known element (Z = 118), completing Period 7.'],

    // Lanthanides (Row 9, Cols 4–18)
    [57, 'La', '138.91', 9, 4, 'lanthanide', 'metal', 3, 0, '#f472b6', 'لانتان', 'Lanthanum', 'نخستین عنصر سری لانتانیدها با کاربرد در لنزهای دوربین و باتری‌ها.', 'First element of the lanthanide series; used in optics and batteries.'],
    [58, 'Ce', '140.12', 9, 5, 'lanthanide', 'metal', 3, 0, '#ec4899', 'سریم', 'Cerium', 'فراوان‌ترین عنصر خاکی نادر با کاربرد در کاتالیزورها و شیشه.', 'Most abundant rare-earth metal; used in catalysts and glass polishing.'],
    [59, 'Pr', '140.91', 9, 6, 'lanthanide', 'metal', 3, 0, '#f472b6', 'پرازئودیمیم', 'Praseodymium', 'در ساخت آهنرباهای قوی و شیشه‌های محافظ جوشکاری کاربرد دارد.', 'Used in strong permanent magnets and welder’s safety glass.'],
    [60, 'Nd', '144.24', 9, 7, 'lanthanide', 'metal', 3, 0, '#ec4899', 'نئودیمیم', 'Neodymium', 'قوی‌ترین آهنرباهای دائمی جهان (NdFeB) از آن ساخته می‌شوند.', 'Forms the world’s strongest permanent magnets (NdFeB).'],
    [61, 'Pm', '[145]', 9, 8, 'lanthanide', 'metal', 3, 0, '#f472b6', 'پرومتیم', 'Promethium', 'تنها لانتانید کاملاً رادیواکتیو با کاربرد در باتری‌های هسته‌ای.', 'The only radioactive lanthanide, used in beta-voltaic cells.'],
    [62, 'Sm', '150.36', 9, 9, 'lanthanide', 'metal', 3, 0, '#ec4899', 'ساماریم', 'Samarium', 'در آهنرباهای مقاوم به دما و درمان برخی سرطان‌ها به کار می‌رود.', 'Used in high-temperature magnets and cancer radiotherapy.'],
    [63, 'Eu', '151.96', 9, 10, 'lanthanide', 'metal', 3, 0, '#f472b6', 'یوروپیم', 'Europium', 'مسئول نور قرمز در صفحه‌نمایش‌ها و جوهر امنیتی اسکناس‌ها.', 'Produces vivid red phosphors in displays and anti-counterfeit inks.'],
    [64, 'Gd', '157.25', 9, 11, 'lanthanide', 'metal', 3, 0, '#ec4899', 'گادولینیم', 'Gadolinium', 'به عنوان ماده حاجب در تصویربرداری MRI استفاده می‌شود.', 'Widely used as a contrast agent in MRI medical scans.'],
    [65, 'Tb', '158.93', 9, 12, 'lanthanide', 'metal', 3, 0, '#f472b6', 'تربیم', 'Terbium', 'در فسفرهای سبز، لیزرهای حالت جامد و حسگرهای صوتی به کار می‌رود.', 'Used in green phosphors, solid-state lasers, and sonar actuators.'],
    [66, 'Dy', '162.50', 9, 13, 'lanthanide', 'metal', 3, 0, '#ec4899', 'دیسپروزیم', 'Dysprosium', 'مقاومت حرارتی آهنرباهای نئودیمیمی را در خودروهای برقی افزایش می‌دهد.', 'Boosts heat tolerance of EV traction-motor magnets.'],
    [67, 'Ho', '164.93', 9, 14, 'lanthanide', 'metal', 3, 0, '#f472b6', 'هولمیم', 'Holmium', 'بالاترین گشتاور مغناطیسی را در بین عناصر دارد و در لیزرهای جراحی به کار می‌رود.', 'Possesses the highest magnetic moment; used in surgical lasers.'],
    [68, 'Er', '167.26', 9, 15, 'lanthanide', 'metal', 3, 0, '#ec4899', 'اربیم', 'Erbium', 'عنصر کلیدی در تقویت‌کننده‌های فیبر نوری اینترنت جهانی.', 'Essential dopant for long-distance optical fiber amplifiers.'],
    [69, 'Tm', '168.93', 9, 16, 'lanthanide', 'metal', 3, 0, '#f472b6', 'تولیم', 'Thulium', 'در دستگاه‌های پرتو ایکس قابل حمل و لیزرهای دقیق کاربرد دارد.', 'Used in portable X-ray sources and medical fiber lasers.'],
    [70, 'Yb', '173.05', 9, 17, 'lanthanide', 'metal', 3, 0, '#ec4899', 'ایتربیم', 'Ytterbium', 'در لیزرهای صنعتی، فولاد ضدزنگ و ساعت‌های اتمی دقیق کاربرد دارد.', 'Used in industrial fiber lasers and ultra-precise optical clocks.'],
    [71, 'Lu', '174.97', 9, 18, 'lanthanide', 'metal', 3, 0, '#f472b6', 'لوتتیم', 'Lutetium', 'سنگین‌ترین و سخت‌ترین لانتانید با کاربرد در اسکنرهای PET.', 'Densest and hardest lanthanide; used in PET scan detectors.'],

    // Actinides (Row 10, Cols 4–18)
    [89, 'Ac', '[227]', 10, 4, 'actinide', 'metal', 3, 0, '#fb923c', 'اکتینیم', 'Actinium', 'عنصر رادیواکتیو آغازگر سری اکتینیدها که در نور آبی می‌درخشد.', 'Radioactive starter of the actinide series with a faint blue glow.'],
    [90, 'Th', '232.04', 10, 5, 'actinide', 'metal', 4, 0, '#f97316', 'توریم', 'Thorium', 'اکتینید کم‌خطرتر با کاربرد در راکتورهای نسل آینده و سرامیک‌های نسوز.', 'Weakly radioactive actinide studied for next-generation reactors.'],
    [91, 'Pa', '231.04', 10, 6, 'actinide', 'metal', 5, 0, '#fb923c', 'پروتاکتینیم', 'Protactinium', 'عنصر نادر، متراکم و رادیواکتیو در سنگ معدن اورانیم.', 'Rare, dense, radioactive metal found in trace uranium ores.'],
    [92, 'U', '238.03', 10, 7, 'actinide', 'metal', 6, 0, '#22c55e', 'اورانیم', 'Uranium', 'سوخت اصلی نیروگاه‌های هسته‌ای؛ ایزوتوپ U-235 شکافت‌پذیر است.', 'Primary fuel for nuclear power reactors (fissile U-235).'],
    [93, 'Np', '[237]', 10, 8, 'actinide', 'metal', 5, 0, '#fb923c', 'نپتونیم', 'Neptunium', 'نخستین عنصر فرااورانیم که در سال ۱۹۴۰ ساخته شد.', 'First synthetic transuranium element, produced in 1940.'],
    [94, 'Pu', '[244]', 10, 9, 'actinide', 'metal', 4, 0, '#f97316', 'پلوتونیم', 'Plutonium', 'عنصر شکافت‌پذیر با کاربرد در منابع تغذیه فضاپیماهای دوربرد.', 'Fissile actinide used in deep-space RTG power generators.'],
    [95, 'Am', '[243]', 10, 10, 'actinide', 'metal', 3, 0, '#fb923c', 'امریسیم', 'Americium', 'ایزوتوپ Am-241 در آشکارسازهای دود خانگی به کار می‌رود.', 'Am-241 is commonly used in household ionization smoke detectors.'],
    [96, 'Cm', '[247]', 10, 11, 'actinide', 'metal', 3, 0, '#f97316', 'کوریم', 'Curium', 'به افتخار ماری و پیر کوری نام‌گذاری شده و منبع پرتو آلفا است.', 'Named after Marie and Pierre Curie; used in Mars rover spectrometers.'],
    [97, 'Bk', '[247]', 10, 12, 'actinide', 'metal', 3, 0, '#fb923c', 'برکلیم', 'Berkelium', 'عنصر مصنوعی رادیواکتیو برای سنتز عناصر فوق‌سنگین‌تر.', 'Synthetic radioactive actinide used to synthesize heavier elements.'],
    [98, 'Cf', '[251]', 10, 13, 'actinide', 'metal', 3, 0, '#f97316', 'کالیفرنیم', 'Californium', 'منبع قدرتمند نوترون برای راه‌اندازی راکتورها و آنالیز مواد.', 'Strong neutron emitter used to start nuclear reactors and test materials.'],
    [99, 'Es', '[252]', 10, 14, 'actinide', 'metal', 3, 0, '#fb923c', 'اینشتینیم', 'Einsteinium', 'عنصر مصنوعی نام‌گذاری‌شده به افتخار آلبرت اینشتین.', 'Synthetic actinide named in honor of Albert Einstein.'],
    [100, 'Fm', '[257]', 10, 15, 'actinide', 'metal', 3, 0, '#f97316', 'فرمیم', 'Fermium', 'سنگین‌ترین عنصری که با بمباران نوترونی ساخته می‌شود.', 'Heaviest element producible by neutron bombardment of lighter actinides.'],
    [101, 'Md', '[258]', 10, 16, 'actinide', 'metal', 3, 0, '#fb923c', 'مندلیفیم', 'Mendelevium', 'به افتخار دیمیتری مندلیف، طراح جدول تناوبی، نام‌گذاری شده است.', 'Named after Dmitri Mendeleev, creator of the periodic table.'],
    [102, 'No', '[259]', 10, 17, 'actinide', 'metal', 2, 0, '#f97316', 'نوبلیم', 'Nobelium', 'عنصر مصنوعی کوتاه‌عمر نام‌گذاری‌شده به یاد آلفرد نوبل.', 'Short-lived synthetic actinide named after Alfred Nobel.'],
    [103, 'Lr', '[266]', 10, 18, 'actinide', 'metal', 3, 0, '#fb923c', 'لارنسیم', 'Lawrencium', 'واپسین عنصر سری اکتینیدها با عدد اتمی ۱۰۳.', 'Final element of the actinide series (atomic number 103).']
  ];

  EXTRA_ELEMENTS_118.forEach((t) => {
    const [z, sym, mass, row, col, fam, role, ox, negOx, color, faName, enName, faDesc, enDesc] = t;
    const famMeta = EXTRA_FAMILY_META[fam] || { fa: fam, en: fam };
    const entry = {
      z,
      sym,
      mass,
      row,
      col,
      fam,
      role,
      ox,
      color,
      fa: { name: faName, famLabel: famMeta.fa, desc: faDesc },
      en: { name: enName, famLabel: famMeta.en, desc: enDesc }
    };
    if (negOx < 0) entry.negOx = negOx;
    ELEMENTS.push(entry);
  });
  ELEMENTS.sort((a, b) => a.z - b.z);

  const COMPOUNDS = {
    H2O: {
      formula: 'H₂O',
      elements: ['H', 'O'],
      fa: {
        name: 'آب',
        bondType: 'کووالانسی قطبی',
        explanation: 'دو اتم هیدروژن الکترون‌های خود را با یک اتم اکسیژن به اشتراک می‌گذارند (نسبت ۲ به ۱). اکسیژن الکترون‌ها را بیشتر به سمت خود می‌کشد و آب را قطبی می‌کند.'
      },
      en: {
        name: 'Water',
        bondType: 'Polar Covalent',
        explanation: 'Two hydrogen atoms share electrons with one oxygen atom (2 H : 1 O). Oxygen pulls shared electrons closer, creating slight polarity that makes water a universal solvent.'
      },
      svg: `
        <line x1="140" y1="62" x2="90" y2="104" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
        <line x1="140" y1="62" x2="190" y2="104" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
        <circle cx="140" cy="62" r="24" fill="#ef4444" stroke="#fca5a5" stroke-width="2"/>
        <text x="140" y="67" text-anchor="middle" fill="#fff" font-weight="700" font-size="14">O</text>
        <circle cx="90" cy="104" r="16" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
        <text x="90" y="109" text-anchor="middle" fill="#0f172a" font-weight="700" font-size="12">H</text>
        <circle cx="190" cy="104" r="16" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
        <text x="190" y="109" text-anchor="middle" fill="#0f172a" font-weight="700" font-size="12">H</text>
      `
    },
    CO2: {
      formula: 'CO₂',
      elements: ['C', 'O'],
      fa: {
        name: 'کربن دی‌اکسید',
        bondType: 'کووالانسی (پیوند دوگانه)',
        explanation: 'یک اتم کربن مرکزی با دو اتم اکسیژن پیوند کووالانسی دوگانه (O=C=O) در یک آرایش خطی با زاویه ۱۸۰ درجه برقرار می‌کند.'
      },
      en: {
        name: 'Carbon Dioxide',
        bondType: 'Covalent (Double Bonds)',
        explanation: 'One central carbon atom forms double covalent bonds with two oxygen atoms (O=C=O) in a straight 180° linear arrangement.'
      },
      svg: `
        <line x1="72" y1="70" x2="140" y2="70" stroke="#94a3b8" stroke-width="3"/>
        <line x1="72" y1="80" x2="140" y2="80" stroke="#94a3b8" stroke-width="3"/>
        <line x1="140" y1="70" x2="208" y2="70" stroke="#94a3b8" stroke-width="3"/>
        <line x1="140" y1="80" x2="208" y2="80" stroke="#94a3b8" stroke-width="3"/>
        <circle cx="140" cy="75" r="23" fill="#475569" stroke="#94a3b8" stroke-width="2"/>
        <text x="140" y="80" text-anchor="middle" fill="#fff" font-weight="700" font-size="14">C</text>
        <circle cx="72" cy="75" r="20" fill="#ef4444" stroke="#fca5a5" stroke-width="2"/>
        <text x="72" y="80" text-anchor="middle" fill="#fff" font-weight="700" font-size="13">O</text>
        <circle cx="208" cy="75" r="20" fill="#ef4444" stroke="#fca5a5" stroke-width="2"/>
        <text x="208" y="80" text-anchor="middle" fill="#fff" font-weight="700" font-size="13">O</text>
      `
    },
    CH4: {
      formula: 'CH₄',
      elements: ['C', 'H'],
      fa: {
        name: 'متان',
        bondType: 'کووالانسی ناقطبی',
        explanation: 'کربن با چهار اتم هیدروژن پیوند کووالانسی یگانه می‌سازد که در یک ساختار سه‌بعدی چهاروجهی متقارن (۱۰۹٫۵°) چیده شده‌اند.'
      },
      en: {
        name: 'Methane',
        bondType: 'Nonpolar Covalent',
        explanation: 'Carbon shares four single covalent bonds with four hydrogen atoms arranged in a symmetric 3D tetrahedron (109.5° bond angles).'
      },
      svg: `
        <line x1="140" y1="75" x2="140" y2="28" stroke="#94a3b8" stroke-width="4"/>
        <line x1="140" y1="75" x2="90" y2="112" stroke="#94a3b8" stroke-width="4"/>
        <line x1="140" y1="75" x2="190" y2="112" stroke="#94a3b8" stroke-width="4"/>
        <line x1="140" y1="75" x2="140" y2="124" stroke="#64748b" stroke-width="4"/>
        <circle cx="140" cy="75" r="22" fill="#475569" stroke="#94a3b8" stroke-width="2"/>
        <text x="140" y="80" text-anchor="middle" fill="#fff" font-weight="700" font-size="14">C</text>
        <circle cx="140" cy="28" r="14" fill="#e2e8f0"/><text x="140" y="32" text-anchor="middle" fill="#0f172a" font-weight="700" font-size="11">H</text>
        <circle cx="90" cy="112" r="14" fill="#e2e8f0"/><text x="90" y="116" text-anchor="middle" fill="#0f172a" font-weight="700" font-size="11">H</text>
        <circle cx="190" cy="112" r="14" fill="#e2e8f0"/><text x="190" y="116" text-anchor="middle" fill="#0f172a" font-weight="700" font-size="11">H</text>
        <circle cx="140" cy="124" r="13" fill="#cbd5e1"/><text x="140" y="128" text-anchor="middle" fill="#0f172a" font-weight="700" font-size="11">H</text>
      `
    },
    NaCl: {
      formula: 'NaCl',
      elements: ['Na', 'Cl'],
      fa: {
        name: 'سدیم کلرید (نمک خوراکی)',
        bondType: 'شبکه بلوری یونی',
        explanation: 'سدیم یک الکترون ظرفیت به کلر منتقل می‌کند و کاتیون Na⁺ و آنیون Cl⁻ با نسبت ۱ به ۱ یک بلور یونی پایدار می‌سازند.'
      },
      en: {
        name: 'Sodium Chloride',
        bondType: 'Ionic Crystal Lattice',
        explanation: 'Sodium transfers one valence electron to chlorine, producing Na⁺ cations and Cl⁻ anions held together in a 1:1 repeating cubic ionic crystal.'
      },
      svg: `
        <line x1="100" y1="75" x2="180" y2="75" stroke="#38bdf8" stroke-width="3" stroke-dasharray="5 4"/>
        <circle cx="100" cy="75" r="22" fill="#8b5cf6" stroke="#c4b5fd" stroke-width="2"/>
        <text x="100" y="80" text-anchor="middle" fill="#fff" font-weight="700" font-size="13">Na⁺</text>
        <circle cx="180" cy="75" r="28" fill="#10b981" stroke="#6ee7b7" stroke-width="2"/>
        <text x="180" y="80" text-anchor="middle" fill="#042f2e" font-weight="700" font-size="14">Cl⁻</text>
      `
    },
    NH3: {
      formula: 'NH₃',
      elements: ['N', 'H'],
      fa: {
        name: 'آمونیاک',
        bondType: 'کووالانسی قطبی',
        explanation: 'نیتروژن با سه اتم هیدروژن پیوند برقرار می‌کند و یک جفت الکترون ناپیوندی دارد که شکل هرمی مثلثی ایجاد می‌کند.'
      },
      en: {
        name: 'Ammonia',
        bondType: 'Polar Covalent',
        explanation: 'Nitrogen bonds with three hydrogen atoms and retains one non-bonding lone pair, creating a trigonal pyramidal shape.'
      },
      svg: `
        <line x1="140" y1="54" x2="90" y2="108" stroke="#94a3b8" stroke-width="4"/>
        <line x1="140" y1="54" x2="140" y2="116" stroke="#94a3b8" stroke-width="4"/>
        <line x1="140" y1="54" x2="190" y2="108" stroke="#94a3b8" stroke-width="4"/>
        <circle cx="140" cy="54" r="22" fill="#3b82f6" stroke="#93c5fd" stroke-width="2"/>
        <text x="140" y="59" text-anchor="middle" fill="#fff" font-weight="700" font-size="14">N</text>
        <circle cx="90" cy="108" r="14" fill="#e2e8f0"/><text x="90" y="112" text-anchor="middle" fill="#0f172a" font-weight="700" font-size="11">H</text>
        <circle cx="140" cy="116" r="14" fill="#e2e8f0"/><text x="140" y="120" text-anchor="middle" fill="#0f172a" font-weight="700" font-size="11">H</text>
        <circle cx="190" cy="108" r="14" fill="#e2e8f0"/><text x="190" y="112" text-anchor="middle" fill="#0f172a" font-weight="700" font-size="11">H</text>
      `
    },
    HCl: {
      formula: 'HCl',
      elements: ['H', 'Cl'],
      fa: {
        name: 'هیدروژن کلرید',
        bondType: 'کووالانسی قطبی',
        explanation: 'هیدروژن و کلر یک جفت الکترون به اشتراک می‌گذارند. هنگام حل شدن در آب به‌طور کامل یونیزه شده و هیدروکلریک اسید می‌سازد.'
      },
      en: {
        name: 'Hydrogen Chloride',
        bondType: 'Polar Covalent',
        explanation: 'Hydrogen and chlorine share one pair of electrons. When dissolved in water, it ionizes completely into hydrochloric acid.'
      },
      svg: `
        <line x1="102" y1="75" x2="174" y2="75" stroke="#94a3b8" stroke-width="5"/>
        <circle cx="102" cy="75" r="17" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
        <text x="102" y="80" text-anchor="middle" fill="#0f172a" font-weight="700" font-size="12">H</text>
        <circle cx="174" cy="75" r="27" fill="#10b981" stroke="#6ee7b7" stroke-width="2"/>
        <text x="174" y="80" text-anchor="middle" fill="#042f2e" font-weight="700" font-size="14">Cl</text>
      `
    },
    CaCO3: {
      formula: 'CaCO₃',
      elements: ['Ca', 'C', 'O'],
      fa: {
        name: 'کلسیم کربنات',
        bondType: 'یونی + بنیان چنداتمی کووالانسی',
        explanation: 'یون کلسیم (Ca²⁺) با بنیان کربنات (CO₃²⁻) پیوند یونی برقرار می‌کند؛ در یون کربنات، کربن با سه اکسیژن پیوند کووالانسی دارد. در سنگ مرمر و گچ یافت می‌شود.'
      },
      en: {
        name: 'Calcium Carbonate',
        bondType: 'Ionic + Covalent Polyatomic Ion',
        explanation: 'Calcium ions (Ca²⁺) bond ionically with carbonate ions (CO₃²⁻), where carbon is covalently bonded to three oxygens. Found in chalk, marble, and seashells.'
      },
      svg: `
        <circle cx="76" cy="75" r="21" fill="#f59e0b" stroke="#fde68a" stroke-width="2"/>
        <text x="76" y="80" text-anchor="middle" fill="#0f172a" font-weight="700" font-size="12">Ca²⁺</text>
        <line x1="168" y1="75" x2="168" y2="34" stroke="#94a3b8" stroke-width="4"/>
        <line x1="168" y1="75" x2="132" y2="105" stroke="#94a3b8" stroke-width="4"/>
        <line x1="168" y1="75" x2="204" y2="105" stroke="#94a3b8" stroke-width="4"/>
        <circle cx="168" cy="75" r="18" fill="#475569"/><text x="168" y="80" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">C</text>
        <circle cx="168" cy="34" r="15" fill="#ef4444"/><text x="168" y="38" text-anchor="middle" fill="#fff" font-weight="700" font-size="11">O</text>
        <circle cx="132" cy="105" r="15" fill="#ef4444"/><text x="132" y="109" text-anchor="middle" fill="#fff" font-weight="700" font-size="11">O</text>
        <circle cx="204" cy="105" r="15" fill="#ef4444"/><text x="204" y="109" text-anchor="middle" fill="#fff" font-weight="700" font-size="11">O</text>
      `
    },
    MgO: {
      formula: 'MgO',
      elements: ['Mg', 'O'],
      fa: {
        name: 'منیزیم اکسید',
        bondType: 'ترکیب یونی',
        explanation: 'منیزیم دو الکترون ظرفیت را به اکسیژن منتقل می‌کند و یون‌های Mg²⁺ و O²⁻ یک جامد یونی با پیوند قوی می‌سازند.'
      },
      en: {
        name: 'Magnesium Oxide',
        bondType: 'Ionic Compound',
        explanation: 'Magnesium transfers two valence electrons to oxygen, forming Mg²⁺ and O²⁻ ions arranged in a tightly bonded ionic solid.'
      },
      svg: `
        <line x1="104" y1="75" x2="176" y2="75" stroke="#38bdf8" stroke-width="3" stroke-dasharray="5 4"/>
        <circle cx="104" cy="75" r="22" fill="#f59e0b" stroke="#fde68a" stroke-width="2"/>
        <text x="104" y="80" text-anchor="middle" fill="#0f172a" font-weight="700" font-size="12">Mg²⁺</text>
        <circle cx="176" cy="75" r="24" fill="#ef4444" stroke="#fca5a5" stroke-width="2"/>
        <text x="176" y="80" text-anchor="middle" fill="#fff" font-weight="700" font-size="13">O²⁻</text>
      `
    },
    C2H5OH: {
      formula: 'C₂H₅OH',
      elements: ['C', 'H', 'O'],
      fa: {
        name: 'اتانول',
        bondType: 'کووالانسی آلی',
        explanation: 'دو اتم کربن به یکدیگر متصل شده و به پنج اتم هیدروژن و یک گروه هیدروکسیل (–OH) پیوند کووالانسی برقرار می‌کنند.'
      },
      en: {
        name: 'Ethanol',
        bondType: 'Organic Covalent',
        explanation: 'Two carbon atoms bond together and link covalently to five hydrogen atoms and a polar hydroxyl (–OH) group.'
      },
      svg: `
        <line x1="80" y1="75" x2="140" y2="75" stroke="#94a3b8" stroke-width="4"/>
        <line x1="140" y1="75" x2="195" y2="55" stroke="#94a3b8" stroke-width="4"/>
        <line x1="195" y1="55" x2="230" y2="80" stroke="#94a3b8" stroke-width="3"/>
        <circle cx="80" cy="75" r="18" fill="#475569" stroke="#94a3b8" stroke-width="2"/><text x="80" y="80" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">C</text>
        <circle cx="140" cy="75" r="18" fill="#475569" stroke="#94a3b8" stroke-width="2"/><text x="140" y="80" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">C</text>
        <circle cx="195" cy="55" r="17" fill="#ef4444" stroke="#fca5a5" stroke-width="2"/><text x="195" y="60" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">O</text>
        <circle cx="230" cy="80" r="12" fill="#e2e8f0"/><text x="230" y="84" text-anchor="middle" fill="#0f172a" font-weight="700" font-size="10">H</text>
      `
    },
    H2SO4: {
      formula: 'H₂SO₄',
      elements: ['H', 'S', 'O'],
      fa: {
        name: 'سولفوریک اسید',
        bondType: 'اسید اکسیژن‌دار کووالانسی',
        explanation: 'گوگرد مرکزی به چهار اتم اکسیژن متصل است که دو تای آن‌ها به هیدروژن وصل هستند. در آب به‌راحتی یون H⁺ آزاد می‌کند.'
      },
      en: {
        name: 'Sulfuric Acid',
        bondType: 'Covalent Oxyacid',
        explanation: 'A central sulfur atom bonds to four oxygen atoms, two of which carry hydrogen atoms that readily ionize in water.'
      },
      svg: `
        <line x1="140" y1="75" x2="140" y2="32" stroke="#94a3b8" stroke-width="3.5"/>
        <line x1="140" y1="75" x2="140" y2="118" stroke="#94a3b8" stroke-width="3.5"/>
        <line x1="140" y1="75" x2="88" y2="75" stroke="#94a3b8" stroke-width="3.5"/>
        <line x1="140" y1="75" x2="192" y2="75" stroke="#94a3b8" stroke-width="3.5"/>
        <circle cx="140" cy="75" r="20" fill="#eab308" stroke="#fef08a" stroke-width="2"/><text x="140" y="80" text-anchor="middle" fill="#0f172a" font-weight="700" font-size="13">S</text>
        <circle cx="140" cy="32" r="14" fill="#ef4444"/><text x="140" y="36" text-anchor="middle" fill="#fff" font-weight="700" font-size="11">O</text>
        <circle cx="140" cy="118" r="14" fill="#ef4444"/><text x="140" y="122" text-anchor="middle" fill="#fff" font-weight="700" font-size="11">O</text>
        <circle cx="88" cy="75" r="14" fill="#ef4444"/><text x="88" y="79" text-anchor="middle" fill="#fff" font-weight="700" font-size="11">O</text>
        <circle cx="192" cy="75" r="14" fill="#ef4444"/><text x="192" y="79" text-anchor="middle" fill="#fff" font-weight="700" font-size="11">O</text>
        <circle cx="52" cy="75" r="11" fill="#e2e8f0"/><text x="52" y="79" text-anchor="middle" fill="#0f172a" font-weight="700" font-size="10">H</text>
        <circle cx="228" cy="75" r="11" fill="#e2e8f0"/><text x="228" y="79" text-anchor="middle" fill="#0f172a" font-weight="700" font-size="10">H</text>
      `
    },
    NaOH: {
      formula: 'NaOH',
      elements: ['Na', 'O', 'H'],
      fa: {
        name: 'سدیم هیدروکسید',
        bondType: 'یونی + گروه هیدروکسید',
        explanation: 'کاتیون سدیم (Na⁺) با آنیون هیدروکسید (OH⁻) پیوند یونی می‌سازد و در آب باز قوی ایجاد می‌کند.'
      },
      en: {
        name: 'Sodium Hydroxide',
        bondType: 'Ionic + Hydroxide Base',
        explanation: 'Sodium cations (Na⁺) pair ionically with hydroxide anions (OH⁻), forming a classic strong base in aqueous solution.'
      },
      svg: `
        <line x1="92" y1="75" x2="154" y2="75" stroke="#38bdf8" stroke-width="3" stroke-dasharray="5 4"/>
        <line x1="166" y1="75" x2="212" y2="75" stroke="#94a3b8" stroke-width="4"/>
        <circle cx="92" cy="75" r="21" fill="#8b5cf6" stroke="#c4b5fd" stroke-width="2"/><text x="92" y="80" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">Na⁺</text>
        <circle cx="166" cy="75" r="20" fill="#ef4444" stroke="#fca5a5" stroke-width="2"/><text x="166" y="80" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">O</text>
        <circle cx="212" cy="75" r="14" fill="#e2e8f0"/><text x="212" y="79" text-anchor="middle" fill="#0f172a" font-weight="700" font-size="11">H</text>
      `
    },
    Fe2O3: {
      formula: 'Fe₂O₃',
      elements: ['Fe', 'O'],
      fa: {
        name: 'آهن(III) اکسید (زنگ آهن)',
        bondType: 'اکسید فلز واسطه / یونی',
        explanation: 'یون‌های Fe³⁺ و O²⁻ با نسبت ۲ به ۳ در شبکه بلوری اکسید آهن قرار می‌گیرند که همان ترکیب اصلی زنگ آهن سرخرنگ است.'
      },
      en: {
        name: 'Iron(III) Oxide (Rust)',
        bondType: 'Ionic Transition Oxide',
        explanation: 'Fe³⁺ and O²⁻ ions combine in a 2:3 crystalline lattice, forming the familiar reddish-brown oxide found in rust and hematite.'
      },
      svg: `
        <line x1="88" y1="75" x2="140" y2="75" stroke="#38bdf8" stroke-width="3" stroke-dasharray="4 3"/>
        <line x1="140" y1="75" x2="192" y2="75" stroke="#38bdf8" stroke-width="3" stroke-dasharray="4 3"/>
        <circle cx="88" cy="75" r="20" fill="#64748b" stroke="#cbd5e1" stroke-width="2"/><text x="88" y="80" text-anchor="middle" fill="#fff" font-weight="700" font-size="11">Fe³⁺</text>
        <circle cx="140" cy="75" r="20" fill="#ef4444" stroke="#fca5a5" stroke-width="2"/><text x="140" y="80" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">O²⁻</text>
        <circle cx="192" cy="75" r="20" fill="#64748b" stroke="#cbd5e1" stroke-width="2"/><text x="192" y="80" text-anchor="middle" fill="#fff" font-weight="700" font-size="11">Fe³⁺</text>
      `
    },
    FeS: {
      formula: 'FeS', elements: ['Fe', 'S'],
      fa: { name: 'آهن(II) سولفید', bondType: 'ترکیب یونی فلز واسطه', explanation: 'آهن و گوگرد با حرارت مستقیم واکنش داده و ترکیب یونی تیره آهن(II) سولفید (Fe²⁺ و S²⁻) می‌سازند.' },
      en: { name: 'Iron(II) Sulfide', bondType: 'Ionic Transition Sulfide', explanation: 'Iron and sulfur combine upon heating to form iron(II) sulfide (Fe²⁺ and S²⁻) in a 1:1 ratio.' }
    },
    CuSO4: {
      formula: 'CuSO₄', elements: ['Cu', 'S', 'O'],
      fa: { name: 'مس(II) سولفات', bondType: 'یونی + یون چنداتمی سولفات', explanation: 'یون مس(II) (Cu²⁺) با یون سولفات (SO₄²⁻) ترکیب می‌شود؛ بلور آبدار آن آبی درخشان است.' },
      en: { name: 'Copper(II) Sulfate', bondType: 'Ionic + Polyatomic Sulfate', explanation: 'Copper(II) ions (Cu²⁺) pair with sulfate anions (SO₄²⁻), forming vivid blue hydrated crystals.' }
    },
    FeSO4: {
      formula: 'FeSO₄', elements: ['Fe', 'S', 'O'],
      fa: { name: 'آهن(II) سولفات', bondType: 'یونی + یون چنداتمی سولفات', explanation: 'کاتیون Fe²⁺ با آنیون سولفات (SO₄²⁻) ترکیب می‌شود و در واکنش جابه‌جایی آهن با مس(II) سولفات محلول سبز کمرنگ تولید می‌کند.' },
      en: { name: 'Iron(II) Sulfate', bondType: 'Ionic + Polyatomic Sulfate', explanation: 'Iron(II) cations (Fe²⁺) pair with sulfate anions (SO₄²⁻), giving a characteristic pale green solution.' }
    },
    NaHCO3: {
      formula: 'NaHCO₃', elements: ['Na', 'H', 'C', 'O'],
      fa: { name: 'سدیم بی‌کربنات (جوش شیرین)', bondType: 'یونی + بنیان بی‌کربنات', explanation: 'از یون سدیم (Na⁺) و بنیان چنداتمی بی‌کربنات (HCO₃⁻) تشکیل شده است؛ یک باز ملایم خانگی است که با اسیدها گاز CO₂ آزاد می‌کند.' },
      en: { name: 'Sodium Bicarbonate (Baking Soda)', bondType: 'Ionic + Bicarbonate Ion', explanation: 'Built from Na⁺ cations and polyatomic HCO₃⁻ anions; acts as a mild base and releases CO₂ gas with acids.' }
    },
    Na2CO3: {
      formula: 'Na₂CO₃', elements: ['Na', 'C', 'O'],
      fa: { name: 'سدیم کربنات (جوش شیرین صنعتی)', bondType: 'ترکیب یونی + کربنات', explanation: 'دو کاتیون Na⁺ بار آنیون کربنات (CO₃²⁻) را خنثی می‌کنند؛ در شیشه‌سازی و نرم‌کردن آب کاربرد فراوان دارد.' },
      en: { name: 'Sodium Carbonate (Soda Ash)', bondType: 'Ionic + Polyatomic Carbonate', explanation: 'Two Na⁺ cations balance one CO₃²⁻ carbonate anion; widely used in glassmaking and water softening.' }
    },
    CaCl2: {
      formula: 'CaCl₂', elements: ['Ca', 'Cl'],
      fa: { name: 'کلسیم کلرید', bondType: 'ترکیب یونی', explanation: 'کلسیم دو الکترون به دو اتم کلر می‌دهد تا یون Ca²⁺ و دو یون Cl⁻ با نسبت ۱ به ۲ بسازند.' },
      en: { name: 'Calcium Chloride', bondType: 'Ionic Halide', explanation: 'Calcium donates two electrons to two chlorine atoms, forming one Ca²⁺ and two Cl⁻ ions in a 1:2 ratio.' }
    },
    Al2O3: {
      formula: 'Al₂O₃', elements: ['Al', 'O'],
      fa: { name: 'آلومینیوم اکسید (آلومینا)', bondType: 'اکسید یونی-کووالانسی بسیار سخت', explanation: 'یون‌های Al³⁺ و O²⁻ با نسبت ۲ به ۳ یک لایه اکسیدی بسیار سخت و مقاوم در برابر خوردگی روی فلز آلومینیوم می‌سازند.' },
      en: { name: 'Aluminum Oxide (Alumina)', bondType: 'Hard Amphoteric Oxide', explanation: 'Al³⁺ and O²⁻ ions pack in a 2:3 ratio, forming the ultra-hard, corrosion-resistant oxide found in corundum and sapphire.' }
    },
    SiO2: {
      formula: 'SiO₂', elements: ['Si', 'O'],
      fa: { name: 'سیلیسیم دی‌اکسید (سیلیس / کوارتز)', bondType: 'شبکه کووالانسی غول‌آسا', explanation: 'هر اتم سیلیسیم با چهار اتم اکسیژن در یک شبکه کووالانسی سه‌بعدی پیوند دارد و کانی کوارتز و شن و ماسه را می‌سازد.' },
      en: { name: 'Silicon Dioxide (Silica / Quartz)', bondType: 'Covalent Network Solid', explanation: 'Silicon forms a 3D covalent network with oxygen atoms in a 1:2 ratio, forming quartz crystals and sand.' }
    },
    CuO: {
      formula: 'CuO', elements: ['Cu', 'O'],
      fa: { name: 'مس(II) اکسید', bondType: 'اکسید فلز واسطه / یونی', explanation: 'هنگام گرم کردن مس در هوا، یون‌های Cu²⁺ با O²⁻ ترکیب شده و لایه سیاه‌رنگ مس(II) اکسید می‌سازند.' },
      en: { name: 'Copper(II) Oxide', bondType: 'Ionic Transition Oxide', explanation: 'Heating copper in oxygen produces Cu²⁺ and O²⁻ ions arranged in a black CuO solid.' }
    },
    ZnO: {
      formula: 'ZnO', elements: ['Zn', 'O'],
      fa: { name: 'روی اکسید (توتیا)', bondType: 'اکسید یونی', explanation: 'یون‌های Zn²⁺ و O²⁻ با نسبت ۱ به ۱ ترکیب سفیدرنگ روی اکسید را می‌سازند که در کرم‌های ضدآفتاب و پمادها کاربرد دارد.' },
      en: { name: 'Zinc Oxide', bondType: 'Ionic Oxide', explanation: 'Zn²⁺ and O²⁻ ions form a white 1:1 oxide widely used in sunscreens, ceramics, and rubber.' }
    },
    ZnCl2: {
      formula: 'ZnCl₂', elements: ['Zn', 'Cl'],
      fa: { name: 'روی کلرید', bondType: 'هالید فلزی / یونی', explanation: 'از واکنش فلز روی با هیدروکلریک اسید تولید می‌شود و شامل یک یون Zn²⁺ در برابر دو یون Cl⁻ است.' },
      en: { name: 'Zinc Chloride', bondType: 'Ionic / Polar Metal Halide', explanation: 'Produced when zinc reacts with hydrochloric acid, pairing one Zn²⁺ cation with two Cl⁻ anions.' }
    },
    AgCl: {
      formula: 'AgCl', elements: ['Ag', 'Cl'],
      fa: { name: 'نقره کلرید', bondType: 'نمک یونی نامحلول', explanation: 'یون‌های Ag⁺ و Cl⁻ بلافاصله در آب رسوب سفید نامحلول نقره کلرید می‌سازند که به نور حساس است.' },
      en: { name: 'Silver Chloride', bondType: 'Insoluble Ionic Salt', explanation: 'Ag⁺ and Cl⁻ ions precipitate rapidly as a light-sensitive white solid used in classic analytical testing.' }
    },
    KCl: {
      formula: 'KCl', elements: ['K', 'Cl'],
      fa: { name: 'پتاسیم کلرید', bondType: 'شبکه بلوری یونی', explanation: 'کاتیون پتاسیم (K⁺) و آنیون کلرید (Cl⁻) در شبکه مکعبی ۱ به ۱ قرار می‌گیرند و در آزمون شعله رنگ بنفش کمرنگ می‌دهند.' },
      en: { name: 'Potassium Chloride', bondType: 'Ionic Crystal Lattice', explanation: 'Potassium cations (K⁺) and chloride anions (Cl⁻) form a 1:1 ionic salt widely used in fertilizers and flame tests.' }
    },
    KI: {
      formula: 'KI', elements: ['K', 'I'],
      fa: { name: 'پتاسیم یدید', bondType: 'نمک یونی', explanation: 'از ترکیب پتاسیم (K⁺) و یدید (I⁻) به‌دست می‌آید و به‌عنوان منبع ید در نمک یددار و آزمایش‌های شیمی استفاده می‌شود.' },
      en: { name: 'Potassium Iodide', bondType: 'Ionic Halide Salt', explanation: 'Forms when potassium (K⁺) bonds with iodine (I⁻); used to iodize salt and catalyze peroxide decomposition.' }
    },
    Li2O: {
      formula: 'Li₂O', elements: ['Li', 'O'],
      fa: { name: 'لیتیم اکسید', bondType: 'اکسید قلیایی یونی', explanation: 'دو یون Li⁺ بار یک یون اکسیژن O²⁻ را متعادل می‌کنند و اکسید سفید سبک لیتیم را می‌سازند.' },
      en: { name: 'Lithium Oxide', bondType: 'Ionic Alkali Oxide', explanation: 'Two Li⁺ ions balance one O²⁻ ion, forming a lightweight alkali metal oxide.' }
    },
    SO2: {
      formula: 'SO₂', elements: ['S', 'O'],
      fa: { name: 'گوگرد دی‌اکسید', bondType: 'کووالانسی قطبی', explanation: 'گوگرد با دو اتم اکسیژن پیوند کووالانسی برقرار می‌کند و یک مولکول خمیده گازی می‌سازد.' },
      en: { name: 'Sulfur Dioxide', bondType: 'Polar Covalent', explanation: 'Sulfur bonds covalently to two oxygen atoms in a bent gas molecule produced during sulfur combustion.' }
    },
    NO2: {
      formula: 'NO₂', elements: ['N', 'O'],
      fa: { name: 'نیتروژن دی‌اکسید', bondType: 'کووالانسی قطبی', explanation: 'نیتروژن و اکسیژن در نسبت ۱ به ۲ گاز قهوه‌ای-قرمز نیتروژن دی‌اکسید را تشکیل می‌دهند.' },
      en: { name: 'Nitrogen Dioxide', bondType: 'Polar Covalent', explanation: 'Nitrogen and oxygen combine in a 1:2 ratio to form reddish-brown nitrogen dioxide gas.' }
    },
    HF: {
      formula: 'HF', elements: ['H', 'F'],
      fa: { name: 'هیدروژن فلوئورید', bondType: 'کووالانسی بشدت قطبی', explanation: 'اختلاف الکترونگاتیوی زیاد بین فلوئور و هیدروژن قوی‌ترین پیوند هیدروژنی را بین مولکول‌های HF ایجاد می‌کند.' },
      en: { name: 'Hydrogen Fluoride', bondType: 'Strongly Polar Covalent', explanation: 'Fluorine’s extreme electronegativity creates strongly polar HF molecules with powerful hydrogen bonding.' }
    },
    H2S: {
      formula: 'H₂S', elements: ['H', 'S'],
      fa: { name: 'هیدروژن سولفید', bondType: 'کووالانسی قطبی', explanation: 'ساختار خمیده مشابه آب دارد؛ گوگرد با دو اتم هیدروژن پیوند کووالانسی یگانه می‌سازد.' },
      en: { name: 'Hydrogen Sulfide', bondType: 'Polar Covalent', explanation: 'Analogous to water’s bent shape, sulfur forms two single covalent bonds with hydrogen.' }
    },
    PCl3: {
      formula: 'PCl₃', elements: ['P', 'Cl'],
      fa: { name: 'فسفر تری‌کلرید', bondType: 'کووالانسی قطبی', explanation: 'یک اتم فسفر با سه اتم کلر پیوند کووالانسی می‌سازد و ساختار هرمی مثلثی مشابه آمونیاک دارد.' },
      en: { name: 'Phosphorus Trichloride', bondType: 'Polar Covalent', explanation: 'Phosphorus shares electron pairs with three chlorine atoms in a trigonal pyramidal molecule.' }
    },
    HNO3: {
      formula: 'HNO₃', elements: ['H', 'N', 'O'],
      fa: { name: 'نیتریک اسید', bondType: 'اسید اکسیژن‌دار قوی', explanation: 'هیدروژن به یکی از اکسیژن‌های گروه نیترات (NO₃⁻) متصل است و در آب کاملاً یونیزه می‌شود.' },
      en: { name: 'Nitric Acid', bondType: 'Strong Oxyacid', explanation: 'Hydrogen bonds to an oxygen of the nitrate group (NO₃⁻), ionizing completely in water.' }
    },
    KNO3: {
      formula: 'KNO₃', elements: ['K', 'N', 'O'],
      fa: { name: 'پتاسیم نیترات (شوره)', bondType: 'یونی + بنیان نیترات', explanation: 'کاتیون پتاسیم (K⁺) با آنیون چنداتمی نیترات (NO₃⁻) یک نمک بلوری یونی پایدار می‌سازد.' },
      en: { name: 'Potassium Nitrate', bondType: 'Ionic + Polyatomic Nitrate', explanation: 'Potassium cations (K⁺) pair ionically with polyatomic nitrate anions (NO₃⁻).' }
    },
    AgNO3: {
      formula: 'AgNO₃', elements: ['Ag', 'N', 'O'],
      fa: { name: 'نقره نیترات', bondType: 'یونی + بنیان نیترات', explanation: 'یون نقره (Ag⁺) با بنیان نیترات (NO₃⁻) نمک محلول نقره نیترات را تشکیل می‌دهد که معرف یون کلرید است.' },
      en: { name: 'Silver Nitrate', bondType: 'Ionic + Polyatomic Nitrate', explanation: 'Silver ions (Ag⁺) bond with nitrate ions (NO₃⁻), forming a classic reagent for testing chloride ions.' }
    },
    KOH: {
      formula: 'KOH', elements: ['K', 'O', 'H'],
      fa: { name: 'پتاسیم هیدروکسید', bondType: 'یونی + گروه هیدروکسید', explanation: 'یون پتاسیم (K⁺) و آنیون هیدروکسید (OH⁻) یک باز قوی و پرکاربرد در ساخت صابون مایع و باتری می‌سازند.' },
      en: { name: 'Potassium Hydroxide', bondType: 'Ionic Strong Base', explanation: 'Potassium cations (K⁺) and hydroxide anions (OH⁻) form a strong alkali base.' }
    },
    CaOH2: {
      formula: 'Ca(OH)₂', elements: ['Ca', 'O', 'H'],
      fa: { name: 'کلسیم هیدروکسید (آب آهک)', bondType: 'یونی + دو گروه هیدروکسید', explanation: 'هر یون کلسیم (Ca²⁺) با دو یون هیدروکسید (OH⁻) ترکیب می‌شود و در شناسایی گاز CO₂ به کار می‌رود.' },
      en: { name: 'Calcium Hydroxide', bondType: 'Ionic Base', explanation: 'One Ca²⁺ ion balances two OH⁻ ions; its aqueous solution (limewater) turns cloudy with CO₂.' }
    },
    CaSO4: {
      formula: 'CaSO₄', elements: ['Ca', 'S', 'O'],
      fa: { name: 'کلسیم سولفات (گچ)', bondType: 'یونی + بنیان سولفات', explanation: 'کاتیون کلسیم (Ca²⁺) با آنیون سولفات (SO₄²⁻) ترکیب شده و کانی ژیپس و گچ ساختمانی را می‌سازد.' },
      en: { name: 'Calcium Sulfate', bondType: 'Ionic + Polyatomic Sulfate', explanation: 'Calcium ions (Ca²⁺) pair with sulfate ions (SO₄²⁻) to form gypsum and plaster.' }
    },
    ZnSO4: {
      formula: 'ZnSO₄', elements: ['Zn', 'S', 'O'],
      fa: { name: 'روی سولفات', bondType: 'یونی + بنیان سولفات', explanation: 'کاتیون روی (Zn²⁺) و آنیون سولفات (SO₄²⁻) نمک سفید و محلول روی سولفات را می‌سازند.' },
      en: { name: 'Zinc Sulfate', bondType: 'Ionic + Polyatomic Sulfate', explanation: 'Zinc cations (Zn²⁺) combine with sulfate anions (SO₄²⁻) to form a soluble white salt.' }
    },
    Na2SO4: {
      formula: 'Na₂SO₄', elements: ['Na', 'S', 'O'],
      fa: { name: 'سدیم سولفات', bondType: 'یونی + بنیان سولفات', explanation: 'دو یون سدیم (Na⁺) بار یک یون سولفات (SO₄²⁻) را متعادل کرده و بلور سدیم سولفات می‌سازند.' },
      en: { name: 'Sodium Sulfate', bondType: 'Ionic + Polyatomic Sulfate', explanation: 'Two Na⁺ ions balance one SO₄²⁻ sulfate anion in a neutral crystalline salt.' }
    },
    MgSO4: {
      formula: 'MgSO₄', elements: ['Mg', 'S', 'O'],
      fa: { name: 'منیزیم سولفات (نمک اپسوم)', bondType: 'یونی + بنیان سولفات', explanation: 'یون Mg²⁺ و بنیان SO₄²⁻ با نسبت ۱ به ۱ ترکیب شده و نمک سفید محلول منیزیم سولفات را می‌سازند.' },
      en: { name: 'Magnesium Sulfate', bondType: 'Ionic + Polyatomic Sulfate', explanation: 'Mg²⁺ and SO₄²⁻ combine in a 1:1 ratio to form Epsom salt.' }
    },
    MgCO3: {
      formula: 'MgCO₃', elements: ['Mg', 'C', 'O'],
      fa: { name: 'منیزیم کربنات', bondType: 'یونی + بنیان کربنات', explanation: 'کاتیون منیزیم (Mg²⁺) با آنیون کربنات (CO₃²⁻) نمک سفید نامحلول منیزیم کربنات می‌سازد.' },
      en: { name: 'Magnesium Carbonate', bondType: 'Ionic + Polyatomic Carbonate', explanation: 'Magnesium cations (Mg²⁺) pair with carbonate anions (CO₃²⁻) to form an insoluble white mineral.' }
    },
    H2CO3: {
      formula: 'H₂CO₃', elements: ['H', 'C', 'O'],
      fa: { name: 'کربنیک اسید', bondType: 'اسید ضعیف کووالانسی', explanation: 'از حل شدن CO₂ در آب تشکیل می‌شود و عامل خاصیت اسیدی ملایم نوشابه‌های گازدار است.' },
      en: { name: 'Carbonic Acid', bondType: 'Weak Oxyacid', explanation: 'Forms when CO₂ dissolves in water, giving carbonated drinks their mild acidity.' }
    },
    H3PO4: {
      formula: 'H₃PO₄', elements: ['H', 'P', 'O'],
      fa: { name: 'فسفریک اسید', bondType: 'اسید اکسیژن‌دار کووالانسی', explanation: 'یک اتم فسفر با چهار اکسیژن و سه هیدروژن پیوند دارد و در نوشابه‌ها و کودهای فسفاته کاربرد دارد.' },
      en: { name: 'Phosphoric Acid', bondType: 'Covalent Triprotic Acid', explanation: 'Phosphorus bonds to four oxygen atoms with three ionizable hydrogens.' }
    },
    NH4Cl: {
      formula: 'NH₄Cl', elements: ['N', 'H', 'Cl'],
      fa: { name: 'آمونیم کلرید (نشادر)', bondType: 'یونی + کاتیون چنداتمی آمونیم', explanation: 'از واکنش گاز آمونیاک و هیدروژن کلرید به‌دست می‌آید و شامل کاتیون NH₄⁺ و آنیون Cl⁻ است.' },
      en: { name: 'Ammonium Chloride', bondType: 'Ionic + Polyatomic Ammonium', explanation: 'Forms from ammonia and HCl, pairing ammonium cations (NH₄⁺) with chloride anions (Cl⁻).' }
    }
  };

  let ecSelectedSymbols = [];
  let ecInspectedElement = ELEMENTS[0];
  let ecCurrentMode = { type: 'compound', key: 'H2O', data: null };
  let ecDimMode = '3d';
  let ec3dModel = null;
  let ec3dRotX = 0.35;
  let ec3dRotY = 0.55;
  let ec3dDragging = false;
  let ec3dLastX = 0;
  let ec3dLastY = 0;

  const EC_3D_PRESETS = {
    H2O: {
      atoms: [
        { el: 'O', x: 0, y: -0.25, z: 0 },
        { el: 'H', x: -0.95, y: 0.48, z: 0 },
        { el: 'H', x: 0.95, y: 0.48, z: 0 }
      ],
      bonds: [{ a: 0, b: 1, order: 1 }, { a: 0, b: 2, order: 1 }]
    },
    CO2: {
      atoms: [
        { el: 'C', x: 0, y: 0, z: 0 },
        { el: 'O', x: -1.3, y: 0, z: 0 },
        { el: 'O', x: 1.3, y: 0, z: 0 }
      ],
      bonds: [{ a: 0, b: 1, order: 2 }, { a: 0, b: 2, order: 2 }]
    },
    CH4: {
      atoms: [
        { el: 'C', x: 0, y: 0, z: 0 },
        { el: 'H', x: 0, y: -1.15, z: 0 },
        { el: 'H', x: 1.08, y: 0.38, z: 0 },
        { el: 'H', x: -0.54, y: 0.38, z: 0.94 },
        { el: 'H', x: -0.54, y: 0.38, z: -0.94 }
      ],
      bonds: [{ a: 0, b: 1, order: 1 }, { a: 0, b: 2, order: 1 }, { a: 0, b: 3, order: 1 }, { a: 0, b: 4, order: 1 }]
    },
    NH3: {
      atoms: [
        { el: 'N', x: 0, y: -0.32, z: 0 },
        { el: 'H', x: 1.0, y: 0.42, z: 0 },
        { el: 'H', x: -0.5, y: 0.42, z: 0.87 },
        { el: 'H', x: -0.5, y: 0.42, z: -0.87 }
      ],
      bonds: [{ a: 0, b: 1, order: 1 }, { a: 0, b: 2, order: 1 }, { a: 0, b: 3, order: 1 }]
    },
    C2H5OH: {
      atoms: [
        { el: 'C', x: -0.75, y: 0.1, z: 0 },
        { el: 'C', x: 0.55, y: -0.25, z: 0 },
        { el: 'O', x: 1.5, y: 0.55, z: 0.2 },
        { el: 'H', x: -1.45, y: -0.65, z: 0 },
        { el: 'H', x: -0.9, y: 0.72, z: 0.78 },
        { el: 'H', x: -0.9, y: 0.72, z: -0.78 },
        { el: 'H', x: 0.65, y: -0.9, z: 0.78 },
        { el: 'H', x: 0.65, y: -0.9, z: -0.78 },
        { el: 'H', x: 2.25, y: 0.18, z: -0.2 }
      ],
      bonds: [
        { a: 0, b: 1, order: 1 }, { a: 1, b: 2, order: 1 }, { a: 0, b: 3, order: 1 },
        { a: 0, b: 4, order: 1 }, { a: 0, b: 5, order: 1 }, { a: 1, b: 6, order: 1 },
        { a: 1, b: 7, order: 1 }, { a: 2, b: 8, order: 1 }
      ]
    },
    NaCl: {
      atoms: [
        { el: 'Na', x: -0.65, y: -0.65, z: -0.65 }, { el: 'Cl', x: 0.65, y: -0.65, z: -0.65 },
        { el: 'Cl', x: -0.65, y: 0.65, z: -0.65 }, { el: 'Na', x: 0.65, y: 0.65, z: -0.65 },
        { el: 'Cl', x: -0.65, y: -0.65, z: 0.65 }, { el: 'Na', x: 0.65, y: -0.65, z: 0.65 },
        { el: 'Na', x: -0.65, y: 0.65, z: 0.65 }, { el: 'Cl', x: 0.65, y: 0.65, z: 0.65 }
      ],
      bonds: [
        { a: 0, b: 1, ionic: true }, { a: 0, b: 2, ionic: true }, { a: 0, b: 4, ionic: true },
        { a: 3, b: 1, ionic: true }, { a: 3, b: 2, ionic: true }, { a: 3, b: 7, ionic: true },
        { a: 5, b: 1, ionic: true }, { a: 5, b: 4, ionic: true }, { a: 5, b: 7, ionic: true },
        { a: 6, b: 2, ionic: true }, { a: 6, b: 4, ionic: true }, { a: 6, b: 7, ionic: true }
      ]
    },
    H2SO4: {
      atoms: [
        { el: 'S', x: 0, y: 0, z: 0 },
        { el: 'O', x: 0, y: -1.12, z: 0.45 },
        { el: 'O', x: 0, y: 1.08, z: 0.45 },
        { el: 'O', x: -1.05, y: 0, z: -0.55 },
        { el: 'O', x: 1.05, y: 0, z: -0.55 },
        { el: 'H', x: -1.78, y: 0.48, z: -0.35 },
        { el: 'H', x: 1.78, y: -0.48, z: -0.35 }
      ],
      bonds: [
        { a: 0, b: 1, order: 2 }, { a: 0, b: 2, order: 2 },
        { a: 0, b: 3, order: 1 }, { a: 0, b: 4, order: 1 },
        { a: 3, b: 5, order: 1 }, { a: 4, b: 6, order: 1 }
      ]
    },
    Fe2O3: {
      atoms: [
        { el: 'Fe', x: -0.82, y: 0, z: 0 },
        { el: 'Fe', x: 0.82, y: 0, z: 0 },
        { el: 'O', x: 0, y: -0.92, z: 0 },
        { el: 'O', x: 0, y: 0.46, z: 0.8 },
        { el: 'O', x: 0, y: 0.46, z: -0.8 }
      ],
      bonds: [
        { a: 0, b: 2, ionic: true }, { a: 1, b: 2, ionic: true },
        { a: 0, b: 3, ionic: true }, { a: 1, b: 3, ionic: true },
        { a: 0, b: 4, ionic: true }, { a: 1, b: 4, ionic: true }
      ]
    },
    CuSO4: {
      atoms: [
        { el: 'Cu', x: -1.45, y: 0, z: 0 },
        { el: 'S', x: 0.55, y: 0, z: 0 },
        { el: 'O', x: -0.25, y: -0.78, z: 0.35 },
        { el: 'O', x: -0.25, y: 0.78, z: -0.35 },
        { el: 'O', x: 1.35, y: -0.65, z: -0.55 },
        { el: 'O', x: 1.35, y: 0.65, z: 0.55 }
      ],
      bonds: [
        { a: 0, b: 2, ionic: true }, { a: 0, b: 3, ionic: true },
        { a: 1, b: 2, order: 1 }, { a: 1, b: 3, order: 1 },
        { a: 1, b: 4, order: 2 }, { a: 1, b: 5, order: 2 }
      ]
    },
    NaHCO3: {
      atoms: [
        { el: 'Na', x: -1.65, y: 0.25, z: 0 },
        { el: 'C', x: 0.55, y: 0, z: 0 },
        { el: 'O', x: -0.15, y: 0.92, z: 0.2 },
        { el: 'O', x: -0.15, y: -0.92, z: -0.2 },
        { el: 'O', x: 1.68, y: 0, z: 0 },
        { el: 'H', x: 2.2, y: 0.68, z: 0.15 }
      ],
      bonds: [
        { a: 0, b: 2, ionic: true }, { a: 0, b: 3, ionic: true },
        { a: 1, b: 2, order: 2 }, { a: 1, b: 3, order: 1 },
        { a: 1, b: 4, order: 1 }, { a: 4, b: 5, order: 1 }
      ]
    },
    CaCO3: {
      atoms: [
        { el: 'Ca', x: -1.45, y: 0, z: 0 },
        { el: 'C', x: 0.65, y: 0, z: 0 },
        { el: 'O', x: -0.05, y: -0.88, z: 0.3 },
        { el: 'O', x: -0.05, y: 0.88, z: -0.3 },
        { el: 'O', x: 1.72, y: 0, z: 0 }
      ],
      bonds: [
        { a: 0, b: 2, ionic: true }, { a: 0, b: 3, ionic: true },
        { a: 1, b: 2, order: 1 }, { a: 1, b: 3, order: 1 }, { a: 1, b: 4, order: 2 }
      ]
    },
    NH4Cl: {
      atoms: [
        { el: 'N', x: -0.55, y: 0, z: 0 },
        { el: 'H', x: -0.55, y: -0.98, z: 0 },
        { el: 'H', x: -1.45, y: 0.35, z: 0.4 },
        { el: 'H', x: -0.35, y: 0.45, z: -0.88 },
        { el: 'H', x: 0.25, y: 0.25, z: 0.55 },
        { el: 'Cl', x: 1.5, y: 0, z: 0 }
      ],
      bonds: [
        { a: 0, b: 1, order: 1 }, { a: 0, b: 2, order: 1 },
        { a: 0, b: 3, order: 1 }, { a: 0, b: 4, order: 1 },
        { a: 0, b: 5, ionic: true }
      ]
    }
  };

  function parseFormulaCounts(formula) {
    const subDigits = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };
    const clean = (formula || '').replace(/[₀-₉]/g, (ch) => subDigits[ch] || ch).replace(/[()]/g, '');
    const tokens = [];
    const regex = /([A-Z][a-z]?)(\d*)/g;
    let m;
    while ((m = regex.exec(clean)) !== null) {
      tokens.push({ el: m[1], count: m[2] ? parseInt(m[2], 10) : 1 });
    }
    return tokens;
  }

  function buildEcCompound3DModel() {
    if (ecCurrentMode.type === 'empty') {
      return {
        atoms: [
          { el: '?', x: -0.8, y: 0, z: 0, customColor: '#475569' },
          { el: '?', x: 0.8, y: 0, z: 0, customColor: '#475569' }
        ],
        bonds: []
      };
    }

    if (ecCurrentMode.type === 'hypothetical') {
      const syms = ecSelectedSymbols.slice(0, 4);
      const count = syms.length;
      const spread = [
        [{ x: 0, y: 0, z: 0 }],
        [{ x: -0.85, y: 0, z: 0 }, { x: 0.85, y: 0, z: 0 }],
        [{ x: 0, y: -0.75, z: 0 }, { x: -0.85, y: 0.55, z: 0.35 }, { x: 0.85, y: 0.55, z: -0.35 }],
        [{ x: -0.78, y: -0.62, z: 0.35 }, { x: 0.78, y: -0.62, z: -0.35 }, { x: -0.62, y: 0.7, z: -0.35 }, { x: 0.62, y: 0.7, z: 0.35 }]
      ][Math.max(0, count - 1)] || [];
      return {
        atoms: syms.map((sym, i) => ({ el: sym, ...(spread[i] || { x: 0, y: 0, z: 0 }) })),
        bonds: []
      };
    }

    if (ecCurrentMode.key && EC_3D_PRESETS[ecCurrentMode.key]) {
      return EC_3D_PRESETS[ecCurrentMode.key];
    }
    if (ecCurrentMode.key === 'KCl' || ecCurrentMode.key === 'MgO') {
      const [a, b] = COMPOUNDS[ecCurrentMode.key].elements;
      return {
        atoms: EC_3D_PRESETS.NaCl.atoms.map((pt) => ({ ...pt, el: pt.el === 'Na' ? a : b })),
        bonds: EC_3D_PRESETS.NaCl.bonds
      };
    }

    const data = ecCurrentMode.data;
    if (!data) return EC_3D_PRESETS.H2O;
    const isIonic = data.elements
      ? data.elements.some((s) => ELEMENTS.find((e) => e.sym === s)?.role === 'metal')
      : !!data.isIonic;
    const parsed = parseFormulaCounts(data.formula || '');
    const expanded = [];
    parsed.forEach((p) => {
      for (let i = 0; i < Math.min(p.count, 5); i++) expanded.push(p.el);
    });

    // Metal alloys
    if (data.isAlloy && data.elements && data.elements.length >= 2) {
      const [m1, m2] = data.elements;
      return {
        atoms: [
          { el: m1, x: -0.75, y: -0.45, z: 0.45 }, { el: m2, x: 0.75, y: -0.45, z: -0.45 },
          { el: m1, x: 0, y: 0.4, z: 0 }, { el: m1, x: -0.75, y: 0.6, z: -0.55 },
          { el: m2, x: 0.75, y: 0.6, z: 0.55 }
        ],
        bonds: [
          { a: 0, b: 2, ionic: true }, { a: 1, b: 2, ionic: true },
          { a: 3, b: 2, ionic: true }, { a: 4, b: 2, ionic: true }
        ]
      };
    }

    // Standard AB, AB2, A2B, AB3, A2B3, AB4 geometries
    if (expanded.length === 2) {
      return {
        atoms: [
          { el: expanded[0], x: -0.78, y: 0, z: 0 },
          { el: expanded[1], x: 0.78, y: 0, z: 0 }
        ],
        bonds: [{ a: 0, b: 1, order: data.formula === 'CO' ? 2 : 1, ionic: isIonic }]
      };
    }
    if (parsed.length === 2 && parsed[0].count === 1 && parsed[1].count === 2) {
      const center = parsed[0].el;
      const lig = parsed[1].el;
      const bent = ['S', 'O', 'N'].includes(center);
      return {
        atoms: bent
          ? [{ el: center, x: 0, y: -0.28, z: 0 }, { el: lig, x: -1.05, y: 0.42, z: 0 }, { el: lig, x: 1.05, y: 0.42, z: 0 }]
          : [{ el: center, x: 0, y: 0, z: 0 }, { el: lig, x: -1.25, y: 0, z: 0 }, { el: lig, x: 1.25, y: 0, z: 0 }],
        bonds: [{ a: 0, b: 1, ionic: isIonic }, { a: 0, b: 2, ionic: isIonic }]
      };
    }
    if (parsed.length === 2 && parsed[0].count === 2 && parsed[1].count === 1) {
      const side = parsed[0].el;
      const center = parsed[1].el;
      return {
        atoms: [
          { el: center, x: 0, y: -0.18, z: 0 },
          { el: side, x: -1.1, y: 0.28, z: 0 },
          { el: side, x: 1.1, y: 0.28, z: 0 }
        ],
        bonds: [{ a: 0, b: 1, ionic: isIonic }, { a: 0, b: 2, ionic: isIonic }]
      };
    }
    if (parsed.length === 2 && parsed[0].count === 1 && parsed[1].count === 3) {
      const center = parsed[0].el;
      const lig = parsed[1].el;
      return {
        atoms: [
          { el: center, x: 0, y: -0.22, z: 0 },
          { el: lig, x: 1.1, y: 0.35, z: 0 },
          { el: lig, x: -0.55, y: 0.35, z: 0.95 },
          { el: lig, x: -0.55, y: 0.35, z: -0.95 }
        ],
        bonds: [{ a: 0, b: 1, ionic: isIonic }, { a: 0, b: 2, ionic: isIonic }, { a: 0, b: 3, ionic: isIonic }]
      };
    }
    if (parsed.length === 2 && parsed[0].count === 2 && parsed[1].count === 3) {
      const a = parsed[0].el;
      const b = parsed[1].el;
      return {
        atoms: EC_3D_PRESETS.Fe2O3.atoms.map((pt) => ({ ...pt, el: pt.el === 'Fe' ? a : b })),
        bonds: EC_3D_PRESETS.Fe2O3.bonds
      };
    }
    if (parsed.length === 2 && parsed[0].count === 1 && parsed[1].count === 4) {
      const center = parsed[0].el;
      const lig = parsed[1].el;
      return {
        atoms: EC_3D_PRESETS.CH4.atoms.map((pt, idx) => ({ ...pt, el: idx === 0 ? center : lig })),
        bonds: EC_3D_PRESETS.CH4.bonds.map((b) => ({ ...b, ionic: isIonic }))
      };
    }

    // Generic polyatomic fallback using distinct elements
    const elList = (data.elements || expanded).slice(0, 5);
    const pts = [
      { x: 0, y: 0, z: 0 },
      { x: -1.1, y: 0.45, z: 0.25 },
      { x: 1.1, y: 0.45, z: -0.25 },
      { x: 0, y: -1.05, z: 0.35 },
      { x: 0, y: 0.65, z: -1.0 }
    ];
    return {
      atoms: elList.map((el, i) => ({ el, ...(pts[i] || { x: 0, y: 0, z: 0 }) })),
      bonds: elList.slice(1).map((_, i) => ({ a: 0, b: i + 1, ionic: isIonic }))
    };
  }

  function darkenHex(hex, factor = 0.42) {
    if (!hex || !hex.startsWith('#') || hex.length !== 7) return '#0f172a';
    const num = parseInt(hex.slice(1), 16);
    const r = Math.max(0, Math.round(((num >> 16) & 255) * factor));
    const g = Math.max(0, Math.round(((num >> 8) & 255) * factor));
    const b = Math.max(0, Math.round((num & 255) * factor));
    return `rgb(${r}, ${g}, ${b})`;
  }

  function lightenHex(hex, amount = 0.45) {
    if (!hex || !hex.startsWith('#') || hex.length !== 7) return '#f8fafc';
    const num = parseInt(hex.slice(1), 16);
    const r = Math.min(255, Math.round(((num >> 16) & 255) + (255 - ((num >> 16) & 255)) * amount));
    const g = Math.min(255, Math.round(((num >> 8) & 255) + (255 - ((num >> 8) & 255)) * amount));
    const b = Math.min(255, Math.round((num & 255) + (255 - (num & 255)) * amount));
    return `rgb(${r}, ${g}, ${b})`;
  }

  function hexToRgbObj(hex) {
    if (!hex || !hex.startsWith('#') || hex.length !== 7) {
      return { r: 226, g: 232, b: 240 };
    }
    const num = parseInt(hex.slice(1), 16);
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255
    };
  }

  function rgbCss(c, alpha = 1) {
    const r = Math.max(0, Math.min(255, Math.round(c.r)));
    const g = Math.max(0, Math.min(255, Math.round(c.g)));
    const b = Math.max(0, Math.min(255, Math.round(c.b)));
    return alpha >= 1 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function mixRgb(a, b, t) {
    const k = Math.max(0, Math.min(1, t));
    return {
      r: a.r + (b.r - a.r) * k,
      g: a.g + (b.g - a.g) * k,
      b: a.b + (b.b - a.b) * k
    };
  }

  function getDepthNorm(z, zMin, zMax) {
    const span = Math.max(0.6, zMax - zMin);
    return Math.max(0, Math.min(1, (z - zMin) / span));
  }

  function drawStudioStage3D(ctx, w, h, projected, rx, ry, opts) {
    const { scale, fov, zFactor, floorRadius, zMin, zMax, centerY, maxAtomBottom } = opts;

    // 1. Studio key-light backdrop (upper-left warm-neutral light over dark slate)
    const bgGrad = ctx.createRadialGradient(
      w * 0.28, h * 0.16, Math.min(w, h) * 0.04,
      w * 0.5, h * 0.52, Math.max(w, h) * 0.85
    );
    bgGrad.addColorStop(0, '#1e293b');
    bgGrad.addColorStop(0.52, '#0e1520');
    bgGrad.addColorStop(1, '#070a0f');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle cool rim ambient lift at bottom-right
    const rimBg = ctx.createRadialGradient(
      w * 0.82, h * 0.88, 10,
      w * 0.82, h * 0.88, Math.max(w, h) * 0.55
    );
    rimBg.addColorStop(0, 'rgba(56, 189, 248, 0.09)');
    rimBg.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = rimBg;
    ctx.fillRect(0, 0, w, h);

    // 2. Projected 3D perspective floor turntable positioned cleanly inside canvas bounds
    const tilt = Math.max(0.24, Math.min(0.42, 0.27 + Math.abs(Math.sin(rx)) * 0.16));
    const maxRingRx = Math.min(w * 0.42, floorRadius * scale);
    const maxRingRy = Math.min(h * 0.14, maxRingRx * tilt);
    const floorCenterY = Math.min(h - maxRingRy - 6, Math.max(centerY + scale * 0.88, maxAtomBottom + 10));

    const projFloor = (fx, fz) => {
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const rx1 = fx * cosY + fz * sinY;
      const rz1 = -fx * sinY + fz * cosY;
      const persp = fov / Math.max(160, fov + rz1 * zFactor * 0.6);
      const nx = rx1 / floorRadius;
      const nz = rz1 / floorRadius;
      return {
        x: w / 2 + nx * maxRingRx * persp,
        y: floorCenterY + nz * maxRingRy * persp,
        p: persp
      };
    };

    const segs = 40;
    const drawFloorRing = (radScale, strokeStyle, fillStyle, lineWidth = 1) => {
      ctx.beginPath();
      for (let i = 0; i <= segs; i++) {
        const ang = (i / segs) * Math.PI * 2;
        const pt = projFloor(Math.cos(ang) * floorRadius * radScale, Math.sin(ang) * floorRadius * radScale);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.closePath();
      if (fillStyle) {
        ctx.fillStyle = fillStyle;
        ctx.fill();
      }
      if (strokeStyle) {
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      }
    };

    drawFloorRing(1.0, 'rgba(148, 163, 184, 0.2)', 'rgba(148, 163, 184, 0.045)', 1.1);
    drawFloorRing(0.58, 'rgba(56, 189, 248, 0.12)', null, 1);

    // Rotating cross-axes on floor so rotation direction is immediately obvious
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.13)';
    ctx.lineWidth = 1;
    [
      [[-floorRadius, 0], [floorRadius, 0]],
      [[0, -floorRadius], [0, floorRadius]]
    ].forEach(([a, b]) => {
      const pA = projFloor(a[0], a[1]);
      const pB = projFloor(b[0], b[1]);
      ctx.beginPath();
      ctx.moveTo(pA.x, pA.y);
      ctx.lineTo(pB.x, pB.y);
      ctx.stroke();
    });

    // 3. Soft cast drop shadows projected directly onto the turntable floor
    projected.forEach((p) => {
      const depthT = getDepthNorm(p.z, zMin, zMax);
      const distToFloor = Math.max(0, floorCenterY - (p.y + p.radius * 0.5));
      const liftNorm = Math.max(0, Math.min(1, distToFloor / Math.max(40, h * 0.45)));
      const shadowX = p.x + 7 * (0.4 + liftNorm * 0.8) * p.scale;
      const nz = Math.max(-0.95, Math.min(0.95, p.z3d / Math.max(0.9, floorRadius)));
      const shadowY = floorCenterY + nz * maxRingRy * 0.82;
      const rxS = p.radius * (0.76 + liftNorm * 0.52);
      const ryS = rxS * Math.max(0.28, tilt * 0.85);
      const alpha = (0.5 - liftNorm * 0.24) * (1 - depthT * 0.32);
      if (alpha <= 0.04) return;

      const sGrad = ctx.createRadialGradient(shadowX, shadowY, 1, shadowX, shadowY, rxS);
      sGrad.addColorStop(0, `rgba(2, 5, 10, ${alpha.toFixed(3)})`);
      sGrad.addColorStop(0.55, `rgba(2, 5, 10, ${(alpha * 0.45).toFixed(3)})`);
      sGrad.addColorStop(1, 'rgba(2, 5, 10, 0)');
      ctx.save();
      ctx.translate(shadowX, shadowY);
      ctx.scale(1, ryS / Math.max(1, rxS));
      ctx.fillStyle = sGrad;
      ctx.beginPath();
      ctx.arc(0, 0, rxS, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  function drawClippedBond3D(ctx, p1, p2, opts) {
    const order = opts.order || 1;
    const ionic = !!opts.ionic;
    const baseWidth = opts.width || 6;
    const doubleOffset = opts.doubleOffset || 4;
    const zMin = opts.zMin ?? -1.2;
    const zMax = opts.zMax ?? 1.2;
    const avgScale = (p1.scale + p2.scale) / 2;

    const far = p1.z >= p2.z ? p1 : p2;
    const near = p1.z >= p2.z ? p2 : p1;
    const dx = near.x - far.x;
    const dy = near.y - far.y;
    const len = Math.hypot(dx, dy);
    if (len < 1) return;

    const ux = dx / len;
    const uy = dy / len;
    const nx = -uy;
    const ny = ux;

    const depthFar = getDepthNorm(far.z, zMin, zMax);
    const depthNear = getDepthNorm(near.z, zMin, zMax);
    const depthMid = (depthFar + depthNear) / 2;

    const scaledOff = doubleOffset * avgScale;
    const offsets =
      order === 3
        ? [-scaledOff * 1.15, 0, scaledOff * 1.15]
        : order === 2
          ? [-scaledOff, scaledOff]
          : [0];

    const lw = ionic
      ? Math.max(1.8, 2.3 * avgScale)
      : order === 3
        ? Math.max(2, baseWidth * 0.68)
        : order === 2
          ? Math.max(2.2, baseWidth * 0.82)
          : Math.max(2.5, baseWidth);
    const hw = lw / 2;

    const fogRgb = { r: 16, g: 24, b: 38 };
    const edgeRgb = mixRgb({ r: 66, g: 80, b: 98 }, fogRgb, depthMid * 0.55);
    const midRgb = mixRgb({ r: 158, g: 174, b: 194 }, fogRgb, depthMid * 0.52);
    const hiRgb = mixRgb({ r: 238, g: 244, b: 252 }, fogRgb, depthMid * 0.45);
    const lowRgb = mixRgb({ r: 42, g: 52, b: 68 }, fogRgb, depthMid * 0.58);

    offsets.forEach((off) => {
      const clampFar = Math.min(far.radius * 0.88, Math.abs(off) + (ionic ? 0 : hw * 0.35));
      const clampNear = Math.min(near.radius * 0.88, Math.abs(off) + (ionic ? 0 : hw * 0.35));
      const rimFar = Math.sqrt(Math.max(0, far.radius * far.radius - clampFar * clampFar));
      const rimNear = Math.sqrt(Math.max(0, near.radius * near.radius - clampNear * clampNear));

      // Skip bond when spheres visually touch or overlap so lines never paint over atom faces/labels
      if (len <= rimFar + rimNear * 0.94 + 1) return;

      // Start cleanly at the far atom's outer rim (flat butt cap keeps face/symbol clear)
      // End tucked slightly inside the near atom's rim (near atom renders after this bond)
      const startDist = ionic ? rimFar + 1.5 : Math.max(0, rimFar - 0.8);
      const endDist = ionic ? len - rimNear - 1.5 : len - rimNear * 0.82;
      if (endDist <= startDist + 1.5) return;

      const sx = far.x + ux * startDist + nx * off;
      const sy = far.y + uy * startDist + ny * off;
      const ex = far.x + ux * endDist + nx * off;
      const ey = far.y + uy * endDist + ny * off;
      const mx = (sx + ex) / 2;
      const my = (sy + ey) / 2;

      ctx.save();
      ctx.lineCap = 'butt';
      if (ionic) {
        const ionicAlpha = (0.86 - depthMid * 0.42).toFixed(2);
        ctx.setLineDash([4, 3.5]);
        ctx.strokeStyle = `rgba(56, 189, 248, ${ionicAlpha})`;
        ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(ex, ey);
        ctx.stroke();
      } else {
        // Dark casing separates rod cleanly from backdrop and nearby atoms
        ctx.strokeStyle = `rgba(5, 8, 14, ${(0.65 - depthMid * 0.2).toFixed(2)})`;
        ctx.lineWidth = lw + 1.8;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(ex, ey);
        ctx.stroke();

        // Cylindrical cross-section shading lit from upper-left key light
        const cylGrad = ctx.createLinearGradient(
          mx - nx * hw, my - ny * hw,
          mx + nx * hw, my + ny * hw
        );
        cylGrad.addColorStop(0, rgbCss(edgeRgb));
        cylGrad.addColorStop(0.28, rgbCss(hiRgb));
        cylGrad.addColorStop(0.58, rgbCss(midRgb));
        cylGrad.addColorStop(1, rgbCss(lowRgb));
        ctx.strokeStyle = cylGrad;
        ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(ex, ey);
        ctx.stroke();

        // Subtle longitudinal depth shading (darker at the far socket, brighter toward the near atom)
        if (Math.abs(near.z - far.z) > 0.14) {
          const longGrad = ctx.createLinearGradient(sx, sy, ex, ey);
          longGrad.addColorStop(0, 'rgba(6, 10, 18, 0.46)');
          longGrad.addColorStop(0.55, 'rgba(6, 10, 18, 0.06)');
          longGrad.addColorStop(1, 'rgba(255, 255, 255, 0.16)');
          ctx.strokeStyle = longGrad;
          ctx.lineWidth = lw;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(ex, ey);
          ctx.stroke();
        }
      }
      ctx.restore();
    });
  }

  function drawAtomSphere3D(ctx, p, baseColor, label, opts) {
    const zMin = opts.zMin ?? -1.2;
    const zMax = opts.zMax ?? 1.2;
    const showLabel = opts.showLabel !== false;
    const textColor = opts.textColor || '#ffffff';
    const fontScale = opts.fontScale || 0.66;
    const minFont = opts.minFont || 9;
    const radius = p.radius;
    const depthT = getDepthNorm(p.z, zMin, zMax);

    const baseRgb = hexToRgbObj(baseColor);
    const fogRgb = { r: 14, g: 21, b: 33 };
    const whiteRgb = { r: 255, g: 255, b: 255 };
    const darkRgb = mixRgb(baseRgb, { r: 6, g: 10, b: 18 }, 0.72);

    // Depth cueing: front spheres vivid & bright, rear spheres noticeably recessed
    const fogMix = depthT * 0.34;
    const midTone = mixRgb(baseRgb, fogRgb, fogMix);
    const litTone = mixRgb(mixRgb(baseRgb, whiteRgb, 0.56), fogRgb, fogMix * 0.75);
    const shadowTone = mixRgb(darkRgb, fogRgb, fogMix * 0.5);

    ctx.save();

    // 1. Subtle soft contact glow / halo separates front atoms from rear atoms
    const haloGrad = ctx.createRadialGradient(p.x, p.y, radius * 0.7, p.x, p.y, radius * 1.24);
    haloGrad.addColorStop(0, `rgba(2, 6, 12, ${(0.34 * (1 - depthT * 0.45)).toFixed(3)})`);
    haloGrad.addColorStop(1, 'rgba(2, 6, 12, 0)');
    ctx.fillStyle = haloGrad;
    ctx.beginPath();
    ctx.arc(p.x, p.y, radius * 1.24, 0, Math.PI * 2);
    ctx.fill();

    // 2. Main 3D diffuse sphere body (hue-preserving shading from upper-left key light)
    const bodyGrad = ctx.createRadialGradient(
      p.x - radius * 0.34,
      p.y - radius * 0.36,
      radius * 0.08,
      p.x + radius * 0.14,
      p.y + radius * 0.16,
      radius * 1.15
    );
    bodyGrad.addColorStop(0, rgbCss(litTone));
    bodyGrad.addColorStop(0.36, rgbCss(midTone));
    bodyGrad.addColorStop(0.84, rgbCss(mixRgb(baseRgb, shadowTone, 0.65)));
    bodyGrad.addColorStop(1, rgbCss(shadowTone));

    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
    ctx.fill();

    // 3. Cool lower-right bounce/rim light (keeps dark Carbon & metals crisp against dark canvas)
    ctx.save();
    ctx.beginPath();
    ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
    ctx.clip();
    const rimGrad = ctx.createRadialGradient(
      p.x + radius * 0.62,
      p.y + radius * 0.64,
      radius * 0.08,
      p.x + radius * 0.45,
      p.y + radius * 0.45,
      radius * 0.92
    );
    const rimAlpha = (0.32 - depthT * 0.12).toFixed(3);
    rimGrad.addColorStop(0, `rgba(148, 210, 255, ${rimAlpha})`);
    rimGrad.addColorStop(0.55, 'rgba(148, 210, 255, 0)');
    ctx.fillStyle = rimGrad;
    ctx.fillRect(p.x - radius, p.y - radius, radius * 2, radius * 2);

    // 4. Crisp glossy specular pinpoint highlight (fixed upper-left studio lamp)
    const specX = p.x - radius * 0.34;
    const specY = p.y - radius * 0.36;
    const specAlpha = (0.78 - depthT * 0.38).toFixed(3);
    ctx.translate(specX, specY);
    ctx.rotate(-0.62);
    ctx.scale(1.25, 0.72);
    const specGrad = ctx.createRadialGradient(0, 0, 0.4, 0, 0, radius * 0.28);
    specGrad.addColorStop(0, `rgba(255, 255, 255, ${specAlpha})`);
    specGrad.addColorStop(0.55, `rgba(255, 255, 255, ${(specAlpha * 0.28).toFixed(3)})`);
    specGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = specGrad;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.28, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 5. Hairline silhouette rim stroke so overlapping spheres stay clearly distinct
    ctx.strokeStyle = `rgba(226, 238, 255, ${(0.22 - depthT * 0.13).toFixed(3)})`;
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(p.x, p.y, radius - 0.45, 0, Math.PI * 2);
    ctx.stroke();

    // 6. Clean element symbol label (slightly dimmed in back for depth cueing)
    if (showLabel && label) {
      ctx.globalAlpha = 1 - depthT * 0.28;
      ctx.fillStyle = textColor;
      ctx.font = `700 ${Math.max(minFont, Math.round(radius * fontScale))}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = textColor === '#0f172a' ? 'rgba(255,255,255,0.45)' : 'rgba(2,6,14,0.65)';
      ctx.shadowBlur = 3;
      ctx.fillText(label, p.x, p.y + 0.5);
    }

    ctx.restore();
  }

  function drawEcCompound3D() {
    const canvas = document.getElementById('ec-compound-3d-canvas');
    if (!canvas || !ec3dModel) return;
    const w = 460;
    const h = 250;
    const ctx = setupHiDpiCanvas(canvas, w, h);

    const scale = ec3dModel.atoms.length > 6 ? 60 : 72;
    const fov = 440;
    const zFactor = 112;
    const projected = ec3dModel.atoms.map((a, idx) => {
      const r = rotatePoint(a, ec3dRotX, ec3dRotY);
      const perspective = fov / Math.max(190, fov + r.z * zFactor);
      const baseR = a.el === 'H' ? 16 : ec3dModel.atoms.length > 6 ? 19 : 23;
      return {
        idx,
        el: a.el,
        customColor: a.customColor,
        x: w / 2 + r.x * scale * perspective,
        y: h * 0.45 + r.y * scale * perspective,
        y3d: r.y,
        z3d: r.z,
        z: r.z,
        scale: perspective,
        radius: baseR * perspective
      };
    });

    const zVals = projected.map((p) => p.z);
    const zMin = zVals.length ? Math.min(...zVals) : -1;
    const zMax = zVals.length ? Math.max(...zVals) : 1;
    const maxAtomBottom = projected.length ? Math.max(...projected.map((p) => p.y + p.radius)) : h * 0.74;

    drawStudioStage3D(ctx, w, h, projected, ec3dRotX, ec3dRotY, {
      scale,
      fov,
      zFactor,
      centerY: h * 0.45,
      maxAtomBottom,
      floorRadius: 2.0,
      zMin,
      zMax
    });

    const items = [];
    (ec3dModel.bonds || []).forEach((b) => {
      const p1 = projected[b.a];
      const p2 = projected[b.b];
      if (!p1 || !p2) return;
      items.push({ type: 'bond', z: (p1.z + p2.z) / 2 + 0.02, p1, p2, order: b.order || 1, ionic: !!b.ionic });
    });
    projected.forEach((p) => items.push({ type: 'atom', z: p.z, p }));
    items.sort((a, b) => b.z - a.z);

    items.forEach((item) => {
      if (item.type === 'bond') {
        const { p1, p2, order, ionic } = item;
        drawClippedBond3D(ctx, p1, p2, {
          order,
          ionic,
          width: 7.0 * ((p1.scale + p2.scale) / 2),
          doubleOffset: 4.5,
          zMin,
          zMax
        });
      } else {
        const { p } = item;
        const elObj = ELEMENTS.find((e) => e.sym === p.el);
        const baseColor = p.customColor || (elObj && elObj.color) || '#38bdf8';
        const lightColors = ['#e2e8f0', '#22d3ee', '#eab308', '#f59e0b'];
        drawAtomSphere3D(ctx, p, baseColor, p.el, {
          zMin,
          zMax,
          showLabel: true,
          textColor: lightColors.includes(baseColor) ? '#0f172a' : '#ffffff',
          fontScale: 0.68,
          minFont: 9
        });
      }
    });
  }

  function animateEcCompound3D() {
    if (currentView === 'element-combiner' && ecDimMode === '3d' && !ec3dDragging) {
      ec3dRotY += 0.009;
      drawEcCompound3D();
    }
    requestAnimationFrame(animateEcCompound3D);
  }

  function setEcDimMode(mode) {
    ecDimMode = mode === '3d' ? '3d' : '2d';
    const wrap2d = document.getElementById('ec-compound-svg-wrap');
    const wrap3d = document.getElementById('ec-compound-3d-wrap');
    const hintEl = document.getElementById('ec-3d-hint');
    const btn2d = document.getElementById('ec-mode-2d');
    const btn3d = document.getElementById('ec-mode-3d');
    if (wrap2d) wrap2d.hidden = ecDimMode === '3d';
    if (wrap3d) wrap3d.hidden = ecDimMode !== '3d';
    if (hintEl) hintEl.hidden = ecDimMode !== '3d';
    if (btn2d) btn2d.classList.toggle('active', ecDimMode === '2d');
    if (btn3d) btn3d.classList.toggle('active', ecDimMode === '3d');
    if (ecDimMode === '3d') {
      ec3dModel = buildEcCompound3DModel();
      drawEcCompound3D();
    }
  }

  function refreshEc3dIfVisible() {
    ec3dModel = buildEcCompound3DModel();
    if (ecDimMode === '3d') drawEcCompound3D();
  }

  function formatSubscript(num) {
    if (!num || num <= 1) return '';
    const map = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
    return String(num).split('').map((d) => map[d] || d).join('');
  }

  function gcd(a, b) {
    let x = Math.abs(a);
    let y = Math.abs(b);
    while (y) {
      const tVal = y;
      y = x % y;
      x = tVal;
    }
    return x || 1;
  }

  function buildAutoCompoundSvg(elementsList, isIonic) {
    const syms = elementsList.slice(0, 4);
    const objs = syms.map((s) => ELEMENTS.find((e) => e.sym === s)).filter(Boolean);
    const getColor = (idx) => (objs[idx] && objs[idx].color) || '#38bdf8';
    const textFill = (hex) => (['#e2e8f0', '#22d3ee', '#eab308', '#f59e0b'].includes(hex) ? '#0f172a' : '#ffffff');

    if (objs.length === 2) {
      const c1 = getColor(0);
      const c2 = getColor(1);
      const strokeLine = isIonic
        ? `<line x1="96" y1="75" x2="184" y2="75" stroke="#38bdf8" stroke-width="3" stroke-dasharray="5 4"/>`
        : `<line x1="96" y1="75" x2="184" y2="75" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>`;
      return `
        ${strokeLine}
        <circle cx="96" cy="75" r="24" fill="${c1}" stroke="rgba(255,255,255,0.45)" stroke-width="2"/>
        <text x="96" y="80" text-anchor="middle" fill="${textFill(c1)}" font-weight="700" font-size="14">${objs[0].sym}</text>
        <circle cx="184" cy="75" r="24" fill="${c2}" stroke="rgba(255,255,255,0.45)" stroke-width="2"/>
        <text x="184" y="80" text-anchor="middle" fill="${textFill(c2)}" font-weight="700" font-size="14">${objs[1].sym}</text>
      `;
    }

    const coords = objs.length === 3
      ? [{ x: 70, y: 88 }, { x: 140, y: 52 }, { x: 210, y: 88 }]
      : [{ x: 64, y: 52 }, { x: 216, y: 52 }, { x: 96, y: 108 }, { x: 184, y: 108 }];

    let lines = '';
    for (let i = 1; i < coords.length; i++) {
      lines += `<line x1="${coords[1].x}" y1="${coords[1].y}" x2="${coords[i === 1 ? 0 : i].x}" y2="${coords[i === 1 ? 0 : i].y}" stroke="${isIonic ? '#38bdf8' : '#94a3b8'}" stroke-width="${isIonic ? 2.8 : 4}" ${isIonic ? 'stroke-dasharray="4 3"' : 'stroke-linecap="round"'}/>`;
    }
    const nodes = objs.map((el, i) => {
      const c = getColor(i);
      const pt = coords[i];
      return `
        <circle cx="${pt.x}" cy="${pt.y}" r="19" fill="${c}" stroke="rgba(255,255,255,0.45)" stroke-width="2"/>
        <text x="${pt.x}" y="${pt.y + 5}" text-anchor="middle" fill="${textFill(c)}" font-weight="700" font-size="12">${el.sym}</text>
      `;
    }).join('');

    return `${lines}${nodes}`;
  }

  const EC_BOND_TERMS = {
    ionic: {
      fa: { title: 'ترکیب یونی', desc: 'فلز الکترون‌هایش را به نافلز می‌دهد و یون‌های مثبت و منفی با جاذبه الکتریکی به هم وصل می‌شوند.' },
      en: { title: 'Ionic Compound', desc: 'A metal transfers electrons to a nonmetal, forming oppositely charged ions held by electrostatic attraction.' }
    },
    polyatomic: {
      fa: { title: 'ترکیب یونی چنداتمی', desc: 'شامل یک یون چنداتمی (مثل سولفات یا کربنات) است که با یون مقابل خود پیوند یونی می‌سازد.' },
      en: { title: 'Polyatomic Ionic', desc: 'Contains a charged group of atoms (like sulfate or carbonate) bonded ionically to a counter-ion.' }
    },
    polarCovalent: {
      fa: { title: 'کووالانسی قطبی', desc: 'اتم‌ها الکترون را به اشتراک می‌گذارند، اما اتم الکترونگاتیوتر الکترون‌ها را بیشتر سمت خود می‌کشد.' },
      en: { title: 'Polar Covalent', desc: 'Atoms share electrons unequally because one atom pulls shared electrons more strongly.' }
    },
    covalent: {
      fa: { title: 'ترکیب کووالانسی', desc: 'اتم‌های نافلز برای پایداری، یک یا چند جفت الکترون را با یکدیگر به اشتراک می‌گذارند.' },
      en: { title: 'Covalent Compound', desc: 'Nonmetal atoms share one or more pairs of valence electrons to reach stability.' }
    },
    network: {
      fa: { title: 'شبکه کووالانسی', desc: 'اتم‌ها در یک شبکه سه‌بعدی پیوسته با پیوندهای کووالانسی بسیار محکم به هم متصل شده‌اند.' },
      en: { title: 'Covalent Network', desc: 'Atoms form a continuous 3D lattice of strong covalent bonds, creating very hard solids.' }
    },
    interhalogen: {
      fa: { title: 'بین‌هالوژنی کووالانسی', desc: 'دو عنصر از گروه هالوژن‌ها با اشتراک یک جفت الکترون این مولکول را تشکیل می‌دهند.' },
      en: { title: 'Interhalogen Covalent', desc: 'Two different halogen atoms share an electron pair to form a covalent bond.' }
    },
    alloy: {
      fa: { title: 'آلیاژ فلزی', desc: 'اتم‌های دو یا چند فلز در یک دریای الکترونی مشترک مخلوط می‌شوند و ماده‌ای مقاوم‌تر می‌سازند.' },
      en: { title: 'Metallic Alloy', desc: 'Metal atoms blend inside a shared sea of delocalized electrons rather than forming an ionic salt.' }
    },
    noble: {
      fa: { title: 'گاز نجیب', desc: 'لایه ظرفیت آن کامل است؛ بنابراین در شرایط عادی با عناصر دیگر واکنش شیمیایی نمی‌دهد.' },
      en: { title: 'Noble Gas', desc: 'Has a complete outer electron shell, so it stays chemically inert under normal conditions.' }
    },
    single: {
      fa: { title: 'تک‌عنصر خالص', desc: 'فقط یک عنصر انتخاب شده است. برای تشکیل ترکیب، حداقل یک عنصر دیگر اضافه کنید.' },
      en: { title: 'Pure Element', desc: 'Only one element is selected. Add at least one more element to build a compound.' }
    },
    unpaired: {
      fa: { title: 'ترکیب تعریف‌نشده', desc: 'این ترکیب در شرایط عادی فرمول پایدار ساده‌ای ندارد؛ دو عنصر مکمل را امتحان کنید.' },
      en: { title: 'Unpaired Set', desc: 'This set has no simple stable formula here; try pairing two complementary elements.' }
    }
  };

  function resolveEcBondTermKey(bondTypeStr) {
    const s = String(bondTypeStr || '').toLowerCase();
    if (s.includes('آلیاژ') || s.includes('فلزی') || s.includes('alloy') || s.includes('metallic')) return 'alloy';
    if (s.includes('چنداتمی') || s.includes('polyatomic')) return 'polyatomic';
    if (s.includes('شبکه') || s.includes('network')) return 'network';
    if (s.includes('بین‌هالوژن') || s.includes('interhalogen')) return 'interhalogen';
    if (s.includes('یونی') || s.includes('ionic')) return 'ionic';
    if (s.includes('قطبی') || s.includes('polar')) return 'polarCovalent';
    if (s.includes('کووالانسی') || s.includes('covalent')) return 'covalent';
    return 'covalent';
  }

  function closeEcBondPopover() {
    const pop = document.getElementById('ec-bond-popover');
    if (pop) pop.hidden = true;
    document.querySelectorAll('.bond-term-link').forEach((btn) => {
      btn.setAttribute('aria-expanded', 'false');
    });
  }

  function openEcBondPopover(termKey, triggerBtn) {
    const pop = document.getElementById('ec-bond-popover');
    const titleEl = document.getElementById('ec-bond-pop-title');
    const descEl = document.getElementById('ec-bond-pop-desc');
    const entry = EC_BOND_TERMS[termKey];
    if (!pop || !titleEl || !descEl || !entry) return;
    const isAlreadyOpen = !pop.hidden && triggerBtn.getAttribute('aria-expanded') === 'true';
    closeEcBondPopover();
    if (isAlreadyOpen) return;
    const loc = entry[state.lang] || entry.fa;
    titleEl.textContent = loc.title;
    descEl.textContent = loc.desc;
    pop.hidden = false;
    triggerBtn.setAttribute('aria-expanded', 'true');
  }

  function renderEcBondLine(termKey, customLabel) {
    const line = document.getElementById('ec-bond-line');
    if (!line) return;
    closeEcBondPopover();
    line.innerHTML = '';

    if (!termKey) {
      line.textContent = state.lang === 'fa' ? 'یک عنصر انتخاب کنید.' : 'Pick an element to start.';
      return;
    }

    const entry = EC_BOND_TERMS[termKey] || EC_BOND_TERMS.covalent;
    const loc = entry[state.lang] || entry.fa;
    const linkLabel = customLabel || loc.title;

    let prefix = '';
    let suffix = '';
    if (state.lang === 'fa') {
      if (termKey === 'noble') {
        prefix = 'شامل ';
        suffix = ' است (واکنش نمی‌دهد).';
      } else if (termKey === 'single') {
        prefix = 'این یک ';
        suffix = ' است؛ عنصر دیگری اضافه کنید.';
      } else if (termKey === 'unpaired') {
        prefix = 'این یک ';
        suffix = ' است.';
      } else {
        prefix = 'این یک ';
        suffix = ' است.';
      }
    } else {
      if (termKey === 'noble') {
        prefix = 'Contains an inert ';
        suffix = ' (no reaction).';
      } else if (termKey === 'single') {
        prefix = 'This is a ';
        suffix = '. Add another element.';
      } else {
        const useAn = /^[aeiou]/i.test(linkLabel);
        prefix = `This is ${useAn ? 'an' : 'a'} `;
        suffix = '.';
      }
    }

    line.appendChild(document.createTextNode(prefix));
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'bond-term-link';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'ec-bond-popover');
    btn.textContent = linkLabel;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      playTone('click');
      openEcBondPopover(termKey, btn);
    });
    line.appendChild(btn);
    line.appendChild(document.createTextNode(suffix));
  }

  function openPeriodicTableModal() {
    const modal = document.getElementById('ptable-modal');
    if (!modal) return;
    closeEcBondPopover();
    modal.hidden = false;
    document.body.classList.add('modal-open');
    const search = document.getElementById('ptable-search');
    if (search) {
      search.value = '';
      applyPeriodicFilter();
    }
  }

  function closePeriodicTableModal() {
    const modal = document.getElementById('ptable-modal');
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
  }

  function inspectElement(el) {
    if (!el) return;
    ecInspectedElement = el;
    const loc = el[state.lang] || el.fa;
    const symEl = document.getElementById('el-insp-sym');
    const nameEl = document.getElementById('el-insp-name');
    const metaEl = document.getElementById('el-insp-meta');
    if (symEl) symEl.textContent = el.sym;
    if (nameEl) nameEl.textContent = loc.name;
    if (metaEl) {
      const oxDisplay = el.ox === 0 ? '0' : el.ox > 0 ? `+${el.ox}` : `${el.ox}`;
      metaEl.textContent = `Z=${el.z} · ${el.mass} u · ${oxDisplay} · ${loc.famLabel}`;
    }
  }

  function renderEmptyCompoundState() {
    ecCurrentMode = { type: 'empty', key: null, data: null };
    document.querySelectorAll('.preset-chip').forEach((chip) => chip.classList.remove('active'));

    const titleEl = document.getElementById('ec-compound-title');
    const formulaEl = document.getElementById('ec-compound-formula');
    const svgWrap = document.getElementById('ec-compound-svg-wrap');

    if (titleEl) titleEl.textContent = t('ec_empty_title');
    if (formulaEl) formulaEl.textContent = '';
    if (svgWrap) {
      svgWrap.innerHTML = `
        <svg viewBox="0 0 280 150" width="280" height="150" role="img" aria-label="${t('ec_empty_title')}">
          <circle cx="104" cy="75" r="22" fill="none" stroke="#3b4a5e" stroke-width="1.8" stroke-dasharray="4 4"/>
          <text x="104" y="80" text-anchor="middle" fill="#8492a6" font-size="13" font-family="monospace">?</text>
          <text x="140" y="80" text-anchor="middle" fill="#8492a6" font-size="14">+</text>
          <circle cx="176" cy="75" r="22" fill="none" stroke="#3b4a5e" stroke-width="1.8" stroke-dasharray="4 4"/>
          <text x="176" y="80" text-anchor="middle" fill="#8492a6" font-size="13" font-family="monospace">?</text>
        </svg>
      `;
    }
    renderEcBondLine(null);
    refreshEc3dIfVisible();
  }

  function renderSelectedSlots() {
    const container = document.getElementById('ec-selected-slots');
    const countPill = document.getElementById('ptable-modal-count');
    if (countPill) countPill.textContent = `${ecSelectedSymbols.length} / 4`;

    document.querySelectorAll('.el-tile').forEach((tile) => {
      const orderIdx = ecSelectedSymbols.indexOf(tile.dataset.sym);
      const isSelected = orderIdx !== -1;
      tile.classList.toggle('selected', isSelected);
      if (isSelected) {
        tile.dataset.order = String(orderIdx + 1);
      } else {
        delete tile.dataset.order;
      }
    });

    if (!container) return;
    container.innerHTML = '';

    if (ecSelectedSymbols.length === 0) {
      const span = document.createElement('span');
      span.className = 'empty-slots-text';
      span.textContent = t('exp2_empty_slots');
      container.appendChild(span);
      return;
    }

    ecSelectedSymbols.forEach((sym) => {
      const elObj = ELEMENTS.find((e) => e.sym === sym);
      const locName = elObj ? (elObj[state.lang] || elObj.fa).name : '';
      const token = document.createElement('span');
      token.className = 'selected-el-token';
      token.innerHTML = `<strong class="ltr-isolate">${sym}</strong> <span>${locName}</span>`;
      const rmBtn = document.createElement('button');
      rmBtn.type = 'button';
      rmBtn.setAttribute('aria-label', state.lang === 'fa' ? `حذف ${sym}` : `Remove ${sym}`);
      rmBtn.textContent = '×';
      rmBtn.addEventListener('click', () => {
        ecSelectedSymbols = ecSelectedSymbols.filter((s) => s !== sym);
        renderSelectedSlots();
        if (ecSelectedSymbols.length >= 1) {
          analyzeCustomSelection(true);
        } else {
          renderEmptyCompoundState();
        }
      });
      token.appendChild(rmBtn);
      container.appendChild(token);
    });
  }

  function showCompoundResult(key, countProgress = true, options = {}) {
    const comp = COMPOUNDS[key];
    if (!comp) return;
    ecCurrentMode = { type: 'compound', key, data: comp };
    const loc = comp[state.lang] || comp.fa;

    if (!options.keepSelection) {
      ecSelectedSymbols = [...comp.elements];
      renderSelectedSlots();
      const firstEl = ELEMENTS.find((e) => e.sym === comp.elements[0]);
      if (firstEl) inspectElement(firstEl);
    }

    document.querySelectorAll('.preset-chip').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.compound === key);
    });

    const titleEl = document.getElementById('ec-compound-title');
    if (titleEl) titleEl.textContent = loc.name;
    const formulaEl = document.getElementById('ec-compound-formula');
    if (formulaEl) formulaEl.textContent = comp.formula;

    const isIonic = comp.elements.some((s) => {
      const el = ELEMENTS.find((e) => e.sym === s);
      return el && el.role === 'metal';
    });
    const svgInner = comp.svg || buildAutoCompoundSvg(comp.elements, isIonic);

    const svgWrap = document.getElementById('ec-compound-svg-wrap');
    if (svgWrap) svgWrap.innerHTML = `<svg viewBox="0 0 280 150" width="280" height="150" role="img" aria-label="${loc.name}">${svgInner}</svg>`;

    const termKey = resolveEcBondTermKey(loc.bondType);
    renderEcBondLine(termKey, loc.bondType);
    refreshEc3dIfVisible();
  }

  const ANION_STEMS = {
    O: { fa: 'اکسید', en: 'oxide', enCap: 'Oxide' },
    F: { fa: 'فلوئورید', en: 'fluoride', enCap: 'Fluoride' },
    Cl: { fa: 'کلرید', en: 'chloride', enCap: 'Chloride' },
    Br: { fa: 'برمید', en: 'bromide', enCap: 'Bromide' },
    I: { fa: 'یدید', en: 'iodide', enCap: 'Iodide' },
    S: { fa: 'سولفید', en: 'sulfide', enCap: 'Sulfide' },
    N: { fa: 'نیترید', en: 'nitride', enCap: 'Nitride' },
    P: { fa: 'فسفید', en: 'phosphide', enCap: 'Phosphide' },
    C: { fa: 'کاربید', en: 'carbide', enCap: 'Carbide' },
    H: { fa: 'هیدرید', en: 'hydride', enCap: 'Hydride' },
    Se: { fa: 'سلنید', en: 'selenide', enCap: 'Selenide' },
    Te: { fa: 'تلورید', en: 'telluride', enCap: 'Telluride' },
    As: { fa: 'آرسنید', en: 'arsenide', enCap: 'Arsenide' },
    At: { fa: 'استاتید', en: 'astatide', enCap: 'Astatide' },
    Ts: { fa: 'تنسید', en: 'tennesside', enCap: 'Tennesside' }
  };

  const SPECIAL_BINARY = {
    'Br+H': {
      formula: 'HBr', isIonic: false, elements: ['H', 'Br'],
      fa: { name: 'هیدروژن برمید', bondType: 'کووالانسی قطبی', explanation: 'هیدروژن و برم یک جفت الکترون به اشتراک می‌گذارند و گاز هیدروژن برمید (در آب: هیدروبرومیک اسید) می‌سازند.' },
      en: { name: 'Hydrogen Bromide', bondType: 'Polar Covalent', explanation: 'Hydrogen and bromine share an electron pair to form HBr gas (hydrobromic acid in water).' }
    },
    'H+I': {
      formula: 'HI', isIonic: false, elements: ['H', 'I'],
      fa: { name: 'هیدروژن یدید', bondType: 'کووالانسی قطبی', explanation: 'هیدروژن و ید با اشتراک یک جفت الکترون مولکول هیدروژن یدید می‌سازند که در آب اسید قوی ایجاد می‌کند.' },
      en: { name: 'Hydrogen Iodide', bondType: 'Polar Covalent', explanation: 'Hydrogen and iodine share an electron pair to form HI, a strong acid when dissolved in water.' }
    },
    'H+P': {
      formula: 'PH₃', isIonic: false, elements: ['P', 'H'],
      fa: { name: 'فسفین (فسفر تری‌هیدرید)', bondType: 'کووالانسی', explanation: 'یک اتم فسفر با سه اتم هیدروژن پیوند کووالانسی می‌سازد و ساختار هرمی مشابه آمونیاک دارد.' },
      en: { name: 'Phosphine', bondType: 'Covalent', explanation: 'Phosphorus forms three single covalent bonds with hydrogen in a pyramidal molecule.' }
    },
    'H+Si': {
      formula: 'SiH₄', isIonic: false, elements: ['Si', 'H'],
      fa: { name: 'سیلان (سیلیسیم تتراهیدرید)', bondType: 'کووالانسی چهاروجهی', explanation: 'سیلیسیم با چهار اتم هیدروژن پیوند یگانه می‌سازد و ساختاری مشابه متان دارد.' },
      en: { name: 'Silane', bondType: 'Covalent Tetrahedral', explanation: 'Silicon forms four single covalent bonds with hydrogen in a tetrahedral molecule.' }
    },
    'B+H': {
      formula: 'BH₃', isIonic: false, elements: ['B', 'H'],
      fa: { name: 'بوران', bondType: 'کووالانسی مسطح', explanation: 'بور با سه اتم هیدروژن پیوند کووالانسی می‌سازد و مولکولی مثلثی مسطح ایجاد می‌کند.' },
      en: { name: 'Borane', bondType: 'Trigonal Planar Covalent', explanation: 'Boron forms three covalent bonds with hydrogen in a trigonal planar arrangement.' }
    },
    'F+O': {
      formula: 'OF₂', isIonic: false, elements: ['O', 'F'],
      fa: { name: 'اکسیژن دی‌فلوئورید', bondType: 'کووالانسی قطبی', explanation: 'به دلیل الکترونگاتیوی بسیار بالای فلوئور، اکسیژن با دو اتم فلوئور ترکیب OF₂ را می‌سازد.' },
      en: { name: 'Oxygen Difluoride', bondType: 'Polar Covalent', explanation: 'Because fluorine is more electronegative than oxygen, two F atoms bond to one O atom.' }
    },
    'C+S': {
      formula: 'CS₂', isIonic: false, elements: ['C', 'S'],
      fa: { name: 'کربن دی‌سولفید', bondType: 'کووالانسی (پیوند دوگانه)', explanation: 'کربن مرکزی با دو اتم گوگرد پیوند دوگانه (S=C=S) در آرایش خطی می‌سازد.' },
      en: { name: 'Carbon Disulfide', bondType: 'Covalent (Double Bonds)', explanation: 'Carbon forms double covalent bonds with two sulfur atoms in a linear S=C=S molecule.' }
    },
    'C+Si': {
      formula: 'SiC', isIonic: false, elements: ['Si', 'C'],
      fa: { name: 'سیلیسیم کاربید', bondType: 'شبکه کووالانسی بسیار سخت', explanation: 'اتم‌های سیلیسیم و کربن یک شبکه کووالانسی چهاروجهی فوق‌العاده سخت و مقاوم به گرما می‌سازند.' },
      en: { name: 'Silicon Carbide', bondType: 'Covalent Network Solid', explanation: 'Silicon and carbon form a super-hard 3D tetrahedral covalent network.' }
    },
    'B+N': {
      formula: 'BN', isIonic: false, elements: ['B', 'N'],
      fa: { name: 'بور نیترید', bondType: 'شبکه کووالانسی', explanation: 'بور و نیتروژن در نسبت ۱ به ۱ شبکه‌ای با سختی بسیار بالا مشابه الماس یا گرافیت می‌سازند.' },
      en: { name: 'Boron Nitride', bondType: 'Covalent Network', explanation: 'Boron and nitrogen bond in a 1:1 ratio to form hard, heat-resistant crystalline networks.' }
    },
    'Ca+O': {
      formula: 'CaO', isIonic: true, elements: ['Ca', 'O'],
      fa: { name: 'کلسیم اکسید (آهک زنده)', bondType: 'اکسید یونی', explanation: 'کلسیم دو الکترون به اکسیژن می‌دهد و ترکیب یونی کلسیم اکسید (آهک زنده) با نقطه ذوب بسیار بالا می‌سازد.' },
      en: { name: 'Calcium Oxide (Quicklime)', bondType: 'Ionic Oxide', explanation: 'Calcium transfers two electrons to oxygen, forming high-melting ionic quicklime (CaO).' }
    },
    'Cl+F': {
      formula: 'ClF', isIonic: false, elements: ['Cl', 'F'],
      fa: { name: 'کلر مونو‌فلوئورید', bondType: 'بین‌هالوژنی کووالانسی', explanation: 'دو هالوژن کلر و فلوئور با اشتراک یک جفت الکترون ترکیب بین‌هالوژنی ClF می‌سازند.' },
      en: { name: 'Chlorine Monofluoride', bondType: 'Interhalogen Covalent', explanation: 'Chlorine and fluorine share a single electron pair in the interhalogen molecule ClF.' }
    },
    'Br+F': {
      formula: 'BrF', isIonic: false, elements: ['Br', 'F'],
      fa: { name: 'برم مونو‌فلوئورید', bondType: 'بین‌هالوژنی کووالانسی', explanation: 'برم و فلوئور با پیوند کووالانسی قطبی یک ترکیب بین‌هالوژنی ۱ به ۱ می‌سازند.' },
      en: { name: 'Bromine Monofluoride', bondType: 'Interhalogen Covalent', explanation: 'Bromine and fluorine form a 1:1 polar covalent interhalogen compound.' }
    },
    'Br+Cl': {
      formula: 'BrCl', isIonic: false, elements: ['Br', 'Cl'],
      fa: { name: 'برم مونو‌کلرید', bondType: 'بین‌هالوژنی کووالانسی', explanation: 'برم و کلر با اشتراک یک جفت الکترون ترکیب بین‌هالوژنی BrCl را تشکیل می‌دهند.' },
      en: { name: 'Bromine Monochloride', bondType: 'Interhalogen Covalent', explanation: 'Bromine and chlorine share an electron pair to form BrCl.' }
    },
    'F+I': {
      formula: 'IF', isIonic: false, elements: ['I', 'F'],
      fa: { name: 'ید مونو‌فلوئورید', bondType: 'بین‌هالوژنی کووالانسی', explanation: 'ید و فلوئور یک پیوند کووالانسی قطبی برقرار کرده و ترکیب بین‌هالوژنی IF می‌سازند.' },
      en: { name: 'Iodine Monofluoride', bondType: 'Interhalogen Covalent', explanation: 'Iodine and fluorine form a polar covalent interhalogen bond.' }
    },
    'Cl+I': {
      formula: 'ICl', isIonic: false, elements: ['I', 'Cl'],
      fa: { name: 'ید مونو‌کلرید', bondType: 'بین‌هالوژنی کووالانسی', explanation: 'ید و کلر با اشتراک یک جفت الکترون ترکیب بین‌هالوژنی قطبی ICl را می‌سازند.' },
      en: { name: 'Iodine Monochloride', bondType: 'Interhalogen Covalent', explanation: 'Iodine and chlorine form the polar interhalogen molecule ICl.' }
    },
    'Br+I': {
      formula: 'IBr', isIonic: false, elements: ['I', 'Br'],
      fa: { name: 'ید مونو‌برمید', bondType: 'بین‌هالوژنی کووالانسی', explanation: 'ید و برم با پیوند کووالانسی ساده ترکیب بین‌هالوژنی IBr را تشکیل می‌دهند.' },
      en: { name: 'Iodine Monobromide', bondType: 'Interhalogen Covalent', explanation: 'Iodine and bromine bond covalently in a 1:1 interhalogen ratio.' }
    }
  };

  function getBinaryCompoundNames(cat, nCat, ani, nAni, isIonic) {
    const locCat = cat[state.lang] || cat.fa;
    const faCatName = (cat.fa && cat.fa.name) || locCat.name;
    const enCatName = (cat.en && cat.en.name) || locCat.name;
    const stem = ANION_STEMS[ani.sym];
    const faAniStem = stem ? stem.fa : ((ani.fa && ani.fa.name) || '');
    const enAniLower = stem ? stem.en : ((ani.en && ani.en.name) || '');
    const enAniCap = stem ? stem.enCap : enAniLower;

    if (isIonic) {
      let stockFa = faCatName;
      let stockEn = enCatName;
      if (cat.sym === 'Fe') {
        stockFa = 'آهن(III)';
        stockEn = 'Iron(III)';
      } else if (cat.sym === 'Cu') {
        stockFa = 'مس(II)';
        stockEn = 'Copper(II)';
      }
      return {
        fa: `${stockFa} ${faAniStem}`,
        en: `${stockEn} ${enAniCap}`
      };
    }

    // Covalent IUPAC prefixes
    const faPrefixes = { 1: '', 2: 'دی‌', 3: 'تری‌', 4: 'تترا', 5: 'پنتا', 6: 'هگزا' };
    const enPrefixes = { 1: '', 2: 'Di', 3: 'Tri', 4: 'Tetra', 5: 'Penta', 6: 'Hexa' };

    const faCatPref = nCat > 1 ? (faPrefixes[nCat] || '') : '';
    const enCatPref = nCat > 1 ? (enPrefixes[nCat] || '') : '';
    const enCatWord = enCatPref ? `${enCatPref}${enCatName.toLowerCase()}` : enCatName;

    let faAniPref = faPrefixes[nAni] || '';
    let faAniPart = `${faAniPref}${faAniStem}`;
    if (ani.sym === 'O') {
      if (nAni === 1) faAniPart = 'مونوکسید';
      else if (nAni === 2) faAniPart = 'دی‌اکسید';
      else if (nAni === 3) faAniPart = 'تری‌اکسید';
      else if (nAni === 4) faAniPart = 'تتراکسید';
      else if (nAni === 5) faAniPart = 'پنتاکسید';
    }

    let enAniPref = enPrefixes[nAni] || '';
    let enAniWord = enAniPref ? `${enAniPref}${enAniLower}` : enAniCap;
    if (ani.sym === 'O') {
      if (nAni === 1) enAniWord = 'Monoxide';
      else if (nAni === 4) enAniWord = 'Tetroxide';
      else if (nAni === 5) enAniWord = 'Pentoxide';
    }

    return {
      fa: `${faCatPref}${faCatName} ${faAniPart}`.trim(),
      en: `${enCatWord} ${enAniWord}`.trim()
    };
  }

  function evaluateDynamicCombination(selectedObjs) {
    if (selectedObjs.length !== 2) return null;
    const [a, b] = selectedObjs;
    if (a.role === 'noble' || b.role === 'noble') return null;

    const symsSorted = [a.sym, b.sym].sort().join('+');

    // Special notable alloys
    if (symsSorted === 'C+Fe') {
      return {
        formula: 'Fe–C',
        isAlloy: true,
        isIonic: false,
        elements: ['Fe', 'C'],
        fa: {
          name: 'آلیاژ فولاد (کربن‌استیل)',
          bondType: 'آلیاژ فلزی / بین‌نشینی',
          explanation: 'افزودن درصد کمی کربن به شبکه بلوری آهن، آلیاژ بسیار مستحکم فولاد را می‌سازد که سختی و مقاومت آن از آهن خالص بسیار بیشتر است.'
        },
        en: {
          name: 'Steel Alloy',
          bondType: 'Interstitial Metallic Alloy',
          explanation: 'Small carbon atoms fit into interstitial spaces inside iron’s metallic lattice, creating strong steel.'
        }
      };
    }
    if (symsSorted === 'Cu+Zn') {
      return {
        formula: 'Cu–Zn',
        isAlloy: true,
        isIonic: false,
        elements: ['Cu', 'Zn'],
        fa: {
          name: 'آلیاژ برنج',
          bondType: 'آلیاژ فلزی جانشینی',
          explanation: 'فلزهای مس و روی هنگام ذوب شدن یک محلول جامد فلزی (آلیاژ برنج) با رنگ طلایی و مقاومت بالا در برابر خوردگی تشکیل می‌دهند.'
        },
        en: {
          name: 'Brass Alloy',
          bondType: 'Substitutional Metallic Alloy',
          explanation: 'Copper and zinc mix atomically in a metallic lattice to form golden brass, stronger and more corrosion-resistant than pure copper.'
        }
      };
    }

    // Special curated binary dictionary (e.g. PH3, SiH4, CS2, CaO, OF2, interhalogens)
    if (SPECIAL_BINARY[symsSorted]) {
      return {
        ...SPECIAL_BINARY[symsSorted],
        isAlloy: false
      };
    }

    // Two metals -> named metallic alloy
    if (a.role === 'metal' && b.role === 'metal') {
      const faA = (a.fa && a.fa.name) || a.sym;
      const faB = (b.fa && b.fa.name) || b.sym;
      const enA = (a.en && a.en.name) || a.sym;
      const enB = (b.en && b.en.name) || b.sym;
      return {
        formula: `${a.sym}–${b.sym}`,
        isAlloy: true,
        isIonic: false,
        elements: [a.sym, b.sym],
        fa: {
          name: `آلیاژ ${faA} و ${faB}`,
          bondType: 'پیوند فلزی (آلیاژ)',
          explanation: `دو فلز ${faA} و ${faB} در حالت مذاب با پیوند فلزی و دریای الکترونی مشترک یک آلیاژ همگن تشکیل می‌دهند.`
        },
        en: {
          name: `${enA}–${enB} Alloy`,
          bondType: 'Metallic Alloy',
          explanation: `${enA} and ${enB} share delocalized electrons in a metallic crystal lattice rather than forming an ionic salt.`
        }
      };
    }

    // Determine cation (electropositive) & anion (electronegative)
    const isMetalA = a.role === 'metal' || a.role === 'metalloid';
    const isMetalB = b.role === 'metal' || b.role === 'metalloid';

    let cat = null;
    let ani = null;
    let isIonic = false;

    if (isMetalA && !isMetalB && b.negOx < 0) {
      cat = a;
      ani = b;
      isIonic = a.role === 'metal';
    } else if (isMetalB && !isMetalA && a.negOx < 0) {
      cat = b;
      ani = a;
      isIonic = b.role === 'metal';
    } else if (!isMetalA && !isMetalB) {
      const orderPriority = ['H', 'C', 'P', 'N', 'Se', 'S', 'Ts', 'At', 'I', 'Br', 'Cl', 'O', 'F'];
      const pA = orderPriority.indexOf(a.sym);
      const pB = orderPriority.indexOf(b.sym);
      if (pA < pB && a.ox > 0 && b.negOx < 0) {
        cat = a;
        ani = b;
      } else if (pB < pA && b.ox > 0 && a.negOx < 0) {
        cat = b;
        ani = a;
      }
    }

    if (cat && ani && cat.ox > 0 && ani.negOx < 0) {
      const vCat = Math.abs(cat.ox);
      const vAni = Math.abs(ani.negOx);
      const d = gcd(vCat, vAni);
      const nCat = vAni / d;
      const nAni = vCat / d;
      const formula = `${cat.sym}${formatSubscript(nCat)}${ani.sym}${formatSubscript(nAni)}`;
      const names = getBinaryCompoundNames(cat, nCat, ani, nAni, isIonic);

      const faCat = (cat.fa && cat.fa.name) || cat.sym;
      const faAni = (ani.fa && ani.fa.name) || ani.sym;
      const enCat = (cat.en && cat.en.name) || cat.sym;
      const enAni = (ani.en && ani.en.name) || ani.sym;

      if (isIonic) {
        return {
          formula,
          isAlloy: false,
          isIonic: true,
          elements: [cat.sym, ani.sym],
          fa: {
            name: names.fa,
            bondType: 'ترکیب یونی',
            explanation: `فلز ${faCat} با ظرفیت +${vCat} الکترون‌های خود را به نافلز ${faAni} (بار −${vAni}) منتقل کرده و ترکیب یونی ${names.fa} (${formula}) را می‌سازد.`
          },
          en: {
            name: names.en,
            bondType: 'Ionic Compound',
            explanation: `${enCat} (+${vCat}) transfers electrons to ${enAni} (−${vAni}), balancing charge to form ${names.en} (${formula}).`
          }
        };
      }

      return {
        formula,
        isAlloy: false,
        isIonic: false,
        elements: [cat.sym, ani.sym],
        fa: {
          name: names.fa,
          bondType: 'ترکیب کووالانسی',
          explanation: `${faCat} (ظرفیت ${vCat}) و ${faAni} (ظرفیت ${vAni}) با اشتراک الکترون‌های ظرفیت، ترکیب کووالانسی ${names.fa} (${formula}) را تشکیل می‌دهند.`
        },
        en: {
          name: names.en,
          bondType: 'Covalent Compound',
          explanation: `${enCat} (valence ${vCat}) and ${enAni} (valence ${vAni}) share valence electrons to form ${names.en} (${formula}).`
        }
      };
    }

    return null;
  }

  function showDynamicResult(dyn, countProgress = true) {
    ecCurrentMode = { type: 'dynamic', key: null, data: dyn };
    document.querySelectorAll('.preset-chip').forEach((chip) => chip.classList.remove('active'));
    const loc = dyn[state.lang] || dyn.fa;

    const titleEl = document.getElementById('ec-compound-title');
    if (titleEl) titleEl.textContent = loc.name;
    const formulaEl = document.getElementById('ec-compound-formula');
    if (formulaEl) formulaEl.textContent = dyn.formula;

    const svgInner = buildAutoCompoundSvg(dyn.elements, dyn.isIonic);
    const svgWrap = document.getElementById('ec-compound-svg-wrap');
    if (svgWrap) svgWrap.innerHTML = `<svg viewBox="0 0 280 150" width="280" height="150" role="img" aria-label="${loc.name}">${svgInner}</svg>`;

    const termKey = dyn.isAlloy ? 'alloy' : resolveEcBondTermKey(loc.bondType);
    renderEcBondLine(termKey, loc.bondType);
    refreshEc3dIfVisible();
  }

  function renderHypotheticalResult(countProgress = true) {
    ecCurrentMode = { type: 'hypothetical', key: null, data: { elements: [...ecSelectedSymbols] } };
    document.querySelectorAll('.preset-chip').forEach((chip) => chip.classList.remove('active'));

    const selectedObjs = ecSelectedSymbols.map((s) => ELEMENTS.find((e) => e.sym === s)).filter(Boolean);
    const hasNoble = selectedObjs.some((e) => e.fam === 'noble');

    const titleEl = document.getElementById('ec-compound-title');
    const formulaEl = document.getElementById('ec-compound-formula');
    if (formulaEl) formulaEl.textContent = '';

    if (ecSelectedSymbols.length === 1) {
      const elLoc = selectedObjs[0][state.lang] || selectedObjs[0].fa;
      if (titleEl) titleEl.textContent = `${elLoc.name} (${selectedObjs[0].sym})`;
      renderEcBondLine(selectedObjs[0].fam === 'noble' ? 'noble' : 'single');
    } else if (hasNoble) {
      if (titleEl) titleEl.textContent = ecSelectedSymbols.join(' + ');
      renderEcBondLine('noble');
    } else {
      if (titleEl) titleEl.textContent = ecSelectedSymbols.join(' + ');
      renderEcBondLine('unpaired');
    }

    const diagLabel = state.lang === 'fa' ? 'نمودار عناصر انتخاب‌شده' : 'Selected element diagram';
    let svgInner = '';
    if (ecSelectedSymbols.length === 1) {
      svgInner = `
        <circle cx="140" cy="75" r="28" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="140" y="80" text-anchor="middle" fill="#e0f2fe" font-weight="700" font-size="15">${ecSelectedSymbols[0]}</text>
      `;
    } else if (ecSelectedSymbols.length === 2) {
      svgInner = `
        <circle cx="95" cy="75" r="24" fill="rgba(245,158,11,0.18)" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="95" y="80" text-anchor="middle" fill="#fde68a" font-weight="700" font-size="14">${ecSelectedSymbols[0]}</text>
        <text x="140" y="80" text-anchor="middle" fill="#94a3b8" font-size="16">≠</text>
        <circle cx="185" cy="75" r="24" fill="rgba(148,163,184,0.14)" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="185" y="80" text-anchor="middle" fill="#cbd5e1" font-weight="700" font-size="14">${ecSelectedSymbols[1]}</text>
      `;
    } else if (ecSelectedSymbols.length === 3) {
      svgInner = `
        <circle cx="62" cy="75" r="22" fill="rgba(245,158,11,0.18)" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="62" y="80" text-anchor="middle" fill="#fde68a" font-weight="700" font-size="13">${ecSelectedSymbols[0] || '?'}</text>
        <text x="101" y="80" text-anchor="middle" fill="#94a3b8" font-size="15">+</text>
        <circle cx="140" cy="75" r="22" fill="rgba(148,163,184,0.14)" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="140" y="80" text-anchor="middle" fill="#cbd5e1" font-weight="700" font-size="13">${ecSelectedSymbols[1] || '?'}</text>
        <text x="179" y="80" text-anchor="middle" fill="#94a3b8" font-size="15">+</text>
        <circle cx="218" cy="75" r="22" fill="rgba(245,158,11,0.18)" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="218" y="80" text-anchor="middle" fill="#fde68a" font-weight="700" font-size="13">${ecSelectedSymbols[2] || '?'}</text>
      `;
    } else {
      const xs = [44, 108, 172, 236];
      svgInner = xs.map((x, idx) => `
        <circle cx="${x}" cy="75" r="19" fill="rgba(245,158,11,0.16)" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="${x}" y="80" text-anchor="middle" fill="#fde68a" font-weight="700" font-size="12">${ecSelectedSymbols[idx] || '?'}</text>
      `).join('');
    }

    const svgWrap = document.getElementById('ec-compound-svg-wrap');
    if (svgWrap) {
      svgWrap.innerHTML = `
        <svg viewBox="0 0 280 150" width="280" height="150" role="img" aria-label="${diagLabel}">
          ${svgInner}
        </svg>
      `;
    }
    refreshEc3dIfVisible();
  }

  function analyzeCustomSelection(keepSelection = false) {
    if (ecSelectedSymbols.length === 0) {
      showToast(t('toast_select_el_title'), t('toast_select_el_msg'));
      return;
    }

    const sortedSel = [...ecSelectedSymbols].sort().join('+');
    const matchedKey = Object.keys(COMPOUNDS).find((k) => {
      const sortedComp = [...COMPOUNDS[k].elements].sort().join('+');
      return sortedComp === sortedSel;
    });

    if (matchedKey) {
      playTone('complete');
      showCompoundResult(matchedKey, true, { keepSelection: keepSelection === true });
      return;
    }

    const selectedObjs = ecSelectedSymbols.map((s) => ELEMENTS.find((e) => e.sym === s)).filter(Boolean);
    const dyn = evaluateDynamicCombination(selectedObjs);
    if (dyn) {
      playTone('complete');
      showDynamicResult(dyn, true);
      return;
    }

    playTone('click');
    renderHypotheticalResult(true);
  }

  function renderPeriodicTiles() {
    const grid = document.getElementById('periodic-table-grid');
    if (!grid) return;
    grid.innerHTML = '';
    ELEMENTS.forEach((el) => {
      const loc = el[state.lang] || el.fa;
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = `el-tile fam-${el.fam}`;
      tile.style.gridRow = String(el.row);
      tile.style.gridColumn = String(el.col);
      tile.dataset.sym = el.sym;
      tile.setAttribute('aria-label', `${loc.name}, ${el.sym}, ${el.z}`);
      tile.innerHTML = `
        <span class="el-tile-num">${el.z}</span>
        <strong class="el-tile-sym">${el.sym}</strong>
        <span class="el-tile-name">${loc.name}</span>
      `;
      tile.addEventListener('click', () => {
        playTone('click');
        inspectElement(el);
        if (ecSelectedSymbols.includes(el.sym)) {
          ecSelectedSymbols = ecSelectedSymbols.filter((s) => s !== el.sym);
        } else {
          if (ecSelectedSymbols.length >= 4) ecSelectedSymbols.shift();
          ecSelectedSymbols.push(el.sym);
        }
        renderSelectedSlots();
        if (ecSelectedSymbols.length >= 1) {
          analyzeCustomSelection(true);
        } else {
          renderEmptyCompoundState();
        }
      });
      grid.appendChild(tile);
    });

    // Series placeholders (57–71, 89–103), spacer row, and row labels for Lanthanides / Actinides
    const markers = [
      { row: 6, col: 3, range: '57–71', label: state.lang === 'fa' ? 'لانتانید' : 'Lanthanides', fam: 'lanthanide', targetRow: 9 },
      { row: 7, col: 3, range: '89–103', label: state.lang === 'fa' ? 'اکتینید' : 'Actinides', fam: 'actinide', targetRow: 10 }
    ];
    markers.forEach((m) => {
      const cell = document.createElement('div');
      cell.className = `ptable-series-marker fam-${m.fam}`;
      cell.style.gridRow = String(m.row);
      cell.style.gridColumn = String(m.col);
      cell.innerHTML = `<strong>${m.range}</strong><span>${m.label}</span>`;
      grid.appendChild(cell);
    });

    const spacer = document.createElement('div');
    spacer.className = 'ptable-spacer';
    spacer.style.gridRow = '8';
    spacer.style.gridColumn = '1 / -1';
    spacer.setAttribute('aria-hidden', 'true');
    grid.appendChild(spacer);

    const rowLabels = [
      { row: 9, range: '57–71', title: state.lang === 'fa' ? 'لانتانیدها (La–Lu)' : 'Lanthanides (La–Lu)', fam: 'lanthanide' },
      { row: 10, range: '89–103', title: state.lang === 'fa' ? 'اکتینیدها (Ac–Lr)' : 'Actinides (Ac–Lr)', fam: 'actinide' }
    ];
    rowLabels.forEach((rl) => {
      const lbl = document.createElement('div');
      lbl.className = `ptable-series-label fam-${rl.fam}`;
      lbl.style.gridRow = String(rl.row);
      lbl.style.gridColumn = '1 / 4';
      lbl.innerHTML = `<strong>${rl.title}</strong><span>${rl.range}</span>`;
      grid.appendChild(lbl);
    });

    applyPeriodicFilter();
  }

  function applyPeriodicFilter() {
    const searchEl = document.getElementById('ptable-search');
    const q = (searchEl ? searchEl.value : '').trim().toLowerCase();
    document.querySelectorAll('.el-tile').forEach((tile) => {
      if (!q) {
        tile.classList.remove('dimmed');
        return;
      }
      const el = ELEMENTS.find((e) => e.sym === tile.dataset.sym);
      if (!el) return;
      const haystack = `${el.sym} ${el.z} ${el.fa.name} ${el.en.name}`.toLowerCase();
      tile.classList.toggle('dimmed', !haystack.includes(q));
    });
  }

  function refreshElementCombinerLang() {
    renderPeriodicTiles();
    inspectElement(ecInspectedElement);
    renderSelectedSlots();
    if (ecCurrentMode.type === 'compound' && ecCurrentMode.key) {
      showCompoundResult(ecCurrentMode.key, false, { keepSelection: true });
    } else if (ecCurrentMode.type === 'dynamic' && ecSelectedSymbols.length === 2) {
      const selectedObjs = ecSelectedSymbols.map((s) => ELEMENTS.find((e) => e.sym === s)).filter(Boolean);
      const dyn = evaluateDynamicCombination(selectedObjs);
      if (dyn) showDynamicResult(dyn, false);
    } else if (ecSelectedSymbols.length > 0) {
      renderHypotheticalResult(false);
    } else {
      renderEmptyCompoundState();
    }
  }

  function initElementCombiner() {
    renderPeriodicTiles();

    document.getElementById('ptable-search')?.addEventListener('input', applyPeriodicFilter);

    document.getElementById('ec-open-ptable-btn')?.addEventListener('click', () => {
      playTone('click');
      openPeriodicTableModal();
    });
    document.getElementById('ptable-close-btn')?.addEventListener('click', () => {
      playTone('click');
      closePeriodicTableModal();
    });
    document.getElementById('ptable-done-btn')?.addEventListener('click', () => {
      playTone('click');
      closePeriodicTableModal();
    });
    const ptModal = document.getElementById('ptable-modal');
    if (ptModal) {
      ptModal.addEventListener('click', (e) => {
        if (e.target === ptModal) closePeriodicTableModal();
      });
    }

    document.addEventListener('click', (e) => {
      const pop = document.getElementById('ec-bond-popover');
      if (pop && !pop.hidden && !pop.contains(e.target) && !e.target.closest('.bond-term-link')) {
        closeEcBondPopover();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const modal = document.getElementById('ptable-modal');
      if (modal && !modal.hidden) {
        closePeriodicTableModal();
        return;
      }
      closeEcBondPopover();
    });

    document.querySelectorAll('.preset-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        playTone('drop');
        showCompoundResult(chip.dataset.compound, true);
      });
    });

    const resetBtn = document.getElementById('ec-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        ecSelectedSymbols = [];
        document.querySelectorAll('.preset-chip').forEach((chip) => chip.classList.remove('active'));
        renderSelectedSlots();
        renderEmptyCompoundState();
        playTone('click');
      });
    }

    document.querySelectorAll('.ec-view-toggle .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setEcDimMode(btn.dataset.ecDim || '3d');
        playTone('click');
      });
    });

    const canvas3d = document.getElementById('ec-compound-3d-canvas');
    if (canvas3d) {
      canvas3d.addEventListener('pointerdown', (e) => {
        ec3dDragging = true;
        ec3dLastX = e.clientX;
        ec3dLastY = e.clientY;
        canvas3d.setPointerCapture(e.pointerId);
      });
      canvas3d.addEventListener('pointermove', (e) => {
        if (!ec3dDragging) return;
        const dx = e.clientX - ec3dLastX;
        const dy = e.clientY - ec3dLastY;
        ec3dLastX = e.clientX;
        ec3dLastY = e.clientY;
        ec3dRotY += dx * 0.015;
        ec3dRotX = Math.max(-1.4, Math.min(1.4, ec3dRotX + dy * 0.015));
        drawEcCompound3D();
      });
      ['pointerup', 'pointercancel'].forEach((ev) => {
        canvas3d.addEventListener(ev, () => {
          ec3dDragging = false;
        });
      });
    }

    inspectElement(ELEMENTS[0]);
    setEcDimMode('3d');
    showCompoundResult('NaCl', false);
    requestAnimationFrame(animateEcCompound3D);
  }

  /* ---------------------------------------------------------
     EXPERIMENT 3: CHEMICAL REACTION OBSERVER (Canvas)
     --------------------------------------------------------- */
  const REACTIONS = {
    'vinegar-soda': {
      equation: 'CH₃COOH(aq) + NaHCO₃(s) → CH₃COONa(aq) + H₂O(l) + CO₂(g)↑',
      startColor: [56, 189, 248, 0.35],
      endColor: [103, 232, 249, 0.45],
      mode: 'gas',
      fa: {
        title: 'سرکه و جوش شیرین',
        reactants: 'استیک اسید (سرکه) + سدیم بی‌کربنات (جوش شیرین)',
        products: 'سدیم استات + آب + گاز کربن دی‌اکسید (CO₂)',
        molecular: 'یون‌های هیدروژن از استیک اسید با یون‌های بی‌کربنات (HCO₃⁻) واکنش داده و کربنیک اسید ناپایدار می‌سازند که به‌سرعت به آب و حباب‌های گاز CO₂ تجزیه می‌شود.'
      },
      en: {
        title: 'Vinegar & Baking Soda',
        reactants: 'Acetic acid (vinegar) + Sodium bicarbonate (baking soda)',
        products: 'Sodium acetate + Water + Carbon dioxide gas (CO₂)',
        molecular: 'Hydrogen ions from acetic acid react with bicarbonate ions (HCO₃⁻) to form carbonic acid, which rapidly decomposes into water and escaping CO₂ gas bubbles.'
      }
    },
    'indicator-shift': {
      equation: 'HIn(aq, colorless) + OH⁻(aq) → In⁻(aq, magenta) + H₂O(l)',
      startColor: [203, 213, 225, 0.25],
      endColor: [236, 72, 153, 0.72],
      mode: 'color',
      fa: {
        title: 'تیتراسیون با شناساگر اسید-باز',
        reactants: 'محلول بی‌رنگ شناساگر + یون‌های هیدروکسید رقیق (OH⁻)',
        products: 'یون شناساگر بدون پروتون (ارغوانی) + آب',
        molecular: 'افزودن باز سبب جدا شدن پروتون (H⁺) از مولکول‌های فنل‌فتالئین می‌شود و با تغییر آرایش الکترونی حلقه، رنگ محلول به ارغوانی درخشان تغییر می‌کند.'
      },
      en: {
        title: 'Acid-Base Indicator Titration',
        reactants: 'Colorless indicator solution + Dilute hydroxide ions (OH⁻)',
        products: 'Deprotonated indicator ion (magenta) + Water',
        molecular: 'Adding base removes protons (H⁺) from phenolphthalein indicator molecules, altering their conjugated ring structure so they absorb green light and appear bright magenta.'
      }
    },
    precipitate: {
      equation: 'CaCl₂(aq) + Na₂CO₃(aq) → CaCO₃(s)↓ + 2NaCl(aq)',
      startColor: [148, 163, 184, 0.26],
      endColor: [226, 232, 240, 0.56],
      mode: 'precipitate',
      fa: {
        title: 'تشکیل رسوب کلسیم کربنات',
        reactants: 'محلول شفاف کلسیم کلرید + محلول شفاف سدیم کربنات',
        products: 'رسوب جامد سفید کلسیم کربنات + سدیم کلرید محلول',
        molecular: 'هنگام برخورد یون‌های Ca²⁺ و CO₃²⁻ در محلول، جاذبه قوی میان آن‌ها بلورهای جامد CaCO₃ می‌سازد که در آب حل نمی‌شوند و به شکل رسوب سفید ته‌نشین می‌گردند.'
      },
      en: {
        title: 'Calcium Carbonate Precipitation',
        reactants: 'Clear calcium chloride solution + Clear sodium carbonate solution',
        products: 'Insoluble white calcium carbonate precipitate + Aqueous sodium chloride',
        molecular: 'When Ca²⁺ and CO₃²⁻ ions collide in solution, they attract strongly enough to form solid CaCO₃ crystals that cannot dissolve in water and settle out as a white precipitate.'
      }
    },
    displacement: {
      equation: 'Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)↓',
      startColor: [37, 99, 235, 0.68],
      endColor: [52, 211, 153, 0.54],
      mode: 'displacement',
      fa: {
        title: 'مدل آهن و مس(II) سولفات',
        reactants: 'تیغه فلز آهن + محلول آبی مس(II) سولفات',
        products: 'محلول سبز کمرنگ آهن(II) سولفات + لایه مس سرخرنگ',
        molecular: 'اتم‌های آهن واکنش‌پذیرتر از مس هستند و به یون‌های Cu²⁺ الکترون می‌دهند. آهن به شکل یون Fe²⁺ وارد محلول می‌شود (رنگ سبز) و مس جامد روی تیغه می‌نشیند.'
      },
      en: {
        title: 'Iron & Copper(II) Sulfate Model',
        reactants: 'Iron metal strip + Blue copper(II) sulfate solution',
        products: 'Pale green iron(II) sulfate solution + Reddish-brown copper deposit',
        molecular: 'Iron atoms are more reactive than copper and transfer electrons to dissolved Cu²⁺ ions. Iron enters solution as Fe²⁺ (turning the liquid green) while solid copper plates onto the strip.'
      }
    },
    'zinc-acid': {
      equation: 'Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g)↑',
      startColor: [148, 163, 184, 0.25],
      endColor: [186, 230, 253, 0.34],
      mode: 'gas',
      gasFormula: 'H₂(g)',
      hasStrip: true,
      fa: {
        title: 'فلز روی و اسید کلریدریک',
        reactants: 'تیغه فلز روی (Zn) + محلول هیدروکلریک اسید',
        products: 'محلول روی کلرید (ZnCl₂) + حباب‌های گاز هیدروژن (H₂)',
        molecular: 'فلز روی به یون‌های H⁺ اسید الکترون می‌دهد؛ یون‌های Zn²⁺ وارد محلول می‌شوند و اتم‌های هیدروژن با هم ترکیب شده و حباب‌های گاز H₂ به سرعت بالا می‌آیند.'
      },
      en: {
        title: 'Zinc Metal & Hydrochloric Acid',
        reactants: 'Zinc strip (Zn) + Dilute hydrochloric acid',
        products: 'Aqueous zinc chloride (ZnCl₂) + Hydrogen gas (H₂)',
        molecular: 'Zinc transfers electrons to H⁺ ions in the acid, dissolving as Zn²⁺ while hydrogen atoms pair up into rapidly rising H₂ gas bubbles.'
      }
    }
  };

  let rxSelected = 'vinegar-soda';
  let rxRunning = false;
  let rxProgress = 0;
  let rxParticles = [];
  let rxRafId = null;

  function lerpColor(c1, c2, tVal) {
    const r = Math.round(c1[0] + (c2[0] - c1[0]) * tVal);
    const g = Math.round(c1[1] + (c2[1] - c1[1]) * tVal);
    const b = Math.round(c1[2] + (c2[2] - c1[2]) * tVal);
    const a = (c1[3] + (c2[3] - c1[3]) * tVal).toFixed(2);
    return `rgba(${r}, ${g}, ${b}, ${a})`;
  }

  function updateReactionTextUI() {
    const rx = REACTIONS[rxSelected];
    const loc = rx[state.lang] || rx.fa;
    document.getElementById('rx-equation').textContent = rx.equation;
    document.getElementById('rx-reactants').textContent = loc.reactants;
    document.getElementById('rx-products').textContent = loc.products;
    document.getElementById('rx-molecular-text').textContent = loc.molecular;

    const statusWord = rxRunning
      ? t('rx_state_reacting')
      : rxProgress >= 1
        ? t('rx_state_complete')
        : t('rx_state_ready');
    document.getElementById('rx-stage-title').textContent = `${loc.title} · ${statusWord}`;

    const startBtn = document.getElementById('rx-start-btn');
    if (startBtn) {
      if (rxRunning) {
        startBtn.textContent = t('btn_reacting');
      } else if (rxProgress >= 1) {
        startBtn.textContent = t('btn_run_again');
      } else {
        startBtn.textContent = t('btn_start_rx');
      }
    }

    const eduRes = document.getElementById('rx-edu-result');
    if (eduRes) {
      if (rxProgress >= 1) {
        eduRes.textContent =
          state.lang === 'fa'
            ? `واکنش «${loc.title}» تکمیل شد: فرآورده‌های مشاهده‌شده شامل ${loc.products}.`
            : `Completed ${loc.title}: observed ${loc.products}.`;
      } else {
        eduRes.textContent = t('exp3_edu_idle');
      }
    }
  }

  function selectReaction(key) {
    if (!REACTIONS[key]) return;
    rxSelected = key;
    resetReaction();

    document.querySelectorAll('.reaction-option').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.reaction === key);
    });
    updateReactionTextUI();
  }

  function resetReaction() {
    rxRunning = false;
    rxProgress = 0;
    rxParticles = [];
    if (rxRafId) {
      cancelAnimationFrame(rxRafId);
      rxRafId = null;
    }
    const pctEl = document.getElementById('rx-progress-pct');
    const fillEl = document.getElementById('rx-progress-fill');
    const startBtn = document.getElementById('rx-start-btn');
    if (pctEl) pctEl.textContent = '0%';
    if (fillEl) fillEl.style.width = '0%';
    if (startBtn) startBtn.disabled = false;
    updateReactionTextUI();
    drawReactionFrame();
  }

  function spawnReactionParticles(rx) {
    if (rx.mode === 'gas' && rxProgress < 0.92) {
      for (let i = 0; i < 3; i++) {
        rxParticles.push({
          x: 245 + Math.random() * 150,
          y: 285 - Math.random() * 40,
          vy: -(1.4 + Math.random() * 2.1),
          vx: (Math.random() - 0.5) * 0.6,
          r: 2 + Math.random() * 4,
          type: 'gas'
        });
      }
    } else if (rx.mode === 'precipitate' && rxProgress < 0.9 && rxParticles.length < 220) {
      for (let i = 0; i < 2; i++) {
        rxParticles.push({
          x: 235 + Math.random() * 170,
          y: 165 + Math.random() * 45,
          vy: 0.6 + Math.random() * 1.1,
          vx: (Math.random() - 0.5) * 0.5,
          r: 1.8 + Math.random() * 2.5,
          settled: false,
          type: 'precip'
        });
      }
    } else if (rx.mode === 'color' && rxProgress < 0.75) {
      if (Math.random() < 0.35) {
        rxParticles.push({
          x: 320 + (Math.random() - 0.5) * 16,
          y: 92,
          vy: 2.6,
          vx: 0,
          r: 4,
          type: 'drop'
        });
      }
    }
  }

  function drawReactionFrame() {
    const canvas = document.getElementById('reaction-canvas');
    if (!canvas) return;
    const w = 640;
    const h = 360;
    const ctx = setupHiDpiCanvas(canvas, w, h);
    const rx = REACTIONS[rxSelected];

    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = '#11161f';
    ctx.fillRect(0, 310, w, 50);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.24)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(40, 310);
    ctx.lineTo(w - 40, 310);
    ctx.stroke();

    const bx = 215;
    const by = 115;
    const bw = 210;
    const bh = 195;

    const liqTop = 165;
    const liqColor = lerpColor(rx.startColor, rx.endColor, rxProgress);
    ctx.fillStyle = liqColor;
    ctx.beginPath();
    drawRoundRect(ctx, bx + 4, liqTop, bw - 8, by + bh - liqTop - 4, [0, 0, 14, 14]);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.beginPath();
    ctx.ellipse(bx + bw / 2, liqTop, bw / 2 - 4, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    if (rx.mode === 'gas') {
      if (rx.hasStrip) {
        ctx.save();
        ctx.translate(290, 228);
        ctx.rotate(-0.28);
        ctx.fillStyle = `rgba(148, 163, 184, ${(1 - rxProgress * 0.45).toFixed(2)})`;
        ctx.fillRect(-9, -65, 18, 120);
        ctx.restore();
      }

      const foamAlpha = Math.sin(rxProgress * Math.PI) * 0.7;
      ctx.fillStyle = `rgba(224, 242, 254, ${foamAlpha.toFixed(2)})`;
      ctx.fillRect(bx + 6, liqTop - 6, bw - 12, 10);

      const balloonR = 14 + rxProgress * 26;
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.6)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(bx + bw - 20, by + 20);
      ctx.quadraticCurveTo(490, 90, 515, 130);
      ctx.stroke();

      ctx.fillStyle = 'rgba(6, 182, 212, 0.28)';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(515, 130 - balloonR, balloonR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#e0f2fe';
      ctx.font = '600 12px monospace';
      ctx.direction = 'ltr';
      ctx.textAlign = 'center';
      ctx.fillText(rx.gasFormula || 'CO₂(g)', 515, 134 - balloonR);
    }

    if (rx.mode === 'color') {
      ctx.fillStyle = 'rgba(148, 163, 184, 0.28)';
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.rect(313, 22, 14, 56);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(313, 78);
      ctx.lineTo(320, 94);
      ctx.lineTo(327, 78);
      ctx.fill();
    }

    if (rx.mode === 'precipitate') {
      const layerH = rxProgress * 24;
      if (layerH > 1) {
        ctx.fillStyle = 'rgba(241, 245, 249, 0.88)';
        ctx.beginPath();
        drawRoundRect(ctx, bx + 6, by + bh - 4 - layerH, bw - 12, layerH, [4, 4, 12, 12]);
        ctx.fill();
      }
    }

    if (rx.mode === 'displacement') {
      ctx.save();
      ctx.translate(320, 210);
      ctx.rotate(-0.22);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(-10, -90, 20, 155);
      if (rxProgress > 0.05) {
        ctx.fillStyle = `rgba(217, 119, 6, ${Math.min(0.95, rxProgress * 1.1).toFixed(2)})`;
        ctx.fillRect(-11, -30, 22, 95);
      }
      ctx.restore();
    }

    for (let i = rxParticles.length - 1; i >= 0; i--) {
      const p = rxParticles[i];
      if (p.type === 'gas') {
        p.x += p.vx;
        p.y += p.vy;
        ctx.fillStyle = 'rgba(224, 242, 254, 0.8)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        if (p.y < 75) rxParticles.splice(i, 1);
      } else if (p.type === 'precip') {
        if (!p.settled) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y >= by + bh - 12 - rxProgress * 18) {
            p.settled = true;
          }
        }
        ctx.fillStyle = 'rgba(248, 250, 252, 0.9)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === 'drop') {
        p.y += p.vy;
        ctx.fillStyle = '#f472b6';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        if (p.y >= liqTop) rxParticles.splice(i, 1);
      }
    }

    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(bx - 10, by);
    ctx.lineTo(bx, by + 10);
    ctx.lineTo(bx, by + bh - 16);
    ctx.quadraticCurveTo(bx, by + bh, bx + 16, by + bh);
    ctx.lineTo(bx + bw - 16, by + bh);
    ctx.quadraticCurveTo(bx + bw, by + bh, bx + bw, by + bh - 16);
    ctx.lineTo(bx + bw, by + 10);
    ctx.lineTo(bx + bw + 10, by);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(226, 232, 240, 0.45)';
    ctx.lineWidth = 1.5;
    [160, 200, 240, 280].forEach((gy) => {
      ctx.beginPath();
      ctx.moveTo(bx + 12, gy);
      ctx.lineTo(bx + 28, gy);
      ctx.stroke();
    });

    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 12px sans-serif';
    ctx.direction = state.lang === 'fa' ? 'rtl' : 'ltr';
    ctx.textAlign = 'center';
    ctx.fillText(t('rx_beaker_label'), bx + bw / 2, by + bh + 22);
  }

  function stepReaction() {
    if (!rxRunning) return;
    const rx = REACTIONS[rxSelected];
    const loc = rx[state.lang] || rx.fa;
    rxProgress = Math.min(1, rxProgress + 0.0055);
    spawnReactionParticles(rx);
    drawReactionFrame();

    const pct = Math.round(rxProgress * 100);
    const pctEl = document.getElementById('rx-progress-pct');
    const fillEl = document.getElementById('rx-progress-fill');
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (fillEl) fillEl.style.width = `${pct}%`;

    if (rxProgress < 1) {
      rxRafId = requestAnimationFrame(stepReaction);
    } else {
      rxRunning = false;
      const startBtn = document.getElementById('rx-start-btn');
      if (startBtn) startBtn.disabled = false;
      document.querySelector(`.reaction-option[data-reaction="${rxSelected}"]`)?.classList.add('observed');
      updateReactionTextUI();
      playTone('complete');
    }
  }

  function initReactionObserver() {
    document.querySelectorAll('.reaction-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        playTone('click');
        selectReaction(btn.dataset.reaction);
      });
    });

    const startBtn = document.getElementById('rx-start-btn');
    if (startBtn) {
      startBtn.addEventListener('click', () => {
        if (rxRunning) return;
        if (rxProgress >= 1) resetReaction();
        rxRunning = true;
        startBtn.disabled = true;
        updateReactionTextUI();
        playTone('drop');
        stepReaction();
      });
    }

    const resetBtn = document.getElementById('rx-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        playTone('click');
        resetReaction();
      });
    }

    selectReaction('vinegar-soda');
  }

  /* ---------------------------------------------------------
     EXPERIMENT 4: WATER ELECTROLYSIS (Canvas)
     --------------------------------------------------------- */
  let elxRunning = false;
  let elxVoltage = 6;
  let elxTime = 0;
  let elxH2Vol = 0;
  let elxO2Vol = 0;
  let elxBubbles = [];
  let elxRafId = null;
  let elxLastFrame = 0;

  function updateElectrolysisUI() {
    document.getElementById('elx-h2-vol').textContent = `${elxH2Vol.toFixed(1)} mL`;
    document.getElementById('elx-o2-vol').textContent = `${elxO2Vol.toFixed(1)} mL`;
    document.getElementById('elx-ratio-val').textContent = elxO2Vol > 0.2 ? `${(elxH2Vol / elxO2Vol).toFixed(2)} : 1` : '2 : 1';
    document.getElementById('elx-status-label').textContent = `${elxRunning ? t('elx_running') : t('elx_paused')} · ${elxTime.toFixed(1)} s`;

    const playBtn = document.getElementById('elx-play-btn');
    if (playBtn) {
      playBtn.textContent = elxRunning ? t('elx_pause') : elxH2Vol >= 40 ? t('elx_full') : t('elx_play');
      playBtn.disabled = elxH2Vol >= 40;
    }

    const eduRes = document.getElementById('elx-edu-result');
    if (eduRes) {
      if (elxH2Vol >= 2) {
        eduRes.textContent =
          state.lang === 'fa'
            ? `حجم ${elxH2Vol.toFixed(1)} mL هیدروژن و ${elxO2Vol.toFixed(1)} mL اکسیژن جمع شد که نسبت ۲ به ۱ گازها را تایید می‌کند.`
            : `Collected ${elxH2Vol.toFixed(1)} mL H₂ and ${elxO2Vol.toFixed(1)} mL O₂, confirming the 2:1 gas volume ratio.`;
      } else {
        eduRes.textContent = t('exp4_edu_idle');
      }
    }
  }

  function drawElectrolysisFrame() {
    const canvas = document.getElementById('electrolysis-canvas');
    if (!canvas) return;
    const w = 640;
    const h = 360;
    const ctx = setupHiDpiCanvas(canvas, w, h);

    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = '#11161f';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    drawRoundRect(ctx, 245, 20, 150, 44, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#e0f2fe';
    ctx.font = '700 13px monospace';
    ctx.direction = 'ltr';
    ctx.textAlign = 'center';
    ctx.fillText(`DC SUPPLY · ${elxVoltage} V`, 320, 47);

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(245, 42);
    ctx.lineTo(195, 42);
    ctx.lineTo(195, 295);
    ctx.stroke();

    ctx.strokeStyle = '#a78bfa';
    ctx.beginPath();
    ctx.moveTo(395, 42);
    ctx.lineTo(445, 42);
    ctx.lineTo(445, 295);
    ctx.stroke();

    const tx = 135;
    const ty = 150;
    const tw = 370;
    const th = 180;

    ctx.fillStyle = 'rgba(6, 182, 212, 0.22)';
    ctx.beginPath();
    drawRoundRect(ctx, tx, ty + 20, tw, th - 20, [0, 0, 12, 12]);
    ctx.fill();

    const drawGasTube = (cx, gasFillFraction, gasLabel, gasColor) => {
      const tubeW = 66;
      const tubeH = 195;
      const tubeTop = 85;
      const tubeLeft = cx - tubeW / 2;

      const gasHeight = gasFillFraction * (tubeH - 25);
      ctx.fillStyle = 'rgba(6, 182, 212, 0.25)';
      ctx.fillRect(tubeLeft + 2, tubeTop + gasHeight, tubeW - 4, tubeH - gasHeight);

      if (gasHeight > 2) {
        ctx.fillStyle = gasColor;
        ctx.beginPath();
        drawRoundRect(ctx, tubeLeft + 2, tubeTop + 2, tubeW - 4, gasHeight, [10, 10, 0, 0]);
        ctx.fill();
      }

      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(cx - 5, 225, 10, 72);

      ctx.strokeStyle = '#7dd3fc';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(tubeLeft, tubeTop + tubeH);
      ctx.lineTo(tubeLeft, tubeTop + 12);
      ctx.quadraticCurveTo(tubeLeft, tubeTop, tubeLeft + 12, tubeTop);
      ctx.lineTo(tubeLeft + tubeW - 12, tubeTop);
      ctx.quadraticCurveTo(tubeLeft + tubeW, tubeTop, tubeLeft + tubeW, tubeTop + 12);
      ctx.lineTo(tubeLeft + tubeW, tubeTop + tubeH);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(226, 232, 240, 0.45)';
      ctx.lineWidth = 1;
      for (let m = 1; m <= 5; m++) {
        const my = tubeTop + m * 30;
        ctx.beginPath();
        ctx.moveTo(tubeLeft + 4, my);
        ctx.lineTo(tubeLeft + 16, my);
        ctx.stroke();
      }

      ctx.fillStyle = '#f1f5f9';
      ctx.font = '700 12px sans-serif';
      ctx.direction = state.lang === 'fa' ? 'rtl' : 'ltr';
      ctx.textAlign = 'center';
      ctx.fillText(gasLabel, cx, tubeTop - 10);
    };

    drawGasTube(195, elxH2Vol / 40, t('elx_canvas_h2'), 'rgba(56, 189, 248, 0.35)');
    drawGasTube(445, (elxO2Vol / 20) * 0.5, t('elx_canvas_o2'), 'rgba(167, 139, 250, 0.35)');

    for (let i = elxBubbles.length - 1; i >= 0; i--) {
      const b = elxBubbles[i];
      b.y -= b.speed;
      b.x += Math.sin(b.y * 0.1) * 0.25;
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();

      if (b.y <= b.targetTop) {
        elxBubbles.splice(i, 1);
      }
    }

    ctx.strokeStyle = 'rgba(125, 211, 252, 0.7)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    drawRoundRect(ctx, tx, ty, tw, th, [0, 0, 12, 12]);
    ctx.stroke();

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 13px monospace';
    ctx.direction = 'ltr';
    ctx.textAlign = 'center';
    ctx.fillText('2 H₂ : 1 O₂', 320, 220);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 11px sans-serif';
    ctx.direction = state.lang === 'fa' ? 'rtl' : 'ltr';
    ctx.fillText(t('elx_canvas_electrolyte'), 320, 315);
  }

  function stepElectrolysis(timestamp) {
    if (!elxRunning) return;
    if (!elxLastFrame) elxLastFrame = timestamp;
    const dt = Math.min(0.05, (timestamp - elxLastFrame) / 1000);
    elxLastFrame = timestamp;

    const rateScale = elxVoltage / 6;
    elxTime += dt;
    elxH2Vol = Math.min(40, elxH2Vol + dt * 2.4 * rateScale);
    elxO2Vol = elxH2Vol / 2;

    const h2Top = 85 + (elxH2Vol / 40) * 170;
    const o2Top = 85 + ((elxO2Vol / 20) * 0.5) * 170;

    if (Math.random() < 0.55 * rateScale) {
      elxBubbles.push({
        x: 195 + (Math.random() - 0.5) * 26,
        y: 255 + Math.random() * 25,
        speed: 1.8 + Math.random() * 1.2,
        r: 2 + Math.random() * 2.2,
        color: 'rgba(125, 211, 252, 0.85)',
        targetTop: h2Top
      });
    }
    if (Math.random() < 0.275 * rateScale) {
      elxBubbles.push({
        x: 445 + (Math.random() - 0.5) * 26,
        y: 255 + Math.random() * 25,
        speed: 1.6 + Math.random() * 1.1,
        r: 2 + Math.random() * 2.2,
        color: 'rgba(196, 181, 253, 0.85)',
        targetTop: o2Top
      });
    }

    drawElectrolysisFrame();
    updateElectrolysisUI();

    if (elxH2Vol >= 40) {
      elxRunning = false;
      updateElectrolysisUI();
      return;
    }

    elxRafId = requestAnimationFrame(stepElectrolysis);
  }

  function resetElectrolysis() {
    elxRunning = false;
    elxTime = 0;
    elxH2Vol = 0;
    elxO2Vol = 0;
    elxBubbles = [];
    elxLastFrame = 0;
    if (elxRafId) {
      cancelAnimationFrame(elxRafId);
      elxRafId = null;
    }
    updateElectrolysisUI();
    drawElectrolysisFrame();
  }

  function initWaterElectrolysis() {
    const playBtn = document.getElementById('elx-play-btn');
    const resetBtn = document.getElementById('elx-reset-btn');
    const slider = document.getElementById('elx-voltage-slider');
    const vDisplay = document.getElementById('elx-voltage-display');
    const cDisplay = document.getElementById('elx-current-display');

    const updatePowerReadout = () => {
      if (vDisplay) vDisplay.textContent = `${elxVoltage} V`;
      if (cDisplay) cDisplay.textContent = `${(elxVoltage * 0.25).toFixed(2)} A`;
    };

    if (playBtn) {
      playBtn.addEventListener('click', () => {
        if (elxH2Vol >= 40) return;
        elxRunning = !elxRunning;
        playTone('click');
        updateElectrolysisUI();
        if (elxRunning) {
          elxLastFrame = 0;
          elxRafId = requestAnimationFrame(stepElectrolysis);
        } else if (elxRafId) {
          cancelAnimationFrame(elxRafId);
          elxRafId = null;
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        playTone('click');
        resetElectrolysis();
      });
    }

    if (slider) {
      slider.addEventListener('input', () => {
        elxVoltage = Number(slider.value);
        updatePowerReadout();
        drawElectrolysisFrame();
      });
    }

    updatePowerReadout();
    resetElectrolysis();
  }

  /* ---------------------------------------------------------
     EXPERIMENT 5: 3D MOLECULE BUILDER (Pure Canvas 3D)
     --------------------------------------------------------- */
  const ATOM_STYLES = {
    H: { r: 15, color: '#e2e8f0', highlight: '#ffffff', text: '#0f172a' },
    C: { r: 24, color: '#475569', highlight: '#94a3b8', text: '#ffffff' },
    O: { r: 23, color: '#ef4444', highlight: '#fca5a5', text: '#ffffff' },
    N: { r: 23, color: '#3b82f6', highlight: '#93c5fd', text: '#ffffff' }
  };

  const MOLECULES_3D = {
    H2O: {
      formula: 'H₂O',
      angle: '104.5°',
      fa: {
        geometry: 'خمیده (V شکل)',
        explanation: 'آب از دو اتم هیدروژن متصل به یک اکسیژن مرکزی تشکیل شده است. دو جفت الکترون ناپیوندی اکسیژن پیوندهای O–H را به سمت هم می‌رانند و زاویه ۱۰۴٫۵° و قطبیت آب را می‌سازند.'
      },
      en: {
        geometry: 'Bent (V-shaped)',
        explanation: 'Water has two hydrogen atoms bonded to a central oxygen atom. Oxygen’s two lone electron pairs repel the O–H bonds closer together, producing a bent 104.5° geometry and making water polar.'
      },
      atoms: [
        { el: 'O', x: 0, y: -0.25, z: 0 },
        { el: 'H', x: -0.95, y: 0.48, z: 0 },
        { el: 'H', x: 0.95, y: 0.48, z: 0 }
      ],
      bonds: [
        { a: 0, b: 1, order: 1 },
        { a: 0, b: 2, order: 1 }
      ]
    },
    CO2: {
      formula: 'CO₂',
      angle: '180.0°',
      fa: {
        geometry: 'خطی',
        explanation: 'در کربن دی‌اکسید یک اتم کربن مرکزی با دو اتم اکسیژن در دو سمت مخالف پیوند دوگانه برقرار می‌کند. نبود جفت ناپیوندی روی کربن باعث زاویه خطی ۱۸۰° می‌شود.'
      },
      en: {
        geometry: 'Linear',
        explanation: 'Carbon dioxide features a central carbon double-bonded to two oxygen atoms on opposite sides. Because there are no lone pairs on carbon, the two regions of electron density stay 180° apart.'
      },
      atoms: [
        { el: 'C', x: 0, y: 0, z: 0 },
        { el: 'O', x: -1.3, y: 0, z: 0 },
        { el: 'O', x: 1.3, y: 0, z: 0 }
      ],
      bonds: [
        { a: 0, b: 1, order: 2 },
        { a: 0, b: 2, order: 2 }
      ]
    },
    CH4: {
      formula: 'CH₄',
      angle: '109.5°',
      fa: {
        geometry: 'چهاروجهی (تتراهدرال)',
        explanation: 'متان چهار پیوند یگانه C–H یکسان را تا حداکثر فاصله ممکن در فضای سه‌بعدی می‌چیند و یک چهاروجهی متقارن با زاویه‌های ۱۰۹٫۵° ایجاد می‌کند.'
      },
      en: {
        geometry: 'Tetrahedral',
        explanation: 'Methane arranges four identical C–H single bonds as far apart in 3D space as possible, forming a symmetric tetrahedron with 109.5° angles between every bond pair.'
      },
      atoms: [
        { el: 'C', x: 0, y: 0, z: 0 },
        { el: 'H', x: 0, y: -1.15, z: 0 },
        { el: 'H', x: 1.08, y: 0.38, z: 0 },
        { el: 'H', x: -0.54, y: 0.38, z: 0.94 },
        { el: 'H', x: -0.54, y: 0.38, z: -0.94 }
      ],
      bonds: [
        { a: 0, b: 1, order: 1 },
        { a: 0, b: 2, order: 1 },
        { a: 0, b: 3, order: 1 },
        { a: 0, b: 4, order: 1 }
      ]
    },
    NH3: {
      formula: 'NH₃',
      angle: '107.0°',
      fa: {
        geometry: 'هرمی مثلثی',
        explanation: 'آمونیاک سه پیوند N–H و یک جفت الکترون ناپیوندی روی نیتروژن دارد. این جفت ناپیوندی سه هیدروژن را به پایین می‌راند و هرم سه‌بعدی با زاویه ۱۰۷° می‌سازد.'
      },
      en: {
        geometry: 'Trigonal Pyramidal',
        explanation: 'Ammonia has three N–H bonds and one non-bonding lone pair on nitrogen. The lone pair pushes the three hydrogen atoms downward into a 3D pyramid with 107° angles.'
      },
      atoms: [
        { el: 'N', x: 0, y: -0.32, z: 0 },
        { el: 'H', x: 1.0, y: 0.42, z: 0 },
        { el: 'H', x: -0.5, y: 0.42, z: 0.87 },
        { el: 'H', x: -0.5, y: 0.42, z: -0.87 }
      ],
      bonds: [
        { a: 0, b: 1, order: 1 },
        { a: 0, b: 2, order: 1 },
        { a: 0, b: 3, order: 1 }
      ]
    },
    C2H4: {
      formula: 'C₂H₄',
      angle: '120.0°',
      fa: {
        geometry: 'مثلثی مسطح (دو پیوند دوگانه C=C)',
        explanation: 'در مولکول اتن (اتیلن) دو اتم کربن با یک پیوند دوگانه به هم متصل‌اند و تمام شش اتم در یک صفحه قرار می‌گیرند و زاویه پیوند ۱۲۰° می‌سازند.'
      },
      en: {
        geometry: 'Trigonal Planar (C=C Double Bond)',
        explanation: 'In ethene (ethylene), two carbon atoms share a rigid double bond, keeping all six atoms in one flat plane with ~120° bond angles.'
      },
      atoms: [
        { el: 'C', x: -0.62, y: 0, z: 0 },
        { el: 'C', x: 0.62, y: 0, z: 0 },
        { el: 'H', x: -1.25, y: -0.92, z: 0 },
        { el: 'H', x: -1.25, y: 0.92, z: 0 },
        { el: 'H', x: 1.25, y: -0.92, z: 0 },
        { el: 'H', x: 1.25, y: 0.92, z: 0 }
      ],
      bonds: [
        { a: 0, b: 1, order: 2 },
        { a: 0, b: 2, order: 1 },
        { a: 0, b: 3, order: 1 },
        { a: 1, b: 4, order: 1 },
        { a: 1, b: 5, order: 1 }
      ]
    },
    C2H5OH: {
      formula: 'C₂H₅OH',
      angle: '109.5° / 104.5°',
      fa: {
        geometry: 'کربن‌های چهاروجهی + هیدروکسیل خمیده',
        explanation: 'اتانول یک زنجیره دوکربنه متصل به گروه هیدروکسیل (–OH) دارد. کربن‌ها آرایش چهاروجهی و اتم اکسیژن هندسه خمیده دارند.'
      },
      en: {
        geometry: 'Tetrahedral Carbons + Bent Hydroxyl',
        explanation: 'Ethanol combines a two-carbon chain with an –OH hydroxyl group. Each carbon has tetrahedral geometry while the oxygen atom adopts a bent angle.'
      },
      atoms: [
        { el: 'C', x: -0.75, y: 0.1, z: 0 },
        { el: 'C', x: 0.55, y: -0.25, z: 0 },
        { el: 'O', x: 1.5, y: 0.55, z: 0.2 },
        { el: 'H', x: -1.45, y: -0.65, z: 0 },
        { el: 'H', x: -0.9, y: 0.72, z: 0.78 },
        { el: 'H', x: -0.9, y: 0.72, z: -0.78 },
        { el: 'H', x: 0.65, y: -0.9, z: 0.78 },
        { el: 'H', x: 0.65, y: -0.9, z: -0.78 },
        { el: 'H', x: 2.25, y: 0.18, z: -0.2 }
      ],
      bonds: [
        { a: 0, b: 1, order: 1 },
        { a: 1, b: 2, order: 1 },
        { a: 0, b: 3, order: 1 },
        { a: 0, b: 4, order: 1 },
        { a: 0, b: 5, order: 1 },
        { a: 1, b: 6, order: 1 },
        { a: 1, b: 7, order: 1 },
        { a: 2, b: 8, order: 1 }
      ]
    }
  };

  let molSelected = 'H2O';
  let molRotX = 0.35;
  let molRotY = 0.55;
  let molZoom = 1.0;
  let molAutoRotate = true;
  let molShowLabels = true;
  let molDragging = false;
  let molLastX = 0;
  let molLastY = 0;

  function rotatePoint(p, rx, ry) {
    const cosY = Math.cos(ry);
    const sinY = Math.sin(ry);
    const x1 = p.x * cosY + p.z * sinY;
    const z1 = -p.x * sinY + p.z * cosY;

    const cosX = Math.cos(rx);
    const sinX = Math.sin(rx);
    const y2 = p.y * cosX - z1 * sinX;
    const z2 = p.y * sinX + z1 * cosX;

    return { x: x1, y: y2, z: z2 };
  }

  function drawMoleculeFrame() {
    const canvas = document.getElementById('molecule-canvas');
    if (!canvas) return;
    const w = 640;
    const h = 400;
    const ctx = setupHiDpiCanvas(canvas, w, h);
    const mol = MOLECULES_3D[molSelected];

    const scale = 90 * molZoom;
    const fov = 420;
    const zFactor = 108;

    const projected = mol.atoms.map((a, idx) => {
      const r = rotatePoint(a, molRotX, molRotY);
      const perspective = fov / Math.max(170, fov + r.z * zFactor);
      const style = ATOM_STYLES[a.el] || ATOM_STYLES.H;
      return {
        idx,
        el: a.el,
        x: w / 2 + r.x * scale * perspective,
        y: h * 0.46 + r.y * scale * perspective,
        y3d: r.y,
        z3d: r.z,
        z: r.z,
        scale: perspective,
        radius: style.r * perspective * molZoom
      };
    });

    const zVals = projected.map((p) => p.z);
    const zMin = zVals.length ? Math.min(...zVals) : -1;
    const zMax = zVals.length ? Math.max(...zVals) : 1;
    const maxAtomBottom = projected.length ? Math.max(...projected.map((p) => p.y + p.radius)) : h * 0.72;

    drawStudioStage3D(ctx, w, h, projected, molRotX, molRotY, {
      scale,
      fov,
      zFactor,
      centerY: h * 0.46,
      maxAtomBottom,
      floorRadius: 2.0,
      zMin,
      zMax
    });

    const renderItems = [];
    mol.bonds.forEach((b) => {
      const p1 = projected[b.a];
      const p2 = projected[b.b];
      if (!p1 || !p2) return;
      renderItems.push({
        type: 'bond',
        z: (p1.z + p2.z) / 2 + 0.02,
        p1,
        p2,
        order: b.order || 1
      });
    });

    projected.forEach((p) => {
      renderItems.push({ type: 'atom', z: p.z, p });
    });

    renderItems.sort((a, b) => b.z - a.z);

    renderItems.forEach((item) => {
      if (item.type === 'bond') {
        const { p1, p2, order } = item;
        drawClippedBond3D(ctx, p1, p2, {
          order,
          ionic: false,
          width: 7.5 * ((p1.scale + p2.scale) / 2) * molZoom,
          doubleOffset: 5.5 * molZoom,
          zMin,
          zMax
        });
      } else {
        const { p } = item;
        const style = ATOM_STYLES[p.el] || ATOM_STYLES.H;
        drawAtomSphere3D(ctx, p, style.color, p.el, {
          zMin,
          zMax,
          showLabel: molShowLabels,
          textColor: style.text,
          fontScale: 0.65,
          minFont: 10
        });
      }
    });
  }

  function animateMolecules() {
    if (currentView === 'molecule-builder' && molAutoRotate && !molDragging) {
      molRotY += 0.008;
      drawMoleculeFrame();
    }
    requestAnimationFrame(animateMolecules);
  }

  function updateMoleculeControlLabels() {
    const autoBtn = document.getElementById('mol-autorotate-btn');
    if (autoBtn) {
      autoBtn.textContent = molAutoRotate ? t('mol_autorotate_on') : t('mol_autorotate_off');
    }
    const labelsBtn = document.getElementById('mol-labels-btn');
    if (labelsBtn) {
      labelsBtn.textContent = molShowLabels ? t('mol_labels_on') : t('mol_labels_off');
    }
  }

  function selectMolecule(key, countProgress = true) {
    const mol = MOLECULES_3D[key];
    if (!mol) return;
    molSelected = key;
    const loc = mol[state.lang] || mol.fa;

    document.querySelectorAll('.mol-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.molecule === key);
    });

    document.getElementById('mol-formula').textContent = mol.formula;
    document.getElementById('mol-atoms-count').textContent = String(mol.atoms.length);
    document.getElementById('mol-bonds-count').textContent = String(mol.bonds.length);
    document.getElementById('mol-geometry').textContent = loc.geometry;
    document.getElementById('mol-angle').textContent = mol.angle;
    document.getElementById('mol-explanation').textContent = loc.explanation;

    const eduRes = document.getElementById('mol-edu-result');
    if (eduRes) {
      eduRes.textContent = countProgress
        ? (state.lang === 'fa'
            ? `ساختار مولکول ${loc.name} (${mol.formula}) با هندسه ${loc.geometry} و زاویه پیوند ${mol.angle} در نمای سه‌بعدی نمایش داده شد.`
            : `Inspecting ${loc.name} (${mol.formula}) with ${loc.geometry.toLowerCase()} geometry and ${mol.angle} bond angle in 3D.`)
        : t('exp5_edu_idle');
    }

    drawMoleculeFrame();
  }

  function updateZoomLabel() {
    const el = document.getElementById('mol-zoom-label');
    if (el) el.textContent = `${Math.round(molZoom * 100)}%`;
  }

  function initMoleculeBuilder() {
    const canvas = document.getElementById('molecule-canvas');

    document.querySelectorAll('.mol-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        playTone('click');
        selectMolecule(btn.dataset.molecule, true);
      });
    });

    if (canvas) {
      canvas.addEventListener('pointerdown', (e) => {
        molDragging = true;
        molLastX = e.clientX;
        molLastY = e.clientY;
        canvas.setPointerCapture(e.pointerId);
      });

      canvas.addEventListener('pointermove', (e) => {
        if (!molDragging) return;
        const dx = e.clientX - molLastX;
        const dy = e.clientY - molLastY;
        molRotY += dx * 0.01;
        molRotX += dy * 0.01;
        molLastX = e.clientX;
        molLastY = e.clientY;
        drawMoleculeFrame();
      });

      const endDrag = () => {
        molDragging = false;
      };
      canvas.addEventListener('pointerup', endDrag);
      canvas.addEventListener('pointercancel', endDrag);

      canvas.addEventListener(
        'wheel',
        (e) => {
          e.preventDefault();
          molZoom = Math.min(1.8, Math.max(0.55, molZoom - e.deltaY * 0.001));
          updateZoomLabel();
          drawMoleculeFrame();
        },
        { passive: false }
      );
    }

    document.getElementById('mol-zoom-in')?.addEventListener('click', () => {
      molZoom = Math.min(1.8, molZoom + 0.15);
      updateZoomLabel();
      playTone('click');
      drawMoleculeFrame();
    });

    document.getElementById('mol-zoom-out')?.addEventListener('click', () => {
      molZoom = Math.max(0.55, molZoom - 0.15);
      updateZoomLabel();
      playTone('click');
      drawMoleculeFrame();
    });

    const autoBtn = document.getElementById('mol-autorotate-btn');
    autoBtn?.addEventListener('click', () => {
      molAutoRotate = !molAutoRotate;
      autoBtn.setAttribute('aria-pressed', String(molAutoRotate));
      autoBtn.classList.toggle('active-toggle', molAutoRotate);
      updateMoleculeControlLabels();
      playTone('click');
    });

    const labelsBtn = document.getElementById('mol-labels-btn');
    labelsBtn?.addEventListener('click', () => {
      molShowLabels = !molShowLabels;
      labelsBtn.setAttribute('aria-pressed', String(molShowLabels));
      labelsBtn.classList.toggle('active-toggle', molShowLabels);
      updateMoleculeControlLabels();
      playTone('click');
      drawMoleculeFrame();
    });

    document.getElementById('mol-reset-btn')?.addEventListener('click', () => {
      molRotX = 0.35;
      molRotY = 0.55;
      molZoom = 1.0;
      updateZoomLabel();
      playTone('click');
      drawMoleculeFrame();
    });

    updateMoleculeControlLabels();
    selectMolecule('H2O', false);
    requestAnimationFrame(animateMolecules);
  }

  /* ---------------------------------------------------------
     EXPERIMENT 6: FLAME TEST & ATOMIC EMISSION (Canvas)
     --------------------------------------------------------- */
  const FLAME_SAMPLES = {
    Li: {
      ion: 'Li⁺ (LiCl)',
      wavelength: '671 nm',
      outerColor: '#f43f5e',
      midColor: '#fb7185',
      innerColor: '#fda4af',
      glowColor: 'rgba(244, 63, 94, 0.38)',
      fa: {
        name: 'لیتیم کلرید',
        colorName: 'قرمز زرشکی',
        explanation: 'گرمای شعله الکترون‌های یون Li⁺ را برانگیخته می‌کند؛ بازگشت آن‌ها به تراز پایه فوتون‌هایی در ناحیه قرمز طیف مرئی (۶۷۱ نانومتر) گسیل می‌کند.'
      },
      en: {
        name: 'Lithium Chloride',
        colorName: 'Crimson Red',
        explanation: 'Flame energy excites Li⁺ electrons; as they relax to lower energy orbitals, they emit strong red photons near 671 nm.'
      }
    },
    Na: {
      ion: 'Na⁺ (NaCl)',
      wavelength: '589 nm',
      outerColor: '#f59e0b',
      midColor: '#fbbf24',
      innerColor: '#fef08a',
      glowColor: 'rgba(251, 191, 36, 0.42)',
      fa: {
        name: 'سدیم کلرید',
        colorName: 'زرد طلایی درخشان',
        explanation: 'خط دوگانه D سدیم در طول موج ۵۸۹ نانومتر یکی از شدیدترین نشرهای اتمی است که حتی مقدار ناچیز سدیم را به رنگ زرد طلایی درمی‌آورد.'
      },
      en: {
        name: 'Sodium Chloride',
        colorName: 'Golden Yellow',
        explanation: 'Sodium’s famous D-line transition at 589 nm produces an intense golden-yellow glow even in trace amounts.'
      }
    },
    K: {
      ion: 'K⁺ (KCl)',
      wavelength: '766 / 404 nm',
      outerColor: '#a855f7',
      midColor: '#c084fc',
      innerColor: '#e9d5ff',
      glowColor: 'rgba(168, 85, 247, 0.38)',
      fa: {
        name: 'پتاسیم کلرید',
        colorName: 'بنفش یاسی کمرنگ',
        explanation: 'پتاسیم در انتهای بنفش و سرخ طیف مرئی نشر دارد که روی شعله آبی بونزن به صورت رنگ یاسی لطیف دیده می‌شود.'
      },
      en: {
        name: 'Potassium Chloride',
        colorName: 'Pale Lilac / Violet',
        explanation: 'Potassium emits light near 404 nm and 766 nm, appearing as a delicate lilac-violet flame.'
      }
    },
    Ca: {
      ion: 'Ca²⁺ (CaCl₂)',
      wavelength: '622 nm',
      outerColor: '#ea580c',
      midColor: '#fb923c',
      innerColor: '#fed7aa',
      glowColor: 'rgba(249, 115, 22, 0.38)',
      fa: {
        name: 'کلسیم کلرید',
        colorName: 'نارنجی آجری',
        explanation: 'برانگیختگی یون‌های کلسیم (Ca²⁺) در شعله طیف نشری نارنجی-قرمز گرمی در حدود ۶۲۲ نانومتر ایجاد می‌کند.'
      },
      en: {
        name: 'Calcium Chloride',
        colorName: 'Brick Orange-Red',
        explanation: 'Excited Ca²⁺ ions emit warm brick-orange light with prominent emission bands around 622 nm.'
      }
    },
    Cu: {
      ion: 'Cu²⁺ (CuSO₄)',
      wavelength: '515 nm',
      outerColor: '#10b981',
      midColor: '#34d399',
      innerColor: '#22d3ee',
      glowColor: 'rgba(16, 185, 129, 0.42)',
      fa: {
        name: 'مس(II) سولفات',
        colorName: 'آبی-سبز زمردی',
        explanation: 'یون‌های مس(II) در دمای بالا به سرعت برانگیخته شده و نور سبز-آبی درخشان (حدود ۵۱۵ نانومتر) گسیل می‌کنند.'
      },
      en: {
        name: 'Copper(II) Sulfate',
        colorName: 'Emerald Blue-Green',
        explanation: 'Copper(II) ions release distinctive cyan-emerald photons near 515 nm inside the hot Bunsen flame.'
      }
    },
    B: {
      ion: 'B (H₃BO₃)',
      wavelength: '546 nm',
      outerColor: '#84cc16',
      midColor: '#a3e635',
      innerColor: '#dcfce7',
      glowColor: 'rgba(132, 204, 22, 0.38)',
      fa: {
        name: 'بوریک اسید',
        colorName: 'سبز روشن (مغزپسته‌ای)',
        explanation: 'اتم‌های بور در ترکیب با اکسیژن در شعله، نشر سبز روشن بسیار متمایزی در ناحیه ۵۴۶ نانومتر پدید می‌آورند.'
      },
      en: {
        name: 'Boric Acid',
        colorName: 'Bright Lime Green',
        explanation: 'Boron species in the flame produce a vivid bright-green emission band centered near 546 nm.'
      }
    }
  };

  let flSelected = null;
  let flSparks = [];

  function updateFlameUI() {
    const badge = document.getElementById('fl-status-badge');
    const ionEl = document.getElementById('fl-ion-val');
    const colorEl = document.getElementById('fl-color-val');
    const waveEl = document.getElementById('fl-wave-val');
    const explainEl = document.getElementById('fl-explanation');
    const eduRes = document.getElementById('fl-edu-result');

    if (!flSelected || !FLAME_SAMPLES[flSelected]) {
      if (badge) badge.textContent = state.lang === 'fa' ? 'شعله آبی خالص (آماده)' : 'Clean Blue Flame (Ready)';
      if (ionEl) ionEl.textContent = '--';
      if (colorEl) colorEl.textContent = state.lang === 'fa' ? 'آبی خنثی' : 'Neutral Blue';
      if (waveEl) waveEl.textContent = '~430 nm';
      if (explainEl) {
        explainEl.textContent =
          state.lang === 'fa'
            ? 'چراغ بونزن با شعله آبی داغ روشن است. یکی از نمک‌های فلزی را انتخاب کنید تا میله پلاتینی آغشته به نمونه وارد شعله شود.'
            : 'The Bunsen burner is lit with a clean blue flame. Select a metal salt sample to dip the platinum wire loop into the flame.';
      }
      if (eduRes) {
        eduRes.textContent =
          state.lang === 'fa'
            ? 'یکی از نمک‌های فلزی را انتخاب کنید تا رنگ نشری و طول موج آن در شعله نمایش داده شود.'
            : 'Select a metal salt sample above to observe its flame emission color and wavelength.';
      }
      return;
    }

    const samp = FLAME_SAMPLES[flSelected];
    const loc = samp[state.lang] || samp.fa;
    if (badge) badge.textContent = `${loc.name} · ${loc.colorName}`;
    if (ionEl) ionEl.textContent = samp.ion;
    if (colorEl) colorEl.textContent = loc.colorName;
    if (waveEl) waveEl.textContent = samp.wavelength;
    if (explainEl) explainEl.textContent = loc.explanation;
    if (eduRes) {
      eduRes.textContent =
        state.lang === 'fa'
          ? `نمونه ${loc.name} (${samp.ion}) با رنگ شعله ${loc.colorName} در طول موج ${samp.wavelength} شناسایی شد.`
          : `Observed ${loc.name} (${samp.ion}) emitting ${loc.colorName} light near ${samp.wavelength}.`;
    }
  }

  function drawFlameFrame(timeMs) {
    const canvas = document.getElementById('flame-canvas');
    if (!canvas) return;
    const w = 640;
    const h = 360;
    const ctx = setupHiDpiCanvas(canvas, w, h);
    const tSec = (timeMs || 0) * 0.004;
    const samp = flSelected ? FLAME_SAMPLES[flSelected] : null;

    ctx.clearRect(0, 0, w, h);

    // Lab bench floor
    ctx.fillStyle = '#11161f';
    ctx.fillRect(0, 314, w, 46);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.24)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(40, 314);
    ctx.lineTo(w - 40, 314);
    ctx.stroke();

    // Ambient emission glow
    const cx = 320;
    const nozzleY = 236;
    const glow = ctx.createRadialGradient(cx, 170, 12, cx, 170, 155);
    glow.addColorStop(0, samp ? samp.glowColor : 'rgba(56, 189, 248, 0.28)');
    glow.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(100, 10, 440, 300);

    // Bunsen burner base & barrel
    ctx.fillStyle = '#334155';
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    drawRoundRect(ctx, cx - 54, 294, 108, 20, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#475569';
    ctx.fillRect(cx - 14, nozzleY, 28, 58);
    ctx.strokeRect(cx - 14, nozzleY, 28, 58);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(cx - 17, nozzleY, 34, 8);

    // Animated flame plumes
    const sway = Math.sin(tSec * 1.9) * 5 + Math.cos(tSec * 3.1) * 2.5;
    const stretch = Math.sin(tSec * 2.7) * 8;

    const outerGrad = ctx.createLinearGradient(cx, nozzleY, cx, 78 - stretch);
    if (samp) {
      outerGrad.addColorStop(0, '#38bdf8');
      outerGrad.addColorStop(0.28, samp.midColor);
      outerGrad.addColorStop(1, samp.outerColor);
    } else {
      outerGrad.addColorStop(0, '#2563eb');
      outerGrad.addColorStop(0.5, '#38bdf8');
      outerGrad.addColorStop(1, 'rgba(103, 232, 249, 0.55)');
    }

    ctx.fillStyle = outerGrad;
    ctx.beginPath();
    ctx.moveTo(cx - 15, nozzleY);
    ctx.bezierCurveTo(cx - 42, nozzleY - 52, cx - 22, 130, cx + sway, 76 - stretch);
    ctx.bezierCurveTo(cx + 22, 130, cx + 42, nozzleY - 52, cx + 15, nozzleY);
    ctx.closePath();
    ctx.fill();

    // Inner hotter cone
    ctx.fillStyle = samp ? samp.innerColor : 'rgba(186, 230, 253, 0.85)';
    ctx.beginPath();
    ctx.moveTo(cx - 9, nozzleY);
    ctx.bezierCurveTo(cx - 20, nozzleY - 34, cx - 10, 178, cx + sway * 0.45, 146 - stretch * 0.4);
    ctx.bezierCurveTo(cx + 10, 178, cx + 20, nozzleY - 34, cx + 9, nozzleY);
    ctx.closePath();
    ctx.fill();

    // Sparks when salt is inserted
    if (samp && Math.random() < 0.4) {
      flSparks.push({
        x: cx + (Math.random() - 0.5) * 18,
        y: 175 + Math.random() * 18,
        vx: (Math.random() - 0.5) * 0.9,
        vy: -(1.3 + Math.random() * 1.6),
        life: 1,
        color: samp.innerColor
      });
    }
    for (let i = flSparks.length - 1; i >= 0; i--) {
      const sp = flSparks[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.life -= 0.025;
      if (sp.life <= 0) {
        flSparks.splice(i, 1);
      } else {
        ctx.globalAlpha = sp.life;
        ctx.fillStyle = sp.color;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    // Platinum wire loop dipping into flame
    if (samp) {
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(525, 196);
      ctx.lineTo(334, 178);
      ctx.stroke();

      // Wire handle
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(590, 202);
      ctx.lineTo(525, 196);
      ctx.stroke();

      // Glowing loop tip
      ctx.strokeStyle = samp.innerColor;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(325, 177, 8, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Wavelength label badge inside canvas
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 12px monospace';
    ctx.direction = 'ltr';
    ctx.textAlign = 'center';
    ctx.fillText(samp ? `${samp.ion} · ${samp.wavelength}` : 'Bunsen Burner · Clean Blue', cx, 338);
  }

  function animateFlame(timeMs) {
    if (currentView === 'flame-test') {
      drawFlameFrame(timeMs);
    }
    requestAnimationFrame(animateFlame);
  }

  function initFlameTest() {
    document.querySelectorAll('#fl-sample-grid .substance-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.flame;
        if (!FLAME_SAMPLES[key]) return;
        flSelected = key;
        flSparks = [];

        document.querySelectorAll('#fl-sample-grid .substance-btn').forEach((b) => b.classList.toggle('active', b === btn));
        playTone('drop');
        updateFlameUI();
      });
    });

    document.getElementById('fl-reset-btn')?.addEventListener('click', () => {
      flSelected = null;
      flSparks = [];
      document.querySelectorAll('#fl-sample-grid .substance-btn').forEach((b) => b.classList.remove('active'));
      playTone('click');
      updateFlameUI();
      drawFlameFrame(0);
    });

    updateFlameUI();
    requestAnimationFrame(animateFlame);
  }

  /* =========================================================
     EXPERIMENT 7: CHEMICAL EQUATION BALANCER
     ========================================================= */
  const EQB_PRESETS = [
    {
      id: 'water',
      reactants: ['H2', 'O2'],
      products: ['H2O'],
      faType: 'ترکیب (سنتز)',
      enType: 'Synthesis'
    },
    {
      id: 'ammonia',
      reactants: ['N2', 'H2'],
      products: ['NH3'],
      faType: 'فرآیند هابر',
      enType: 'Haber Synthesis'
    },
    {
      id: 'methane',
      reactants: ['CH4', 'O2'],
      products: ['CO2', 'H2O'],
      faType: 'سوختن متان',
      enType: 'Combustion'
    },
    {
      id: 'rust',
      reactants: ['Fe', 'O2'],
      products: ['Fe2O3'],
      faType: 'اکسایش آهن',
      enType: 'Oxidation'
    },
    {
      id: 'mg_hcl',
      reactants: ['Mg', 'HCl'],
      products: ['MgCl2', 'H2'],
      faType: 'جابه‌جایی یگانه',
      enType: 'Single Displacement'
    },
    {
      id: 'kclo3',
      reactants: ['KClO3'],
      products: ['KCl', 'O2'],
      faType: 'تجزیه گرمایی',
      enType: 'Decomposition'
    },
    {
      id: 'al_o2',
      reactants: ['Al', 'O2'],
      products: ['Al2O3'],
      faType: 'ترکیب فلز و اکسیژن',
      enType: 'Synthesis'
    },
    {
      id: 'propane',
      reactants: ['C3H8', 'O2'],
      products: ['CO2', 'H2O'],
      faType: 'سوختن پروپان',
      enType: 'Combustion'
    },
    {
      id: 'neutralize',
      reactants: ['NaOH', 'H2SO4'],
      products: ['Na2SO4', 'H2O'],
      faType: 'خنثی‌سازی',
      enType: 'Neutralization'
    },
    {
      id: 'blast',
      reactants: ['Fe2O3', 'CO'],
      products: ['Fe', 'CO2'],
      faType: 'کاهش کوره بلند',
      enType: 'Redox Reduction'
    }
  ];

  const EQB_SUBSCRIPTS = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
  const EQB_ELEMENT_NAMES = {
    H: { fa: 'هیدروژن', en: 'Hydrogen' },
    C: { fa: 'کربن', en: 'Carbon' },
    N: { fa: 'نیتروژن', en: 'Nitrogen' },
    O: { fa: 'اکسیژن', en: 'Oxygen' },
    F: { fa: 'فلوئور', en: 'Fluorine' },
    Na: { fa: 'سدیم', en: 'Sodium' },
    Mg: { fa: 'منیزیم', en: 'Magnesium' },
    Al: { fa: 'آلومینیم', en: 'Aluminum' },
    Si: { fa: 'سیلیسیم', en: 'Silicon' },
    P: { fa: 'فسفر', en: 'Phosphorus' },
    S: { fa: 'گوگرد', en: 'Sulfur' },
    Cl: { fa: 'کلر', en: 'Chlorine' },
    K: { fa: 'پتاسیم', en: 'Potassium' },
    Ca: { fa: 'کلسیم', en: 'Calcium' },
    Fe: { fa: 'آهن', en: 'Iron' },
    Cu: { fa: 'مس', en: 'Copper' },
    Zn: { fa: 'روی', en: 'Zinc' },
    Br: { fa: 'برم', en: 'Bromine' },
    Ag: { fa: 'نقره', en: 'Silver' },
    Ba: { fa: 'باریم', en: 'Barium' },
    I: { fa: 'ید', en: 'Iodine' }
  };

  let eqbCurrent = {
    id: 'water',
    reactants: ['H2', 'O2'],
    products: ['H2O'],
    faType: 'ترکیب (سنتز)',
    enType: 'Synthesis',
    rCoeffs: [1, 1],
    pCoeffs: [1],
    custom: false
  };
  let eqbFeedbackMode = 'idle'; // idle | hint | balanced | unbalanced | auto | error
  let eqbFeedbackCustomMsg = '';

  function formatSubFormula(raw) {
    return String(raw).replace(/(\d+)/g, (m) => m.split('').map((d) => EQB_SUBSCRIPTS[d] || d).join(''));
  }

  function normalizeChemDigits(str) {
    return String(str)
      .replace(/[₀-₉]/g, (ch) => {
        const idx = '₀₁₂₃₄₅₆₇₈₉'.indexOf(ch);
        return idx >= 0 ? String(idx) : ch;
      })
      .replace(/[۰-۹]/g, (ch) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(ch)))
      .replace(/[٠-٩]/g, (ch) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(ch)));
  }

  function parseChemFormula(formula) {
    const clean = normalizeChemDigits(formula).replace(/\s+/g, '');
    if (!clean || !/^[A-Za-z0-9()]+$/.test(clean)) return null;

    const stack = [{}];
    let i = 0;
    while (i < clean.length) {
      const ch = clean[i];
      if (ch === '(') {
        stack.push({});
        i++;
      } else if (ch === ')') {
        if (stack.length < 2) return null;
        i++;
        let numStr = '';
        while (i < clean.length && /\d/.test(clean[i])) {
          numStr += clean[i++];
        }
        const mult = numStr ? parseInt(numStr, 10) : 1;
        if (!mult || mult < 1) return null;
        const group = stack.pop();
        const top = stack[stack.length - 1];
        Object.keys(group).forEach((el) => {
          top[el] = (top[el] || 0) + group[el] * mult;
        });
      } else if (/[A-Z]/.test(ch)) {
        let sym = ch;
        i++;
        if (i < clean.length && /[a-z]/.test(clean[i])) {
          sym += clean[i++];
        }
        let numStr = '';
        while (i < clean.length && /\d/.test(clean[i])) {
          numStr += clean[i++];
        }
        const count = numStr ? parseInt(numStr, 10) : 1;
        if (!count || count < 1) return null;
        const top = stack[stack.length - 1];
        top[sym] = (top[sym] || 0) + count;
      } else {
        return null;
      }
    }
    if (stack.length !== 1 || Object.keys(stack[0]).length === 0) return null;
    return stack[0];
  }

  function bigAbs(n) { return n < 0n ? -n : n; }
  function bigGcd(a, b) {
    a = bigAbs(a);
    b = bigAbs(b);
    while (b !== 0n) {
      const tVal = b;
      b = a % b;
      a = tVal;
    }
    return a === 0n ? 1n : a;
  }
  function bigLcm(a, b) {
    return (bigAbs(a) / bigGcd(a, b)) * bigAbs(b);
  }
  function fracNorm(n, d) {
    if (n === 0n) return [0n, 1n];
    if (d < 0n) { n = -n; d = -d; }
    const g = bigGcd(n, d);
    return [n / g, d / g];
  }
  function fracSub(a, b) { return fracNorm(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
  function fracDiv(a, b) { return fracNorm(a[0] * b[1], a[1] * b[0]); }
  function fracMul(a, b) { return fracNorm(a[0] * b[0], a[1] * b[1]); }

  function solveBalanceCoefficients(reactants, products) {
    const species = [...reactants, ...products];
    const parsed = species.map(parseChemFormula);
    if (parsed.some((p) => !p)) return null;

    const elSet = new Set();
    parsed.forEach((p) => Object.keys(p).forEach((el) => elSet.add(el)));
    const elements = Array.from(elSet);
    const cols = species.length;
    if (cols < 2 || elements.length === 0) return null;

    // Build rational matrix A * x = 0
    const mat = elements.map((el) =>
      parsed.map((p, idx) => {
        const sign = idx < reactants.length ? 1n : -1n;
        return [sign * BigInt(p[el] || 0), 1n];
      })
    );

    // Gaussian elimination to RREF
    const pivotCols = [];
    let row = 0;
    for (let col = 0; col < cols && row < mat.length; col++) {
      let pivot = row;
      while (pivot < mat.length && mat[pivot][col][0] === 0n) pivot++;
      if (pivot === mat.length) continue;
      if (pivot !== row) {
        const tmp = mat[row];
        mat[row] = mat[pivot];
        mat[pivot] = tmp;
      }
      const pv = mat[row][col];
      for (let c = col; c < cols; c++) {
        mat[row][c] = fracDiv(mat[row][c], pv);
      }
      for (let r = 0; r < mat.length; r++) {
        if (r === row || mat[r][col][0] === 0n) continue;
        const factor = mat[r][col];
        for (let c = col; c < cols; c++) {
          mat[r][c] = fracSub(mat[r][c], fracMul(factor, mat[row][c]));
        }
      }
      pivotCols.push(col);
      row++;
    }

    const freeCols = [];
    for (let c = 0; c < cols; c++) {
      if (!pivotCols.includes(c)) freeCols.push(c);
    }
    if (freeCols.length === 0) return null;

    // Set last free variable = 1 (and any extra free vars = 1 if needed)
    const x = Array.from({ length: cols }, () => [0n, 1n]);
    freeCols.forEach((fc) => { x[fc] = [1n, 1n]; });

    for (let r = pivotCols.length - 1; r >= 0; r--) {
      const pc = pivotCols[r];
      let sum = [0n, 1n];
      for (let c = pc + 1; c < cols; c++) {
        sum = fracSub(sum, fracMul(mat[r][c], x[c]));
      }
      x[pc] = sum;
    }

    let lcmD = 1n;
    x.forEach((f) => { lcmD = bigLcm(lcmD, f[1]); });
    const ints = x.map((f) => Number(f[0] * (lcmD / f[1])));
    if (ints.some((v) => !Number.isFinite(v) || v <= 0)) return null;

    let g = BigInt(ints[0]);
    for (let i = 1; i < ints.length; i++) g = bigGcd(g, BigInt(ints[i]));
    const reduced = ints.map((v) => v / Number(g));
    return {
      rCoeffs: reduced.slice(0, reactants.length),
      pCoeffs: reduced.slice(reactants.length)
    };
  }

  function getEqbCounts() {
    const left = {};
    const right = {};
    const elements = new Set();

    eqbCurrent.reactants.forEach((f, idx) => {
      const p = parseChemFormula(f) || {};
      const c = eqbCurrent.rCoeffs[idx] || 1;
      Object.keys(p).forEach((el) => {
        elements.add(el);
        left[el] = (left[el] || 0) + p[el] * c;
      });
    });

    eqbCurrent.products.forEach((f, idx) => {
      const p = parseChemFormula(f) || {};
      const c = eqbCurrent.pCoeffs[idx] || 1;
      Object.keys(p).forEach((el) => {
        elements.add(el);
        right[el] = (right[el] || 0) + p[el] * c;
      });
    });

    const list = Array.from(elements);
    const balanced = list.length > 0 && list.every((el) => (left[el] || 0) === (right[el] || 0));
    return { elements: list, left, right, balanced };
  }

  function renderEqbPresetList() {
    const host = document.getElementById('eqb-preset-list');
    if (!host) return;
    host.textContent = '';
    EQB_PRESETS.forEach((preset) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'eqb-preset-btn' + (!eqbCurrent.custom && eqbCurrent.id === preset.id ? ' active' : '');
      const eqText = `${preset.reactants.map(formatSubFormula).join(' + ')} → ${preset.products.map(formatSubFormula).join(' + ')}`;
      const s1 = document.createElement('span');
      s1.className = 'eqb-preset-eq';
      s1.textContent = eqText;
      const s2 = document.createElement('span');
      s2.className = 'eqb-preset-type';
      s2.textContent = state.lang === 'fa' ? preset.faType : preset.enType;
      btn.appendChild(s1);
      btn.appendChild(s2);
      btn.addEventListener('click', () => {
        loadEqbPreset(preset);
        playTone('click');
      });
      host.appendChild(btn);
    });
  }

  function loadEqbPreset(preset) {
    eqbCurrent = {
      id: preset.id,
      reactants: [...preset.reactants],
      products: [...preset.products],
      faType: preset.faType,
      enType: preset.enType,
      rCoeffs: preset.reactants.map(() => 1),
      pCoeffs: preset.products.map(() => 1),
      custom: false
    };
    eqbFeedbackMode = 'idle';
    renderEqbPresetList();
    renderEquationBalancer();
  }

  function makeEqbTermNode(formula, coeff, side, idx) {
    const wrap = document.createElement('div');
    wrap.className = 'eqb-term';

    const stepper = document.createElement('div');
    stepper.className = 'eqb-coeff-stepper';

    const maxCoeff = Math.max(30, coeff);
    const minus = document.createElement('button');
    minus.type = 'button';
    minus.className = 'eqb-step-btn';
    minus.textContent = '−';
    minus.disabled = coeff <= 1;
    minus.setAttribute(
      'aria-label',
      state.lang === 'fa' ? `کاهش ضریب ${formula}` : `Decrease coefficient for ${formula}`
    );
    minus.addEventListener('click', () => {
      const arr = side === 'r' ? eqbCurrent.rCoeffs : eqbCurrent.pCoeffs;
      if (arr[idx] > 1) {
        arr[idx] -= 1;
        eqbFeedbackMode = 'idle';
        playTone('click');
        renderEquationBalancer();
      }
    });

    const val = document.createElement('span');
    val.className = 'eqb-coeff-val tabular';
    val.textContent = String(coeff);

    const plus = document.createElement('button');
    plus.type = 'button';
    plus.className = 'eqb-step-btn';
    plus.textContent = '+';
    plus.disabled = coeff >= maxCoeff;
    plus.setAttribute(
      'aria-label',
      state.lang === 'fa' ? `افزایش ضریب ${formula}` : `Increase coefficient for ${formula}`
    );
    plus.addEventListener('click', () => {
      const arr = side === 'r' ? eqbCurrent.rCoeffs : eqbCurrent.pCoeffs;
      if (arr[idx] < maxCoeff) {
        arr[idx] += 1;
        eqbFeedbackMode = 'idle';
        playTone('click');
        renderEquationBalancer();
      }
    });

    stepper.appendChild(minus);
    stepper.appendChild(val);
    stepper.appendChild(plus);

    const form = document.createElement('span');
    form.className = 'eqb-formula';
    form.textContent = formatSubFormula(formula);

    wrap.appendChild(stepper);
    wrap.appendChild(form);
    return wrap;
  }

  function renderEquationBalancer() {
    const stage = document.getElementById('eqb-equation-stage');
    const typeLabel = document.getElementById('eqb-type-label');
    const statusBadge = document.getElementById('eqb-status-badge');
    const leftTray = document.getElementById('eqb-left-atoms');
    const rightTray = document.getElementById('eqb-right-atoms');
    const scaleInd = document.getElementById('eqb-scale-indicator');
    const tbody = document.getElementById('eqb-balance-tbody');
    const feedbackEl = document.getElementById('eqb-feedback-text');
    const eduRes = document.getElementById('eqb-edu-result');
    if (!stage || !tbody) return;

    if (typeLabel) {
      typeLabel.textContent = state.lang === 'fa' ? eqbCurrent.faType : eqbCurrent.enType;
    }

    stage.textContent = '';
    eqbCurrent.reactants.forEach((f, idx) => {
      if (idx > 0) {
        const op = document.createElement('span');
        op.className = 'eqb-op';
        op.textContent = '+';
        stage.appendChild(op);
      }
      stage.appendChild(makeEqbTermNode(f, eqbCurrent.rCoeffs[idx], 'r', idx));
    });

    const arrow = document.createElement('span');
    arrow.className = 'eqb-op eqb-op--arrow';
    arrow.textContent = '→';
    stage.appendChild(arrow);

    eqbCurrent.products.forEach((f, idx) => {
      if (idx > 0) {
        const op = document.createElement('span');
        op.className = 'eqb-op';
        op.textContent = '+';
        stage.appendChild(op);
      }
      stage.appendChild(makeEqbTermNode(f, eqbCurrent.pCoeffs[idx], 'p', idx));
    });

    const { elements, left, right, balanced } = getEqbCounts();

    if (statusBadge) {
      statusBadge.textContent = balanced ? t('eqb_status_balanced') : t('eqb_status_unbalanced');
      statusBadge.className = 'compound-status ' + (balanced ? 'known' : 'hypothetical');
    }
    if (scaleInd) {
      scaleInd.textContent = balanced ? '=' : '≠';
      scaleInd.className = 'eqb-scale-indicator' + (balanced ? ' balanced' : '');
    }

    if (leftTray) leftTray.textContent = '';
    if (rightTray) rightTray.textContent = '';
    tbody.textContent = '';

    elements.forEach((el) => {
      const lCount = left[el] || 0;
      const rCount = right[el] || 0;
      const ok = lCount === rCount;
      const maxVal = Math.max(lCount, rCount, 1);

      if (leftTray) {
        const chip = document.createElement('span');
        chip.className = 'eqb-atom-chip ' + (ok ? 'matched' : 'unmatched');
        chip.textContent = `${el}: ${lCount}`;
        leftTray.appendChild(chip);
      }
      if (rightTray) {
        const chip = document.createElement('span');
        chip.className = 'eqb-atom-chip ' + (ok ? 'matched' : 'unmatched');
        chip.textContent = `${el}: ${rCount}`;
        rightTray.appendChild(chip);
      }

      const tr = document.createElement('tr');
      const nameObj = EQB_ELEMENT_NAMES[el];
      const ptEl = !nameObj ? ELEMENTS.find((item) => item.sym === el) : null;
      const tdEl = document.createElement('td');
      if (nameObj) {
        tdEl.textContent = `${el} (${state.lang === 'fa' ? nameObj.fa : nameObj.en})`;
      } else if (ptEl) {
        tdEl.textContent = `${el} (${(ptEl[state.lang] || ptEl.fa).name})`;
      } else {
        tdEl.textContent = el;
      }

      const tdL = document.createElement('td');
      tdL.className = 'tabular ltr-isolate';
      tdL.textContent = String(lCount);

      const tdBar = document.createElement('td');
      tdBar.className = 'eqb-ratio-cell';
      const pair = document.createElement('div');
      pair.className = 'eqb-bar-pair';
      const trackL = document.createElement('div');
      trackL.className = 'eqb-bar-track-l';
      const fillL = document.createElement('div');
      fillL.className = 'eqb-bar-fill' + (ok ? ' matched' : '');
      fillL.style.width = `${(lCount / maxVal) * 100}%`;
      trackL.appendChild(fillL);

      const trackR = document.createElement('div');
      trackR.className = 'eqb-bar-track-r';
      const fillR = document.createElement('div');
      fillR.className = 'eqb-bar-fill' + (ok ? ' matched' : '');
      fillR.style.width = `${(rCount / maxVal) * 100}%`;
      trackR.appendChild(fillR);
      pair.appendChild(trackL);
      pair.appendChild(trackR);
      tdBar.appendChild(pair);

      const tdR = document.createElement('td');
      tdR.className = 'tabular ltr-isolate';
      tdR.textContent = String(rCount);

      const tdSt = document.createElement('td');
      tdSt.className = 'eqb-row-status ' + (ok ? 'ok' : 'no');
      tdSt.textContent = ok ? '=' : '≠';

      tr.appendChild(tdEl);
      tr.appendChild(tdL);
      tr.appendChild(tdBar);
      tr.appendChild(tdR);
      tr.appendChild(tdSt);
      tbody.appendChild(tr);
    });

    const unbalancedEl = elements.find((el) => (left[el] || 0) !== (right[el] || 0));
    let msg = '';
    if (eqbFeedbackMode === 'error') {
      msg = eqbFeedbackCustomMsg;
    } else if (balanced && eqbFeedbackMode === 'auto') {
      const lhs = eqbCurrent.reactants.map((f, i) => `${eqbCurrent.rCoeffs[i] > 1 ? eqbCurrent.rCoeffs[i] : ''}${formatSubFormula(f)}`).join(' + ');
      const rhs = eqbCurrent.products.map((f, i) => `${eqbCurrent.pCoeffs[i] > 1 ? eqbCurrent.pCoeffs[i] : ''}${formatSubFormula(f)}`).join(' + ');
      msg = state.lang === 'fa'
        ? `معادله به‌صورت خودکار موازنه شد: ${lhs} → ${rhs}`
        : `Equation balanced automatically: ${lhs} → ${rhs}`;
    } else if (balanced) {
      const lhs = eqbCurrent.reactants.map((f, i) => `${eqbCurrent.rCoeffs[i] > 1 ? eqbCurrent.rCoeffs[i] : ''}${formatSubFormula(f)}`).join(' + ');
      const rhs = eqbCurrent.products.map((f, i) => `${eqbCurrent.pCoeffs[i] > 1 ? eqbCurrent.pCoeffs[i] : ''}${formatSubFormula(f)}`).join(' + ');
      msg = state.lang === 'fa'
        ? `آفرین! معادله کاملاً موازنه است: ${lhs} → ${rhs}`
        : `Well done! The equation is fully balanced: ${lhs} → ${rhs}`;
    } else if (eqbFeedbackMode === 'hint' && unbalancedEl) {
      const l = left[unbalancedEl] || 0;
      const r = right[unbalancedEl] || 0;
      const sideText = l < r
        ? (state.lang === 'fa' ? 'سمت چپ (واکنش‌دهنده‌ها)' : 'the left side (reactants)')
        : (state.lang === 'fa' ? 'سمت راست (فرآورده‌ها)' : 'the right side (products)');
      msg = state.lang === 'fa'
        ? `عنصر ${unbalancedEl} هنوز موازنه نیست (چپ: ${l}، راست: ${r}). ضریب یکی از ترکیبات دارای ${unbalancedEl} را در ${sideText} افزایش دهید.`
        : `Element ${unbalancedEl} is unbalanced (left: ${l}, right: ${r}). Try increasing the coefficient of a species containing ${unbalancedEl} on ${sideText}.`;
    } else if (eqbFeedbackMode === 'unbalanced' && unbalancedEl) {
      msg = state.lang === 'fa'
        ? `معادله هنوز موازنه نیست. عنصرهای دارای علامت ≠ (مثل ${unbalancedEl}) را بررسی کنید.`
        : `Not balanced yet. Check elements marked with ≠ (such as ${unbalancedEl}).`;
    } else {
      msg = state.lang === 'fa'
        ? 'با دکمه‌های + و − ضرایب را تغییر دهید تا ستون «وضعیت» برای تمام عناصر برابر (=) شود.'
        : 'Use the + and − steppers until every element in the status column shows =.';
    }
    if (feedbackEl) feedbackEl.textContent = msg;
    if (eduRes) {
      eduRes.textContent = balanced
        ? (state.lang === 'fa'
          ? 'قانون پایستگی جرم برقرار است: شمار اتم‌های تمام عناصر در دو طرف دقیقاً برابر است.'
          : 'Conservation of mass is satisfied: atom counts match for every element on both sides.')
        : (state.lang === 'fa'
          ? `در حال تنظیم ضرایب (${elements.filter((el) => (left[el] || 0) === (right[el] || 0)).length} از ${elements.length} عنصر موازنه شده‌اند).`
          : `Balancing in progress (${elements.filter((el) => (left[el] || 0) === (right[el] || 0)).length} of ${elements.length} elements balanced).`);
    }
  }

  function handleLoadCustomEquation() {
    const input = document.getElementById('eqb-custom-input');
    if (!input) return;
    const raw = normalizeChemDigits(input.value.trim());
    const parts = raw.split(/\s*(?:->|→|=)\s*/);
    if (parts.length !== 2 || !parts[0] || !parts[1]) {
      eqbFeedbackMode = 'error';
      eqbFeedbackCustomMsg = state.lang === 'fa'
        ? 'فرمت معادله معتبر نیست. از فلش -> بین دو طرف استفاده کنید (مثال: Al + Cl2 -> AlCl3).'
        : 'Invalid equation format. Separate reactants and products with -> (e.g. Al + Cl2 -> AlCl3).';
      renderEquationBalancer();
      return;
    }
    const stripLeadingCoeff = (s) => s.trim().replace(/^\d+\s*/, '');
    const rList = parts[0].split(/\s*\+\s*/).map(stripLeadingCoeff).filter(Boolean);
    const pList = parts[1].split(/\s*\+\s*/).map(stripLeadingCoeff).filter(Boolean);
    if (!rList.length || !pList.length || [...rList, ...pList].some((f) => !parseChemFormula(f))) {
      eqbFeedbackMode = 'error';
      eqbFeedbackCustomMsg = state.lang === 'fa'
        ? 'یکی از فرمول‌های شیمیایی قابل خواندن نیست. حرف اول هر عنصر باید بزرگ باشد (مثل Fe, O2, Ca(OH)2).'
        : 'One of the chemical formulas is invalid. Use proper capitalization (e.g. Fe, O2, Ca(OH)2).';
      renderEquationBalancer();
      return;
    }
    const testSol = solveBalanceCoefficients(rList, pList);
    if (!testSol) {
      eqbFeedbackMode = 'error';
      eqbFeedbackCustomMsg = state.lang === 'fa'
        ? 'این معادله یکتا و معتبر برای موازنه نیست (بررسی کنید عناصر دو طرف یکسان باشند).'
        : 'This equation cannot be balanced with positive whole coefficients. Verify both sides share the same elements.';
      renderEquationBalancer();
      return;
    }
    eqbCurrent = {
      id: 'custom',
      reactants: rList,
      products: pList,
      faType: 'معادله دلخواه',
      enType: 'Custom Equation',
      rCoeffs: rList.map(() => 1),
      pCoeffs: pList.map(() => 1),
      custom: true
    };
    eqbFeedbackMode = 'idle';
    playTone('click');
    renderEqbPresetList();
    renderEquationBalancer();
  }

  function initEquationBalancer() {
    renderEqbPresetList();
    renderEquationBalancer();

    document.getElementById('eqb-check-btn')?.addEventListener('click', () => {
      const { balanced } = getEqbCounts();
      eqbFeedbackMode = balanced ? 'balanced' : 'unbalanced';
      playTone(balanced ? 'complete' : 'click');
      renderEquationBalancer();
      if (balanced) {
        showToast(t('eqb_status_balanced'), state.lang === 'fa' ? 'تعداد اتم‌ها در دو طرف برابر شد.' : 'Atom counts match on both sides.');
      }
    });

    document.getElementById('eqb-hint-btn')?.addEventListener('click', () => {
      eqbFeedbackMode = 'hint';
      playTone('click');
      renderEquationBalancer();
    });

    document.getElementById('eqb-auto-btn')?.addEventListener('click', () => {
      const sol = solveBalanceCoefficients(eqbCurrent.reactants, eqbCurrent.products);
      if (sol) {
        eqbCurrent.rCoeffs = sol.rCoeffs;
        eqbCurrent.pCoeffs = sol.pCoeffs;
        eqbFeedbackMode = 'auto';
        playTone('complete');
        renderEquationBalancer();
      }
    });

    document.getElementById('eqb-reset-btn')?.addEventListener('click', () => {
      eqbCurrent.rCoeffs = eqbCurrent.reactants.map(() => 1);
      eqbCurrent.pCoeffs = eqbCurrent.products.map(() => 1);
      eqbFeedbackMode = 'idle';
      playTone('click');
      renderEquationBalancer();
    });

    document.getElementById('eqb-load-custom-btn')?.addEventListener('click', handleLoadCustomEquation);
    document.getElementById('eqb-custom-input')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleLoadCustomEquation();
    });
  }

  /* =========================================================
     EXPERIMENT 8: EXOTHERMIC & ENDOTHERMIC SIMULATOR
     ========================================================= */
  const ENDO_EXO_RX = {
    neutralization: {
      type: 'exo',
      dH: -57,
      ea: 38,
      baseDeltaT: 14,
      eq: 'HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)',
      liquidColor: '#fb7185',
      fa: {
        title: 'خنثی‌سازی اسید و باز',
        sub: 'ΔH = -57 kJ/mol · آزادسازی گرما در محلول',
        explain: 'تشکیل مولکول آب از H⁺ و OH⁻ انرژی آزاد می‌کند و باعث افزایش دمای محلول می‌شود.'
      },
      en: {
        title: 'Acid-Base Neutralization',
        sub: 'ΔH = -57 kJ/mol · Releases heat into solution',
        explain: 'Forming H₂O from H⁺ and OH⁻ releases energy, warming the calorimeter solution.'
      }
    },
    combustion: {
      type: 'exo',
      dH: -890,
      ea: 70,
      baseDeltaT: 32,
      eq: 'CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g)',
      liquidColor: '#f59e0b',
      fa: {
        title: 'سوختن متان',
        sub: 'ΔH = -890 kJ/mol · گرماده شدید',
        explain: 'پس از غلبه بر انرژی فعال‌سازی، پیوندهای پایدار CO₂ و H₂O مقدار زیادی گرما آزاد می‌کنند.'
      },
      en: {
        title: 'Methane Combustion',
        sub: 'ΔH = -890 kJ/mol · Strongly exothermic',
        explain: 'Once Ea is overcome, forming strong C=O and O−H bonds releases substantial thermal energy.'
      }
    },
    quicklime: {
      type: 'exo',
      dH: -65,
      ea: 45,
      baseDeltaT: 18,
      eq: 'CaO(s) + H₂O(l) → Ca(OH)₂(aq)',
      liquidColor: '#fb923c',
      fa: {
        title: 'آهک زنده و آب',
        sub: 'ΔH = -65 kJ/mol · گرماده محسوس',
        explain: 'واکنش کلسیم اکسید با آب گرمای زیادی تولید کرده و محلول را داغ می‌کند.'
      },
      en: {
        title: 'Quicklime Hydration',
        sub: 'ΔH = -65 kJ/mol · Noticeably exothermic',
        explain: 'Calcium oxide reacts vigorously with water, raising the mixture temperature.'
      }
    },
    nh4no3: {
      type: 'endo',
      dH: +26,
      ea: 42,
      baseDeltaT: -13,
      eq: 'NH₄NO₃(s) + H₂O(l) → NH₄⁺(aq) + NO₃⁻(aq)',
      liquidColor: '#38bdf8',
      fa: {
        title: 'انحلال آمونیوم نیترات (کیسه سرد)',
        sub: 'ΔH = +26 kJ/mol · جذب گرما از آب',
        explain: 'انرژی لازم برای فروپاشی شبکه یونی بیشتر از انرژی آبپوشی است؛ بنابراین گرما از آب گرفته می‌شود و دما پایین می‌آید.'
      },
      en: {
        title: 'Ammonium Nitrate Cold Pack',
        sub: 'ΔH = +26 kJ/mol · Absorbs heat from water',
        explain: 'Lattice breaking consumes more energy than hydration releases, cooling the surroundings.'
      }
    },
    baking_vinegar: {
      type: 'endo',
      dH: +15,
      ea: 36,
      baseDeltaT: -8,
      eq: 'CH₃COOH(aq) + NaHCO₃(s) → CH₃COONa(aq) + H₂O(l) + CO₂(g)↑',
      liquidColor: '#22d3ee',
      fa: {
        title: 'سرکه و جوش شیرین',
        sub: 'ΔH = +15 kJ/mol · گرماگیر ملایم',
        explain: 'هم‌زمان با خروج حباب‌های گاز CO₂، واکنش گرما را از محیط جذب کرده و ظرف کمی خنک می‌شود.'
      },
      en: {
        title: 'Vinegar & Baking Soda',
        sub: 'ΔH = +15 kJ/mol · Mildly endothermic',
        explain: 'As CO₂ gas bubbles escape, the reaction absorbs heat from the solution and slightly cools it.'
      }
    },
    caco3_decomp: {
      type: 'endo',
      dH: +178,
      ea: 90,
      baseDeltaT: -22,
      eq: 'CaCO₃(s) → CaO(s) + CO₂(g)↑',
      liquidColor: '#60a5fa',
      fa: {
        title: 'تجزیه گرمایی کلسیم کربنات',
        sub: 'ΔH = +178 kJ/mol · گرماگیر شدید',
        explain: 'شکستن پیوندهای قوی در کربنات نیازمند جذب انرژی گرمایی پیوسته است (سطح انرژی فرآورده‌ها بسیار بالاتر است).'
      },
      en: {
        title: 'CaCO₃ Thermal Decomposition',
        sub: 'ΔH = +178 kJ/mol · Strongly endothermic',
        explain: 'Breaking strong carbonate bonds demands continuous heat input; products sit much higher in enthalpy.'
      }
    }
  };

  let eeSelected = 'neutralization';
  let eeInitTemp = 25;
  let eeAmount = 1.0;
  let eeProgress = 0;
  let eeRunning = false;
  let eeRaf = null;
  let eeLastTs = 0;

  function renderEeReactionList() {
    const host = document.getElementById('ee-reaction-list');
    if (!host) return;
    host.textContent = '';
    Object.keys(ENDO_EXO_RX).forEach((key) => {
      const rx = ENDO_EXO_RX[key];
      const info = rx[state.lang] || rx.fa;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'reaction-option' + (eeSelected === key ? ' active' : '');
      const head = document.createElement('div');
      head.className = 'reaction-option-head';
      const strong = document.createElement('strong');
      strong.textContent = info.title;
      const tag = document.createElement('span');
      tag.className = 'ltr-isolate tabular';
      tag.style.color = rx.type === 'exo' ? 'var(--status-acid)' : 'var(--accent-sky)';
      tag.textContent = `${rx.dH > 0 ? '+' : ''}${rx.dH} kJ/mol`;
      head.appendChild(strong);
      head.appendChild(tag);
      const sub = document.createElement('span');
      sub.textContent = info.sub;
      btn.appendChild(head);
      btn.appendChild(sub);
      btn.addEventListener('click', () => {
        eeSelected = key;
        eeProgress = 0;
        eeRunning = false;
        eeLastTs = 0;
        if (eeRaf) { cancelAnimationFrame(eeRaf); eeRaf = null; }
        playTone('click');
        renderEeReactionList();
        updateEndoExoUI();
        drawEndoExoFrame();
      });
      host.appendChild(btn);
    });
  }

  function updateEndoExoUI() {
    const rx = ENDO_EXO_RX[eeSelected];
    const info = rx[state.lang] || rx.fa;
    const isExo = rx.type === 'exo';
    const currentT = eeInitTemp + rx.baseDeltaT * eeAmount * eeProgress;

    const eqEl = document.getElementById('ee-equation');
    const badge = document.getElementById('ee-type-badge');
    const tempVal = document.getElementById('ee-temp-val');
    const dhVal = document.getElementById('ee-dh-val');
    const flowVal = document.getElementById('ee-flow-val');
    const expEl = document.getElementById('ee-explanation');
    const eduRes = document.getElementById('ee-edu-result');
    const initDisp = document.getElementById('ee-init-temp-disp');
    const amtDisp = document.getElementById('ee-amount-disp');
    const startBtn = document.getElementById('ee-start-btn');

    if (eqEl) eqEl.textContent = rx.eq;
    if (badge) {
      badge.textContent = isExo ? t('ee_type_exo') : t('ee_type_endo');
      badge.className = 'compound-status ' + (isExo ? 'exo' : 'endo');
    }
    if (tempVal) tempVal.textContent = `${currentT.toFixed(1)} °C`;
    if (dhVal) dhVal.textContent = `${rx.dH > 0 ? '+' : ''}${Math.round(rx.dH * eeAmount)} kJ`;
    if (flowVal) flowVal.textContent = isExo ? t('ee_flow_exo') : t('ee_flow_endo');
    if (expEl) expEl.textContent = info.explain;
    if (initDisp) initDisp.textContent = `${eeInitTemp} °C`;
    if (amtDisp) amtDisp.textContent = `${eeAmount.toFixed(2).replace(/\.00$/, '.0')}×`;
    if (startBtn) startBtn.textContent = eeRunning ? t('btn_pause_sim') : t('btn_start_rx');
    if (eduRes) {
      const dT = rx.baseDeltaT * eeAmount * eeProgress;
      eduRes.textContent = state.lang === 'fa'
        ? `${info.title}: تغییر دما ${dT >= 0 ? '+' : ''}${dT.toFixed(1)}°C (${isExo ? 'آزادسازی گرما به محیط' : 'جذب گرما از محیط'}).`
        : `${info.title}: ΔT = ${dT >= 0 ? '+' : ''}${dT.toFixed(1)}°C (${isExo ? 'heat released to surroundings' : 'heat absorbed from surroundings'}).`;
    }
  }

  function drawEndoExoFrame() {
    const canvas = document.getElementById('ee-canvas');
    if (!canvas) return;
    const W = 640;
    const H = 360;
    const ctx = setupHiDpiCanvas(canvas, W, H);
    const rx = ENDO_EXO_RX[eeSelected];
    const isExo = rx.type === 'exo';
    const currentT = eeInitTemp + rx.baseDeltaT * eeAmount * eeProgress;

    // Background
    ctx.fillStyle = '#090c10';
    ctx.fillRect(0, 0, W, H);

    // Subtle divider
    ctx.strokeStyle = 'rgba(148,163,184,0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(270, 22);
    ctx.lineTo(270, H - 22);
    ctx.stroke();

    // --- LEFT: Calorimeter Beaker & Thermometer ---
    const bx = 56;
    const by = 132;
    const bw = 136;
    const bh = 168;

    // Glow behind beaker proportional to progress
    if (eeProgress > 0.02) {
      const grd = ctx.createRadialGradient(bx + bw / 2, by + bh / 2, 12, bx + bw / 2, by + bh / 2, 118);
      if (isExo) {
        grd.addColorStop(0, `rgba(251, 113, 133, ${0.32 * eeProgress})`);
        grd.addColorStop(1, 'rgba(251, 113, 133, 0)');
      } else {
        grd.addColorStop(0, `rgba(56, 189, 248, ${0.32 * eeProgress})`);
        grd.addColorStop(1, 'rgba(56, 189, 248, 0)');
      }
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, 268, H);
    }

    // Heat transfer arrows
    if (eeProgress > 0.05) {
      ctx.save();
      ctx.strokeStyle = isExo ? 'rgba(251, 146, 60, 0.85)' : 'rgba(56, 189, 248, 0.85)';
      ctx.fillStyle = ctx.strokeStyle;
      ctx.lineWidth = 2;
      const pulse = (Date.now() * 0.004) % 1;
      [0.28, 0.54, 0.78].forEach((f) => {
        const y = by + bh * f;
        // Left side arrow
        const xOuter = bx - 32;
        const xInner = bx - 8;
        const shift = isExo ? -pulse * 6 : pulse * 6;
        ctx.beginPath();
        ctx.moveTo(xInner + shift, y);
        ctx.lineTo(xOuter + shift, y);
        ctx.stroke();
        const tipX = isExo ? xOuter + shift : xInner + shift;
        const dir = isExo ? 1 : -1;
        ctx.beginPath();
        ctx.moveTo(tipX, y);
        ctx.lineTo(tipX + dir * 6, y - 4);
        ctx.lineTo(tipX + dir * 6, y + 4);
        ctx.closePath();
        ctx.fill();
      });
      ctx.restore();
    }

    // Liquid
    const liqTop = by + 56;
    ctx.fillStyle = rx.liquidColor + (isExo ? '55' : '44');
    ctx.fillRect(bx + 4, liqTop, bw - 8, by + bh - liqTop - 4);
    ctx.fillStyle = rx.liquidColor;
    ctx.globalAlpha = 0.28 + 0.25 * eeProgress;
    ctx.fillRect(bx + 4, liqTop, bw - 8, by + bh - liqTop - 4);
    ctx.globalAlpha = 1;

    // Beaker outline
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx, by + bh - 12);
    ctx.quadraticCurveTo(bx, by + bh, bx + 12, by + bh);
    ctx.lineTo(bx + bw - 12, by + bh);
    ctx.quadraticCurveTo(bx + bw, by + bh, bx + bw, by + bh - 12);
    ctx.lineTo(bx + bw, by);
    ctx.stroke();

    // Bubbles / steam or frost particles
    if (eeProgress > 0.04) {
      const tNow = Date.now() * 0.002;
      for (let i = 0; i < 8; i++) {
        const px = bx + 20 + ((i * 19 + Math.sin(tNow + i) * 6) % (bw - 36));
        const py = isExo
          ? liqTop - ((tNow * 28 + i * 16) % 72)
          : liqTop + 12 + ((tNow * 18 + i * 19) % (by + bh - liqTop - 22));
        ctx.beginPath();
        ctx.arc(px, py, isExo ? 3 : 2.2, 0, Math.PI * 2);
        ctx.fillStyle = isExo ? 'rgba(253, 186, 116, 0.55)' : 'rgba(186, 230, 253, 0.55)';
        ctx.fill();
      }
    }

    // Thermometer
    const tx = bx + bw + 32;
    const tyTop = 58;
    const tyBot = 286;
    ctx.fillStyle = '#151a22';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    drawRoundRect(ctx, tx - 7, tyTop, 14, tyBot - tyTop, 7);
    ctx.fill();
    ctx.stroke();

    const normT = Math.max(0.06, Math.min(1, (currentT + 5) / 85));
    const colH = (tyBot - tyTop - 16) * normT;
    const mercColor = isExo ? '#fb7185' : '#38bdf8';
    ctx.fillStyle = mercColor;
    ctx.fillRect(tx - 3.5, tyBot - colH - 6, 7, colH + 6);
    ctx.beginPath();
    ctx.arc(tx, tyBot + 6, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#94a3b8';
    ctx.stroke();

    // Thermometer readout
    ctx.fillStyle = '#eef2f6';
    ctx.font = '700 13px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`${currentT.toFixed(1)}°C`, tx, tyTop - 12);

    ctx.fillStyle = '#8492a6';
    ctx.font = '600 12px "JetBrains Mono", monospace';
    ctx.fillText(isExo ? 'q < 0 (EXO)' : 'q > 0 (ENDO)', bx + bw / 2, by + bh + 28);

    // --- RIGHT: Enthalpy Energy Profile Diagram ---
    const gx = 316;
    const gyTop = 52;
    const gyBot = 296;
    const gw = 294;

    // Axes
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(gx, gyTop);
    ctx.lineTo(gx, gyBot);
    ctx.lineTo(gx + gw, gyBot);
    ctx.stroke();

    ctx.fillStyle = '#bcc6d4';
    ctx.font = '600 11px sans-serif';
    ctx.direction = state.lang === 'fa' ? 'rtl' : 'ltr';
    ctx.textAlign = 'left';
    ctx.fillText(state.lang === 'fa' ? 'آنتالپی (H)' : 'Enthalpy (H)', gx + 8, gyTop + 10);
    ctx.textAlign = 'right';
    ctx.fillText(state.lang === 'fa' ? 'پیشرفت واکنش' : 'Reaction Coordinate →', gx + gw, gyBot + 22);
    ctx.direction = 'ltr';

    const rY = isExo ? 156 : 226;
    const pY = isExo ? 248 : 138;
    const peakY = Math.min(rY, pY) - Math.max(46, Math.min(82, rx.ea * 0.9));

    const pts = [
      { x: gx + 10, y: rY },
      { x: gx + 78, y: rY },
      { x: gx + 148, y: peakY },
      { x: gx + 216, y: pY },
      { x: gx + gw - 10, y: pY }
    ];

    // Reference dashed lines
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(148,163,184,0.35)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(gx + 78, rY);
    ctx.lineTo(gx + 216, rY);
    ctx.stroke();
    ctx.restore();

    // Curve
    ctx.strokeStyle = isExo ? '#fb7185' : '#38bdf8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    ctx.lineTo(pts[1].x, pts[1].y);
    ctx.bezierCurveTo(gx + 108, rY, gx + 114, peakY, pts[2].x, pts[2].y);
    ctx.bezierCurveTo(gx + 182, peakY, gx + 186, pY, pts[3].x, pts[3].y);
    ctx.lineTo(pts[4].x, pts[4].y);
    ctx.stroke();

    // Ea arrow
    const eaX = gx + 148;
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(eaX, rY);
    ctx.lineTo(eaX, peakY + 4);
    ctx.stroke();
    ctx.fillStyle = '#fbbf24';
    ctx.textAlign = 'left';
    ctx.font = '700 11px "JetBrains Mono", monospace';
    ctx.fillText('Ea', eaX + 6, (rY + peakY) / 2);

    // ΔH arrow (positioned clear of the reaction curve)
    const dhX = gx + 252;
    ctx.strokeStyle = isExo ? '#fb7185' : '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(dhX, rY);
    ctx.lineTo(dhX, pY);
    ctx.stroke();
    ctx.fillStyle = ctx.strokeStyle;
    ctx.beginPath();
    const arrowDir = pY > rY ? -1 : 1;
    ctx.moveTo(dhX, pY);
    ctx.lineTo(dhX - 4, pY + arrowDir * 7);
    ctx.lineTo(dhX + 4, pY + arrowDir * 7);
    ctx.closePath();
    ctx.fill();

    const dhText = `ΔH=${rx.dH > 0 ? '+' : ''}${rx.dH}`;
    ctx.font = '700 11px "JetBrains Mono", monospace';
    const dhTextW = ctx.measureText(dhText).width;
    const dhLabelX = Math.min(gx + gw - dhTextW - 8, Math.max(gx + 10, dhX - dhTextW - 8));
    const dhLabelY = (rY + pY) / 2;
    ctx.fillStyle = 'rgba(9, 12, 16, 0.9)';
    ctx.fillRect(dhLabelX - 4, dhLabelY - 9, dhTextW + 8, 17);
    ctx.fillStyle = isExo ? '#fb7185' : '#38bdf8';
    ctx.textAlign = 'left';
    ctx.fillText(dhText, dhLabelX, dhLabelY + 4);

    // Labels
    ctx.fillStyle = '#eef2f6';
    ctx.font = '600 11px sans-serif';
    ctx.direction = state.lang === 'fa' ? 'rtl' : 'ltr';
    ctx.textAlign = 'center';
    ctx.fillText(state.lang === 'fa' ? 'واکنش‌دهنده' : 'Reactants', gx + 48, rY - 10);
    ctx.fillText(state.lang === 'fa' ? 'فرآورده' : 'Products', gx + gw - 46, pY + 18);
    ctx.direction = 'ltr';

    // Animated marker along reaction curve
    let mx = pts[0].x;
    let my = pts[0].y;
    const p = eeProgress;
    if (p <= 0.25) {
      const u = p / 0.25;
      mx = pts[0].x + (pts[1].x - pts[0].x) * u;
      my = rY;
    } else if (p <= 0.55) {
      const u = (p - 0.25) / 0.3;
      const omt = 1 - u;
      mx = omt * omt * omt * pts[1].x + 3 * omt * omt * u * (gx + 108) + 3 * omt * u * u * (gx + 114) + u * u * u * pts[2].x;
      my = omt * omt * omt * rY + 3 * omt * omt * u * rY + 3 * omt * u * u * peakY + u * u * u * peakY;
    } else if (p <= 0.85) {
      const u = (p - 0.55) / 0.3;
      const omt = 1 - u;
      mx = omt * omt * omt * pts[2].x + 3 * omt * omt * u * (gx + 182) + 3 * omt * u * u * (gx + 186) + u * u * u * pts[3].x;
      my = omt * omt * omt * peakY + 3 * omt * omt * u * peakY + 3 * omt * u * u * pY + u * u * u * pY;
    } else {
      const u = (p - 0.85) / 0.15;
      mx = pts[3].x + (pts[4].x - pts[3].x) * u;
      my = pY;
    }

    ctx.beginPath();
    ctx.arc(mx, my, 7, 0, Math.PI * 2);
    ctx.fillStyle = '#eef2f6';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = isExo ? '#fb7185' : '#38bdf8';
    ctx.stroke();
  }

  function stepEndoExo(ts) {
    if (!eeRunning) { eeRaf = null; return; }
    if (!eeLastTs) eeLastTs = ts;
    const dt = Math.min(0.05, (ts - eeLastTs) / 1000);
    eeLastTs = ts;
    eeProgress = Math.min(1, eeProgress + dt * 0.32);
    updateEndoExoUI();
    drawEndoExoFrame();
    if (eeProgress >= 1) {
      eeRunning = false;
      eeRaf = null;
      playTone('complete');
      updateEndoExoUI();
      return;
    }
    eeRaf = requestAnimationFrame(stepEndoExo);
  }

  function initEndoExo() {
    renderEeReactionList();
    updateEndoExoUI();
    drawEndoExoFrame();

    document.getElementById('ee-init-temp')?.addEventListener('input', (e) => {
      eeInitTemp = parseInt(e.target.value, 10) || 25;
      updateEndoExoUI();
      drawEndoExoFrame();
    });

    document.getElementById('ee-amount-slider')?.addEventListener('input', (e) => {
      eeAmount = parseFloat(e.target.value) || 1;
      updateEndoExoUI();
      drawEndoExoFrame();
    });

    document.getElementById('ee-start-btn')?.addEventListener('click', () => {
      if (eeProgress >= 1) eeProgress = 0;
      eeRunning = !eeRunning;
      eeLastTs = 0;
      playTone('click');
      updateEndoExoUI();
      if (eeRunning && !eeRaf) eeRaf = requestAnimationFrame(stepEndoExo);
    });

    document.getElementById('ee-reset-btn')?.addEventListener('click', () => {
      eeRunning = false;
      eeProgress = 0;
      eeLastTs = 0;
      if (eeRaf) { cancelAnimationFrame(eeRaf); eeRaf = null; }
      playTone('click');
      updateEndoExoUI();
      drawEndoExoFrame();
    });
  }

  /* =========================================================
     EXPERIMENT 9: TEMPERATURE & REACTION RATE SIMULATION
     ========================================================= */
  const TR_W = 640;
  const TR_H = 310;
  let trTempC = 25;
  let trRunning = false;
  let trShowRef = true;
  let trParticles = [];
  let trFlashes = [];
  let trHistory = []; // [{t, pct}]
  let trElapsed = 0;
  let trTotalCollisions = 0;
  let trEffCollisions = 0;
  let trLastTs = 0;
  let trRaf = null;

  function trRateMultiplier(tempC) {
    const T = tempC + 273.15;
    const Tref = 298.15;
    // Simplified Arrhenius ratio (Ea/R ≈ 2600 K for responsive visual kinetics)
    return Math.exp(2600 * (1 / Tref - 1 / T));
  }

  function resetTempRateParticles() {
    trParticles = [];
    trFlashes = [];
    trHistory = [{ t: 0, pct: 0 }];
    trElapsed = 0;
    trTotalCollisions = 0;
    trEffCollisions = 0;
    const speedBase = 88 * Math.sqrt((trTempC + 273.15) / 298.15);

    for (let i = 0; i < 36; i++) {
      const type = i < 18 ? 'A' : 'B';
      const angle = (i * 2.39996) % (Math.PI * 2);
      const r = type === 'A' ? 8 : 9;
      trParticles.push({
        type,
        x: 34 + ((i * 67) % (TR_W - 68)),
        y: 34 + ((i * 97) % (TR_H - 68)),
        vx: Math.cos(angle) * speedBase,
        vy: Math.sin(angle) * speedBase,
        r,
        cooldown: 0
      });
    }
  }

  function rescaleTempRateSpeeds() {
    const speedTarget = 88 * Math.sqrt((trTempC + 273.15) / 298.15);
    trParticles.forEach((p) => {
      const mag = Math.hypot(p.vx, p.vy) || 1;
      p.vx = (p.vx / mag) * speedTarget;
      p.vy = (p.vy / mag) * speedTarget;
    });
  }

  function updateTempRateUI() {
    const Tkelvin = trTempC + 273;
    const relRate = trRateMultiplier(trTempC);
    const relKE = (trTempC + 273.15) / 298.15;
    const cCount = trParticles.filter((p) => p.type === 'C').length;
    const pct = Math.round((cCount / 36) * 100);

    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setTxt('tr-temp-c', `${trTempC} °C`);
    setTxt('tr-temp-k', `${Tkelvin} K`);
    setTxt('tr-rate-badge', `${relRate.toFixed(2)}×`);
    setTxt('tr-eff-count', String(trEffCollisions));
    setTxt('tr-total-count', String(trTotalCollisions));
    setTxt('tr-ke-val', `${relKE.toFixed(2)}×`);
    setTxt('tr-progress-val', `${pct}%`);

    const refBtn = document.getElementById('tr-ref-toggle');
    if (refBtn) {
      refBtn.textContent = trShowRef ? t('tr_ref_toggle_on') : t('tr_ref_toggle_off');
      refBtn.classList.toggle('active-toggle', trShowRef);
      refBtn.setAttribute('aria-pressed', String(trShowRef));
    }

    const playBtn = document.getElementById('tr-play-btn');
    if (playBtn) playBtn.textContent = trRunning ? t('btn_pause_sim') : t('btn_start_sim');

    const expEl = document.getElementById('tr-explanation');
    if (expEl) {
      if (trTempC < 22) {
        expEl.textContent = state.lang === 'fa'
          ? 'در دمای پایین ذرات کند حرکت می‌کنند و تنها بخش کوچکی از برخوردها انرژی لازم برای عبور از Ea را دارند.'
          : 'At low temperature particles move slowly; few collisions carry enough kinetic energy to clear Ea.';
      } else if (trTempC <= 45) {
        expEl.textContent = state.lang === 'fa'
          ? 'در دمای اتاق سرعت و فراوانی برخوردها متعادل است (حالت مرجع ۱× برای مقایسه).'
          : 'Near room temperature particle speed and collision rate provide our 1× baseline reference.';
      } else {
        expEl.textContent = state.lang === 'fa'
          ? `در دمای ${trTempC}°C سرعت ذرات و انرژی برخوردها افزایش یافته و سرعت نسبی واکنش حدود ${relRate.toFixed(1)} برابر دمای اتاق است.`
          : `At ${trTempC}°C both collision frequency and energetic impacts surge, giving roughly ${relRate.toFixed(1)}× the room-temperature rate.`;
      }
    }

    const eduRes = document.getElementById('tr-edu-result');
    if (eduRes) {
      eduRes.textContent = state.lang === 'fa'
        ? `دما: ${trTempC}°C (${Tkelvin} K) · برخورد مؤثر: ${trEffCollisions} از ${trTotalCollisions} · تبدیل: ${pct}٪.`
        : `Temp: ${trTempC}°C (${Tkelvin} K) · Effective collisions: ${trEffCollisions}/${trTotalCollisions} · Conversion: ${pct}%.`;
    }
  }

  function drawTempRateCanvas() {
    const canvas = document.getElementById('tr-canvas');
    if (!canvas) return;
    const ctx = setupHiDpiCanvas(canvas, TR_W, TR_H);

    // Subtle thermal background tint
    const heatFrac = (trTempC - 10) / 90;
    ctx.fillStyle = '#090c10';
    ctx.fillRect(0, 0, TR_W, TR_H);
    const bgGrd = ctx.createLinearGradient(0, TR_H, 0, 0);
    bgGrd.addColorStop(0, `rgba(${Math.round(14 + heatFrac * 220)}, ${Math.round(165 - heatFrac * 80)}, ${Math.round(233 - heatFrac * 170)}, 0.14)`);
    bgGrd.addColorStop(1, 'rgba(9,12,16,0)');
    ctx.fillStyle = bgGrd;
    ctx.fillRect(0, 0, TR_W, TR_H);

    // Grid
    ctx.strokeStyle = 'rgba(148,163,184,0.06)';
    ctx.lineWidth = 1;
    for (let x = 40; x < TR_W; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, TR_H); ctx.stroke();
    }
    for (let y = 40; y < TR_H; y += 40) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(TR_W, y); ctx.stroke();
    }

    // Flashes
    trFlashes.forEach((f) => {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.strokeStyle = f.eff ? `rgba(52, 211, 153, ${f.alpha})` : `rgba(148, 163, 184, ${f.alpha * 0.6})`;
      ctx.lineWidth = f.eff ? 2.6 : 1.2;
      ctx.stroke();
    });

    // Particles
    trParticles.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.type === 'A' ? '#38bdf8' : p.type === 'B' ? '#fbbf24' : '#34d399';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = '#081018';
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(p.type, p.x, p.y + 0.5);
    });
    ctx.textBaseline = 'alphabetic';
  }

  function drawTempRateGraph() {
    const canvas = document.getElementById('tr-graph-canvas');
    if (!canvas) return;
    const W = 640;
    const H = 190;
    const ctx = setupHiDpiCanvas(canvas, W, H);
    ctx.fillStyle = '#090c10';
    ctx.fillRect(0, 0, W, H);

    const padL = 52;
    const padR = 20;
    const padT = 20;
    const padB = 34;
    const gw = W - padL - padR;
    const gh = H - padT - padB;
    const maxT = 20;

    // Axes
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + gh);
    ctx.lineTo(padL + gw, padT + gh);
    ctx.stroke();

    ctx.fillStyle = '#8492a6';
    ctx.font = '500 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    [0, 50, 100].forEach((pct) => {
      const y = padT + gh - (pct / 100) * gh;
      ctx.fillText(`${pct}%`, padL - 7, y + 3);
      ctx.strokeStyle = 'rgba(148,163,184,0.1)';
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(padL + gw, y);
      ctx.stroke();
    });

    ctx.direction = state.lang === 'fa' ? 'rtl' : 'ltr';
    ctx.textAlign = 'center';
    ctx.fillText(state.lang === 'fa' ? 'زمان (s)' : 'Time (s)', padL + gw / 2, H - 8);
    ctx.direction = 'ltr';
    [0, 5, 10, 15, 20].forEach((sec) => {
      const x = padL + (sec / maxT) * gw;
      ctx.fillText(`${sec}s`, x, padT + gh + 14);
    });

    // Reference 25°C curve (dashed)
    if (trShowRef) {
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.72)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const sec = (i / 40) * maxT;
        const pct = 100 * (1 - Math.exp(-0.11 * sec));
        const x = padL + (sec / maxT) * gw;
        const y = padT + gh - (pct / 100) * gh;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
      const refText = state.lang === 'fa' ? 'مرجع 25°C' : 'Ref 25°C';
      ctx.font = '600 10px sans-serif';
      const rw = ctx.measureText(refText).width;
      ctx.fillStyle = 'rgba(9, 12, 16, 0.86)';
      ctx.fillRect(padL + gw - rw - 10, padT + gh - 22, rw + 10, 16);
      ctx.fillStyle = '#cbd5e1';
      ctx.direction = state.lang === 'fa' ? 'rtl' : 'ltr';
      ctx.textAlign = 'right';
      ctx.fillText(refText, padL + gw - 5, padT + gh - 11);
      ctx.direction = 'ltr';
    }

    // Active curve
    if (trHistory.length > 0) {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      trHistory.forEach((pt, i) => {
        const x = padL + Math.min(1, pt.t / maxT) * gw;
        const y = padT + gh - (pt.pct / 100) * gh;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
    }
  }

  function stepTempRate(ts) {
    if (!trRunning) { trRaf = null; return; }
    if (!trLastTs) trLastTs = ts;
    const dt = Math.min(0.04, (ts - trLastTs) / 1000);
    trLastTs = ts;
    trElapsed += dt;

    // Move particles & wall bounce
    trParticles.forEach((p) => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.cooldown > 0) p.cooldown -= dt;
      if (p.x < p.r + 4) { p.x = p.r + 4; p.vx = Math.abs(p.vx); }
      if (p.x > TR_W - p.r - 4) { p.x = TR_W - p.r - 4; p.vx = -Math.abs(p.vx); }
      if (p.y < p.r + 4) { p.y = p.r + 4; p.vy = Math.abs(p.vy); }
      if (p.y > TR_H - p.r - 4) { p.y = TR_H - p.r - 4; p.vy = -Math.abs(p.vy); }
    });

    // Effective collision probability rises strongly with T
    const reactProb = Math.min(0.85, 0.14 * trRateMultiplier(trTempC));

    for (let i = 0; i < trParticles.length; i++) {
      for (let j = i + 1; j < trParticles.length; j++) {
        const a = trParticles[i];
        const b = trParticles[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);
        const minD = a.r + b.r;
        if (dist < minD && dist > 0.001) {
          // Elastic push apart
          const nx = dx / dist;
          const ny = dy / dist;
          const overlap = (minD - dist) / 2;
          a.x -= nx * overlap; a.y -= ny * overlap;
          b.x += nx * overlap; b.y += ny * overlap;

          // Proper 2D equal-mass elastic impulse along collision normal
          const rvx = b.vx - a.vx;
          const rvy = b.vy - a.vy;
          const velAlongNormal = rvx * nx + rvy * ny;
          if (velAlongNormal < 0) {
            a.vx += velAlongNormal * nx;
            a.vy += velAlongNormal * ny;
            b.vx -= velAlongNormal * nx;
            b.vy -= velAlongNormal * ny;
          }

          if (a.cooldown <= 0 && b.cooldown <= 0) {
            a.cooldown = 0.2;
            b.cooldown = 0.2;
            trTotalCollisions += 1;
            const isAB = (a.type === 'A' && b.type === 'B') || (a.type === 'B' && b.type === 'A');
            const mx = (a.x + b.x) / 2;
            const my = (a.y + b.y) / 2;
            if (isAB && Math.random() < reactProb) {
              a.type = 'C';
              b.type = 'C';
              trEffCollisions += 1;
              trFlashes.push({ x: mx, y: my, r: 8, alpha: 0.95, eff: true });
            } else {
              trFlashes.push({ x: mx, y: my, r: 6, alpha: 0.5, eff: false });
            }
          }
        }
      }
    }

    trFlashes = trFlashes.filter((f) => {
      f.r += dt * 48;
      f.alpha -= dt * 2.2;
      return f.alpha > 0.05;
    });

    const pct = Math.round((trParticles.filter((p) => p.type === 'C').length / 36) * 100);
    if (trHistory.length === 0 || trElapsed - trHistory[trHistory.length - 1].t >= 0.25) {
      trHistory.push({ t: trElapsed, pct });
    }

    drawTempRateCanvas();
    drawTempRateGraph();
    updateTempRateUI();

    if (pct >= 100 || trElapsed >= 20) {
      trRunning = false;
      trRaf = null;
      playTone('complete');
      updateTempRateUI();
      return;
    }
    trRaf = requestAnimationFrame(stepTempRate);
  }

  function initTempRate() {
    resetTempRateParticles();
    updateTempRateUI();
    drawTempRateCanvas();
    drawTempRateGraph();

    const slider = document.getElementById('tr-temp-slider');
    const syncPresets = () => {
      document.querySelectorAll('.tr-preset-btn').forEach((b) => {
        b.classList.toggle('active', parseInt(b.dataset.temp, 10) === trTempC);
      });
    };

    slider?.addEventListener('input', (e) => {
      trTempC = parseInt(e.target.value, 10) || 25;
      rescaleTempRateSpeeds();
      syncPresets();
      updateTempRateUI();
      drawTempRateCanvas();
    });

    document.querySelectorAll('.tr-preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        trTempC = parseInt(btn.dataset.temp, 10) || 25;
        if (slider) slider.value = String(trTempC);
        rescaleTempRateSpeeds();
        syncPresets();
        playTone('click');
        updateTempRateUI();
        drawTempRateCanvas();
      });
    });

    document.getElementById('tr-ref-toggle')?.addEventListener('click', () => {
      trShowRef = !trShowRef;
      playTone('click');
      updateTempRateUI();
      drawTempRateGraph();
    });

    document.getElementById('tr-play-btn')?.addEventListener('click', () => {
      if (trElapsed >= 20 || trParticles.every((p) => p.type === 'C')) {
        resetTempRateParticles();
      }
      trRunning = !trRunning;
      trLastTs = 0;
      playTone('click');
      updateTempRateUI();
      if (trRunning && !trRaf) trRaf = requestAnimationFrame(stepTempRate);
    });

    document.getElementById('tr-reset-btn')?.addEventListener('click', () => {
      trRunning = false;
      trLastTs = 0;
      if (trRaf) { cancelAnimationFrame(trRaf); trRaf = null; }
      resetTempRateParticles();
      playTone('click');
      updateTempRateUI();
      drawTempRateCanvas();
      drawTempRateGraph();
    });
  }

  /* =========================================================
     EXPERIMENT 10: FACTORS AFFECTING REACTION RATE
     ========================================================= */
  let rfConc = 1.0;
  let rfSurface = 'chunk'; // chunk | crushed | powder
  let rfTempC = 25;
  let rfCatalyst = false;
  let rfGraphMode = 'rate'; // rate | ea
  let rfFocus = 'conc'; // conc | surface | temp | catalyst
  let rfRunning = false;
  let rfElapsed = 0;
  let rfBubbles = [];
  let rfLastTs = 0;
  let rfRaf = null;
  const RF_MAX_VOL = 60; // mL CO2
  const RF_BASE_K = 0.125;

  function rfCalcRateMultiplier() {
    const concF = rfConc / 1.0;
    const surfF = rfSurface === 'powder' ? 3.0 : rfSurface === 'crushed' ? 1.75 : 1.0;
    const tempF = Math.pow(2, (rfTempC - 25) / 15);
    const catF = rfCatalyst ? 2.1 : 1.0;
    return concF * surfF * tempF * catF;
  }

  function rfVolAt(sec, mult) {
    return RF_MAX_VOL * (1 - Math.exp(-RF_BASE_K * mult * sec));
  }

  function updateRateFactorsUI() {
    const mult = rfCalcRateMultiplier();
    const vol = rfVolAt(rfElapsed, mult);
    const endTime = Math.min(99, 3.0 / (RF_BASE_K * mult));
    const eaVal = rfCatalyst ? 42 : 68;

    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setTxt('rf-conc-disp', `${rfConc.toFixed(1)} M`);
    setTxt('rf-temp-disp', `${rfTempC} °C`);
    setTxt('rf-rate-val', `${mult.toFixed(1)}×`);
    setTxt('rf-vol-val', `${vol.toFixed(1)} mL`);
    setTxt('rf-end-val', `${endTime.toFixed(1)} s`);
    setTxt('rf-ea-val', `${eaVal} kJ`);

    const catBtn = document.getElementById('rf-cat-btn');
    if (catBtn) {
      catBtn.textContent = rfCatalyst ? t('rf_cat_on') : t('rf_cat_off');
      catBtn.classList.toggle('active-toggle', rfCatalyst);
      catBtn.setAttribute('aria-pressed', String(rfCatalyst));
    }

    const startBtn = document.getElementById('rf-start-btn');
    if (startBtn) startBtn.textContent = rfRunning ? t('btn_pause_sim') : t('btn_start_rx');

    const expEl = document.getElementById('rf-explanation');
    if (expEl) {
      const msgs = {
        conc: {
          fa: `افزایش غلظت HCl (الان ${rfConc.toFixed(1)} M) شمار یون‌های H⁺ در واحد حجم را بالا می‌برد و برخوردهای مؤثر بیشتری با سطح CaCO₃ ایجاد می‌کند.`,
          en: `Raising HCl concentration (${rfConc.toFixed(1)} M) packs more H⁺ ions per unit volume, increasing collision frequency at the CaCO₃ surface.`
        },
        surface: {
          fa: 'پودر کردن جامد سطح تماس در دسترس برای برخورد اسید را به‌شدت افزایش می‌دهد بدون آنکه مقدار نهایی گاز CO₂ عوض شود.',
          en: 'Crushing or powdering CaCO₃ drastically increases exposed surface area for collisions without changing total CO₂ yield.'
        },
        temp: {
          fa: `در دمای ${rfTempC}°C ذرات پرانرژی‌تر و سریع‌تر حرکت می‌کنند و درصد برخوردهایی که از انرژی فعال‌سازی عبور می‌کنند رشد می‌کند.`,
          en: `At ${rfTempC}°C particles move faster with greater kinetic energy, increasing both collision rate and the fraction clearing Ea.`
        },
        catalyst: {
          fa: rfCatalyst
            ? 'کاتالیزور فعال است: مسیر جایگزینی با انرژی فعال‌سازی پایین‌تر (42 kJ به‌جای 68 kJ) فراهم شده و سرعت واکنش بیشتر شده است.'
            : 'با فعال کردن کاتالیزور و تغییر تب به «نمودار انرژی (Ea)»، کاهش ارتفاع سد انرژی را مشاهده کنید.',
          en: rfCatalyst
            ? 'Catalyst active: an alternate pathway lowers activation energy (42 kJ vs 68 kJ), accelerating the reaction.'
            : 'Toggle the catalyst on and switch to Energy Profile (Ea) to visualize the lowered activation barrier.'
        }
      };
      expEl.textContent = msgs[rfFocus][state.lang === 'fa' ? 'fa' : 'en'];
    }

    const eduRes = document.getElementById('rf-edu-result');
    if (eduRes) {
      eduRes.textContent = state.lang === 'fa'
        ? `سرعت نسبی فعلی ${mult.toFixed(1)} برابر حالت پایه است؛ زمان تخمینی اتمام: ${endTime.toFixed(1)} ثانیه (حجم نهایی ثابت: 60 mL).`
        : `Current relative rate is ${mult.toFixed(1)}× baseline; estimated completion: ${endTime.toFixed(1)} s (final yield stays 60 mL).`;
    }
  }

  function drawRateFactorsCanvas() {
    const canvas = document.getElementById('rf-canvas');
    if (!canvas) return;
    const W = 640;
    const H = 270;
    const ctx = setupHiDpiCanvas(canvas, W, H);
    ctx.fillStyle = '#090c10';
    ctx.fillRect(0, 0, W, H);

    // Beaker / flask on left
    const fx = 90;
    const fy = 82;
    const fw = 152;
    const fh = 156;
    const liqY = fy + 58;

    // Acid tint opacity scales with concentration
    const acidAlpha = 0.16 + ((rfConc - 0.5) / 2.5) * 0.34;
    ctx.fillStyle = `rgba(56, 189, 248, ${acidAlpha.toFixed(2)})`;
    ctx.fillRect(fx + 4, liqY, fw - 8, fy + fh - liqY - 4);

    // Solid CaCO3 shapes
    ctx.fillStyle = '#cbd5e1';
    if (rfSurface === 'chunk') {
      ctx.beginPath();
      drawRoundRect(ctx, fx + 44, fy + fh - 40, 64, 30, 6);
      ctx.fill();
    } else if (rfSurface === 'crushed') {
      [26, 52, 76, 102, 42, 86].forEach((ox, idx) => {
        ctx.beginPath();
        drawRoundRect(ctx, fx + ox, fy + fh - (idx >= 4 ? 32 : 20), 18, 12, 3);
        ctx.fill();
      });
    } else {
      for (let i = 0; i < 28; i++) {
        ctx.beginPath();
        ctx.arc(fx + 22 + ((i * 19) % 108), fy + fh - 10 - (i % 3) * 6, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Catalyst shimmer particles
    if (rfCatalyst) {
      ctx.fillStyle = '#a78bfa';
      for (let i = 0; i < 10; i++) {
        ctx.beginPath();
        ctx.arc(fx + 20 + i * 12, liqY + 34 + Math.sin(Date.now() * 0.004 + i) * 14, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Bubbles
    rfBubbles.forEach((b) => {
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(226, 232, 240, 0.72)';
      ctx.fill();
    });

    // Flask outline & stopper
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    ctx.lineTo(fx, fy + fh - 10);
    ctx.quadraticCurveTo(fx, fy + fh, fx + 10, fy + fh);
    ctx.lineTo(fx + fw - 10, fy + fh);
    ctx.quadraticCurveTo(fx + fw, fy + fh, fx + fw, fy + fh - 10);
    ctx.lineTo(fx + fw, fy);
    ctx.stroke();

    ctx.fillStyle = '#334155';
    ctx.fillRect(fx - 2, fy - 12, fw + 4, 16);

    // Delivery tube to gas syringe
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(fx + fw / 2, fy - 12);
    ctx.lineTo(fx + fw / 2, 42);
    ctx.lineTo(352, 42);
    ctx.lineTo(352, 134);
    ctx.stroke();

    // Gas Syringe on right
    const sx = 352;
    const sy = 104;
    const sw = 224;
    const sh = 60;
    const vol = rfVolAt(rfElapsed, rfCalcRateMultiplier());
    const fillW = Math.max(0, (vol / RF_MAX_VOL) * (sw - 26));

    ctx.fillStyle = 'rgba(52, 211, 153, 0.22)';
    ctx.fillRect(sx, sy + 2, fillW, sh - 4);

    // Syringe plunger
    ctx.fillStyle = '#64748b';
    ctx.fillRect(sx + fillW, sy + 4, 10, sh - 8);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(sx + fillW + 10, sy + sh / 2 - 4, 34, 8);
    ctx.fillRect(sx + fillW + 44, sy + 14, 7, sh - 28);

    // Barrel
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.strokeRect(sx, sy, sw, sh);

    // Tick marks
    ctx.fillStyle = '#8492a6';
    ctx.font = '500 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    [0, 20, 40, 60].forEach((m) => {
      const tx = sx + (m / RF_MAX_VOL) * (sw - 26);
      ctx.beginPath();
      ctx.moveTo(tx, sy + sh);
      ctx.lineTo(tx, sy + sh + 6);
      ctx.stroke();
      ctx.fillText(`${m}mL`, tx, sy + sh + 18);
    });

    ctx.fillStyle = '#eef2f6';
    ctx.font = '700 13px "JetBrains Mono", monospace';
    ctx.fillText(`CO₂: ${vol.toFixed(1)} mL`, sx + sw / 2, sy - 14);
  }

  function drawRateFactorsGraph() {
    const canvas = document.getElementById('rf-graph-canvas');
    if (!canvas) return;
    const W = 640;
    const H = 205;
    const ctx = setupHiDpiCanvas(canvas, W, H);
    ctx.fillStyle = '#090c10';
    ctx.fillRect(0, 0, W, H);

    const padL = 56;
    const padR = 24;
    const padT = 22;
    const padB = 34;
    const gw = W - padL - padR;
    const gh = H - padT - padB;

    // Axes
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + gh);
    ctx.lineTo(padL + gw, padT + gh);
    ctx.stroke();

    if (rfGraphMode === 'rate') {
      const maxT = 26;
      const mult = rfCalcRateMultiplier();

      ctx.fillStyle = '#8492a6';
      ctx.font = '500 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      [0, 30, 60].forEach((m) => {
        const y = padT + gh - (m / RF_MAX_VOL) * gh;
        ctx.fillText(`${m} mL`, padL - 7, y + 3);
        ctx.strokeStyle = 'rgba(148,163,184,0.1)';
        ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(padL + gw, y); ctx.stroke();
      });
      ctx.direction = state.lang === 'fa' ? 'rtl' : 'ltr';
      ctx.textAlign = 'center';
      ctx.fillText(state.lang === 'fa' ? 'زمان (s)' : 'Time (s)', padL + gw / 2, H - 8);
      ctx.direction = 'ltr';

      // Baseline dashed curve
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.72)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= 50; i++) {
        const sec = (i / 50) * maxT;
        const x = padL + (sec / maxT) * gw;
        const y = padT + gh - (rfVolAt(sec, 1.0) / RF_MAX_VOL) * gh;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

      // Current solid curve
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const sec = (i / 60) * maxT;
        const x = padL + (sec / maxT) * gw;
        const y = padT + gh - (rfVolAt(sec, mult) / RF_MAX_VOL) * gh;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Current progress dot
      const dotX = padL + Math.min(1, rfElapsed / maxT) * gw;
      const dotY = padT + gh - (rfVolAt(rfElapsed, mult) / RF_MAX_VOL) * gh;
      ctx.beginPath();
      ctx.arc(dotX, dotY, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = '#34d399';
      ctx.fill();

      // Legend placed cleanly in bottom-right away from the plateau curve
      const baseLbl = state.lang === 'fa' ? '--- پایه (1.0×)' : '--- Baseline (1.0×)';
      const curLbl = state.lang === 'fa' ? `— فعلی (${mult.toFixed(1)}×)` : `— Current (${mult.toFixed(1)}×)`;
      ctx.font = '600 10px sans-serif';
      const legW = Math.max(ctx.measureText(baseLbl).width, ctx.measureText(curLbl).width) + 16;
      const legX = padL + gw - legW - 4;
      const legY = padT + gh - 40;
      ctx.fillStyle = 'rgba(9, 12, 16, 0.88)';
      ctx.fillRect(legX, legY, legW, 34);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
      ctx.lineWidth = 1;
      ctx.strokeRect(legX, legY, legW, 34);
      ctx.direction = state.lang === 'fa' ? 'rtl' : 'ltr';
      ctx.textAlign = 'right';
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(baseLbl, legX + legW - 8, legY + 13);
      ctx.fillStyle = '#38bdf8';
      ctx.fillText(curLbl, legX + legW - 8, legY + 27);
      ctx.direction = 'ltr';
    } else {
      // Activation Energy (Ea) Profile
      const rY = 122;
      const pY = 148;
      const peakNoCat = 34;
      const peakCat = 82;

      const drawPath = (peakY, color, dashed) => {
        ctx.save();
        if (dashed) ctx.setLineDash([5, 4]);
        ctx.strokeStyle = color;
        ctx.lineWidth = dashed ? 2 : 3;
        ctx.beginPath();
        ctx.moveTo(padL + 16, rY);
        ctx.lineTo(padL + 120, rY);
        ctx.bezierCurveTo(padL + 190, rY, padL + 215, peakY, padL + gw / 2, peakY);
        ctx.bezierCurveTo(padL + gw - 215, peakY, padL + gw - 190, pY, padL + gw - 120, pY);
        ctx.lineTo(padL + gw - 16, pY);
        ctx.stroke();
        ctx.restore();
      };

      drawPath(peakNoCat, rfCatalyst ? 'rgba(148,163,184,0.62)' : '#fbbf24', rfCatalyst);
      if (rfCatalyst) drawPath(peakCat, '#a78bfa', false);

      ctx.fillStyle = '#fbbf24';
      ctx.font = '700 11px sans-serif';
      ctx.direction = state.lang === 'fa' ? 'rtl' : 'ltr';
      ctx.textAlign = 'center';
      ctx.fillText(
        state.lang === 'fa' ? 'Ea (بدون کاتالیزور) = 68 kJ' : 'Ea (No Catalyst) = 68 kJ',
        padL + gw / 2,
        peakNoCat - 8
      );
      if (rfCatalyst) {
        ctx.fillStyle = '#a78bfa';
        ctx.fillText(
          state.lang === 'fa' ? 'Ea (با کاتالیزور) = 42 kJ' : 'Ea (Catalyzed) = 42 kJ',
          padL + gw / 2,
          peakCat + 18
        );
      }

      ctx.fillStyle = '#8492a6';
      ctx.fillText(state.lang === 'fa' ? 'پیشرفت واکنش' : 'Reaction Coordinate →', padL + gw / 2, H - 8);
      ctx.textAlign = 'left';
      ctx.fillText(state.lang === 'fa' ? 'واکنش‌دهنده' : 'Reactants', padL + 22, rY - 8);
      ctx.textAlign = 'right';
      ctx.fillText(state.lang === 'fa' ? 'فرآورده' : 'Products', padL + gw - 22, pY - 8);
      ctx.direction = 'ltr';
    }
  }

  function stepRateFactors(ts) {
    if (!rfRunning) { rfRaf = null; return; }
    if (!rfLastTs) rfLastTs = ts;
    const dt = Math.min(0.05, (ts - rfLastTs) / 1000);
    rfLastTs = ts;
    const mult = rfCalcRateMultiplier();
    rfElapsed = Math.min(26, rfElapsed + dt);

    const spawnCount = Math.min(4, Math.ceil(mult * 0.7));
    if (rfVolAt(rfElapsed, mult) < RF_MAX_VOL - 0.8 && Math.random() < 0.72) {
      for (let i = 0; i < spawnCount; i++) {
        rfBubbles.push({
          x: 112 + Math.random() * 108,
          y: 222,
          r: 2 + Math.random() * 2.5,
          vy: 45 + Math.random() * 45 + mult * 8
        });
      }
    }
    rfBubbles = rfBubbles.filter((b) => {
      b.y -= b.vy * dt;
      return b.y > 144;
    });

    updateRateFactorsUI();
    drawRateFactorsCanvas();
    drawRateFactorsGraph();

    if (rfVolAt(rfElapsed, mult) >= RF_MAX_VOL - 0.25 || rfElapsed >= 26) {
      rfRunning = false;
      rfRaf = null;
      playTone('complete');
      updateRateFactorsUI();
      return;
    }
    rfRaf = requestAnimationFrame(stepRateFactors);
  }

  function initRateFactors() {
    updateRateFactorsUI();
    drawRateFactorsCanvas();
    drawRateFactorsGraph();

    document.getElementById('rf-conc-slider')?.addEventListener('input', (e) => {
      rfConc = parseFloat(e.target.value) || 1.0;
      rfFocus = 'conc';
      syncRfFocus();
      updateRateFactorsUI();
      drawRateFactorsCanvas();
      drawRateFactorsGraph();
    });

    document.getElementById('rf-temp-slider')?.addEventListener('input', (e) => {
      rfTempC = parseInt(e.target.value, 10) || 25;
      rfFocus = 'temp';
      syncRfFocus();
      updateRateFactorsUI();
      drawRateFactorsGraph();
    });

    document.querySelectorAll('[data-rf-surface]').forEach((btn) => {
      btn.addEventListener('click', () => {
        rfSurface = btn.dataset.rfSurface;
        rfFocus = 'surface';
        document.querySelectorAll('[data-rf-surface]').forEach((b) => b.classList.toggle('active', b === btn));
        syncRfFocus();
        playTone('click');
        updateRateFactorsUI();
        drawRateFactorsCanvas();
        drawRateFactorsGraph();
      });
    });

    document.getElementById('rf-cat-btn')?.addEventListener('click', () => {
      rfCatalyst = !rfCatalyst;
      rfFocus = 'catalyst';
      syncRfFocus();
      playTone('click');
      updateRateFactorsUI();
      drawRateFactorsCanvas();
      drawRateFactorsGraph();
    });

    document.querySelectorAll('[data-rf-gmode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        rfGraphMode = btn.dataset.rfGmode;
        document.querySelectorAll('[data-rf-gmode]').forEach((b) => b.classList.toggle('active', b === btn));
        playTone('click');
        drawRateFactorsGraph();
      });
    });

    const syncRfFocus = () => {
      document.querySelectorAll('.rf-focus-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.rfFocus === rfFocus);
      });
    };
    document.querySelectorAll('.rf-focus-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        rfFocus = btn.dataset.rfFocus;
        syncRfFocus();
        playTone('click');
        updateRateFactorsUI();
      });
    });

    document.getElementById('rf-start-btn')?.addEventListener('click', () => {
      if (rfElapsed >= 25.5 || rfVolAt(rfElapsed, rfCalcRateMultiplier()) >= RF_MAX_VOL - 0.3) {
        rfElapsed = 0;
        rfBubbles = [];
      }
      rfRunning = !rfRunning;
      rfLastTs = 0;
      playTone('click');
      updateRateFactorsUI();
      if (rfRunning && !rfRaf) rfRaf = requestAnimationFrame(stepRateFactors);
    });

    document.getElementById('rf-reset-btn')?.addEventListener('click', () => {
      rfRunning = false;
      rfLastTs = 0;
      if (rfRaf) { cancelAnimationFrame(rfRaf); rfRaf = null; }
      rfElapsed = 0;
      rfBubbles = [];
      rfConc = 1.0;
      rfSurface = 'chunk';
      rfTempC = 25;
      rfCatalyst = false;
      const cSl = document.getElementById('rf-conc-slider');
      const tSl = document.getElementById('rf-temp-slider');
      if (cSl) cSl.value = '1.0';
      if (tSl) tSl.value = '25';
      document.querySelectorAll('[data-rf-surface]').forEach((b) => b.classList.toggle('active', b.dataset.rfSurface === 'chunk'));
      playTone('click');
      updateRateFactorsUI();
      drawRateFactorsCanvas();
      drawRateFactorsGraph();
    });
  }

  /* ---------------------------------------------------------
     LANGUAGE SWITCH HANDLER
     --------------------------------------------------------- */
  function applyLanguage() {
    updateLangUI();
    updateSoundUI();
    updateTopStatusLabel();

    renderAcidBaseView();
    refreshElementCombinerLang();
    updateReactionTextUI();
    drawReactionFrame();
    updateElectrolysisUI();
    drawElectrolysisFrame();
    updateMoleculeControlLabels();
    selectMolecule(molSelected, false);
    updateFlameUI();
    if (currentView === 'flame-test') drawFlameFrame(0);

    renderEqbPresetList();
    renderEquationBalancer();
    renderEeReactionList();
    updateEndoExoUI();
    drawEndoExoFrame();
    updateTempRateUI();
    drawTempRateCanvas();
    drawTempRateGraph();
    updateRateFactorsUI();
    drawRateFactorsCanvas();
    drawRateFactorsGraph();

    if (activeModalKey) {
      openModal(activeModalKey);
    }
  }

  /* ---------------------------------------------------------
     GLOBAL INITIALIZATION
     --------------------------------------------------------- */
  function initApp() {
    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        playTone('click');
        navigateTo(el.dataset.nav);
      });
    });

    document.querySelectorAll('.experiment-card[data-experiment]').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('button, a, [data-nav]')) return;
        playTone('click');
        navigateTo(card.dataset.experiment);
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (e.target.closest('button, a')) return;
          e.preventDefault();
          playTone('click');
          navigateTo(card.dataset.experiment);
        }
      });
    });

    document.getElementById('mobile-menu-btn')?.addEventListener('click', openMobileDrawer);
    document.getElementById('sidebar-close-btn')?.addEventListener('click', closeMobileDrawer);
    document.getElementById('sidebar-backdrop')?.addEventListener('click', closeMobileDrawer);

    document.querySelectorAll('.lang-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lang = state.lang === 'fa' ? 'en' : 'fa';
        playTone('click');
        applyLanguage();
      });
    });

    document.querySelectorAll('.sound-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.soundEnabled = !state.soundEnabled;
        updateSoundUI();
        if (state.soundEnabled) playTone('click');
      });
    });

    document.querySelectorAll('.deep-dive-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        playTone('click');
        openModal(btn.dataset.exp);
      });
    });

    document.getElementById('open-guide-btn')?.addEventListener('click', () => {
      playTone('click');
      openModal('guide');
    });

    document.getElementById('modal-close-btn')?.addEventListener('click', closeModal);
    document.getElementById('modal-ok-btn')?.addEventListener('click', closeModal);
    document.getElementById('lab-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'lab-modal') closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
        closeMobileDrawer();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860) {
        closeMobileDrawer();
      } else {
        const sb = document.getElementById('lab-sidebar');
        if (sb && !sb.classList.contains('open')) {
          sb.setAttribute('aria-hidden', 'true');
        }
      }
    });

    initAcidBase();
    initElementCombiner();
    initReactionObserver();
    initWaterElectrolysis();
    initMoleculeBuilder();
    initFlameTest();
    initEquationBalancer();
    initEndoExo();
    initTempRate();
    initRateFactors();

    applyLanguage();
    navigateTo('dashboard');
  }

  document.addEventListener('DOMContentLoaded', initApp);
})();
