// ==================== 学习进度统计模块 ====================
const Progress = (() => {
    const STORAGE_KEY = 'driverExamProgress';

    function getProgress() {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : {
            subjects: {
                1: { answered: [], correct: [], total: 25 },
                2: { answered: [], correct: [], total: 20 },
                3: { answered: [], correct: [], total: 20 },
                4: { answered: [], correct: [], total: 25 },
            },
            todayCount: 0,
            todayDate: new Date().toDateString(),
            streakDays: 0,
            lastStudyDate: null,
            examHistory: [],
        };
    }

    function saveProgress(data) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }

    function recordAnswer(subjectNum, questionId, isCorrect) {
        const data = getProgress();
        const subj = data.subjects[subjectNum];

        if (!subj.answered.includes(questionId)) {
            subj.answered.push(questionId);
        }

        if (isCorrect && !subj.correct.includes(questionId)) {
            subj.correct.push(questionId);
        } else if (!isCorrect) {
            // 如果之前答对现在答错了，移除
            subj.correct = subj.correct.filter(id => id !== questionId);
        }

        // 更新今日学习
        const today = new Date().toDateString();
        if (data.todayDate !== today) {
            data.todayCount = 0;
            data.todayDate = today;

            // 更新连续学习天数
            if (data.lastStudyDate) {
                const lastDate = new Date(data.lastStudyDate);
                const diff = Math.floor((new Date(today) - lastDate) / (1000 * 60 * 60 * 24));
                if (diff === 1) {
                    data.streakDays++;
                } else if (diff > 1) {
                    data.streakDays = 1;
                }
            } else {
                data.streakDays = 1;
            }
        }

        data.todayCount++;
        data.lastStudyDate = today;

        saveProgress(data);
    }

    function recordExam(subjectNum, score, total, passed) {
        const data = getProgress();
        data.examHistory.push({
            subject: subjectNum,
            score,
            total,
            passed,
            date: new Date().toISOString(),
        });
        // 只保留最近20条
        if (data.examHistory.length > 20) {
            data.examHistory = data.examHistory.slice(-20);
        }
        saveProgress(data);
    }

    function getSubjectProgress(subjectNum) {
        const data = getProgress();
        const subj = data.subjects[subjectNum];
        const totalQ = QuestionDB.getQuestions(subjectNum).length;
        return {
            answered: subj.answered.length,
            correct: subj.correct.length,
            total: totalQ,
            percentage: totalQ > 0 ? Math.round((subj.answered.length / totalQ) * 100) : 0,
            accuracy: subj.answered.length > 0 ? Math.round((subj.correct.length / subj.answered.length) * 100) : 0,
        };
    }

    function getOverallStats() {
        const data = getProgress();
        let totalAnswered = 0, totalCorrect = 0, totalQuestions = 0;

        for (let i = 1; i <= 4; i++) {
            const sp = getSubjectProgress(i);
            totalAnswered += sp.answered;
            totalCorrect += sp.correct;
            totalQuestions += sp.total;
        }

        return {
            totalAnswered,
            totalCorrect,
            totalQuestions,
            overallAccuracy: totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0,
            todayCount: data.todayDate === new Date().toDateString() ? data.todayCount : 0,
            streakDays: data.streakDays,
            examHistory: data.examHistory,
        };
    }

    function render(container) {
        const overall = getOverallStats();
        const circumference = 2 * Math.PI * 50;
        const offset = circumference - (overall.overallAccuracy / 100) * circumference;

        let html = `
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">学习进度</h2>
            </div>

            <div class="progress-overview">
                <div class="progress-stat-card">
                    <div class="progress-stat-value">${overall.todayCount}</div>
                    <div class="progress-stat-label">今日答题</div>
                </div>
                <div class="progress-stat-card">
                    <div class="progress-stat-value">${overall.streakDays}</div>
                    <div class="progress-stat-label">连续学习(天)</div>
                </div>
                <div class="progress-stat-card">
                    <div class="progress-stat-value">${overall.totalAnswered}</div>
                    <div class="progress-stat-label">总答题数</div>
                </div>
                <div class="progress-stat-card">
                    <div class="progress-stat-value">${overall.totalCorrect}</div>
                    <div class="progress-stat-label">答对题数</div>
                </div>
            </div>

            <!-- 正确率环形图 -->
            <div class="text-center mb-6">
                <div class="accuracy-ring">
                    <svg width="120" height="120">
                        <circle class="accuracy-ring-bg" cx="60" cy="60" r="50"/>
                        <circle class="accuracy-ring-fill" cx="60" cy="60" r="50"
                            stroke-dasharray="${circumference}"
                            stroke-dashoffset="${offset}"/>
                    </svg>
                    <div class="accuracy-ring-text">${overall.overallAccuracy}%</div>
                </div>
                <div class="text-muted" style="font-size:0.875rem">总体正确率</div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h2 class="card-title">各科目进度</h2>
            </div>`;

        const subjectNames = ['', '科目一', '科目二', '科目三', '科目四'];
        const subjectDescs = ['', '交通法规基础', '场地驾驶技能', '道路驾驶技能', '安全文明驾驶'];

        for (let i = 1; i <= 4; i++) {
            const sp = getSubjectProgress(i);
            html += `
            <div class="progress-subject">
                <div class="progress-subject-header">
                    <div>
                        <div class="progress-subject-name">${subjectNames[i]}</div>
                        <div style="font-size:0.75rem;color:var(--text-tertiary)">${subjectDescs[i]}</div>
                    </div>
                    <div class="progress-subject-pct">${sp.percentage}%</div>
                </div>
                <div class="progress-bar">
                    <div class="progress-bar-fill s${i}" style="width:${sp.percentage}%"></div>
                </div>
                <div class="progress-detail">
                    <span>已答 ${sp.answered}/${sp.total} 题</span>
                    <span>正确率 ${sp.accuracy}%</span>
                </div>
            </div>`;
        }

        html += `</div>`;

        // 考试记录
        if (overall.examHistory.length > 0) {
            html += `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">考试记录</h2>
                </div>`;

            overall.examHistory.slice().reverse().forEach(exam => {
                const date = new Date(exam.date);
                const dateStr = `${date.getMonth()+1}/${date.getDate()} ${date.getHours()}:${String(date.getMinutes()).padStart(2,'0')}`;
                html += `
                <div class="mistake-item" style="cursor:default">
                    <div class="flex-between">
                        <div>
                            <span class="mistake-tag tag-subject${exam.subject}">科目${exam.subject}</span>
                            <span style="font-weight:700;margin-left:8px;color:${exam.passed ? 'var(--color-success)' : 'var(--color-danger)'}">${exam.score}分</span>
                            <span style="font-size:0.8125rem;color:var(--text-tertiary);margin-left:4px">${exam.passed ? '合格' : '不合格'}</span>
                        </div>
                        <span style="font-size:0.8125rem;color:var(--text-tertiary)">${dateStr}</span>
                    </div>
                </div>`;
            });

            html += `</div>`;
        }

        // 重置按钮
        html += `
        <div class="text-center mt-6">
            <button class="btn btn-secondary btn-sm" onclick="Progress.resetAll()">重置所有进度</button>
        </div>`;

        container.innerHTML = html;
    }

    function resetAll() {
        if (confirm('确定要重置所有学习进度吗？此操作不可恢复。')) {
            localStorage.removeItem(STORAGE_KEY);
            localStorage.removeItem('driverExamMistakes');
            const container = document.getElementById('progressSection');
            if (container) render(container);
        }
    }

    return {
        getProgress,
        recordAnswer,
        recordExam,
        getSubjectProgress,
        getOverallStats,
        render,
        resetAll,
    };
})();
