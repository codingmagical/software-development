# software-development

[English](README.md) · **简体中文**

一个用于软件开发的 Codex Skill。它指导 Codex 在现有代码库里实现功能、修复缺陷、重构和测试，保留调用方依赖的行为，并用实际运行结果检查改动。处理 Web 前端时，它还会检查已有组件和依赖，按项目版本选用组件，验证键盘与触屏交互。

[开发规则](zh-CN/software-development/SKILL.md) · [前端流程](zh-CN/software-development/references/frontend.md) · [组件索引](zh-CN/software-development/references/catalog.md) · [验收清单](zh-CN/software-development/references/verification.md)

## 使用示例

在 Codex 中打开要修改的项目，输入任务。用 `$software-development` 可明确指定这个技能。

**修复缺陷**

> $software-development 导出日报时，选择跨月区间会漏掉最后一天。请先复现，再修复，并用原来的日期范围检查导出结果。

**开发前端功能**

> $software-development 给站场列表增加日期范围筛选和气量排序。先检查现有表格和日期组件，沿用页面样式。验证清空日期、数值排序、键盘操作和手机窄屏布局。

**重构**

> $software-development 合并两个导入入口中重复的校验逻辑，保留各自的错误提示和返回格式。运行现有测试并核对两个入口的行为。

完成后，查看 Codex 的交付摘要，核对改动文件、实际执行的验证和仍未验证的场景。技能本身不提供业务后端或生产凭据。

## 安装与更新

[中文技能](zh-CN/software-development/SKILL.md) · [English skill](en/software-development/SKILL.md) · [Codex 技能指南](https://learn.chatgpt.com/docs/build-skills)

中英文版共用同一个调用名，请**只安装一个版本**。要安装中文版，可以直接向 Codex 发送以下请求。

```text
$skill-installer 请安装 https://github.com/codingmagical/software-development/tree/main/zh-CN/software-development 目录下的技能。
```

手动安装时，将完整的 `zh-CN/software-development/` 或 `en/software-development/` 目录复制到用户级 `~/.agents/skills/` 或项目的 `.agents/skills/` 下。已使用 `~/.codex/skills/` 管理用户技能的环境可沿用原位置。打开新会话，输入 `$software-development` 检查是否能选中技能。

**从旧版升级时**，请把开发仓库放在技能安装目录之外。先备份本地修改，再选一个语言子目录更新已安装的版本。仓库根目录现已包含两种语言，请勿直接把整个仓库用作单个技能。

如需在项目内要求每次开发前端都调用此技能，可以将下面这句话放入项目的 `AGENTS.md`。

> 每次开发、修改或修复 Web 前端功能时，必须在编码前自动调用 `$software-development`，并遵循其组件复用与验证流程。

## 技能如何工作

| 任务 | 关键判断 | 对应资料 |
| --- | --- | --- |
| 实现功能或重构 | 识别受影响的调用方，优先复用现有实现，控制改动范围 | [开发规则](zh-CN/software-development/SKILL.md) |
| 修复缺陷 | 按风险选择验证方式，复验原失败场景，按需补充回归测试 | [测试与验证](zh-CN/software-development/SKILL.md#3-按改动风险验证实际行为) |
| 开发 Web 前端 | 从实际子应用查依赖、封装和主题，按当前版本核对 API | [前端流程](zh-CN/software-development/references/frontend.md) |
| 选择组件 | 依据已有能力和实际缺口选择，按需读取示例 | [选型与 API](zh-CN/software-development/references/catalog.md) · [示例](zh-CN/software-development/references/examples/) |
| 验收界面 | 观察真实页面、键盘焦点、手机触控及失败或取消状态 | [验收清单](zh-CN/software-development/references/verification.md) |

纯后端任务无需读取前端材料。前端示例使用 React 和 TypeScript，其他框架沿用各自生态与设计系统。

## 手动检查前端项目

在 `zh-CN/software-development/` 目录使用 Node.js 运行以下命令，将参数替换为目标子应用目录或页面文件。

```powershell
node ./scripts/inspect.mjs "D:\Projects\my-app\src\pages\Reports.tsx"
```

[检查脚本](zh-CN/software-development/scripts/inspect.mjs)只读本地文件，不联网、不安装包、不执行目标仓库的代码。输出为 JSON。先看 `manifests` 中目标包与上层工作区的依赖版本，再用 `markers`、`imports` 和 `paths` 定位锁文件、用例与封装。若 `limits` 提示扫描不完整，结合项目清单、别名和实际代码复核。没有匹配记录并不能证明项目没有对应组件。

## 内置组件与离线复验

[组件库](zh-CN/software-development/references/components/README.md)包含 10 个库的 11 个 npm 主包，另有 58 个依赖用于在 Windows x64 上复验示例。安装技能不会把这些包加入业务项目。

| 需求 | 可查阅的示例 |
| --- | --- |
| 命令面板、通知、浮层 | [cmdk](zh-CN/software-development/references/examples/commands.tsx) · [Sonner](zh-CN/software-development/references/examples/notice.tsx) · [Floating UI](zh-CN/software-development/references/examples/popover.tsx) |
| 统计数字、轮播 | [NumberFlow](zh-CN/software-development/references/examples/metric.tsx) · [Embla Carousel](zh-CN/software-development/references/examples/carousel.tsx) |
| 表格、排序拖拽、日期 | [TanStack Table](zh-CN/software-development/references/examples/table.tsx) · [dnd kit](zh-CN/software-development/references/examples/sortable.tsx) · [DayPicker](zh-CN/software-development/references/examples/calendar.tsx) |
| 文件选择、验证码 | [React Dropzone](zh-CN/software-development/references/examples/dropzone.tsx) · [Input OTP](zh-CN/software-development/references/examples/otp.tsx) |

从 `zh-CN/software-development/` 目录运行以下命令可按锁文件核对归档的 SHA-512、包名和版本。

```powershell
node "references/components/离线验证/prepare.mjs"
```

完整复验需要 Node.js、npm、PowerShell 7、Python、Playwright 和 Chrome。按[离线复验步骤](zh-CN/software-development/references/components/README.md#在新目录复验)在新目录中安装示例依赖、编译并运行浏览器测试。测试使用合成数据，覆盖桌面及模拟触屏视口。真机软键盘、系统自动填充和生产服务仍需在实际项目中验证。

维护组件库时，核对[版本清单](zh-CN/software-development/references/components/packages.json)、锁文件、归档和示例是否一致。第三方组件及其依赖遵循各自的许可条款。
