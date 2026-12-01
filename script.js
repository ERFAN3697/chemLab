/* =========================================================
   VIRTUAL CHEM LAB — Bilingual Interactive Simulation Engine
   Persian (fa, RTL) default + English (en, LTR) switch
   Pure Vanilla JavaScript (HTML5 Canvas, SVG, Web Audio, localStorage)
   ========================================================= */

(() => {
  'use strict';

  const STORAGE_KEY = 'virtual_chem_lab_state_v1';
  const EXPERIMENT_IDS = [
    'acid-base',
    'element-combiner',
    'reaction-observer',
    'water-electrolysis',
    'molecule-builder'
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
      lab_completion: 'پیشرفت آزمایشگاه',
      sound_on: 'جلوه‌های صوتی: روشن',
      sound_off: 'جلوه‌های صوتی: خاموش',
      sound_title_on: 'صدا: روشن',
      sound_title_off: 'صدا: خاموش',
      lang_btn_label: 'English',
      lang_btn_mobile: 'EN',
      lang_btn_aria: 'تغییر زبان به انگلیسی',
      btn_lab_guide: 'راهنما و ایمنی آزمایشگاه',
      btn_reset_progress: 'بازنشانی پیشرفت',
      status_ready: 'آزمایشگاه آماده · حالت شبیه‌سازی آموزشی',
      status_active_prefix: 'ماژول فعال · ',
      hero_kicker: 'شبیه‌سازی تعاملی شیمی دوره متوسطه',
      hero_title: 'واکنش‌های شیمیایی، پیوندهای اتمی و ساختار مولکول‌ها را در یک آزمایشگاه دیجیتال ایمن کشف کنید.',
      hero_subtitle: 'آزمایش‌های تعاملی و زنده را در پنج ماژول تخصصی انجام دهید؛ از سنجش pH با شناساگرها و ترکیب عناصر جدول تناوبی تا مشاهده تشکیل رسوب، الکترولیز آب و بررسی سه‌بعدی مولکول‌ها.',
      hero_start_btn: 'شروع آزمایش بعدی',
      hero_mol_btn: 'باز کردن نمایشگر سه‌بعدی مولکول',
      stat_total_label: 'آزمایش‌های موجود',
      stat_total_detail: 'ماژول‌های شبیه‌سازی تعاملی',
      stat_completed_label: 'آزمایش‌های تکمیل‌شده',
      stat_obs_label: 'مشاهدات ثبت‌شده',
      stat_obs_detail: 'ذخیره خودکار در مرورگر',
      stat_status_label: 'وضعیت آزمایشگاه',
      stat_status_detail: 'شبیه‌ساز آفلاین فعال',
      stat_pct_suffix: '% پیشرفت دوره',
      stat_ready: 'آماده',
      stat_all_done: 'همه ماژول‌ها تکمیل شد',
      modules_heading: 'ماژول‌های آزمایشگاهی',
      modules_subtitle: 'برای باز کردن دستگاه شبیه‌ساز و راهنمای علمی هر آزمایش، روی دکمه شروع کلیک کنید.',
      card_label_01: 'آزمایش ۰۱',
      card_label_02: 'آزمایش ۰۲',
      card_label_03: 'آزمایش ۰۳',
      card_label_04: 'آزمایش ۰۴',
      card_label_05: 'آزمایش ۰۵',
      cat_analytical: 'شیمی تجزیه',
      cat_atomic: 'ساختار اتمی و جدول تناوبی',
      cat_kinetics: 'واکنش‌های شیمیایی',
      cat_electro: 'الکتروشیمی',
      cat_geometry: 'هندسه مولکولی',
      cat_geometry_vsepr: 'هندسه مولکولی و VSEPR',
      status_completed: 'تکمیل شده ✓',
      status_not_started: 'شروع نشده',
      card_desc_01: 'محلول‌های رایج را با شناساگرهای مجازی pH آزمایش کنید، تغییر رنگ را ببینید و مواد را در بازه ۰ تا ۱۴ دسته‌بندی کنید.',
      card_desc_02: 'عناصر جدول تناوبی را بررسی کنید، ترکیبات پایداری مانند H₂O و NaCl را بسازید و ترکیب‌های واقعی و فرضی را مقایسه کنید.',
      card_desc_03: 'واکنش‌های ایمن بصری شامل آزاد شدن گاز CO₂، تغییر رنگ شناساگر و تشکیل رسوب را همراه با معادله موازنه‌شده مشاهده کنید.',
      card_desc_04: 'با جریان الکتریکی شبیه‌سازی‌شده آب را به گازهای هیدروژن و اکسیژن تجزیه کنید و نسبت حجمی دقیق ۲ به ۱ را ببینید.',
      card_desc_05: 'ساختارهای سه‌بعدی مولکول‌هایی مانند H₂O، CO₂، CH₄ و NH₃ را بچرخانید، بزرگ‌نمایی کنید و زاویه پیوندها را بررسی کنید.',
      btn_start_exp: 'شروع آزمایش',
      activity_heading: 'فعالیت‌های اخیر آزمایشگاه',
      activity_subtitle: 'فهرست مشاهدات و آزمایش‌های تکمیل‌شده در جلسات اخیر شما.',
      btn_clear_log: 'پاک کردن گزارش',
      activity_empty: 'هنوز آزمایشی ثبت نشده است. یکی از ماژول‌های بالا را اجرا کنید تا مشاهدات شما ثبت شوند.',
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
      exp1_measured_ph: 'مقدار تقریبی pH',
      exp1_class_label: 'دسته‌بندی',
      exp1_select_sub_prompt: 'یک ماده انتخاب کنید',
      scale_strong_acid: 'اسیدی قوی',
      scale_neutral: 'خنثی',
      scale_strong_base: 'بازی قوی',
      exp1_obs_title: 'مشاهده شناساگر',
      exp1_idle_explain: 'یک محلول را از قفسه انتخاب کنید تا به لوله آزمایش ریخته شود و تغییر رنگ شناساگر را ببینید.',
      exp1_select_title: 'انتخاب ماده آزمایشی',
      exp1_select_hint: 'روی هر محلول کلیک کنید تا مقدار تقریبی pH آن در شبیه‌ساز بررسی شود.',
      sub_battery_acid: 'اسید سولفوریک رقیق (شبیه‌سازی)',
      sub_lemon: 'آب لیمو',
      sub_vinegar: 'سرکه سفید',
      sub_coffee: 'قهوه سیاه',
      sub_coffee_f: 'اسیدهای آلی ضعیف',
      sub_water: 'آب خالص مقطر',
      sub_seawater: 'آب دریا',
      sub_seawater_f: 'املاح و یون کربنات',
      sub_baking_soda: 'محلول جوش شیرین',
      sub_ammonia: 'محلول آمونیاک (شبیه‌سازی)',
      exp1_tested_prefix: 'مواد آزمایش‌شده در این جلسه:',
      exp1_tested_suffix: 'برای تکمیل',
      btn_mark_obs: 'ثبت تکمیل آزمایش',
      btn_reset_apparatus: 'بازنشانی دستگاه',
      exp1_obj: 'اندازه‌گیری تقریبی pH محلول‌های روزمره و آزمایشگاهی با استفاده از شناساگرهای رنگی مجازی و دسته‌بندی آن‌ها به اسیدی، خنثی یا بازی.',
      exp1_sci: 'مقیاس pH غلظت یون هیدروژن ([H⁺]) را روی مقیاس لگاریتمی ۰ تا ۱۴ می‌سنجد. اسیدها در آب یون H⁺ آزاد می‌کنند (pH < 7)، آب خالص تعادل H⁺ و OH⁻ دارد (pH = 7) و بازها غلظت OH⁻ را افزایش می‌دهند (pH > 7).',
      exp1_conc: 'شناساگرهای اسید و باز رنگینه‌های آلی ضعیفی هستند که با گرفتن یا از دست دادن پروتون در بازه‌های مشخص pH، ساختار مولکولی و رنگ خود را تغییر می‌دهند.',
      exp1_fact: 'از آنجا که مقیاس pH لگاریتمی است، آب لیمو با pH حدود ۲ ده برابر اسیدی‌تر از سرکه با pH حدود ۳ و صدهزار برابر اسیدی‌تر از آب خالص با pH=7 است.',
      exp1_edu_idle: 'یکی از محلول‌های بالا را آزمایش کنید تا نتیجه دسته‌بندی pH شما ثبت شود.',
      nav_back_dash_arrow: '← داشبورد',
      nav_next_ec: 'بعدی: ترکیب‌کننده عناصر →',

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
      exp2_chamber_hint: 'روی عناصر جدول تناوبی کلیک کنید (حداکثر ۳ عنصر) و بررسی کنید آیا یک ترکیب پایدار آموزشی تشکیل می‌دهند یا خیر.',
      exp2_empty_slots: 'هنوز عنصری انتخاب نشده است. روی خانه‌های جدول بالا کلیک کنید یا یکی از ترکیبات آماده را برگزینید.',
      btn_analyze_combine: 'تحلیل و ترکیب عناصر',
      exp2_analysis_caption: 'تحلیل ترکیب شیمیایی',
      exp2_presets_caption: 'کاوش ترکیبات آموزشی پرکاربرد',
      comp_chip_H2O: 'H₂O (آب)',
      comp_chip_CO2: 'CO₂ (کربن دی‌اکسید)',
      comp_chip_CH4: 'CH₄ (متان)',
      comp_chip_NaCl: 'NaCl (سدیم کلرید)',
      comp_chip_NH3: 'NH₃ (آمونیاک)',
      comp_chip_HCl: 'HCl (هیدروژن کلرید)',
      comp_chip_CaCO3: 'CaCO₃ (کلسیم کربنات)',
      comp_chip_MgO: 'MgO (منیزیم اکسید)',
      exp2_obj: 'شناخت ویژگی‌های اتمی در جدول تناوبی و درک اینکه چرا برخی عناصر با هم ترکیب پایدار می‌سازند و برخی دیگر بی‌اثر یا ناسازگارند.',
      exp2_sci: 'اتم‌ها برای رسیدن به لایه ظرفیت پایدار (معمولاً هشت‌تایی یا دوتایی برای هیدروژن) پیوند برقرار می‌کنند. نافلزها با اشتراک الکترون پیوند کووالانسی (H₂O، CO₂) و فلزها با انتقال الکترون به نافلزها شبکه یونی (NaCl) می‌سازند.',
      exp2_conc: 'پایداری شیمیایی به آرایش الکترون‌های ظرفیت و الکترونگاتیوی وابسته است؛ هر جفت عنصر تصادفی الزاماً مولکول پایدار تولید نمی‌کند.',
      exp2_fact: 'نمک خوراکی (NaCl) از دو عنصر بسیار واکنش‌پذیر و خطرناک در حالت خالص—فلز سدیم و گاز کلر—ساخته شده، اما بلور یونی آن‌ها برای عملکرد اعصاب بدن ضروری است.',
      exp2_edu_idle: 'دست‌کم ۲ ترکیب شناخته‌شده را بررسی کنید یا یک جفت عنصر ناسازگار را آزمایش کنید تا این ماژول ثبت شود.',
      nav_prev_ab: '← تشخیص اسید و باز',
      nav_next_rx: 'بعدی: مشاهده‌گر واکنش →',

      /* Exp 3 */
      exp3_sim_label: 'فقط شبیه‌سازی بصری آموزشی',
      exp3_full_title: 'مشاهده‌گر واکنش‌های شیمیایی',
      rx_safe_tag: 'مدل شبیه‌سازی ایمن',
      rx_eq_caption: 'معادله موازنه‌شده واکنش',
      rx_reactants_label: 'واکنش‌دهنده‌ها',
      rx_products_label: 'فرآورده‌ها',
      rx_choose_title: 'انتخاب واکنش آموزشی',
      rx_choose_hint: 'یک واکنش شبیه‌سازی‌شده انتخاب کنید، واکنش‌دهنده‌ها را ببینید و شبیه‌سازی را آغاز کنید.',
      rx_opt1_t: 'سرکه و جوش شیرین',
      rx_opt1_s: 'آزاد شدن حباب‌های گاز CO₂',
      rx_opt2_t: 'تیتراسیون با شناساگر اسید-باز',
      rx_opt2_s: 'تغییر رنگ فنل‌فتالئین از بی‌رنگ به ارغوانی',
      rx_opt3_t: 'تشکیل رسوب کلسیم کربنات',
      rx_opt3_s: 'ترکیب دو محلول شفاف و تشکیل رسوب سفید CaCO₃',
      rx_opt4_t: 'مدل آهن و مس(II) سولفات',
      rx_opt4_s: 'تغییر رنگ آبی به سبز کمرنگ و رسوب مس',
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
      exp3_obj: 'تشخیص نشانه‌های قابل مشاهده تغییر شیمیایی—آزاد شدن گاز، تغییر رنگ شناساگر و تشکیل رسوب جامد—و ارتباط آن‌ها با معادله موازنه‌شده.',
      exp3_sci: 'در یک واکنش شیمیایی اتم‌ها نه خلق و نه نابود می‌شوند؛ پیوندهای قبلی شکسته شده و با آرایش جدید، فرآورده‌هایی با خواص متفاوت شکل می‌گیرند.',
      exp3_conc: 'نشانه‌های ماکروسکوپی مانند خروج حباب گاز، تغییر رنگ ناگهانی یا ته‌نشینی ذرات جامد گواه مستقیمی بر تشکیل مواد جدید هستند.',
      exp3_fact: 'واکنش‌های رسوبی مانند تشکیل کلسیم کربنات، همان فرآیند شیمیایی است که در طبیعت غارهای آهکی، استالاکتیت‌ها و صدف‌های دریایی را می‌سازد.',
      exp3_edu_idle: 'یک شبیه‌سازی واکنش را اجرا کنید تا تغییرات ماکروسکوپی و بازآرایی مولکول‌ها را مشاهده کنید.',
      nav_prev_ec: '← ترکیب‌کننده عناصر',
      nav_next_elx: 'بعدی: الکترولیز آب →',

      /* Exp 4 */
      exp4_sim_label: 'مدل بصری آموزشی',
      exp4_full_title: 'شبیه‌سازی الکترولیز آب',
      exp4_stage_label: 'سلول الکترولیز مجازی (مدل هافمن)',
      exp4_eq_caption: 'معادله موازنه‌شده تجزیه آب',
      exp4_controls_title: 'کنترل توان و حجم گازها',
      exp4_controls_hint: 'منبع تغذیه شبیه‌سازی‌شده را روشن کنید تا تشکیل حباب‌های گاز روی کاتد (−) و آند (+) را ببینید.',
      elx_h2_label: 'هیدروژن (H₂) · کاتد',
      elx_o2_label: 'اکسیژن (O₂) · آند',
      elx_ratio_label: 'نسبت حجم (H₂ : O₂)',
      elx_voltage_label: 'ولتاژ شبیه‌سازی‌شده DC',
      elx_cathode_title: 'کاهش در کاتد (−):',
      elx_anode_title: 'اکسایش در آند (+):',
      elx_summary_title: 'خلاصه فرآیند',
      elx_process_body: 'انرژی الکتریکی یک واکنش غیرخودبه‌خودی را پیش می‌برد و مولکول‌های آب را می‌شکند. چون در هر مولکول آب دو اتم هیدروژن به ازای یک اتم اکسیژن وجود دارد، حجم گاز هیدروژن دو برابر اکسیژن جمع می‌شود.',
      btn_reset_cell: 'بازنشانی سلول',
      elx_play: 'شروع الکترولیز',
      elx_pause: 'توقف الکترولیز',
      elx_full: 'مخزن پر شد (بازنشانی)',
      elx_running: 'در حال اجرا',
      elx_paused: 'متوقف',
      elx_canvas_h2: 'کاتد H₂ (−)',
      elx_canvas_o2: 'آند O₂ (+)',
      elx_canvas_electrolyte: 'H₂O + الکترولیت رقیق',
      exp4_obj: 'مشاهده تجزیه آب مایع به گازهای هیدروژن و اکسیژن با انرژی الکتریکی و تایید نسبت استوکیومتری ۲ به ۱ حجم گازها.',
      exp4_sci: 'در کاتد منفی، الکترون‌ها سبب تولید گاز H₂ می‌شوند و در آند مثبت، اکسایش آب گاز O₂ آزاد می‌کند. طبق قانون آووگادرو، مول‌های برابر گاز در دما و فشار یکسان حجم برابری اشغال می‌کنند.',
      exp4_conc: 'نسبت حجمی ۲ به ۱ گازها مستقیماً فرمول شیمیایی آب (H₂O) را تایید می‌کند: دو بخش هیدروژن به ازای یک بخش اکسیژن.',
      exp4_fact: 'ایستگاه فضایی بین‌المللی از الکترولیز آب با برق پنل‌های خورشیدی برای تولید اکسیژن تنفسی فضانوردان در مدار زمین استفاده می‌کند.',
      exp4_edu_idle: 'شبیه‌سازی الکترولیز را اجرا کنید تا تجمع گازها نسبت حجمی ۲ به ۱ هیدروژن به اکسیژن را تایید کند.',
      nav_prev_rx: '← مشاهده‌گر واکنش',
      nav_next_mol: 'بعدی: سازنده مولکول سه‌بعدی →',

      /* Exp 5 */
      exp5_full_title: 'سازنده و نمایشگر سه‌بعدی مولکول',
      exp5_stage_label: 'نمای سه‌بعدی تعاملی · برای چرخش بکشید',
      mol_autorotate_on: 'چرخش خودکار: روشن',
      mol_autorotate_off: 'چرخش خودکار: خاموش',
      mol_labels_on: 'برچسب اتم‌ها: روشن',
      mol_labels_off: 'برچسب اتم‌ها: خاموش',
      mol_canvas_hint: 'با ماوس یا لمس بکشید تا بچرخد · برای بزرگ‌نمایی اسکرول یا از + / − استفاده کنید',
      atom_h: 'هیدروژن (H)',
      atom_c: 'کربن (C)',
      atom_o: 'اکسیژن (O)',
      atom_n: 'نیتروژن (N)',
      mol_select_title: 'انتخاب مولکول پیش‌فرض',
      mol_select_hint: 'ساختارها را تغییر دهید تا هندسه سه‌بعدی، زاویه پیوند و تعداد اتم‌ها را بررسی کنید.',
      mol_name_H2O: 'آب',
      mol_name_CO2: 'کربن دی‌اکسید',
      mol_name_CH4: 'متان',
      mol_name_NH3: 'آمونیاک',
      mol_name_C2H5OH: 'اتانول',
      mol_formula_cap: 'فرمول',
      mol_atoms_cap: 'تعداد اتم‌ها',
      mol_bonds_cap: 'تعداد پیوندها',
      mol_geom_label: 'شکل هندسی:',
      mol_angle_label: 'زاویه پیوند:',
      mol_struct_title: 'توضیح ساختار مولکولی',
      btn_reset_camera: 'بازنشانی زاویه دید',
      exp5_obj: 'مشاهده سه‌بعدی مولکول‌ها و درک نحوه تعیین زاویه پیوند و شکل کلی مولکول بر اساس دافعه جفت الکترون‌ها.',
      exp5_sci: 'بر اساس نظریه VSEPR (دافعه جفت الکترون‌های لایه ظرفیت)، الکترون‌های اطراف اتم مرکزی طوری در فضای سه‌بعدی چیده می‌شوند که کمترین دافعه را داشته باشند.',
      exp5_conc: 'حتی مولکول‌هایی با تعداد اتم برابر—مانند CO₂ خطی و H₂O خمیده—به دلیل وجود جفت الکترون‌های ناپیوندی، شکل و خواص فیزیکی کاملاً متفاوتی دارند.',
      exp5_fact: 'تقارن چهاروجهی دقیق متان (۱۰۹٫۵ درجه) گشتاور دوقطبی پیوندها را خنثی کرده و CH₄ را به گازی ناقطبی تبدیل می‌کند، در حالی که H₂O خمیده بشدت قطبی و در دمای اتاق مایع است.',
      exp5_edu_idle: 'دست‌کم ۳ مولکول مختلف را در نمای سه‌بعدی بررسی کنید تا مشاهدات هندسه مولکولی ثبت شود.',
      nav_prev_elx: '← الکترولیز آب',
      nav_return_dash: 'بازگشت به داشبورد',

      /* Modals & Toasts */
      btn_close_notes: 'بستن جزوه',
      confirm_title: 'بازنشانی پیشرفت آزمایشگاه؟',
      confirm_msg: 'با این کار تمام آزمایش‌های تکمیل‌شده و گزارش فعالیت‌های ذخیره‌شده در این مرورگر پاک می‌شوند.',
      btn_cancel: 'انصراف',
      btn_confirm_reset: 'بازنشانی کامل',
      toast_exp_done_title: 'آزمایش تکمیل شد',
      toast_exp_done_suffix: 'در پرونده پیشرفت آزمایشگاه شما ثبت شد.',
      toast_reset_title: 'پیشرفت بازنشانی شد',
      toast_reset_msg: 'تمام آزمایش‌های تکمیل‌شده و گزارش فعالیت‌ها پاک شدند.',
      toast_select_el_title: 'انتخاب عناصر',
      toast_select_el_msg: 'ابتدا ۲ یا ۳ عنصر را از جدول تناوبی انتخاب کنید.'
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
      lab_completion: 'Lab Completion',
      sound_on: 'Sound Effects: On',
      sound_off: 'Sound Effects: Off',
      sound_title_on: 'Sound Effects: On',
      sound_title_off: 'Sound Effects: Off',
      lang_btn_label: 'فارسی',
      lang_btn_mobile: 'فا',
      lang_btn_aria: 'Switch language to Persian',
      btn_lab_guide: 'Lab Safety & Guide',
      btn_reset_progress: 'Reset Progress',
      status_ready: 'Laboratory Ready · Educational Simulation Mode',
      status_active_prefix: 'Active Module · ',
      hero_kicker: 'Interactive High-School Chemistry Simulation',
      hero_title: 'Explore chemical reactions, atomic bonding, and molecular geometry in a safe digital lab.',
      hero_subtitle: 'Run real-time interactive simulations across five core laboratory modules. Test pH indicators, combine elements on the periodic table, observe gas evolution and precipitation, split water via electrolysis, and inspect 3D molecules.',
      hero_start_btn: 'Start Next Experiment',
      hero_mol_btn: 'Open 3D Molecule Viewer',
      stat_total_label: 'Available Experiments',
      stat_total_detail: 'Interactive simulation modules',
      stat_completed_label: 'Experiments Completed',
      stat_obs_label: 'Recorded Observations',
      stat_obs_detail: 'Saved automatically in browser',
      stat_status_label: 'Laboratory Status',
      stat_status_detail: 'Offline simulation active',
      stat_pct_suffix: '% curriculum progress',
      stat_ready: 'Ready',
      stat_all_done: 'All Modules Done',
      modules_heading: 'Laboratory Modules',
      modules_subtitle: 'Select an experiment below to launch its interactive apparatus and scientific guide.',
      card_label_01: 'Experiment 01',
      card_label_02: 'Experiment 02',
      card_label_03: 'Experiment 03',
      card_label_04: 'Experiment 04',
      card_label_05: 'Experiment 05',
      cat_analytical: 'Analytical Chemistry',
      cat_atomic: 'Atomic & Periodic',
      cat_kinetics: 'Chemical Kinetics',
      cat_electro: 'Electrochemistry',
      cat_geometry: 'Molecular Geometry',
      cat_geometry_vsepr: 'Molecular Geometry & VSEPR',
      status_completed: 'Completed ✓',
      status_not_started: 'Not Started',
      card_desc_01: 'Test common solutions with virtual pH indicators, observe colorimetric shifts, and classify substances across the 0–14 pH scale.',
      card_desc_02: 'Inspect elements on an interactive periodic table, explore stable compounds like H₂O and NaCl, and distinguish real vs. hypothetical pairs.',
      card_desc_03: 'Trigger safe visual reactions showing CO₂ gas bubbles, acid-base color waves, and precipitate formation with balanced equations.',
      card_desc_04: 'Apply simulated electric current to split water into hydrogen and oxygen gas while observing the exact 2:1 volume ratio.',
      card_desc_05: 'Rotate, zoom, and examine 3D molecular structures including H₂O, CO₂, CH₄, and NH₃ with bond angles and atom counts.',
      btn_start_exp: 'Start Experiment',
      activity_heading: 'Recent Laboratory Activity',
      activity_subtitle: 'Observations and completed modules recorded during your sessions.',
      btn_clear_log: 'Clear Log',
      activity_empty: 'No experiments recorded yet. Launch any laboratory module above to begin collecting observations.',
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
      exp1_measured_ph: 'Measured pH (Approx.)',
      exp1_class_label: 'Classification',
      exp1_select_sub_prompt: 'Select a substance',
      scale_strong_acid: 'Strongly Acidic',
      scale_neutral: 'Neutral',
      scale_strong_base: 'Strongly Basic',
      exp1_obs_title: 'Indicator Observation',
      exp1_idle_explain: 'Choose a substance from the rack to pour it into the test tube and release pH indicator drops.',
      exp1_select_title: 'Select Virtual Substance',
      exp1_select_hint: 'Click any solution to test its approximate pH level in the simulation.',
      sub_battery_acid: 'Dilute Sulfuric Acid',
      sub_lemon: 'Lemon Juice',
      sub_vinegar: 'White Vinegar',
      sub_coffee: 'Black Coffee',
      sub_coffee_f: 'Weak Organic Acids',
      sub_water: 'Pure Distilled Water',
      sub_seawater: 'Seawater',
      sub_seawater_f: 'Dissolved Salts & CO₃²⁻',
      sub_baking_soda: 'Baking Soda Solution',
      sub_ammonia: 'Ammonia Solution',
      exp1_tested_prefix: 'Substances tested this session:',
      exp1_tested_suffix: 'to complete',
      btn_mark_obs: 'Mark Observation Complete',
      btn_reset_apparatus: 'Reset Apparatus',
      exp1_obj: 'Measure the approximate pH of everyday and laboratory solutions using virtual colorimetric indicators and classify each sample as acidic, neutral, or basic.',
      exp1_sci: 'The pH scale measures hydrogen ion concentration ([H⁺]) on a logarithmic scale from 0 to 14. Acids release H⁺ ions in water (pH < 7), pure water has balanced H⁺ and OH⁻ ions (pH = 7), and bases increase OH⁻ concentration (pH > 7).',
      exp1_conc: 'Acid-base indicators are weak organic dyes whose molecular structure—and light absorption—shifts cleanly when they gain or lose protons across specific pH ranges.',
      exp1_fact: 'Because the pH scale is logarithmic, lemon juice at pH 2 is 10 times more acidic than vinegar at pH 3, and 100,000 times more acidic than pure water at pH 7.',
      exp1_edu_idle: 'Test a solution above to record your live pH classification result.',
      nav_back_dash_arrow: '← Dashboard',
      nav_next_ec: 'Next: Element Combiner →',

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
      exp2_chamber_hint: 'Click elements on the periodic table to add them here (up to 3 distinct elements), then test whether they form a recognized educational compound.',
      exp2_empty_slots: 'No elements selected yet. Click element tiles above or pick a preset compound.',
      btn_analyze_combine: 'Analyze & Combine Elements',
      exp2_analysis_caption: 'Compound Analysis',
      exp2_presets_caption: 'Explore Common Educational Compounds',
      comp_chip_H2O: 'H₂O (Water)',
      comp_chip_CO2: 'CO₂ (Carbon Dioxide)',
      comp_chip_CH4: 'CH₄ (Methane)',
      comp_chip_NaCl: 'NaCl (Sodium Chloride)',
      comp_chip_NH3: 'NH₃ (Ammonia)',
      comp_chip_HCl: 'HCl (Hydrogen Chloride)',
      comp_chip_CaCO3: 'CaCO₃ (Calcium Carbonate)',
      comp_chip_MgO: 'MgO (Magnesium Oxide)',
      exp2_obj: 'Identify atomic properties on the periodic table and understand why specific elements bond into stable compounds while others remain inert or incompatible.',
      exp2_sci: 'Atoms bond to achieve stable outer electron shells (usually an octet, or duet for hydrogen). Nonmetals share electrons in covalent bonds (H₂O, CO₂), while metals transfer electrons to nonmetals in ionic lattices (NaCl).',
      exp2_conc: 'Chemical stability depends on valence electron configuration and electronegativity; arbitrary element pairings do not automatically produce stable molecules.',
      exp2_fact: 'Table salt (NaCl) is made of two reactive elements that are hazardous on their own—soft sodium metal and toxic chlorine gas—yet their ionic crystal is essential for human nerve signaling.',
      exp2_edu_idle: 'Explore at least 2 known compounds or test an incompatible element pair to record this experiment.',
      nav_prev_ab: '← Acid & Base Detector',
      nav_next_rx: 'Next: Reaction Observer →',

      /* Exp 3 */
      exp3_sim_label: 'Visual Educational Simulation Only',
      exp3_full_title: 'Chemical Reaction Observer',
      rx_safe_tag: 'Simulated Safe Model',
      rx_eq_caption: 'Balanced Chemical Equation',
      rx_reactants_label: 'Reactants',
      rx_products_label: 'Products',
      rx_choose_title: 'Choose Educational Reaction',
      rx_choose_hint: 'Select a modeled reaction, inspect the reactants, and start the visual simulation.',
      rx_opt1_t: 'Vinegar & Baking Soda',
      rx_opt1_s: 'Effervescent CO₂ gas evolution',
      rx_opt2_t: 'Acid-Base Indicator Titration',
      rx_opt2_s: 'Phenolphthalein colorless-to-magenta transition',
      rx_opt3_t: 'Calcium Carbonate Precipitation',
      rx_opt3_s: 'Two clear solutions forming white CaCO₃(s)',
      rx_opt4_t: 'Iron & Copper(II) Sulfate Model',
      rx_opt4_s: 'Blue-to-green solution shift & copper deposit',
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
      exp3_obj: 'Recognize observable signs of chemical change—gas evolution, indicator color shift, and solid precipitation—and link them to balanced chemical equations.',
      exp3_sci: 'During a chemical reaction, atoms are neither created nor destroyed; existing chemical bonds break and new bonds form, rearranging reactants into products with distinct properties.',
      exp3_conc: 'Macroscopic clues such as fizzing bubbles, sudden color shifts, or cloudy solids settling out of solution provide direct evidence of new chemical substances forming.',
      exp3_fact: 'Precipitation reactions like forming calcium carbonate are the same chemistry behind limestone caves, stalactites, and seashells in nature.',
      exp3_edu_idle: 'Start a reaction simulation above to observe macroscopic changes and molecular rearrangements.',
      nav_prev_ec: '← Element Combiner',
      nav_next_elx: 'Next: Water Electrolysis →',

      /* Exp 4 */
      exp4_sim_label: 'Visual Educational Model',
      exp4_full_title: 'Water Electrolysis Simulation',
      exp4_stage_label: 'Hofmann-Style Virtual Electrolysis Cell',
      exp4_eq_caption: 'Balanced Decomposition Equation',
      exp4_controls_title: 'Power & Gas Telemetry',
      exp4_controls_hint: 'Start the simulated DC supply to observe gas bubbles forming at the cathode (−) and anode (+).',
      elx_h2_label: 'Hydrogen (H₂) · Cathode',
      elx_o2_label: 'Oxygen (O₂) · Anode',
      elx_ratio_label: 'Volume Ratio (H₂ : O₂)',
      elx_voltage_label: 'Simulated DC Voltage',
      elx_cathode_title: 'Cathode (−) Reduction:',
      elx_anode_title: 'Anode (+) Oxidation:',
      elx_summary_title: 'Process Summary',
      elx_process_body: 'Electrical energy drives a non-spontaneous chemical reaction, breaking water molecules apart. Because each water molecule contains two hydrogen atoms for every one oxygen atom, hydrogen gas collects at twice the volume of oxygen gas.',
      btn_reset_cell: 'Reset Cell',
      elx_play: 'Play Electrolysis',
      elx_pause: 'Pause Electrolysis',
      elx_full: 'Tank Full (Reset)',
      elx_running: 'Running',
      elx_paused: 'Paused',
      elx_canvas_h2: 'H₂ Cathode (−)',
      elx_canvas_o2: 'O₂ Anode (+)',
      elx_canvas_electrolyte: 'H₂O + trace electrolyte',
      exp4_obj: 'Observe how electrical energy decomposes liquid water into gaseous hydrogen and oxygen and verify the 2:1 stoichiometric gas volume ratio.',
      exp4_sci: "At the negative cathode, electrons reduce hydrogen from water into H₂ gas. At the positive anode, water is oxidized to release O₂ gas. Equal numbers of gas molecules occupy equal volumes at the same temperature and pressure (Avogadro's Law).",
      exp4_conc: 'The 2:1 gas volume ratio directly confirms the chemical formula of water (H₂O): two parts hydrogen for every one part oxygen.',
      exp4_fact: 'The International Space Station uses water electrolysis powered by solar arrays to generate breathable oxygen for astronauts in orbit.',
      exp4_edu_idle: 'Run the electrolysis simulation until gases accumulate to verify the 2:1 hydrogen-to-oxygen volume ratio.',
      nav_prev_rx: '← Reaction Observer',
      nav_next_mol: 'Next: 3D Molecule Builder →',

      /* Exp 5 */
      exp5_full_title: '3D Molecule Builder & Viewer',
      exp5_stage_label: 'Interactive 3D Viewport · Drag to Rotate',
      mol_autorotate_on: 'Auto-Rotate: On',
      mol_autorotate_off: 'Auto-Rotate: Off',
      mol_labels_on: 'Labels: On',
      mol_labels_off: 'Labels: Off',
      mol_canvas_hint: 'Drag with mouse or touch to rotate · Scroll or use + / − to zoom',
      atom_h: 'Hydrogen (H)',
      atom_c: 'Carbon (C)',
      atom_o: 'Oxygen (O)',
      atom_n: 'Nitrogen (N)',
      mol_select_title: 'Select Predefined Molecule',
      mol_select_hint: 'Switch structures to inspect 3D bond geometry, angles, and atom counts.',
      mol_name_H2O: 'Water',
      mol_name_CO2: 'Carbon Dioxide',
      mol_name_CH4: 'Methane',
      mol_name_NH3: 'Ammonia',
      mol_name_C2H5OH: 'Ethanol',
      mol_formula_cap: 'Formula',
      mol_atoms_cap: 'Total Atoms',
      mol_bonds_cap: 'Total Bonds',
      mol_geom_label: 'Geometry:',
      mol_angle_label: 'Bond Angle:',
      mol_struct_title: 'Structural Explanation',
      btn_reset_camera: 'Reset Camera View',
      exp5_obj: 'Visualize molecules in three dimensions and understand how electron pair repulsion determines bond angles and overall molecular shape.',
      exp5_sci: 'According to VSEPR theory (Valence Shell Electron Pair Repulsion), electron pairs around a central atom arrange themselves as far apart as possible in 3D space to minimize repulsion.',
      exp5_conc: 'Even molecules with the same number of atoms—like linear CO₂ and bent H₂O—can have drastically different 3D shapes and physical properties because of lone electron pairs.',
      exp5_fact: "Methane's perfectly symmetric 109.5° tetrahedral shape cancels out individual bond dipoles, making CH₄ nonpolar and a gas at room temperature, whereas bent H₂O is strongly polar and liquid.",
      exp5_edu_idle: 'Inspect at least 3 different molecules in 3D to record your geometry observations.',
      nav_prev_elx: '← Water Electrolysis',
      nav_return_dash: 'Return to Dashboard',

      /* Modals & Toasts */
      btn_close_notes: 'Close Notes',
      confirm_title: 'Reset Laboratory Progress?',
      confirm_msg: 'This will clear all completed experiment badges and your recent activity log saved in this browser.',
      btn_cancel: 'Cancel',
      btn_confirm_reset: 'Reset Everything',
      toast_exp_done_title: 'Experiment Completed',
      toast_exp_done_suffix: 'has been logged to your lab progress.',
      toast_reset_title: 'Progress Reset',
      toast_reset_msg: 'All completed experiments and activity logs have been cleared.',
      toast_select_el_title: 'Select Elements',
      toast_select_el_msg: 'Pick 2 or 3 elements from the periodic table first.'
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
      'molecule-builder': 'exp_name_molecule_builder'
    };
    return t(map[id] || id);
  }

  /* ---------------------------------------------------------
     STATE & PERSISTENCE
     --------------------------------------------------------- */
  const defaultState = {
    lang: 'fa',
    completed: [],
    observationsCount: 0,
    activity: [],
    soundEnabled: false
  };

  let state = loadState();
  let currentView = 'dashboard';
  let activeModalKey = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        lang: parsed.lang === 'en' ? 'en' : 'fa',
        completed: Array.isArray(parsed.completed) ? parsed.completed.filter((id) => EXPERIMENT_IDS.includes(id)) : [],
        observationsCount: typeof parsed.observationsCount === 'number' ? parsed.observationsCount : 0,
        activity: Array.isArray(parsed.activity) ? parsed.activity.slice(0, 12) : [],
        soundEnabled: Boolean(parsed.soundEnabled)
      };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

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
  }

  /* ---------------------------------------------------------
     TOASTS, LOGGING & COMPLETION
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

  function addActivity(message) {
    const now = new Date();
    const locale = state.lang === 'fa' ? 'fa-IR' : [];
    const timeStr = now.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
    state.observationsCount += 1;
    state.activity.unshift({ message, time: timeStr });
    state.activity = state.activity.slice(0, 10);
    saveState();
    renderProgressUI();
  }

  function markExperimentComplete(expId, summary) {
    const expName = getExpName(expId);
    const alreadyDone = state.completed.includes(expId);
    if (!alreadyDone) {
      state.completed.push(expId);
      const msg = state.lang === 'fa' ? `تکمیل ${expName}: ${summary}` : `Completed ${expName}: ${summary}`;
      addActivity(msg);
      playTone('complete');
      showToast(t('toast_exp_done_title'), `${expName} ${t('toast_exp_done_suffix')}`);
    } else {
      const msg = state.lang === 'fa' ? `مشاهده ${expName}: ${summary}` : `Observed ${expName}: ${summary}`;
      addActivity(msg);
    }
    saveState();
    renderProgressUI();
  }

  function renderProgressUI() {
    const count = state.completed.length;
    const total = EXPERIMENT_IDS.length;
    const pct = Math.round((count / total) * 100);

    const sidebarText = document.getElementById('sidebar-progress-text');
    const sidebarFill = document.getElementById('sidebar-progress-fill');
    const sidebarBar = document.getElementById('sidebar-progress-bar');
    if (sidebarText) sidebarText.textContent = `${count} / ${total}`;
    if (sidebarFill) sidebarFill.style.width = `${pct}%`;
    if (sidebarBar) sidebarBar.setAttribute('aria-valuenow', String(count));

    const statComp = document.getElementById('stat-completed-count');
    const statPct = document.getElementById('stat-completion-pct');
    const statObs = document.getElementById('stat-observations-count');
    const statStatus = document.getElementById('stat-lab-status');
    if (statComp) statComp.textContent = `${count} / ${total}`;
    if (statPct) statPct.textContent = `${pct}${t('stat_pct_suffix')}`;
    if (statObs) statObs.textContent = String(state.observationsCount);
    if (statStatus) {
      statStatus.textContent = count === total ? t('stat_all_done') : t('stat_ready');
    }

    EXPERIMENT_IDS.forEach((id) => {
      const done = state.completed.includes(id);
      const navItem = document.querySelector(`.nav-item[data-nav="${id}"]`);
      if (navItem) navItem.classList.toggle('completed', done);

      const cardStatus = document.querySelector(`[data-card-status="${id}"]`);
      if (cardStatus) {
        cardStatus.textContent = done ? t('status_completed') : t('status_not_started');
        cardStatus.classList.toggle('done', done);
      }
    });

    const list = document.getElementById('recent-activity-list');
    if (list) {
      list.innerHTML = '';
      if (state.activity.length === 0) {
        const empty = document.createElement('li');
        empty.className = 'activity-empty';
        empty.textContent = t('activity_empty');
        list.appendChild(empty);
      } else {
        state.activity.forEach((item) => {
          const li = document.createElement('li');
          li.className = 'activity-item';
          const msg = document.createElement('span');
          msg.textContent = item.message;
          const time = document.createElement('span');
          time.className = 'activity-time';
          time.textContent = item.time;
          li.appendChild(msg);
          li.appendChild(time);
          list.appendChild(li);
        });
      }
    }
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
  }

  function openMobileDrawer() {
    const sidebar = document.getElementById('lab-sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const menuBtn = document.getElementById('mobile-menu-btn');
    if (sidebar) sidebar.classList.add('open');
    if (backdrop) backdrop.hidden = false;
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
  }

  function closeMobileDrawer() {
    const sidebar = document.getElementById('lab-sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const menuBtn = document.getElementById('mobile-menu-btn');
    if (sidebar) sidebar.classList.remove('open');
    if (backdrop) backdrop.hidden = true;
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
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
          <h3>نحوه ذخیره پیشرفت شما</h3>
          <ul>
            <li>پیشرفت هر پنج آزمایش و فهرست مشاهدات در حافظه مرورگر (<strong>localStorage</strong>) ذخیره می‌شود.</li>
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
      }
    },
    en: {
      guide: {
        title: 'Laboratory Safety & Simulation Guide',
        html: `
          <h3>Welcome to Virtual Chem Lab</h3>
          <p>Every simulation in this application is an educational model designed to help students visualize molecular behavior, chemical stoichiometry, and laboratory observation safely.</p>
          <h3>How Your Progress Works</h3>
          <ul>
            <li>All five experiments store completion milestones and observations in your browser's <strong>localStorage</strong>.</li>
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

  function openConfirmModal() {
    const cm = document.getElementById('confirm-modal');
    if (cm) cm.hidden = false;
  }

  function closeConfirmModal() {
    const cm = document.getElementById('confirm-modal');
    if (cm) cm.hidden = true;
  }

  /* ---------------------------------------------------------
     EXPERIMENT 1: ACID AND BASE DETECTOR
     --------------------------------------------------------- */
  const SUBSTANCES = {
    'battery-acid': {
      ph: 1.0,
      classKey: 'acidic',
      universalColor: '#ef4444',
      litmusColor: '#fb7185',
      phenolColor: 'rgba(226, 232, 240, 0.25)',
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
      universalColor: '#f97316',
      litmusColor: '#fb7185',
      phenolColor: 'rgba(254, 240, 138, 0.28)',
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
      universalColor: '#fb923c',
      litmusColor: '#fb7185',
      phenolColor: 'rgba(226, 232, 240, 0.25)',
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
      universalColor: '#eab308',
      litmusColor: '#fda4af',
      phenolColor: 'rgba(180, 130, 90, 0.35)',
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
    'pure-water': {
      ph: 7.0,
      classKey: 'neutral',
      universalColor: '#10b981',
      litmusColor: '#a78bfa',
      phenolColor: 'rgba(226, 232, 240, 0.22)',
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
      universalColor: '#06b6d4',
      litmusColor: '#38bdf8',
      phenolColor: 'rgba(226, 232, 240, 0.25)',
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
    }
  };

  let abCurrentSubstance = null;
  let abCurrentIndicator = 'universal';
  const abTestedSet = new Set();

  function renderAcidBaseView() {
    const liquidRect = document.getElementById('ab-liquid-rect');
    const meniscus = document.getElementById('ab-meniscus');
    const litmusGroup = document.getElementById('ab-litmus-strip');
    const litmusTip = document.getElementById('ab-litmus-tip');
    const bubblesGroup = document.getElementById('ab-bubbles-group');
    const phDisplay = document.getElementById('ab-ph-value');
    const classBadge = document.getElementById('ab-classification');
    const marker = document.getElementById('ab-scale-marker');
    const explanation = document.getElementById('ab-explanation');
    const eduResult = document.getElementById('ab-edu-result');
    const testedCountEl = document.getElementById('ab-tested-count');
    const completeBtn = document.getElementById('ab-complete-btn');

    if (testedCountEl) {
      testedCountEl.textContent = `${Math.min(abTestedSet.size, 3)} / 3`;
    }
    if (completeBtn) {
      completeBtn.disabled = abTestedSet.size < 1;
    }

    if (!abCurrentSubstance) {
      if (liquidRect) {
        liquidRect.setAttribute('y', '246');
        liquidRect.setAttribute('fill', '#38bdf8');
      }
      if (meniscus) meniscus.setAttribute('cy', '246');
      if (litmusGroup) litmusGroup.setAttribute('opacity', '0');
      if (bubblesGroup) bubblesGroup.setAttribute('opacity', '0');
      if (phDisplay) phDisplay.textContent = '--';
      if (classBadge) {
        classBadge.className = 'ph-class-badge';
        classBadge.textContent = t('exp1_select_sub_prompt');
      }
      if (marker) marker.style.opacity = '0';
      if (explanation) explanation.textContent = t('exp1_idle_explain');
      if (eduResult) eduResult.textContent = t('exp1_edu_idle');
      return;
    }

    const sub = SUBSTANCES[abCurrentSubstance];
    if (!sub) return;
    const loc = sub[state.lang] || sub.fa;

    if (liquidRect) liquidRect.setAttribute('y', '128');
    if (meniscus) meniscus.setAttribute('cy', '128');
    if (bubblesGroup) bubblesGroup.setAttribute('opacity', sub.bubbles ? '1' : '0');

    if (abCurrentIndicator === 'universal') {
      if (liquidRect) liquidRect.setAttribute('fill', sub.universalColor);
      if (litmusGroup) litmusGroup.setAttribute('opacity', '0');
    } else if (abCurrentIndicator === 'litmus') {
      if (liquidRect) liquidRect.setAttribute('fill', 'rgba(148, 163, 184, 0.32)');
      if (litmusGroup) litmusGroup.setAttribute('opacity', '1');
      if (litmusTip) litmusTip.setAttribute('fill', sub.litmusColor);
    } else {
      if (liquidRect) liquidRect.setAttribute('fill', sub.phenolColor);
      if (litmusGroup) litmusGroup.setAttribute('opacity', '0');
    }

    if (phDisplay) phDisplay.textContent = `pH ${sub.ph.toFixed(1)}`;
    if (classBadge) {
      classBadge.className = `ph-class-badge ${sub.classKey}`;
      const iconChar = sub.classKey === 'acidic' ? '▲' : sub.classKey === 'neutral' ? '●' : '◆';
      classBadge.textContent = `${iconChar} ${loc.category}`;
    }
    if (marker) {
      marker.style.left = `${(sub.ph / 14) * 100}%`;
      marker.style.opacity = '1';
    }

    let indNote = loc.explanation;
    if (abCurrentIndicator === 'litmus') {
      if (state.lang === 'fa') {
        indNote =
          sub.classKey === 'acidic'
            ? `${loc.name} کاغذ تورنسل را به رنگ قرمز مرجانی درمی‌آورد (اسیدی). ${loc.explanation}`
            : sub.classKey === 'basic'
              ? `${loc.name} کاغذ تورنسل را آبی می‌کند (بازی). ${loc.explanation}`
              : `${loc.name} رنگ کاغذ تورنسل را بنفش/بدون تغییر نگه می‌دارد. ${loc.explanation}`;
      } else {
        indNote =
          sub.classKey === 'acidic'
            ? `${loc.name} turns litmus paper coral-red (acidic). ${loc.explanation}`
            : sub.classKey === 'basic'
              ? `${loc.name} turns litmus paper blue (basic). ${loc.explanation}`
              : `${loc.name} leaves neutral litmus paper purple/unchanged. ${loc.explanation}`;
      }
    } else if (abCurrentIndicator === 'phenolphthalein') {
      if (state.lang === 'fa') {
        indNote =
          sub.ph >= 8.2
            ? `${loc.name} به دلیل داشتن pH بالای ۸٫۲ شناساگر فنل‌فتالئین را صورتی-ارغوانی می‌کند. ${loc.explanation}`
            : `${loc.name} به دلیل داشتن pH زیر ۸٫۲ فنل‌فتالئین را بی‌رنگ نگه می‌دارد. ${loc.explanation}`;
      } else {
        indNote =
          sub.ph >= 8.2
            ? `${loc.name} turns phenolphthalein bright pink-magenta because pH is above 8.2. ${loc.explanation}`
            : `${loc.name} keeps phenolphthalein colorless because pH is below 8.2. ${loc.explanation}`;
      }
    }

    if (explanation) explanation.textContent = indNote;
    if (eduResult) {
      eduResult.textContent =
        state.lang === 'fa'
          ? `آخرین نمونه: ${loc.name} با مقدار تقریبی pH ${sub.ph.toFixed(1)} (${loc.category}).`
          : `Latest sample: ${loc.name} measured at approximately pH ${sub.ph.toFixed(1)} (${loc.category}).`;
    }
  }

  function triggerDropperAnimation(color) {
    const dropper = document.getElementById('ab-dropper');
    const drop = document.getElementById('ab-drop');
    if (!dropper || !drop) return;
    drop.setAttribute('fill', color);
    dropper.classList.remove('dripping');
    void dropper.offsetWidth;
    dropper.classList.add('dripping');
  }

  function initAcidBase() {
    document.querySelectorAll('.substance-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.substance;
        if (!SUBSTANCES[key]) return;
        abCurrentSubstance = key;
        abTestedSet.add(key);

        document.querySelectorAll('.substance-btn').forEach((b) => b.classList.toggle('active', b === btn));
        triggerDropperAnimation(SUBSTANCES[key].universalColor);
        playTone('drop');
        renderAcidBaseView();

        if (abTestedSet.size === 3 && !state.completed.includes('acid-base')) {
          const summary =
            state.lang === 'fa'
              ? 'آزمایش دست‌کم ۳ محلول در مقیاس pH'
              : 'Tested 3+ solutions across the pH scale';
          markExperimentComplete('acid-base', summary);
        }
      });
    });

    document.querySelectorAll('.indicator-tabs .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        abCurrentIndicator = btn.dataset.indicator || 'universal';
        document.querySelectorAll('.indicator-tabs .seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
        playTone('click');
        renderAcidBaseView();
      });
    });

    const completeBtn = document.getElementById('ab-complete-btn');
    if (completeBtn) {
      completeBtn.addEventListener('click', () => {
        if (!abCurrentSubstance) return;
        const sub = SUBSTANCES[abCurrentSubstance];
        const loc = sub[state.lang] || sub.fa;
        const summary =
          state.lang === 'fa'
            ? `دسته‌بندی ${loc.name} (pH ${sub.ph.toFixed(1)}) به عنوان ${loc.category}`
            : `Classified ${loc.name} (pH ${sub.ph.toFixed(1)}) as ${loc.category}`;
        markExperimentComplete('acid-base', summary);
      });
    }

    const resetBtn = document.getElementById('ab-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        abCurrentSubstance = null;
        document.querySelectorAll('.substance-btn').forEach((b) => b.classList.remove('active'));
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
    { z: 1, sym: 'H', mass: '1.008', row: 1, col: 1, fam: 'nonmetal',
      fa: { name: 'هیدروژن', famLabel: 'نافلز واکنش‌پذیر', desc: 'سبک‌ترین عنصر جهان با ۱ الکترون ظرفیت. در آب، متان و اسیدها پیوند کووالانسی می‌سازد.' },
      en: { name: 'Hydrogen', famLabel: 'Reactive Nonmetal', desc: 'Lightest element with 1 valence electron. Forms covalent bonds in water, methane, and acids.' } },
    { z: 2, sym: 'He', mass: '4.0026', row: 1, col: 18, fam: 'noble',
      fa: { name: 'هلیم', famLabel: 'گاز نجیب', desc: 'لایه ظرفیت پر (1s²) سبب می‌شود هلیم در شرایط عادی از نظر شیمیایی بی‌اثر باشد.' },
      en: { name: 'Helium', famLabel: 'Noble Gas', desc: 'Full 1s² valence shell makes helium chemically inert under normal laboratory conditions.' } },
    { z: 3, sym: 'Li', mass: '6.94', row: 2, col: 1, fam: 'alkali',
      fa: { name: 'لیتیم', famLabel: 'فلز قلیایی', desc: 'فلز قلیایی نرم با ۱ الکترون ظرفیت که به آسانی یون Li⁺ تشکیل می‌دهد.' },
      en: { name: 'Lithium', famLabel: 'Alkali Metal', desc: 'Soft alkali metal with 1 valence electron; readily loses an electron to form Li⁺ ions.' } },
    { z: 4, sym: 'Be', mass: '9.0122', row: 2, col: 2, fam: 'alkaline',
      fa: { name: 'بریلیم', famLabel: 'فلز قلیایی خاکی', desc: 'فلز قلیایی خاکی سبک با ۲ الکترون در لایه ظرفیت.' },
      en: { name: 'Beryllium', famLabel: 'Alkaline Earth', desc: 'Lightweight alkaline earth metal with 2 valence electrons.' } },
    { z: 5, sym: 'B', mass: '10.81', row: 2, col: 13, fam: 'metalloid',
      fa: { name: 'بور', famLabel: 'شبه‌فلز', desc: 'شبه‌فلز سخت که در ساخت شیشه‌های آزمایشگاهی بوروسیلیکات به کار می‌رود.' },
      en: { name: 'Boron', famLabel: 'Metalloid', desc: 'Hard metalloid used in borosilicate laboratory glassware.' } },
    { z: 6, sym: 'C', mass: '12.011', row: 2, col: 14, fam: 'nonmetal',
      fa: { name: 'کربن', famLabel: 'نافلز واکنش‌پذیر', desc: 'ستون فقرات شیمی آلی با ۴ الکترون ظرفیت و توانایی تشکیل پیوندهای یگانه، دوگانه و سه‌گانه.' },
      en: { name: 'Carbon', famLabel: 'Reactive Nonmetal', desc: 'Backbone of organic chemistry with 4 valence electrons capable of forming single, double, and triple bonds.' } },
    { z: 7, sym: 'N', mass: '14.007', row: 2, col: 15, fam: 'nonmetal',
      fa: { name: 'نیتروژن', famLabel: 'نافلز واکنش‌پذیر', desc: '۷۸٪ اتمسفر زمین را تشکیل می‌دهد و در آمونیاک (NH₃) سه پیوند کووالانسی برقرار می‌کند.' },
      en: { name: 'Nitrogen', famLabel: 'Reactive Nonmetal', desc: 'Makes up 78% of Earth’s atmosphere; forms 3 covalent bonds in ammonia (NH₃).' } },
    { z: 8, sym: 'O', mass: '15.999', row: 2, col: 16, fam: 'nonmetal',
      fa: { name: 'اکسیژن', famLabel: 'نافلز واکنش‌پذیر', desc: 'نافلز بسیار الکترونگاتیو و ضروری برای تنفس و احتراق؛ معمولاً ۲ پیوند می‌سازد.' },
      en: { name: 'Oxygen', famLabel: 'Reactive Nonmetal', desc: 'Highly electronegative nonmetal essential for respiration and combustion; typically forms 2 bonds.' } },
    { z: 9, sym: 'F', mass: '18.998', row: 2, col: 17, fam: 'halogen',
      fa: { name: 'فلوئور', famLabel: 'هالوژن', desc: 'الکترونگاتیوترین عنصر جدول که با گرفتن ۱ الکترون به هشت‌تایی پایدار می‌رسد.' },
      en: { name: 'Fluorine', famLabel: 'Halogen', desc: 'Most electronegative element; eagerly gains 1 electron to complete its octet.' } },
    { z: 10, sym: 'Ne', mass: '20.180', row: 2, col: 18, fam: 'noble',
      fa: { name: 'نئون', famLabel: 'گاز نجیب', desc: 'گاز نجیب بی‌اثر با آرایش کامل هشت‌تایی در لایه ظرفیت.' },
      en: { name: 'Neon', famLabel: 'Noble Gas', desc: 'Inert noble gas with a complete octet of 8 valence electrons.' } },
    { z: 11, sym: 'Na', mass: '22.990', row: 3, col: 1, fam: 'alkali',
      fa: { name: 'سدیم', famLabel: 'فلز قلیایی', desc: 'فلز قلیایی واکنش‌پذیر که با اهدای ۱ الکترون به نافلزهایی مانند کلر، یون Na⁺ می‌سازد.' },
      en: { name: 'Sodium', famLabel: 'Alkali Metal', desc: 'Reactive alkali metal that transfers 1 electron to nonmetals like chlorine to form Na⁺.' } },
    { z: 12, sym: 'Mg', mass: '24.305', row: 3, col: 2, fam: 'alkaline',
      fa: { name: 'منیزیم', famLabel: 'فلز قلیایی خاکی', desc: 'یون Mg²⁺ تشکیل می‌دهد و در ترکیب با اکسیژن، منیزیم اکسید (MgO) می‌سازد.' },
      en: { name: 'Magnesium', famLabel: 'Alkaline Earth', desc: 'Forms Mg²⁺ ions and reacts with oxygen to create magnesium oxide (MgO).' } },
    { z: 13, sym: 'Al', mass: '26.982', row: 3, col: 13, fam: 'transition',
      fa: { name: 'آلومینیوم', famLabel: 'فلز پس‌واسطه', desc: 'فلز سبک و مقاوم که معمولاً یون Al³⁺ تشکیل می‌دهد.' },
      en: { name: 'Aluminum', famLabel: 'Post-Transition Metal', desc: 'Lightweight metal that typically forms +3 ions.' } },
    { z: 14, sym: 'Si', mass: '28.085', row: 3, col: 14, fam: 'metalloid',
      fa: { name: 'سیلیسیم', famLabel: 'شبه‌فلز', desc: 'شبه‌فلز نیمه‌رسانا که پایه اصلی تراشه‌های الکترونیکی و کانی‌های سیلیکاته است.' },
      en: { name: 'Silicon', famLabel: 'Metalloid', desc: 'Semiconductor metalloid central to electronics and silicate minerals.' } },
    { z: 15, sym: 'P', mass: '30.974', row: 3, col: 15, fam: 'nonmetal',
      fa: { name: 'فسفر', famLabel: 'نافلز واکنش‌پذیر', desc: 'عنصری حیاتی در ساختار DNA، مولکول انرژی ATP و کودهای کشاورزی.' },
      en: { name: 'Phosphorus', famLabel: 'Reactive Nonmetal', desc: 'Essential element in DNA, ATP energy molecules, and fertilizers.' } },
    { z: 16, sym: 'S', mass: '32.06', row: 3, col: 16, fam: 'nonmetal',
      fa: { name: 'گوگرد', famLabel: 'نافلز واکنش‌پذیر', desc: 'نافلز زردرنگ گروه ۱۶ که ترکیباتی مانند سولفات‌ها و سولفیدها می‌سازد.' },
      en: { name: 'Sulfur', famLabel: 'Reactive Nonmetal', desc: 'Yellow nonmetal in Group 16 that forms sulfates and sulfides.' } },
    { z: 17, sym: 'Cl', mass: '35.45', row: 3, col: 17, fam: 'halogen',
      fa: { name: 'کلر', famLabel: 'هالوژن', desc: 'هالوژن واکنش‌پذیری که با گرفتن ۱ الکترون یون کلرید (Cl⁻) را در نمک خوراکی می‌سازد.' },
      en: { name: 'Chlorine', famLabel: 'Halogen', desc: 'Reactive halogen that gains 1 electron to form chloride ions (Cl⁻), as in table salt.' } },
    { z: 18, sym: 'Ar', mass: '39.948', row: 3, col: 18, fam: 'noble',
      fa: { name: 'آرگون', famLabel: 'گاز نجیب', desc: 'سومین گاز فراوان جو زمین که از نظر شیمیایی بی‌اثر است.' },
      en: { name: 'Argon', famLabel: 'Noble Gas', desc: 'Third most abundant atmospheric gas; chemically inert.' } },
    { z: 19, sym: 'K', mass: '39.098', row: 4, col: 1, fam: 'alkali',
      fa: { name: 'پتاسیم', famLabel: 'فلز قلیایی', desc: 'فلز قلیایی ضروری برای تعادل مایعات سلولی و انتقال پیام‌های عصبی.' },
      en: { name: 'Potassium', famLabel: 'Alkali Metal', desc: 'Alkali metal essential for cellular fluid balance and nerve impulses.' } },
    { z: 20, sym: 'Ca', mass: '40.078', row: 4, col: 2, fam: 'alkaline',
      fa: { name: 'کلسیم', famLabel: 'فلز قلیایی خاکی', desc: 'یون Ca²⁺ می‌سازد و در ساختار استخوان‌ها، صدف‌ها و سنگ آهک (CaCO₃) حضور دارد.' },
      en: { name: 'Calcium', famLabel: 'Alkaline Earth', desc: 'Forms Ca²⁺ ions; builds bones, shells, and limestone (CaCO₃).' } },
    { z: 26, sym: 'Fe', mass: '55.845', row: 4, col: 8, fam: 'transition',
      fa: { name: 'آهن', famLabel: 'فلز واسطه', desc: 'فلز واسطه کلیدی در هموگلوبین خون برای انتقال اکسیژن و ساخت آلیاژهای فولاد.' },
      en: { name: 'Iron', famLabel: 'Transition Metal', desc: 'Transition metal central to hemoglobin oxygen transport and steel alloys.' } },
    { z: 29, sym: 'Cu', mass: '63.546', row: 4, col: 11, fam: 'transition',
      fa: { name: 'مس', famLabel: 'فلز واسطه', desc: 'فلز واسطه رسانای سرخرنگ که نمک‌های آبی‌رنگ Cu²⁺ در محلول آبی می‌سازد.' },
      en: { name: 'Copper', famLabel: 'Transition Metal', desc: 'Conductive reddish transition metal that forms blue Cu²⁺ aqueous salts.' } },
    { z: 30, sym: 'Zn', mass: '65.38', row: 4, col: 12, fam: 'transition',
      fa: { name: 'روی', famLabel: 'فلز واسطه', desc: 'فلز واسطه‌ای که در گالوانیزه کردن فولاد و پیل‌های الکتروشیمیایی استفاده می‌شود.' },
      en: { name: 'Zinc', famLabel: 'Transition Metal', desc: 'Transition metal commonly used in galvanizing steel and galvanic cells.' } },
    { z: 35, sym: 'Br', mass: '79.904', row: 4, col: 17, fam: 'halogen',
      fa: { name: 'برم', famLabel: 'هالوژن', desc: 'تنها عنصر نافلز که در دمای اتاق به حالت مایع است.' },
      en: { name: 'Bromine', famLabel: 'Halogen', desc: 'The only nonmetallic element that is liquid at room temperature.' } },
    { z: 47, sym: 'Ag', mass: '107.87', row: 5, col: 11, fam: 'transition',
      fa: { name: 'نقره', famLabel: 'فلز واسطه', desc: 'دارای بیشترین رسانایی الکتریکی در میان تمام عناصر شیمیایی.' },
      en: { name: 'Silver', famLabel: 'Transition Metal', desc: 'Highest electrical conductivity of any element.' } },
    { z: 53, sym: 'I', mass: '126.90', row: 5, col: 17, fam: 'halogen',
      fa: { name: 'ید', famLabel: 'هالوژن', desc: 'هالوژن سنگین و ضروری برای هورمون‌های تیروئید و آزمون شناسایی نشاسته.' },
      en: { name: 'Iodine', famLabel: 'Halogen', desc: 'Heavy halogen essential for thyroid hormones and starch testing.' } }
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
    }
  };

  let ecSelectedSymbols = [];
  let ecExploredCount = 0;
  let ecInspectedElement = ELEMENTS[0];
  let ecCurrentMode = { type: 'compound', key: 'H2O' };

  function inspectElement(el) {
    ecInspectedElement = el;
    const loc = el[state.lang] || el.fa;
    document.getElementById('el-insp-num').textContent = String(el.z);
    document.getElementById('el-insp-sym').textContent = el.sym;
    document.getElementById('el-insp-mass').textContent = el.mass;
    document.getElementById('el-insp-name').textContent = loc.name;
    document.getElementById('el-insp-meta').textContent =
      state.lang === 'fa'
        ? `عدد اتمی: ${el.z} · جرم اتمی: ${el.mass} u · ${loc.famLabel}`
        : `Atomic Number: ${el.z} · Atomic Mass: ${el.mass} u · ${loc.famLabel}`;
    document.getElementById('el-insp-desc').textContent = loc.desc;
  }

  function renderSelectedSlots() {
    const container = document.getElementById('ec-selected-slots');
    if (!container) return;
    container.innerHTML = '';

    document.querySelectorAll('.el-tile').forEach((tile) => {
      tile.classList.toggle('selected', ecSelectedSymbols.includes(tile.dataset.sym));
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
      });
      token.appendChild(rmBtn);
      container.appendChild(token);
    });
  }

  function showCompoundResult(key, countProgress = true) {
    const comp = COMPOUNDS[key];
    if (!comp) return;
    ecCurrentMode = { type: 'compound', key };
    const loc = comp[state.lang] || comp.fa;

    ecSelectedSymbols = [...comp.elements];
    renderSelectedSlots();

    const firstEl = ELEMENTS.find((e) => e.sym === comp.elements[0]);
    if (firstEl) inspectElement(firstEl);

    document.querySelectorAll('.preset-chip').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.compound === key);
    });

    document.getElementById('ec-compound-title').textContent = `${loc.name} (${comp.formula})`;
    const badge = document.getElementById('ec-compound-badge');
    badge.textContent = state.lang === 'fa' ? `پایدار · ${loc.bondType}` : `Stable · ${loc.bondType}`;
    badge.className = 'compound-status known';

    document.getElementById('ec-compound-svg-wrap').innerHTML = `<svg viewBox="0 0 280 150" width="280" height="150" role="img" aria-label="${loc.name}">${comp.svg}</svg>`;
    document.getElementById('ec-compound-explanation').textContent = loc.explanation;
    document.getElementById('ec-edu-result').textContent =
      countProgress || ecExploredCount > 0
        ? (state.lang === 'fa'
            ? `ترکیب ${loc.name} (${comp.formula}) با پیوند ${loc.bondType} بررسی شد.`
            : `Inspected ${loc.name} (${comp.formula}), formed via ${loc.bondType.toLowerCase()} bonding.`)
        : t('exp2_edu_idle');

    if (countProgress) {
      ecExploredCount += 1;
      if (ecExploredCount >= 2 && !state.completed.includes('element-combiner')) {
        const summary =
          state.lang === 'fa'
            ? `تحلیل ${comp.formula} و پیوندهای تناوبی`
            : `Analyzed ${comp.formula} and periodic bonding`;
        markExperimentComplete('element-combiner', summary);
      }
    }
  }

  function renderHypotheticalResult(countProgress = true) {
    ecCurrentMode = { type: 'hypothetical', key: null };
    document.querySelectorAll('.preset-chip').forEach((chip) => chip.classList.remove('active'));

    const selectedObjs = ecSelectedSymbols.map((s) => ELEMENTS.find((e) => e.sym === s)).filter(Boolean);
    const hasNoble = selectedObjs.some((e) => e.fam === 'noble');
    const allMetals = selectedObjs.length >= 2 && selectedObjs.every((e) => ['alkali', 'alkaline', 'transition'].includes(e.fam));

    const badge = document.getElementById('ec-compound-badge');
    badge.className = 'compound-status hypothetical';
    document.getElementById('ec-compound-title').textContent =
      state.lang === 'fa'
        ? `${ecSelectedSymbols.join(' + ')} (ترکیب فرضی / تاییدنشده)`
        : `${ecSelectedSymbols.join(' + ')} (Hypothetical / Unpaired)`;

    let reason =
      state.lang === 'fa'
        ? `ترکیب انتخابی (${ecSelectedSymbols.join('، ')}) جزو ترکیبات پایدار شبیه‌سازی‌شده در این آزمایشگاه نیست.`
        : `This specific element combination (${ecSelectedSymbols.join(', ')}) is not one of the modeled stable compounds in this lab.`;

    if (ecSelectedSymbols.length === 1) {
      const elLoc = selectedObjs[0][state.lang] || selectedObjs[0].fa;
      badge.textContent = state.lang === 'fa' ? 'تک‌عنصر خالص' : 'Single Element';
      reason =
        state.lang === 'fa'
          ? `${elLoc.name} (${selectedObjs[0].sym}) یک عنصر خالص است. برای بررسی تشکیل ترکیب، دست‌کم یک عنصر مکمل دیگر (مثلاً فلز با نافلز، یا دو نافلز) انتخاب کنید.`
          : `${elLoc.name} (${selectedObjs[0].sym}) is a single pure element. Select at least one additional complementary element (such as a metal with a nonmetal, or two nonmetals) to test compound formation.`;
    } else if (hasNoble) {
      badge.textContent = state.lang === 'fa' ? 'بی‌اثر / بدون واکنش' : 'Inert / No Reaction';
      reason =
        state.lang === 'fa'
          ? 'یکی از عناصر انتخابی شما گاز نجیب (He، Ne یا Ar) است. گازهای نجیب لایه الکترونی بیرونی کامل دارند و در شرایط استاندارد ترکیب شیمیایی پایدار تشکیل نمی‌دهند.'
          : 'One of your selected elements is a Noble Gas (He, Ne, or Ar). Because noble gases already have full outer electron shells, they do not readily form compounds under standard conditions.';
    } else if (allMetals) {
      badge.textContent = state.lang === 'fa' ? 'فقط مخلوط فلزی (آلیاژ)' : 'Metallic Mixture Only';
      reason =
        state.lang === 'fa'
          ? 'دو فلز برای تشکیل ترکیب مولکولی یا یونی به یکدیگر الکترون منتقل نمی‌کنند؛ در حالت مذاب تنها یک مخلوط فیزیکی (آلیاژ) می‌سازند و نه یک ترکیب شیمیایی با فرمول ثابت.'
          : 'Two metals do not transfer electrons to form a molecular or ionic compound; when melted together they form physical mixtures (alloys) rather than stoichiometric chemical compounds.';
    } else {
      badge.textContent = state.lang === 'fa' ? 'خارج از کتابخانه ترکیبات پایدار' : 'Not in Stable Preset Library';
    }

    document.getElementById('ec-compound-explanation').textContent = reason;
    document.getElementById('ec-edu-result').textContent =
      state.lang === 'fa'
        ? `ترکیب ${ecSelectedSymbols.join(' + ')} ارزیابی شد: تفاوت میان ترکیبات پایدار و جفت‌های واکنش‌ناپذیر یا فرضی بررسی شد.`
        : `Evaluated ${ecSelectedSymbols.join(' + ')}: distinguished between stable compounds and unreactive or hypothetical pairings.`;

    document.getElementById('ec-compound-svg-wrap').innerHTML = `
      <svg viewBox="0 0 280 150" width="280" height="150" role="img" aria-label="Unpaired element diagram">
        <circle cx="95" cy="75" r="24" fill="rgba(245,158,11,0.18)" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="95" y="80" text-anchor="middle" fill="#fde68a" font-weight="700" font-size="14">${ecSelectedSymbols[0] || '?'}</text>
        <text x="140" y="80" text-anchor="middle" fill="#94a3b8" font-size="16">≠</text>
        <circle cx="185" cy="75" r="24" fill="rgba(148,163,184,0.14)" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="185" y="80" text-anchor="middle" fill="#cbd5e1" font-weight="700" font-size="14">${ecSelectedSymbols[1] || '—'}</text>
      </svg>
    `;

    if (countProgress) {
      ecExploredCount += 1;
      if (ecExploredCount >= 2 && !state.completed.includes('element-combiner')) {
        const summary =
          state.lang === 'fa'
            ? 'آزمایش قوانین پایداری ترکیبات و جدول تناوبی'
            : 'Tested compound stability and periodic rules';
        markExperimentComplete('element-combiner', summary);
      }
    }
  }

  function analyzeCustomSelection() {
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
      showCompoundResult(matchedKey, true);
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
          if (ecSelectedSymbols.length >= 3) ecSelectedSymbols.shift();
          ecSelectedSymbols.push(el.sym);
        }
        renderSelectedSlots();
      });
      grid.appendChild(tile);
    });
  }

  function refreshElementCombinerLang() {
    renderPeriodicTiles();
    inspectElement(ecInspectedElement);
    renderSelectedSlots();
    if (ecCurrentMode.type === 'compound' && ecCurrentMode.key) {
      showCompoundResult(ecCurrentMode.key, false);
    } else if (ecSelectedSymbols.length > 0) {
      renderHypotheticalResult(false);
    }
  }

  function initElementCombiner() {
    renderPeriodicTiles();

    document.querySelectorAll('.preset-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        playTone('drop');
        showCompoundResult(chip.dataset.compound, true);
      });
    });

    const combineBtn = document.getElementById('ec-combine-btn');
    if (combineBtn) combineBtn.addEventListener('click', analyzeCustomSelection);

    const resetBtn = document.getElementById('ec-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        ecSelectedSymbols = [];
        document.querySelectorAll('.preset-chip').forEach((chip) => chip.classList.remove('active'));
        renderSelectedSlots();
        playTone('click');
      });
    }

    inspectElement(ELEMENTS[0]);
    showCompoundResult('H2O', false);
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
    }
  };

  let rxSelected = 'vinegar-soda';
  let rxRunning = false;
  let rxProgress = 0;
  let rxParticles = [];
  let rxRafId = null;
  let rxObservedSet = new Set();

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
    } else if (rx.mode === 'precipitate' && rxProgress < 0.9) {
      for (let i = 0; i < 3; i++) {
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
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const rx = REACTIONS[rxSelected];

    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = '#0c1428';
    ctx.fillRect(0, 310, w, 50);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.lineWidth = 2;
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
    ctx.roundRect(bx + 4, liqTop, bw - 8, by + bh - liqTop - 4, [0, 0, 14, 14]);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.beginPath();
    ctx.ellipse(bx + bw / 2, liqTop, bw / 2 - 4, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    if (rx.mode === 'gas') {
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
      ctx.textAlign = 'center';
      ctx.fillText('CO₂(g)', 515, 134 - balloonR);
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
        ctx.roundRect(bx + 6, by + bh - 4 - layerH, bw - 12, layerH, [4, 4, 12, 12]);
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
      updateReactionTextUI();
      rxObservedSet.add(rxSelected);
      const summary = state.lang === 'fa' ? `مشاهده واکنش ${loc.title}` : `Observed ${loc.title}`;
      markExperimentComplete('reaction-observer', summary);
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
  let elxLoggedDone = false;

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
      if (elxLoggedDone || elxH2Vol >= 10) {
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
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(245, 20, 150, 44, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#e0f2fe';
    ctx.font = '700 13px monospace';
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
    ctx.roundRect(tx, ty + 20, tw, th - 20, [0, 0, 12, 12]);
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
        ctx.roundRect(tubeLeft + 2, tubeTop + 2, tubeW - 4, gasHeight, [10, 10, 0, 0]);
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
    ctx.roundRect(tx, ty, tw, th, [0, 0, 12, 12]);
    ctx.stroke();

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 13px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('2 H₂ : 1 O₂', 320, 220);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 11px sans-serif';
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

    if (elxH2Vol >= 10 && !elxLoggedDone) {
      elxLoggedDone = true;
      updateElectrolysisUI();
      const summary =
        state.lang === 'fa'
          ? 'تایید نسبت حجمی ۲ به ۱ گاز هیدروژن به اکسیژن'
          : 'Verified 2:1 H₂ to O₂ gas evolution';
      markExperimentComplete('water-electrolysis', summary);
    }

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

    if (slider && vDisplay) {
      slider.addEventListener('input', () => {
        elxVoltage = Number(slider.value);
        vDisplay.textContent = `${elxVoltage} V`;
        drawElectrolysisFrame();
      });
    }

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
  let molInspectedSet = new Set(['H2O']);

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
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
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
        z: (p1.z + p2.z) / 2 - 0.01,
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

    if (countProgress) {
      molInspectedSet.add(key);
    }

    const eduRes = document.getElementById('mol-edu-result');
    if (eduRes) {
      if (molInspectedSet.size >= 3) {
        eduRes.textContent =
          state.lang === 'fa'
            ? `${molInspectedSet.size} هندسه مولکولی در فضای سه‌بعدی بررسی شد (${Array.from(molInspectedSet).join('، ')}).`
            : `Inspected ${molInspectedSet.size} molecular geometries in 3D (${Array.from(molInspectedSet).join(', ')}).`;
      } else {
        eduRes.textContent = t('exp5_edu_idle');
      }
    }

    if (countProgress && molInspectedSet.size >= 3 && !state.completed.includes('molecule-builder')) {
      const summary =
        state.lang === 'fa'
          ? 'بررسی بیش از ۳ ساختار مولکولی سه‌بعدی'
          : 'Inspected 3+ 3D molecular structures';
      markExperimentComplete('molecule-builder', summary);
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
     LANGUAGE SWITCH HANDLER
     --------------------------------------------------------- */
  function applyLanguage() {
    updateLangUI();
    updateSoundUI();
    renderProgressUI();
    updateTopStatusLabel();

    renderAcidBaseView();
    refreshElementCombinerLang();
    updateReactionTextUI();
    drawReactionFrame();
    updateElectrolysisUI();
    drawElectrolysisFrame();
    updateMoleculeControlLabels();
    selectMolecule(molSelected, false);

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

    document.getElementById('hero-start-btn')?.addEventListener('click', () => {
      playTone('click');
      const nextExp = EXPERIMENT_IDS.find((id) => !state.completed.includes(id)) || EXPERIMENT_IDS[0];
      navigateTo(nextExp);
    });

    document.getElementById('mobile-menu-btn')?.addEventListener('click', openMobileDrawer);
    document.getElementById('sidebar-close-btn')?.addEventListener('click', closeMobileDrawer);
    document.getElementById('sidebar-backdrop')?.addEventListener('click', closeMobileDrawer);

    document.querySelectorAll('.lang-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lang = state.lang === 'fa' ? 'en' : 'fa';
        saveState();
        playTone('click');
        applyLanguage();
      });
    });

    document.querySelectorAll('.sound-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.soundEnabled = !state.soundEnabled;
        saveState();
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

    document.getElementById('reset-all-progress-btn')?.addEventListener('click', () => {
      playTone('click');
      openConfirmModal();
    });
    document.getElementById('confirm-close-btn')?.addEventListener('click', closeConfirmModal);
    document.getElementById('confirm-cancel-btn')?.addEventListener('click', closeConfirmModal);
    document.getElementById('confirm-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'confirm-modal') closeConfirmModal();
    });
    document.getElementById('confirm-accept-btn')?.addEventListener('click', () => {
      state = { ...defaultState, lang: state.lang, soundEnabled: state.soundEnabled };
      abTestedSet.clear();
      rxObservedSet.clear();
      elxLoggedDone = false;
      ecExploredCount = 0;
      molInspectedSet = new Set(['H2O']);
      saveState();
      renderProgressUI();
      closeConfirmModal();
      showToast(t('toast_reset_title'), t('toast_reset_msg'));
    });

    document.getElementById('clear-activity-btn')?.addEventListener('click', () => {
      state.activity = [];
      saveState();
      renderProgressUI();
      playTone('click');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
        closeConfirmModal();
        closeMobileDrawer();
      }
    });

    initAcidBase();
    initElementCombiner();
    initReactionObserver();
    initWaterElectrolysis();
    initMoleculeBuilder();

    applyLanguage();
    navigateTo('dashboard');
  }

  document.addEventListener('DOMContentLoaded', initApp);
})();
