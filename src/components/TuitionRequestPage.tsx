import { useState, useEffect, useCallback } from 'react';
import {
  ArrowLeft,
  GraduationCap,
  MapPin,
  MessageCircle,
  Send,
  CheckCircle2,
  Sparkles,
  BookOpen,
  DollarSign,
  User,
  ListOrdered,
  Filter,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { navigate } from '@/lib/navigation';
import type { SiteSettings, TuitionRequest } from '@/types/cms';

type TuitionRequestPageProps = {
  settings?: SiteSettings | null;
  brandName?: string;
};

export default function TuitionRequestPage({ settings, brandName = '' }: TuitionRequestPageProps) {
  const text = (key: string) => settings?.custom_texts?.[key] || '';
  const parseOptions = (value: string) => value.split('\n').map((line: string) => {
    const [value, ...labelParts] = line.split('|');
    return { value: value?.trim() || '', label: labelParts.join('|').trim() || value?.trim() || '' };
  }).filter((option: { value: string; label: string }) => option.value && option.label);
  const whatsappLink = (message: string) => {
    const base = settings?.custom_texts?.footer_wa_link || '';
    return base ? `${base}${base.includes('?') ? '&' : '?'}text=${encodeURIComponent(message)}` : '';
  };
  const classOptionsText = text('request_class_options');
  const daysOptionsText = text('request_days_options');
  const genderOptionsText = text('request_gender_options');
  const classOptions = parseOptions(classOptionsText);
  const daysOptions = parseOptions(daysOptionsText);
  const genderOptions = parseOptions(genderOptionsText);
  const defaultClass = classOptions[0]?.value || '';
  const defaultDays = daysOptions[0]?.value || '';
  const defaultGender = genderOptions[0]?.value || '';
  // Active Tab: 'form' (নতুন রিকোয়েস্ট) or 'live' (চলমান টিউশন রিকোয়েস্টসমূহ)
  const [activeTab, setActiveTab] = useState<'form' | 'live'>('form');

  // Guardian details (auto-remembered in localStorage)
  const [guardianName, setGuardianName] = useState(() => {
    return localStorage.getItem('ngt_cached_guardian_name') || '';
  });
  const [guardianPhone, setGuardianPhone] = useState(() => {
    return localStorage.getItem('ngt_cached_guardian_phone') || '';
  });
  const [guardianEmail, setGuardianEmail] = useState(() => {
    return localStorage.getItem('ngt_cached_guardian_email') || '';
  });

  // Tuition Details input state
  const [studentClass, setStudentClass] = useState('');
  const [subjects, setSubjects] = useState('');
  const [location, setLocation] = useState('');
  const [salaryBudget, setSalaryBudget] = useState('');
  const [daysPerWeek, setDaysPerWeek] = useState('');
  const [preferredGender, setPreferredGender] = useState('');
  const [preferredUniversity, setPreferredUniversity] = useState('');
  const [notes, setNotes] = useState('');

  // Form submission state
  const [submitting, setSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState<TuitionRequest | null>(null);

  // Live and My Requests state
  const [allRequests, setAllRequests] = useState<TuitionRequest[]>([]);
  const [myRequests, setMyRequests] = useState<TuitionRequest[]>([]);
  const [filterClass, setFilterClass] = useState('all');
  const [requestsLoading, setRequestsLoading] = useState(true);
  const [requestsError, setRequestsError] = useState('');
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (!studentClass && defaultClass) setStudentClass(defaultClass);
    if (!daysPerWeek && defaultDays) setDaysPerWeek(defaultDays);
    if (!preferredGender && defaultGender) setPreferredGender(defaultGender);
  }, [defaultClass, defaultDays, defaultGender, studentClass, daysPerWeek, preferredGender]);

  const loadPublicRequests = useCallback(async () => {
    setRequestsLoading(true);
    setRequestsError('');
    try {
      const { data, error } = await supabase
        .from('tuition_requests')
        .select('id,student_class,subjects,preferred_gender,preferred_university,salary_budget,days_per_week,location,notes,status,created_at')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Could not load public tuition requests:', error);
        setRequestsError(settings?.custom_texts?.request_load_error || '');
        setAllRequests([]);
        return;
      }
      setAllRequests((data || []) as TuitionRequest[]);
    } catch (error) {
      console.error('Could not load public tuition requests:', error);
      setRequestsError(settings?.custom_texts?.request_load_error || '');
      setAllRequests([]);
    } finally {
      setRequestsLoading(false);
    }
  }, [settings?.custom_texts?.request_load_error]);

  const loadMyRequests = useCallback((phone: string) => {
    const local = localStorage.getItem(`ngt_requests_${phone}`);
    if (local) {
      try {
        setMyRequests(JSON.parse(local));
      } catch (e) {
        console.warn(e);
      }
    }
  }, []);

  useEffect(() => {
    void loadPublicRequests();
    if (guardianPhone) {
      loadMyRequests(guardianPhone);
    }
  }, [guardianPhone, loadMyRequests, loadPublicRequests]);

  const handleSubmitRequest = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!guardianName.trim() || !guardianPhone.trim()) {
      setSubmitError(text('request_validation_contact'));
      return;
    }

    if (!subjects.trim() || !location.trim() || !salaryBudget.trim()) {
      setSubmitError(text('request_validation_details'));
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    try {
      localStorage.setItem('ngt_cached_guardian_name', guardianName.trim());
      localStorage.setItem('ngt_cached_guardian_phone', guardianPhone.trim());
      localStorage.setItem('ngt_cached_guardian_email', guardianEmail.trim());
    } catch (error) {
      console.warn('Could not remember guardian details in local storage:', error);
    }

    const newReq: Omit<TuitionRequest, 'id'> = {
      guardian_name: guardianName.trim(),
      guardian_phone: guardianPhone.trim(),
      guardian_email: guardianEmail.trim(),
      student_class: studentClass,
      subjects: subjects.trim(),
      preferred_gender: preferredGender,
      preferred_university: preferredUniversity,
      salary_budget: salaryBudget,
      days_per_week: daysPerWeek,
      location: location.trim(),
      notes: notes.trim(),
      status: 'pending',
    };

    try {
      const { data, error } = await supabase
        .from('tuition_requests')
        .insert([newReq])
        .select('*')
        .single();

      if (error || !data) {
        console.error('Could not submit tuition request:', error);
        setSubmitError(settings?.custom_texts?.request_submit_error || '');
        return;
      }
      const savedItem = data as TuitionRequest;

      saveLocalRequest(savedItem);

      const publicItem: TuitionRequest = {
        ...savedItem,
        guardian_name: '',
        guardian_phone: '',
        guardian_email: '',
      };
      setAllRequests(prev => [publicItem, ...prev.filter(r => r.id !== publicItem.id)]);
      setMyRequests(prev => [savedItem, ...prev.filter(r => r.id !== savedItem.id)]);
      setSubmittedSuccess(savedItem);

      setSubjects('');
      setNotes('');
    } catch (err) {
      console.error('Could not submit tuition request:', err);
      setSubmitError(settings?.custom_texts?.request_submit_error || '');
    } finally {
      setSubmitting(false);
    }
  };

  const saveLocalRequest = (req: TuitionRequest) => {
    try {
      const phone = req.guardian_phone;
      const existing = localStorage.getItem(`ngt_requests_${phone}`);
      const list: TuitionRequest[] = existing ? JSON.parse(existing) : [];
      const updated = [req, ...list.filter((r) => r.id !== req.id)];
      localStorage.setItem(`ngt_requests_${phone}`, JSON.stringify(updated));
    } catch (error) {
      console.warn('Could not store personal request history locally:', error);
    }

  };

  // Filter live requests by class
  const filteredLiveRequests = allRequests.filter(req => {
    if (filterClass === 'all') return true;
    return req.student_class.toLowerCase().includes(filterClass.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="container-max flex items-center justify-between py-4">
          <a href="/" onClick={(e) => { e.preventDefault(); navigate('/'); }} className="flex items-center gap-3 group">
            {settings?.custom_texts?.nav_logo_url && (
              <img
                src={settings.custom_texts.nav_logo_url}
                alt={brandName}
                className="w-10 h-10 object-contain group-hover:scale-105 transition-transform"
              />
            )}
            <span className="font-display text-lg font-bold tracking-tight text-slate-900">
              {brandName}
            </span>
          </a>

          <div className="flex items-center gap-3">
            <a
              href="/"
              onClick={(e) => { e.preventDefault(); navigate('/'); }}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-700 hover:text-indigo-600 bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-xl transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{text('tutors_back_home')}</span>
            </a>
            <a
              href="/tutors"
              onClick={(e) => { e.preventDefault(); navigate('/tutors'); }}
              className="hidden sm:inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-indigo-700 hover:text-indigo-800 bg-indigo-50 border border-indigo-200/80 px-4 py-2 rounded-xl transition-all"
            >
              <GraduationCap className="w-4 h-4" />
              <span>{text('nav_find_tutor')}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 pb-24">
        {/* Banner Section with SEO Keywords */}
        <section className="bg-gradient-to-b from-indigo-900 via-slate-900 to-indigo-950 text-white py-14 lg:py-18 relative overflow-hidden border-b border-slate-800">
          <div className="container-max relative z-10 text-center max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{text('request_badge')}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              {text('request_title')}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed font-medium">
              {text('request_description')}
            </p>

            {/* Navigation Tabs */}
            <div className="mt-8 inline-flex p-1.5 bg-slate-800/80 backdrop-blur rounded-2xl border border-slate-700/80 shadow-lg">
              <button
                type="button"
                onClick={() => setActiveTab('form')}
                className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                  activeTab === 'form'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Send className="w-4 h-4" />
                <span>{text('request_submit_tab')}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('live')}
                className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                  activeTab === 'live'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <ListOrdered className="w-4 h-4" />
                <span>{text('request_live_tab')} ({allRequests.length})</span>
              </button>
            </div>
          </div>
        </section>

        <section className="container-max mt-10 max-w-4xl">
          {activeTab === 'form' ? (
            /* TAB 1: TUITION REQUEST FORM */
            <div className="space-y-8">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm">
                <div className="border-b border-slate-100 pb-5 mb-6">
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
                    <BookOpen className="w-6 h-6 text-indigo-600" />
                    {text('request_form_heading')}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
                    {text('request_form_description')}
                  </p>
                </div>

                <form onSubmit={handleSubmitRequest} className="space-y-6">
                  {/* Guardian Personal Contact Section */}
                  <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200/80 space-y-4">
                    <h3 className="text-xs font-bold text-indigo-700 uppercase tracking-wider flex items-center gap-1.5">
                      <User className="w-4 h-4 text-indigo-600" />
                      {text('request_guardian_heading')}
                    </h3>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          {text('request_name_label')}
                        </label>
                        <input
                          type="text"
                          required
                          placeholder={text('request_name_placeholder')}
                          value={guardianName}
                          onChange={(e) => setGuardianName(e.target.value)}
                          className="w-full bg-white border border-slate-200 focus:border-indigo-500 rounded-xl p-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          {text('request_phone_label')}
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder={text('request_phone_placeholder')}
                          value={guardianPhone}
                          onChange={(e) => setGuardianPhone(e.target.value)}
                          className="w-full bg-white border border-slate-200 focus:border-indigo-500 rounded-xl p-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        {text('request_email_label')}
                      </label>
                      <input
                        type="email"
                        placeholder={text('request_email_placeholder')}
                        value={guardianEmail}
                        onChange={(e) => setGuardianEmail(e.target.value)}
                        className="w-full bg-white border border-slate-200 focus:border-indigo-500 rounded-xl p-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                      />
                    </div>
                  </div>

                  {/* Tuition Requirements Section */}
                  <div className="grid sm:grid-cols-2 gap-6">
                    {/* Class / Grade Level */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        {text('request_class_label')}
                      </label>
                      <select
                        value={studentClass}
                        onChange={(e) => setStudentClass(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-semibold text-slate-800 focus:outline-none focus:border-indigo-500"
                      >
                        {classOptions.map((option) => (
                          <option key={option.value} value={option.value}>{option.label}</option>
                        ))}
                      </select>
                    </div>

                    {/* Subjects */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        {text('request_subject_label')}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={text('request_subject_placeholder')}
                        value={subjects}
                        onChange={(e) => setSubjects(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-800 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    {/* Location */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        {text('request_location_label')}
                      </label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          placeholder={text('request_location_placeholder')}
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm font-medium text-slate-800 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    {/* Monthly Budget */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        {text('request_budget_label')}
                      </label>
                      <div className="relative">
                        <DollarSign className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          placeholder={text('request_budget_placeholder')}
                          value={salaryBudget}
                          onChange={(e) => setSalaryBudget(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm font-medium text-slate-800 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-6">
                    {/* Days per week */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        {text('request_days_label')}
                      </label>
                      <select
                        value={daysPerWeek}
                        onChange={(e) => setDaysPerWeek(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-semibold text-slate-800 focus:outline-none focus:border-indigo-500"
                      >
                        {daysOptions.map((option) => (
                          <option key={option.value} value={option.value}>{option.label}</option>
                        ))}
                      </select>
                    </div>

                    {/* Preferred Gender */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        {text('request_gender_label')}
                      </label>
                      <select
                        value={preferredGender}
                        onChange={(e) => setPreferredGender(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-semibold text-slate-800 focus:outline-none focus:border-indigo-500"
                      >
                        {genderOptions.map((option) => (
                          <option key={option.value} value={option.value}>{option.label}</option>
                        ))}
                      </select>
                    </div>

                    {/* Preferred Institution */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        {text('request_institution_label')}
                      </label>
                      <input
                        type="text"
                        placeholder={text('request_institution_placeholder')}
                        value={preferredUniversity}
                        onChange={(e) => setPreferredUniversity(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-800 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      {text('request_notes_label')}
                    </label>
                    <textarea
                      rows={3}
                      placeholder={text('request_notes_placeholder')}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-800 focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-emerald-600/20 transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2.5 text-base cursor-pointer"
                  >
                    {submitting ? (
                      <span>{text('request_submitting')}</span>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>{text('request_submit_button')}</span>
                      </>
                    )}
                  </button>
                  {submitError && (
                    <p role="alert" className="text-sm font-semibold text-rose-700 text-center">
                      {submitError}
                    </p>
                  )}
                </form>
              </div>

              {/* My Submitted Requests Box if any */}
              {myRequests.length > 0 && (
                <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
                  <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <ListOrdered className="w-5 h-5 text-indigo-600" />
                    {text('request_my_history')} ({myRequests.length})
                  </h3>

                  <div className="space-y-4">
                    {myRequests.map((req) => (
                      <div key={req.id} className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900 text-sm">{req.student_class}</span>
                            <span className="text-xs text-indigo-600 font-semibold">• {req.subjects}</span>
                          </div>
                          <p className="text-xs text-slate-500 mt-1 font-medium">
                            {text('request_area_prefix')} {req.location} | {text('request_budget_prefix')} {req.salary_budget} ({req.days_per_week})
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-bold px-3 py-1 rounded-full border ${
                            req.status === 'assigned'
                              ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                              : req.status === 'contacted'
                              ? 'bg-blue-100 text-blue-800 border-blue-300'
                              : 'bg-amber-100 text-amber-800 border-amber-300'
                          }`}>
                            {req.status === 'assigned' ? text('request_status_assigned') : req.status === 'contacted' ? text('request_status_contacted') : text('request_status_pending')}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* TAB 2: LIVE TUITION REQUESTS FEED (SHOWING ON WEBSITE) */
            <div className="space-y-6">
              {/* Filter Row */}
              <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-sm">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-indigo-600" />
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">{text('request_filter_label')}</span>
                  <select
                    value={filterClass}
                    onChange={(e) => setFilterClass(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-lg py-1.5 px-3 text-xs font-bold text-slate-800 focus:outline-none"
                  >
                    <option value="all">{text('dir_results_all')} ({allRequests.length})</option>
                    {classOptions.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={() => setActiveTab('form')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-xl transition-all shadow-sm cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{text('request_post_button')}</span>
                </button>
              </div>

              {/* Feed Grid */}
              <div className="grid md:grid-cols-2 gap-5">
                {requestsLoading && (
                  <p className="md:col-span-2 text-center text-slate-500 py-10">{text('request_loading')}</p>
                )}
                {!requestsLoading && requestsError && (
                  <p role="alert" className="md:col-span-2 text-center text-rose-700 py-10">{requestsError}</p>
                )}
                {!requestsLoading && !requestsError && filteredLiveRequests.length === 0 && (
                  <p className="md:col-span-2 text-center text-slate-500 py-10">{text('request_empty_title')}</p>
                )}
                {filteredLiveRequests.map((req) => {
                  const applyWaMsg = text('request_apply_message')
                    .replace('{brand_name}', brandName)
                    .replace('{class}', req.student_class)
                    .replace('{subjects}', req.subjects)
                    .replace('{location}', req.location);
                  const applyUrl = whatsappLink(applyWaMsg);

                  return (
                    <div
                      key={req.id}
                      className="bg-white border border-slate-200 hover:border-indigo-300 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                    >
                      <div>
                        {/* Header Status & Class */}
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200/80 px-2.5 py-1 rounded-lg">
                            {req.student_class}
                          </span>
                          <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                            req.status === 'assigned'
                              ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                              : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          }`}>
                            {req.status === 'assigned' ? `✓ ${text('request_status_assigned')}` : `● ${text('request_status_pending')}`}
                          </span>
                        </div>

                        {/* Subject */}
                        <h3 className="text-base font-bold text-slate-900 leading-snug mb-2">
                          {req.subjects}
                        </h3>

                        {/* Location & Budget Info */}
                        <div className="space-y-1.5 text-xs text-slate-600 mb-4">
                          <div className="flex items-center gap-1.5 font-medium">
                            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span>{text('request_area_prefix')} <strong className="text-slate-800">{req.location}</strong></span>
                          </div>

                          <div className="flex items-center gap-1.5 font-medium">
                            <DollarSign className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>{text('request_budget_prefix')} <strong className="text-emerald-700">{req.salary_budget}</strong> ({req.days_per_week})</span>
                          </div>

                          {req.preferred_university && (
                            <div className="flex items-center gap-1.5 font-medium text-slate-500">
                              <GraduationCap className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                              <span>{text('request_preference_prefix')} {req.preferred_university}</span>
                            </div>
                          )}

                          {req.notes && (
                            <p className="text-[11px] text-slate-500 italic bg-slate-50 p-2 rounded-lg mt-2 border border-slate-100">
                              "{req.notes}"
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Card Action for Tutors */}
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                        <span className="text-[10px] text-slate-400 font-medium">
                          {text('request_post_id_label')} #{req.id.slice(-6)}
                        </span>

                        <a
                          href={applyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 px-3.5 py-2 rounded-xl transition-all shadow-xs"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>{text('request_apply_button')}</span>
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Success Modal with 1-Click WhatsApp Direct Notification */}
      {submittedSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 text-center shadow-2xl border border-slate-200">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4 border border-emerald-200 shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">{text('request_submit_success_title')}</h3>
            <p className="text-sm text-slate-600 mt-2 font-medium leading-relaxed">
              {text('request_submit_success_desc')}
            </p>

            <div className="mt-6 pt-4 border-t border-slate-100 space-y-3">
              <a
                href={whatsappLink(
                  `আসসালামু আলাইকুম, আমি একটি টিউশন অনুরোধ জমা দিয়েছি:\n- অভিভাবক: ${submittedSuccess.guardian_name}\n- মোবাইল: ${submittedSuccess.guardian_phone}\n- ${submittedSuccess.student_class}\n- ${submittedSuccess.subjects}\n- এলাকা: ${submittedSuccess.location}\n- বাজেট: ${submittedSuccess.salary_budget}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-4 rounded-xl shadow-md transition-all text-sm hover:scale-105"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{text('request_notify_button')}</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setSubmittedSuccess(null);
                  setActiveTab('live');
                }}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2.5 px-4 rounded-xl text-xs transition-colors cursor-pointer"
              >
                {text('request_view_live_button')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-6 border-t border-slate-800 text-center text-xs font-medium">
        <div className="container-max">
          <p>© {brandName}. {text('request_footer_copyright')}</p>
        </div>
      </footer>
    </div>
  );
}
