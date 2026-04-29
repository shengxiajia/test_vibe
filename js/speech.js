// ==================== 语音读题模块 ====================
const Speech = (() => {
    let synth = window.speechSynthesis;
    let speaking = false;
    let currentUtterance = null;
    let rate = 1.0;
    let autoMode = false;
    let onEndCallback = null;

    function init() {
        if (!synth) {
            console.warn('当前浏览器不支持语音合成');
            return false;
        }
        // 加载已保存的设置
        const saved = localStorage.getItem('speechSettings');
        if (saved) {
            const settings = JSON.parse(saved);
            rate = settings.rate || 1.0;
        }
        return true;
    }

    function speak(text, callback) {
        if (!synth) return;

        stop();

        currentUtterance = new SpeechSynthesisUtterance(text);
        currentUtterance.lang = 'zh-CN';
        currentUtterance.rate = rate;
        currentUtterance.pitch = 1;

        currentUtterance.onstart = () => {
            speaking = true;
            updateUI();
        };

        currentUtterance.onend = () => {
            speaking = false;
            updateUI();
            if (callback) callback();
            if (onEndCallback) onEndCallback();
        };

        currentUtterance.onerror = () => {
            speaking = false;
            updateUI();
        };

        synth.speak(currentUtterance);
    }

    function speakQuestion(question) {
        if (!synth) return;

        let text = question.question;

        // 添加选项
        const letters = ['A', 'B', 'C', 'D'];
        question.options.forEach((opt, i) => {
            text += `。选项${letters[i]}，${opt}`;
        });

        speak(text);
    }

    function stop() {
        if (synth) {
            synth.cancel();
            speaking = false;
            updateUI();
        }
    }

    function pause() {
        if (synth && speaking) {
            synth.pause();
        }
    }

    function resume() {
        if (synth) {
            synth.resume();
        }
    }

    function setRate(newRate) {
        rate = parseFloat(newRate);
        localStorage.setItem('speechSettings', JSON.stringify({ rate }));
    }

    function setOnEnd(callback) {
        onEndCallback = callback;
    }

    function isSpeaking() {
        return speaking;
    }

    function updateUI() {
        const btn = document.getElementById('speechToggleBtn');
        if (btn) {
            if (speaking) {
                btn.classList.add('active');
                btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`;
            } else {
                btn.classList.remove('active');
                btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
            }
        }
    }

    function renderControls() {
        return `
        <div class="speech-controls">
            <button id="speechToggleBtn" class="speech-btn" onclick="Speech.toggle()" title="朗读题目">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
                </svg>
            </button>
            <div class="speech-speed">
                <span>语速</span>
                <select id="speechRate" onchange="Speech.setRate(this.value)">
                    <option value="0.5" ${rate === 0.5 ? 'selected' : ''}>0.5x</option>
                    <option value="0.75" ${rate === 0.75 ? 'selected' : ''}>0.75x</option>
                    <option value="1" ${rate === 1 ? 'selected' : ''}>1.0x</option>
                    <option value="1.25" ${rate === 1.25 ? 'selected' : ''}>1.25x</option>
                    <option value="1.5" ${rate === 1.5 ? 'selected' : ''}>1.5x</option>
                    <option value="2" ${rate === 2 ? 'selected' : ''}>2.0x</option>
                </select>
            </div>
        </div>`;
    }

    function toggle() {
        if (speaking) {
            stop();
        } else {
            // 触发当前页面的读题
            if (typeof Practice !== 'undefined' && Practice.getCurrentQuestion) {
                const q = Practice.getCurrentQuestion();
                if (q) speakQuestion(q);
            } else if (typeof Exam !== 'undefined' && Exam.getCurrentQuestion) {
                const q = Exam.getCurrentQuestion();
                if (q) speakQuestion(q);
            }
        }
    }

    return {
        init,
        speak,
        speakQuestion,
        stop,
        pause,
        resume,
        setRate,
        setOnEnd,
        isSpeaking,
        toggle,
        renderControls,
    };
})();
