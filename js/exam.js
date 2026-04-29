// ==================== 模拟考试模块 ====================
const Exam = (() => {
    let questions = [];
    let currentIndex = 0;
    let answers = {}; // { index: selectedOption }
    let timer = null;
    let timeLeft = 0;
    let examActive = false;
    let currentSubject = 1;
    let examConfig = {
        1: { time: 45 * 60, count: 50, scoreEach: 2, passScore: 90 },
        2: { time: 30 * 60, count: 20, scoreEach: 5, passScore: 80 },
        3: { time: 30 * 60, count: 20, scoreEach: 5, passScore: 80 },
        4: { time: 45 * 60, count: 50, scoreEach: 2, passScore: 90 },
    };

    function getCurrentQuestion() {
        if (!examActive || currentIndex >= questions.length) return null;
        return questions[currentIndex];
    }

    function renderStart(container, subject) {
        currentSubject = subject;
        const config = examConfig[subject];
        const subjectNames = ['', '科目一', '科目二', '科目三', '科目四'];
        const subjectDescs = ['', '道路交通安全法律、法规和规章', '场地驾驶技能理论', '道路驾驶技能理论', '安全文明驾驶常识'];

        // 获取可用题数
        const availableCount = QuestionDB.getQuestions(subject).length;
        const actualCount = Math.min(config.count, availableCount);

        container.innerHTML = `
        <div class="card">
            <div class="exam-start-panel">
                <div class="exam-start-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                        <path d="M9 14l2 2 4-4"/>
                    </svg>
                </div>
                <div class="exam-start-title">${subjectNames[subject]} 模拟考试</div>
                <div class="exam-start-desc">${subjectDescs[subject]}</div>

                <div class="exam-rules">
                    <div class="exam-rules-title">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
                        考试规则
                    </div>
                    <ul>
                        <li>考试时间：${config.time / 60} 分钟</li>
                        <li>题目数量：${actualCount} 题</li>
                        <li>每题 ${config.scoreEach} 分，满分 ${actualCount * config.scoreEach} 分</li>
                        <li>合格分数：${config.passScore} 分</li>
                        <li>答题过程中可自由跳转题目</li>
                        <li>时间到自动交卷</li>
                    </ul>
                </div>

                <button class="btn btn-primary btn-lg" onclick="Exam.start(${subject})">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                    开始考试
                </button>
            </div>
        </div>`;
    }

    function start(subject) {
        currentSubject = subject;
        const config = examConfig[subject];
        const availableCount = QuestionDB.getQuestions(subject).length;
        const actualCount = Math.min(config.count, availableCount);

        questions = QuestionDB.getExamQuestions(subject, actualCount);
        currentIndex = 0;
        answers = {};
        timeLeft = config.time;
        examActive = true;

        startTimer();
        renderExam();
    }

    function startTimer() {
        if (timer) clearInterval(timer);
        timer = setInterval(() => {
            timeLeft--;
            updateTimerDisplay();
            if (timeLeft <= 0) {
                clearInterval(timer);
                submit();
            }
        }, 1000);
    }

    function updateTimerDisplay() {
        const timerEl = document.getElementById('examTimer');
        if (!timerEl) return;

        const min = Math.floor(timeLeft / 60);
        const sec = timeLeft % 60;
        timerEl.textContent = `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;

        if (timeLeft < 300) {
            timerEl.closest('.timer').classList.add('warning');
        }
    }

    function renderExam() {
        const container = document.getElementById('examSection');
        const q = questions[currentIndex];
        const config = examConfig[currentSubject];
        const letters = ['A', 'B', 'C', 'D'];
        const answeredCount = Object.keys(answers).length;
        const min = Math.floor(timeLeft / 60);
        const sec = timeLeft % 60;

        let html = `
        <div class="exam-header">
            <div class="timer ${timeLeft < 300 ? 'warning' : ''}">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span id="examTimer">${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}</span>
            </div>
            <div class="exam-info">
                <span>已答 <strong>${answeredCount}</strong>/${questions.length}</span>
            </div>
            <button class="btn btn-danger btn-sm" onclick="Exam.confirmSubmit()">交卷</button>
        </div>

        <!-- 答题卡 -->
        <div class="answer-card">`;

        questions.forEach((_, i) => {
            let cls = '';
            if (i === currentIndex) cls = 'current';
            else if (answers[i] !== undefined) cls = 'answered';
            html += `<div class="answer-card-item ${cls}" onclick="Exam.goTo(${i})">${i + 1}</div>`;
        });

        html += `</div>

        <div class="card">
            <div class="question-area">
                <div class="question-number">第 ${currentIndex + 1} 题
                    ${q.type === 'single' ? '<span class="question-type-badge badge-single">单选</span>' : ''}
                    ${q.type === 'judge' ? '<span class="question-type-badge badge-judge">判断</span>' : ''}
                </div>
                <div class="question-text">${q.question}</div>`;

        if (q.sign) {
            html += `<div class="question-sign">${renderExamSign(q.sign)}</div>`;
        }

        html += `<div class="options-list">`;

        q.options.forEach((opt, i) => {
            const selected = answers[currentIndex] === i;
            const letter = q.type === 'judge' ? '' : letters[i];
            html += `
                <div class="option-item ${selected ? 'selected' : ''}" onclick="Exam.selectAnswer(${i})">
                    ${letter ? `<span class="option-letter">${letter}</span>` : ''}
                    <span class="option-text">${opt}</span>
                </div>`;
        });

        html += `</div></div>

            <div class="question-nav">
                <button class="btn btn-secondary" onclick="Exam.goTo(${currentIndex - 1})" ${currentIndex === 0 ? 'disabled style="opacity:0.5"' : ''}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
                    上一题
                </button>
                <span class="text-muted" style="font-size:0.8125rem">${currentIndex + 1} / ${questions.length}</span>
                <button class="btn btn-primary" onclick="Exam.goTo(${currentIndex + 1})" ${currentIndex >= questions.length - 1 ? 'disabled style="opacity:0.5"' : ''}>
                    下一题
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
                </button>
            </div>
        </div>`;

        container.innerHTML = html;
    }

    function renderExamSign(signType) {
        // 复用 Practice 的标志渲染
        const signMap = {
            'no-entry-all': `<svg viewBox="0 0 100 100" width="80" height="80"><circle cx="50" cy="50" r="44" fill="#E60012"/></svg>`,
            'go-straight': `<svg viewBox="0 0 100 100" width="80" height="80"><circle cx="50" cy="50" r="44" fill="#4169E1"/><polygon points="50,20 65,55 55,55 55,78 45,78 45,55 35,55" fill="white"/></svg>`,
            'speed-limit-40': `<svg viewBox="0 0 100 100" width="80" height="80"><circle cx="50" cy="50" r="44" fill="white" stroke="#E60012" stroke-width="7"/><text x="50" y="60" text-anchor="middle" font-size="32" font-weight="bold" fill="#333">40</text></svg>`,
            'pedestrian-warning': `<svg viewBox="0 0 100 100" width="80" height="80"><polygon points="50,10 90,80 10,80" fill="#FFD700" stroke="#000" stroke-width="3"/><text x="50" y="62" text-anchor="middle" font-size="16" font-weight="bold" fill="#000">行人</text></svg>`,
            'yield': `<svg viewBox="0 0 100 100" width="80" height="80"><polygon points="50,85 10,15 90,15" fill="white" stroke="#E60012" stroke-width="7"/><text x="50" y="50" text-anchor="middle" font-size="14" font-weight="bold" fill="#E60012">让行</text></svg>`,
            'parking': `<svg viewBox="0 0 100 100" width="80" height="80"><rect x="10" y="10" width="80" height="80" rx="6" fill="#4169E1"/><text x="50" y="68" text-anchor="middle" font-size="48" font-weight="bold" fill="white">P</text></svg>`,
            'stop': `<svg viewBox="0 0 100 100" width="80" height="80"><polygon points="30,10 70,10 90,30 90,70 70,90 30,90 10,70 10,30" fill="#E60012"/><text x="50" y="60" text-anchor="middle" font-size="24" font-weight="bold" fill="white">停</text></svg>`,
        };
        return signMap[signType] || '';
    }

    function selectAnswer(index) {
        answers[currentIndex] = index;
        renderExam();

        // 自动跳到下一题
        if (currentIndex < questions.length - 1) {
            setTimeout(() => {
                goTo(currentIndex + 1);
            }, 300);
        }
    }

    function goTo(index) {
        if (index < 0 || index >= questions.length) return;
        currentIndex = index;
        renderExam();
    }

    function confirmSubmit() {
        const unanswered = questions.length - Object.keys(answers).length;
        const modal = document.getElementById('modalOverlay');

        if (unanswered > 0) {
            modal.innerHTML = `
            <div class="modal">
                <div class="modal-title">确认交卷</div>
                <div class="modal-body">您还有 <strong>${unanswered}</strong> 题未作答，确认要交卷吗？</div>
                <div class="modal-actions">
                    <button class="btn btn-secondary" onclick="document.getElementById('modalOverlay').classList.remove('show')">继续答题</button>
                    <button class="btn btn-danger" onclick="document.getElementById('modalOverlay').classList.remove('show');Exam.submit()">确认交卷</button>
                </div>
            </div>`;
        } else {
            modal.innerHTML = `
            <div class="modal">
                <div class="modal-title">确认交卷</div>
                <div class="modal-body">所有题目已作答，确认要交卷吗？</div>
                <div class="modal-actions">
                    <button class="btn btn-secondary" onclick="document.getElementById('modalOverlay').classList.remove('show')">检查一下</button>
                    <button class="btn btn-primary" onclick="document.getElementById('modalOverlay').classList.remove('show');Exam.submit()">确认交卷</button>
                </div>
            </div>`;
        }

        modal.classList.add('show');
    }

    function submit() {
        if (timer) clearInterval(timer);
        examActive = false;

        // 计算成绩
        const config = examConfig[currentSubject];
        let correctCount = 0;
        let wrongQuestions = [];

        questions.forEach((q, i) => {
            const userAnswer = answers[i];
            if (userAnswer === q.answer) {
                correctCount++;
            } else {
                wrongQuestions.push({ question: q, userAnswer, index: i });
                // 收集错题
                if (userAnswer !== undefined) {
                    Mistakes.addMistake(q, userAnswer);
                }
                // 记录进度
                Progress.recordAnswer(q.subject, q.id, false);
            }

            if (userAnswer === q.answer) {
                Progress.recordAnswer(q.subject, q.id, true);
            }
        });

        const score = correctCount * config.scoreEach;
        const totalScore = questions.length * config.scoreEach;
        const passed = score >= config.passScore;

        // 记录考试历史
        Progress.recordExam(currentSubject, score, totalScore, passed);

        renderResult(score, totalScore, passed, correctCount, wrongQuestions);
    }

    function renderResult(score, totalScore, passed, correctCount, wrongQuestions) {
        const container = document.getElementById('examSection');
        const letters = ['A', 'B', 'C', 'D'];

        let html = `
        <div class="card">
            <div class="exam-result">
                <div class="result-score ${passed ? 'pass' : 'fail'}">${score}</div>
                <div class="result-label">${passed ? '恭喜通过！' : '未通过'}</div>

                <div class="result-stats">
                    <div class="result-stat">
                        <div class="result-stat-value">${questions.length}</div>
                        <div class="result-stat-label">总题数</div>
                    </div>
                    <div class="result-stat">
                        <div class="result-stat-value text-success">${correctCount}</div>
                        <div class="result-stat-label">答对</div>
                    </div>
                    <div class="result-stat">
                        <div class="result-stat-value text-danger">${questions.length - correctCount}</div>
                        <div class="result-stat-label">答错</div>
                    </div>
                </div>

                <div style="display:flex;gap:12px;justify-content:center;margin-top:24px">
                    <button class="btn btn-primary" onclick="Exam.renderStart(document.getElementById('examSection'), ${currentSubject})">再考一次</button>
                    <button class="btn btn-secondary" onclick="App.switchNav('mistakes')">查看错题本</button>
                </div>
            </div>
        </div>`;

        // 错题回顾
        if (wrongQuestions.length > 0) {
            html += `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">错题回顾 (${wrongQuestions.length}题)</h2>
                </div>`;

            wrongQuestions.forEach(wq => {
                const q = wq.question;
                html += `
                <div class="mistake-item" style="cursor:default">
                    <div class="question-number">第 ${wq.index + 1} 题</div>
                    <div class="mistake-question">${q.question}</div>
                    <div class="mistake-meta" style="margin-top:8px">
                        <span class="text-danger">你的答案: ${wq.userAnswer !== undefined ? (letters[wq.userAnswer] || '未作答') : '未作答'}</span>
                        <span class="text-success">正确答案: ${letters[q.answer]}</span>
                    </div>
                    <div class="explanation-box show" style="margin-top:8px">
                        <div class="explanation-text">${q.explanation}</div>
                    </div>
                </div>`;
            });

            html += `</div>`;
        }

        container.innerHTML = html;
    }

    return {
        getCurrentQuestion,
        renderStart,
        start,
        selectAnswer,
        goTo,
        confirmSubmit,
        submit,
    };
})();
