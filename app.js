// Icon Maker - 图标生成器（优化版）
class IconMaker {
    constructor() {
        this.canvas = document.getElementById('iconCanvas');
        this.ctx = this.canvas.getContext('2d');
        
        // 默认配置
        this.config = {
            shape: 'rounded-square',
            borderRadius: 20,
            gradientType: 'solid',
            primaryColor: '#6366f1',
            secondaryColor: '#8b5cf6',
            gradientAngle: 135,
            contentType: 'text',
            text: 'A',
            emoji: '🚀',
            icon: 'home',
            contentColor: '#ffffff',
            fontSize: 50
        };
        
        // 预设配置
        this.presets = {
            // 设计风格
            ios: { shape: 'squircle', borderRadius: 25, gradientType: 'linear', primaryColor: '#667eea', secondaryColor: '#764ba2', gradientAngle: 135 },
            material: { shape: 'circle', borderRadius: 50, gradientType: 'solid', primaryColor: '#1a73e8', secondaryColor: '#1a73e8' },
            fluent: { shape: 'rounded-square', borderRadius: 15, gradientType: 'linear', primaryColor: '#00bcf2', secondaryColor: '#0078d4' },
            neumorphic: { shape: 'rounded-square', borderRadius: 25, gradientType: 'solid', primaryColor: '#e0e5ec', secondaryColor: '#e0e5ec', contentColor: '#555555' },
            glassmorphism: { shape: 'rounded-square', borderRadius: 25, gradientType: 'linear', primaryColor: '#ffffff', secondaryColor: '#e0e0e0', contentColor: '#333333' },
            flat: { shape: 'rounded-square', borderRadius: 20, gradientType: 'solid', primaryColor: '#2ecc71', secondaryColor: '#2ecc71' },
            // 渐变系列
            gradient1: { shape: 'rounded-square', borderRadius: 20, gradientType: 'linear', primaryColor: '#f093fb', secondaryColor: '#f5576c' },
            gradient2: { shape: 'rounded-square', borderRadius: 20, gradientType: 'linear', primaryColor: '#4facfe', secondaryColor: '#00f2fe' },
            sunset: { shape: 'rounded-square', borderRadius: 20, gradientType: 'linear', primaryColor: '#fa709a', secondaryColor: '#fee140' },
            ocean: { shape: 'rounded-square', borderRadius: 20, gradientType: 'linear', primaryColor: '#667eea', secondaryColor: '#764ba2', gradientAngle: 180 },
            forest: { shape: 'rounded-square', borderRadius: 20, gradientType: 'linear', primaryColor: '#11998e', secondaryColor: '#38ef7d' },
            aurora: { shape: 'rounded-square', borderRadius: 20, gradientType: 'linear', primaryColor: '#a8edea', secondaryColor: '#fed6e3', contentColor: '#555555' },
            // 品牌风格
            instagram: { shape: 'rounded-square', borderRadius: 22, gradientType: 'linear', primaryColor: '#f09433', secondaryColor: '#bc1888', gradientAngle: 45 },
            twitter: { shape: 'circle', borderRadius: 50, gradientType: 'solid', primaryColor: '#1da1f2', secondaryColor: '#1da1f2' },
            spotify: { shape: 'circle', borderRadius: 50, gradientType: 'solid', primaryColor: '#1db954', secondaryColor: '#1db954' },
            youtube: { shape: 'rounded-square', borderRadius: 20, gradientType: 'solid', primaryColor: '#ff0000', secondaryColor: '#ff0000' },
            tiktok: { shape: 'circle', borderRadius: 50, gradientType: 'solid', primaryColor: '#000000', secondaryColor: '#000000' },
            discord: { shape: 'rounded-square', borderRadius: 25, gradientType: 'solid', primaryColor: '#5865f2', secondaryColor: '#5865f2' },
            // 暗色系列
            dark1: { shape: 'rounded-square', borderRadius: 20, gradientType: 'linear', primaryColor: '#434343', secondaryColor: '#000000' },
            dark2: { shape: 'rounded-square', borderRadius: 20, gradientType: 'linear', primaryColor: '#0f0c29', secondaryColor: '#24243e' },
            dark3: { shape: 'rounded-square', borderRadius: 20, gradientType: 'linear', primaryColor: '#232526', secondaryColor: '#414345' },
            // 亮色系列
            light1: { shape: 'rounded-square', borderRadius: 20, gradientType: 'linear', primaryColor: '#ffecd2', secondaryColor: '#fcb69f', contentColor: '#333333' },
            light2: { shape: 'rounded-square', borderRadius: 20, gradientType: 'linear', primaryColor: '#a1c4fd', secondaryColor: '#c2e9fb', contentColor: '#333333' },
            light3: { shape: 'rounded-square', borderRadius: 20, gradientType: 'linear', primaryColor: '#d299c2', secondaryColor: '#fef9d7', contentColor: '#333333' },
            // 特殊风格
            neon: { shape: 'rounded-square', borderRadius: 15, gradientType: 'linear', primaryColor: '#00f260', secondaryColor: '#0575e6' },
            candy: { shape: 'rounded-square', borderRadius: 25, gradientType: 'linear', primaryColor: '#ff6a88', secondaryColor: '#ff99ac' },
            cyberpunk: { shape: 'hexagon', borderRadius: 20, gradientType: 'linear', primaryColor: '#fc00ff', secondaryColor: '#00dbde' }
        };
        
        // 图标绘制函数映射
        this.iconDrawers = {
            home: (ctx, x, y, s) => {
                ctx.beginPath();
                ctx.moveTo(x, y - s * 0.7);
                ctx.lineTo(x - s * 0.7, y);
                ctx.lineTo(x - s * 0.5, y);
                ctx.lineTo(x - s * 0.5, y + s * 0.6);
                ctx.lineTo(x + s * 0.5, y + s * 0.6);
                ctx.lineTo(x + s * 0.5, y);
                ctx.lineTo(x + s * 0.7, y);
                ctx.closePath();
                ctx.stroke();
            },
            user: (ctx, x, y, s) => {
                ctx.beginPath();
                ctx.arc(x, y - s * 0.2, s * 0.35, 0, Math.PI * 2);
                ctx.stroke();
                ctx.beginPath();
                ctx.arc(x, y + s * 0.9, s * 0.6, Math.PI * 1.3, Math.PI * 1.7, true);
                ctx.stroke();
            },
            users: (ctx, x, y, s) => {
                [[x - s * 0.3, y - s * 0.15, s * 0.28], [x + s * 0.35, y - s * 0.15, s * 0.22]].forEach(([cx, cy, r]) => {
                    ctx.beginPath();
                    ctx.arc(cx, cy, r, 0, Math.PI * 2);
                    ctx.stroke();
                });
                [[x - s * 0.3, y + s * 0.7, s * 0.45], [x + s * 0.35, y + s * 0.75, s * 0.35]].forEach(([cx, cy, r]) => {
                    ctx.beginPath();
                    ctx.arc(cx, cy, r, Math.PI * 1.3, Math.PI * 1.7, true);
                    ctx.stroke();
                });
            },
            settings: (ctx, x, y, s) => {
                for (let i = 0; i < 6; i++) {
                    const angle = (i / 6) * Math.PI * 2;
                    ctx.beginPath();
                    ctx.arc(x + Math.cos(angle) * s * 0.55, y + Math.sin(angle) * s * 0.55, s * 0.15, 0, Math.PI * 2);
                    ctx.stroke();
                }
            },
            mail: (ctx, x, y, s) => {
                ctx.strokeRect(x - s * 0.6, y - s * 0.4, s * 1.2, s * 0.8);
                ctx.beginPath();
                ctx.moveTo(x - s * 0.6, y - s * 0.4);
                ctx.lineTo(x, y + s * 0.1);
                ctx.lineTo(x + s * 0.6, y - s * 0.4);
                ctx.stroke();
            },
            chat: (ctx, x, y, s) => {
                ctx.beginPath();
                ctx.moveTo(x - s * 0.5, y - s * 0.3);
                ctx.lineTo(x + s * 0.5, y - s * 0.3);
                ctx.lineTo(x + s * 0.5, y + s * 0.25);
                ctx.lineTo(x + s * 0.15, y + s * 0.25);
                ctx.lineTo(x, y + s * 0.5);
                ctx.lineTo(x - s * 0.1, y + s * 0.25);
                ctx.lineTo(x - s * 0.5, y + s * 0.25);
                ctx.closePath();
                ctx.stroke();
            },
            phone: (ctx, x, y, s) => {
                ctx.beginPath();
                ctx.moveTo(x + s * 0.4, y - s * 0.5);
                ctx.lineTo(x + s * 0.5, y - s * 0.3);
                ctx.lineTo(x + s * 0.25, y - s * 0.05);
                ctx.lineTo(x + s * 0.05, y - s * 0.25);
                ctx.lineTo(x - s * 0.25, y + s * 0.05);
                ctx.lineTo(x - s * 0.05, y + s * 0.35);
                ctx.lineTo(x - s * 0.35, y + s * 0.5);
                ctx.lineTo(x - s * 0.5, y + s * 0.3);
                ctx.quadraticCurveTo(x - s * 0.3, y, x + s * 0.3, y - s * 0.4);
                ctx.stroke();
            },
            video: (ctx, x, y, s) => {
                ctx.strokeRect(x - s * 0.55, y - s * 0.35, s * 0.85, s * 0.7);
                ctx.beginPath();
                ctx.moveTo(x + s * 0.3, y - s * 0.2);
                ctx.lineTo(x + s * 0.55, y - s * 0.35);
                ctx.lineTo(x + s * 0.55, y + s * 0.35);
                ctx.lineTo(x + s * 0.3, y + s * 0.2);
                ctx.stroke();
            },
            heart: (ctx, x, y, s) => {
                ctx.beginPath();
                ctx.moveTo(x, y + s * 0.3);
                ctx.bezierCurveTo(x - s * 0.8, y - s * 0.3, x - s * 0.8, y - s * 0.8, x, y - s * 0.4);
                ctx.bezierCurveTo(x + s * 0.8, y - s * 0.8, x + s * 0.8, y - s * 0.3, x, y + s * 0.3);
                ctx.fill();
            },
            star: (ctx, x, y, s) => {
                this.drawStar(ctx, x, y, 5, s * 0.6, s * 0.3);
                ctx.fill();
            },
            bookmark: (ctx, x, y, s) => {
                ctx.beginPath();
                ctx.moveTo(x - s * 0.35, y - s * 0.5);
                ctx.lineTo(x + s * 0.35, y - s * 0.5);
                ctx.lineTo(x + s * 0.35, y + s * 0.5);
                ctx.lineTo(x, y + s * 0.15);
                ctx.lineTo(x - s * 0.35, y + s * 0.5);
                ctx.closePath();
                ctx.stroke();
            },
            share: (ctx, x, y, s) => {
                [[x + s * 0.35, y - s * 0.35], [x + s * 0.35, y + s * 0.35], [x - s * 0.35, y]].forEach(([cx, cy]) => {
                    ctx.beginPath();
                    ctx.arc(cx, cy, s * 0.2, 0, Math.PI * 2);
                    ctx.stroke();
                });
                ctx.beginPath();
                ctx.moveTo(x - s * 0.18, y - s * 0.08);
                ctx.lineTo(x + s * 0.18, y - s * 0.27);
                ctx.moveTo(x - s * 0.18, y + s * 0.08);
                ctx.lineTo(x + s * 0.18, y + s * 0.27);
                ctx.stroke();
            },
            check: (ctx, x, y, s) => {
                ctx.beginPath();
                ctx.moveTo(x - s * 0.5, y);
                ctx.lineTo(x - s * 0.1, y + s * 0.4);
                ctx.lineTo(x + s * 0.5, y - s * 0.4);
                ctx.stroke();
            },
            plus: (ctx, x, y, s) => {
                ctx.beginPath();
                ctx.moveTo(x - s * 0.5, y);
                ctx.lineTo(x + s * 0.5, y);
                ctx.moveTo(x, y - s * 0.5);
                ctx.lineTo(x, y + s * 0.5);
                ctx.stroke();
            },
            minus: (ctx, x, y, s) => {
                ctx.beginPath();
                ctx.moveTo(x - s * 0.5, y);
                ctx.lineTo(x + s * 0.5, y);
                ctx.stroke();
            },
            close: (ctx, x, y, s) => {
                ctx.beginPath();
                ctx.moveTo(x - s * 0.4, y - s * 0.4);
                ctx.lineTo(x + s * 0.4, y + s * 0.4);
                ctx.moveTo(x + s * 0.4, y - s * 0.4);
                ctx.lineTo(x - s * 0.4, y + s * 0.4);
                ctx.stroke();
            },
            folder: (ctx, x, y, s) => {
                ctx.beginPath();
                ctx.moveTo(x - s * 0.55, y - s * 0.35);
                ctx.lineTo(x - s * 0.15, y - s * 0.35);
                ctx.lineTo(x - s * 0.05, y - s * 0.2);
                ctx.lineTo(x + s * 0.55, y - s * 0.2);
                ctx.lineTo(x + s * 0.55, y + s * 0.4);
                ctx.lineTo(x - s * 0.55, y + s * 0.4);
                ctx.closePath();
                ctx.stroke();
            },
            file: (ctx, x, y, s) => {
                ctx.beginPath();
                ctx.moveTo(x - s * 0.35, y - s * 0.5);
                ctx.lineTo(x + s * 0.15, y - s * 0.5);
                ctx.lineTo(x + s * 0.35, y - s * 0.3);
                ctx.lineTo(x + s * 0.35, y + s * 0.5);
                ctx.lineTo(x - s * 0.35, y + s * 0.5);
                ctx.closePath();
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(x + s * 0.15, y - s * 0.5);
                ctx.lineTo(x + s * 0.15, y - s * 0.3);
                ctx.lineTo(x + s * 0.35, y - s * 0.3);
                ctx.stroke();
            },
            image: (ctx, x, y, s) => {
                ctx.strokeRect(x - s * 0.5, y - s * 0.4, s * 1, s * 0.8);
                ctx.beginPath();
                ctx.arc(x - s * 0.2, y - s * 0.1, s * 0.15, 0, Math.PI * 2);
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(x - s * 0.5, y + s * 0.3);
                ctx.lineTo(x - s * 0.1, y - s * 0.1);
                ctx.lineTo(x + s * 0.2, y + s * 0.2);
                ctx.lineTo(x + s * 0.5, y - s * 0.05);
                ctx.stroke();
            },
            download: (ctx, x, y, s) => {
                ctx.beginPath();
                ctx.moveTo(x, y - s * 0.5);
                ctx.lineTo(x, y + s * 0.2);
                ctx.moveTo(x - s * 0.3, y - s * 0.1);
                ctx.lineTo(x, y + s * 0.2);
                ctx.lineTo(x + s * 0.3, y - s * 0.1);
                ctx.moveTo(x - s * 0.5, y + s * 0.35);
                ctx.lineTo(x - s * 0.5, y + s * 0.5);
                ctx.lineTo(x + s * 0.5, y + s * 0.5);
                ctx.lineTo(x + s * 0.5, y + s * 0.35);
                ctx.stroke();
            },
            play: (ctx, x, y, s) => {
                ctx.beginPath();
                ctx.moveTo(x - s * 0.25, y - s * 0.45);
                ctx.lineTo(x + s * 0.4, y);
                ctx.lineTo(x - s * 0.25, y + s * 0.45);
                ctx.closePath();
                ctx.fill();
            },
            pause: (ctx, x, y, s) => {
                ctx.fillRect(x - s * 0.35, y - s * 0.4, s * 0.25, s * 0.8);
                ctx.fillRect(x + s * 0.1, y - s * 0.4, s * 0.25, s * 0.8);
            },
            music: (ctx, x, y, s) => {
                ctx.beginPath();
                ctx.arc(x + s * 0.15, y + s * 0.4, s * 0.25, 0, Math.PI * 2);
                ctx.fill();
                ctx.beginPath();
                ctx.arc(x - s * 0.35, y + s * 0.25, s * 0.25, 0, Math.PI * 2);
                ctx.fill();
                ctx.beginPath();
                ctx.moveTo(x - s * 0.1, y - s * 0.5);
                ctx.lineTo(x + s * 0.4, y - s * 0.35);
                ctx.lineTo(x + s * 0.4, y + s * 0.4);
                ctx.lineTo(x + s * 0.15, y + s * 0.15);
                ctx.lineTo(x + s * 0.15, y - s * 0.35);
                ctx.lineTo(x - s * 0.1, y - s * 0.5);
                ctx.closePath();
                ctx.fill();
            },
            camera: (ctx, x, y, s) => {
                ctx.strokeRect(x - s * 0.5, y - s * 0.3, s * 1, s * 0.7);
                ctx.beginPath();
                ctx.moveTo(x - s * 0.25, y - s * 0.3);
                ctx.lineTo(x - s * 0.15, y - s * 0.5);
                ctx.lineTo(x + s * 0.15, y - s * 0.5);
                ctx.lineTo(x + s * 0.25, y - s * 0.3);
                ctx.stroke();
                ctx.beginPath();
                ctx.arc(x, y + s * 0.05, s * 0.25, 0, Math.PI * 2);
                ctx.stroke();
            },
            search: (ctx, x, y, s) => {
                ctx.beginPath();
                ctx.arc(x - s * 0.1, y - s * 0.1, s * 0.4, 0, Math.PI * 2);
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(x + s * 0.2, y + s * 0.2);
                ctx.lineTo(x + s * 0.5, y + s * 0.5);
                ctx.stroke();
            },
            lock: (ctx, x, y, s) => {
                ctx.strokeRect(x - s * 0.4, y - s * 0.1, s * 0.8, s * 0.6);
                ctx.beginPath();
                ctx.arc(x, y - s * 0.1, s * 0.25, Math.PI, 0);
                ctx.moveTo(x - s * 0.25, y - s * 0.1);
                ctx.lineTo(x - s * 0.25, y + s * 0.05);
                ctx.stroke();
                ctx.beginPath();
                ctx.arc(x, y + s * 0.2, s * 0.08, 0, Math.PI * 2);
                ctx.fill();
            },
            unlock: (ctx, x, y, s) => {
                ctx.strokeRect(x - s * 0.4, y - s * 0.1, s * 0.8, s * 0.6);
                ctx.beginPath();
                ctx.arc(x, y - s * 0.25, s * 0.25, Math.PI, 0);
                ctx.moveTo(x + s * 0.25, y - s * 0.25);
                ctx.lineTo(x + s * 0.25, y + s * 0.05);
                ctx.stroke();
                ctx.beginPath();
                ctx.arc(x, y + s * 0.2, s * 0.08, 0, Math.PI * 2);
                ctx.fill();
            },
            bell: (ctx, x, y, s) => {
                ctx.beginPath();
                ctx.arc(x, y - s * 0.05, s * 0.35, Math.PI * 0.15, Math.PI * 0.85);
                ctx.lineTo(x + s * 0.3, y + s * 0.35);
                ctx.lineTo(x - s * 0.3, y + s * 0.35);
                ctx.closePath();
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(x - s * 0.05, y - s * 0.5);
                ctx.lineTo(x - s * 0.05, y - s * 0.4);
                ctx.stroke();
                ctx.beginPath();
                ctx.arc(x, y + s * 0.5, s * 0.12, 0, Math.PI);
                ctx.stroke();
            },
            'arrow-right': (ctx, x, y, s) => {
                ctx.beginPath();
                ctx.moveTo(x - s * 0.4, y);
                ctx.lineTo(x + s * 0.4, y);
                ctx.moveTo(x + s * 0.1, y - s * 0.3);
                ctx.lineTo(x + s * 0.4, y);
                ctx.lineTo(x + s * 0.1, y + s * 0.3);
                ctx.stroke();
            },
            'arrow-up': (ctx, x, y, s) => {
                ctx.beginPath();
                ctx.moveTo(x, y + s * 0.4);
                ctx.lineTo(x, y - s * 0.4);
                ctx.moveTo(x - s * 0.3, y - s * 0.1);
                ctx.lineTo(x, y - s * 0.4);
                ctx.lineTo(x + s * 0.3, y - s * 0.1);
                ctx.stroke();
            },
            'arrow-down': (ctx, x, y, s) => {
                ctx.beginPath();
                ctx.moveTo(x, y - s * 0.4);
                ctx.lineTo(x, y + s * 0.4);
                ctx.moveTo(x - s * 0.3, y + s * 0.1);
                ctx.lineTo(x, y + s * 0.4);
                ctx.lineTo(x + s * 0.3, y + s * 0.1);
                ctx.stroke();
            },
            menu: (ctx, x, y, s) => {
                ctx.beginPath();
                ctx.moveTo(x - s * 0.4, y - s * 0.3);
                ctx.lineTo(x + s * 0.4, y - s * 0.3);
                ctx.moveTo(x - s * 0.4, y);
                ctx.lineTo(x + s * 0.4, y);
                ctx.moveTo(x - s * 0.4, y + s * 0.3);
                ctx.lineTo(x + s * 0.4, y + s * 0.3);
                ctx.stroke();
            }
        };
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.render();
    }
    
    // 通用按钮组绑定方法
    bindButtonGroup(selector, configKey, callback = null) {
        document.querySelectorAll(selector).forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll(selector).forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.config[configKey] = btn.dataset[configKey] || btn.dataset.type || btn.dataset.shape || btn.dataset.icon || btn.textContent;
                if (callback) callback(btn);
                this.render();
            });
        });
    }
    
    // 通用滑块绑定方法
    bindSlider(sliderId, valueId, configKey, callback = null) {
        const slider = document.getElementById(sliderId);
        const valueDisplay = document.getElementById(valueId);
        slider.addEventListener('input', () => {
            this.config[configKey] = parseInt(slider.value);
            valueDisplay.textContent = slider.value;
            if (callback) callback(slider.value);
            this.render();
        });
    }
    
    // 通用颜色输入绑定方法
    bindColorInput(inputId, configKey) {
        document.getElementById(inputId).addEventListener('input', (e) => {
            this.config[configKey] = e.target.value;
            this.render();
        });
    }
    
    bindEvents() {
        // 使用通用方法绑定按钮组
        this.bindButtonGroup('.shape-btn', 'shape');
        this.bindButtonGroup('.gradient-btn', 'gradientType', () => this.updateGradientUI());
        this.bindButtonGroup('.content-btn', 'contentType', () => this.updateContentUI());
        this.bindButtonGroup('.emoji-btn', 'emoji');
        this.bindButtonGroup('.icon-btn', 'icon');
        
        // 使用通用方法绑定滑块
        this.bindSlider('borderRadius', 'radiusValue', 'borderRadius');
        this.bindSlider('angle', 'angleValue', 'gradientAngle');
        this.bindSlider('fontSize', 'fontSizeValue', 'fontSize');
        
        // 使用通用方法绑定颜色输入
        this.bindColorInput('primaryColor', 'primaryColor');
        this.bindColorInput('secondaryColor', 'secondaryColor');
        this.bindColorInput('contentColor', 'contentColor');
        
        // 文字输入
        document.getElementById('iconText').addEventListener('input', (e) => {
            this.config.text = e.target.value;
            this.render();
        });
        
        // 预设模板
        document.querySelectorAll('.preset-btn').forEach(btn => {
            btn.addEventListener('click', () => this.applyPreset(btn.dataset.preset));
        });
        
        // 导出
        document.getElementById('exportBtn').addEventListener('click', () => this.exportIcon());
    }
    
    updateGradientUI() {
        const isSolid = this.config.gradientType === 'solid';
        document.getElementById('secondaryColorInput').style.display = isSolid ? 'none' : 'block';
        document.getElementById('gradientAngle').style.display = isSolid ? 'none' : 'block';
    }
    
    updateContentUI() {
        const types = ['text', 'emoji', 'icon'];
        const elements = {
            text: 'textInputGroup',
            emoji: 'emojiGrid',
            icon: 'iconGrid'
        };
        types.forEach(type => {
            document.getElementById(elements[type]).style.display = 
                this.config.contentType === type ? (type === 'text' ? 'block' : 'grid') : 'none';
        });
    }
    
    applyPreset(preset) {
        const p = this.presets[preset];
        if (p) {
            Object.assign(this.config, p);
            this.updateControls();
            this.render();
        }
    }
    
    updateControls() {
        // 更新形状按钮
        document.querySelectorAll('.shape-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.shape === this.config.shape);
        });
        
        // 更新滑块
        const sliders = [
            ['borderRadius', 'radiusValue', 'borderRadius'],
            ['angle', 'angleValue', 'gradientAngle'],
            ['fontSize', 'fontSizeValue', 'fontSize']
        ];
        sliders.forEach(([sliderId, valueId, configKey]) => {
            document.getElementById(sliderId).value = this.config[configKey];
            document.getElementById(valueId).textContent = this.config[configKey];
        });
        
        // 更新渐变类型
        document.querySelectorAll('.gradient-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.type === this.config.gradientType);
        });
        
        // 更新颜色
        document.getElementById('primaryColor').value = this.config.primaryColor;
        document.getElementById('secondaryColor').value = this.config.secondaryColor;
        document.getElementById('contentColor').value = this.config.contentColor || '#ffffff';
        
        this.updateGradientUI();
    }
    
    render() {
        const size = 512;
        this.ctx.clearRect(0, 0, size, size);
        this.drawBackground(size);
        this.drawContent(size);
        this.updatePreviews();
    }
    
    drawBackground(size) {
        const ctx = this.ctx;
        const margin = 20;
        const innerSize = size - margin * 2;
        
        ctx.save();
        this.createShapePath(margin, margin, innerSize);
        
        let fill;
        if (this.config.gradientType === 'solid') {
            fill = this.config.primaryColor;
        } else {
            const angle = this.config.gradientAngle * Math.PI / 180;
            const gradient = this.config.gradientType === 'radial'
                ? ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
                : ctx.createLinearGradient(
                    size / 2 - Math.cos(angle) * size / 2,
                    size / 2 - Math.sin(angle) * size / 2,
                    size / 2 + Math.cos(angle) * size / 2,
                    size / 2 + Math.sin(angle) * size / 2
                );
            gradient.addColorStop(0, this.config.primaryColor);
            gradient.addColorStop(1, this.config.secondaryColor);
            fill = gradient;
        }
        
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.restore();
    }
    
    createShapePath(x, y, size) {
        const ctx = this.ctx;
        const radius = size * this.config.borderRadius / 100;
        
        ctx.beginPath();
        
        const shapes = {
            'circle': () => ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2),
            'square': () => ctx.rect(x, y, size, size),
            'rounded-square': () => this.roundRect(ctx, x, y, size, size, radius),
            'squircle': () => this.squircle(ctx, x, y, size, size, 0.6),
            'hexagon': () => this.polygon(ctx, x + size / 2, y + size / 2, size / 2, 6),
            'octagon': () => this.polygon(ctx, x + size / 2, y + size / 2, size / 2, 8)
        };
        
        if (shapes[this.config.shape]) {
            shapes[this.config.shape]();
        }
        
        ctx.closePath();
    }
    
    roundRect(ctx, x, y, width, height, radius) {
        ctx.moveTo(x + radius, y);
        ctx.lineTo(x + width - radius, y);
        ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
        ctx.lineTo(x + width, y + height - radius);
        ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
        ctx.lineTo(x + radius, y + height);
        ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
        ctx.lineTo(x, y + radius);
        ctx.quadraticCurveTo(x, y, x + radius, y);
    }
    
    squircle(ctx, x, y, width, height, curvature) {
        const cx = x + width / 2;
        const cy = y + height / 2;
        const r = Math.min(width, height) / 2;
        
        ctx.moveTo(cx + r, cy);
        for (let angle = 0; angle <= Math.PI * 2; angle += 0.05) {
            const cos = Math.cos(angle);
            const sin = Math.sin(angle);
            ctx.lineTo(
                cx + Math.pow(Math.abs(cos), 2 / curvature) * r * Math.sign(cos),
                cy + Math.pow(Math.abs(sin), 2 / curvature) * r * Math.sign(sin)
            );
        }
    }
    
    polygon(ctx, cx, cy, radius, sides) {
        const angleOffset = -Math.PI / 2;
        for (let i = 0; i < sides; i++) {
            const angle = angleOffset + (i * 2 * Math.PI / sides);
            const x = cx + radius * Math.cos(angle);
            const y = cy + radius * Math.sin(angle);
            i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
    }
    
    drawContent(size) {
        const ctx = this.ctx;
        const centerX = size / 2;
        const centerY = size / 2;
        const baseFontSize = size * this.config.fontSize / 100;

        ctx.save();
        ctx.fillStyle = this.config.contentColor;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        const contentTypes = {
            'text': () => {
                const text = this.config.text || '';
                const maxWidth = size * 0.7; // 最大宽度为画布的70%
                const maxHeight = size * 0.7; // 最大高度

                // 计算最佳字体大小和换行
                const result = this.calculateTextLayout(ctx, text, baseFontSize, maxWidth, maxHeight);
                const lines = result.lines;
                const fontSize = result.fontSize;
                const lineHeight = fontSize * 1.2;

                ctx.font = `bold ${fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;

                // 计算总高度并垂直居中
                const totalHeight = lines.length * lineHeight;
                const startY = centerY - totalHeight / 2 + lineHeight / 2;

                lines.forEach((line, index) => {
                    ctx.fillText(line, centerX, startY + index * lineHeight);
                });
            },
            'emoji': () => {
                ctx.font = `${baseFontSize}px "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
                ctx.fillText(this.config.emoji, centerX, centerY);
            },
            'icon': () => this.drawIcon(ctx, centerX, centerY, baseFontSize)
        };

        if (contentTypes[this.config.contentType]) {
            contentTypes[this.config.contentType]();
        }

        ctx.restore();
    }

    // 计算文字布局（自动换行 + 自动缩放）
    calculateTextLayout(ctx, text, maxFontSize, maxWidth, maxHeight) {
        const words = text.split('');
        const lines = [];
        let currentLine = '';

        // 设置初始字体大小
        let fontSize = maxFontSize;
        ctx.font = `bold ${fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;

        // 如果是短文本（1-2个字符），直接返回
        if (text.length <= 2) {
            // 检查是否需要缩小字体
            const metrics = ctx.measureText(text);
            if (metrics.width > maxWidth) {
                fontSize = Math.floor(fontSize * (maxWidth / metrics.width) * 0.95);
            }
            ctx.font = `bold ${fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
            return { lines: [text], fontSize };
        }

        // 尝试换行布局
        for (const char of words) {
            const testLine = currentLine + char;
            const metrics = ctx.measureText(testLine);

            if (metrics.width > maxWidth && currentLine !== '') {
                lines.push(currentLine);
                currentLine = char;
            } else {
                currentLine = testLine;
            }
        }
        if (currentLine) {
            lines.push(currentLine);
        }

        // 检查总高度是否超出，如果超出则缩小字体
        const lineHeight = fontSize * 1.2;
        let totalHeight = lines.length * lineHeight;

        while (totalHeight > maxHeight && fontSize > 20) {
            fontSize -= 2;
            ctx.font = `bold ${fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;

            // 重新计算换行
            const newLines = [];
            let newCurrentLine = '';

            for (const char of words) {
                const testLine = newCurrentLine + char;
                const metrics = ctx.measureText(testLine);

                if (metrics.width > maxWidth && newCurrentLine !== '') {
                    newLines.push(newCurrentLine);
                    newCurrentLine = char;
                } else {
                    newCurrentLine = testLine;
                }
            }
            if (newCurrentLine) {
                newLines.push(newCurrentLine);
            }

            lines.length = 0;
            lines.push(...newLines);

            totalHeight = lines.length * (fontSize * 1.2);
        }

        // 检查每行宽度是否超出
        let needsResize = false;
        for (const line of lines) {
            if (ctx.measureText(line).width > maxWidth) {
                needsResize = true;
                break;
            }
        }

        if (needsResize && fontSize > 20) {
            // 找出最宽的一行
            let maxLineWidth = 0;
            for (const line of lines) {
                const width = ctx.measureText(line).width;
                if (width > maxLineWidth) maxLineWidth = width;
            }
            // 按比例缩小
            const scale = maxWidth / maxLineWidth;
            fontSize = Math.floor(fontSize * scale * 0.95);
            fontSize = Math.max(fontSize, 20); // 最小字体20px
        }

        ctx.font = `bold ${fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
        return { lines, fontSize };
    }
    
    drawIcon(ctx, x, y, size) {
        ctx.save();
        ctx.strokeStyle = this.config.contentColor;
        ctx.fillStyle = this.config.contentColor;
        ctx.lineWidth = size / 15;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        
        const s = size / 2;
        
        if (this.iconDrawers[this.config.icon]) {
            this.iconDrawers[this.config.icon](ctx, x, y, s);
        }
        
        ctx.restore();
    }
    
    drawStar(ctx, cx, cy, points, outerRadius, innerRadius) {
        const step = Math.PI / points;
        ctx.beginPath();
        
        for (let i = 0; i < points * 2; i++) {
            const radius = i % 2 === 0 ? outerRadius : innerRadius;
            const angle = i * step - Math.PI / 2;
            const x = cx + Math.cos(angle) * radius;
            const y = cy + Math.sin(angle) * radius;
            i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        
        ctx.closePath();
    }
    
    updatePreviews() {
        [16, 32, 64, 128, 256].forEach(size => {
            const previewCanvas = document.querySelector(`.size-item[data-size="${size}"] canvas`);
            if (previewCanvas) {
                const previewCtx = previewCanvas.getContext('2d');
                previewCtx.clearRect(0, 0, size, size);
                previewCtx.drawImage(this.canvas, 0, 0, size, size);
            }
        });
    }
    
    async exportIcon() {
        const format = document.getElementById('exportFormat').value;
        const sizeOption = document.getElementById('exportSize').value;
        const sizes = sizeOption === 'all' ? [16, 32, 64, 128, 256, 512] : [parseInt(sizeOption)];
        
        if (format === 'ico') {
            await this.exportAsIco(sizes);
        } else {
            for (const size of sizes) {
                await this.downloadImage(size, format);
            }
        }
    }
    
    async downloadImage(size, format) {
        const exportCanvas = document.createElement('canvas');
        exportCanvas.width = size;
        exportCanvas.height = size;
        const exportCtx = exportCanvas.getContext('2d');
        exportCtx.drawImage(this.canvas, 0, 0, size, size);
        
        const mimeTypes = { jpeg: 'image/jpeg', webp: 'image/webp', png: 'image/png' };
        const dataUrl = exportCanvas.toDataURL(mimeTypes[format] || 'image/png', format === 'jpeg' ? 0.95 : undefined);
        
        const link = document.createElement('a');
        link.download = `icon_${size}x${size}.${format}`;
        link.href = dataUrl;
        link.click();
        
        await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    async exportAsIco(sizes) {
        for (const size of sizes) {
            await this.downloadImage(size, 'png');
        }
        alert('ICO格式已分别导出为不同尺寸的PNG文件。\n如需真正的ICO格式，请使用专业工具将PNG转换为ICO。');
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => new IconMaker());
