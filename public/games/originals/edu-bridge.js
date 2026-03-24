/**
 * EduBridge — Универсальный мост для HTML-игр.
 */

const EduBridge = (function () {
    const urlParams = new URLSearchParams(window.location.search);
    const config = {
        subject: urlParams.get('subject') || 'math',
        mode: urlParams.get('mode') || 'addition',
        level: parseInt(urlParams.get('level') || '10') || 10
    };

    console.log('EduBridge: Config loaded', config);
    const taskQueue = [];

    // --- Утилиты ---
    function getRandomInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
    function shuffle(arr) { return arr.sort(() => Math.random() - 0.5); }

    // --- Генераторы (Fallback) ---
    const generators = {
        math: (params) => {
            const level = params.level;
            const mode = params.mode || 'addition';
            let a, b, correct, qText;
            if (mode === 'addition') { a = getRandomInt(0, level); b = getRandomInt(0, level - a); correct = a + b; qText = `${a} + ${b}`; }
            else if (mode === 'subtraction') { a = getRandomInt(0, level); b = getRandomInt(0, a); correct = a - b; qText = `${a} - ${b}`; }
            else { a = getRandomInt(1, 10); b = getRandomInt(1, 10); correct = a * b; qText = `${a} × ${b}`; }
            const options = new Set([correct]);
            while (options.size < 4) { options.add(Math.max(0, correct + getRandomInt(-10, 10))); }
            return { question: qText, answer: correct, options: shuffle([...options]), meta: { subject: 'math', mode, level } };
        }
    };

    // --- Обработка сообщений ---
    window.addEventListener('message', (event) => {
        console.log('EduBridge: [MESSAGE RECEIVED]', event.data?.type);
        
        if (event.data.type === 'CODEX_TASKS') {
            console.log('EduBridge: SUCCESS! Received tasks from platform:', event.data.tasks.length);
            taskQueue.push(...event.data.tasks);
        }

        if (event.data.type === 'CODEX_START_GAME') {
            console.log('EduBridge: SUCCESS! Received START_GAME signal');
            if (window.startGame) {
                window.startGame(config.level > 20 ? 'hard' : config.level > 10 ? 'medium' : 'easy');
            }
        }
    });

    const bridge = {
        config,
        generateTask: function () {
            console.log('EduBridge: generateTask requested. Queue:', taskQueue.length);
            if (taskQueue.length < 2) this.requestTasks();

            if (taskQueue.length > 0) {
                const task = taskQueue.shift();
                if (!task.question.startsWith('CORE:')) task.question = 'CORE: ' + task.question;
                return task;
            }

            console.warn('EduBridge: Using FALLBACK (queue empty)');
            const gen = generators.math;
            const task = gen(config);
            return { ...task, question: 'FALLBACK: ' + task.question };
        },
        reportResult: function (isCorrect, metadata = {}) {
            console.log('EduBridge: Reporting result:', isCorrect);
            window.parent.postMessage({ type: 'CODEX_TASK_RESULT', payload: { correct: isCorrect, ...config, ...metadata } }, '*');
        },
        requestTasks: function () {
            console.log('EduBridge: Requesting tasks from Platform...');
            window.parent.postMessage({ type: 'CODEX_TASK_REQUEST', payload: config }, '*');
        },
        ready: function () {
            console.log('EduBridge: Sending Handshake...');
            window.parent.postMessage({ type: 'EDU_BRIDGE_READY' }, '*');
        }
    };

    // Агрессивный handshake
    console.log('EduBridge: Starting handshake sequence...');
    let hInterval = setInterval(() => {
        if (taskQueue.length > 0) {
            console.log('EduBridge: Bridge Established (Received tasks)');
            clearInterval(hInterval);
            return;
        }
        bridge.ready();
    }, 1000);

    return bridge;
})();

window.EduBridge = EduBridge;
