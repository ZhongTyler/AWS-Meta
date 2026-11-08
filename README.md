# meta-agent-collab · 完整 Agent 工作区框架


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

本仓维护一套完整的通用协作框架，以及帮助 Agent 在不同环境搭建和维护它的说明。完整提供能力，按任务读取和执行，不提供 A–E 或基础/高级功能组合。

使用者可以从本仓搭建完整协作框架，也可通过 [AgentWorkSpace](https://github.com/ZhongTyler/AgentWorkSpace) 选择与其他模块配合。搭建规则见 [ai-bootstrap](ai-bootstrap/BOOTSTRAP.md)，运行模板见 [workspace](workspace/README.md)，原理见 [why](why/doc-ecosystem.md)。

根内核负责目标、授权、owner、事实、验证和交付；项目合同负责领域；Skill 提供任务方法。框架存在不代表每轮都执行所有检查，也不授权自动画像、记忆写入、外发或发布。

维护采用当前仓 AGENTS 与用户授权；教学正文不是维护权限源。源内容在本仓维护，AWS 引用本仓发布版本；旧 released 是升级迁移基线，不是新版维护目标。发布机制见[公开发布仓说明](https://github.com/ZhongTyler/AgentWorkSpace#维护与发布)。历史 Git 保存旧教学版，不继续旧组合运行入口。

回流需有可迁移问题、具体依据、消费者和适用边界。技术通过、真实任务效果、用户接受分开；不携带私人工作区的真实内容和决定。

已有工作区可使用公开仓的[兼容模式](https://github.com/ZhongTyler/AgentWorkSpace/blob/main/docs/compatible-workspace.md)：先审计当前需要与替代能力，仅安装所选内容。现有宿主已具备所选包的协作依赖时，无需安装 meta；选择 meta 时仍提供完整版，放在 modules/meta 作为局部补充，不覆盖宿主根规则。
