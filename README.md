# 🎨 Icon Maker

一个现代化的在线图标生成器，支持多种形状、渐变、预设模板，可导出多尺寸图标。

![Icon Maker Preview](https://via.placeholder.com/800x400?text=Icon+Maker+Preview)

## ✨ 功能特性

### 📐 形状支持
- 圆角方形
- 圆形
- 方形
- 超椭圆 (Squircle)
- 六边形
- 八边形

### 🎨 背景样式
- 纯色填充
- 线性渐变（可调角度）
- 径向渐变

### ✏️ 内容类型
- **文字** - 支持多行、自动换行、自动缩放
- **Emoji** - 64个精选表情
- **图标** - 32个矢量图标（纯代码绘制）

### 📦 预设模板（27种）
| 分类 | 模板 |
|------|------|
| 设计风格 | iOS, Material, Fluent, Neumorphic, Glass, Flat |
| 渐变系列 | 渐变粉, 渐变蓝, 夕阳, 深海, 森林, 极光 |
| 品牌风格 | Instagram, Twitter, Spotify, YouTube, TikTok, Discord |
| 暗色系列 | 暗夜, 星空, 碳黑 |
| 亮色系列 | 暖阳, 晴天, 薰衣草 |
| 特殊风格 | 霓虹, 糖果, 赛博朋克 |

### 📥 导出选项
- **格式**: PNG, JPEG, WebP
- **尺寸**: 16×16 ~ 512×512
- **批量导出**: 一键导出所有尺寸

## 🚀 快速开始

### 在线使用
直接用浏览器打开 `index.html` 即可使用：

```bash
# 克隆项目
git clone https://github.com/your-username/icon-maker.git

# 打开页面
cd icon-maker
open index.html  # macOS
start index.html # Windows
xdg-open index.html # Linux
```

### 本地服务器
```bash
# 使用 Python
python -m http.server 8080

# 使用 Node.js
npx serve

# 使用 PHP
php -S localhost:8080
```

然后访问 `http://localhost:8080`

## 📁 项目结构

```
icon-maker/
├── index.html    # 主页面
├── styles.css    # 样式文件
├── app.js        # 核心逻辑
└── README.md     # 说明文档
```

## 🛠️ 技术栈

- **HTML5 Canvas** - 图标绘制
- **CSS3** - 现代化UI设计
- **Vanilla JavaScript** - 纯原生实现，无依赖

## 💡 使用技巧

1. **快速预览** - 底部可查看 16px~256px 多尺寸预览
2. **预设模板** - 点击预设可快速应用整套样式
3. **文字自适应** - 输入长文字会自动换行和缩放
4. **圆角调节** - 对圆角方形和超椭圆有效

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

[MIT License](LICENSE)

## 🙏 致谢

灵感来源于各大设计系统的图标规范，感谢开源社区的贡献。
