import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen, Keyboard, Target, Brain, TrendingUp, Sprout, Heart, Shield, Eye, Sparkles } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AirplaneGame from "@/components/AirplaneGame";
import denisImg from "@/assets/denis-portrait-optimized.jpg";
import whyImportantImg from "@/assets/airplane-alphabet/why-important.jpg";
import childLearningImg from "@/assets/airplane-alphabet/child-learning.jpg";
import parentChildImg from "@/assets/airplane-alphabet/parent-child.jpg";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const benefits = [
  {
    icon: BookOpen,
    emoji: "📚",
    title: "Формирует навык чтения",
    description: "Ребёнок начинает воспринимать слово целиком.",
  },
  {
    icon: Keyboard,
    emoji: "⌨",
    title: "Развивает печатную моторную память",
    description: "Связка «глаз → мозг → пальцы» укрепляется.",
  },
  {
    icon: Target,
    emoji: "🎯",
    title: "Улучшает концентрацию",
    description: "Чтобы самолёт не упал, нужно удерживать фокус.",
  },
  {
    icon: Brain,
    emoji: "🧩",
    title: "Развивает самоконтроль",
    description: "Ошибки не наказываются резко, но влияют на результат.",
  },
  {
    icon: TrendingUp,
    emoji: "📈",
    title: "Даёт ощущение роста",
    description: "Каждое слово — это видимый шаг вперёд.",
  },
];

const gameFeatures = [
  "Система очков",
  "Жизни",
  "5 уровней сложности",
  "Визуальный список прогресса",
  "Пауза и перезапуск",
];

const AirplaneAlphabet = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 md:pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back */}
          <div className="mb-8">
            <Link to="/games" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Назад к играм
            </Link>
          </div>

          {/* About Me */}
          <section className="mb-16">
            <motion.div {...fadeUp} className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
              <img src={denisImg} alt="Denis Shumeyko" className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-primary/20 shadow-lg" />
              <div>
                <div className="flex flex-wrap gap-2 mb-3">
                  {["EdTech", "Игра", "Алфавит", "Дети"].map((tag) => (
                    <span key={tag} className="text-xs font-medium px-2.5 py-1 rounded-full bg-accent/10 text-accent">{tag}</span>
                  ))}
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                  ✈️ Самолётик <span className="text-primary">Алфавит</span>
                </h1>
                <p className="text-lg text-muted-foreground mb-1">Интерактивная обучающая игра для детей</p>
                <p className="text-muted-foreground max-w-xl">
                  Я создаю системные решения — не просто сайты, а среды развития.
                  Этот проект — часть моего личного пространства, где технологии помогают формировать мышление, дисциплину и интерес к знаниям.
                </p>
              </div>
            </motion.div>
          </section>

          {/* Game */}
          <motion.div {...fadeUp} className="mb-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Попробуйте прямо сейчас</h2>
            <p className="text-muted-foreground">Набирай буквы и слова, чтобы самолётик летел!</p>
          </motion.div>

          <AirplaneGame />
        </div>

        {/* ===== WHY IMPORTANT ===== */}
        <section className="py-20 md:py-28 px-4 mt-16">
          <div className="max-w-5xl mx-auto">
            <motion.div {...fadeUp} className="text-center mb-12">
              <span className="text-primary text-sm font-medium tracking-widest uppercase">Личная история</span>
              <h2 className="text-3xl md:text-5xl font-bold mt-3 text-foreground">💛 Почему для меня это важно</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 items-center mb-10">
              <motion.div {...fadeUp} className="rounded-2xl overflow-hidden border border-border shadow-xl">
                <img src={whyImportantImg} alt="Отец и сын за компьютером" className="w-full h-auto object-cover" />
              </motion.div>
              <motion.div {...fadeUp} className="space-y-4">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Эту игру я сделал прежде всего <span className="font-semibold text-foreground">для своего сына</span>.
                </p>
                <div className="space-y-3">
                  {[
                    "Чтобы изучение букв не превращалось в скучную обязанность",
                    "Чтобы цифровое время было развивающим",
                    "Чтобы ребёнок видел причинно-следственную связь между усилием и результатом",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 bg-card border border-border rounded-xl p-4 shadow-sm">
                      <Heart className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <p className="text-foreground">{item}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            <motion.div {...fadeUp} className="bg-primary/5 border border-primary/20 rounded-2xl p-8 text-center">
              <p className="text-foreground leading-relaxed text-lg mb-4">
                Самолёт поднимается только тогда, когда буквы введены правильно.<br />
                Ошибка — самолёт начинает снижаться.
              </p>
              <p className="text-muted-foreground font-medium">
                Это простая механика, но она формирует ключевую модель мышления:
              </p>
              <p className="text-primary font-bold text-xl mt-3">
                действие → концентрация → результат → радость → повторение
              </p>
            </motion.div>
          </div>
        </section>

        {/* ===== WHAT IS THIS GAME ===== */}
        <section className="py-20 md:py-28 px-4 bg-secondary/30">
          <div className="max-w-5xl mx-auto">
            <motion.div {...fadeUp} className="text-center mb-14">
              <span className="text-primary text-sm font-medium tracking-widest uppercase">О проекте</span>
              <h2 className="text-3xl md:text-5xl font-bold mt-3 text-foreground">🎮 Что это за игра</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 items-start">
              <motion.div {...fadeUp}>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  «Самолётик Алфавит» — обучающая пиксельная игра с прогрессией сложности:
                </p>
                <div className="space-y-3 mb-6">
                  {[
                    { level: 1, label: "Буквы" },
                    { level: 2, label: "Слоги из 2 букв" },
                    { level: 3, label: "Слова из 3 букв" },
                    { level: 4, label: "Слова из 4 букв" },
                    { level: 5, label: "Слова из 5 букв" },
                  ].map((l) => (
                    <div key={l.level} className="flex items-center gap-3 bg-card border border-border rounded-xl p-3">
                      <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm flex-shrink-0">
                        {l.level}
                      </div>
                      <span className="text-foreground font-medium">{l.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div {...fadeUp}>
                <div className="bg-card border border-border rounded-2xl p-6 mb-6">
                  <h3 className="font-bold text-foreground mb-4">Как играть:</h3>
                  <div className="space-y-3">
                    {[
                      "Видит слово на экране",
                      "Начинает печатать буквы",
                      "Самолёт поднимается за каждую правильную букву",
                      "За ошибку — мягкая корректировка",
                      "Завершённые слова отмечаются галочкой ✓",
                    ].map((step, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <span className="text-primary font-bold text-sm mt-0.5">{i + 1}.</span>
                        <p className="text-muted-foreground">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-card border border-border rounded-2xl p-6">
                  <h3 className="font-bold text-foreground mb-4">В игре есть:</h3>
                  <div className="flex flex-wrap gap-2">
                    {gameFeatures.map((f) => (
                      <span key={f} className="inline-flex items-center gap-1.5 text-sm bg-primary/10 text-primary px-3 py-1.5 rounded-full font-medium">
                        <Sparkles className="w-3.5 h-3.5" /> {f}
                      </span>
                    ))}
                  </div>
                </div>

                <motion.div {...fadeUp} className="mt-6 bg-primary/5 border border-primary/20 rounded-xl p-4 text-center">
                  <p className="text-foreground font-semibold">
                    Это не хаотичная «игрушка», а структурированный обучающий инструмент.
                  </p>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ===== BENEFITS ===== */}
        <section className="py-20 md:py-28 px-4">
          <div className="max-w-5xl mx-auto">
            <motion.div {...fadeUp} className="text-center mb-14">
              <span className="text-primary text-sm font-medium tracking-widest uppercase">Польза</span>
              <h2 className="text-3xl md:text-5xl font-bold mt-3 text-foreground">🧠 Чем игра полезна детям</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 items-center mb-10">
              <motion.div {...fadeUp} className="rounded-2xl overflow-hidden border border-border shadow-xl">
                <img src={childLearningImg} alt="Ребёнок учится печатать" className="w-full h-auto object-cover" />
              </motion.div>
              <div className="space-y-4">
                {benefits.map((b, i) => (
                  <motion.div
                    key={b.title}
                    {...fadeUp}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="flex items-start gap-4 bg-card border border-border rounded-xl p-4 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <b.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">{b.emoji} {b.title}</h3>
                      <p className="text-sm text-muted-foreground">{b.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===== FOR PARENTS ===== */}
        <section className="py-20 md:py-28 px-4 bg-secondary/30">
          <div className="max-w-5xl mx-auto">
            <motion.div {...fadeUp} className="text-center mb-12">
              <span className="text-primary text-sm font-medium tracking-widest uppercase">Для родителей</span>
              <h2 className="text-3xl md:text-5xl font-bold mt-3 text-foreground">Осознанное цифровое время</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <motion.div {...fadeUp} className="order-2 md:order-1">
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Я сам отец. И я честно задал себе вопрос: <span className="text-foreground font-semibold">что делает ребёнок, когда сидит в телефоне или за компьютером?</span>
                </p>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  {[
                    { icon: Shield, text: "Нет рекламы", color: "text-green-600" },
                    { icon: Eye, text: "Нет агрессивной анимации", color: "text-green-600" },
                    { icon: Brain, text: "Нет перегрузки внимания", color: "text-green-600" },
                    { icon: Heart, text: "Нет бессмысленного «залипания»", color: "text-green-600" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-2 bg-card border border-border rounded-xl p-3">
                      <item.icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${item.color}`} />
                      <p className="text-sm text-foreground font-medium">{item.text}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-card border border-border rounded-2xl p-6">
                  <p className="text-sm text-muted-foreground mb-3">Есть только:</p>
                  <div className="flex flex-wrap gap-2">
                    {["Фокус", "Буквы", "Движение", "Результат"].map((w) => (
                      <span key={w} className="bg-primary text-primary-foreground px-4 py-2 rounded-full font-bold text-sm">
                        {w}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div {...fadeUp} className="order-1 md:order-2 rounded-2xl overflow-hidden border border-border shadow-xl">
                <img src={parentChildImg} alt="Отец и сын вместе" className="w-full h-auto object-cover" />
              </motion.div>
            </div>

            <motion.div {...fadeUp} className="mt-10 bg-card border border-border rounded-2xl p-8">
              <p className="text-muted-foreground leading-relaxed mb-4">
                Эта игра — не замена живому обучению. Это инструмент, который:
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  "Помогает закрепить алфавит",
                  "Снижает сопротивление к обучению",
                  "Делает повторение приятным",
                ].map((t, i) => (
                  <div key={i} className="flex items-center gap-2 bg-primary/5 rounded-xl p-4">
                    <Sparkles className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground font-medium">{t}</span>
                  </div>
                ))}
              </div>
              <p className="text-foreground font-semibold mt-6 text-center text-lg">
                Если вы родитель, который задумывается о качестве цифровой среды ребёнка — эта игра создана именно для вас.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ===== PHILOSOPHY ===== */}
        <section className="py-20 md:py-28 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div {...fadeUp}>
              <span className="text-primary text-sm font-medium tracking-widest uppercase">Философия</span>
              <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-8 text-foreground">🌱 Философия проекта</h2>
            </motion.div>

            <motion.div {...fadeUp} className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Я верю, что будущее формируется не громкими лозунгами,<br />
                а <span className="text-foreground font-semibold">маленькими системными решениями</span>.
              </p>

              <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8">
                <p className="text-foreground text-lg leading-relaxed mb-4">
                  Если ребёнок с детства видит, что:
                </p>
                <p className="text-primary font-bold text-2xl md:text-3xl mb-4">
                  знание = движение вверх
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  то во взрослой жизни развитие будет ассоциироваться с ростом, а не с обязанностью.
                </p>
              </div>

              <div className="bg-card border border-border rounded-2xl p-8">
                <Sprout className="w-12 h-12 text-primary mx-auto mb-4" />
                <p className="text-foreground text-xl font-bold mb-2">
                  Самолётик — это символ.
                </p>
                <p className="text-muted-foreground text-lg">
                  Он поднимается тогда, когда ребёнок старается.<br />
                  И в этом — вся идея.
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AirplaneAlphabet;
