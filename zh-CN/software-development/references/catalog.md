# 组件选型、安装和 API 索引

按需求直接找对应条目。版本号记录这组 React 19 示例的验证基线。项目锁定版本和匹配的官方资料决定实际用法。代码在 [examples](examples/) 内，按需阅读单个文件。它们是参考实现，不是项目模板或自动安装列表。

## 内置组件库

从[组件目录](components/README.md)直接打开对应包。下列路径相对本技能的 `references/components/`。先查目标项目，再查内置库。

1. 按包名查[清单](components/packages.json)中的 `packages[包名]`。主包的 `version` 是归档版本，`folder` 指向解压目录，`archive` 指向 npm 原始压缩包。例如 [Sonner 说明](components/Sonner/sonner/README.md)。根据包的 `package.json` 导出和类型声明定位 API。两个 dnd kit 包分别查。只读取与任务相关的文件。
2. 版本一致时可就地查说明、类型和发布代码。版本不同时以项目实际安装包和匹配的官方文档为准，不为匹配内置库而改项目版本。
3. 解压目录不含独立依赖树。业务项目使用已有包管理器和可移植的包名，避免引用技能路径或替换业务锁文件。确需离线时核对传递依赖和 peer。
4. 维护组件库本身时，从技能根目录运行 `node "references/components/离线验证/prepare.mjs"` 校验归档。完整离线测试步骤见[复验说明](components/README.md#在新目录复验)。

## 安装之前

- 在目标子包中核对 `package.json`、锁文件、`packageManager` 和 CI 的做法。用 `npm ls <包名> --all`、`pnpm why <包名>` 或 `yarn why <包名>` 识别传递依赖。以目标包解析到的版本为准。根目录里有另一版本不等于当前页面可用。检查共享工作区包、`components.json`、`components/ui` 及本地二次封装。
- 在官方文档选择对应主版本。找不到版本化页面时查相应发布标签的 README、源码、类型及迁移说明。核实导入路径、受控值、事件签名、CSS 入口、peer 与 SSR 要求。可用 `npm view <包名>@<版本> version peerDependencies repository.url` 辅助查证，避免向公共服务查询私有包。
- 只在确需新增时使用下表**一条**对应命令。示例用 npm 并固定验证版本便于复现，实际按项目版本策略改写。pnpm、Yarn 或 Bun 用各自的 `add`，替换相同包参数。多包项目从根执行时用 `npm install -w <子包> <包>`、`pnpm --filter <子包> add <包>` 或 `yarn workspace <子包> add <包>`。按已有 catalog 或 overrides 对齐。检查清单与锁文件差异，不混用管理器，不强行忽略 peer 冲突。
- 下列示例只演示局部交互。页面状态、真实上传、路由与验证服务由应用提供。需要客户端 Hook 的组件放进项目既有客户端边界。样式入口参考 [theme.css](examples/theme.css)。

| 场景与能力 | 按需安装示例 | 官方仓库、文档与示例 |
|---|---|---|
| 全局搜索、快捷动作 | `npm i cmdk@1.1.1` | [cmdk API](https://github.com/dip/cmdk#readme) · [命令面板](examples/commands.tsx) |
| 非阻塞消息、异步反馈 | `npm i sonner@2.0.8` | [Sonner](https://github.com/emilkowalski/sonner) · [Toast](https://sonner.emilkowal.ski/toast) · [保存](examples/notice.tsx) |
| 锚点定位、避让、浮层交互 | `npm i @floating-ui/react@0.27.20` | [Floating UI](https://github.com/floating-ui/floating-ui) · [Popover](https://floating-ui.com/docs/popover) · [口径说明](examples/popover.tsx) |
| 动态统计数字 | `npm i @number-flow/react@0.6.2` | [NumberFlow](https://github.com/barvian/number-flow) · [格式与动效](https://number-flow.barvian.me/) · [指标](examples/metric.tsx) |
| 可滑动图库、卡片轮播 | `npm i embla-carousel-react@8.6.0` | [Embla](https://github.com/davidjerleke/embla-carousel) · [React v8](https://www.embla-carousel.com/docs/v8/get-started/react) · [图库](examples/carousel.tsx) |
| 排序、筛选、分组、分页、列控制 | `npm i @tanstack/react-table@9.3.8` | [TanStack Table](https://github.com/TanStack/table) · [快速开始](https://tanstack.com/table/latest/docs/framework/react/quick-start) · [排序](examples/table.tsx) |
| 列表排序、任务看板 | `npm i @dnd-kit/react@0.5.4 @dnd-kit/helpers@0.5.4` | [dnd kit](https://github.com/clauderic/dnd-kit) · [排序状态](https://dndkit.com/react/guides/sortable-state-management/) · [队列](examples/sortable.tsx) |
| 拖入或选择文件、本地校验 | `npm i react-dropzone@20.2.3` | [React Dropzone](https://github.com/react-dropzone/react-dropzone) · [文档](https://react-dropzone.js.org/) · [文件选择](examples/dropzone.tsx) |
| 单日、多日、日期范围及本地化 | `npm i @daypicker/react@10.0.3` | [DayPicker](https://github.com/gpbl/react-day-picker) · [起步](https://daypicker.dev/start) · [区间](examples/calendar.tsx) |
| 一次性验证码输入、粘贴及删除 | `npm i input-otp@1.5.0` | [Input OTP](https://github.com/guilhermerodz/input-otp) · [接口](https://input-otp.rodz.dev/) · [验证码](examples/otp.tsx) |

## 常用 API 和选型边界

### 命令、通知和浮层

- **cmdk** 用 `Command.Input`、`List`、`Empty`、`Item` 组合。给项目提供稳定唯一的 `value`，用 `keywords` 补充同义词，用 `onSelect` 交给路由或动作处理器。只有一个模态宿主，已有 Dialog 时嵌入 `Command`，否则可用 `Command.Dialog` 的 `open/onOpenChange`。Ctrl/Cmd+K 由应用注册一次，处理输入法、重复按键、编辑器焦点并卸载监听。服务器已排序时用 `shouldFilter={false}`，防止过期响应覆盖新搜索。
- **Sonner** 先找布局中的 `Toaster` 或项目的 `notify`。用 `toast.success/error`、`toast.promise` 或同一 `id` 更新 `toast.loading`，按需 `toast.dismiss(id)`。[Toaster](https://sonner.emilkowal.ski/toaster) 管理位置、数量、主题和关闭。并发任务分配不同 id，失败时保留重试入口。必须得到用户决定的确认、表单字段错误保留对话框或行内提示。
- **Floating UI** 现有 Tooltip、菜单或日期组件已能处理边界时直接复用。只需定位可选 `@floating-ui/react-dom`，原生 DOM 查 `@floating-ui/dom`，Vue 查 `@floating-ui/vue`。[React 接口](https://floating-ui.com/docs/react) 将 `refs.setReference/setFloating` 和 `floatingStyles` 绑定到对应节点，按需组合 `offset → flip → shift`，超长内容再限高。条件挂载时用 `autoUpdate`，长期挂载时手动清理。点击浮窗用 `useInteractions` 合并点击、关闭、语义及焦点管理。含按钮的内容不能只用悬停提示。

### 数字、轮播和表格

- **NumberFlow** 默认导入，传入原始数值 `value`，用 `locales/format/prefix/suffix` 负责显示。先确定单位、符号和精度，不把缺测填成 0。尊重 `respectMotionPreference`，高频变化可关闭 `animated`，只对展示降频。静态指标可直接用 `Intl.NumberFormat`。Vue、Svelte 和原生 Web 按官网选各自入口。
- **Embla 8** `useEmblaCarousel(options)` 返回视口 ref 与初始化后可用的 API。用 `scrollPrev/scrollNext/scrollTo` 和 `selectedScrollSnap` 控制导航，用 `canScrollPrev()`、`canScrollNext()` 判断能否切换。按 [事件文档](https://www.embla-carousel.com/docs/v8/api/events) 监听 `select`、`reInit`，用同一回调解除监听。示例一页一项，多个可见项时以吸附点和实际可见项计算。循环和自动播放分开配置，自动播放需要暂停入口和焦点处理。简单横向浏览优先 CSS scroll-snap。
- **TanStack Table** 先看已有 DataGrid 是否涵盖需求。v9 用 `tableFeatures`、`useTable` 和 `table.FlexRender`。客户端排序配 `rowSortingFeature`、`createSortedRowModel()` 和 `sortFns`，分页配 `rowPaginationFeature` 和 `createPaginatedRowModel()`。仅注册排序时读 `row.getAllCells()`，做列显隐再注册对应功能、渲染可见单元格。订阅状态见 [React 状态指南](https://tanstack.com/table/latest/docs/framework/react/guide/table-state)。[v8 项目](https://tanstack.com/table/v8/docs/framework/react/react-table) 使用 `useReactTable`、`getCoreRowModel()`、`getSortedRowModel()` 和 `flexRender`。跨页全量排序、过滤和分页要让同一端执行，避免只排当前页。稳定行 ID、列定义和数据引用，数值按原值排序。大数据虚拟滚动单独评估。

### 拖拽、日期和输入

- **dnd kit** 新 React 接口用 [DragDropProvider](https://dndkit.com/react/quickstart/)、[useSortable](https://dndkit.com/react/hooks/use-sortable/) 的 `ref/handleRef`，给每项稳定 ID 和当前索引。在 `onDragEnd` 判断 `event.canceled` 并用 `move` 计算新顺序。跨列时保留原快照，取消或保存失败时恢复。已用 `@dnd-kit/core` + `@dnd-kit/sortable` 的旧项目沿用 `DndContext/SortableContext` 和原传感器，两代接口不要混装。对系统文件拖入改用文件选择方案。
- **React Dropzone** 用 `useDropzone({accept,maxSize,maxFiles,multiple,onDrop})`，通过 `getRootProps`、`getInputProps` 保留事件和 input，额外事件交给 props getter 合并。处理 `acceptedFiles` 与 `fileRejections`，说明单次批量和累计限制的差别。上传传输、鉴权、服务端内容与大小校验、取消和重试属于业务层。若已有 Upload 组件，只补缺失的校验或状态。
- **DayPicker** 新项目按 [v10 迁移指南](https://daypicker.dev/upgrading) 使用 `@daypicker/react` 及其样式入口。已有 `react-day-picker` 或本地 Calendar 先看版本与封装，不并装两套。用 `mode` 选择 single、multiple 或 range，配对 `selected/onSelect`。用 `locale`、`timeZone` 对齐业务日期。[区间](https://daypicker.dev/selections/range-mode) 的 min/max 按过夜数计，含首尾七个自然日相差六晚。禁用日用 `disabled` 和 `excludeDisabled`。示例按本地日期，跨时区业务须另行核对。禁止直接按 UTC 截断转换本地日。
- **Input OTP** 用单个 `OTPInput` 处理焦点和粘贴，`render` 根据 `slots` 显示字符及活动状态。数字码用 `inputMode="numeric"`、`pattern={REGEXP_ONLY_DIGITS}` 和 `maxLength`，保持字符串以保留前导零。按业务规则选择 `pasteTransformer`，`onComplete` 和显式提交只保留一条提交路径。验证码校验与限次属于服务端，不记录真实验证码。

## 按产品找入口

| 项目 | 先查已有能力，再按缺口选用 |
|---|---|
| SaaS 后台 | cmdk 搜索、TanStack Table 数据视图、Sonner 状态反馈、DayPicker 筛选 |
| 产品官网 | NumberFlow 数字、Embla 画廊、Floating UI 详情 |
| 项目管理 | dnd kit 排序、DayPicker 排程、TanStack Table 清单 |
| 登录注册及文件管理 | Input OTP 验证、React Dropzone 选文件、Sonner 异步状态 |

例如已有 Ant Design 的站场日报页要加日期筛选、导出反馈，先查项目的 RangePicker、Table 与 message 封装。若都满足，新增依赖为零。只有确需自定义跨组排序且原库缺乏相应交互时，才单独评估拖拽库。
