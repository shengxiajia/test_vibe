// ==================== 题库练习模块 ====================
const Practice = (() => {
    let currentMode = 'order'; // order, random, chapter
    let currentSubject = 1;
    let questions = [];
    let currentIndex = 0;
    let answered = false;
    let customTitle = '';
    let isCustomMode = false;

    function init(subject) {
        currentSubject = subject;
        isCustomMode = false;
        customTitle = '';
        switchMode(currentMode);
    }

    function switchMode(mode) {
        currentMode = mode;
        currentIndex = 0;
        answered = false;

        if (mode === 'chapter') {
            renderChapterList();
            return;
        }

        questions = QuestionDB.getQuestions(currentSubject);
        if (mode === 'random') {
            questions = QuestionDB.shuffleQuestions(questions);
        }

        renderQuestion();
    }

    // 外部注入题目（错题重做等）
    function startWithQuestions(qs, title) {
        isCustomMode = true;
        customTitle = title || '专项练习';
        questions = [...qs];
        currentIndex = 0;
        answered = false;
        renderQuestion();
    }

    function getCurrentQuestion() {
        if (questions.length === 0 || currentIndex >= questions.length) return null;
        return questions[currentIndex];
    }

    function renderChapterList() {
        const container = document.getElementById('practiceSection');
        const chapters = QuestionDB.getChapters(currentSubject);
        const subjectNames = ['', '科目一', '科目二', '科目三', '科目四'];

        let html = `
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">${subjectNames[currentSubject]} - 章节练习</h2>
            </div>
            ${renderModeSelector()}
            <div class="chapter-list">`;

        chapters.forEach(ch => {
            const chapterQuestions = QuestionDB.getQuestionsByChapter(currentSubject, ch);
            html += `
                <div class="chapter-item" onclick="Practice.startChapter('${ch}')">
                    <span class="chapter-name">${ch}</span>
                    <span class="chapter-count">${chapterQuestions.length}题</span>
                </div>`;
        });

        html += `</div></div>`;
        container.innerHTML = html;
    }

    function startChapter(chapter) {
        questions = QuestionDB.getQuestionsByChapter(currentSubject, chapter);
        currentIndex = 0;
        answered = false;
        customTitle = chapter;
        renderQuestion();
    }

    function renderModeSelector() {
        if (isCustomMode) return '';
        return `
        <div class="mode-selector">
            <button class="mode-btn ${currentMode === 'order' ? 'active' : ''}" onclick="Practice.switchMode('order')">顺序练习</button>
            <button class="mode-btn ${currentMode === 'random' ? 'active' : ''}" onclick="Practice.switchMode('random')">随机练习</button>
            <button class="mode-btn ${currentMode === 'chapter' ? 'active' : ''}" onclick="Practice.switchMode('chapter')">章节练习</button>
        </div>`;
    }

    function renderQuestion() {
        const container = document.getElementById('practiceSection');

        if (questions.length === 0) {
            container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-title">暂无题目</div>
                <div class="empty-state-desc">请选择科目和练习模式</div>
            </div>`;
            return;
        }

        if (currentIndex >= questions.length) {
            renderComplete();
            return;
        }

        const q = questions[currentIndex];
        const subjectNames = ['', '科目一', '科目二', '科目三', '科目四'];
        const letters = ['A', 'B', 'C', 'D'];
        const progress = ((currentIndex + 1) / questions.length * 100).toFixed(0);

        let typeLabel = '';
        if (q.type === 'single') typeLabel = '<span class="question-type-badge badge-single">单选</span>';
        else if (q.type === 'judge') typeLabel = '<span class="question-type-badge badge-judge">判断</span>';
        else if (q.type === 'multi') typeLabel = '<span class="question-type-badge badge-multi">多选</span>';

        let html = `
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">${isCustomMode ? customTitle : subjectNames[currentSubject]}</h2>
            </div>
            ${renderModeSelector()}

            ${Speech.renderControls()}

            <div class="question-area">
                <div class="question-progress">
                    <span>${currentIndex + 1}</span>
                    <div class="question-progress-bar">
                        <div class="question-progress-fill" style="width:${progress}%"></div>
                    </div>
                    <span>${questions.length}</span>
                </div>

                <div class="question-number">第 ${currentIndex + 1} 题 ${typeLabel}</div>
                <div class="question-text">${q.question}</div>`;

        // 交通标志图示
        if (q.sign) {
            html += `<div class="question-sign">${renderQuestionSign(q.sign)}</div>`;
        }

        html += `<div class="options-list" id="optionsList">`;

        q.options.forEach((opt, i) => {
            const letter = q.type === 'judge' ? '' : letters[i];
            html += `
                <div class="option-item" id="opt_${i}" onclick="Practice.selectOption(${i})">
                    ${letter ? `<span class="option-letter">${letter}</span>` : ''}
                    <span class="option-text">${opt}</span>
                </div>`;
        });

        html += `</div>

                <div class="explanation-box" id="explanationBox">
                    <div class="explanation-title">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
                        解析
                    </div>
                    <div class="explanation-text">${q.explanation}</div>
                </div>
            </div>

            <div class="question-nav">
                <button class="btn btn-secondary" onclick="Practice.prev()" ${currentIndex === 0 ? 'disabled style="opacity:0.5"' : ''}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
                    上一题
                </button>
                <span class="text-muted" style="font-size:0.8125rem">${currentIndex + 1} / ${questions.length}</span>
                <button class="btn btn-primary" onclick="Practice.next()">
                    ${currentIndex >= questions.length - 1 ? '完成' : '下一题'}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
                </button>
            </div>
        </div>`;

        container.innerHTML = html;
    }

    function renderQuestionSign(signType) {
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

    function selectOption(index) {
        if (answered) return;
        answered = true;

        const q = questions[currentIndex];
        const isCorrect = index === q.answer;

        // 标记选项
        const optionsList = document.getElementById('optionsList');
        const options = optionsList.querySelectorAll('.option-item');
        options.forEach((opt, i) => {
            opt.classList.add('disabled');
            if (i === q.answer) {
                opt.classList.add('correct');
            }
            if (i === index && !isCorrect) {
                opt.classList.add('wrong');
            }
            if (i === index) {
                opt.classList.add('selected');
            }
        });

        // 显示解析
        document.getElementById('explanationBox').classList.add('show');

        // 反馈动画
        const card = optionsList.closest('.card');
        if (isCorrect) {
            card.classList.add('feedback-correct');
        } else {
            card.classList.add('feedback-wrong');
        }
        setTimeout(() => {
            card.classList.remove('feedback-correct', 'feedback-wrong');
        }, 500);

        // 记录进度
        Progress.recordAnswer(q.subject, q.id, isCorrect);

        // 收集错题
        if (!isCorrect) {
            Mistakes.addMistake(q, index);
        }
    }

    function next() {
        if (!answered && questions.length > 0 && currentIndex < questions.length) {
            // 未答题就跳过
        }
        Speech.stop();
        currentIndex++;
        answered = false;
        if (currentIndex >= questions.length) {
            renderComplete();
        } else {
            renderQuestion();
        }
    }

    function prev() {
        if (currentIndex > 0) {
            Speech.stop();
            currentIndex--;
            answered = false;
            renderQuestion();
        }
    }

    function renderComplete() {
        const container = document.getElementById('practiceSection');
        const stats = Progress.getSubjectProgress(currentSubject);

        container.innerHTML = `
        <div class="card">
            <div class="exam-result">
                <div style="font-size:4rem;margin-bottom:16px">&#127881;</div>
                <div class="result-label">练习完成！</div>
                <div class="result-stats">
                    <div class="result-stat">
                        <div class="result-stat-value">${questions.length}</div>
                        <div class="result-stat-label">答题总数</div>
                    </div>
                    <div class="result-stat">
                        <div class="result-stat-value">${stats.accuracy}%</div>
                        <div class="result-stat-label">正确率</div>
                    </div>
                    <div class="result-stat">
                        <div class="result-stat-value">${stats.answered}</div>
                        <div class="result-stat-label">累计答题</div>
                    </div>
                </div>
                <div style="display:flex;gap:12px;justify-content:center;margin-top:24px">
                    <button class="btn btn-primary" onclick="Practice.init(${currentSubject})">继续练习</button>
                    <button class="btn btn-secondary" onclick="App.switchNav('mistakes')">查看错题</button>
                </div>
            </div>
        </div>`;
    }

    return {
        init,
        switchMode,
        startWithQuestions,
        getCurrentQuestion,
        startChapter,
        selectOption,
        next,
        prev,
    };
})();
