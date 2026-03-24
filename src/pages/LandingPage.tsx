import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  TrendingUp, 
  Gamepad2, 
  BarChart3, 
  Clock, 
  ShieldCheck, 
  ArrowRight, 
  Star,
  Zap,
  AlertCircle,
  ChevronRight,
  Crown,
  Users,
  Calendar,
  Infinity as InfinityIcon,
  MessageCircle,
  Camera,
  Brain,
  ClipboardCheck
} from 'lucide-react';

const LandingPage = () => {
  const [timeLeft, setTimeLeft] = useState(3600); // 1 hour countdown for urgency

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const pricingPlans = [
    {
      name: "Пробный",
      price: "0",
      period: "7 дней",
      desc: "Попробуйте все возможности бесплатно",
      features: ["Все обучающие игры", "Базовые отчеты", "Доступ 24/7"],
      buttonText: "ПОПРОБОВАТЬ",
      highlight: false,
      icon: <Clock className="text-blue-500" />
    },
    {
      name: "Базовый",
      price: "12",
      period: "мес",
      desc: "Идеально для быстрого старта",
      features: ["Все обучающие игры", "Еженедельные отчеты", "AI-поддержка"],
      buttonText: "ВЫБРАТЬ",
      highlight: false,
      icon: <Zap className="text-amber-500" />
    },
    {
      name: "Семейный",
      price: "29",
      period: "3 мес",
      desc: "Для тех, кто ценит результат",
      features: ["До 3-х детей в аккаунте", "Расширенная аналитика", "Приоритет в чате"],
      buttonText: "ВЫБРАТЬ",
      highlight: false,
      icon: <Users className="text-emerald-500" />
    },
    {
      name: "Годовой",
      price: "89",
      period: "год",
      desc: "Самый популярный выбор",
      features: ["Экономия 40%", "Персональные рекомендации", "Все будущие игры года"],
      buttonText: "ВЫБРАТЬ",
      highlight: true,
      icon: <Star className="text-orange-500" fill="currentColor" />
    },
    {
      name: "Навсегда",
      price: "1000",
      period: "lifetime",
      desc: "Инвестиция в будущее на всю жизнь",
      features: ["Пожизненный доступ ко всему", "Личные консультации", "VIP-поддержка 24/7"],
      buttonText: "КУПИТЬ НАВСЕГДА",
      highlight: false,
      icon: <Crown className="text-purple-500" fill="currentColor" />,
      premium: true
    }
  ];

  return (
    <div className="min-h-screen bg-[#FFFDF7] font-sans text-stone-900 overflow-x-hidden">
      {/* Top Banner - Urgency */}
      <div className="bg-orange-500 text-white py-2 px-4 text-center text-sm font-bold sticky top-0 z-50 shadow-md">
        🔥 Акция: Скидка 40% для первых 100 семей! Осталось мест: <span className="bg-white text-orange-600 px-2 py-0.5 rounded ml-1">14</span>
      </div>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-6 overflow-hidden">
        <div className="absolute top-20 left-1/4 w-[600px] h-[600px] bg-amber-200/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-black mb-6 border border-emerald-200">
              <Zap size={16} fill="currentColor" /> РЕЗУЛЬТАТ ЗА 7 ДНЕЙ
            </div>
            <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] mb-6 tracking-tight">
              Ребёнок считает <span className="text-orange-500">быстрее</span> уже через неделю
            </h1>
            <p className="text-xl text-stone-500 font-bold mb-10 leading-relaxed max-w-lg">
              Превратите бесполезное время в телефоне в развитие навыков. Математические игры, которые затягивают сильнее мультфильмов.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/games" className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-5 rounded-2xl font-black text-xl shadow-xl shadow-orange-200 transition-all transform hover:scale-105 flex items-center justify-center gap-2">
                ПОПРОБОВАТЬ БЕСПЛАТНО <ArrowRight size={24} />
              </Link>
              <div className="flex items-center gap-3 px-4 py-2">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-stone-200 overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="user" />
                    </div>
                  ))}
                </div>
                <p className="text-sm font-bold text-stone-400">5000+ родителей уже с нами</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-white rounded-[3rem] p-4 shadow-2xl border-8 border-white relative overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80" 
                alt="Happy child learning" 
                className="rounded-[2.5rem] w-full h-[500px] object-cover"
              />
              {/* Floating Progress Card */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute bottom-10 right-10 bg-white p-6 rounded-3xl shadow-2xl border border-emerald-100 max-w-[200px]"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <TrendingUp size={18} className="text-emerald-600" />
                  </div>
                  <span className="text-xs font-black text-stone-400 uppercase">Прогресс</span>
                </div>
                <p className="text-2xl font-black text-stone-900">+42%</p>
                <p className="text-[10px] font-bold text-emerald-600">Скорость счёта выросла</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pain Points Section */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">Знакомо?</h2>
            <p className="text-stone-500 font-bold">Мы знаем, как сложно бывает родителю в цифровом мире</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: <Clock className="text-red-500" />, 
                title: "Бессмысленное время", 
                desc: "Ребёнок часами смотрит ролики или играет в «пустые» игры без пользы." 
              },
              { 
                icon: <AlertCircle className="text-orange-500" />, 
                title: "Стресс от учёбы", 
                desc: "Слёзы над домашкой и нежелание заниматься математикой убивают интерес." 
              },
              { 
                icon: <BarChart3 className="text-amber-500" />, 
                title: "Туман в результатах", 
                desc: "Вы не понимаете, что именно ребёнок знает, а где у него реальные пробелы." 
              }
            ].map((item, i) => (
              <div key={i} className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-stone-200/50 border border-stone-100">
                <div className="w-14 h-14 bg-stone-50 rounded-2xl flex items-center justify-center mb-6">
                  {item.icon}
                </div>
                <h3 className="text-xl font-black mb-4">{item.title}</h3>
                <p className="text-stone-500 font-bold leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder's Story Section */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-100/20 rounded-full blur-[150px] pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="bg-white rounded-[4rem] p-12 lg:p-20 shadow-2xl border border-orange-100 flex flex-col lg:flex-row gap-16 items-center">
            <div className="w-full lg:w-1/3 shrink-0">
              <div className="relative">
                <div className="absolute -inset-4 bg-orange-100 rounded-[3rem] rotate-3" />
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80" 
                  alt="Founder" 
                  className="relative rounded-[2.5rem] w-full aspect-square object-cover shadow-xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-lg border border-orange-50">
                  <p className="text-xs font-black text-stone-400 uppercase mb-1">Основатель</p>
                  <p className="font-black text-stone-900">Денис Шумейко</p>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-4xl font-black mb-8 leading-tight">
                Я создал это, потому что сам <span className="text-orange-500">зашел в тупик</span>.
              </h2>
              <div className="space-y-6 text-lg text-stone-600 font-bold leading-relaxed italic">
                <p>
                  «Я помню тот вечер, когда я в очередной раз сорвался на сына. Он сидел в телефоне, играя в какую-то бессмысленную игру, а я злился, потому что он не хотел делать уроки.»
                </p>
                <p>
                  «В тот момент я почувствовал ужасное бессилие. Я злился на него, но в глубине души понимал: я не могу предложить ему ничего взамен, что было бы так же интересно. Я чувствовал себя плохим отцом, который только запрещает, но не дает альтернативы.»
                </p>
                <p>
                  «Это бессилие стало точкой невозврата. Я решил: если я не могу забрать у него гаджет, я должен сделать так, чтобы гаджет стал его лучшим учителем.»
                </p>
              </div>
              <div className="mt-10 pt-10 border-t border-stone-100 flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white">
                  <Star fill="currentColor" size={24} />
                </div>
                <p className="text-stone-900 font-black">
                  Сегодня мой сын сам просит «поиграть в математику», а я больше не чувствую вины.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Telegram Bot Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-amber-50/50 pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="bg-white rounded-[4rem] p-8 lg:p-16 shadow-2xl border border-amber-100 flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-black mb-6">
                <MessageCircle size={16} fill="currentColor" /> ВАШ ЛИЧНЫЙ АССИСТЕНТ
              </div>
              <h2 className="text-4xl lg:text-5xl font-black mb-8 leading-tight">
                Онлайн-друг для учёбы <br />
                <span className="text-orange-500">24/7 в Telegram</span>
              </h2>
              <p className="text-xl text-stone-500 font-bold mb-10 leading-relaxed">
                Наш AI-репетитор помогает решить домашнее задание, объясняет <span className="text-stone-900">как</span> и <span className="text-stone-900">почему</span>, и проверяет, насколько ребёнок понял тему.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6 mb-10">
                {[
                  { icon: <Camera className="text-amber-500" />, title: "Сфоткал — решил", desc: "Просто отправьте фото задания" },
                  { icon: <Brain className="text-orange-500" />, title: "Объяснит тему", desc: "Не просто ответ, а понимание" },
                  { icon: <ClipboardCheck className="text-emerald-500" />, title: "Проверит знания", desc: "Тесты после каждой темы" },
                  { icon: <Zap className="text-blue-500" />, title: "Мгновенно", desc: "Ответ приходит за секунды" }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 bg-stone-50 rounded-xl flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-black text-stone-900">{item.title}</h4>
                      <p className="text-xs text-stone-400 font-bold">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <a 
                href="https://t.me/AI_Repetitor_School_Bot" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-stone-900 hover:bg-stone-800 text-white px-8 py-4 rounded-2xl font-black text-lg transition-all transform hover:scale-105"
              >
                ПОПРОБОВАТЬ В TELEGRAM <ArrowRight size={20} />
              </a>
            </div>

            <div className="w-full lg:w-[400px] relative">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-200/40 to-orange-200/40 rounded-full blur-3xl scale-110" />
              <div className="relative bg-stone-50 rounded-[3rem] p-6 border-8 border-white shadow-2xl">
                {/* Mock Telegram Chat */}
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center text-white text-[10px] font-black">AI</div>
                    <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-stone-100 max-w-[80%]">
                      <p className="text-xs font-bold text-stone-600">Привет! Пришли мне фото задачи, и мы разберем её вместе. 🦉</p>
                    </div>
                  </div>
                  <div className="flex gap-3 justify-end">
                    <div className="bg-orange-500 p-3 rounded-2xl rounded-tr-none shadow-sm text-white max-w-[80%]">
                      <p className="text-xs font-bold">Как решить это уравнение? [Фото]</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center text-white text-[10px] font-black">AI</div>
                    <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-stone-100 max-w-[80%]">
                      <p className="text-xs font-bold text-stone-600">Смотри, сначала перенесем иксы в одну сторону... Хочешь, объясню подробнее? ✨</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <div className="space-y-12">
                {[
                  { step: "01", title: "Ребёнок играет", desc: "Проходит увлекательные миссии: стрельба по ответам, гонки, пазлы. Он не учится — он побеждает." },
                  { step: "02", title: "Система анализирует", desc: "Мы фиксируем каждое действие, скорость реакции и типичные ошибки в реальном времени." },
                  { step: "03", title: "Вы видите результат", desc: "Получаете простой и понятный отчёт о прогрессе в Telegram. Никаких догадок." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="text-4xl font-black text-orange-200">{item.step}</div>
                    <div>
                      <h3 className="text-2xl font-black mb-2">{item.title}</h3>
                      <p className="text-stone-500 font-bold leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-5xl font-black mb-8 leading-tight">
                Развитие без давления <br /> и слёз
              </h2>
              <p className="text-xl text-stone-500 font-bold mb-10">
                Мы создали среду, где ошибка — это не повод для расстройства, а часть игры. Ребёнок учится на практике, не замечая нагрузки.
              </p>
              <div className="bg-emerald-50 p-8 rounded-[2.5rem] border border-emerald-100">
                <div className="flex items-center gap-4 mb-4">
                  <ShieldCheck className="text-emerald-600" size={32} />
                  <h4 className="text-xl font-black text-emerald-900">Безопасно и полезно</h4>
                </div>
                <p className="text-emerald-700 font-bold">Никакой рекламы, встроенных покупок и сомнительного контента. Только чистая польза.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Section - Key Value */}
      <section className="py-24 bg-stone-900 text-white rounded-[4rem] mx-4 lg:mx-10 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-orange-500/10 rounded-full blur-[100px]" />
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-black mb-6">Ваш личный дашборд контроля</h2>
            <p className="text-stone-400 font-bold text-xl">Всё, что нужно знать о прогрессе ребёнка, в одном месте</p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-[2.5rem]">
              <div className="flex justify-between items-start mb-8">
                <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
                  <Zap size={24} />
                </div>
                <span className="text-emerald-400 font-black text-sm">+15% сегодня</span>
              </div>
              <h4 className="text-stone-400 font-bold uppercase text-xs tracking-widest mb-2">Скорость и точность</h4>
              <p className="text-3xl font-black mb-4">1.2 сек / ответ</p>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-orange-500 w-[75%]" />
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-[2.5rem]">
              <div className="flex justify-between items-start mb-8">
                <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center">
                  <AlertCircle size={24} />
                </div>
                <span className="text-amber-400 font-black text-sm">Требует внимания</span>
              </div>
              <h4 className="text-stone-400 font-bold uppercase text-xs tracking-widest mb-2">Слабые зоны</h4>
              <p className="text-3xl font-black mb-4">Умножение на 7</p>
              <p className="text-stone-400 text-sm font-bold">Система автоматически добавит больше упражнений на эту тему.</p>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-[2.5rem]">
              <div className="flex justify-between items-start mb-8">
                <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                  <TrendingUp size={24} />
                </div>
                <span className="text-blue-400 font-black text-sm">Топ 5%</span>
              </div>
              <h4 className="text-stone-400 font-bold uppercase text-xs tracking-widest mb-2">Сравнение</h4>
              <p className="text-3xl font-black mb-4">Выше среднего</p>
              <p className="text-stone-400 text-sm font-bold">Ваш ребёнок прогрессирует быстрее 95% сверстников в этом месяце.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-32 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black mb-6">Выберите ваш план развития</h2>
            <p className="text-stone-500 font-bold text-xl">Инвестируйте в будущее ребёнка сегодня</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {pricingPlans.map((plan, i) => (
              <div 
                key={i} 
                className={`bg-white p-8 rounded-[2.5rem] shadow-xl border transition-all duration-300 flex flex-col ${
                  plan.highlight 
                    ? "border-orange-500 ring-4 ring-orange-100 scale-105 z-10" 
                    : plan.premium 
                      ? "border-purple-200 bg-gradient-to-b from-white to-purple-50/30" 
                      : "border-stone-100 hover:border-orange-200"
                }`}
              >
                {plan.highlight && (
                  <div className="bg-orange-500 text-white text-[10px] font-black uppercase tracking-widest py-1 px-3 rounded-full self-center mb-4">
                    Популярный
                  </div>
                )}
                <div className="w-12 h-12 bg-stone-50 rounded-2xl flex items-center justify-center mb-6">
                  {plan.icon}
                </div>
                <h3 className="text-xl font-black mb-2">{plan.name}</h3>
                <p className="text-stone-400 text-xs font-bold mb-6 leading-tight h-8">{plan.desc}</p>
                
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl font-black">${plan.price}</span>
                  <span className="text-stone-400 font-bold text-sm">/{plan.period}</span>
                </div>

                <ul className="space-y-4 mb-10 flex-1">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-2 text-xs font-bold text-stone-600">
                      <CheckCircle2 size={14} className={plan.premium ? "text-purple-500" : "text-emerald-500"} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link 
                  to="/games" 
                  className={`block w-full py-4 rounded-2xl font-black text-center text-sm transition-all ${
                    plan.highlight 
                      ? "bg-orange-500 text-white shadow-lg shadow-orange-200 hover:bg-orange-600" 
                      : plan.premium
                        ? "bg-purple-600 text-white shadow-lg shadow-purple-200 hover:bg-purple-700"
                        : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                  }`}
                >
                  {plan.buttonText}
                </Link>
              </div>
            ))}
          </div>
          
          <div className="mt-16 bg-white p-8 rounded-[3rem] border border-stone-100 shadow-lg max-w-3xl mx-auto text-center">
            <p className="text-stone-500 font-bold">
              * Только для первых 100 семей. Осталось <span className="text-orange-600 font-black">14 мест</span> по специальной цене.
            </p>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-white rounded-[4rem] p-16 border border-stone-100 shadow-xl text-center">
            <div className="flex justify-center gap-1 mb-8">
              {[1,2,3,4,5].map(i => <Star key={i} size={32} fill="#f97316" className="text-orange-500" />)}
            </div>
            <blockquote className="text-3xl font-black text-stone-900 mb-10 leading-tight">
              «Сын перестал бояться контрольных по математике. Теперь он лучший в классе по устному счёту! Игры реально затягивают, он сам просит позаниматься.»
            </blockquote>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-stone-200 mb-4 overflow-hidden">
                <img src="https://i.pravatar.cc/100?img=32" alt="Marina" />
              </div>
              <p className="font-black text-xl">Марина</p>
              <p className="text-stone-400 font-bold">Мама второклассника</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-orange-500 pointer-events-none" />
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl lg:text-6xl font-black text-white mb-8 leading-tight">
            Готовы увидеть прогресс <br /> своего ребёнка?
          </h2>
          <p className="text-orange-100 text-xl font-bold mb-12">
            Начните сегодня бесплатно. Осталось 12 доступов на сегодня.
          </p>
          <Link to="/games" className="inline-flex items-center gap-4 bg-white text-orange-600 px-12 py-6 rounded-[2rem] font-black text-2xl shadow-2xl transition-all transform hover:scale-105 active:scale-95">
            НАЧАТЬ БЕСПЛАТНО <ChevronRight size={32} />
          </Link>
          <div className="mt-12 flex justify-center gap-8">
            <div className="flex items-center gap-2 text-orange-100 font-bold">
              <ShieldCheck size={20} /> Безопасно
            </div>
            <div className="flex items-center gap-2 text-orange-100 font-bold">
              <Clock size={20} /> 2 минуты на старт
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-stone-100">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-stone-900 rounded-xl flex items-center justify-center text-white font-black">G</div>
            <span className="font-black text-xl tracking-tight">Games Academy</span>
          </div>
          <p className="text-stone-400 font-bold text-sm">© 2026 Games Academy. Все права защищены.</p>
          <div className="flex gap-6 text-stone-400 font-bold text-sm">
            <a href="#" className="hover:text-stone-900">Политика конфиденциальности</a>
            <a href="#" className="hover:text-stone-900">Условия использования</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
