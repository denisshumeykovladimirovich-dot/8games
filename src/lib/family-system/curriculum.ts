import { DayCurriculum } from './types';

export const CURRICULUM: DayCurriculum[] = [
    // --- STAGE 1: NATURE (1-7) ---
    {
        day: 1,
        title: "Большое дерево",
        goal: "Различать базовые формы",
        rewardObjectId: "tree_1",
        steps: [
            { type: 'find', instruction: "Найди все круги", targetLabel: "Круг", missionType: 'find_shape' },
            { type: 'voice', instruction: "Как называется эта фигура?", targetLabel: "Круг", missionType: 'find_shape' },
            { type: 'find', instruction: "Найди все квадраты", targetLabel: "Квадрат", missionType: 'find_shape' },
            { type: 'voice', instruction: "Какого цвета этот квадрат?", targetLabel: "Квадрат", missionType: 'find_shape' },
            { type: 'build', instruction: "Выбери, где посадим дерево", targetLabel: "Круг", missionType: 'find_shape' }
        ]
    },
    {
        day: 2,
        title: "Зеленый куст",
        goal: "Знакомство с цветами",
        rewardObjectId: "bush",
        steps: [
            { type: 'find', instruction: "Найди красные фигуры", targetLabel: "Красный", missionType: 'find_color' },
            { type: 'voice', instruction: "Какого цвета этот треугольник?", targetLabel: "Зеленый", missionType: 'find_color' },
            { type: 'find', instruction: "Найди зеленые фигуры", targetLabel: "Зеленый", missionType: 'find_color' },
            { type: 'voice', instruction: "Это круг или квадрат?", targetLabel: "Круг", missionType: 'find_shape' },
            { type: 'build', instruction: "Добавим кустик в наш парк", missionType: 'combination', targetLabel: "Синий Квадрат" }
        ]
    },
    {
        day: 3,
        title: "Яркий цветок",
        goal: "Форма и цвет",
        rewardObjectId: "flower",
        steps: [
            { type: 'find', instruction: "Найди синий квадрат", missionType: 'combination', targetLabel: "Синий Квадрат" },
            { type: 'voice', instruction: "Скажи: 'синий квадрат'", missionType: 'combination', targetLabel: "Синий Квадрат" },
            { type: 'find', instruction: "Найди желтый круг", missionType: 'combination', targetLabel: "Желтый Круг" },
            { type: 'voice', instruction: "Это солнце похоже на круг?", missionType: 'find_shape', targetLabel: "Круг" },
            { type: 'build', instruction: "Посадим цветы у дорожки", missionType: 'combination', targetLabel: "Красный Треугольник" }
        ]
    },
    {
        day: 4,
        title: "Каменная дорожка",
        goal: "Логические ряды",
        rewardObjectId: "path",
        steps: [
            { type: 'find', instruction: "Найди два треугольника", missionType: 'find_shape', targetLabel: "Треугольник" },
            { type: 'voice', instruction: "Сколько углов у треугольника?", missionType: 'find_shape', targetLabel: "Треугольник" },
            { type: 'turn', instruction: "Сначала папа, потом ты!", missionType: 'find_shape', targetLabel: "Круг" },
            { type: 'voice', instruction: "Куда ведет эта дорожка?", missionType: 'find_shape', targetLabel: "Круг" },
            { type: 'build', instruction: "Выложим дорожку из камней", missionType: 'find_shape', targetLabel: "Квадрат" }
        ]
    },
    {
        day: 5,
        title: "Уютная скамейка",
        goal: "Сравнение размеров",
        rewardObjectId: "bench",
        steps: [
            { type: 'find', instruction: "Найди маленькие фигуры", missionType: 'size_comparison', targetLabel: "Маленький" },
            { type: 'voice', instruction: "Эта фигура большая или маленькая?", missionType: 'size_comparison', targetLabel: "Маленький" },
            { type: 'find', instruction: "Найди большие квадраты", missionType: 'size_comparison', targetLabel: "Большой" },
            { type: 'voice', instruction: "Кто будет сидеть на скамейке?", missionType: 'find_shape', targetLabel: "Квадрат" },
            { type: 'build', instruction: "Поставим скамейку в тени", missionType: 'find_shape', targetLabel: "Круг" }
        ]
    },
    {
        day: 6,
        title: "Уличный фонарь",
        goal: "Свет и тень",
        rewardObjectId: "lamp",
        steps: [
            { type: 'find', instruction: "Найди желтые фигуры", missionType: 'find_color', targetLabel: "Желтый" },
            { type: 'voice', instruction: "Когда нам нужен фонарь?", missionType: 'find_color', targetLabel: "Желтый" },
            { type: 'find', instruction: "Найди синие фигуры", missionType: 'find_color', targetLabel: "Синий" },
            { type: 'voice', instruction: "На что похож свет фонаря?", missionType: 'find_shape', targetLabel: "Круг" },
            { type: 'build', instruction: "Установим фонарь у входа", missionType: 'find_shape', targetLabel: "Квадрат" }
        ]
    },
    {
        day: 7,
        title: "Маленький пруд",
        goal: "Свойства воды",
        rewardObjectId: "pond",
        steps: [
            { type: 'find', instruction: "Найди синие круги", missionType: 'combination', targetLabel: "Синий Круг" },
            { type: 'voice', instruction: "Кто живет в пруду?", missionType: 'find_shape', targetLabel: "Круг" },
            { type: 'turn', instruction: "Чья очередь ловить рыбку?", missionType: 'find_shape', targetLabel: "Треугольник" },
            { type: 'voice', instruction: "Какого цвета вода?", missionType: 'find_color', targetLabel: "Синий" },
            { type: 'build', instruction: "Наполним наш пруд водой", missionType: 'find_shape', targetLabel: "Круг" }
        ]
    },

    // Fill remaining days 8-30 with generic but valid steps matching the GDD elements
    ...Array.from({ length: 23 }, (_, i) => ({
        day: i + 8,
        title: [
            "Веселые качели", "Горка-радуга", "Песочница", "Маленький домик", "Забор", "Мостик", "Пушистые облака",
            "Поющий фонтан", "Воздушные шарики", "Бабочка", "Птичка на ветке", "Лучистое солнце", "Волшебная радуга", "Яркая вертушка",
            "Котик", "Зайчик", "Щенок", "Белочка", "Семейство уточек", "Маленький робот", "Детская палатка", "Воздушный змей", "Дерево Дружбы"
        ][i],
        goal: "Развитие и игра",
        rewardObjectId: [
            "swings", "slide", "sandbox", "house", "fence", "bridge", "clouds",
            "fountain", "balloons", "butterfly", "bird", "sun_rays", "rainbow", "pinwheel",
            "cat", "bunny", "puppy", "squirrel", "ducks", "robot", "tent", "kite", "friendship_tree"
        ][i],
        steps: [
            { type: 'find' as const, instruction: "Найди нужную фигуру", missionType: 'find_shape' as const, targetLabel: "Круг" },
            { type: 'voice' as const, instruction: "Назови эту фигуру", missionType: 'find_shape' as const, targetLabel: "Квадрат" },
            { type: 'turn' as const, instruction: "Передай ход", missionType: 'find_shape' as const, targetLabel: "Треугольник" },
            { type: 'voice' as const, instruction: "Какого она цвета?", missionType: 'find_color' as const, targetLabel: "Красный" },
            { type: 'build' as const, instruction: "Добавь элемент в мир", missionType: 'find_shape' as const, targetLabel: "Круг" }
        ]
    }))
];
