# meta-agent-collab · 完整 Agent 工作区框架

ZhongTyler 的原创内容采用 [MIT + NO CLAUDE（MITNC-1.0）](LICENSE)。第 2 条排除 Anthropic 等指定主体。独立用户为自身目的使用时可自行选择工具。第三方内容保留各自许可，旧版本按随附许可使用。

[2.2.0 · 按需选读与风险判断](docs/releases/2.2.0.md)


[English](README.en.md)

## 独立使用与相关模块

本仓是 Meta 的独立发布内容。按下方业务入口开始，实际环境要求见模块文档与 [module.json](module.json)。AWS 与 meta 可以按需要提供跨模块协作和宿主治理，当前用户授权与已有宿主规则保持权威。

模块相关能力、数据交接和安装审阅见 [协作说明](docs/module-cooperation.md)。只读取本次任务需要的入口，用户项目、账号、资料和工具运行环境按各业务文档放在包外。

```text
python .module/module_manager.py verify
python .module/module_manager.py related
python .module/module_manager.py audit --target <workspace> --modules <related-id>
python .module/module_manager.py fetch --target <workspace> --modules <related-id> --apply
```

先审阅已有同类模块、输入输出和数据归属，再按实际需要执行获取。已有同版本模块通过身份与库存核对后复用，具体业务接线沿协作说明决定。

<!-- module-panorama:start -->
```mermaid
flowchart LR
    brainstorm["Brainstorm"]
    fromdemotospec["FromDemoToSpec"]
    game_analysis_decision["GameAnalysisDecision"]
    game_presentation["GamePresentation"]
    game_project["GameProject"]
    knowledge["Knowledge"]
    meta["Meta"]
    prototype_assets["PrototypeAssets"]
    research["Research"]
    skills["Skills"]
    tools["Tools"]
    travel["Travel"]
    meta -.-> brainstorm
    meta -.-> fromdemotospec
    meta -.-> game_analysis_decision
    meta -.-> game_presentation
    meta -.-> game_project
    meta -.-> knowledge
    meta -.-> prototype_assets
    meta -.-> research
    meta -.-> skills
    meta -.-> tools
    meta -.-> travel
```

虚线表示可选协作。具体用途与接口见 module.json 和协作说明。 / Dashed edges indicate optional cooperation. See module.json and the cooperation guide.
<!-- module-panorama:end -->

本仓提供完整通用协作框架，按任务读取，不需要 AWS 或其他业务模块。新工作区从 [workspace 完整模板](workspace/README.md) 开始；已有工作区先审阅等价能力与冲突，Meta 可作为局部补充。具体操作见[独立搭建与 AWS 接入](ai-bootstrap/02-build-order.md)。

## 从提出任务到下次复用

| 当前要做什么 | 读取入口 | 做到什么程度 |
|---|---|---|
| 提出、继续或暂停任务 | [指令手册](workspace/COMMAND_MANUAL.md) | 按用户目的定位；暂停只保全与交接，明确继续后核对事实再恢复 |
| 实施、验证和交付 | [工作流合同](workspace/WORKFLOW_CONTRACT.md) | 按实际风险处理范围、投入、停止、Git 与恢复；沿原授权完成 |
| 从结果中提炼可复用内容 | [Review 操作](workspace/reviews/README.md) | 分开事实、解释和候选；交实际 owner，选择采用、有限试用、补证、修订、拒绝或撤回 |
| 留下以后可用的结论 | [记忆模板](workspace/memory.md)与[支持与学习](workspace/collaboration/support-and-learning.md) | 项目事实留项目，方法回方法源；获授权的适用结论才进入记忆，允许 no_change |
| 下次恢复并回看效果 | [定位入口](workspace/AI_INDEX.md) | 核当前文件、版本、决定与停点；真正再次使用时回看，未知保持未知 |
| 理解机制与取舍 | [文档分工](why/doc-ecosystem.md)及 [why](why/) | 16 篇说明原因、取舍、例子与实际入口 |

复制 `workspace/` 到已审阅的新空目录即可独立搭建；确认目标路径和文件清单后操作，并实际验证宿主会加载 `AGENTS.md`。已有文件先保全和审阅，不用整套模板覆盖。独立搭建不会自动创建 AWS 安装记录；相关模块可从各独立仓使用，也可通过 `.module` 获取后审阅业务接线。

AWS 管理的 full 模式把 `workspace/` 安装到新根；compatible 模式把它放在 `modules/meta`，宿主根规则保持权威。`why/`、搭建说明和检查器保留在本独立仓，不假设它们复制到目标根。框架提供工作方法与模板，实际规则发现、工具调用和人工接受分别验证。


## 维护与验证

本独立仓维护唯一公开 Meta 内容，AWS 固定所选版本；历史 `_release.json` 保留 1.x 来源，不代表当前模块版本。模块完整性用上方 `verify`；可选 Node.js 检查为 `node tests/check-framework.mjs --root . --scope CurrentModule --public-root .`，回归为 `node --test tests/framework.test.mjs`。它们检查文档布局、链接与合同入口，不证明自动执行或长期效果。Node.js 只用于这项可选检查。
