# Meta

Original work by ZhongTyler is licensed under [MIT + NO CLAUDE (MITNC-1.0)](LICENSE). Section 2 excludes Anthropic and other defined parties. Independent users may choose their tools for their own non-Anthropic purposes. Third-party material and earlier versions retain their respective terms.

[2.2.0 · Release and recovery](docs/releases/2.2.0.md)

[简体中文](README.md)

Optional workspace governance and recoverable collaboration.

This repository is the independent publication authority for Meta. Start with the [domain guide](README.md) and the [module contract](module.json). Follow the listed runtime prerequisites. User projects, facts, accounts and runtime stay in user-owned locations. AWS and meta are optional collaboration and governance integrations.

```text
python .module/module_manager.py verify
python .module/module_manager.py related
python .module/module_manager.py audit --target <workspace> --modules <related-id>
python .module/module_manager.py fetch --target <workspace> --modules <related-id> --apply
```

Review existing workflows, ownership and interfaces before retrieval. The manager reuses a matching verified module and preserves existing directories and edits. Fetching a peer does not run its services or complete a business integration. See [cooperation](docs/module-cooperation.md) for handoff and recovery.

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

## Task delivery, review and later reuse

This complete framework works without AWS or business modules. Start a new empty recipient with the reviewed [workspace template](workspace/README.md), or audit equivalent rules before adding it to an existing host. Follow the [standalone and AWS setup paths](ai-bootstrap/02-build-order.md); inspect target paths and conflicts before copying. Verify actual host loading of AGENTS.md. Standalone copying creates no AWS installation state.

The [command guide](workspace/COMMAND_MANUAL.md) routes user requests; the [workflow contract](workspace/WORKFLOW_CONTRACT.md) owns completion, risk, spending, stops, Git delivery and recovery. An explicit pause stops the specified task, allowing preservation and handoff; explicit continuation restores it after checking facts and authority.

[Review operations](workspace/reviews/README.md) distinguish observations, explanations and candidates, route changes to their real owner, and support adoption, bounded trials, more evidence, revision, rejection and retraction. Project facts remain in projects, methods return to their source, and authorized reusable conclusions may enter the empty [memory template](workspace/memory.md). no_change is valid. Later actual use provides a reason to revisit the result; unknown effects remain unknown. The sixteen [why articles](why/) explain mechanisms, tradeoffs and examples.

AWS full mode installs workspace/ at the new host root; compatible mode installs it under modules/meta and preserves host authority. why/, setup guides and optional checkers remain in the source module, rather than being assumed present in the installed payload. Related modules are optional; fetching, integration and service activation are separate actions.


## Maintenance and optional checks

This independent repository owns public Meta content; AWS pins a reviewed version. Historical _release.json records 1.x provenance, not the current module version. Use the module verify command above for file integrity. Optional Node.js checks: `node tests/check-framework.mjs --root . --scope CurrentModule --public-root .` and `node --test tests/framework.test.mjs`. They check document layout, links and contract routes, not automatic host execution, human acceptance or long-term effects. Node.js is needed only for these optional checks.
