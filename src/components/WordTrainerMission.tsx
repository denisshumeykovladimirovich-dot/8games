import { motion } from "framer-motion";
import {
  Heart, Globe, BookOpen, Brain, MessageCircle, Zap,
  Target, ListChecks, Layout, BarChart3, AlertTriangle,
  Lightbulb, GraduationCap, Languages, Puzzle, Quote
} from "lucide-react";
import denisImg from "@/assets/denis-portrait-optimized.jpg";
import missionFatherImg from "@/assets/word-trainer/mission-father.jpg";
import vocabularyBrainImg from "@/assets/word-trainer/vocabulary-brain.jpg";
import trainerFeaturesImg from "@/assets/word-trainer/trainer-features.jpg";

const section = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5, delay },
});

const WordTrainerMission = () => (
  <div className="mt-16 space-y-16">
    {/* ─── Author intro ─── */}
    <motion.section {...section(0)} className="flex flex-col md:flex-row items-center gap-8 bg-card rounded-2xl border border-border p-8">
      <img src={denisImg} alt="Денис Шумейко" className="w-28 h-28 rounded-full object-cover border-2 border-accent shadow-lg shrink-0" />
      <div>
        <div className="flex items-center gap-2 mb-2 text-accent">
          <Heart size={20} />
          <span className="text-sm font-semibold uppercase tracking-wide">Об авторе</span>
        </div>
        <p className="text-foreground leading-relaxed">
          Я — Денис Шумейко, бренд-архитектор, стратег и отец. Этот тренажёр слов я делаю не только для себя — в первую очередь он создан для обучения моего ребёнка и всех будущих поколений, которые будут жить в мире без языковых границ.
        </p>
      </div>
    </motion.section>

    {/* ─── Mission ─── */}
    <motion.section {...section(0.05)}>
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-xl bg-accent/10">
          <Globe size={24} className="text-accent" />
        </div>
        <h2 className="text-2xl md:text-3xl font-semibold text-foreground">Миссия тренажёра</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <p className="text-foreground leading-relaxed font-medium text-lg">
            Я искренне верю: 90% успеха в любом языке — это словарный запас.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Грамматику можно подтянуть позже, но если нет слов — нет понимания фильмов, нет живых диалогов, нет свободы думать и говорить на другом языке.
          </p>
          <p className="text-muted-foreground leading-relaxed">Я хочу, чтобы мой ребёнок и дети его поколения могли:</p>
          <ul className="space-y-3">
            {[
              { icon: MessageCircle, text: "свободно общаться на разных языках" },
              { icon: GraduationCap, text: "учиться, работать и путешествовать без «страха языка»" },
              { icon: Globe, text: "строить карьеру и бизнес в любой стране мира, потому что слова у них уже есть" },
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3">
                <Icon size={18} className="text-accent mt-0.5 shrink-0" />
                <span className="text-foreground">{text}</span>
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground leading-relaxed">
            Этот тренажёр — мой вклад в их будущее: простой инструмент, который можно открыть хоть сегодня и начать собирать свой язык «по кирпичикам».
          </p>
        </div>
        <img src={missionFatherImg} alt="Отец и ребёнок учат слова" className="w-full rounded-2xl shadow-lg border border-border" />
      </div>
    </motion.section>

    {/* ─── Кратко про тренажёр ─── */}
    <motion.section {...section(0.05)}>
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-xl bg-accent/10">
          <BookOpen size={24} className="text-accent" />
        </div>
        <h2 className="text-2xl md:text-3xl font-semibold text-foreground">Кратко про тренажёр</h2>
      </div>
      <p className="text-muted-foreground leading-relaxed mb-6">
        Мой тренажёр уже показывает главную идею: регулярная работа со словами даёт живой, прикладной результат в разговоре.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { icon: Languages, title: "3 языка", text: "Русский, английский, узбекский; вы сами выбираете язык списка и язык тренировки." },
          { icon: Puzzle, title: "Тематические категории", text: "Приветствия, люди, семья, числа, еда, профессии, город, транспорт, школа, погода, базовые глаголы и другие блоки." },
          { icon: Target, title: "Формат", text: "Вы видите слово или фразу, вводите перевод, сразу получаете проверку и видите счётчик правильных и ошибочных ответов." },
          { icon: AlertTriangle, title: "Ошибочные слова", text: "Отдельный список, чтобы целенаправленно добивать именно то, что плохо запоминается." },
          { icon: Layout, title: "Минимализм", text: "Словарный зал без рекламы и визуального шума: только слова, активное воспроизведение и честная статистика прогресса." },
        ].map(({ icon: Icon, title, text }) => (
          <div key={title} className="bg-card rounded-xl border border-border p-5">
            <Icon size={22} className="text-accent mb-3" />
            <h3 className="font-semibold text-foreground mb-1">{title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
          </div>
        ))}
      </div>
    </motion.section>

    {/* ─── Почему 90% ─── */}
    <motion.section {...section(0.05)}>
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-xl bg-accent/10">
          <Brain size={24} className="text-accent" />
        </div>
        <h2 className="text-2xl md:text-3xl font-semibold text-foreground">Почему 90% языка — это словарный запас</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        <img src={vocabularyBrainImg} alt="Мозг и словарный запас" className="w-full rounded-2xl shadow-lg border border-border" />
        <div className="space-y-5">
          {[
            { icon: BookOpen, title: "Понимание речи и текстов", text: "Даже с базовой грамматикой, но большим словарём вы понимаете фильмы, посты, инструкции и живые диалоги. Если слов мало, идеальная грамматика не спасает." },
            { icon: MessageCircle, title: "Умение говорить и писать", text: "Реальная коммуникация — это способность подобрать нужное слово «здесь и сейчас». Отсутствие ключевого слова блокирует разговор полностью." },
            { icon: Zap, title: "Гибкость и скорость мышления", text: "Чем шире словарь, тем легче переформулировать мысль, объяснить иначе. Большой запас снижает страх говорить." },
            { icon: Lightbulb, title: "Автоматизация грамматики", text: "Слова в устойчивых фразах несут грамматические модели. Частое повторение формирует языковое «чутьё», даже без толстых учебников." },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-3">
              <Icon size={20} className="text-accent mt-1 shrink-0" />
              <div>
                <h3 className="font-semibold text-foreground mb-0.5">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
              </div>
            </div>
          ))}
          <p className="text-sm text-muted-foreground italic border-l-2 border-accent pl-4">
            Если утрировать: грамматика — это 10% сервиса языка, словарный запас — 90% контента, без которого сервис бесполезен.
          </p>
        </div>
      </div>
    </motion.section>

    {/* ─── FAB ─── */}
    <motion.section {...section(0.05)}>
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-xl bg-accent/10">
          <ListChecks size={24} className="text-accent" />
        </div>
        <h2 className="text-2xl md:text-3xl font-semibold text-foreground">Как устроен тренажёр (FAB)</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div className="space-y-6">
          {[
            { icon: Languages, title: "Три языка в одном интерфейсе", desc: "В одном тренажёре собраны русский, английский и узбекский.", benefit: "Вы раскачиваете сразу несколько направлений, выстраиваете многослойную языковую базу и учитесь переключаться между языками, как это делают билингвы." },
            { icon: Puzzle, title: "Тематические категории", desc: "Слова группируются по жизненным темам.", benefit: "Вы не «зубрите» случайные слова, а собираете готовые наборы под конкретные сценарии. Язык сразу ощущается как практический инструмент." },
            { icon: Target, title: "Активный ввод перевода", desc: "Тренажёр просит ввести перевод вручную, а не выбрать вариант из списка.", benefit: "Мозг тренируется доставать слово из памяти с нуля, как в реальном диалоге. Слова начинают всплывать автоматически." },
            { icon: BarChart3, title: "Мгновенная проверка и счётчики", desc: "Каждое слово сразу проверяется, есть счётчик верных и ошибочных ответов.", benefit: "Вы видите прогресс в цифрах, ощущаете, как растёт словарный запас. Это даёт азарт и мотивацию." },
          ].map(({ icon: Icon, title, desc, benefit }) => (
            <div key={title} className="bg-card rounded-xl border border-border p-5">
              <div className="flex items-center gap-2 mb-2">
                <Icon size={20} className="text-accent" />
                <h3 className="font-semibold text-foreground">{title}</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-2">{desc}</p>
              <p className="text-sm text-foreground/80"><span className="font-medium text-accent">Выгода:</span> {benefit}</p>
            </div>
          ))}
        </div>
        <div className="space-y-6">
          {[
            { icon: AlertTriangle, title: "Список ошибочных слов", desc: "Все неверные ответы собираются в отдельный блок для целенаправленной работы.", benefit: "Тренажёр концентрируется на слабых местах. Пробелы закрываются быстрее." },
            { icon: Layout, title: "Минималистичный интерфейс", desc: "На экране только слова, поле ввода, кнопка проверки и статистика.", benefit: "Внимание не рассеивается, за 10–15 минут можно реально выучить небольшой блок лексики." },
            { icon: Brain, title: "Упор на словарный запас", desc: "Тренажёр заточен под накачку объёмного словаря через регулярное повторение.", benefit: "Вы вкладываете время в те самые 90% успеха. Чем больше слов доведено до автоматизма, тем увереннее вы понимаете речь и говорите." },
          ].map(({ icon: Icon, title, desc, benefit }) => (
            <div key={title} className="bg-card rounded-xl border border-border p-5">
              <div className="flex items-center gap-2 mb-2">
                <Icon size={20} className="text-accent" />
                <h3 className="font-semibold text-foreground">{title}</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-2">{desc}</p>
              <p className="text-sm text-foreground/80"><span className="font-medium text-accent">Выгода:</span> {benefit}</p>
            </div>
          ))}
          <img src={trainerFeaturesImg} alt="Функции тренажёра" className="w-full rounded-2xl shadow-lg border border-border" />
        </div>
      </div>
    </motion.section>

    {/* ─── Ключевое обещание ─── */}
    <motion.section {...section(0.05)} className="bg-card rounded-2xl border border-border p-8 md:p-12 text-center">
      <Quote size={32} className="text-accent mx-auto mb-4" />
      <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-6">Ключевое обещание</h2>
      <p className="text-muted-foreground mb-2 text-sm uppercase tracking-wide">Я делаю этот тренажёр как отец:</p>
      <blockquote className="text-foreground text-lg md:text-xl leading-relaxed max-w-3xl mx-auto mb-6 italic">
        «90% успеха в любом языке — это словарный запас. Этот тренажёр создан, чтобы вырастить именно его: без лишней теории, только слова, которые вы действительно используете в жизни.»
      </blockquote>
      <blockquote className="text-muted-foreground leading-relaxed max-w-3xl mx-auto italic">
        «Собирайте язык как конструктор: категория за категорией, слово за словом. Чем больше блоков вы освоите, тем свободнее будут чувствовать себя вы, ваши дети и те, кто придут после нас, в реальном общении и в большом мире.»
      </blockquote>
    </motion.section>
  </div>
);

export default WordTrainerMission;
