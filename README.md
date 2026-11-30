# LinuxDo 收藏夹增强版

为 [LINUX DO](https://linux.do/) 提供自定义收藏夹的用户脚本。支持收藏主题和楼层、按文件夹管理、搜索、批量导入站内书签，以及通过 GitHub Gist 同步。

## 安装和升级

1. 在浏览器安装 Tampermonkey 或 ScriptCat。
2. 首次安装时，打开 [linux-do-favorites.user.js](./linux-do-favorites.user.js)，点击 GitHub 文件页的 **Raw**，在脚本管理器中确认安装。
3. 如果已经在用「LinuxDo 收藏夹」，可以把新版完整代码粘贴到现有脚本条目中并保存。此版本沿用脚本名称、命名空间和存储键，可继续读取已有收藏。保存后刷新 Linux.do。

## 1.0.25

- 把帖子、主题页和主题列表的收藏夹入口改为低对比度文字和下拉箭头。支持键盘打开、选择和按 Esc 关闭。
- 把收藏夹名称和收藏内容按纯文本显示，过滤无法安全打开的备份链接。

## 1.0.24

- 在书签分页和分类数据获取完毕后，读取最新收藏并合并导入结果，避免覆盖同一页面等待期间新增的收藏。
- 标明书签分页未完成的情况。书签接口出错时，使用开始导入时页面上可见的书签。
- 复用书签收藏索引，批量补全楼层摘要，移除重复初始化。

已通过语法检查、书签导入回归测试和 Edge 模拟页面测试。

## 署名

原作者 [eamooooon](https://github.com/eamooooon)，原项目 [LinuxDo-Favs](https://github.com/eamooooon/LinuxDo-Favs)。此增强版接续 `1.0.23-enhanced`，由 [Acetab](https://github.com/Acetab) 维护并经授权发布。
