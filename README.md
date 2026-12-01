# 测测你的灵魂对应哪位中国历史人物

纯前端趣味人格测试网页（无需后端服务器），40 道现代生活情景单选题，覆盖 **7 大古风阵营 × 14 位传奇历史人物**，自动绘制六维灵魂雷达图并支持一键生成 **1080×1440 小红书/朋友圈高清国风晒图卡**（完美兼容微信浏览器长按保存）。

## 目录结构

- `index.html`：响应式页面结构（适配手机竖屏与电脑端）
- `styles.css`：新中式宣纸/朱砂印/鎏金视觉样式（无外链字体依赖，国内网络与微信秒开）
- `data.js`：题库（40 题）与 14 位历史人物配置（**换题库、换主题、换结果只需替换本文件**）
- `app.js`：六维评分匹配引擎、SVG 雷达图与 Canvas 高清晒图卡生成逻辑

## 运营小技巧（快速出小红书晒图素材）

在公开链接后面加上 `?preview=人物ID` 可直接预览对应人物结果页并生成高清卡片，方便制作商品主图与小红书爆款封面：

- `?preview=zhugeliang`（诸葛亮 · 谋士）
- `?preview=zhangliang`（张良 · 谋士）
- `?preview=caocao`（曹操 · 帝王）
- `?preview=wuzetian`（武则天 · 帝王）
- `?preview=sushi`（苏轼 · 文人）
- `?preview=liqingzhao`（李清照 · 文人）
- `?preview=jingke`（荆轲 · 侠客）
- `?preview=xinqiji`（辛弃疾 · 侠客）
- `?preview=libai`（李白 · 诗人）
- `?preview=dufu`（杜甫 · 诗人）
- `?preview=huoqubing`（霍去病 · 将领）
- `?preview=huamulan`（花木兰 · 将领）
- `?preview=taoyuanming`（陶渊明 · 隐士）
- `?preview=zhuangzi`（庄子 · 隐士）

> 声明：本测试为趣味人格探索，非历史知识考核，亦非专业心理诊断。
