// ==================== 知识点讲解模块 ====================
const Knowledge = (() => {
    let currentTab = 'signs';

    // 生成交通标志 SVG
    function renderSignSVG(sign, category) {
        const size = 64;
        let svg = '';

        if (category === 'warning') {
            // 黄色三角形警告标志
            svg = `<svg viewBox="0 0 80 80" width="${size}" height="${size}">
                <polygon points="40,8 72,68 8,68" fill="#FFD700" stroke="#000" stroke-width="3"/>
                <text x="40" y="52" text-anchor="middle" font-size="12" font-weight="bold" fill="#000">${sign.name.substring(0,2)}</text>
            </svg>`;
        } else if (category === 'prohibition') {
            // 红色圆形禁令标志
            svg = `<svg viewBox="0 0 80 80" width="${size}" height="${size}">
                <circle cx="40" cy="40" r="34" fill="white" stroke="#E60012" stroke-width="6"/>
                <line x1="16" y1="40" x2="64" y2="40" stroke="#E60012" stroke-width="5" ${sign.name === '禁止通行' ? 'style="display:none"' : ''}/>
                <text x="40" y="45" text-anchor="middle" font-size="10" font-weight="bold" fill="#E60012">${sign.name.substring(0,2)}</text>
            </svg>`;
        } else if (category === 'indication') {
            // 蓝色圆形指示标志
            svg = `<svg viewBox="0 0 80 80" width="${size}" height="${size}">
                <circle cx="40" cy="40" r="36" fill="#4169E1"/>
                <text x="40" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="white">${sign.name.substring(0,2)}</text>
            </svg>`;
        } else if (category === 'guide') {
            // 蓝色/绿色方形指路标志
            const color = sign.color;
            svg = `<svg viewBox="0 0 80 80" width="${size}" height="${size}">
                <rect x="6" y="16" width="68" height="48" rx="4" fill="${color}"/>
                <text x="40" y="45" text-anchor="middle" font-size="12" font-weight="bold" fill="white">${sign.name.substring(0,3)}</text>
            </svg>`;
        }

        return svg;
    }

    // 渲染交通标志部分
    function renderSigns() {
        const signs = QuestionDB.trafficSigns;
        const categories = [
            { key: 'warning', name: '警告标志', desc: '黄色三角形，提醒注意前方危险' },
            { key: 'prohibition', name: '禁令标志', desc: '红色圆形，禁止或限制某些行为' },
            { key: 'indication', name: '指示标志', desc: '蓝色圆形，指示应遵循的行为' },
            { key: 'guide', name: '指路标志', desc: '蓝色/绿色方形，指引方向和地点' },
        ];

        let html = '';
        categories.forEach(cat => {
            html += `
            <div class="card">
                <div class="card-header">
                    <div>
                        <h3 class="card-title">${cat.name}</h3>
                        <div class="card-subtitle">${cat.desc}</div>
                    </div>
                </div>
                <div class="signs-grid">`;

            signs[cat.key].forEach(sign => {
                html += `
                    <div class="sign-card">
                        <div class="sign-svg">${renderSignSVG(sign, cat.key)}</div>
                        <div class="sign-name">${sign.name}</div>
                        <div class="sign-desc">${sign.description}</div>
                    </div>`;
            });

            html += `</div></div>`;
        });

        return html;
    }

    // 渲染法规知识部分
    function renderRegulations() {
        const regs = QuestionDB.regulations;
        let html = '';

        regs.forEach(reg => {
            html += `
            <div class="regulation-card">
                <div class="regulation-title">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                    </svg>
                    ${reg.title}
                </div>
                <table class="regulation-table">
                    <thead>
                        <tr>
                            <th>项目</th>
                            <th>详情</th>
                        </tr>
                    </thead>
                    <tbody>`;

            reg.items.forEach(item => {
                html += `
                        <tr>
                            <td>${item.rule}</td>
                            <td>${item.detail}</td>
                        </tr>`;
            });

            html += `
                    </tbody>
                </table>
            </div>`;
        });

        return html;
    }

    // 渲染易混淆知识点
    function renderConfusing() {
        const points = QuestionDB.confusingPoints;
        let html = '';

        points.forEach(p => {
            html += `
            <div class="confusing-card">
                <div class="confusing-title">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                    </svg>
                    ${p.title}
                </div>
                <ul class="confusing-list">`;

            p.items.forEach(item => {
                html += `<li>${item}</li>`;
            });

            html += `</ul></div>`;
        });

        return html;
    }

    function render(container) {
        let html = `
        <div class="knowledge-tabs">
            <button class="knowledge-tab ${currentTab === 'signs' ? 'active' : ''}" onclick="Knowledge.switchTab('signs')">交通标志</button>
            <button class="knowledge-tab ${currentTab === 'regulations' ? 'active' : ''}" onclick="Knowledge.switchTab('regulations')">法规知识</button>
            <button class="knowledge-tab ${currentTab === 'confusing' ? 'active' : ''}" onclick="Knowledge.switchTab('confusing')">易混知识点</button>
        </div>

        <div id="knowledgeContent">`;

        if (currentTab === 'signs') {
            html += renderSigns();
        } else if (currentTab === 'regulations') {
            html += renderRegulations();
        } else {
            html += renderConfusing();
        }

        html += `</div>`;
        container.innerHTML = html;
    }

    function switchTab(tab) {
        currentTab = tab;
        render(document.getElementById('knowledgeSection'));
    }

    return {
        render,
        switchTab,
    };
})();
