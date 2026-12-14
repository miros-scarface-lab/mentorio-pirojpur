UPDATE public.site_settings
SET
  hero_title = CASE
    WHEN hero_title IS NULL OR hero_title = 'Find Your Perfect Tutor Anytime, Anywhere'
    THEN 'আপনার প্রয়োজনের উপযুক্ত শিক্ষক খুঁজে নিন'
    ELSE hero_title
  END,
  hero_description = CASE
    WHEN hero_description IS NULL OR hero_description = 'Find the right tutor with confidence. Connect with verified, experienced tutors and start learning with purpose.'
    THEN 'অভিজ্ঞ ও যাচাইকৃত শিক্ষকদের সঙ্গে সরাসরি যোগাযোগ করে আত্মবিশ্বাসের সঙ্গে পড়াশোনা এগিয়ে নিন।'
    ELSE hero_description
  END,
  hero_badge_text = CASE
    WHEN hero_badge_text IS NULL OR hero_badge_text = '100% Commission-Free Platform'
    THEN 'শিক্ষা ও টিউশন সেবা'
    ELSE hero_badge_text
  END,
  features_title = CASE
    WHEN features_title IS NULL OR features_title = 'Why Choose Mentorio Pirojpur'
    THEN 'কেন আমাদের সেবা বেছে নেবেন?'
    ELSE features_title
  END,
  features_subtitle = CASE
    WHEN features_subtitle IS NULL OR features_subtitle = 'Built to connect students and qualified tutors seamlessly.'
    THEN 'শিক্ষার্থী, অভিভাবক ও শিক্ষকদের জন্য সহজ ও নির্ভরযোগ্য সংযোগ।'
    ELSE features_subtitle
  END,
  how_it_works_title = CASE
    WHEN how_it_works_title IS NULL OR how_it_works_title = 'How Mentorio Pirojpur Works'
    THEN 'যেভাবে শিক্ষক খুঁজে পাবেন'
    ELSE how_it_works_title
  END,
  how_it_works_subtitle = CASE
    WHEN how_it_works_subtitle IS NULL OR how_it_works_subtitle = 'Four simple steps to get started.'
    THEN 'সহজ কয়েকটি ধাপে উপযুক্ত শিক্ষকের সঙ্গে যুক্ত হন।'
    ELSE how_it_works_subtitle
  END,
  directory_title = CASE
    WHEN directory_title IS NULL OR directory_title = 'Tutors and tuition opportunities'
    THEN 'আমাদের যাচাইকৃত শিক্ষকমণ্ডলী'
    ELSE directory_title
  END,
  directory_subtitle = CASE
    WHEN directory_subtitle IS NULL OR directory_subtitle = 'Explore verified expert tutors and current learning opportunities.'
    THEN 'অভিজ্ঞ শিক্ষকদের প্রোফাইল দেখুন এবং সরাসরি যোগাযোগ করুন।'
    ELSE directory_subtitle
  END,
  testimonials_title = CASE
    WHEN testimonials_title IS NULL OR testimonials_title = 'Loved by Students, Parents & Tutors'
    THEN 'ব্যবহারকারীদের অভিজ্ঞতা'
    ELSE testimonials_title
  END,
  testimonials_subtitle = CASE
    WHEN testimonials_subtitle IS NULL OR testimonials_subtitle = 'Read real feedback from our community.'
    THEN 'অভিভাবক, শিক্ষার্থী ও শিক্ষকদের মতামত পড়ুন।'
    ELSE testimonials_subtitle
  END,
  cta_title = CASE
    WHEN cta_title IS NULL OR cta_title = 'Find your perfect tutor or tuition in minutes'
    THEN 'সহজেই খুঁজে নিন আপনার পছন্দের শিক্ষক'
    ELSE cta_title
  END,
  cta_description = CASE
    WHEN cta_description IS NULL OR cta_description = 'Find tutors and tuitions directly — fast and simple, 100% commission free.'
    THEN 'কোনো কমিশন ছাড়াই সরাসরি শিক্ষকের সঙ্গে যোগাযোগ করুন।'
    ELSE cta_description
  END,
  cta_badge_text = CASE
    WHEN cta_badge_text IS NULL OR cta_badge_text = 'Available on Web & Mobile'
    THEN 'ওয়েব ও মোবাইলে সহজে ব্যবহারযোগ্য'
    ELSE cta_badge_text
  END,
  footer_description = CASE
    WHEN footer_description IS NULL OR footer_description = 'Connect with expert tutors who will help you achieve your academic goals.'
    THEN 'অভিজ্ঞ শিক্ষকদের সঙ্গে যুক্ত হয়ে পড়াশোনায় কাঙ্ক্ষিত সাফল্য অর্জন করুন।'
    ELSE footer_description
  END,
  location = CASE
    WHEN location IS NULL OR location IN ('Dhaka, Bangladesh', 'Pirojpur, Chittagong, Bangladesh')
    THEN 'পিরোজপুর, বরিশাল, বাংলাদেশ'
    ELSE location
  END,
  custom_texts = $cms$
  {
    "nav_logo_url": "/Blue_and_Yellow_Modern_Next_Generation_Academy_Logo.png",
    "nav_whatsapp_btn": "হোয়াটসঅ্যাপে যোগাযোগ",
    "nav_home": "হোম",
    "nav_find_tutor": "শিক্ষক খুঁজুন",
    "nav_tutor_request": "টিউশনের অনুরোধ",
    "nav_contact": "যোগাযোগ",
    "nav_login": "প্রবেশ করুন",
    "nav_features": "সুবিধাসমূহ",
    "nav_how_it_works": "যেভাবে কাজ করে",
    "nav_testimonials": "মতামত",
    "nav_toggle_menu": "মেনু খুলুন বা বন্ধ করুন",
    "hero_stat_1": "যাচাইকৃত শিক্ষক",
    "hero_stat_2": "কমিশনমুক্ত সেবা",
    "hero_stat_3": "সরাসরি যোগাযোগ",
    "hero_btn_find_tutor": "শিক্ষক খুঁজুন",
    "hero_btn_tuition_post": "টিউশন খুঁজছেন?",
    "hero_btn_how_it_works": "যেভাবে কাজ করে",
    "hero_btn_secondary": "শিক্ষক হতে যোগাযোগ করুন",
    "hero_stat_students": "শিক্ষার্থীদের পাশে",
    "hero_stat_verified": "যাচাইকৃত",
    "hero_category_heading": "আপনার প্রয়োজনের সেবা বেছে নিন",
    "hero_category_subheading": "পছন্দের শিক্ষকের সঙ্গে সহজে যুক্ত হন",
    "hero_category_1_title": "স্কুল ও কলেজ",
    "hero_category_1_desc": "প্রতিটি শ্রেণির জন্য অভিজ্ঞ শিক্ষক",
    "hero_category_2_title": "অনলাইন পাঠ",
    "hero_category_2_desc": "যেকোনো স্থান থেকে সরাসরি অনলাইন ক্লাস",
    "hero_category_3_title": "বিষয়ভিত্তিক শিক্ষক",
    "hero_category_3_desc": "বিষয় ও এলাকা অনুযায়ী শিক্ষক বেছে নিন",
    "hero_category_4_title": "ভর্তি প্রস্তুতি",
    "hero_category_4_desc": "বিশ্ববিদ্যালয় ও ভর্তি পরীক্ষায় সহায়তা",
    "feat_badge": "আমাদের সুবিধাসমূহ",
    "feat_1_title": "অভিজ্ঞ ও যাচাইকৃত শিক্ষক",
    "feat_1_desc": "দক্ষ ও যাচাইকৃত শিক্ষকদের প্রোফাইল থেকে পছন্দের শিক্ষক বেছে নিন।",
    "feat_2_title": "সরাসরি যোগাযোগ",
    "feat_2_desc": "অভিভাবক ও শিক্ষকের মধ্যে সরাসরি যোগাযোগের সুবিধা।",
    "feat_3_title": "কমিশনমুক্ত সেবা",
    "feat_3_desc": "কোনো মধ্যস্বত্বভোগী বা লুকানো ফি ছাড়াই সেবা নিন।",
    "feat_4_title": "শিক্ষক হিসেবে এগিয়ে যান",
    "feat_4_desc": "শিক্ষার্থীদের সঙ্গে কাজ করে নিজের অভিজ্ঞতা ও সুনাম গড়ে তুলুন।",
    "feat_5_title": "নিরাপদ ও নির্ভরযোগ্য",
    "feat_5_desc": "প্রোফাইলের তথ্য যাচাই করে আস্থার সঙ্গে শিক্ষক নির্বাচন করুন।",
    "feat_6_title": "সহজে শিক্ষক খুঁজুন",
    "feat_6_desc": "বিষয়, শ্রেণি ও এলাকা অনুযায়ী উপযুক্ত শিক্ষক বেছে নিন।",
    "how_it_works_badge": "সহজ প্রক্রিয়া",
    "how_it_works_step_prefix": "ধাপ",
    "step_1_title": "শিক্ষক খুঁজুন",
    "step_1_desc": "বিষয়, শ্রেণি ও এলাকা অনুযায়ী শিক্ষক দেখুন অথবা অনুরোধ পাঠান।",
    "step_1_image_url": "https://images.pexels.com/photos/265076/pexels-photo-265076.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "step_2_title": "প্রোফাইল যাচাই করুন",
    "step_2_desc": "শিক্ষকের যোগ্যতা, অভিজ্ঞতা ও পড়ানোর বিষয় জেনে নিন।",
    "step_2_image_url": "https://images.pexels.com/photos/6502728/pexels-photo-6502728.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "step_3_title": "সরাসরি যোগাযোগ করুন",
    "step_3_desc": "পছন্দের শিক্ষকের সঙ্গে ফোন বা হোয়াটসঅ্যাপে কথা বলুন।",
    "step_3_image_url": "https://images.pexels.com/photos/5212350/pexels-photo-5212350.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "step_4_title": "পড়াশোনা শুরু করুন",
    "step_4_desc": "সময় ও সম্মানী ঠিক করে সরাসরি পড়ানো শুরু করুন।",
    "step_4_image_url": "https://images.pexels.com/photos/31290544/pexels-photo-31290544.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "stats_title": "বিশ্বস্ত শিক্ষক নেটওয়ার্ক",
    "stats_subtitle": "শিক্ষার্থী ও অভিভাবকদের জন্য নির্ভরযোগ্য শিক্ষক খোঁজার সহজ মাধ্যম।",
    "stat_1_val": "২০+",
    "stat_1_label": "দক্ষ শিক্ষক",
    "stat_2_val": "৫০+",
    "stat_2_label": "শিক্ষার্থীকে সহায়তা",
    "stat_3_val": "বিভিন্ন",
    "stat_3_label": "পাঠ্যবিষয়",
    "stat_4_val": "সরাসরি",
    "stat_4_label": "যোগাযোগের সুবিধা",
    "stats_map_title": "পিরোজপুর ও আশেপাশে আমাদের সেবা",
    "stats_map_subtitle": "পিরোজপুরের বিভিন্ন এলাকায় উপযুক্ত শিক্ষক খুঁজে পেতে আমাদের সঙ্গে যোগাযোগ করুন।",
    "stats_map_cities": "পিরোজপুর",
    "stats_map_area_title": "পিরোজপুর, বাংলাদেশ",
    "stats_map_area_subtitle": "হোম ও অনলাইন পড়াশোনার সহায়তা",
    "cta_bullet_1": "কোনো লুকানো ফি নেই",
    "cta_bullet_2": "শিক্ষকের সঙ্গে সরাসরি যোগাযোগ",
    "cta_bullet_3": "যাচাইকৃত প্রোফাইল",
    "cta_btn_primary": "হোয়াটসঅ্যাপে যোগাযোগ করুন",
    "cta_btn_secondary": "ফোনে যোগাযোগ করুন",
    "cta_placeholder_img": "",
    "footer_banner_title": "আজই উপযুক্ত শিক্ষক খুঁজুন",
    "footer_banner_subtitle": "শিক্ষার্থী, অভিভাবক ও শিক্ষকদের জন্য নির্ভরযোগ্য সংযোগ।",
    "footer_quick_links": "দ্রুত লিংক",
    "footer_contact_title": "যোগাযোগ",
    "footer_social_title": "আমাদের সেবা",
    "footer_copyright": "© ২০২৬ Mentorio Pirojpur। সর্বস্বত্ব সংরক্ষিত।",
    "footer_bottom_text": "শিক্ষার্থীদের সাফল্যের জন্য নিবেদিত।",
    "footer_support_links": "হোম টিউশন, অনলাইন টিউশন, বিষয়ভিত্তিক শিক্ষক, পিরোজপুর এলাকা",
    "footer_whatsapp_label": "হোয়াটসঅ্যাপে যোগাযোগ",
    "footer_email_label": "ইমেইলে যোগাযোগ",
    "footer_phone_suffix": "হোয়াটসঅ্যাপ",
    "footer_fb_link": "",
    "footer_insta_link": "",
    "footer_wa_link": "https://wa.me/8801318126412",
    "footer_linkedin_link": "",
    "testimonials_badge": "অভিভাবক ও শিক্ষার্থীদের মতামত",
    "testimonials_empty": "এখনও কোনো মতামত প্রকাশ করা হয়নি।",
    "dir_btn_view_all": "সকল শিক্ষক দেখুন",
    "dir_btn_view_profile": "প্রোফাইল ও কাজের বিবরণ",
    "dir_empty_title": "বর্তমানে কোনো শিক্ষক তালিকাভুক্ত নেই",
    "dir_empty_subtitle": "নতুন শিক্ষকদের তথ্য শিগগিরই যোগ করা হবে।",
    "tutors_back_home": "হোমে ফিরে যান",
    "tutors_page_title": "আমাদের অভিজ্ঞ ও যাচাইকৃত শিক্ষক",
    "tutors_page_subtitle": "শিক্ষকদের প্রোফাইল দেখুন এবং সরাসরি যোগাযোগ করুন।",
    "tutor_modal_close": "বন্ধ করুন",
    "tutor_modal_contact": "হোয়াটসঅ্যাপে যোগাযোগ",
    "tutor_modal_contact_msg": "হ্যালো! আমি {tutor_name}-এর প্রোফাইল দেখে যোগাযোগ করছি।",
    "tutor_modal_about": "শিক্ষক পরিচিতি",
    "tutor_modal_info": "সাধারণ তথ্য",
    "tutor_modal_subjects": "পড়ানোর বিষয়সমূহ",
    "tutor_modal_location": "পড়ানোর এলাকা",
    "filter_all": "সকল শিক্ষক",
    "filter_1_label": "প্রকৌশল",
    "filter_1_keyword": "engineering,eng,প্রকৌশল,ইঞ্জিনিয়ারিং,eee,cse,ce,me",
    "filter_2_label": "গণিত",
    "filter_2_keyword": "math,গণিত",
    "filter_3_label": "মনোবিজ্ঞান",
    "filter_3_keyword": "psychology,মনোবিজ্ঞান",
    "filter_4_label": "পরিসংখ্যান",
    "filter_4_keyword": "stat,statistics,পরিসংখ্যান",
    "filter_5_label": "",
    "filter_5_keyword": "",
    "filter_6_label": "",
    "filter_6_keyword": "",
    "dir_badge": "যাচাইকৃত শিক্ষক তালিকা",
    "dir_filter_label": "বিষয়ভিত্তিক তালিকা:",
    "dir_results_all": "সকল শিক্ষক",
    "dir_empty_search_title": "কোনো শিক্ষক পাওয়া যায়নি",
    "dir_empty_search_desc": "অন্য বিভাগ নির্বাচন করে আবার চেষ্টা করুন।",
    "dir_reset_filters": "সব শিক্ষক দেখুন",
    "tutors_verified_label": "জন যাচাইকৃত শিক্ষক",
    "tutors_filter_all_results": "সকল শিক্ষক",
    "tutor_subjects_label": "পড়ানোর বিষয়সমূহ",
    "tutor_location_fallback": "পিরোজপুর",
    "tutor_project_count": "টি কাজ",
    "tutor_call_label": "সরাসরি ফোন করুন",
    "tutor_profile_close": "শিক্ষকের প্রোফাইল বন্ধ করুন",
    "tutor_student_level_label": "শিক্ষার্থীর স্তর",
    "tutor_projects_title": "প্রজেক্ট, গবেষণা ও কাজের বিবরণ",
    "tutor_projects_description": "কাজের নমুনা দেখতে কোনো প্রজেক্ট নির্বাচন করুন।",
    "tutor_projects_empty": "এখনও কোনো কাজের নমুনা যোগ করা হয়নি।",
    "tutor_projects_empty_desc": "অভিজ্ঞতা জানতে সরাসরি শিক্ষকের সঙ্গে যোগাযোগ করুন।",
    "tutor_project_view": "বিস্তারিত দেখুন",
    "tutor_project_article": "আরও দেখুন",
    "tutor_project_full_description": "বিস্তারিত বিবরণ",
    "tutor_project_no_description": "কোনো অতিরিক্ত বিবরণ যোগ করা হয়নি।",
    "tutor_project_contact_title": "এই কাজ সম্পর্কে শিক্ষকের সঙ্গে কথা বলুন",
    "tutor_project_contact_desc": "কাজ বা টিউশন বিষয়ে সরাসরি যোগাযোগ করুন।",
    "tutor_project_back": "শিক্ষকের প্রোফাইলে ফিরুন",
    "tutor_project_image_label": "কাজের নমুনা",
    "tutor_project_image_button": "ছবি বড় করে দেখুন",
    "tutor_project_detail_badge": "প্রজেক্ট ও কাজের বিবরণ",
    "tutor_project_instructor_label": "শিক্ষক",
    "tutor_project_link_heading": "মূল কাজের লিংক",
    "qi_trigger": "জরুরি তথ্য বা প্রশ্ন",
    "qi_welcome": "আসসালামু আলাইকুম! দ্রুত তথ্য সহায়তায় স্বাগতম। নিচের একটি প্রশ্ন বেছে নিন।",
    "qi_title": "দ্রুত তথ্য সহায়তা",
    "qi_status": "স্বয়ংক্রিয় সহায়তা",
    "qi_toggle_label": "দ্রুত তথ্য সহায়তা খুলুন বা বন্ধ করুন",
    "qi_clear": "আবার শুরু করুন",
    "qi_action_label": "হোয়াটসঅ্যাপে যোগাযোগ করুন",
    "qi_question_prompt": "একটি প্রশ্ন বেছে নিন:",
    "qi_empty": "প্রশ্নোত্তর শিগগিরই যোগ করা হবে।",
    "qi_disabled": "উত্তর পেতে উপরের একটি প্রশ্ন বেছে নিন।",
    "request_badge": "অভিভাবক ও শিক্ষকের জন্য বিনামূল্যের সেবা",
    "request_title": "টিউটর খুঁজতে অনুরোধ পাঠান",
    "request_description": "শিক্ষার্থীর প্রয়োজন ও আপনার বাজেট জানালে আমরা উপযুক্ত শিক্ষক খুঁজতে সহায়তা করব।",
    "request_submit_tab": "নতুন অনুরোধ",
    "request_live_tab": "প্রকাশিত টিউশন",
    "request_form_heading": "টিউশনের প্রয়োজনীয় তথ্য দিন",
    "request_form_description": "তথ্য জমা দিলে আমাদের টিম উপযুক্ত শিক্ষকের সঙ্গে যোগাযোগে সহায়তা করবে।",
    "request_guardian_heading": "অভিভাবকের যোগাযোগের তথ্য",
    "request_name_label": "আপনার নাম *",
    "request_name_placeholder": "আপনার নাম লিখুন",
    "request_phone_label": "মোবাইল নম্বর *",
    "request_phone_placeholder": "যেমন: ০১৩১২৩৪৫৬৭৮",
    "request_email_label": "ইমেইল (ঐচ্ছিক)",
    "request_email_placeholder": "আপনার ইমেইল লিখুন",
    "request_class_label": "শিক্ষার্থীর শ্রেণি / পর্যায় *",
    "request_class_options": "Class 1 - 5|প্রাথমিক, ১ম–৫ম শ্রেণি\nClass 6 - 8 (জেএসসি)|৬ষ্ঠ–৮ম শ্রেণি\nSSC (৯ম / ১০ম শ্রেণি)|এসএসসি / ৯ম–১০ম শ্রেণি\nHSC (১ম / ২য় বর্ষ)|এইচএসসি / ১ম–২য় বর্ষ\nবিশ্ববিদ্যালয় ভর্তি পরীক্ষা|বিশ্ববিদ্যালয় ভর্তি প্রস্তুতি\nO-Level / A-Level|ও-লেভেল / এ-লেভেল\nঅন্যান্য|অন্যান্য",
    "request_subject_label": "যে বিষয়গুলো পড়াতে হবে *",
    "request_subject_placeholder": "যেমন: পদার্থবিজ্ঞান, উচ্চতর গণিত",
    "request_location_label": "পড়ানোর এলাকা *",
    "request_location_placeholder": "যেমন: পিরোজপুর সদর",
    "request_budget_label": "মাসিক সম্মানী *",
    "request_budget_placeholder": "যেমন: ৮,০০০–১০,০০০ টাকা",
    "request_days_label": "সপ্তাহে কত দিন?",
    "request_days_options": "সপ্তাহে ৩ দিন|সপ্তাহে ৩ দিন\nসপ্তাহে ৪ দিন|সপ্তাহে ৪ দিন\nসপ্তাহে ৫ দিন|সপ্তাহে ৫ দিন\nসপ্তাহে ৬ দিন|সপ্তাহে ৬ দিন",
    "request_gender_label": "শিক্ষকের পছন্দ",
    "request_gender_options": "Any|যেকোনো\nMale|পুরুষ শিক্ষক\nFemale|নারী শিক্ষিকা",
    "request_institution_label": "শিক্ষকের প্রতিষ্ঠান (ঐচ্ছিক)",
    "request_institution_placeholder": "যেমন: প্রস্টু, বুয়েট বা ঢাবি",
    "request_notes_label": "অতিরিক্ত তথ্য (ঐচ্ছিক)",
    "request_notes_placeholder": "আপনার বিশেষ প্রয়োজন লিখুন",
    "request_submit_button": "টিউশনের অনুরোধ জমা দিন",
    "request_submitting": "জমা হচ্ছে...",
    "request_my_history": "আপনার জমা দেওয়া অনুরোধ",
    "request_area_prefix": "এলাকা:",
    "request_budget_prefix": "বাজেট:",
    "request_preference_prefix": "পছন্দ:",
    "request_status_assigned": "শিক্ষক নিশ্চিত হয়েছে",
    "request_status_contacted": "যোগাযোগ করা হয়েছে",
    "request_status_pending": "শিক্ষক খোঁজা হচ্ছে",
    "request_post_id_label": "অনুরোধ নম্বর:",
    "request_apply_button": "পড়াতে যোগাযোগ করুন",
    "request_apply_message": "আসসালামু আলাইকুম! {brand_name}-এ প্রকাশিত টিউশনটি পড়াতে আগ্রহী: {class} — {subjects}, এলাকা: {location}।",
    "request_loading": "তথ্য লোড হচ্ছে...",
    "request_filter_label": "শ্রেণি অনুযায়ী দেখুন:",
    "request_post_button": "নতুন অনুরোধ পাঠান",
    "request_empty_title": "এখনও কোনো টিউশন অনুরোধ প্রকাশিত হয়নি।",
    "request_load_error": "অনুরোধের তথ্য লোড করা যায়নি। পরে আবার চেষ্টা করুন।",
    "request_submit_error": "অনুরোধ জমা দেওয়া যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।",
    "request_validation_contact": "নাম ও মোবাইল নম্বর দিন।",
    "request_validation_details": "বিষয়, এলাকা ও বাজেট পূরণ করুন।",
    "request_submit_success_title": "আপনার অনুরোধ জমা হয়েছে!",
    "request_submit_success_desc": "আমরা আপনার তথ্য পেয়েছি। উপযুক্ত শিক্ষক খুঁজে পেলে যোগাযোগ করা হবে।",
    "request_notify_button": "হোয়াটসঅ্যাপে বিস্তারিত পাঠান",
    "request_view_live_button": "প্রকাশিত টিউশন দেখুন",
    "request_footer_copyright": "সর্বস্বত্ব সংরক্ষিত।",
    "seo_home_title": "পিরোজপুরে শিক্ষক খুঁজুন",
    "seo_tutors_title": "অভিজ্ঞ ও যাচাইকৃত শিক্ষক",
    "seo_request_title": "টিউশনের অনুরোধ পাঠান",
    "seo_admin_title": "প্রশাসক প্যানেল",
    "seo_description": "পিরোজপুরে অভিজ্ঞ শিক্ষক খুঁজুন এবং কোনো কমিশন ছাড়াই সরাসরি যোগাযোগ করুন।"
  }$cms$::jsonb || COALESCE(custom_texts, '{}'::jsonb),
  updated_at = now()
WHERE singleton = true;
