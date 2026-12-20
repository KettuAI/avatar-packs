# 参与 Kettu Bot 头像包贡献

[English](./CONTRIBUTING.md)

感谢你为 Kettu 生态贡献 Bot 头像包！开始前请先阅读 [Bot 头像包格式规范](./SPEC.zh-CN.md)（[English](./SPEC.md)）。

## 如何参与

从 v0.2 起，本仓库正式欢迎社区提交 Pull Request、Bug 反馈与头像包建议。**所有 Pull Request 均须经过维护者（`@Amigoer`）Code Review 批准且通过检查后才能合并。**

- **Bug 反馈与建议**：欢迎用任意语言提交 [Issue](https://github.com/KettuAI/avatar-packs/issues)。
- **安全漏洞**：请通过 GitHub Security Advisories 私下报告，切勿在公开 Issue 或 PR 中披露。
- **社区行为准则**：请遵守 [KettuAI 行为准则](https://github.com/KettuAI/.github/blob/main/CODE_OF_CONDUCT.md)。

### 两种发布方式

1. **直接用自己的账号发布到 Kettu 市场**（最快，无需提 PR）：
   - 参考 [`templates/starter-pack`](./templates/starter-pack) 在本机构建头像包目录。
   - 运行 `node scripts/validate.mjs path/to/your-pack` 完成本地自检。
   - 在 Kettu 中打开 **市场 › 已发布 › 发布**，选择目录（或 `.zip`），预览 5 状态效果并直接以你的 `@handle` 发布。
2. **向本仓库（`KettuAI/avatar-packs`）提交精选头像包或改进**：
   - **Bug 修复、校验脚本修复与文档改进**：欢迎直接提 PR（如有对应 Issue 请关联）。
   - **新增精选官方包、格式/骨骼规范调整或引入新依赖**：**请先在 Issue 中讨论确认**（或认领带 `good first issue` / `help wanted` 标签的 Issue），获得维护者确认后再开始开发。

## 快速开始

```bash
# 1. 复制最小样板模板
cp -R templates/starter-pack packs/my-pack

# 2. 编辑 packs/my-pack/avatars.json 并替换 assets/*.svg（或 .webp / .png）
#    提示：idle 为必填；补齐 working/needs/paused/done 可让 Bot 在侧边栏与卡片中生动表达状态。

# 3. 本地校验
node scripts/validate.mjs packs/my-pack
```

## Pull Request 提交流程

1. Fork 本仓库，并从 **`main`** 分支切出开发分支。
2. 保持改动聚焦于单个问题或单个头像包。
3. 提交 PR 前在本地运行完整校验：

   ```bash
   node scripts/validate.mjs
   ```

4. 将 Pull Request 的目标分支设为 **`main`**。PR 标题请使用英文 Conventional Commits 1.0.0（例如 `feat: add pastel bots avatar pack` 或 `fix: tighten rig validation`）。
5. **签署 CLA**：首次提交 PR 时，机器人会在 PR 下贴出 [KettuAI 贡献者许可协议（CLA）](https://github.com/KettuAI/.github/blob/main/CLA.md) 链接。按评论指引回复那句英文确认语即可完成电子签署（同一仓库只需签一次）。
6. **维护者审核合并**：外部 Fork 的 CI 需维护者批准后运行；所有 PR 均须通过必需检查并获得 `@Amigoer` 的 Approve 后才会以 Squash Merge 合入 `main`。审批后若再次推送新提交，旧的 Approve 会自动失效并重新审核。

### PR 评审硬性要求（社区 PR 必填）

所有社区及外部 PR 在合并到 `main` 之前，均须经过维护者（`@Amigoer`）评审同意。为方便直接按端到端效果高效评审，提交 PR 时必须满足以下两点：

1. **涉及视觉资产或 UI 改动：必须附上修改前后的对比截图（或短录屏）**（展示角色在浅色与深色背景下 **36 px** 与 **56 px** 的 5 状态效果；含声明式 `rig` 动效时附短录屏）。未提供前后对比视觉材料的视觉 PR 无法进行评审。
2. **涉及逻辑或行为改动：必须写清楚具体是怎么做的**——说明问题根因或需求背景、**核心实现思路**、影响范围以及**端到端实际验证结果**。

### 头像包质量自查

- **校验通过**：`node scripts/validate.mjs` 以状态码 `0` 退出且无报错。
- **双语元数据**：尽量提供清晰的 `en` 与 `zh-CN` 名称、简介与角色名。
- **5 状态可辨识**：若提供完整 5 态（`idle` / `working` / `needs` / `paused` / `done`），确认在浅色和深色主题的 **36 px**（侧边栏）与 **56 px**（Bot 资料）尺寸下均清晰可辨。
- **左上角安全区**：自定义状态饰件请放在右上角，避免与 Kettu 原生左上角状态标（`>= 28 px`）遮挡重叠。

## AI 辅助开发规范

欢迎使用 Kettu 或任意编程助手辅助开发，但必须遵守以下底线：

- 提交前必须亲自阅读、理解并在本地验证 diff 中的每一行改动。
- 忽视仓库规范、未经实测的批量生成式低质 PR 会被直接关闭。
- Commit 信息、PR 描述和代码注释保持简洁客观，不附带工具自动生成的署名尾巴。

## 许可证、依赖与商标边界

- **开源协议与 CLA**：本仓库采用 [MIT](./LICENSE) 许可。美术资产须为原创（或合法署名）并采用宽松可商用协议（`MIT`、`Apache-2.0`、`CC0-1.0` 或 `CC-BY-4.0`），严禁包含各 AI 厂商标志或限非商用素材。签署 [KettuAI CLA](https://github.com/KettuAI/.github/blob/main/CLA.md) 后，你仍保留自己作品的著作权，同时向项目方授予开源及商业再授权所需的许可。
- **第三方依赖与代码复用**：未经维护者在 Issue 中提前同意，禁止新增第三方依赖；新依赖与复用代码仅限 MIT / Apache-2.0 / BSD / ISC 等宽松商业友好协议，严禁搬运外部 GPL/AGPL 或无许可证代码。
- **商标声明**：Kettu 名称、Logo 及官方品牌资产归 KettuAI 所有，修改后的衍生分发不得冒用官方名义。
