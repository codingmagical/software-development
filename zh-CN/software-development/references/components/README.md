# 前端组件库

这里按库名存放 10 个组件库的 11 个 npm 发布包。每个目录同时保留原始 `.tgz` 和解压的 npm 发布内容。dnd kit 包含 React 组件和排序辅助函数。完整版本及相对路径见 [packages.json](packages.json)。源码仓库、选型与用法见[组件索引](../catalog.md)。

| 组件库 | 包名 | 版本 | 发布文件 | 原始包 |
|---|---|---|---|---|
| cmdk | `cmdk` | 1.1.1 | [说明](cmdk/cmdk/README.md) · [目录](cmdk/cmdk/) | [tgz](cmdk/cmdk-1.1.1.tgz) |
| DayPicker | `@daypicker/react` | 10.0.3 | [说明](DayPicker/react/README.md) · [目录](DayPicker/react/) | [tgz](DayPicker/daypicker-react-10.0.3.tgz) |
| dnd kit | `@dnd-kit/helpers` | 0.5.4 | [说明](dnd%20kit/helpers/README.md) · [目录](dnd%20kit/helpers/) | [tgz](dnd%20kit/dnd-kit-helpers-0.5.4.tgz) |
| dnd kit | `@dnd-kit/react` | 0.5.4 | [说明](dnd%20kit/react/README.md) · [目录](dnd%20kit/react/) | [tgz](dnd%20kit/dnd-kit-react-0.5.4.tgz) |
| Embla Carousel | `embla-carousel-react` | 8.6.0 | [说明](Embla%20Carousel/embla-carousel-react/README.md) · [目录](Embla%20Carousel/embla-carousel-react/) | [tgz](Embla%20Carousel/embla-carousel-react-8.6.0.tgz) |
| Floating UI | `@floating-ui/react` | 0.27.20 | [说明](Floating%20UI/react/README.md) · [目录](Floating%20UI/react/) | [tgz](Floating%20UI/floating-ui-react-0.27.20.tgz) |
| Input OTP | `input-otp` | 1.5.0 | [说明](Input%20OTP/input-otp/README.md) · [目录](Input%20OTP/input-otp/) | [tgz](Input%20OTP/input-otp-1.5.0.tgz) |
| NumberFlow | `@number-flow/react` | 0.6.2 | [说明](NumberFlow/react/README.md) · [目录](NumberFlow/react/) | [tgz](NumberFlow/number-flow-react-0.6.2.tgz) |
| React Dropzone | `react-dropzone` | 20.2.3 | [说明](React%20Dropzone/react-dropzone/README.md) · [目录](React%20Dropzone/react-dropzone/) | [tgz](React%20Dropzone/react-dropzone-20.2.3.tgz) |
| Sonner | `sonner` | 2.0.8 | [说明](Sonner/sonner/README.md) · [目录](Sonner/sonner/) | [tgz](Sonner/sonner-2.0.8.tgz) |
| TanStack Table | `@tanstack/react-table` | 9.3.8 | [说明](TanStack%20Table/react-table/README.md) · [目录](TanStack%20Table/react-table/) | [tgz](TanStack%20Table/tanstack-react-table-9.3.8.tgz) |

TanStack Table 随包提供[快速上手](TanStack%20Table/react-table/skills/getting-started/GUIDE.md)、[从 v8 迁移](TanStack%20Table/react-table/skills/migrate-v8-to-v9/GUIDE.md)及[表格状态](TanStack%20Table/react-table/skills/table-state/GUIDE.md)三份说明。为避免额外注册技能，解压副本将三个入口改名为 `GUIDE.md` 并调整内部链接。原始压缩包保持不变。

## 使用说明

- 在实际项目前先检查已有依赖和组件。按项目版本使用对应 API，项目代码保持按包名导入。这里存放的 npm 发布文件可直接查阅，部分包的核心逻辑由其依赖提供。
- 归档按原示例锁文件固定版本。配套的 58 个包在 `离线验证/依赖` 下，包含传递依赖、React、编译工具和本机平台二进制。该组合用于 Windows x64 的 10 个示例。其他项目或平台可能还需要额外依赖。
- 验证脚本相对自身位置读取[同一技能的示例](../examples/)，无需安装全局技能。原始业务项目和全局 npm 配置均不参与。

## 核对原始包

下列命令均从含有 `SKILL.md` 的技能根目录运行。

```powershell
node "references/components/离线验证/prepare.mjs"
```

脚本根据原始锁文件校验归档的 SHA-512，再核对主包名称和版本。无参数时只读。文件名中的空格和中文保留原样。

## 在新目录复验

使用本机已有的 Node.js、npm、PowerShell 7、Python、Playwright 和 Chrome。以下命令只在全新的临时项目中安装，使用 npm 离线模式和空缓存。最后一条测试命令会启动无头 Chrome，模拟桌面和手机宽度。运行后，测试目录保留结果和截图。

```powershell
$test = Join-Path $env:TEMP ("frontend-reuse-" + [guid]::NewGuid().ToString("N"))
node "references/components/离线验证/prepare.mjs" $test
if ($LASTEXITCODE) { throw "归档校验失败" }
Push-Location -LiteralPath $test
try {
  npm.cmd ci --offline --ignore-scripts --no-audit --no-fund --cache .\empty-cache
  if ($LASTEXITCODE) { throw "离线安装失败" }
  & .\build.ps1
  python -B -X utf8 .\interactions.py
  if ($LASTEXITCODE) { throw "交互测试失败" }
} finally { Pop-Location }
$test
```
