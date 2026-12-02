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
    'flame-test'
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
      exp2_full_title: 'ترکیب‌کننده عناصر و جدول تناوبی',
      exp2_ptable_label: 'جدول تناوبی تعاملی (ساده‌شده)',
      fam_nonmetal: 'نافلز واکنش‌پذیر',
      fam_alkali: 'فلز قلیایی',
      fam_alkaline: 'قلیایی خاکی',
      fam_metalloid: 'شبه‌فلز',
      fam_halogen: 'هالوژن',
      fam_noble: 'گاز نجیب',
      fam_transition: 'فلز واسطه / سایر',
      exp2_chamber_title: 'محفظه ترکیب عناصر',
      btn_clear_sel: 'پاک کردن انتخاب',
      exp2_chamber_hint: '۲ تا ۴ عنصر را انتخاب کنید تا بلافاصله نام و فرمول ترکیب ساخته شود.',
      exp2_empty_slots: 'روی خانه‌های جدول بالا کلیک کنید تا عناصر ترکیب شوند.',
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
      aria_close_modal: 'بستن پنجره'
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
      exp2_full_title: 'Element Combiner & Periodic Table',
      exp2_ptable_label: 'Interactive Simplified Periodic Table',
      fam_nonmetal: 'Reactive Nonmetal',
      fam_alkali: 'Alkali Metal',
      fam_alkaline: 'Alkaline Earth',
      fam_metalloid: 'Metalloid',
      fam_halogen: 'Halogen',
      fam_noble: 'Noble Gas',
      fam_transition: 'Transition / Other Metal',
      exp2_chamber_title: 'Element Synthesis Chamber',
      btn_clear_sel: 'Clear Selection',
      exp2_chamber_hint: 'Click 2–4 elements to immediately build their chemical name and formula.',
      exp2_empty_slots: 'Click elements on the periodic table above to combine them.',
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
      aria_close_modal: 'Close modal'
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
      'flame-test': 'exp_name_flame_test'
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

  function navigateTo(viewId) {
    if (viewId !== 'dashboard' && !EXPERIMENT_IDS.includes(viewId)) {
      viewId = 'dashboard';
    }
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
  }

  function openMobileDrawer() {
    const sidebar = document.getElementById('lab-sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const menuBtn = document.getElementById('mobile-menu-btn');
    if (sidebar) sidebar.classList.add('open');
    if (backdrop) backdrop.hidden = false;
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('drawer-open');
  }

  function closeMobileDrawer() {
    const sidebar = document.getElementById('lab-sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const menuBtn = document.getElementById('mobile-menu-btn');
    if (sidebar) sidebar.classList.remove('open');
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
    { z: 13, sym: 'Al', mass: '26.982', row: 3, col: 13, fam: 'transition', role: 'metal', ox: 3, color: '#64748b',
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
  let ecDimMode = '2d';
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

  function drawEcCompound3D() {
    const canvas = document.getElementById('ec-compound-3d-canvas');
    if (!canvas || !ec3dModel) return;
    const w = 320;
    const h = 175;
    const ctx = setupHiDpiCanvas(canvas, w, h);
    ctx.clearRect(0, 0, w, h);

    // Subtle reference orbit ring
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.1)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(w / 2, h / 2, 110, 30, 0, 0, Math.PI * 2);
    ctx.stroke();

    const scale = ec3dModel.atoms.length > 6 ? 44 : 52;
    const fov = 360;
    const projected = ec3dModel.atoms.map((a, idx) => {
      const r = rotatePoint(a, ec3dRotX, ec3dRotY);
      const perspective = fov / (fov + r.z * 70);
      return {
        idx,
        el: a.el,
        customColor: a.customColor,
        x: w / 2 + r.x * scale * perspective,
        y: h / 2 + r.y * scale * perspective,
        z: r.z,
        scale: perspective
      };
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
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        const drawRod = (ox, oy) => {
          ctx.save();
          if (ionic) {
            ctx.setLineDash([4, 4]);
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.75)';
            ctx.lineWidth = 2.4;
          } else {
            const grad = ctx.createLinearGradient(p1.x + ox, p1.y + oy, p2.x + ox, p2.y + oy);
            grad.addColorStop(0, '#94a3b8');
            grad.addColorStop(0.5, '#cbd5e1');
            grad.addColorStop(1, '#64748b');
            ctx.strokeStyle = grad;
            ctx.lineWidth = Math.max(2.5, 5.2 * ((p1.scale + p2.scale) / 2));
          }
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(p1.x + ox, p1.y + oy);
          ctx.lineTo(p2.x + ox, p2.y + oy);
          ctx.stroke();
          ctx.restore();
        };
        if (order === 2) {
          drawRod(nx * 3.5, ny * 3.5);
          drawRod(-nx * 3.5, -ny * 3.5);
        } else {
          drawRod(0, 0);
        }
      } else {
        const { p } = item;
        const elObj = ELEMENTS.find((e) => e.sym === p.el);
        const baseColor = p.customColor || (elObj && elObj.color) || '#38bdf8';
        const baseR = p.el === 'H' ? 12 : ec3dModel.atoms.length > 6 ? 14 : 17;
        const radius = baseR * p.scale;

        const grad = ctx.createRadialGradient(
          p.x - radius * 0.32, p.y - radius * 0.32, radius * 0.12,
          p.x, p.y, radius
        );
        grad.addColorStop(0, lightenHex(baseColor, 0.52));
        grad.addColorStop(0.58, baseColor);
        grad.addColorStop(1, darkenHex(baseColor, 0.38));

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();

        const lightColors = ['#e2e8f0', '#22d3ee', '#eab308', '#f59e0b'];
        ctx.fillStyle = lightColors.includes(baseColor) ? '#0f172a' : '#ffffff';
        ctx.font = `700 ${Math.max(9, Math.round(radius * 0.68))}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.el, p.x, p.y);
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

  function inspectElement(el) {
    ecInspectedElement = el;
    const loc = el[state.lang] || el.fa;
    document.getElementById('el-insp-num').textContent = String(el.z);
    document.getElementById('el-insp-sym').textContent = el.sym;
    document.getElementById('el-insp-mass').textContent = el.mass;
    document.getElementById('el-insp-name').textContent = loc.name;
    const oxDisplay = el.ox === 0 ? '0' : el.ox > 0 ? `+${el.ox}` : `${el.ox}`;
    document.getElementById('el-insp-meta').textContent =
      state.lang === 'fa'
        ? `عدد اتمی: ${el.z} · جرم: ${el.mass} u · ظرفیت: ${oxDisplay} · ${loc.famLabel}`
        : `Atomic No: ${el.z} · Mass: ${el.mass} u · Valence: ${oxDisplay} · ${loc.famLabel}`;
    document.getElementById('el-insp-desc').textContent = loc.desc;
  }

  function renderEmptyCompoundState() {
    ecCurrentMode = { type: 'empty', key: null, data: null };
    document.querySelectorAll('.preset-chip').forEach((chip) => chip.classList.remove('active'));

    const titleEl = document.getElementById('ec-compound-title');
    const formulaEl = document.getElementById('ec-compound-formula');
    const badgeEl = document.getElementById('ec-compound-badge');
    const svgWrap = document.getElementById('ec-compound-svg-wrap');
    const explainEl = document.getElementById('ec-compound-explanation');
    const eduRes = document.getElementById('ec-edu-result');

    if (titleEl) titleEl.textContent = t('ec_empty_title');
    if (formulaEl) formulaEl.textContent = '';
    if (badgeEl) {
      badgeEl.textContent = t('ec_empty_badge');
      badgeEl.className = 'compound-status';
    }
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
    if (explainEl) explainEl.textContent = t('ec_empty_explain');
    if (eduRes) eduRes.textContent = t('exp2_edu_idle');
    refreshEc3dIfVisible();
  }

  function renderSelectedSlots() {
    const container = document.getElementById('ec-selected-slots');
    if (!container) return;
    container.innerHTML = '';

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

    document.getElementById('ec-compound-title').textContent = loc.name;
    const formulaEl = document.getElementById('ec-compound-formula');
    if (formulaEl) formulaEl.textContent = comp.formula;

    const badge = document.getElementById('ec-compound-badge');
    badge.textContent = state.lang === 'fa' ? `پایدار · ${loc.bondType}` : `Stable · ${loc.bondType}`;
    badge.className = 'compound-status known';

    const isIonic = comp.elements.some((s) => {
      const el = ELEMENTS.find((e) => e.sym === s);
      return el && el.role === 'metal';
    });
    const svgInner = comp.svg || buildAutoCompoundSvg(comp.elements, isIonic);

    document.getElementById('ec-compound-svg-wrap').innerHTML = `<svg viewBox="0 0 280 150" width="280" height="150" role="img" aria-label="${loc.name}">${svgInner}</svg>`;
    document.getElementById('ec-compound-explanation').textContent = loc.explanation;
    document.getElementById('ec-edu-result').textContent =
      countProgress
        ? (state.lang === 'fa'
            ? `ترکیب ${loc.name} (${comp.formula}) با پیوند ${loc.bondType} ساخته شد.`
            : `Formed ${loc.name} (${comp.formula}) via ${loc.bondType.toLowerCase()} bonding.`)
        : t('exp2_edu_idle');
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
    H: { fa: 'هیدرید', en: 'hydride', enCap: 'Hydride' }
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
      const orderPriority = ['H', 'C', 'P', 'N', 'S', 'I', 'Br', 'Cl', 'O', 'F'];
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

    document.getElementById('ec-compound-title').textContent = loc.name;
    const formulaEl = document.getElementById('ec-compound-formula');
    if (formulaEl) formulaEl.textContent = dyn.formula;

    const badge = document.getElementById('ec-compound-badge');
    badge.textContent = state.lang === 'fa' ? `${dyn.isAlloy ? 'آلیاژ' : 'پایدار'} · ${loc.bondType}` : `${dyn.isAlloy ? 'Alloy' : 'Stable'} · ${loc.bondType}`;
    badge.className = 'compound-status known';

    const svgInner = buildAutoCompoundSvg(dyn.elements, dyn.isIonic);
    document.getElementById('ec-compound-svg-wrap').innerHTML = `<svg viewBox="0 0 280 150" width="280" height="150" role="img" aria-label="${loc.name}">${svgInner}</svg>`;
    document.getElementById('ec-compound-explanation').textContent = loc.explanation;
    document.getElementById('ec-edu-result').textContent =
      countProgress
        ? (state.lang === 'fa'
            ? `ترکیب ${loc.name} (${dyn.formula}) ساخته شد.`
            : `Synthesized ${loc.name} (${dyn.formula}).`)
        : t('exp2_edu_idle');
    refreshEc3dIfVisible();
  }

  function renderHypotheticalResult(countProgress = true) {
    ecCurrentMode = { type: 'hypothetical', key: null, data: { elements: [...ecSelectedSymbols] } };
    document.querySelectorAll('.preset-chip').forEach((chip) => chip.classList.remove('active'));

    const selectedObjs = ecSelectedSymbols.map((s) => ELEMENTS.find((e) => e.sym === s)).filter(Boolean);
    const hasNoble = selectedObjs.some((e) => e.fam === 'noble');

    const formulaEl = document.getElementById('ec-compound-formula');
    if (formulaEl) formulaEl.textContent = '';

    const badge = document.getElementById('ec-compound-badge');
    badge.className = 'compound-status hypothetical';

    let reason = '';
    if (ecSelectedSymbols.length === 1) {
      const elLoc = selectedObjs[0][state.lang] || selectedObjs[0].fa;
      document.getElementById('ec-compound-title').textContent = `${elLoc.name} (${selectedObjs[0].sym})`;
      badge.textContent = state.lang === 'fa' ? 'تک‌عنصر خالص' : 'Single Element';
      reason =
        state.lang === 'fa'
          ? `${elLoc.name} انتخاب شد؛ برای ساخت ترکیب یا آلیاژ، دست‌کم یک عنصر دیگر از جدول اضافه کنید.`
          : `${elLoc.name} selected; pick at least one more element from the periodic table to form a compound.`;
    } else if (hasNoble) {
      document.getElementById('ec-compound-title').textContent = ecSelectedSymbols.join(' + ');
      badge.textContent = state.lang === 'fa' ? 'بی‌اثر / بدون واکنش' : 'Inert / No Reaction';
      reason =
        state.lang === 'fa'
          ? 'گازهای نجیب (He، Ne، Ar) لایه ظرفیت کامل دارند و در شرایط عادی ترکیب شیمیایی نمی‌سازند.'
          : 'Noble gases (He, Ne, Ar) have full outer shells and do not form compounds under standard conditions.';
    } else {
      document.getElementById('ec-compound-title').textContent = ecSelectedSymbols.join(' + ');
      badge.textContent = state.lang === 'fa' ? 'ترکیب تعریف‌نشده' : 'Unpaired Set';
      reason =
        state.lang === 'fa'
          ? `این ترکیب چندعنصری (${ecSelectedSymbols.join('، ')}) فرمول پایدار ثابتی ندارد؛ ۲ عنصر مکمل یا یکی از بنیان‌های شناخته‌شده را امتحان کنید.`
          : `This combination (${ecSelectedSymbols.join(', ')}) has no single stable formula here; try pairing 2 complementary elements or a common polyatomic set.`;
    }

    document.getElementById('ec-compound-explanation').textContent = reason;
    document.getElementById('ec-edu-result').textContent =
      state.lang === 'fa'
        ? `وضعیت عناصر ${ecSelectedSymbols.join(' + ')} بررسی شد.`
        : `Evaluated ${ecSelectedSymbols.join(' + ')}.`;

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

    document.getElementById('ec-compound-svg-wrap').innerHTML = `
      <svg viewBox="0 0 280 150" width="280" height="150" role="img" aria-label="${diagLabel}">
        ${svgInner}
      </svg>
    `;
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

    document.querySelectorAll('.preset-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        playTone('drop');
        showCompoundResult(chip.dataset.compound, true);
      });
    });

    const combineBtn = document.getElementById('ec-combine-btn');
    if (combineBtn) combineBtn.addEventListener('click', () => analyzeCustomSelection(false));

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
        setEcDimMode(btn.dataset.ecDim || '2d');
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
    showCompoundResult('H2O', false);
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

    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(w / 2, h / 2, 165 * molZoom, 50 * molZoom, 0, 0, Math.PI * 2);
    ctx.stroke();

    const scale = 92 * molZoom;
    const fov = 480;

    const projected = mol.atoms.map((a, idx) => {
      const r = rotatePoint(a, molRotX, molRotY);
      const perspective = fov / (fov + r.z * 90);
      return {
        idx,
        el: a.el,
        x: w / 2 + r.x * scale * perspective,
        y: h / 2 + r.y * scale * perspective,
        z: r.z,
        scale: perspective
      };
    });

    const renderItems = [];
    mol.bonds.forEach((b) => {
      const p1 = projected[b.a];
      const p2 = projected[b.b];
      renderItems.push({
        type: 'bond',
        z: (p1.z + p2.z) / 2 + 0.02,
        p1,
        p2,
        order: b.order
      });
    });

    projected.forEach((p) => {
      renderItems.push({ type: 'atom', z: p.z, p });
    });

    renderItems.sort((a, b) => b.z - a.z);

    renderItems.forEach((item) => {
      if (item.type === 'bond') {
        const { p1, p2, order } = item;
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;

        const drawSingleRod = (ox, oy) => {
          const grad = ctx.createLinearGradient(p1.x + ox, p1.y + oy, p2.x + ox, p2.y + oy);
          grad.addColorStop(0, '#94a3b8');
          grad.addColorStop(0.5, '#cbd5e1');
          grad.addColorStop(1, '#64748b');
          ctx.strokeStyle = grad;
          ctx.lineWidth = Math.max(3, 8 * ((p1.scale + p2.scale) / 2) * molZoom);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(p1.x + ox, p1.y + oy);
          ctx.lineTo(p2.x + ox, p2.y + oy);
          ctx.stroke();
        };

        if (order === 2) {
          const offset = 6 * molZoom;
          drawSingleRod(nx * offset, ny * offset);
          drawSingleRod(-nx * offset, -ny * offset);
        } else {
          drawSingleRod(0, 0);
        }
      } else {
        const { p } = item;
        const style = ATOM_STYLES[p.el] || ATOM_STYLES.H;
        const radius = style.r * p.scale * molZoom;

        const grad = ctx.createRadialGradient(
          p.x - radius * 0.32,
          p.y - radius * 0.32,
          radius * 0.12,
          p.x,
          p.y,
          radius
        );
        grad.addColorStop(0, style.highlight);
        grad.addColorStop(0.55, style.color);
        grad.addColorStop(1, '#0f172a');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();

        if (molShowLabels) {
          ctx.fillStyle = style.text;
          ctx.font = `700 ${Math.max(10, Math.round(radius * 0.65))}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(p.el, p.x, p.y);
        }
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
      }
    });

    initAcidBase();
    initElementCombiner();
    initReactionObserver();
    initWaterElectrolysis();
    initMoleculeBuilder();
    initFlameTest();

    applyLanguage();
    navigateTo('dashboard');
  }

  document.addEventListener('DOMContentLoaded', initApp);
})();
