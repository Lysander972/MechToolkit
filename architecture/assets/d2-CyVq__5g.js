var e=e=>{switch(e){case`assets_context`:return`direction: down

Frontend: {
  label: "单一前端扩展"
}
Asset_settings: {
  label: "VS Code 原生工作区配置"
}
Toolkit: {
  label: "Toolkit TypeScript 产品"
}
Runninghub: {
  label: "RunningHub 原生 ComfyUI"
}
Comfy_cloud: {
  label: "官方 Comfy Cloud"
}
Asset_storage: {
  label: "工程外资产暂存"
}

Frontend -> Toolkit: "[...]"
Toolkit -> Frontend: "通过原生配置适配验证当前值、边界与读取失败"
Toolkit -> Runninghub: "原生代理上传、prompt、history、view 与公开模型事实"
Toolkit -> Comfy_cloud: "Comfy API v2 的 assets、jobs 与任务级取消"
Asset_settings -> Toolkit: "同一宿主来源提供公开参数和凭据端口"
Toolkit -> Asset_storage: "暂存原始内容及按 Scope 释放"
`;case`assets_pipeline`:return`direction: down

ToolkitMcp: {
  label: "MCP 协议接入"

  Logic: {
    label: "工具合同与 HTTP 接入"
  }
}
ToolkitHost: {
  label: "工作区 Host"

  Logic: {
    label: "Host 组合根与受控入口"
  }
}
ToolkitEditing: {
  label: "编辑业务"
}
ToolkitAssets: {
  label: "生成任务与候选选择"
}
ToolkitEntities: {
  label: "第二层：工程实体"
}
ToolkitAsset_generation: {
  label: "生成能力与远端执行"
}
ToolkitAsset_processing: {
  label: "贴图合成、产物校验与切片预览"
}
ToolkitAsset_candidates: {
  label: "工程外字节暂存"
}
ToolkitConfig: {
  label: "配置来源抽象与实现"

  Logic: {
    label: "只读配置来源"
  }
}
Renderer: {
  label: "Canvas CPU 渲染引擎"
}

ToolkitMcp.Logic -> ToolkitHost.Logic
ToolkitHost.Logic -> ToolkitAssets: "持有资产任务并接入工程提交"
ToolkitAssets -> ToolkitConfig.Logic: "复用资产能力定义"
ToolkitHost.Logic -> ToolkitAsset_generation: "接收组合根注入的生成提供者"
ToolkitAssets -> ToolkitAsset_generation: "复用生成和评阅的输入与结果合同"
ToolkitAsset_generation -> ToolkitConfig.Logic: "注入的公开配置与独立凭据端口"
ToolkitHost.Logic -> ToolkitAsset_processing: "装配本地校验和预览"
ToolkitAssets -> ToolkitAsset_processing: "复用候选测量及预览合同"
ToolkitHost.Logic -> ToolkitAsset_candidates: "持有并释放工作区暂存"
ToolkitAssets -> ToolkitAsset_candidates: "暂存并释放工作区候选"
ToolkitHost.Logic -> ToolkitEditing: "WorkspaceServices.ts 装配编辑；Host.ts 提交业务命令"
ToolkitEditing -> ToolkitAssets: "读取已确认候选的切片与素材身份合同"
ToolkitHost.Logic -> ToolkitEntities: "Host 主动重读实体；WorkspaceServices 读取状态"
ToolkitEditing -> ToolkitEntities: "编辑候选经唯一实体入口提交"
ToolkitAsset_processing -> Renderer: "复用 Canvas CPU 预览"
`;case`assets_components`:return`direction: down

ToolkitAsset_generation: {
  label: "生成能力与远端执行"

  Entry: {
    label: "生成与评阅调用入口"
  }
  Workflows: {
    label: "生产工作流绑定"
  }
  Transport: {
    label: "Comfy 提供者执行边界"
  }
  Capabilities: {
    label: "能力输入与候选分组"
  }
}
ToolkitAsset_candidatesStorage: {
  label: "暂存标识与独立字节流"
}
ToolkitHost: {
  label: "工作区 Host"

  LogicAsset_commands: {
    label: "Host 资产命令与工程提交协调"
  }
}
ToolkitAssets: {
  label: "生成任务与候选选择"

  Scheduler: {
    label: "生成调度"
  }
  Confirmation: {
    label: "候选确认与保留"
  }
  Review: {
    label: "选定候选的只读操作"
  }
  Contracts: {
    label: "任务与候选合同"
  }
}
ToolkitEditing: {
  label: "编辑业务"

  Asset_import: {
    label: "工程资产导入准备"
  }
}
Runninghub: {
  label: "RunningHub 原生 ComfyUI"
}
Comfy_cloud: {
  label: "官方 Comfy Cloud"
}
ResourcesAsset_workflows: {
  label: "资产工作流与模板资源"
}
ToolkitAsset_processing: {
  label: "贴图合成、产物校验与切片预览"

  Inspection: {
    label: "确定性合成与内容校验"
  }
  Slice: {
    label: "Canvas 九宫格预览"
  }
}
PureChange_plan: {
  label: "变更计划纯计算"
}
ToolkitEntities: {
  label: "第二层：工程实体"

  Transaction: {
    label: "提交与实际重读"
  }
}

ToolkitAssets.Scheduler -> ToolkitAssets.Contracts: "登记独立的任务和候选事实"
ToolkitAssets.Confirmation -> ToolkitAssets.Contracts: "按候选标识协调消费及关联工程提交"
ToolkitAssets.Review -> ToolkitAssets.Contracts: "选择已校验候选"
ToolkitAsset_generation.Workflows -> ToolkitAsset_generation.Capabilities: "核对能力角色与候选合同"
ToolkitAsset_generation.Entry -> ToolkitAsset_generation.Capabilities: "组装并验证候选成员"
ToolkitAsset_generation.Entry -> ToolkitAsset_generation.Workflows: "选择并绑定已验证的具体工作流"
ToolkitAsset_generation.Entry -> ToolkitAsset_generation.Transport: "交付原生执行输入并接收远端输出"
ToolkitAssets.Scheduler -> ToolkitAsset_processing.Inspection: "交付选定模板与纹理，核对单张成品 PNG"
ToolkitHost.LogicAsset_commands -> ToolkitAssets.Confirmation: "固定候选并交付工程提交回执"
ToolkitHost.LogicAsset_commands -> ToolkitEditing.Asset_import: "由 Host 准备导入并走共享提交"
ToolkitEditing.Asset_import -> ToolkitEntities.Transaction: "复用实体提交、重读及工程恢复"
ToolkitAsset_processing.Slice -> PureChange_plan: "按目标主体宽高使用同一底图放置计算"
ToolkitEditing.Asset_import -> PureChange_plan: "由工程主体基准和候选几何计算独立底图"
ToolkitAsset_generation.Capabilities -> ResourcesAsset_workflows: "读取选定模板的底图、遮罩与几何"
ToolkitAsset_generation.Transport -> Runninghub: "原生代理上传、prompt、history、view 与公开模型事实"
ToolkitAsset_generation.Transport -> Comfy_cloud: "Comfy API v2 的 assets、jobs 与任务级取消"
PureChange_plan -> ToolkitEntities: "只引用格式实体和读取基准；不调用实体服务或建立 Tree"
`;case`asset_generation_flow`:return`direction: right

ToolkitMcpLogic: {
  label: "工具合同与 HTTP 接入"
}
ToolkitHostLogic: {
  label: "Host 组合根与受控入口"
}
ToolkitAssetsScheduler: {
  label: "生成调度"
}
ToolkitAsset_candidatesStorage: {
  label: "暂存标识与独立字节流"
}
ToolkitAsset_generationEntry: {
  label: "生成与评阅调用入口"
}
ToolkitAsset_generationWorkflows: {
  label: "生产工作流绑定"
}
ToolkitAsset_generationTransport: {
  label: "Comfy 提供者执行边界"
}
ToolkitAsset_generationCapabilities: {
  label: "能力输入与候选分组"
}
ToolkitAsset_processingInspection: {
  label: "确定性合成与内容校验"
}
ToolkitAssetsContracts: {
  label: "任务与候选合同"
}

ToolkitMcpLogic -> ToolkitHostLogic: "具名请求、输入角色与本次质量要求"
ToolkitHostLogic -> ToolkitAssetsScheduler: "提交给工作区任务"
ToolkitAssetsScheduler -> ToolkitAsset_candidatesStorage: "接管请求输入流"
ToolkitAssetsScheduler -> ToolkitHostLogic: "接受后立即返回 taskId"
ToolkitAssetsScheduler -> ToolkitAsset_generationEntry: "取得执行许可后交付工作区持有的输入"
ToolkitAsset_generationEntry -> ToolkitAsset_generationWorkflows: "匹配能力、输入角色及模型节点"
ToolkitAsset_generationWorkflows -> ToolkitAsset_generationEntry: "原生 graph、上传描述、输出映射"
ToolkitAsset_generationEntry -> ToolkitAsset_generationTransport: "执行具体 graph"
ToolkitAsset_generationTransport -> ToolkitAsset_generationEntry: "由选定提供者返回远端任务标识、执行事实与具名输出字节流"
ToolkitAsset_generationEntry -> ToolkitAsset_generationCapabilities: "按能力核对输出角色完整性"
ToolkitAsset_generationEntry -> ToolkitAssetsScheduler: "具名待处理产物、能力参数和远端执行事实"
ToolkitAssetsScheduler -> ToolkitAsset_candidatesStorage: "暂存具名输出与所需的本地处理成品"
ToolkitAssetsScheduler -> ToolkitAsset_processingInspection: "暂存提供的独立读取流、角色与要求"
ToolkitAsset_processingInspection -> ToolkitAssetsScheduler: "实测校验结果"
ToolkitAssetsScheduler -> ToolkitAssetsContracts: "全批通过后登记候选标识及成员"
ToolkitHostLogic -> ToolkitAssetsScheduler: "按 taskId 查询实际状态或已登记候选"
ToolkitHostLogic -> ToolkitMcpLogic: "候选清单及已校验图片内容"
`;case`asset_confirmation_flow`:return`direction: right

ToolkitMcpLogic: {
  label: "工具合同与 HTTP 接入"
}
ToolkitHostLogicAsset_commands: {
  label: "Host 资产命令与工程提交协调"
}
ToolkitAssetsConfirmation: {
  label: "候选确认与保留"
}
ToolkitEditingAsset_import: {
  label: "工程资产导入准备"
}
ToolkitEntitiesTransaction: {
  label: "提交与实际重读"
}
ToolkitView_service: {
  label: "第三层：视图关联与交付"
}

ToolkitMcpLogic -> ToolkitHostLogicAsset_commands: "候选标识、目标工程相对路径及写入意图"
ToolkitHostLogicAsset_commands -> ToolkitAssetsConfirmation: "在工作区编排边界内固定候选，取得具名文件组"
ToolkitHostLogicAsset_commands -> ToolkitEditingAsset_import: "按工程格式准备统一 EntityChange"
ToolkitEditingAsset_import -> ToolkitEntitiesTransaction: "复核基准、写入和实际重读"
ToolkitEntitiesTransaction -> ToolkitHostLogicAsset_commands: "提交标识、写入及重读阶段结果和实际变化"
ToolkitHostLogicAsset_commands -> ToolkitView_service: "用同次成功重读的变化刷新视图"
ToolkitHostLogicAsset_commands -> ToolkitAssetsConfirmation: "交付提交回执，成功后消费候选"
ToolkitHostLogicAsset_commands -> ToolkitMcpLogic: "交付实际 GUID、资源相对路径与阶段结果"
`;case`asset_cancel_flow`:return`direction: right

ToolkitHostLogic: {
  label: "Host 组合根与受控入口"
}
ToolkitAssetsScheduler: {
  label: "生成调度"
}
ToolkitAsset_generationTransport: {
  label: "Comfy 提供者执行边界"
}
ToolkitAsset_candidatesStorage: {
  label: "暂存标识与独立字节流"
}
ToolkitAssetsConfirmation: {
  label: "候选确认与保留"
}

ToolkitHostLogic -> ToolkitAssetsScheduler: "显式取消生成，或关闭 Host Scope"
ToolkitAssetsScheduler -> ToolkitAsset_generationTransport: "停止本地执行，返回已核实的远端停止事实"
ToolkitAssetsScheduler -> ToolkitAsset_candidatesStorage: "释放上传输入与未交付产物"
ToolkitHostLogic -> ToolkitAssetsConfirmation: "明确丢弃候选"
ToolkitAssetsConfirmation -> ToolkitAsset_candidatesStorage: "取得消费许可后释放候选所属字节"
`;case`asset_review_flow`:return`direction: right

ToolkitMcpLogic: {
  label: "工具合同与 HTTP 接入"
}
ToolkitHostLogic: {
  label: "Host 组合根与受控入口"
}
ToolkitAssetsReview: {
  label: "选定候选的只读操作"
}
ToolkitAsset_candidatesStorage: {
  label: "暂存标识与独立字节流"
}
ToolkitAsset_processingSlice: {
  label: "Canvas 九宫格预览"
}
RendererEntry: {
  label: "唯一渲染入口"
}
ToolkitAsset_generationEntry: {
  label: "生成与评阅调用入口"
}

ToolkitMcpLogic -> ToolkitHostLogic: "候选标识、预览主体尺寸或评阅指令"
ToolkitHostLogic -> ToolkitAssetsReview: "读取已校验的选定候选"
ToolkitAssetsReview -> ToolkitAsset_candidatesStorage: "打开本次操作独立字节流"
ToolkitAssetsReview -> ToolkitAsset_processingSlice: "用候选内原生向量、源主体及目标主体尺寸得到 PNG"
ToolkitAsset_processingSlice -> RendererEntry: "渲染绑定候选图片的 CanvasDocument"
ToolkitAssetsReview -> ToolkitAsset_generationEntry: "按明确工作流请求独立的视觉评阅"
ToolkitHostLogic -> ToolkitMcpLogic: "返回预览 PNG 或评阅意见，供后续明确选择"
`;case`asset_reconciliation_flow`:return`direction: right

ToolkitEntitiesTransaction: {
  label: "提交与实际重读"
}
ToolkitMcpLogic: {
  label: "工具合同与 HTTP 接入"
}
ToolkitHostLogicAsset_commands: {
  label: "Host 资产命令与工程提交协调"
}
ToolkitAssetsConfirmation: {
  label: "候选确认与保留"
}
ToolkitHostLogicRefresh: {
  label: "唯一文件变化主动调度"
}
ToolkitEntitiesRefresh: {
  label: "显式重读与基准交付"
}
ToolkitView_service: {
  label: "第三层：视图关联与交付"
}

ToolkitEntitiesTransaction -> ToolkitHostLogicAsset_commands: "交付写入事实、重读错误和提交标识"
ToolkitHostLogicAsset_commands -> ToolkitAssetsConfirmation: "保存提交标识及待恢复回执，保留候选"
ToolkitHostLogicRefresh -> ToolkitEntitiesRefresh: "实际文件事件或共享工作区重新读取"
ToolkitEntitiesRefresh -> ToolkitEntitiesTransaction: "以重建后的实际文件核对待恢复提交"
ToolkitEntitiesTransaction -> ToolkitHostLogicRefresh: "交付实际变更、资源身份或冲突"
ToolkitHostLogicRefresh -> ToolkitView_service: "刷新实际变化，单独交付刷新错误"
ToolkitHostLogicAsset_commands -> ToolkitAssetsConfirmation: "按提交标识交付核对结论，归还可用性或消费候选"
ToolkitMcpLogic -> ToolkitHostLogicAsset_commands: "读取已记录的候选和提交结果"
`;case`asset_implementation_order`:return`direction: right

ToolkitAssetsScheduler: {
  label: "生成调度"
}
ToolkitAsset_processingInspection: {
  label: "确定性合成与内容校验"
}
ToolkitAssetsReview: {
  label: "选定候选的只读操作"
}
ToolkitAsset_processingSlice: {
  label: "Canvas 九宫格预览"
}
ToolkitHostLogicAsset_commands: {
  label: "Host 资产命令与工程提交协调"
}
ToolkitEntitiesTransaction: {
  label: "提交与实际重读"
}
ToolkitAsset_generationEntry: {
  label: "生成与评阅调用入口"
}
ToolkitAsset_generationTransport: {
  label: "Comfy 提供者执行边界"
}
ToolkitAsset_generationCapabilities: {
  label: "能力输入与候选分组"
}

ToolkitAssetsScheduler -> ToolkitAsset_processingInspection: "1a · 用固定纹理和含不对称角饰及留白的模板验证合成、alpha、外扩及保护区"
ToolkitAssetsReview -> ToolkitAsset_processingSlice: "1b · 用同一候选验证多尺寸下的四角、边带、中心、接缝以及越出主体的像素"
ToolkitHostLogicAsset_commands -> ToolkitEntitiesTransaction: "1c · 在实际 Canvas 验证主体几何、底图偏移、GUID、切片向量、按钮交互和重复写入拒绝"
ToolkitAsset_generationEntry -> ToolkitAsset_generationTransport: "2a · 任一提供者可先交付真实中心纹理。按工作流版本验收实际节点、模型和多次生成样例"
ToolkitHostLogicAsset_commands -> ToolkitAssetsScheduler: "2b · 用远端纹理复跑生成到 Canvas 引用，验收四并发、取消事实和释放。按已验证能力注册 MCP，复用现有 Node.js 交付"
ToolkitAssetsScheduler -> ToolkitAsset_generationCapabilities: "3 · 用背景、图标及 Spine 文件组验收各自产物、校验和工程引用，接入已验证的视觉评阅"
`;case`asset_runninghub_execution`:return`direction: right

ToolkitAsset_generationEntry: {
  label: "生成与评阅调用入口"
}
ToolkitAsset_generationTransport: {
  label: "Comfy 提供者执行边界"
}
Runninghub: {
  label: "RunningHub 原生 ComfyUI"
}

ToolkitAsset_generationEntry -> ToolkitAsset_generationTransport: "显式选择 RunningHub 和对应已验证的 API graph"
ToolkitAsset_generationTransport -> Runninghub: "upload/image → prompt → history → view"
Runninghub -> ToolkitAsset_generationTransport: "promptId、执行事实与具名节点输出"
`;case`asset_comfy_cloud_execution`:return`direction: right

ToolkitAsset_generationEntry: {
  label: "生成与评阅调用入口"
}
ToolkitAsset_generationTransport: {
  label: "Comfy 提供者执行边界"
}
Comfy_cloud: {
  label: "官方 Comfy Cloud"
}

ToolkitAsset_generationEntry -> ToolkitAsset_generationTransport: "显式选择 Comfy Cloud 和对应已验证的 API graph"
ToolkitAsset_generationTransport -> Comfy_cloud: "上传 assets、提交 jobs、按 job ID 查询并下载输出"
Comfy_cloud -> ToolkitAsset_generationTransport: "job ID、实际状态、具名输出与内容链接"
`;case`asset_nine_slice_flow`:return`direction: right

ToolkitHostLogic: {
  label: "Host 组合根与受控入口"

  Asset_commands: {
    label: "Host 资产命令与工程提交协调"
  }
}
ToolkitAssetsScheduler: {
  label: "生成调度"
}
ToolkitAsset_generationEntry: {
  label: "生成与评阅调用入口"
}
ToolkitAsset_generationCapabilities: {
  label: "能力输入与候选分组"
}
ResourcesAsset_workflows: {
  label: "资产工作流与模板资源"
}
ToolkitAsset_generationTransport: {
  label: "Comfy 提供者执行边界"
}
ToolkitAsset_processingInspection: {
  label: "确定性合成与内容校验"
}
ToolkitAsset_candidatesStorage: {
  label: "暂存标识与独立字节流"
}
ToolkitAssetsContracts: {
  label: "任务与候选合同"
}
ToolkitAssetsReview: {
  label: "选定候选的只读操作"
}
ToolkitAsset_processingSlice: {
  label: "Canvas 九宫格预览"
}
PureChange_plan: {
  label: "变更计划纯计算"
}
RendererEntry: {
  label: "唯一渲染入口"
}
ToolkitAssetsConfirmation: {
  label: "候选确认与保留"
}
ToolkitEditingAsset_import: {
  label: "工程资产导入准备"
}
ToolkitEntitiesTransaction: {
  label: "提交与实际重读"
}

ToolkitHostLogic -> ToolkitAssetsScheduler: "UI 贴图请求：模板版本和纹理描述"
ToolkitAssetsScheduler -> ToolkitAsset_generationEntry: "按显式提供者生成"
ToolkitAsset_generationEntry -> ToolkitAsset_generationCapabilities: "取得模板、纹理规格与切片定义"
ToolkitAsset_generationCapabilities -> ResourcesAsset_workflows: "读取底图、遮罩、源主体和源矩形"
ToolkitAsset_generationEntry -> ToolkitAsset_generationTransport: "执行选定提供者上验证过的纹理工作流"
ToolkitAsset_generationEntry -> ToolkitAssetsScheduler: "模板、切片定义和具名纹理"
ToolkitAssetsScheduler -> ToolkitAsset_processingInspection: "用 CanvasKit 将纹理合成进中心区域"
ToolkitAsset_processingInspection -> ToolkitAssetsScheduler: "单张成品 PNG"
ToolkitAssetsScheduler -> ToolkitAsset_candidatesStorage: "暂存成品 PNG"
ToolkitAssetsScheduler -> ToolkitAsset_processingInspection: "验证成品像素、alpha 与切片几何"
ToolkitAssetsScheduler -> ToolkitAssetsContracts: "按候选身份固定成品、切片定义及源主体"
ToolkitHostLogic -> ToolkitAssetsReview: "预览同一候选在给定主体尺寸的效果"
ToolkitAssetsReview -> ToolkitAsset_processingSlice: "交付候选 PNG、切片定义及目标主体"
ToolkitAsset_processingSlice -> PureChange_plan: "按主体与四侧外扩量得到独立底图矩形"
ToolkitAsset_processingSlice -> RendererEntry: "按主体与扩展底图装配 CanvasDocument，输出 PNG"
ToolkitHostLogic.Asset_commands -> ToolkitAssetsConfirmation: "明确确认并取得成品、切片定义及源主体"
ToolkitHostLogic.Asset_commands -> ToolkitEditingAsset_import: "交付资产和明确 Canvas 写入意图"
ToolkitEditingAsset_import -> PureChange_plan: "以实际草图主体为基准求同一底图矩形"
ToolkitEditingAsset_import -> ToolkitEntitiesTransaction: "持久化扩展底图与资源引用，保留原主体几何"
ToolkitEntitiesTransaction -> ToolkitHostLogic.Asset_commands: "重读并交付实际 GUID 与提交回执"
`;case`ui_asset_reuse_flow`:return`direction: right

ToolkitHostLogic: {
  label: "Host 组合根与受控入口"

  Asset_commands: {
    label: "Host 资产命令与工程提交协调"
  }
}
ToolkitAssetsScheduler: {
  label: "生成调度"
}
ToolkitAssetsContracts: {
  label: "任务与候选合同"
}
ToolkitAsset_generationEntry: {
  label: "生成与评阅调用入口"
}
ToolkitEditingAsset_import: {
  label: "工程资产导入准备"
}
ToolkitEntitiesTransaction: {
  label: "提交与实际重读"
}

ToolkitHostLogic -> ToolkitAssetsScheduler: "传入 Canvas 组件需求及风格版本"
ToolkitAssetsScheduler -> ToolkitAssetsContracts: "按风格、类型、语义角色及尺寸匹配实际工程资源"
ToolkitAssetsScheduler -> ToolkitAsset_generationEntry: "同批次归并相容角色，只生成缺项"
ToolkitAsset_generationEntry -> ToolkitAssetsScheduler: "返回同一风格约束下的九宫格或静态图标"
ToolkitHostLogic.Asset_commands -> ToolkitEditingAsset_import: "按目标布局复用现有 GUID 或确认新候选"
ToolkitEditingAsset_import -> ToolkitEntitiesTransaction: "将同一资源引用应用到各组件，保留主体布局"
`;case`canvas_render`:return`direction: down

RendererPlayer: {
  label: "本地 HTML Spine 播放器"
}
RendererEntry: {
  label: "唯一渲染入口"
}
RendererNodes: {
  label: "节点能力调度"
}
RendererFeatures: {
  label: "节点绘制特性"
}
RendererImages: {
  label: "图片合成"
}
RendererLayout: {
  label: "确定性布局计算"
}
RendererDom_schema: {
  label: "文档输入校验"
}
RendererFields: {
  label: "特性有效值"
}
RendererValues: {
  label: "富文本解析"
}
RendererState: {
  label: "渲染会话与资源结算"
}
RendererSchema: {
  label: "结构化节点 Schema"
}
RendererRaster: {
  label: "CPU 光栅化与 PNG 编码"
}
RendererContracts: {
  label: "CanvasDocument 与渲染合同"
}

RendererSchema -> RendererContracts: "文档节点类型"
RendererFields -> RendererContracts: "消费节点类型白名单"
RendererValues -> RendererContracts: "产生具名文本段"
RendererLayout -> RendererContracts: "交付唯一布局结果"
RendererRaster -> RendererContracts: "像素与 PNG 结果"
RendererState -> RendererContracts: "会话与资源状态"
RendererEntry -> RendererContracts: "唯一入口输入输出"
RendererDom_schema -> RendererSchema: "提取节点专属字段"
RendererFields -> RendererSchema: "消费唯一节点 Schema"
RendererLayout -> RendererDom_schema: "消费同次校验后的节点字段与身份"
RendererEntry -> RendererDom_schema: "文档校验"
RendererNodes -> RendererLayout: "消费确定布局节点"
RendererNodes -> RendererFeatures: "递归顺序由调度拥有，节点投影由特性拥有"
RendererNodes -> RendererState: "共享同次绘制会话"
RendererEntry -> RendererNodes: "能力调度"
RendererLayout -> RendererFields: "持有节点有效值的唯一布局结果"
RendererImages -> RendererLayout: "消费同一布局结果"
RendererImages -> RendererState: "使用会话拥有的资源"
RendererFeatures -> RendererImages: "复用节点投影输入和同次会话合同"
RendererLayout -> RendererValues: "持有解析后的同次文本段"
RendererLayout -> RendererState: "读取同次会话的固定字体"
RendererEntry -> RendererLayout: "布局阶段"
RendererState -> RendererRaster: "会话拥有独占软件 surface"
RendererEntry -> RendererState: "独占会话与资源结算"
RendererPlayer -> RendererEntry: "按实际经过时间取 RGBA 帧"
`;case`pi_session_start`:return`direction: right

Pi_agent: {
  label: "Pi 官方运行时"
}
ToolkitPi_pluginLogic: {
  label: "扩展生命周期与接入"

  Native_views: {
    label: "原生视图工具"
  }
}
ToolkitConfigLogic: {
  label: "只读配置来源"
}
ToolkitHostLogic: {
  label: "Host 组合根与受控入口"
}
ToolkitMcpLogic: {
  label: "工具合同与 HTTP 接入"
}
ToolkitView_service: {
  label: "第三层：视图关联与交付"
}

Pi_agent -> ToolkitPi_pluginLogic: "session_start：ctx.cwd 与 flags"
ToolkitPi_pluginLogic -> ToolkitConfigLogic: "读取显式配置"
ToolkitPi_pluginLogic -> ToolkitHostLogic: "建立 memory Host"
ToolkitPi_pluginLogic -> ToolkitMcpLogic: "启动回环 HTTP，取得 endpoint"
ToolkitPi_pluginLogic -> Pi_agent: "登记本会话 HTTP endpoint"
Pi_agent -> ToolkitMcpLogic: "查询、重构及其它 MCP 请求"
ToolkitPi_pluginLogic.Native_views -> ToolkitHostLogic: "虚拟 read、edit、write 请求与取消信号"
ToolkitHostLogic -> ToolkitView_service: "计算具名视图"
`;case`pi_session_shutdown`:return`direction: right

Pi_agent: {
  label: "Pi 官方运行时"
}
ToolkitPi_pluginLogic: {
  label: "扩展生命周期与接入"
}
ToolkitMcpLogic: {
  label: "工具合同与 HTTP 接入"
}
ToolkitHostLogic: {
  label: "Host 组合根与受控入口"
}

Pi_agent -> ToolkitPi_pluginLogic: "session_shutdown"
ToolkitPi_pluginLogic -> Pi_agent: "unregisterMcpServer：结束连接与调用"
ToolkitPi_pluginLogic -> ToolkitMcpLogic: "关闭回环 HTTP"
ToolkitPi_pluginLogic -> ToolkitHostLogic: "关闭 Scope，取消调用并释放候选"
`;case`pi_context`:return`direction: down

Pi_agent: {
  label: "Pi 官方运行时"
}
Toolkit: {
  label: "Toolkit TypeScript 产品"
}
Documentation: {
  label: "产品规范与参考"

  Manual: {
    label: "MechToolkit 发布与开发指南"
  }
}

Pi_agent -> Toolkit: "官方扩展加载、会话事件、MCP 连接与结果交付"
Toolkit -> Documentation.Manual: "同树版本的 MechToolkit Skill"
`;case`pi_integration`:return`direction: down

ToolkitPi_plugin: {
  label: "Pi 官方扩展适配"

  Logic: {
    label: "扩展生命周期与接入"

    Registration: {
      label: "扩展工厂与 flags"
    }
    Lifecycle: {
      label: "会话拥有的工作区资源"
    }
    Context: {
      label: "Skill 与系统提示词"
    }
    Native_views: {
      label: "原生视图工具"
    }
  }
}
ToolkitConfigLogicPi: {
  label: "Pi 只读参数归一化"
}
ToolkitMcp: {
  label: "MCP 协议接入"

  Logic: {
    label: "工具合同与 HTTP 接入"
  }
}
ToolkitHost: {
  label: "工作区 Host"

  Logic: {
    label: "Host 组合根与受控入口"
  }
}
ToolkitInvocations: {
  label: "调用记录与取消"
}

ToolkitPi_plugin.Logic.Registration -> ToolkitPi_plugin.Logic.Lifecycle: "声明会话唯一工作区资源"
ToolkitPi_plugin.Logic.Registration -> ToolkitPi_plugin.Logic.Context: "绑定官方上下文输入"
ToolkitPi_plugin.Logic.Registration -> ToolkitPi_plugin.Logic.Native_views: "注册接管原生文件工具"
ToolkitPi_plugin.Logic.Lifecycle -> ToolkitHost.Logic: "绑定唯一 Host 生命周期合同"
ToolkitPi_plugin.Logic.Native_views -> ToolkitHost.Logic: "读取并提交内存视图"
ToolkitMcp.Logic -> ToolkitHost.Logic
ToolkitHost.Logic -> ToolkitInvocations: "外部请求登记结果与取消；状态刷新只读取"
ToolkitPi_plugin.Logic -> ToolkitMcp.Logic: "启动回环 HTTP，按原生读写模式只注册其它 MCP 工具"
`;case`pi_components`:return`direction: down

ToolkitPi_pluginLogicRegistration: {
  label: "扩展工厂与 flags"
}
ToolkitPi_pluginLogicLifecycle: {
  label: "会话拥有的工作区资源"
}
ToolkitPi_pluginLogicContext: {
  label: "Skill 与系统提示词"
}
ToolkitPi_pluginLogicNative_views: {
  label: "原生视图工具"
}

ToolkitPi_pluginLogicRegistration -> ToolkitPi_pluginLogicLifecycle: "声明会话唯一工作区资源"
ToolkitPi_pluginLogicRegistration -> ToolkitPi_pluginLogicContext: "绑定官方上下文输入"
ToolkitPi_pluginLogicRegistration -> ToolkitPi_pluginLogicNative_views: "注册接管原生文件工具"
`;case`change_plan`:return`direction: down

PureChange_plan: {
  label: "变更计划纯计算"
}
ToolkitScriptContextDevice_context: {
  label: "全局变量、零件元数据与零件上下文"
}
ToolkitAnalysis: {
  label: "纯符号表与调用图"
}
ToolkitScriptAstLocal_ast: {
  label: "局部 AST"
}
ToolkitProject_modelLogic: {
  label: "工程设置、路径、GUID 与权威逻辑实体"
}
PureCanvas: {
  label: "Canvas 四向转换"

  Logic: {
    label: "四向格式转换"
  }
}

PureChange_plan -> ToolkitProject_modelLogic: "复用实体快照与统一操作合同"
PureChange_plan -> ToolkitScriptAstLocal_ast: "按语义修改变量、脚本及 Canvas 调用"
ToolkitScriptAstLocal_ast -> ToolkitProject_modelLogic
PureChange_plan -> ToolkitScriptContextDevice_context: "复用有序脚本清单的格式读取"
ToolkitScriptContextDevice_context -> ToolkitProject_modelLogic
ToolkitScriptContextDevice_context -> ToolkitScriptAstLocal_ast
PureChange_plan -> PureCanvas.Logic: "复用 Canvas 二进制与内联转换"
ToolkitScriptAstLocal_ast -> PureCanvas.Logic: "共享内联文本标记"
PureChange_plan -> ToolkitAnalysis: "只读符号表与调用图"
ToolkitAnalysis -> ToolkitProject_modelLogic
ToolkitAnalysis -> ToolkitScriptAstLocal_ast
`;case`frontend_canvas_display`:return`direction: right

FrontendPlugin: {
  label: "VSCode 宿主与 Effect 组合根"
}
ToolkitHostLogic: {
  label: "Host 组合根与受控入口"
}
ToolkitView_service: {
  label: "第三层：视图关联与交付"
}
ToolkitPreview: {
  label: "Canvas 预览业务"
}
ToolkitEntities: {
  label: "第二层：工程实体"
}
Renderer: {
  label: "Canvas CPU 渲染引擎"
}

FrontendPlugin -> ToolkitHostLogic: "文档定位源身份；同一 Host.openPreview，面板持有 take/close 资源"
ToolkitHostLogic -> ToolkitView_service: "读取具名 HTML/XML 与完整来源基准"
ToolkitHostLogic -> ToolkitPreview: "同一 viewport、字体、显式时间与唯一 CPU 后端"
ToolkitPreview -> ToolkitEntities: "读取本次实际引用资源及 revision"
ToolkitPreview -> Renderer: "共用 CPU 渲染，交付 PNG 与最终基准"
ToolkitHostLogic -> ToolkitView_service: "工程变化的同次影响驱动已有展示；前端只消费产物"
`;case`initial_read`:return`direction: right

ToolkitHostLogic: {
  label: "Host 组合根与受控入口"
}
ToolkitFiles: {
  label: "第一层：文件管理与监听"
}
ToolkitEntities: {
  label: "第二层：工程实体"
}
ToolkitSemantic: {
  label: "语义装配"
}
ToolkitView_service: {
  label: "第三层：视图关联与交付"
}
ToolkitConversionTs: {
  label: "零件与 TS 视图双向转换"
}
ToolkitConversionHtml: {
  label: "独立 Canvas 与 HTML 视图双向转换"
}
ToolkitPreview: {
  label: "Canvas 预览业务"
}

ToolkitHostLogic -> ToolkitFiles: "建立监听并等待 ready；期间实际变化保持登记"
ToolkitHostLogic -> ToolkitEntities: "首次完整装配与确定读取基准；后续批次复用同一实体服务按变化目录重读"
ToolkitEntities -> ToolkitSemantic: "按快照装配完整 Context 与转换依据"
ToolkitHostLogic -> ToolkitView_service: "按模式交付具名视图"
ToolkitView_service -> ToolkitConversionTs: "零件到 TS 视图"
ToolkitView_service -> ToolkitConversionHtml: "Canvas 到 HTML/XML 视图"
ToolkitHostLogic -> ToolkitEntities: "files：枚举现存派生路径；memory 跳过"
ToolkitHostLogic -> ToolkitView_service: "files：按完整源声明计算发布和删除；解析失败保留未确定范围，路径冲突交付诊断"
ToolkitHostLogic -> ToolkitPreview: "files Canvas：以固定视口、字体和时间渲染同次视图"
ToolkitHostLogic -> ToolkitView_service: "files Canvas：交回同次 PNG、播放输入与实际依赖"
ToolkitView_service -> ToolkitEntities: "files：执行派生发布和删除；期间监听变化仍由 Host 批次处理"
`;case`diagnostics_read`:return`direction: right

ToolkitHostLogic: {
  label: "Host 组合根与受控入口"
}
ToolkitDiagnostics: {
  label: "诊断业务"
}
ToolkitEntities: {
  label: "第二层：工程实体"
}
ToolkitAnalysisLogic: {
  label: "纯分析计算"
}
ToolkitLint: {
  label: "脚本静态检查纯计算"
}

ToolkitHostLogic -> ToolkitDiagnostics: "inspect：明确基准与请求"
ToolkitDiagnostics -> ToolkitEntities: "主动读取确定快照"
ToolkitDiagnostics -> ToolkitAnalysisLogic: "复用同次实体读取已计算的符号与调用关系"
ToolkitDiagnostics -> ToolkitLint: "按绑定执行 ScriptLint，再对同一完整图执行一次 CallGraphLint；交付具名诊断"
`;case`preview_read`:return`direction: right

ToolkitHostLogic: {
  label: "Host 组合根与受控入口"
}
ToolkitView_service: {
  label: "第三层：视图关联与交付"
}
ToolkitPreview: {
  label: "Canvas 预览业务"
}
ToolkitEntities: {
  label: "第二层：工程实体"
}
Renderer: {
  label: "Canvas CPU 渲染引擎"
}

ToolkitHostLogic -> ToolkitView_service: "读取具名 HTML/XML 视图"
ToolkitHostLogic -> ToolkitPreview: "交付结构化 Canvas 与明确渲染输入"
ToolkitPreview -> ToolkitEntities: "按实际基准读取资源"
ToolkitPreview -> Renderer: "进程内 CPU 渲染并返回 PNG 与诊断"
`;case`source_refresh`:return`direction: right

ToolkitHostLogic: {
  label: "Host 组合根与受控入口"
}
ToolkitFiles: {
  label: "第一层：文件管理与监听"
}
ToolkitEntities: {
  label: "第二层：工程实体"
}
ToolkitView_service: {
  label: "第三层：视图关联与交付"
}
ToolkitConversionTs: {
  label: "零件与 TS 视图双向转换"
}
ToolkitConversionHtml: {
  label: "独立 Canvas 与 HTML 视图双向转换"
}
ToolkitPreview: {
  label: "Canvas 预览业务"
}

ToolkitHostLogic -> ToolkitFiles: "take：取得精确变化路径"
ToolkitHostLogic -> ToolkitEntities: "批次刷新：单次许可内分类、重读并取得同次完整语义基准，交付派生路径及更新删除标识"
ToolkitHostLogic -> ToolkitView_service: "refresh：交付实际变化、基准和展示依赖，取得受影响视图及展示"
ToolkitView_service -> ToolkitEntities: "读取格式实体与实际资源"
ToolkitView_service -> ToolkitConversionTs: "更新或删除 TS 派生结果"
ToolkitView_service -> ToolkitConversionHtml: "更新或删除 HTML 派生结果"
ToolkitHostLogic -> ToolkitPreview: "files Canvas：以固定视口、字体和时间渲染同次视图，取得 PNG 与实际依赖"
ToolkitHostLogic -> ToolkitView_service: "files Canvas：交回 PNG、播放输入与依赖"
ToolkitView_service -> ToolkitEntities: "files：发布或删除派生内容；TS 正文与索引同批交付"
ToolkitHostLogic -> ToolkitPreview: "按实际影响刷新已打开的展示；memory 仅按展示请求生成视图"
`;case`commit_refresh`:return`direction: right

ToolkitHostLogic: {
  label: "Host 组合根与受控入口"
}
ToolkitEditing: {
  label: "编辑业务"
}
ToolkitEntities: {
  label: "第二层：工程实体"
}
ToolkitFiles: {
  label: "第一层：文件管理与监听"
}
ToolkitView_service: {
  label: "第三层：视图关联与交付"
}

ToolkitHostLogic -> ToolkitEditing: "提交明确候选与原读取基准"
ToolkitEditing -> ToolkitEntities: "commit：核对基准并提交"
ToolkitEntities -> ToolkitFiles: "实际 IO；成功或失败均重读磁盘事实"
ToolkitEntities -> ToolkitEditing: "交付同次实际重读结果及写入或重读错误"
ToolkitEditing -> ToolkitHostLogic: "交付实际变化与错误；重读失败时不生成变化集合"
ToolkitHostLogic -> ToolkitView_service: "重读成功时按实际变化刷新，包括写入失败或请求中断后的收尾"
`;case`refactor_prepare`:return`direction: right

ToolkitHostLogic: {
  label: "Host 组合根与受控入口"
}
ToolkitEditing: {
  label: "编辑业务"
}
ToolkitEntities: {
  label: "第二层：工程实体"
}
PureChange_plan: {
  label: "变更计划纯计算"
}
ToolkitAnalysisLogic: {
  label: "纯分析计算"
}

ToolkitHostLogic -> ToolkitEditing: "refactor：目标与原读取基准"
ToolkitEditing -> ToolkitEntities: "读取目标、关联实体与完整语义基准"
ToolkitEditing -> PureChange_plan: "同次快照、分析与 RefactorChangePlanRequest"
ToolkitEditing -> ToolkitEntities: "物化统一 EntityChange，从候选及未改变依赖准备语义输入，零写入"
ToolkitEditing -> ToolkitAnalysisLogic: "分析候选语义并校验受影响绑定，提交复用 commit"
`;case`workspace_close`:return`direction: right

ToolkitHostLogic: {
  label: "Host 组合根与受控入口"
}
ToolkitInvocations: {
  label: "调用记录与取消"
}
ToolkitView_service: {
  label: "第三层：视图关联与交付"
}
ToolkitEntities: {
  label: "第二层：工程实体"
}
ToolkitFiles: {
  label: "第一层：文件管理与监听"
}

ToolkitHostLogic -> ToolkitInvocations: "结束调用与取消等待"
ToolkitHostLogic -> ToolkitView_service: "释放派生关联与转换资源"
ToolkitHostLogic -> ToolkitEntities: "释放文件派生快照"
ToolkitHostLogic -> ToolkitFiles: "关闭唯一监听与 IO Scope"
`;case`workspace_lifecycle`:return`direction: down

ToolkitHost: {
  label: "工作区 Host"

  Logic: {
    label: "Host 组合根与受控入口"

    Asset_commands: {
      label: "Host 资产命令与工程提交协调"
    }
    Lifecycle: {
      label: "唯一工作区生命周期"
    }
    Refresh: {
      label: "唯一文件变化主动调度"
    }
    Composition: {
      label: "服务组合根"
    }
  }
}
ToolkitFiles: {
  label: "第一层：文件管理与监听"
}
ToolkitEntities: {
  label: "第二层：工程实体"

  Script_sources: {
    label: "脚本来源批量读取"
  }
  Assembly: {
    label: "逻辑来源与单次归属装配"
  }
  Refresh: {
    label: "显式重读与基准交付"
  }
  Transaction: {
    label: "提交与实际重读"
  }
  State: {
    label: "文件派生实体快照"
  }
}
ToolkitInvocations: {
  label: "调用记录与取消"
}
ToolkitView_service: {
  label: "第三层：视图关联与交付"

  Refresh: {
    label: "唯一派生刷新"
  }
}

ToolkitHost.Logic.Lifecycle -> ToolkitHost.Logic.Composition: "建立与释放同一工作区服务"
ToolkitHost.Logic.Lifecycle -> ToolkitHost.Logic.Refresh: "启动工作区 Scope 内的单一监听消费"
ToolkitHost.Logic.Refresh -> ToolkitHost.Logic.Composition: "读取同一工作区共享实例"
ToolkitHost.Logic.Refresh -> ToolkitEntities.Refresh: "交付精确变化路径，接收源重读及派生分类结果"
ToolkitEntities.Refresh -> ToolkitEntities.State: "比较实际重读前后的逻辑实体事实"
ToolkitEntities.Refresh -> ToolkitEntities.Transaction: "重建后核对待恢复提交的预期效果"
ToolkitEntities.Transaction -> ToolkitEntities.State: "提交收尾重读实际文件并更新快照或错误结果"
ToolkitHost.Logic.Refresh -> ToolkitView_service.Refresh: "把同次实体重读和展示依赖交给 Views，消费派生视图及预览影响"
ToolkitHost.Logic -> ToolkitFiles: "Host 装配并单一消费文件变化；工程业务 IO 归实体"
ToolkitHost.Logic -> ToolkitInvocations: "外部请求登记结果与取消；状态刷新只读取"
`;case`read_flow`:return`direction: down

ToolkitLanguage: {
  label: "语言查询业务"
}
ToolkitView_service: {
  label: "第三层：视图关联与交付"
}
ToolkitDiagnostics: {
  label: "诊断业务"
}
ToolkitConversion: {
  label: "仅缓存状态的转换服务"

  Ts: {
    label: "零件与 TS 视图双向转换"
  }
  Html: {
    label: "独立 Canvas 与 HTML 视图双向转换"
  }
  Canvas: {
    label: "Canvas 与 HTML 片段双向转换"
  }
}
ToolkitLint: {
  label: "脚本静态检查纯计算"
}
ToolkitEntities: {
  label: "第二层：工程实体"
}
ToolkitFiles: {
  label: "第一层：文件管理与监听"
}
ToolkitSemantic: {
  label: "语义装配"
}
ToolkitAnalysis: {
  label: "纯符号表与调用图"

  Logic: {
    label: "纯分析计算"
  }
}

ToolkitEntities -> ToolkitFiles: "实体层唯一业务 IO；读取与提交分别授权到文件"
ToolkitEntities -> ToolkitSemantic: "使用包内 SDK 投影装配语义，并提供同一 SDK 参考文档"
ToolkitEntities -> ToolkitAnalysis.Logic: "从同次快照与脚本 AST 构造符号表及调用图"
ToolkitSemantic -> ToolkitAnalysis.Logic: "符号表与调用图"
ToolkitConversion.Canvas -> ToolkitEntities: "实体输入与资源依赖"
ToolkitConversion.Ts -> ToolkitEntities: "转换读取原版零件及基准，具名视图保留源身份，反向结果由原版实体交付"
ToolkitConversion.Html -> ToolkitEntities: "独立 Canvas 与视图实体"
ToolkitConversion.Ts -> ToolkitConversion.Canvas: "内部 Canvas 双向转换"
ToolkitConversion.Html -> ToolkitConversion.Canvas: "共享片段服务的工作区装配"
ToolkitView_service -> ToolkitEntities: "视图主动读取实体；派生结果经实体入口交付"
ToolkitView_service -> ToolkitConversion.Ts: "视图唯一驱动转换与缓存释放"
ToolkitView_service -> ToolkitConversion.Html: "从具名 Canvas 实体提供 HTML 视图"
ToolkitLint -> ToolkitAnalysis.Logic: "分析结果"
ToolkitDiagnostics -> ToolkitEntities: "诊断主动读取实体快照"
ToolkitDiagnostics -> ToolkitSemantic: "读取已装配的零件上下文"
ToolkitDiagnostics -> ToolkitAnalysis.Logic
ToolkitDiagnostics -> ToolkitLint: "调用纯检查，诊断状态归 Diagnostics"
ToolkitLanguage -> ToolkitEntities: "共享实体服务与完整读取基准"
ToolkitLanguage -> ToolkitAnalysis.Logic: "读取同次分析的绑定与调用关系"
ToolkitLanguage -> ToolkitView_service: "读取 TS 派生坐标"
ToolkitLanguage -> ToolkitLint: "保留纯检查诊断及来源"
ToolkitLanguage -> ToolkitDiagnostics: "共享诊断服务和唯一结果类型"
`;case`write_flow`:return`direction: down

ToolkitEditing: {
  label: "编辑业务"
}
ToolkitConversion: {
  label: "仅缓存状态的转换服务"

  Ts: {
    label: "零件与 TS 视图双向转换"
  }
  Html: {
    label: "独立 Canvas 与 HTML 视图双向转换"
  }
}
PureChange_plan: {
  label: "变更计划纯计算"
}
ToolkitEntities: {
  label: "第二层：工程实体"

  Script_sources: {
    label: "脚本来源批量读取"
  }
  Assembly: {
    label: "逻辑来源与单次归属装配"
  }
  Refresh: {
    label: "显式重读与基准交付"
  }
  Transaction: {
    label: "提交与实际重读"
  }
  State: {
    label: "文件派生实体快照"
  }
}
ToolkitAnalysis: {
  label: "纯符号表与调用图"

  Logic: {
    label: "纯分析计算"
  }
}
ToolkitFiles: {
  label: "第一层：文件管理与监听"
}
ToolkitView_serviceRefresh: {
  label: "唯一派生刷新"
}

ToolkitEditing -> ToolkitConversion.Ts: "核对当前视图并复用 fromTs 反向转换"
ToolkitEditing -> ToolkitConversion.Html: "复核独立 Canvas 视图并反向转换编辑后的 HTML"
ToolkitEditing -> PureChange_plan: "交付同次快照、分析及读取基准，取得统一实体操作"
ToolkitEditing -> ToolkitAnalysis.Logic: "核对原始与候选的符号和调用诊断"
PureChange_plan -> ToolkitAnalysis.Logic: "只读符号表与调用图"
ToolkitEditing -> ToolkitEntities.Transaction: "复用实体提交、重读及工程恢复"
ToolkitEntities.Refresh -> ToolkitEntities.State: "比较实际重读前后的逻辑实体事实"
ToolkitEntities.Refresh -> ToolkitEntities.Transaction: "重建后核对待恢复提交的预期效果"
ToolkitEntities.Transaction -> ToolkitEntities.State: "提交收尾重读实际文件并更新快照或错误结果"
ToolkitEditing -> ToolkitFiles: "保留编辑失败的错误对象和原始原因"
ToolkitEntities -> ToolkitFiles: "实体层唯一业务 IO；读取与提交分别授权到文件"
`;case`preview_flow`:return`direction: down

FrontendPlugin: {
  label: "VSCode 宿主与 Effect 组合根"
}
ToolkitHost: {
  label: "工作区 Host"

  Logic: {
    label: "Host 组合根与受控入口"
  }
}
ToolkitPreview: {
  label: "Canvas 预览业务"
}
ToolkitEntities: {
  label: "第二层：工程实体"
}
Renderer: {
  label: "Canvas CPU 渲染引擎"
}

ToolkitHost.Logic -> ToolkitPreview: "WorkspaceServices.ts 装配预览；Host.ts 提交渲染命令"
ToolkitHost.Logic -> ToolkitEntities: "Host 主动重读实体；WorkspaceServices 读取状态"
ToolkitPreview -> ToolkitEntities: "预览只读实体资源"
ToolkitPreview -> Renderer: "复用唯一渲染引擎"
FrontendPlugin -> ToolkitHost.Logic
FrontendPlugin -> ToolkitPreview: "组合扩展固定字体与 CPU 后端"
`;case`bescript_first_layer`:return`direction: down

ToolkitScriptConversion: {
  label: "三层纯转换设计"

  First: {
    label: "BEScript 文本与局部 AST 转换"
  }
}
ToolkitScriptAst: {
  label: "局部 AST 层"

  Local_ast: {
    label: "局部 AST"
  }
}
ToolkitScriptText: {
  label: "原版文本层"

  Code_file: {
    label: ".code 文件"
  }
  Vocabulary: {
    label: "类型与转义"
  }
}
SpecificationsBescript: {
  label: "BEScript 内部格式"
}

ToolkitScriptConversion.First -> ToolkitScriptText.Vocabulary
ToolkitScriptConversion.First -> ToolkitScriptText.Code_file
ToolkitScriptText.Code_file -> ToolkitScriptText.Vocabulary
ToolkitScriptConversion.First -> ToolkitScriptAst.Local_ast
ToolkitScriptAst.Local_ast -> ToolkitScriptText.Vocabulary
ToolkitScriptAst.Local_ast -> ToolkitScriptText.Code_file
ToolkitScriptConversion.First -> SpecificationsBescript
ToolkitScriptText.Vocabulary -> SpecificationsBescript
ToolkitScriptText.Code_file -> SpecificationsBescript
ToolkitScriptAst.Local_ast -> SpecificationsBescript
`;case`bescript_second_layer`:return`direction: down

ToolkitScriptConversion: {
  label: "三层纯转换设计"

  Second: {
    label: "Context 与官方 TS AST 业务转换"
  }
}
ToolkitProject_modelTests: {
  label: "工程格式测试"
}
ToolkitScriptContext: {
  label: "零件上下文层"

  Device_context: {
    label: "全局变量、零件元数据与零件上下文"
  }
}
ToolkitScriptAst: {
  label: "局部 AST 层"

  Local_ast: {
    label: "局部 AST"
  }
}
PureCanvasLogic: {
  label: "四向格式转换"
}
ToolkitProject_modelLogic: {
  label: "工程设置、路径、GUID 与权威逻辑实体"
}
SpecificationsBescript: {
  label: "BEScript 内部格式"
}

ToolkitScriptConversion.Second -> ToolkitScriptAst.Local_ast
ToolkitScriptConversion.Second -> ToolkitScriptContext.Device_context
ToolkitScriptContext.Device_context -> ToolkitScriptAst.Local_ast
ToolkitScriptConversion.Second -> PureCanvasLogic
ToolkitScriptAst.Local_ast -> PureCanvasLogic: "共享内联文本标记"
ToolkitScriptConversion.Second -> ToolkitProject_modelLogic
ToolkitScriptAst.Local_ast -> ToolkitProject_modelLogic
ToolkitScriptContext.Device_context -> ToolkitProject_modelLogic
ToolkitProject_modelTests -> ToolkitProject_modelLogic
ToolkitScriptConversion.Second -> SpecificationsBescript
ToolkitScriptAst.Local_ast -> SpecificationsBescript
ToolkitScriptContext.Device_context -> SpecificationsBescript
`;case`bescript_third_layer`:return`direction: down

ToolkitHost: {
  label: "工作区 Host"

  Logic: {
    label: "Host 组合根与受控入口"
  }
}
ToolkitView_service: {
  label: "第三层：视图关联与交付"
}
ToolkitConversion: {
  label: "仅缓存状态的转换服务"

  Ts: {
    label: "零件与 TS 视图双向转换"
  }
  Canvas: {
    label: "Canvas 与 HTML 片段双向转换"
  }
}
ToolkitScript: {
  label: "BEScript 纯计算包"

  ConversionThird: {
    label: "官方 TS 解析打印与局部装配"
  }
}
SpecificationsBescript: {
  label: "BEScript 内部格式"
}

ToolkitHost.Logic -> ToolkitConversion.Ts: "WorkspaceServices.ts 仅装配；缓存由视图驱动"
ToolkitConversion.Ts -> ToolkitScript.ConversionThird: "官方 TS 解析打印合同"
ToolkitHost.Logic -> ToolkitConversion.Canvas: "WorkspaceServices.ts 仅装配共享转换"
ToolkitConversion.Ts -> ToolkitConversion.Canvas: "内部 Canvas 双向转换"
ToolkitHost.Logic -> ToolkitView_service: "Host 提交同次重读与展示依赖，消费 Views 返回的派生视图、删除路径和展示影响"
ToolkitView_service -> ToolkitConversion.Ts: "视图唯一驱动转换与缓存释放"
ToolkitScript.ConversionThird -> SpecificationsBescript
ToolkitConversion.Ts -> SpecificationsBescript
`;case`index`:return`direction: down

Frontend: {
  label: "单一前端扩展"
}
Toolkit: {
  label: "Toolkit TypeScript 产品"
}
Canvas: {
  label: "Canvas 渲染产品"
}
Pure: {
  label: "业务纯计算"
}

Frontend -> Toolkit: "[...]"
Toolkit -> Frontend: "通过原生配置适配验证当前值、边界与读取失败"
Frontend -> Pure: "生成扩展测试使用的原生 Canvas 文件"
Toolkit -> Pure: "[...]"
Pure -> Toolkit: "[...]"
Toolkit -> Canvas: "[...]"
Canvas -> Pure: "由真实转换构造合法文档，以二进制前后比较验证输入保真"
`;case`runtime`:return`direction: down

ToolkitPi_plugin: {
  label: "Pi 官方扩展适配"
}
ToolkitLanguage_tests: {
  label: "语言查询合同测试"
}
ToolkitLint_tests: {
  label: "脚本静态检查合同测试"
}
ToolkitHost: {
  label: "工作区 Host"
}
ToolkitLint_test_support: {
  label: "纯检查结构化测试输入"
}
ToolkitEditing: {
  label: "编辑业务"
}
ToolkitLanguage: {
  label: "语言查询业务"
}
ToolkitInvocations: {
  label: "调用记录与取消"
}
ToolkitConfiguration: {
  label: "产品类型检查配置"
}
ToolkitPreview: {
  label: "Canvas 预览业务"
}
ToolkitMcp: {
  label: "MCP 协议接入"
}
ToolkitAssets: {
  label: "生成任务与候选选择"
}
ToolkitView_service: {
  label: "第三层：视图关联与交付"
}
ToolkitDiagnostics: {
  label: "诊断业务"
}
ToolkitAsset_generation: {
  label: "生成能力与远端执行"
}
ToolkitAsset_processing: {
  label: "贴图合成、产物校验与切片预览"
}
ToolkitAsset_candidates: {
  label: "工程外字节暂存"
}
ToolkitConversion: {
  label: "仅缓存状态的转换服务"
}
ToolkitLint: {
  label: "脚本静态检查纯计算"
}
ToolkitConfig: {
  label: "配置来源抽象与实现"
}
ToolkitEntities: {
  label: "第二层：工程实体"
}
ToolkitFiles: {
  label: "第一层：文件管理与监听"
}
ToolkitSemantic: {
  label: "语义装配"
}
ToolkitAnalysis: {
  label: "纯符号表与调用图"
}
ToolkitScript: {
  label: "BEScript 纯计算包"
}
ToolkitProject_model: {
  label: "工程格式纯计算包"
}

ToolkitAssets -> ToolkitAsset_generation: "复用生成和评阅的输入与结果合同"
ToolkitAssets -> ToolkitAsset_processing: "复用候选测量及预览合同"
ToolkitAssets -> ToolkitAsset_candidates: "暂存并释放工作区候选"
ToolkitAssets -> ToolkitConfig: "复用资产能力定义"
ToolkitEditing -> ToolkitAssets: "读取已确认候选的切片与素材身份合同"
ToolkitHost -> ToolkitAssets: "[...]"
ToolkitAsset_generation -> ToolkitConfig: "[...]"
ToolkitHost -> ToolkitAsset_generation: "[...]"
ToolkitHost -> ToolkitAsset_processing: "[...]"
ToolkitHost -> ToolkitAsset_candidates: "[...]"
ToolkitHost -> ToolkitConfig: "验证公开参数和独立凭据"
ToolkitPi_plugin -> ToolkitConfig: "官方显式参数进入统一只读配置"
ToolkitEditing -> ToolkitEntities: "编辑候选经唯一实体入口提交"
ToolkitEditing -> ToolkitView_service: "只读取具名视图；提交后的派生刷新由Host驱动"
ToolkitEditing -> ToolkitProject_model: "纯变更计划使用当前逻辑实体快照"
ToolkitEditing -> ToolkitScript: "读取 BeScript 的 Canvas 引用"
ToolkitEditing -> ToolkitFiles: "保留编辑失败的错误对象和原始原因"
ToolkitEditing -> ToolkitSemantic: "验证候选零件的转换上下文"
ToolkitEditing -> ToolkitConversion: "[...]"
ToolkitEditing -> ToolkitAnalysis: "核对原始与候选的符号和调用诊断"
ToolkitHost -> ToolkitEditing: "[...]"
ToolkitHost -> ToolkitLanguage: "[...]"
ToolkitHost -> ToolkitInvocations: "[...]"
ToolkitHost -> ToolkitEntities: "[...]"
ToolkitHost -> ToolkitView_service: "[...]"
ToolkitHost -> ToolkitProject_model
ToolkitHost -> ToolkitScript: "独立序列化验证实体反向语义"
ToolkitHost -> ToolkitFiles: "[...]"
ToolkitHost -> ToolkitSemantic: "[...]"
ToolkitHost -> ToolkitConversion: "[...]"
ToolkitHost -> ToolkitAnalysis: "运行实际符号与调用分析验证零件语义装配"
ToolkitHost -> ToolkitDiagnostics: "[...]"
ToolkitHost -> ToolkitPreview: "[...]"
ToolkitHost -> ToolkitMcp: "实际调用 patch 匹配空壳验证明确失败与顺序输入保真"
ToolkitPi_plugin -> ToolkitHost: "[...]"
ToolkitLanguage_tests -> ToolkitHost: "独占测试工程生命周期"
ToolkitMcp -> ToolkitHost
ToolkitPi_plugin -> ToolkitProject_model: "对照视图依赖基准"
ToolkitPi_plugin -> ToolkitSemantic: "解析包内平台 SDK"
ToolkitPi_plugin -> ToolkitPreview: "装配 CPU CanvasKit 和固定字体"
ToolkitPi_plugin -> ToolkitMcp: "启动回环 HTTP，按原生读写模式只注册其它 MCP 工具"
ToolkitLint -> ToolkitScript: "[...]"
ToolkitLint -> ToolkitAnalysis: "分析结果"
ToolkitLint_tests -> ToolkitLint: "验证方法规则和完整图规则"
ToolkitLint_test_support -> ToolkitLint: "构造纯检查输入"
ToolkitLanguage -> ToolkitLint: "保留纯检查诊断及来源"
ToolkitDiagnostics -> ToolkitLint: "调用纯检查，诊断状态归 Diagnostics"
ToolkitLint_tests -> ToolkitLint_test_support: "真实结构化测试输入"
ToolkitLint_tests -> ToolkitScript: "消费共享 AST 类型"
ToolkitLint_test_support -> ToolkitProject_model: "真实逻辑实体"
ToolkitLint_test_support -> ToolkitScript: "[...]"
ToolkitLint_test_support -> ToolkitAnalysis: "同次符号和调用分析"
ToolkitLanguage -> ToolkitEntities: "共享实体服务与完整读取基准"
ToolkitLanguage -> ToolkitView_service: "读取 TS 派生坐标"
ToolkitLanguage -> ToolkitProject_model: "定位工程文档的来源实体"
ToolkitLanguage -> ToolkitScript: "共享调用位置的源码字段键"
ToolkitLanguage -> ToolkitAnalysis: "读取同次分析的绑定与调用关系"
ToolkitLanguage -> ToolkitDiagnostics: "共享诊断服务和唯一结果类型"
ToolkitLanguage_tests -> ToolkitLanguage: "真实装配与四类请求执行"
ToolkitLanguage_tests -> ToolkitEntities: "建立真实实体 Layer"
ToolkitLanguage_tests -> ToolkitView_service: "装配真实视图 Layer"
ToolkitLanguage_tests -> ToolkitProject_model: "读取实际文件修订"
ToolkitLanguage_tests -> ToolkitFiles: "建立真实文件边界"
ToolkitLanguage_tests -> ToolkitConversion: "[...]"
ToolkitLanguage_tests -> ToolkitDiagnostics: "注入真实诊断 Layer"
ToolkitEntities -> ToolkitProject_model
ToolkitEntities -> ToolkitScript: "[...]"
ToolkitEntities -> ToolkitFiles: "实体层唯一业务 IO；读取与提交分别授权到文件"
ToolkitEntities -> ToolkitSemantic: "使用包内 SDK 投影装配语义，并提供同一 SDK 参考文档"
ToolkitEntities -> ToolkitAnalysis: "从同次快照与脚本 AST 构造符号表及调用图"
ToolkitView_service -> ToolkitEntities: "视图主动读取实体；派生结果经实体入口交付"
ToolkitConversion -> ToolkitEntities: "[...]"
ToolkitDiagnostics -> ToolkitEntities: "诊断主动读取实体快照"
ToolkitPreview -> ToolkitEntities: "预览只读实体资源"
ToolkitView_service -> ToolkitProject_model: "从本次逻辑快照识别独立 Canvas 及其来源"
ToolkitView_service -> ToolkitConversion: "[...]"
ToolkitScript -> ToolkitProject_model
ToolkitFiles -> ToolkitProject_model: "文件边界使用统一相对路径校验与文件事实合同"
ToolkitSemantic -> ToolkitProject_model: "工程逻辑快照合同"
ToolkitConversion -> ToolkitProject_model: "[...]"
ToolkitAnalysis -> ToolkitProject_model
ToolkitDiagnostics -> ToolkitProject_model: "关联诊断所属零件"
ToolkitPreview -> ToolkitProject_model: "使用文件、目录和固定输入组成的完整读取基准"
ToolkitMcp -> ToolkitProject_model: "复用实体种类声明作为 MCP schema 输入"
ToolkitScript -> ToolkitConversion
ToolkitSemantic -> ToolkitScript: "[...]"
ToolkitConversion -> ToolkitScript: "[...]"
ToolkitAnalysis -> ToolkitScript
ToolkitSemantic -> ToolkitAnalysis: "符号表与调用图"
ToolkitDiagnostics -> ToolkitSemantic: "读取已装配的零件上下文"
ToolkitDiagnostics -> ToolkitAnalysis
`;case`workspace_services`:return`direction: down

ToolkitHost: {
  label: "工作区 Host"

  Logic: {
    label: "Host 组合根与受控入口"
  }
}
ToolkitDiagnostics: {
  label: "诊断业务"
}
ToolkitEditing: {
  label: "编辑业务"
}
ToolkitPreview: {
  label: "Canvas 预览业务"
}
ToolkitView_service: {
  label: "第三层：视图关联与交付"
}
PureChange_plan: {
  label: "变更计划纯计算"
}
ToolkitAssets: {
  label: "生成任务与候选选择"
}
ToolkitConversion: {
  label: "仅缓存状态的转换服务"

  Ts: {
    label: "零件与 TS 视图双向转换"
  }
  Html: {
    label: "独立 Canvas 与 HTML 视图双向转换"
  }
  Canvas: {
    label: "Canvas 与 HTML 片段双向转换"
  }
}
ToolkitEntities: {
  label: "第二层：工程实体"
}
ToolkitFiles: {
  label: "第一层：文件管理与监听"
}
ToolkitSemantic: {
  label: "语义装配"
}
ToolkitAnalysis: {
  label: "纯符号表与调用图"
}

ToolkitHost.Logic -> ToolkitFiles: "Host 装配并单一消费文件变化；工程业务 IO 归实体"
ToolkitHost.Logic -> ToolkitEntities: "Host 主动重读实体；WorkspaceServices 读取状态"
ToolkitEntities -> ToolkitFiles: "实体层唯一业务 IO；读取与提交分别授权到文件"
ToolkitHost.Logic -> ToolkitSemantic: "将显式 SDK 输入交给同一工作区"
ToolkitEntities -> ToolkitSemantic: "使用包内 SDK 投影装配语义，并提供同一 SDK 参考文档"
ToolkitHost.Logic -> ToolkitView_service: "Host 提交同次重读与展示依赖，消费 Views 返回的派生视图、删除路径和展示影响"
ToolkitView_service -> ToolkitEntities: "视图主动读取实体；派生结果经实体入口交付"
ToolkitHost.Logic -> ToolkitConversion.Canvas: "WorkspaceServices.ts 仅装配共享转换"
ToolkitHost.Logic -> ToolkitConversion.Ts: "WorkspaceServices.ts 仅装配；缓存由视图驱动"
ToolkitHost.Logic -> ToolkitConversion.Html: "WorkspaceServices.ts 仅装配 HTML 转换"
ToolkitView_service -> ToolkitConversion.Ts: "视图唯一驱动转换与缓存释放"
ToolkitView_service -> ToolkitConversion.Html: "从具名 Canvas 实体提供 HTML 视图"
ToolkitConversion.Canvas -> ToolkitEntities: "实体输入与资源依赖"
ToolkitConversion.Ts -> ToolkitEntities: "转换读取原版零件及基准，具名视图保留源身份，反向结果由原版实体交付"
ToolkitConversion.Html -> ToolkitEntities: "独立 Canvas 与视图实体"
ToolkitConversion.Ts -> ToolkitConversion.Canvas: "内部 Canvas 双向转换"
ToolkitConversion.Html -> ToolkitConversion.Canvas: "共享片段服务的工作区装配"
ToolkitEntities -> ToolkitAnalysis: "从同次快照与脚本 AST 构造符号表及调用图"
ToolkitSemantic -> ToolkitAnalysis: "符号表与调用图"
ToolkitHost.Logic -> ToolkitDiagnostics: "WorkspaceServices.ts 装配诊断与受控业务入口"
ToolkitDiagnostics -> ToolkitEntities: "诊断主动读取实体快照"
ToolkitDiagnostics -> ToolkitSemantic: "读取已装配的零件上下文"
ToolkitDiagnostics -> ToolkitAnalysis
ToolkitHost.Logic -> ToolkitEditing: "WorkspaceServices.ts 装配编辑；Host.ts 提交业务命令"
ToolkitEditing -> ToolkitFiles: "保留编辑失败的错误对象和原始原因"
ToolkitEditing -> ToolkitEntities: "编辑候选经唯一实体入口提交"
ToolkitEditing -> ToolkitSemantic: "验证候选零件的转换上下文"
ToolkitEditing -> ToolkitView_service: "只读取具名视图；提交后的派生刷新由Host驱动"
ToolkitEditing -> ToolkitConversion.Ts: "核对当前视图并复用 fromTs 反向转换"
ToolkitEditing -> ToolkitConversion.Html: "复核独立 Canvas 视图并反向转换编辑后的 HTML"
ToolkitEditing -> ToolkitAnalysis: "核对原始与候选的符号和调用诊断"
ToolkitHost.Logic -> PureChange_plan: "构建具备实际读取基准的零件大纲意图"
ToolkitEditing -> PureChange_plan: "交付同次快照、分析及读取基准，取得统一实体操作"
PureChange_plan -> ToolkitEntities: "只引用格式实体和读取基准；不调用实体服务或建立 Tree"
PureChange_plan -> ToolkitAnalysis: "只读符号表与调用图"
ToolkitHost.Logic -> ToolkitPreview: "WorkspaceServices.ts 装配预览；Host.ts 提交渲染命令"
ToolkitPreview -> ToolkitEntities: "预览只读实体资源"
ToolkitHost.Logic -> ToolkitAssets: "持有资产任务并接入工程提交"
ToolkitEditing -> ToolkitAssets: "读取已确认候选的切片与素材身份合同"
`;case`frontend`:return`direction: down

FrontendPackaging: {
  label: "扩展清单与构建入口"
}
FrontendTests: {
  label: "前端行为与生命周期测试"
}
FrontendPlugin: {
  label: "VSCode 宿主与 Effect 组合根"
}
FrontendLanguage: {
  label: "标准语言服务接入"
}
FrontendUi: {
  label: "侧栏主页与调用记录页面"
}
FrontendHost_client: {
  label: "只读合同与配置计划"
}

FrontendLanguage -> FrontendHost_client: "复用工作区相对路径校验"
FrontendUi -> FrontendHost_client
FrontendPlugin -> FrontendHost_client
FrontendTests -> FrontendHost_client
FrontendPlugin -> FrontendLanguage: "启动标准客户端，关闭时先释放消息连接"
FrontendTests -> FrontendLanguage: "通过标准协议验证真实 Host 导航及文档关闭"
FrontendPlugin -> FrontendUi
FrontendTests -> FrontendUi
FrontendTests -> FrontendPlugin
`;case`pure_functions`:return`direction: down

PureChange_plan: {
  label: "变更计划纯计算"
}
PureCanvas: {
  label: "Canvas 四向转换"
}

PureChange_plan -> PureCanvas: "复用 Canvas 二进制与内联转换"
`;case`canvas`:return`direction: down

CanvasRenderer_tests: {
  label: "Canvas 渲染测试"
}
RendererPlayer: {
  label: "本地 HTML Spine 播放器"
}
CanvasRenderer_support: {
  label: "CPU 后端测试支持"
}
RendererEntry: {
  label: "唯一渲染入口"
}
RendererNodes: {
  label: "节点能力调度"
}
RendererFeatures: {
  label: "节点绘制特性"
}
RendererImages: {
  label: "图片合成"
}
RendererLayout: {
  label: "确定性布局计算"
}
RendererDom_schema: {
  label: "文档输入校验"
}
RendererFields: {
  label: "特性有效值"
}
RendererValues: {
  label: "富文本解析"
}
RendererState: {
  label: "渲染会话与资源结算"
}
RendererSchema: {
  label: "结构化节点 Schema"
}
RendererRaster: {
  label: "CPU 光栅化与 PNG 编码"
}
RendererContracts: {
  label: "CanvasDocument 与渲染合同"
}

CanvasRenderer_tests -> CanvasRenderer_support: "复用官方 CPU 后端初始化边界"
CanvasRenderer_tests -> RendererContracts: "核对渲染前后的完整请求输入"
CanvasRenderer_tests -> RendererEntry: "验证文档经唯一入口交付 PNG"
RendererSchema -> RendererContracts: "文档节点类型"
RendererFields -> RendererContracts: "消费节点类型白名单"
RendererValues -> RendererContracts: "产生具名文本段"
RendererLayout -> RendererContracts: "交付唯一布局结果"
RendererRaster -> RendererContracts: "像素与 PNG 结果"
RendererState -> RendererContracts: "会话与资源状态"
RendererEntry -> RendererContracts: "唯一入口输入输出"
RendererDom_schema -> RendererSchema: "提取节点专属字段"
RendererFields -> RendererSchema: "消费唯一节点 Schema"
RendererLayout -> RendererDom_schema: "消费同次校验后的节点字段与身份"
RendererEntry -> RendererDom_schema: "文档校验"
RendererNodes -> RendererLayout: "消费确定布局节点"
RendererNodes -> RendererFeatures: "递归顺序由调度拥有，节点投影由特性拥有"
RendererNodes -> RendererState: "共享同次绘制会话"
RendererEntry -> RendererNodes: "能力调度"
RendererLayout -> RendererFields: "持有节点有效值的唯一布局结果"
RendererImages -> RendererLayout: "消费同一布局结果"
RendererImages -> RendererState: "使用会话拥有的资源"
RendererFeatures -> RendererImages: "复用节点投影输入和同次会话合同"
RendererLayout -> RendererValues: "持有解析后的同次文本段"
RendererLayout -> RendererState: "读取同次会话的固定字体"
RendererEntry -> RendererLayout: "布局阶段"
RendererState -> RendererRaster: "会话拥有独占软件 surface"
RendererEntry -> RendererState: "独占会话与资源结算"
RendererPlayer -> RendererEntry: "按实际经过时间取 RGBA 帧"
`;case`tooling`:return`direction: down

ToolsTests: {
  label: "自身回归测试"
}
ToolsHooks: {
  label: "Git 钩子转发"
}
ToolsTesting: {
  label: "测试夹具"
}
ToolsCli: {
  label: "CLI 与进程边界"
}
ToolsCoding: {
  label: "Java 风格规则"
}
ToolsArchitecture: {
  label: "架构模型解析"
}
ToolsRequirement_documents: {
  label: "新版需求图与文档环境"
}
ToolsTest_metrics: {
  label: "模块测试指标基线"
}

ToolsCli -> ToolsArchitecture
ToolsCli -> ToolsCoding
ToolsTests -> ToolsCli
ToolsTesting -> ToolsCli
ToolsHooks -> ToolsCli
ToolsCoding -> ToolsArchitecture
ToolsTests -> ToolsArchitecture
ToolsTests -> ToolsCoding
ToolsTests -> ToolsTesting
`;case`repository`:return`direction: down

RepositoryBuild: {
  label: "pnpm 与依赖锁定"
}
RepositoryInstructions: {
  label: "开发指引"
}
RepositoryGit: {
  label: "版本控制"
}
RepositoryEditor: {
  label: "编辑器配置"
}
`;case`specifications`:return`direction: down

SpecificationsTooling: {
  label: "治理契约"
}
SpecificationsLayout: {
  label: "文件布局契约"
}
SpecificationsDevelopment: {
  label: "开发与协作契约"
}
SpecificationsRuntime: {
  label: "Toolkit 运行时合同"
}
SpecificationsWorkspace_files: {
  label: "工程文件合同"
}
SpecificationsHjson: {
  label: "Hjson 统一格式合同"
}
SpecificationsEntities: {
  label: "第二层实体基础设施合同"
}
SpecificationsHost_configuration: {
  label: "保留 Host 配置合同"
}
SpecificationsBescript: {
  label: "BEScript 内部格式"
}
SpecificationsCanvas_render: {
  label: "Canvas 渲染规范"
}
SpecificationsVscode_frontend: {
  label: "VS Code 前端职责"
}
SpecificationsCanvas: {
  label: "Canvas 转换合同"
}
SpecificationsPreview: {
  label: "静态预览与发布合同"
}
SpecificationsAnalysis: {
  label: "工程分析合同"
}
`;case`documentation`:return`direction: down

DocumentationManual: {
  label: "MechToolkit 发布与开发指南"
}
`;default:throw Error(`Unknown viewId: `+e)}};export{e as d2Source};