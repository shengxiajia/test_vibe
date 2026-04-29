// ==================== 主应用逻辑 ====================
const App = (() => {
    let currentSubject = 1;
    let currentNav = 'home';

    function init() {
        // 初始化语音
        Speech.init();

        // 初始化深色模式
        initTheme();

        // 初始化科目选择
        renderSubjectNav();

        // 初始化底部导航
        bindNav();

        // 渲染首页
        switchNav('home');

        // 监听 hash 变化
        window.addEventListener('hashchange', handleHashChange);
        handleHashChange();
    }

    // ============ 深色模式 ============
    function initTheme() {
        const saved = localStorage.getItem('theme');
        if (saved) {
            document.documentElement.setAttribute('data-theme', saved);
        } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
            document.documentElement.setAttribute('data-theme', 'dark');
        }
        updateThemeIcon();

        // 监听系统偏好变化
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!localStorage.getItem('theme')) {
                document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
                updateThemeIcon();
            }
        });
    }

    function toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        updateThemeIcon();
    }

    function updateThemeIcon() {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const btn = document.getElementById('themeToggle');
        if (btn) {
            btn.innerHTML = isDark
                ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`
                : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
        }
    }

    // ============ 科目导航 ============
    function renderSubjectNav() {
        const nav = document.getElementById('subjectNav');
        const subjects = [
            { num: 1, name: '科目一', desc: '法规' },
            { num: 2, name: '科目二', desc: '场地' },
            { num: 3, name: '科目三', desc: '路考' },
            { num: 4, name: '科目四', desc: '文明' },
        ];

        nav.innerHTML = subjects.map(s =>
            `<button class="subject-btn ${s.num === currentSubject ? 'active' : ''}"
                onclick="App.switchSubject(${s.num})">${s.name}</button>`
        ).join('');
    }

    function switchSubject(num) {
        currentSubject = num;
        renderSubjectNav();

        // 更新当前页面内容
        if (currentNav === 'practice') {
            Practice.init(currentSubject);
        } else if (currentNav === 'exam') {
            Exam.renderStart(document.getElementById('examSection'), currentSubject);
        } else if (currentNav === 'home') {
            renderHome();
        }
    }

    // ============ 底部导航 ============
    function bindNav() {
        // 导航切换由 onclick 触发
    }

    function switchNav(navName) {
        currentNav = navName;

        // 更新导航高亮
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.toggle('active', item.dataset.nav === navName);
        });

        // 隐藏所有页面
        document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));

        // 停止语音
        Speech.stop();

        // 显示对应页面
        switch (navName) {
            case 'home':
                document.getElementById('homeSection').classList.add('active');
                renderHome();
                break;
            case 'practice':
                document.getElementById('practiceSection').classList.add('active');
                Practice.init(currentSubject);
                break;
            case 'exam':
                document.getElementById('examSection').classList.add('active');
                Exam.renderStart(document.getElementById('examSection'), currentSubject);
                break;
            case 'mistakes':
                document.getElementById('mistakesSection').classList.add('active');
                Mistakes.render(document.getElementById('mistakesSection'), 0);
                break;
            case 'knowledge':
                document.getElementById('knowledgeSection').classList.add('active');
                Knowledge.render(document.getElementById('knowledgeSection'));
                break;
            case 'progress':
                document.getElementById('progressSection').classList.add('active');
                Progress.render(document.getElementById('progressSection'));
                break;
        }

        // 滚动到顶部
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function handleHashChange() {
        const hash = window.location.hash.slice(1);
        if (hash && ['home', 'practice', 'exam', 'mistakes', 'knowledge', 'progress'].includes(hash)) {
            switchNav(hash);
        }
    }

    // ============ 首页 ============
    function renderHome() {
        const container = document.getElementById('homeSection');
        const overall = Progress.getOverallStats();

        container.innerHTML = `
        <div class="home-hero">
            <div class="home-hero-title">驾照考试学习助手</div>
            <div class="home-hero-desc">科目一至科目四全覆盖，助你一次通过</div>
        </div>

        <!-- 快速统计 -->
        <div class="progress-overview" style="margin-bottom:24px">
            <div class="progress-stat-card">
                <div class="progress-stat-value">${overall.todayCount}</div>
                <div class="progress-stat-label">今日答题</div>
            </div>
            <div class="progress-stat-card">
                <div class="progress-stat-value">${overall.overallAccuracy}%</div>
                <div class="progress-stat-label">正确率</div>
            </div>
        </div>

        <!-- 功能入口 -->
        <div class="home-features">
            <div class="feature-card" onclick="App.switchNav('practice')">
                <div class="feature-icon blue">&#128218;</div>
                <div class="feature-name">题库练习</div>
                <div class="feature-desc">顺序/随机/章节练习</div>
            </div>
            <div class="feature-card" onclick="App.switchNav('exam')">
                <div class="feature-icon green">&#128221;</div>
                <div class="feature-name">模拟考试</div>
                <div class="feature-desc">真实考试环境</div>
            </div>
            <div class="feature-card" onclick="App.switchNav('mistakes')">
                <div class="feature-icon red">&#128211;</div>
                <div class="feature-name">错题本</div>
                <div class="feature-desc">自动收集，支持重做</div>
            </div>
            <div class="feature-card" onclick="App.switchNav('knowledge')">
                <div class="feature-icon purple">&#128161;</div>
                <div class="feature-name">知识点</div>
                <div class="feature-desc">交通标志、法规讲解</div>
            </div>
            <div class="feature-card" onclick="App.switchNav('progress')">
                <div class="feature-icon teal">&#128200;</div>
                <div class="feature-name">学习进度</div>
                <div class="feature-desc">进度条和正确率统计</div>
            </div>
            <div class="feature-card" onclick="App.toggleTheme()">
                <div class="feature-icon orange">&#127769;</div>
                <div class="feature-name">深色模式</div>
                <div class="feature-desc">保护眼睛</div>
            </div>
        </div>

        <!-- 快速开始 -->
        <div class="quick-start">
            <div class="quick-start-title">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                快速开始
            </div>

            <div class="quick-subject" onclick="App.switchSubject(1);App.switchNav('practice')">
                <div class="quick-subject-info">
                    <div class="quick-subject-num qs-1">一</div>
                    <div>
                        <div class="quick-subject-name">科目一</div>
                        <div class="quick-subject-desc">交通法规基础知识</div>
                    </div>
                </div>
                <span class="quick-subject-arrow">&rsaquo;</span>
            </div>

            <div class="quick-subject" onclick="App.switchSubject(2);App.switchNav('practice')">
                <div class="quick-subject-info">
                    <div class="quick-subject-num qs-2">二</div>
                    <div>
                        <div class="quick-subject-name">科目二</div>
                        <div class="quick-subject-desc">场地驾驶技能</div>
                    </div>
                </div>
                <span class="quick-subject-arrow">&rsaquo;</span>
            </div>

            <div class="quick-subject" onclick="App.switchSubject(3);App.switchNav('practice')">
                <div class="quick-subject-info">
                    <div class="quick-subject-num qs-3">三</div>
                    <div>
                        <div class="quick-subject-name">科目三</div>
                        <div class="quick-subject-desc">道路驾驶技能</div>
                    </div>
                </div>
                <span class="quick-subject-arrow">&rsaquo;</span>
            </div>

            <div class="quick-subject" onclick="App.switchSubject(4);App.switchNav('practice')">
                <div class="quick-subject-info">
                    <div class="quick-subject-num qs-4">四</div>
                    <div>
                        <div class="quick-subject-name">科目四</div>
                        <div class="quick-subject-desc">安全文明驾驶常识</div>
                    </div>
                </div>
                <span class="quick-subject-arrow">&rsaquo;</span>
            </div>
        </div>`;
    }

    return {
        init,
        toggleTheme,
        switchSubject,
        switchNav,
    };
})();

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', App.init);
