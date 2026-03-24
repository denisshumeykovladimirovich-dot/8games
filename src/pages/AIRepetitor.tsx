import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import mascotImg from "@/assets/ai-repetitor-mascot.png";
import denisImg from "@/assets/denis-portrait-optimized.jpg";
import problemImg from "@/assets/ai-repetitor/problem-homework.jpg";
import solutionImg from "@/assets/ai-repetitor/solution-happy-child.jpg";
import stepsImg from "@/assets/ai-repetitor/steps-photo.jpg";
import painPointsImg from "@/assets/ai-repetitor/pain-points-family.jpg";
import fearImg from "@/assets/ai-repetitor/fear-support.jpg";
import resultImg from "@/assets/ai-repetitor/result-success.jpg";
import audienceImg from "@/assets/ai-repetitor/audience-families.jpg";
import type { LucideIcon } from "lucide-react";
import {
  Camera, Brain, ClipboardCheck, MessageCircle, Heart, Shield, Star,
  CheckCircle, Sparkles, TrendingUp, Users, Clock, Zap, BookOpen,
  GraduationCap, Trophy, ArrowRight, BarChart3
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const TELEGRAM_BOT_URL = "https://t.me/AI_Repetitor_School_Bot";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: (i: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const MiniBarChart = ({ data, color, label }: { data: number[]; color: string; label: string }) => {
  const max = Math.max(...data);
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-end gap-1 h-16">
        {data.map((val, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            whileInView={{ height: `${(val / max) * 100}%` }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className="w-3 rounded-t-sm"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
      <span className="text-xs text-stone-500">{label}</span>
    </div>
  );
};

const CircleProgress = ({ percent, label, color }: { percent: number; label: string; color: string }) => {
  const r = 36;
  const c = 2 * Math.PI * r;
  const offset = c - (percent / 100) * c;
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-24 h-24">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r={r} fill="none" stroke="#e5e7eb" strokeWidth="6" />
          <motion.circle
            cx="40" cy="40" r={r} fill="none" stroke={color} strokeWidth="6" strokeLinecap="round"
            strokeDasharray={c} initial={{ strokeDashoffset: c }}
            whileInView={{ strokeDashoffset: offset }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-stone-800 font-bold text-lg">{percent}%</span>
      </div>
      <span className="text-xs text-stone-500 text-center leading-tight">{label}</span>
    </div>
  );
};

const StatCard = ({ icon: Icon, value, label, delay = 0 }: { icon: LucideIcon; value: string; label: string; delay?: number }) => (
  <motion.div
    variants={scaleIn}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    custom={delay}
    className="bg-white border border-amber-100 rounded-2xl p-5 text-center hover:shadow-lg hover:shadow-amber-100/50 transition-all duration-300"
  >
    <Icon className="w-6 h-6 text-amber-500 mx-auto mb-2" />
    <div className="text-2xl md:text-3xl font-bold text-stone-800 mb-1">{value}</div>
    <div className="text-xs text-stone-500">{label}</div>
  </motion.div>
);

const AIRepetitor = () => {
  return (
    <div className="min-h-screen bg-[#FFFDF7] text-stone-800 overflow-hidden">
      <Header />

      {/* ===== HERO ===== */}
      <section className="relative pt-28 pb-20 md:pt-40 md:pb-32 px-4">
        <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-amber-200/30 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-orange-200/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-40 right-10 w-[300px] h-[300px] bg-yellow-200/20 rounded-full blur-[80px] pointer-events-none" />

        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="flex-1 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-1.5 text-sm text-amber-700 mb-6">
              <Sparkles className="w-4 h-4" />
              AI-powered обучение
            </div>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 text-stone-900">
              Онлайн-друг для учёбы{" "}
              <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent">
                24/7 в Telegram
              </span>
            </h1>

            <p className="text-lg md:text-xl text-stone-600 mb-4 leading-relaxed max-w-xl">
              Помогает решить домашнее задание, объясняет <span className="text-stone-800 font-medium">как</span> и <span className="text-stone-800 font-medium">почему</span>, и проверяет, насколько ребёнок понял тему.
            </p>

            <p className="text-sm text-stone-400 mb-8 italic">
              Для школы, СОЧ и сложных тем — без стресса и слёз.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a
                href={TELEGRAM_BOT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold text-lg shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all duration-300 hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" />
                Попробовать бесплатно
              </a>
              <span className="text-sm text-stone-400">Нужен только Telegram</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative flex-shrink-0"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-amber-300/30 to-orange-300/20 rounded-full blur-3xl scale-110" />
            <img fetchPriority="high" loading="eager" decoding="async" src={mascotImg} alt="AI Repetitor — умный друг для учёбы" className="relative w-64 h-64 md:w-80 md:h-80 object-contain drop-shadow-2xl" />
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -top-4 -right-4 bg-white/90 backdrop-blur-md border border-amber-200 rounded-xl px-3 py-2 text-xs text-stone-700 shadow-md"
            >
              <span className="text-emerald-500 font-semibold">✓</span> Понял тему!
            </motion.div>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, delay: 0.5 }}
              className="absolute -bottom-2 -left-6 bg-white/90 backdrop-blur-md border border-amber-200 rounded-xl px-3 py-2 text-xs text-stone-700 shadow-md"
            >
              📸 Сфоткал задание
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section className="py-12 px-4 border-y border-amber-100">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard icon={Users} value="5 000+" label="Учеников" delay={0} />
          <StatCard icon={BookOpen} value="120K+" label="Решённых заданий" delay={1} />
          <StatCard icon={Clock} value="24/7" label="Доступность" delay={2} />
          <StatCard icon={TrendingUp} value="94%" label="Понимают тему" delay={3} />
        </div>
      </section>

      {/* ===== БЛОК 2: ПРОБЛЕМА ===== */}
      <section className="py-20 md:py-28 px-4 relative">
        <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-red-100/40 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-5xl mx-auto">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
            <span className="text-red-400 text-sm font-medium tracking-widest uppercase">Проблема</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-3 text-stone-900">Знакомо?</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-10 items-center">
            <motion.div
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="rounded-2xl overflow-hidden border border-stone-200 shadow-xl"
            >
              <img loading="lazy" decoding="async" src={problemImg} alt="Родители помогают ребёнку с домашкой" className="w-full h-auto object-cover" />
            </motion.div>
            <div className="grid gap-4">
              {[
                "Домашка затягивается до поздней ночи",
                "Ребёнок говорит: «Я не понял»",
                "Вы хотите помочь, но сами не знаете, как объяснить",
                "СОЧ и тесты пугают даже хороших учеников",
                "Через неделю ребёнок возвращается к теме и не может её решить",
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i}
                  className="flex items-start gap-3 bg-white border border-stone-200 rounded-xl p-4 hover:border-red-300 transition-colors shadow-sm"
                >
                  <span className="text-red-400 mt-0.5 font-bold text-lg">—</span>
                  <p className="text-stone-600">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={5}
            className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-2xl p-8 text-center"
          >
            <p className="text-stone-600 leading-relaxed text-lg">
              Так появляются <span className="font-semibold text-red-500">пробелы</span>.<br />
              Так пропадает <span className="font-semibold text-red-500">уверенность</span>.<br />
              Так школа становится <span className="font-semibold text-red-500">стрессом</span>.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== БЛОК 3: РЕШЕНИЕ ===== */}
      <section className="py-20 md:py-28 px-4 relative bg-gradient-to-b from-amber-50/50 to-transparent">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-100/30 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-5xl mx-auto">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center">
            <span className="text-blue-500 text-sm font-medium tracking-widest uppercase">Решение</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-6 text-stone-900">Это не просто репетитор</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 items-center mb-8">
            <div>
              <motion.p
                variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}
                className="text-lg md:text-xl text-stone-600 leading-relaxed mb-8"
              >
                Это <span className="font-semibold text-blue-600">умный онлайн-друг</span>,
                который всегда рядом и не даёт теме потеряться.
              </motion.p>

              <motion.div
                variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}
                className="inline-flex flex-col gap-6 bg-white border border-stone-200 rounded-2xl p-8 shadow-sm"
              >
                {[
                  { icon: Heart, text: "Не ругает", color: "text-pink-500" },
                  { icon: Clock, text: "Не торопит", color: "text-blue-500" },
                  { icon: Brain, text: "Объясняет сколько нужно", color: "text-purple-500" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
                      <item.icon className={`w-5 h-5 ${item.color}`} />
                    </div>
                    <span className="text-stone-700 font-medium">{item.text}</span>
                  </div>
                ))}
              </motion.div>
            </div>
            <motion.div
              variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}
              className="rounded-2xl overflow-hidden border border-stone-200 shadow-xl"
            >
              <img loading="lazy" decoding="async" src={solutionImg} alt="Радостный ребёнок учится" className="w-full h-auto object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== БЛОК 4: КАК ЭТО РАБОТАЕТ ===== */}
      <section className="py-20 md:py-28 px-4 relative">
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-emerald-100/30 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-5xl mx-auto">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-14">
            <span className="text-emerald-500 text-sm font-medium tracking-widest uppercase">Как это работает</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-3 text-stone-900">3 простых шага</h2>
          </motion.div>

          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="rounded-2xl overflow-hidden border border-stone-200 shadow-xl mb-10 max-w-2xl mx-auto"
          >
            <img loading="lazy" decoding="async" src={stepsImg} alt="Ребёнок фотографирует задание" className="w-full h-auto object-cover" />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Camera, emoji: "📸", color: "from-blue-50 to-purple-50", border: "border-blue-200",
                title: "Сфотографировать задание", desc: "Любая задача, тест, СОЧ или пример.",
              },
              {
                icon: Brain, emoji: "🧠", color: "from-purple-50 to-pink-50", border: "border-purple-200",
                title: "Получить объяснение", desc: "Шаг за шагом: что делать, зачем и почему.",
              },
              {
                icon: ClipboardCheck, emoji: "📝", color: "from-emerald-50 to-blue-50", border: "border-emerald-200",
                title: "Проверить знания", desc: "Короткие вопросы — ребёнок действительно понял.",
              },
            ].map((step, i) => (
              <motion.div
                key={i}
                variants={scaleIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className={`relative bg-gradient-to-br ${step.color} border ${step.border} rounded-2xl p-8 text-center hover:scale-[1.02] transition-transform duration-300 shadow-sm`}
              >
                <div className="text-4xl mb-4">{step.emoji}</div>
                <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 font-bold text-sm mx-auto mb-4">
                  {i + 1}
                </div>
                <h3 className="font-semibold text-stone-800 text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-stone-500">{step.desc}</p>
                {i < 2 && (
                  <ArrowRight className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 text-stone-300 w-6 h-6" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== БЛОК 5: ЧТО ЭТО РЕШАЕТ + ГРАФИКИ ===== */}
      <section className="py-20 md:py-28 px-4 relative bg-gradient-to-b from-orange-50/40 to-transparent">
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-purple-100/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-5xl mx-auto">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-14">
            <span className="text-purple-500 text-sm font-medium tracking-widest uppercase">Результаты</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-3 text-stone-900">Что это решает</h2>
          </motion.div>

          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="rounded-2xl overflow-hidden border border-stone-200 shadow-xl mb-10 max-w-3xl mx-auto"
          >
            <img loading="lazy" decoding="async" src={painPointsImg} alt="Счастливая семья" className="w-full h-auto object-cover" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <motion.div
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-6"
            >
              <h3 className="font-bold text-stone-800 text-lg mb-5 flex items-center gap-2">
                <Heart className="w-5 h-5 text-pink-500" /> Для ребёнка
              </h3>
              <ul className="space-y-3">
                {["Страх ошибок", "Непонимание темы", "Зависание над заданиями", "Ощущение «я не справлюсь»"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-stone-600">
                    <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}
              className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-6"
            >
              <h3 className="font-bold text-stone-800 text-lg mb-5 flex items-center gap-2">
                <Shield className="w-5 h-5 text-amber-500" /> Для родителей
              </h3>
              <ul className="space-y-3">
                {["Домашка до 2:00 ночи", "Конфликты и напряжение", "Чувство вины: «я не могу помочь»", "Тревога за СОЧ и оценки"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-stone-600">
                    <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="bg-white border border-stone-200 rounded-2xl p-8 shadow-sm"
          >
            <h3 className="text-center text-stone-700 font-semibold mb-8 flex items-center justify-center gap-2">
              <BarChart3 className="w-5 h-5 text-amber-500" />
              Улучшение показателей с AI Repetitor
            </h3>
            <div className="flex flex-wrap justify-center gap-10 md:gap-16">
              <CircleProgress percent={94} label="Понимают тему после объяснения" color="#8B5CF6" />
              <CircleProgress percent={87} label="Улучшили оценки за 1 месяц" color="#3B82F6" />
              <CircleProgress percent={91} label="Родители довольны результатом" color="#10B981" />
              <CircleProgress percent={78} label="Меньше стресса перед СОЧ" color="#F59E0B" />
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-8">
              <MiniBarChart data={[3, 5, 4, 7, 8, 9, 10, 9, 10]} color="#8B5CF6" label="Успеваемость" />
              <MiniBarChart data={[8, 7, 6, 5, 4, 3, 2, 2, 1]} color="#EF4444" label="Стресс (↓)" />
              <MiniBarChart data={[2, 3, 5, 6, 7, 8, 9, 9, 10]} color="#10B981" label="Уверенность" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== БЛОК 6: СТРАХ УПУЩЕННОГО ===== */}
      <section className="py-20 md:py-28 px-4 relative">
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-violet-100/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-5xl mx-auto">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-10">
            <span className="text-violet-500 text-sm font-medium tracking-widest uppercase">Важно</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3 text-stone-900">
              Если тема не понята сегодня —<br />завтра будет сложнее
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="rounded-2xl overflow-hidden border border-stone-200 shadow-xl mb-10 max-w-2xl mx-auto"
          >
            <img loading="lazy" decoding="async" src={fearImg} alt="Родитель поддерживает ребёнка" className="w-full h-auto object-cover" />
          </motion.div>

          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}
            className="relative flex flex-col md:flex-row items-center gap-4 md:gap-0 justify-between bg-white border border-stone-200 rounded-2xl p-8 mb-10 shadow-sm"
          >
            {[
              { time: "Сегодня", text: "Одна непонятная тема", color: "bg-yellow-400" },
              { time: "Через неделю", text: "Возврат в СОЧ", color: "bg-orange-400" },
              { time: "Через месяц", text: "Новая тема на старой основе", color: "bg-red-400" },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center flex-1">
                <div className={`w-4 h-4 rounded-full ${item.color} mb-3 shadow-lg`} />
                <span className="text-xs text-stone-400 mb-1">{item.time}</span>
                <span className="text-sm text-stone-600">{item.text}</span>
                {i < 2 && <div className="hidden md:block absolute" style={{ left: `${(i + 1) * 33}%`, top: "38%" }}>
                  <ArrowRight className="text-stone-300 w-5 h-5" />
                </div>}
              </div>
            ))}
          </motion.div>

          <motion.p
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}
            className="text-center text-stone-500 mb-10 text-lg"
          >
            И ребёнок просто <span className="text-violet-600 font-medium">перестаёт понимать</span>, даже если старается.
          </motion.p>

          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={3}
            className="bg-gradient-to-br from-violet-50 to-blue-50 border border-violet-200 rounded-2xl p-6"
          >
            <h3 className="font-semibold text-stone-800 mb-4">Онлайн-друг помогает:</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {["Вернуться к любой теме", "Вспомнить, как она решалась", "Восстановить логику", "Не допустить накопления пробелов"].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-stone-600 bg-white border border-stone-100 rounded-xl p-3 shadow-sm">
                  <Star className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== БЛОК 7: РЕЗУЛЬТАТ ===== */}
      <section className="py-20 md:py-28 px-4 relative bg-gradient-to-b from-emerald-50/40 to-transparent">
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-emerald-100/30 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-5xl mx-auto">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-14">
            <span className="text-emerald-500 text-sm font-medium tracking-widest uppercase">Трансформация</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-3 text-stone-900">Что меняется</h2>
          </motion.div>

          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="rounded-2xl overflow-hidden border border-stone-200 shadow-xl mb-10 max-w-3xl mx-auto"
          >
            <img loading="lazy" decoding="async" src={resultImg} alt="Радостный ребёнок показывает результат" className="w-full h-auto object-cover" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-4">
              {[
                { icon: GraduationCap, text: "Ребёнок увереннее отвечает", color: "text-blue-500" },
                { icon: Brain, text: "Понимает задания, а не угадывает", color: "text-purple-500" },
                { icon: Shield, text: "Спокойно идёт на СОЧ", color: "text-emerald-500" },
                { icon: Trophy, text: "Стабильные пятёрки", color: "text-amber-500" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i}
                  className="flex items-center gap-4 bg-white border border-stone-200 rounded-xl p-4 hover:border-emerald-300 transition-colors shadow-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
                    <item.icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <span className="text-stone-700 font-medium">{item.text}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}
              className="bg-gradient-to-br from-emerald-50 via-blue-50 to-purple-50 border border-emerald-200 rounded-2xl p-8 flex flex-col justify-center"
            >
              <h3 className="font-bold text-stone-800 text-xl mb-6">Идеал</h3>
              <div className="space-y-4 text-stone-600 text-lg leading-relaxed">
                <p>Учёба — <span className="font-semibold text-emerald-600">без страха</span>.</p>
                <p>Дом — <span className="font-semibold text-blue-600">без криков</span>.</p>
                <p>Ребёнок — <span className="font-semibold text-purple-600">с уверенностью</span>.</p>
                <p>Родители — <span className="font-semibold text-amber-600">спокойны</span>.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== БЛОК 8: ОБО МНЕ ===== */}
      <section className="py-20 md:py-28 px-4 relative">
        <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-blue-100/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-4xl mx-auto">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-10">
            <span className="text-blue-500 text-sm font-medium tracking-widest uppercase">Автор</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3 text-stone-900">Почему я сделал этого онлайн-друга</h2>
          </motion.div>

          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}
            className="flex flex-col md:flex-row items-center gap-8 bg-white border border-stone-200 rounded-2xl p-8 shadow-sm"
          >
            <div className="relative flex-shrink-0">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-200/40 to-orange-200/30 rounded-full blur-xl" />
              <img loading="lazy" decoding="async" src={denisImg} alt="Денис Шумейко" className="relative w-32 h-32 md:w-40 md:h-40 rounded-full object-cover shadow-xl border-2 border-amber-100" />
            </div>
            <div className="text-stone-600 leading-relaxed space-y-3">
              <p>Меня зовут <span className="font-semibold text-stone-800">Денис Шумейко</span>. Я отец.</p>
              <p>Когда я учился в школе, я часто не понимал темы. Было стыдно спрашивать. Было страшно ошибиться.</p>
              <p>Сегодня я вижу те же трудности у детей. И понимаю родителей, которые хотят помочь, но не всегда могут объяснить.</p>
              <p>Я сделал этот проект как <span className="font-semibold text-blue-600">поддержку для ребёнка</span> — умного друга, который всегда рядом.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== БЛОК 9: ДЛЯ КОГО ===== */}
      <section className="py-20 md:py-28 px-4 relative bg-gradient-to-b from-amber-50/40 to-transparent">
        <div className="absolute bottom-0 right-1/3 w-[300px] h-[300px] bg-purple-100/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-5xl mx-auto">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-10">
            <span className="text-purple-500 text-sm font-medium tracking-widest uppercase">Аудитория</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-3 text-stone-900">Для кого подходит</h2>
          </motion.div>

          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="rounded-2xl overflow-hidden border border-stone-200 shadow-xl mb-10 max-w-3xl mx-auto"
          >
            <img loading="lazy" decoding="async" src={audienceImg} alt="Счастливые семьи с детьми" className="w-full h-auto object-cover" />
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { icon: GraduationCap, text: "Школьники 1–11 классов", color: "text-blue-500" },
              { icon: Users, text: "Родители, которым важно понимание", color: "text-purple-500" },
              { icon: Heart, text: "Дети, которым нужен спокойный формат", color: "text-pink-500" },
              { icon: Trophy, text: "Семьи, где ценят результат без стресса", color: "text-amber-500" },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={scaleIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className="bg-white border border-stone-200 rounded-xl p-5 flex items-center gap-4 hover:shadow-md transition-all shadow-sm"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0">
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                </div>
                <span className="text-stone-700 font-medium">{item.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== БЛОК 10: FAQ ===== */}
      <section className="py-20 md:py-28 px-4">
        <div className="max-w-2xl mx-auto">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-10">
            <span className="text-emerald-500 text-sm font-medium tracking-widest uppercase">FAQ</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-3 text-stone-900">Частые вопросы</h2>
          </motion.div>

          <Accordion type="single" collapsible className="space-y-3">
            {[
              { q: "Это списывание?", a: "Нет. Сначала объяснение, потом проверка знаний. Бот проверяет, действительно ли ребёнок понял тему." },
              { q: "Подходит ли для СОЧ?", a: "Да. Можно разобрать задания, повторить темы и подготовиться без стресса." },
              { q: "Работает ли ночью?", a: "Да. Онлайн-друг доступен 24/7, без ограничений по времени." },
              { q: "Нужно ли что-то устанавливать?", a: "Нет. Только Telegram — ничего лишнего." },
            ].map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="bg-white border border-stone-200 rounded-xl px-5 data-[state=open]:border-amber-300 transition-colors shadow-sm"
              >
                <AccordionTrigger className="text-stone-800 font-medium hover:no-underline hover:text-amber-600 transition-colors">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-stone-500">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ===== ФИНАЛЬНЫЙ CTA ===== */}
      <section className="relative py-24 md:py-32 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-100/60 via-orange-100/40 to-yellow-100/30" />
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-amber-200/30 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-orange-200/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="relative inline-block mb-8">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-300/30 to-orange-300/20 rounded-full blur-2xl scale-150" />
              <img loading="lazy" decoding="async" src={mascotImg} alt="AI Repetitor" className="relative w-28 h-28 mx-auto drop-shadow-2xl" />
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-stone-900">
              Дайте ребёнку{" "}
              <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent">
                умного друга
              </span>{" "}
              для учёбы
            </h2>
            <p className="text-stone-500 text-lg mb-10 leading-relaxed">
              Без криков. Без слёз. Без упущенных тем.
            </p>
            <a
              href={TELEGRAM_BOT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-lg shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 transition-all duration-300 hover:-translate-y-1"
            >
              <MessageCircle className="w-5 h-5" />
              Попробовать бесплатно в Telegram
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AIRepetitor;
