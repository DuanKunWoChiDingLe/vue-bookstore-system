# 线上图书系统 (Vue Bookstore System)

## 项目简介

这是一个使用 Vue 3 + TypeScript + Element Plus + Redux 构建的线上图书管理系统（SPA单页面应用）。系统提供了完整的书籍管理功能，包括添加、编辑、删除、搜索和排序等功能。

## 技术栈

- **前端框架**: Vue 3.5+
- **类型系统**: TypeScript 6.0+
- **状态管理**: Redux Toolkit 2.11+
- **UI组件库**: Element Plus 2.13+
- **构建工具**: Vite 8.0+
- **样式**: CSS3 + Flexbox/Grid

## 功能特性

### 基础功能
- ✅ 显示书籍列表（书名、价格、分类）
- ✅ 添加新书籍（弹窗表单）
- ✅ 编辑现有书籍（弹窗表单）
- ✅ 删除书籍（带二次确认）
- ✅ 批量删除书籍

### 高级功能
- ✅ 实时搜索（按书名、分类、描述搜索）
- ✅ 排序功能（按书名、价格、分类排序）
- ✅ 全选/取消全选
- ✅ 响应式设计（自适应不同屏幕尺寸）
- ✅ 浏览器窗口最大化检测

### 界面特性
- ✅ 卡片式书籍展示
- ✅ 横向排列布局
- ✅ 悬停动画效果
- ✅ 平滑的过渡动画
- ✅ 渐变按钮样式

## 项目结构

```
vue-bookstore-system/
├── src/
│   ├── assets/
│   │   ├── base.css          # 基础样式
│   │   ├── logo.svg          # Logo
│   │   └── main.css          # 主样式
│   ├── components/
│   │   ├── BookForm.vue      # 书籍表单组件
│   │   └── BookList.vue      # 书籍列表组件
│   ├── store/
│   │   ├── booksSlice.ts     # Redux slice
│   │   ├── hooks.ts          # Redux hooks
│   │   └── index.ts          # Store 入口
│   ├── App.vue               # 主应用组件
│   └── main.ts               # 应用入口
├── public/
│   └── favicon.ico           # 网站图标
├── index.html                # HTML 入口
├── package.json              # 项目配置
├── tsconfig.json             # TypeScript 配置
├── vite.config.ts            # Vite 配置
└── README.md                 # 项目文档
```

## Redux 状态管理

### State 结构

```typescript
interface BooksState {
  books: Book[]
  selectedBooks: string[]
  searchKeyword: string
  sortBy: 'title' | 'price' | 'category'
  sortOrder: 'asc' | 'desc'
}

interface Book {
  id: string
  title: string
  price: number
  category: string
  description: string
}
```

### Actions

- `addBook(book)` - 添加书籍
- `updateBook(book)` - 更新书籍
- `deleteBook(id)` - 删除书籍
- `deleteSelectedBooks()` - 批量删除
- `toggleSelectBook(id)` - 切换选中状态
- `clearSelectedBooks()` - 清空选中
- `setSelectedBooks(ids)` - 批量设置选中
- `setSearchKeyword(keyword)` - 设置搜索关键词
- `setSortBy(field)` - 设置排序字段
- `setSortOrder(order)` - 设置排序顺序

## 响应式设计

### 屏幕尺寸适配
- 浏览器窗口未改动时：固定宽度 1200px
- 浏览器窗口改动后：自适应宽度（max-width: 1200px）
- 浏览器窗口最大化时：自动切换回固定宽度

### 网格布局
- 最小卡片宽度：280px
- 网格间距：20px
- 自动填充：auto-fill

## 动画效果

### 卡片悬停动画
- 上浮效果：translateY(-8px)
- 阴影增强：0 12px 24px rgba(0, 0, 0, 0.15)
- 顶部渐变条：scaleX(0) -> scaleX(1)
- 过渡时间：0.3s ease

### Logo动画
- 弹跳效果：bounce 2s infinite
- 周期：2秒循环

## 安装和运行

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

### 类型检查
```bash
npm run type-check
```

## 部署到 GitHub Pages

1. 构建生产版本：`npm run build`
2. 推送代码到GitHub：`git push -u origin master`
3. 在GitHub仓库设置中启用GitHub Pages
4. 选择Branch为master，Folder为/dist
5. 访问 `https://DuanKunWoChiDingLe.github.io/vue-bookstore-system/`

## 组件说明

### App.vue
主应用组件，包含：
- 头部（Logo、标题、添加按钮）
- 工具栏（搜索框、统计信息、排序控件）
- 书籍列表
- 添加/编辑弹窗

### BookList.vue
书籍列表组件，包含：
- 全选/取消全选
- 书籍卡片网格
- 批量删除按钮
- 单个删除功能

### BookForm.vue
书籍表单组件，包含：
- 书名输入框
- 价格输入框（数字类型，最小值0）
- 分类输入框
- 描述文本框
- 提交/取消按钮

## 设计原则

1. **组件化**: 每个功能模块独立组件
2. **状态集中管理**: 使用Redux统一管理状态
3. **响应式设计**: 适配不同屏幕尺寸
4. **用户友好**: 二次确认、即时反馈
5. **代码规范**: TypeScript类型安全

## 浏览器兼容性

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 许可证

MIT License

## 作者

DuanKunWoChiDingLe

## 贡献

欢迎提交Issue和Pull Request！
