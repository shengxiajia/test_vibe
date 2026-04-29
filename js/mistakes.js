// ==================== 错题本模块 ====================
const Mistakes = (() => {
    const STORAGE_KEY = 'driverExamMistakes';

    function getMistakes() {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    }

    function saveMistakes(mistakes) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(mistakes));
    }

    function addMistake(question, userAnswer) {
        const mistakes = getMistakes();
        // 检查是否已存在
        const existing = mistakes.find(m => m.id === question.id);
        if (existing) {
            existing.count = (existing.count || 1) + 1;
            existing.lastTime = new Date().toISOString();
            existing.userAnswer = userAnswer;
        } else {
            mistakes.push({
                ...question,
                userAnswer,
                count: 1,
                addedTime: new Date().toISOString(),
                lastTime: new Date().toISOString(),
                mastered: false,
            });
        }
        saveMistakes(mistakes);
    }

    function removeMistake(questionId) {
        let mistakes = getMistakes();
        mistakes = mistakes.filter(m => m.id !== questionId);
        saveMistakes(mistakes);
    }

    function markMastered(questionId) {
        const mistakes = getMistakes();
        const m = mistakes.find(m => m.id === questionId);
        if (m) {
            m.mastered = !m.mastered;
            saveMistakes(mistakes);
        }
    }

    function getMistakesBySubject(subjectNum) {
        return getMistakes().filter(m => m.subject === subjectNum && !m.mastered);
    }

    function getAllMistakesCount() {
        return getMistakes().filter(m => !m.mastered).length;
    }

    // 渲染错题本页面
    function render(container, currentSubject) {
        const allMistakes = getMistakes();
        const filtered = currentSubject === 0
            ? allMistakes.filter(m => !m.mastered)
            : allMistakes.filter(m => m.subject === currentSubject && !m.mastered);

        const masteredCount = allMistakes.filter(m => m.mastered).length;

        let html = `
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">错题本</h2>
                <span class="text-muted" style="font-size:0.8125rem">${filtered.length}题未掌握 / ${masteredCount}题已掌握</span>
            </div>

            <div class="mode-selector">
                <button class="mode-btn ${currentSubject === 0 ? 'active' : ''}" onclick="Mistakes.render(document.getElementById('mistakesSection'), 0)">全部</button>
                <button class="mode-btn ${currentSubject === 1 ? 'active' : ''}" onclick="Mistakes.render(document.getElementById('mistakesSection'), 1)">科目一</button>
                <button class="mode-btn ${currentSubject === 2 ? 'active' : ''}" onclick="Mistakes.render(document.getElementById('mistakesSection'), 2)">科目二</button>
                <button class="mode-btn ${currentSubject === 3 ? 'active' : ''}" onclick="Mistakes.render(document.getElementById('mistakesSection'), 3)">科目三</button>
                <button class="mode-btn ${currentSubject === 4 ? 'active' : ''}" onclick="Mistakes.render(document.getElementById('mistakesSection'), 4)">科目四</button>
            </div>
        </div>`;

        if (filtered.length === 0) {
            html += `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <div class="empty-state-title">太棒了！</div>
                <div class="empty-state-desc">当前没有错题，继续保持！</div>
            </div>`;
        } else {
            // 批量重做按钮
            html += `
            <div style="margin-bottom:16px">
                <button class="btn btn-primary" onclick="Mistakes.startRedoAll(${currentSubject})">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>
                    重做全部错题 (${filtered.length}题)
                </button>
            </div>`;

            filtered.forEach(m => {
                const letters = ['A', 'B', 'C', 'D'];
                html += `
                <div class="mistake-item">
                    <div class="mistake-question">${m.question}</div>
                    <div class="mistake-meta">
                        <span class="mistake-tag tag-subject${m.subject}">科目${m.subject}</span>
                        <span>${m.chapter}</span>
                        <span>错${m.count}次</span>
                        <span>你的答案: ${letters[m.userAnswer] || m.userAnswer}</span>
                        <span class="text-success">正确: ${letters[m.answer]}</span>
                    </div>
                    <div style="margin-top:8px;display:flex;gap:8px">
                        <button class="btn btn-sm btn-secondary" onclick="Mistakes.startRedo('${m.id}')">重做</button>
                        <button class="btn btn-sm btn-success" onclick="Mistakes.markMastered('${m.id}');Mistakes.render(document.getElementById('mistakesSection'), ${currentSubject})">标为已掌握</button>
                        <button class="btn btn-sm btn-danger" onclick="Mistakes.removeMistake('${m.id}');Mistakes.render(document.getElementById('mistakesSection'), ${currentSubject})">移除</button>
                    </div>
                </div>`;
            });
        }

        // 显示已掌握的错题
        const mastered = currentSubject === 0
            ? allMistakes.filter(m => m.mastered)
            : allMistakes.filter(m => m.subject === currentSubject && m.mastered);

        if (mastered.length > 0) {
            html += `
            <div class="card mt-6">
                <div class="card-header">
                    <h2 class="card-title">已掌握 (${mastered.length})</h2>
                </div>`;
            mastered.forEach(m => {
                html += `
                <div class="mistake-item" style="opacity:0.6">
                    <div class="mistake-question">${m.question}</div>
                    <div class="mistake-meta">
                        <span class="mistake-tag tag-subject${m.subject}">科目${m.subject}</span>
                        <span>错${m.count}次</span>
                    </div>
                    <div style="margin-top:8px">
                        <button class="btn btn-sm btn-secondary" onclick="Mistakes.markMastered('${m.id}');Mistakes.render(document.getElementById('mistakesSection'), ${currentSubject})">取消掌握</button>
                    </div>
                </div>`;
            });
            html += `</div>`;
        }

        container.innerHTML = html;
    }

    // 重做单题
    function startRedo(questionId) {
        const mistakes = getMistakes();
        const q = mistakes.find(m => m.id === questionId);
        if (q) {
            // 使用练习模块来重做
            Practice.startWithQuestions([q], '错题重做');
            App.switchNav('practice');
        }
    }

    // 重做所有错题
    function startRedoAll(subjectNum) {
        const filtered = subjectNum === 0
            ? getMistakes().filter(m => !m.mastered)
            : getMistakes().filter(m => m.subject === subjectNum && !m.mastered);

        if (filtered.length > 0) {
            Practice.startWithQuestions(filtered, '错题重做');
            App.switchNav('practice');
        }
    }

    return {
        getMistakes,
        addMistake,
        removeMistake,
        markMastered,
        getMistakesBySubject,
        getAllMistakesCount,
        render,
        startRedo,
        startRedoAll,
    };
})();
