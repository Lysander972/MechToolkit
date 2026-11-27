var e=e=>{switch(e){case`assets_context`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=assets_context,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    frontend [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">单一前端扩展</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">提供 VS Code 配置、侧栏与 Host 接入；领域状态保留在 Toolkit。</FONT></TD></TR></TABLE>>,
        likec4_id=frontend,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    toolkit [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Toolkit TypeScript 产品</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">拥有工程 Host、实体与业务服务及接入合同；前端与渲染器按声明边界消费。</FONT></TD></TR></TABLE>>,
        likec4_id=toolkit,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    frontend -> toolkit [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id=dht39m,
        style=dashed];
    asset_settings [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">VS Code 原生工作区配置</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">提供显式 Comfy<BR/>提供者、公开端点、工作流选择和可选凭据。凭据从同一来源独立交付，并在选定提供者的调用边界读取。</FONT></TD></TR></TABLE>>,
        likec4_id=asset_settings,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    asset_settings -> toolkit [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">同一宿主来源提供公开参数和凭据端口</FONT></TD></TR></TABLE>>,
        likec4_id="1peunn2",
        minlen=1,
        style=dashed];
    toolkit -> frontend [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">通过原生配置适配验证当前值、边界与读取失败</FONT></TD></TR></TABLE>>,
        likec4_id="1t0kw96",
        style=dashed];
    runninghub [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">RunningHub 原生 ComfyUI</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">执行已验证的原生 API graph。使用 /proxy 或 /proxy-plus 的<BR/>upload/image、prompt、history 和<BR/>view。公共模型清单仅供核对，账户收藏是独立事实。远端取消以已核实的任务级接口为准。</FONT></TD></TR></TABLE>>,
        likec4_id=runninghub,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    toolkit -> runninghub [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">原生代理上传、prompt、history、view 与公开模型事实</FONT></TD></TR></TABLE>>,
        likec4_id="1iv2isc",
        minlen=1,
        style=dashed];
    comfy_cloud [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">官方 Comfy Cloud</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">通过官方 Comfy API v2 执行工作流。使用 Bearer 凭据、assets<BR/>上传及下载、jobs 提交及查询。任务级取消以 job 的实际状态为准。</FONT></TD></TR></TABLE>>,
        likec4_id=comfy_cloud,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    toolkit -> comfy_cloud [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Comfy API v2 的 assets、jobs 与任务级取消</FONT></TD></TR></TABLE>>,
        likec4_id=vvyob8,
        minlen=1,
        style=dashed];
    asset_storage [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工程外资产暂存</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">玩家机器上由 Host Scope 独占的临时字节存储。相对工程定位和 GUID<BR/>由工程实体定义。</FONT></TD></TR></TABLE>>,
        likec4_id=asset_storage,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    toolkit -> asset_storage [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">暂存原始内容及按 Scope 释放</FONT></TD></TR></TABLE>>,
        likec4_id=fwh5yq,
        minlen=1,
        style=dashed];
}
`;case`assets_pipeline`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=assets_pipeline,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_mcp {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>MCP 协议接入</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.mcp",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        logic [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工具合同与 HTTP 接入</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">实现 HTTP 工具合同；请求生命周期受 Host 控制。patch<BR/>匹配只在单次请求内消费原视图文本与顺序编辑，输出完整更新文本后经 Host<BR/>准备候选，不读取或写入工程，不拥有分析、缓存或提交。stdio 原型不属于现役架构。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.mcp.logic",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    subgraph cluster_host {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>工作区 HOST</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.host",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        logic_1 [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Host 组合根与受控入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer<BR/>共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由<BR/>Host 主动分派，工程状态经实体层读取。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.host.logic",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    subgraph cluster_config {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>配置来源抽象与实现</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.config",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        logic_2 [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">只读配置来源</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">提供统一只读 ConfigSource、ToolkitConfig 和资产凭据端口。VS<BR/>Code 的 WorkspaceConfiguration 适配由<BR/>frontend.plugin 承载，默认值由宿主原生声明，凭据按远端执行边界读取。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.config.logic",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    logic -> logic_1 [arrowhead=normal,
        likec4_id="3c9uus",
        minlen=1,
        style=dashed];
    assets [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">生成任务与候选选择</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">持有 Host Scope<BR/>内的生成任务记录及候选身份，分派生成与校验。生成状态由执行事实决定，候选的可用性由校验与消费事实决定。明确确认交由<BR/>Host 的工程提交链执行。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.assets",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    logic_1 -> assets [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">工作区装配及命令分发</FONT></TD></TR></TABLE>>,
        likec4_id="1utryw9",
        style=dashed,
        weight=2];
    editing [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">编辑业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">读取视图原文或快速重构意图与完整基准，按输入反向转换或读取结构化语义，以 Change<BR/>Plan 形成统一 EntityChange/Schematics<BR/>候选，校验后经实体提交。提交后实体重读实际文件，由 Host 主动调用 Views。TS<BR/>编辑已接通原文与基准核对、反向转换、候选分析、提交及刷新。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.editing",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    logic_1 -> editing [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">WorkspaceServices.ts 装配编辑；Host.ts 提交业务命令</FONT></TD></TR></TABLE>>,
        likec4_id="82xi1i",
        style=dashed,
        weight=2];
    asset_processing [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">产物校验与切片预览</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">消费具名的候选文件组及其验收要求，交付实际解码和测量结果。九宫格预览按显式参数装配现有<BR/>CanvasDocument 并复用 CPU renderer。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.asset_processing",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    logic_1 -> asset_processing [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">共享工作区处理服务</FONT></TD></TR></TABLE>>,
        likec4_id="1ugzl9q",
        style=dashed,
        weight=2];
    asset_candidates [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工程外字节暂存</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">工作区内唯一暂存职责。保存请求输入及生成输出字节，交付可重读标识。输入与输出分别按各自寿命释放。候选的业务身份、成员关系和有效性由资产任务记录管理。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.asset_candidates",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    logic_1 -> asset_candidates [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">共享工作区暂存服务</FONT></TD></TR></TABLE>>,
        likec4_id="2826ir",
        style=dashed,
        weight=2];
    entities [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第二层：工程实体</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID<BR/>和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity<BR/>是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity<BR/>与 ToolkitEntity 直接继承，TS/HTML 视图经<BR/>ToolkitEntity</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.entities",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    logic_1 -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Host 主动重读实体；WorkspaceServices 读取状态</FONT></TD></TR></TABLE>>,
        likec4_id="1mhoktz",
        style=dashed,
        weight=2];
    asset_generation [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">生成能力与远端执行</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">能力定义输入角色、输出分组和验收语义。工作流绑定选择对应提供者的原生<BR/>graph。Toolkit 侧复用 Node.js、Effect 和<BR/>CanvasKit。生成、处理和打包避免新增 Python 运行时、包、子进程或本地<BR/>ComfyUI。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.asset_generation",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    assets -> asset_generation [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">将生成及评阅委托给能力入口</FONT></TD></TR></TABLE>>,
        likec4_id="1tcl29s",
        style=dashed,
        weight=2];
    assets -> asset_processing [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">交付候选文件组与验收要求，或选定图片与切片参数</FONT></TD></TR></TABLE>>,
        likec4_id="1kzknfx",
        style=dashed,
        weight=2];
    assets -> asset_candidates [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">持有暂存标识并按候选寿命读取与释放</FONT></TD></TR></TABLE>>,
        likec4_id="1pn4b5s",
        style=dashed,
        weight=2];
    editing -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">编辑候选经唯一实体入口提交</FONT></TD></TR></TABLE>>,
        likec4_id="7fr08b",
        style=dashed,
        weight=2];
    asset_generation -> logic_2 [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">注入的公开配置与独立凭据端口</FONT></TD></TR></TABLE>>,
        likec4_id="76m0i1",
        minlen=1,
        style=dashed];
    renderer [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Canvas CPU 渲染引擎</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">结构化<BR/>CanvasDocument、viewport、资源字节与调色板、固定字体、显式时间输入，经<BR/>CanvasKit/Skia CPU surface 输出<BR/>PNG、尺寸、资源指纹与诊断。渲染会话拥有临时布局与图形资源；调用方提供完整输入。</FONT></TD></TR></TABLE>>,
        likec4_id=renderer,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    asset_processing -> renderer [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">复用 Canvas CPU 预览</FONT></TD></TR></TABLE>>,
        likec4_id=o5ozyr,
        minlen=1,
        style=dashed];
}
`;case`assets_components`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=assets_components,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_asset_generation {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>生成能力与远端执行</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.asset_generation",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        entry [group="toolkit.asset_generation",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">生成与评阅调用入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">以明确能力和工作流准备原生执行。生成将输出角色交给能力分组。评阅在明确的评阅工作流中取得观察意见，保持所选候选内容不变。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.asset_generation.entry",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        workflows [group="toolkit.asset_generation",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">生产工作流绑定</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按显式提供者和 workflowId<BR/>选择已验证条目，绑定输入角色、模型节点及输出角色。RunningHub<BR/>用实际模型清单、账户收藏及六个月窗口校核。Comfy Cloud<BR/>核对其托管节点、模型和实际产物。向执行边界交付 graph、上传描述和输出映射。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.asset_generation.workflows",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        transport [group="toolkit.asset_generation",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Comfy 提供者执行边界</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按显式配置调用一个提供者，以 Node fetch、AbortSignal、Effect<BR/>和 Zod 执行该提供者的 HTTP<BR/>协议。交付带提供者身份的远端任务标识、执行及取消事实、具名输出字节流。提供者错误原样进入本次执行结果，选择不会自动切换。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.asset_generation.transport",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        capabilities [group="toolkit.asset_generation",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">能力输入与候选分组</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">定义原图、风格参考或遮罩的输入角色、必需输出、可选候选分组及可声明的质量要求。单张贴图、序列帧和互相依赖的模型文件组各由对应能力确定成员。按工作流交付的输出角色组装并检查完整性，再交给本地校验。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.asset_generation.capabilities",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    subgraph cluster_host {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>工作区 HOST</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.host",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        asset_commands [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Host 资产命令与工程提交协调</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接受确认后在工作区执行，先进入工程编排边界再取得候选消费许可，固定候选内容并走共享<BR/>Editing 提交。统一交付实际提交及视图刷新结果，通过提交标识向候选交付回执。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.host.logic.asset_commands",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    subgraph cluster_assets {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>生成任务与候选选择</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.assets",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        scheduler [group="toolkit.assets",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">生成调度</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接受前接管请求输入字节，接受后由 Host Scope 持有 Fiber。以 Effect<BR/>Semaphore<BR/>限制同时运行的生成任务为四个。调用方中断只结束等待，显式取消停止本地任务并交付已知的远端停止事实。执行结果通过能力合同组装并校验，整批成功后登记候选；失败释放本次未交付产物。状态查询读取任务事实。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.assets.scheduler",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        confirmation [group="toolkit.assets",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">候选确认与保留</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">持有候选消费许可并按其身份固定已校验的整组字节。确认受理时记录工程提交标识，按工程回执归还可用性或消费候选。预览、确认和丢弃协调同一候选寿命，工程给出可重试结果后才可重新接受确认。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.assets.confirmation",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        review [group="toolkit.assets",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">选定候选的只读操作</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按候选身份读取已校验图片。切片预览交付<BR/>PNG，远端视觉评阅交付观察意见。可重做预览或评阅，结果独立于生成任务终态及工程提交。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.assets.review",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        contracts [group="toolkit.assets",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">任务与候选合同</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">taskId 查询一次生成执行。candidateId<BR/>选择一件已经通过校验的候选。候选记录成员角色与暂存标识，整个文件组作为一个选择和导入单位。生成诊断、候选可用性与工程提交回执各自交付。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.assets.contracts",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    subgraph cluster_editing {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>编辑业务</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.editing",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        asset_import [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工程资产导入准备</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">消费已校验的具名文件组、目标工程相对路径和写入意图。按真实 CreatAI<BR/>格式与目录基准准备统一 EntityChange，包含资源、GUID<BR/>和由明确意图要求的引用操作。复用现有实体提交，返回实际重读的资源身份。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.editing.asset_import",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    subgraph cluster_entities {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>第二层：工程实体</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.entities",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        transaction [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">提交与实际重读</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接受 Editing 的唯一 EntityChange<BR/>候选，在实体许可内核对完整基准、写入并重读实际文件。按提交标识保留写入与重读阶段结果。重读失败时保留本次提交的预期效果，在同一实体服务重建后核对实际文件、目录、资源身份和引用，向<BR/>Host 交付实际变化或冲突。原写入结果保持可查询，原候选只应用一次。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.entities.transaction",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    inspection [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">确定性内容校验</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按已分组的成员和要求解码并交付实测信息。图片核对格式、尺寸和 alpha<BR/>像素。音视频和模型组根据发布格式及真实产物选择解码与引用校验能力。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.asset_processing.inspection",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    slice [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Canvas 九宫格预览</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">用候选图片、slicedBorderLB/RT、slicedRectLB/RT<BR/>和目标尺寸装配 CanvasDocument。文档内临时引用绑定实际图片字节。唯一 CPU<BR/>renderer 交付多尺寸 PNG。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.asset_processing.slice",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    inspection -> slice [style=invis];
    storage [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">暂存标识与独立字节流</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">单次消费原始字节流，按暂存标识打开独立读取流。释放指定内容，Host Scope<BR/>结束时回收所属暂存。绝对路径限文件 IO。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.asset_candidates.storage",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    slice -> storage [style=invis];
    entry -> workflows [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">选择并绑定已验证的具体工作流</FONT></TD></TR></TABLE>>,
        likec4_id=gdbsgu,
        style=dashed];
    entry -> transport [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">交付原生执行输入并接收远端输出</FONT></TD></TR></TABLE>>,
        likec4_id=x13st,
        style=dashed,
        weight=3];
    entry -> capabilities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">组装并验证候选成员</FONT></TD></TR></TABLE>>,
        likec4_id="1q0orig",
        style=dashed];
    asset_commands -> confirmation [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">固定候选并交付工程提交回执</FONT></TD></TR></TABLE>>,
        likec4_id="1dg6e1p",
        style=dashed];
    asset_commands -> asset_import [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">由 Host 准备导入并走共享提交</FONT></TD></TR></TABLE>>,
        likec4_id=hy1nsv,
        style=dashed];
    workflows -> capabilities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">核对能力角色与候选合同</FONT></TD></TR></TABLE>>,
        likec4_id="1vnkccc",
        style=dashed];
    runninghub [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">RunningHub 原生 ComfyUI</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">执行已验证的原生 API graph。使用 /proxy 或 /proxy-plus 的<BR/>upload/image、prompt、history 和<BR/>view。公共模型清单仅供核对，账户收藏是独立事实。远端取消以已核实的任务级接口为准。</FONT></TD></TR></TABLE>>,
        likec4_id=runninghub,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    transport -> runninghub [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">原生代理上传、prompt、history、view 与公开模型事实</FONT></TD></TR></TABLE>>,
        likec4_id="1iibm8m",
        minlen=1,
        style=dashed];
    comfy_cloud [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">官方 Comfy Cloud</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">通过官方 Comfy API v2 执行工作流。使用 Bearer 凭据、assets<BR/>上传及下载、jobs 提交及查询。任务级取消以 job 的实际状态为准。</FONT></TD></TR></TABLE>>,
        likec4_id=comfy_cloud,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    transport -> comfy_cloud [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Comfy API v2 的 assets、jobs 与任务级取消</FONT></TD></TR></TABLE>>,
        likec4_id="4xxt3y",
        minlen=1,
        style=dashed];
    scheduler -> contracts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">登记独立的任务和候选事实</FONT></TD></TR></TABLE>>,
        likec4_id="1u46t24",
        minlen=1,
        style=dashed];
    confirmation -> contracts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">按候选标识协调消费及关联工程提交</FONT></TD></TR></TABLE>>,
        likec4_id=ckj1ok,
        style=dashed,
        weight=4];
    review -> contracts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">选择已校验候选</FONT></TD></TR></TABLE>>,
        likec4_id=ehtbpt,
        minlen=1,
        style=dashed];
    asset_import -> transaction [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">复用实体提交、重读及工程恢复</FONT></TD></TR></TABLE>>,
        likec4_id="11s380t",
        minlen=1,
        style=dashed,
        weight=2];
}
`;case`asset_generation_flow`:return`digraph {
  likec4_viewId = "asset_generation_flow";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "logic" [
    likec4_id = "toolkit.mcp.logic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工具合同与 HTTP 接入</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">实现 HTTP 工具合同；请求生命周期受 Host 控制。patch<BR/>匹配只在单次请求内消费原视图文本与顺序编辑，输出完整更新文本后经 Host<BR/>准备候选，不读取或写入工程，不拥有分析、缓存或提交。stdio 原型不属于现役架构。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic_1" [
    likec4_id = "toolkit.host.logic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Host 组合根与受控入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer<BR/>共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由<BR/>Host 主动分派，工程状态经实体层读取。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "scheduler" [
    likec4_id = "toolkit.assets.scheduler";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">生成调度</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接受前接管请求输入字节，接受后由 Host Scope 持有 Fiber。以 Effect<BR/>Semaphore<BR/>限制同时运行的生成任务为四个。调用方中断只结束等待，显式取消停止本地任务并交付已知的远端停止事实。执行结果通过能力合同组装并校验，整批成功后登记候选；失败释放本次未交付产物。状态查询读取任务事实。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "storage" [
    likec4_id = "toolkit.asset_candidates.storage";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">暂存标识与独立字节流</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">单次消费原始字节流，按暂存标识打开独立读取流。释放指定内容，Host Scope<BR/>结束时回收所属暂存。绝对路径限文件 IO。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "entry" [
    likec4_id = "toolkit.asset_generation.entry";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">生成与评阅调用入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">以明确能力和工作流准备原生执行。生成将输出角色交给能力分组。评阅在明确的评阅工作流中取得观察意见，保持所选候选内容不变。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "workflows" [
    likec4_id = "toolkit.asset_generation.workflows";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">生产工作流绑定</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按显式提供者和 workflowId<BR/>选择已验证条目，绑定输入角色、模型节点及输出角色。RunningHub<BR/>用实际模型清单、账户收藏及六个月窗口校核。Comfy Cloud<BR/>核对其托管节点、模型和实际产物。向执行边界交付 graph、上传描述和输出映射。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "transport" [
    likec4_id = "toolkit.asset_generation.transport";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Comfy 提供者执行边界</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按显式配置调用一个提供者，以 Node fetch、AbortSignal、Effect<BR/>和 Zod 执行该提供者的 HTTP<BR/>协议。交付带提供者身份的远端任务标识、执行及取消事实、具名输出字节流。提供者错误原样进入本次执行结果，选择不会自动切换。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "capabilities" [
    likec4_id = "toolkit.asset_generation.capabilities";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">能力输入与候选分组</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">定义原图、风格参考或遮罩的输入角色、必需输出、可选候选分组及可声明的质量要求。单张贴图、序列帧和互相依赖的模型文件组各由对应能力确定成员。按工作流交付的输出角色组装并检查完整性，再交给本地校验。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "inspection" [
    likec4_id = "toolkit.asset_processing.inspection";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">确定性内容校验</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按已分组的成员和要求解码并交付实测信息。图片核对格式、尺寸和 alpha<BR/>像素。音视频和模型组根据发布格式及真实产物选择解码与引用校验能力。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "contracts" [
    likec4_id = "toolkit.assets.contracts";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">任务与候选合同</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">taskId 查询一次生成执行。candidateId<BR/>选择一件已经通过校验的候选。候选记录成员角色与暂存标识，整个文件组作为一个选择和导入单位。生成诊断、候选可用性与工程提交回执各自交付。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic" -> "logic_1" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">具名请求、输入角色与本次质量要求</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic_1" -> "scheduler" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">提交给工作区任务</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "scheduler" -> "storage" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">接管请求输入流</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic_1" -> "scheduler" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">接受后立即返回 taskId</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "scheduler" -> "entry" [
    likec4_id = "step-05";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">取得执行许可后交付工作区持有的输入</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "entry" -> "workflows" [
    likec4_id = "step-06";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">匹配能力、输入角色及模型节点</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "entry" -> "workflows" [
    likec4_id = "step-07";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>6</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">原生 graph、上传描述、输出映射</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "entry" -> "transport" [
    likec4_id = "step-08";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>7</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">执行具体 graph</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "entry" -> "transport" [
    likec4_id = "step-09";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>8</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">由选定提供者返回远端任务标识、执行事实与具名输出字节流</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "entry" -> "capabilities" [
    likec4_id = "step-10";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>9</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">按输出角色组装完整候选文件组</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "scheduler" -> "entry" [
    likec4_id = "step-11";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>10</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">有明确角色的候选组、验收要求和远端执行事实</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "scheduler" -> "storage" [
    likec4_id = "step-12";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>11</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">暂存各成员字节</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "scheduler" -> "inspection" [
    likec4_id = "step-13";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>12</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">暂存提供的独立读取流、角色与要求</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "scheduler" -> "inspection" [
    likec4_id = "step-14";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>13</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">实测校验结果</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "scheduler" -> "contracts" [
    likec4_id = "step-15";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>14</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">全批通过后登记候选标识及成员</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic_1" -> "scheduler" [
    likec4_id = "step-16";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>15</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">按 taskId 查询实际状态或已登记候选</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "logic_1" [
    likec4_id = "step-17";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>16</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">候选清单及已校验图片内容</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
}`;case`asset_confirmation_flow`:return`digraph {
  likec4_viewId = "asset_confirmation_flow";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "logic" [
    likec4_id = "toolkit.mcp.logic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工具合同与 HTTP 接入</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">实现 HTTP 工具合同；请求生命周期受 Host 控制。patch<BR/>匹配只在单次请求内消费原视图文本与顺序编辑，输出完整更新文本后经 Host<BR/>准备候选，不读取或写入工程，不拥有分析、缓存或提交。stdio 原型不属于现役架构。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "asset_commands" [
    likec4_id = "toolkit.host.logic.asset_commands";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Host 资产命令与工程提交协调</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接受确认后在工作区执行，先进入工程编排边界再取得候选消费许可，固定候选内容并走共享<BR/>Editing 提交。统一交付实际提交及视图刷新结果，通过提交标识向候选交付回执。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "confirmation" [
    likec4_id = "toolkit.assets.confirmation";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">候选确认与保留</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">持有候选消费许可并按其身份固定已校验的整组字节。确认受理时记录工程提交标识，按工程回执归还可用性或消费候选。预览、确认和丢弃协调同一候选寿命，工程给出可重试结果后才可重新接受确认。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "asset_import" [
    likec4_id = "toolkit.editing.asset_import";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工程资产导入准备</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">消费已校验的具名文件组、目标工程相对路径和写入意图。按真实 CreatAI<BR/>格式与目录基准准备统一 EntityChange，包含资源、GUID<BR/>和由明确意图要求的引用操作。复用现有实体提交，返回实际重读的资源身份。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "transaction" [
    likec4_id = "toolkit.entities.transaction";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">提交与实际重读</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接受 Editing 的唯一 EntityChange<BR/>候选，在实体许可内核对完整基准、写入并重读实际文件。按提交标识保留写入与重读阶段结果。重读失败时保留本次提交的预期效果，在同一实体服务重建后核对实际文件、目录、资源身份和引用，向<BR/>Host 交付实际变化或冲突。原写入结果保持可查询，原候选只应用一次。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "view_service" [
    likec4_id = "toolkit.view_service";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第三层：视图关联与交付</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context<BR/>与基准，经共享转换交付视图。files 在启动时对照已有 TS<BR/>产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory<BR/>按需读取。缓存归转换服务，源数据与派生数据隔离。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic" -> "asset_commands" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">候选标识、目标工程相对路径及写入意图</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "asset_commands" -> "confirmation" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">在工作区编排边界内固定候选，取得具名文件组</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "asset_commands" -> "asset_import" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">按工程格式准备统一 EntityChange</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "asset_import" -> "transaction" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">复核基准、写入和实际重读</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "asset_commands" -> "transaction" [
    likec4_id = "step-05";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">提交标识、写入及重读阶段结果和实际变化</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "asset_commands" -> "view_service" [
    likec4_id = "step-06";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">用同次成功重读的变化刷新视图</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "asset_commands" -> "confirmation" [
    likec4_id = "step-07";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>6</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">交付提交回执，成功后消费候选</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "asset_commands" [
    likec4_id = "step-08";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>7</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">交付实际 GUID、资源相对路径与阶段结果</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
}`;case`asset_cancel_flow`:return`digraph {
  likec4_viewId = "asset_cancel_flow";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "logic" [
    likec4_id = "toolkit.host.logic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Host 组合根与受控入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer<BR/>共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由<BR/>Host 主动分派，工程状态经实体层读取。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "scheduler" [
    likec4_id = "toolkit.assets.scheduler";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">生成调度</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接受前接管请求输入字节，接受后由 Host Scope 持有 Fiber。以 Effect<BR/>Semaphore<BR/>限制同时运行的生成任务为四个。调用方中断只结束等待，显式取消停止本地任务并交付已知的远端停止事实。执行结果通过能力合同组装并校验，整批成功后登记候选；失败释放本次未交付产物。状态查询读取任务事实。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "transport" [
    likec4_id = "toolkit.asset_generation.transport";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Comfy 提供者执行边界</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按显式配置调用一个提供者，以 Node fetch、AbortSignal、Effect<BR/>和 Zod 执行该提供者的 HTTP<BR/>协议。交付带提供者身份的远端任务标识、执行及取消事实、具名输出字节流。提供者错误原样进入本次执行结果，选择不会自动切换。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "storage" [
    likec4_id = "toolkit.asset_candidates.storage";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">暂存标识与独立字节流</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">单次消费原始字节流，按暂存标识打开独立读取流。释放指定内容，Host Scope<BR/>结束时回收所属暂存。绝对路径限文件 IO。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "confirmation" [
    likec4_id = "toolkit.assets.confirmation";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">候选确认与保留</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">持有候选消费许可并按其身份固定已校验的整组字节。确认受理时记录工程提交标识，按工程回执归还可用性或消费候选。预览、确认和丢弃协调同一候选寿命，工程给出可重试结果后才可重新接受确认。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic" -> "scheduler" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">显式取消生成，或关闭 Host Scope</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "scheduler" -> "transport" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">停止本地执行，返回已核实的远端停止事实</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "scheduler" -> "storage" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">释放上传输入与未交付产物</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "confirmation" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">明确丢弃候选</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "storage" -> "confirmation" [
    likec4_id = "step-05";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">取得消费许可后释放候选所属字节</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
}`;case`asset_review_flow`:return`digraph {
  likec4_viewId = "asset_review_flow";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "logic" [
    likec4_id = "toolkit.mcp.logic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工具合同与 HTTP 接入</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">实现 HTTP 工具合同；请求生命周期受 Host 控制。patch<BR/>匹配只在单次请求内消费原视图文本与顺序编辑，输出完整更新文本后经 Host<BR/>准备候选，不读取或写入工程，不拥有分析、缓存或提交。stdio 原型不属于现役架构。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic_1" [
    likec4_id = "toolkit.host.logic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Host 组合根与受控入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer<BR/>共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由<BR/>Host 主动分派，工程状态经实体层读取。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "review" [
    likec4_id = "toolkit.assets.review";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">选定候选的只读操作</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按候选身份读取已校验图片。切片预览交付<BR/>PNG，远端视觉评阅交付观察意见。可重做预览或评阅，结果独立于生成任务终态及工程提交。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "storage" [
    likec4_id = "toolkit.asset_candidates.storage";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">暂存标识与独立字节流</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">单次消费原始字节流，按暂存标识打开独立读取流。释放指定内容，Host Scope<BR/>结束时回收所属暂存。绝对路径限文件 IO。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "slice" [
    likec4_id = "toolkit.asset_processing.slice";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Canvas 九宫格预览</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">用候选图片、slicedBorderLB/RT、slicedRectLB/RT<BR/>和目标尺寸装配 CanvasDocument。文档内临时引用绑定实际图片字节。唯一 CPU<BR/>renderer 交付多尺寸 PNG。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "entry" [
    likec4_id = "renderer.entry";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">唯一渲染入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">CanvasRenderer 接收完整输入，驱动校验、布局、绘制与 PNG<BR/>编码，同一请求独占并释放会话。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "entry_1" [
    likec4_id = "toolkit.asset_generation.entry";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">生成与评阅调用入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">以明确能力和工作流准备原生执行。生成将输出角色交给能力分组。评阅在明确的评阅工作流中取得观察意见，保持所选候选内容不变。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic" -> "logic_1" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">候选标识、切片尺寸或评阅指令</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic_1" -> "review" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">读取已校验的选定候选</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "review" -> "storage" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">打开本次操作独立字节流</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "review" -> "slice" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">按原生向量及目标尺寸请求 PNG</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "slice" -> "entry" [
    likec4_id = "step-05";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">渲染绑定候选图片的 CanvasDocument</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "review" -> "entry_1" [
    likec4_id = "step-06";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">按明确工作流请求独立的视觉评阅</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "logic_1" [
    likec4_id = "step-07";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>6</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">返回预览 PNG 或评阅意见，供后续明确选择</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
}`;case`asset_reconciliation_flow`:return`digraph {
  likec4_viewId = "asset_reconciliation_flow";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "transaction" [
    likec4_id = "toolkit.entities.transaction";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">提交与实际重读</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接受 Editing 的唯一 EntityChange<BR/>候选，在实体许可内核对完整基准、写入并重读实际文件。按提交标识保留写入与重读阶段结果。重读失败时保留本次提交的预期效果，在同一实体服务重建后核对实际文件、目录、资源身份和引用，向<BR/>Host 交付实际变化或冲突。原写入结果保持可查询，原候选只应用一次。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic" [
    likec4_id = "toolkit.mcp.logic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工具合同与 HTTP 接入</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">实现 HTTP 工具合同；请求生命周期受 Host 控制。patch<BR/>匹配只在单次请求内消费原视图文本与顺序编辑，输出完整更新文本后经 Host<BR/>准备候选，不读取或写入工程，不拥有分析、缓存或提交。stdio 原型不属于现役架构。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "asset_commands" [
    likec4_id = "toolkit.host.logic.asset_commands";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Host 资产命令与工程提交协调</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接受确认后在工作区执行，先进入工程编排边界再取得候选消费许可，固定候选内容并走共享<BR/>Editing 提交。统一交付实际提交及视图刷新结果，通过提交标识向候选交付回执。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "confirmation" [
    likec4_id = "toolkit.assets.confirmation";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">候选确认与保留</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">持有候选消费许可并按其身份固定已校验的整组字节。确认受理时记录工程提交标识，按工程回执归还可用性或消费候选。预览、确认和丢弃协调同一候选寿命，工程给出可重试结果后才可重新接受确认。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "refresh" [
    likec4_id = "toolkit.host.logic.refresh";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">唯一文件变化主动调度</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">在唯一工作区 Scope 消费监听批次，主动调用实体分类与源重读，再把实际结果交给<BR/>Views；按 Views 返回的影响调用具名 Preview<BR/>请求刷新已打开展示。源与派生分类归 Entities，影响计算、files 发布及<BR/>memory 按需交付归 Views，绘制归 Preview/Renderer。Host<BR/>在同一工作区串行编排监听批次、编辑提交、资产确认及业务读取触发的实体重建与派生交付，防止较旧结果覆盖较新结果；展示登记与首次内容读取也在此边界衔接，避免漏掉源变化。已处于该边界的调用不重复获取，实体许可释放后</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "refresh_1" [
    likec4_id = "toolkit.entities.refresh";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">显式重读与基准交付</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接受 Host<BR/>传入的精确路径批次，在与提交共享的单次串行许可内分类源与派生路径、重读源目录并取得同次语义基准，一并交付派生路径及实际更新删除标识；派生目录事件保留目录范围供<BR/>Views 计算受影响产物。重读 IO<BR/>失败后由后续源事件或业务读取触发共享的完整重建，以最后成功发布的逻辑快照与重建结果计算实际变化并交<BR/>Host</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "view_service" [
    likec4_id = "toolkit.view_service";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第三层：视图关联与交付</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context<BR/>与基准，经共享转换交付视图。files 在启动时对照已有 TS<BR/>产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory<BR/>按需读取。缓存归转换服务，源数据与派生数据隔离。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "transaction" -> "asset_commands" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">交付写入事实、重读错误和提交标识</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "asset_commands" -> "confirmation" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">保存提交标识及待恢复回执，保留候选</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "refresh" -> "refresh_1" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">实际文件事件或共享工作区重新读取</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "transaction" -> "refresh_1" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">以重建后的实际文件核对待恢复提交</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "transaction" -> "refresh" [
    likec4_id = "step-05";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">交付实际变更、资源身份或冲突</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "refresh" -> "view_service" [
    likec4_id = "step-06";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">刷新实际变化，单独交付刷新错误</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "asset_commands" -> "confirmation" [
    likec4_id = "step-07";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>6</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">按提交标识交付核对结论，归还可用性或消费候选</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "asset_commands" [
    likec4_id = "step-08";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>7</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">读取已记录的候选和提交结果</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
}`;case`asset_implementation_order`:return`digraph {
  likec4_viewId = "asset_implementation_order";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "scheduler" [
    likec4_id = "toolkit.assets.scheduler";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">生成调度</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接受前接管请求输入字节，接受后由 Host Scope 持有 Fiber。以 Effect<BR/>Semaphore<BR/>限制同时运行的生成任务为四个。调用方中断只结束等待，显式取消停止本地任务并交付已知的远端停止事实。执行结果通过能力合同组装并校验，整批成功后登记候选；失败释放本次未交付产物。状态查询读取任务事实。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "inspection" [
    likec4_id = "toolkit.asset_processing.inspection";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">确定性内容校验</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按已分组的成员和要求解码并交付实测信息。图片核对格式、尺寸和 alpha<BR/>像素。音视频和模型组根据发布格式及真实产物选择解码与引用校验能力。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "review" [
    likec4_id = "toolkit.assets.review";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">选定候选的只读操作</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按候选身份读取已校验图片。切片预览交付<BR/>PNG，远端视觉评阅交付观察意见。可重做预览或评阅，结果独立于生成任务终态及工程提交。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "slice" [
    likec4_id = "toolkit.asset_processing.slice";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Canvas 九宫格预览</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">用候选图片、slicedBorderLB/RT、slicedRectLB/RT<BR/>和目标尺寸装配 CanvasDocument。文档内临时引用绑定实际图片字节。唯一 CPU<BR/>renderer 交付多尺寸 PNG。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "asset_commands" [
    likec4_id = "toolkit.host.logic.asset_commands";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Host 资产命令与工程提交协调</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接受确认后在工作区执行，先进入工程编排边界再取得候选消费许可，固定候选内容并走共享<BR/>Editing 提交。统一交付实际提交及视图刷新结果，通过提交标识向候选交付回执。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "transaction" [
    likec4_id = "toolkit.entities.transaction";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">提交与实际重读</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接受 Editing 的唯一 EntityChange<BR/>候选，在实体许可内核对完整基准、写入并重读实际文件。按提交标识保留写入与重读阶段结果。重读失败时保留本次提交的预期效果，在同一实体服务重建后核对实际文件、目录、资源身份和引用，向<BR/>Host 交付实际变化或冲突。原写入结果保持可查询，原候选只应用一次。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "entry" [
    likec4_id = "toolkit.asset_generation.entry";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">生成与评阅调用入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">以明确能力和工作流准备原生执行。生成将输出角色交给能力分组。评阅在明确的评阅工作流中取得观察意见，保持所选候选内容不变。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "transport" [
    likec4_id = "toolkit.asset_generation.transport";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Comfy 提供者执行边界</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按显式配置调用一个提供者，以 Node fetch、AbortSignal、Effect<BR/>和 Zod 执行该提供者的 HTTP<BR/>协议。交付带提供者身份的远端任务标识、执行及取消事实、具名输出字节流。提供者错误原样进入本次执行结果，选择不会自动切换。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "capabilities" [
    likec4_id = "toolkit.asset_generation.capabilities";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">能力输入与候选分组</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">定义原图、风格参考或遮罩的输入角色、必需输出、可选候选分组及可声明的质量要求。单张贴图、序列帧和互相依赖的模型文件组各由对应能力确定成员。按工作流交付的输出角色组装并检查完整性，再交给本地校验。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "scheduler" -> "inspection" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">1a · 用已知 PNG 定下候选文件合同，验证流式暂存、解码、尺寸及<BR/>alpha</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "review" -> "slice" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">1b · 用同一候选验证多尺寸九宫格像素</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "asset_commands" -> "transaction" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">1c · 验证显式确认、实际 GUID、Canvas 引用和重读失败后只写一次</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "entry" -> "transport" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">2a · 任一提供者可先交付真实 UI<BR/>贴图。新增提供者独立验证工作流、节点、模型和产物</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "scheduler" -> "asset_commands" [
    likec4_id = "step-05";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">2b ·<BR/>验证显式选择、四并发、按提供者报告取消事实、释放和生成到引用。验收后按已验证能力注册<BR/>MCP。Toolkit 交付复用现有 Node.js 运行时</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "scheduler" -> "capabilities" [
    likec4_id = "step-06";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">3 · 按各自真实工作流、校验与 CreatAI<BR/>发布合同逐项接入图像编辑、视频或帧组、音乐、音效、图生 3D 和视觉评阅</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
}`;case`asset_runninghub_execution`:return`digraph {
  likec4_viewId = "asset_runninghub_execution";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "entry" [
    likec4_id = "toolkit.asset_generation.entry";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">生成与评阅调用入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">以明确能力和工作流准备原生执行。生成将输出角色交给能力分组。评阅在明确的评阅工作流中取得观察意见，保持所选候选内容不变。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "transport" [
    likec4_id = "toolkit.asset_generation.transport";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Comfy 提供者执行边界</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按显式配置调用一个提供者，以 Node fetch、AbortSignal、Effect<BR/>和 Zod 执行该提供者的 HTTP<BR/>协议。交付带提供者身份的远端任务标识、执行及取消事实、具名输出字节流。提供者错误原样进入本次执行结果，选择不会自动切换。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "runninghub" [
    likec4_id = "runninghub";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">RunningHub 原生 ComfyUI</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">执行已验证的原生 API graph。使用 /proxy 或 /proxy-plus 的<BR/>upload/image、prompt、history 和<BR/>view。公共模型清单仅供核对，账户收藏是独立事实。远端取消以已核实的任务级接口为准。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "entry" -> "transport" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">显式选择 RunningHub 和对应已验证的 API graph</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "transport" -> "runninghub" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">upload/image → prompt → history → view</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "transport" -> "runninghub" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">promptId、执行事实与具名节点输出</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
}`;case`asset_comfy_cloud_execution`:return`digraph {
  likec4_viewId = "asset_comfy_cloud_execution";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "entry" [
    likec4_id = "toolkit.asset_generation.entry";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">生成与评阅调用入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">以明确能力和工作流准备原生执行。生成将输出角色交给能力分组。评阅在明确的评阅工作流中取得观察意见，保持所选候选内容不变。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "transport" [
    likec4_id = "toolkit.asset_generation.transport";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Comfy 提供者执行边界</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按显式配置调用一个提供者，以 Node fetch、AbortSignal、Effect<BR/>和 Zod 执行该提供者的 HTTP<BR/>协议。交付带提供者身份的远端任务标识、执行及取消事实、具名输出字节流。提供者错误原样进入本次执行结果，选择不会自动切换。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "comfy_cloud" [
    likec4_id = "comfy_cloud";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">官方 Comfy Cloud</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">通过官方 Comfy API v2 执行工作流。使用 Bearer 凭据、assets<BR/>上传及下载、jobs 提交及查询。任务级取消以 job 的实际状态为准。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "entry" -> "transport" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">显式选择 Comfy Cloud 和对应已验证的 API graph</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "transport" -> "comfy_cloud" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">上传 assets、提交 jobs、按 job ID 查询并下载输出</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "transport" -> "comfy_cloud" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">job ID、实际状态、具名输出与内容链接</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
}`;case`canvas_render`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=canvas_render,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    entry [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">唯一渲染入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">CanvasRenderer 接收完整输入，驱动校验、布局、绘制与 PNG<BR/>编码，同一请求独占并释放会话。</FONT></TD></TR></TABLE>>,
        likec4_id="renderer.entry",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    nodes [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">节点能力调度</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按节点类型固定顺序调用能力；不持有 DOM。</FONT></TD></TR></TABLE>>,
        likec4_id="renderer.nodes",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    entry -> nodes [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">能力调度</FONT></TD></TR></TABLE>>,
        likec4_id="15y49t9",
        style=dashed];
    layout [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">确定性布局计算</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按校验后的节点专属字段与固定字体度量计算矩形、裁剪与文本行；布局树携带对应节点身份及有效值，供节点绘制和子节点布局使用，结果只存在当前渲染会话。</FONT></TD></TR></TABLE>>,
        likec4_id="renderer.layout",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    entry -> layout [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">布局阶段</FONT></TD></TR></TABLE>>,
        likec4_id="12amepw",
        style=dashed];
    dom_schema [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">文档输入校验</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">严格校验结构化文档，按唯一映射表提取与节点身份和顺序对应的节点专属 Option<BR/>Schema，供同次布局及绘制消费；保留原文档，不将投影写回持久化字段。</FONT></TD></TR></TABLE>>,
        likec4_id="renderer.dom_schema",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    entry -> dom_schema [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">文档校验</FONT></TD></TR></TABLE>>,
        likec4_id="6rtspi",
        style=dashed];
    state [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">渲染会话与资源结算</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">CpuRenderSession<BR/>登记资源、收束加载和释放、保留失败原因并输出诊断；显式时间保证确定性。</FONT></TD></TR></TABLE>>,
        likec4_id="renderer.state",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    entry -> state [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">独占会话与资源结算</FONT></TD></TR></TABLE>>,
        likec4_id="160650p",
        style=dashed];
    contracts [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">CanvasDocument 与渲染合同</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">持久化 Fields、节点类型、布局与文本结果、完整输入及 PNG<BR/>输出合同；资源按文档引用标识绑定字节，工程相对路径显式可选以支持未入库候选。PNG<BR/>同次携带节点索引链、名称、类型及 viewport<BR/>四角供树形视图和选中高亮使用，不承担解析或绘制。</FONT></TD></TR></TABLE>>,
        likec4_id="renderer.contracts",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    entry -> contracts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">唯一入口输入输出</FONT></TD></TR></TABLE>>,
        likec4_id=duify7,
        style=dashed];
    features [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">节点绘制特性</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按节点类型与固定能力顺序编排矩形、文本、滚动内容和 Spine<BR/>网格绘制；图片、九宫格与渐变合成委托 images，共用同次布局和 CPU 会话。</FONT></TD></TR></TABLE>>,
        likec4_id="renderer.features",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    nodes -> features [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">递归顺序由调度拥有，节点投影由特性拥有</FONT></TD></TR></TABLE>>,
        likec4_id="1w13ke6",
        style=dashed];
    nodes -> layout [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">消费确定布局节点</FONT></TD></TR></TABLE>>,
        likec4_id=o36xdv,
        style=dashed];
    nodes -> state [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">共享同次绘制会话</FONT></TD></TR></TABLE>>,
        likec4_id="6y0oem",
        style=dashed];
    images [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">图片合成</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">资源字节解码、九宫格、渐变与颜色乘法；使用 CPU 图形后端。</FONT></TD></TR></TABLE>>,
        likec4_id="renderer.images",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    features -> images [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">复用节点投影输入和同次会话合同</FONT></TD></TR></TABLE>>,
        likec4_id=tauteh,
        style=dashed];
    images -> layout [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">消费同一布局结果</FONT></TD></TR></TABLE>>,
        likec4_id="1gnn92c",
        style=dashed];
    images -> state [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">使用会话拥有的资源</FONT></TD></TR></TABLE>>,
        likec4_id=a01hzd,
        style=dashed];
    layout -> dom_schema [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">消费同次校验后的节点字段与身份</FONT></TD></TR></TABLE>>,
        likec4_id="16vnct4",
        style=dashed];
    fields [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">特性有效值</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">唯一字段默认值与启用白名单，不修改持久化输入。</FONT></TD></TR></TABLE>>,
        likec4_id="renderer.fields",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    layout -> fields [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">持有节点有效值的唯一布局结果</FONT></TD></TR></TABLE>>,
        likec4_id="9kkpep",
        style=dashed];
    values [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">富文本解析</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">只解析原版富文本方言；持久化字段、枚举、颜色与 GUID 使用 Canvas<BR/>领域合同，不复制转换层解析器。</FONT></TD></TR></TABLE>>,
        likec4_id="renderer.values",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    layout -> values [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">持有解析后的同次文本段</FONT></TD></TR></TABLE>>,
        likec4_id="1y3eiqw",
        style=dashed];
    layout -> state [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">读取同次会话的固定字体</FONT></TD></TR></TABLE>>,
        likec4_id=yh82zr,
        style=dashed];
    layout -> contracts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">交付唯一布局结果</FONT></TD></TR></TABLE>>,
        likec4_id="1mt06i9",
        style=dashed];
    schema [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">结构化节点 Schema</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">声明结构化 Canvas 节点的确定类型字段；HTML/XML<BR/>解析归纯转换，本节点不执行解析或绘制。</FONT></TD></TR></TABLE>>,
        likec4_id="renderer.schema",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    dom_schema -> schema [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">提取节点专属字段</FONT></TD></TR></TABLE>>,
        likec4_id="1f66237",
        style=dashed];
    fields -> schema [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">消费唯一节点 Schema</FONT></TD></TR></TABLE>>,
        likec4_id=tclqga,
        style=dashed];
    fields -> contracts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">消费节点类型白名单</FONT></TD></TR></TABLE>>,
        likec4_id="10lcm4a",
        style=dashed];
    values -> contracts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">产生具名文本段</FONT></TD></TR></TABLE>>,
        likec4_id="25q783",
        style=dashed];
    raster [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">CPU 光栅化与 PNG 编码</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">CanvasKit WASM/Skia 软件 surface<BR/>承担字体度量、文字、路径、位图与网格，禁用 GPU。</FONT></TD></TR></TABLE>>,
        likec4_id="renderer.raster",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    state -> raster [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">会话拥有独占软件 surface</FONT></TD></TR></TABLE>>,
        likec4_id="1yxnz2",
        style=dashed];
    state -> contracts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">会话与资源状态</FONT></TD></TR></TABLE>>,
        likec4_id=i96xss,
        style=dashed];
    schema -> contracts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">文档节点类型</FONT></TD></TR></TABLE>>,
        likec4_id="189d00q",
        style=dashed];
    raster -> contracts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">像素与 PNG 结果</FONT></TD></TR></TABLE>>,
        likec4_id=ss6xjc,
        style=dashed];
}
`;case`pi_session_start`:return`digraph {
  likec4_viewId = "pi_session_start";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "pi_agent" [
    likec4_id = "pi_agent";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Pi 官方运行时</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">外部 Pi v1.0.0，官方提交<BR/>a13d35a742c6ef8462812a28fbe1d8c8b7431c32。拥有会话、扩展事件、MCP<BR/>客户端、工具取消与文本和图片交付；Toolkit 不建立第二 Agent 会话。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic" [
    likec4_id = "toolkit.pi_plugin.logic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">扩展生命周期与接入</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">扩展工厂只注册 flags 和事件；session_start 从 ctx.cwd<BR/>建立专属 memory Host 和 HTTP 服务，再向 Pi 登记 MCP<BR/>endpoint；连接由 Pi 管理。session_shutdown 先注销 MCP<BR/>登记，再关闭 HTTP，最后关闭 Host。new/resume/fork/reload<BR/>使用同一开始结束合同，不从会话历史重建工程状态。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic_1" [
    likec4_id = "toolkit.config.logic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">只读配置来源</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">提供统一只读 ConfigSource、ToolkitConfig 和资产凭据端口。VS<BR/>Code 的 WorkspaceConfiguration 适配由<BR/>frontend.plugin 承载，默认值由宿主原生声明，凭据按远端执行边界读取。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic_2" [
    likec4_id = "toolkit.host.logic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Host 组合根与受控入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer<BR/>共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由<BR/>Host 主动分派，工程状态经实体层读取。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic_3" [
    likec4_id = "toolkit.mcp.logic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工具合同与 HTTP 接入</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">实现 HTTP 工具合同；请求生命周期受 Host 控制。patch<BR/>匹配只在单次请求内消费原视图文本与顺序编辑，输出完整更新文本后经 Host<BR/>准备候选，不读取或写入工程，不拥有分析、缓存或提交。stdio 原型不属于现役架构。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "view_service" [
    likec4_id = "toolkit.view_service";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第三层：视图关联与交付</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context<BR/>与基准，经共享转换交付视图。files 在启动时对照已有 TS<BR/>产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory<BR/>按需读取。缓存归转换服务，源数据与派生数据隔离。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "preview" [
    likec4_id = "toolkit.preview";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Canvas 预览业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接收具名 HTML 视图、viewport、固定字体与显式时间及组合根注入的 CPU<BR/>后端；只读实体资源与调色板，调用唯一 renderer，交付源身份、PNG<BR/>结果和完整读取基准。工作区独立拥有预览缓存，不参与视图刷新或文件写出。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "pi_agent" -> "logic" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">session_start：ctx.cwd 与 flags</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "logic_1" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">读取显式配置</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "logic_2" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">建立 memory Host</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "logic_3" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">启动回环 HTTP，取得 endpoint</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "pi_agent" -> "logic" [
    likec4_id = "step-05";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">registerMcpServer：登记本会话 HTTP<BR/>endpoint；连接与同名覆盖由 Pi 管理</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "pi_agent" -> "logic_3" [
    likec4_id = "step-06";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">具名工具请求与取消信号</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic_2" -> "logic_3" [
    likec4_id = "step-07";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>6</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">受控读取或预览请求</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "logic_2" -> "view_service" [
    likec4_id = "step-08";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>7</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">取得 HTML/XML 具名视图</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic_2" -> "preview" [
    likec4_id = "step-09";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>8</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">视图与完整资源到 PNG</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "pi_agent" -> "logic_3" [
    likec4_id = "step-10";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>9</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">文本、PNG、结构化结果或实际错误</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
}`;case`pi_session_shutdown`:return`digraph {
  likec4_viewId = "pi_session_shutdown";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "pi_agent" [
    likec4_id = "pi_agent";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Pi 官方运行时</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">外部 Pi v1.0.0，官方提交<BR/>a13d35a742c6ef8462812a28fbe1d8c8b7431c32。拥有会话、扩展事件、MCP<BR/>客户端、工具取消与文本和图片交付；Toolkit 不建立第二 Agent 会话。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic" [
    likec4_id = "toolkit.pi_plugin.logic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">扩展生命周期与接入</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">扩展工厂只注册 flags 和事件；session_start 从 ctx.cwd<BR/>建立专属 memory Host 和 HTTP 服务，再向 Pi 登记 MCP<BR/>endpoint；连接由 Pi 管理。session_shutdown 先注销 MCP<BR/>登记，再关闭 HTTP，最后关闭 Host。new/resume/fork/reload<BR/>使用同一开始结束合同，不从会话历史重建工程状态。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic_1" [
    likec4_id = "toolkit.mcp.logic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工具合同与 HTTP 接入</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">实现 HTTP 工具合同；请求生命周期受 Host 控制。patch<BR/>匹配只在单次请求内消费原视图文本与顺序编辑，输出完整更新文本后经 Host<BR/>准备候选，不读取或写入工程，不拥有分析、缓存或提交。stdio 原型不属于现役架构。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic_2" [
    likec4_id = "toolkit.host.logic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Host 组合根与受控入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer<BR/>共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由<BR/>Host 主动分派，工程状态经实体层读取。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "pi_agent" -> "logic" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">session_shutdown</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "pi_agent" -> "logic" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">unregisterMcpServer：结束连接与调用</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "logic" -> "logic_1" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">关闭回环 HTTP</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "logic_2" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">关闭 Scope，取消调用并释放候选</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
}`;case`pi_context`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=pi_context,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_documentation {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>产品规范与参考</B></FONT>>,
            likec4_depth=1,
            likec4_id=documentation,
            likec4_level=0,
            margin=32,
            style=filled
        ];
        manual [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">MechToolkit 发布与开发指南</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">技能与对外指南作为普通文件随本仓库提交维护；不作为 tools 自举输入。可选本地<BR/>reference 资料独立于仓库结构。</FONT></TD></TR></TABLE>>,
            likec4_id="documentation.manual",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    pi_agent [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Pi 官方运行时</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">外部 Pi v1.0.0，官方提交<BR/>a13d35a742c6ef8462812a28fbe1d8c8b7431c32。拥有会话、扩展事件、MCP<BR/>客户端、工具取消与文本和图片交付；Toolkit 不建立第二 Agent 会话。</FONT></TD></TR></TABLE>>,
        likec4_id=pi_agent,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    toolkit [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Toolkit TypeScript 产品</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">拥有工程 Host、实体与业务服务及接入合同；前端与渲染器按声明边界消费。</FONT></TD></TR></TABLE>>,
        likec4_id=toolkit,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    pi_agent -> toolkit [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">官方扩展加载、会话事件、MCP 连接与结果交付</FONT></TD></TR></TABLE>>,
        likec4_id=voc1gb,
        minlen=0,
        style=dashed,
        weight=2];
    toolkit -> manual [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">同树版本的 MechToolkit Skill</FONT></TD></TR></TABLE>>,
        likec4_id="5oxgde",
        minlen=1,
        style=dashed];
}
`;case`pi_integration`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=pi_integration,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_pi_plugin {
        graph [color="#1c3979",
            fillcolor="#1a468d",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>PI 官方扩展适配（搁置）</B></FONT>>,
            likec4_depth=2,
            likec4_id="toolkit.pi_plugin",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        subgraph cluster_logic {
            graph [color="#1b3d88",
                fillcolor="#194b9e",
                label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>扩展生命周期与接入</B></FONT>>,
                likec4_depth=1,
                likec4_id="toolkit.pi_plugin.logic",
                likec4_level=1,
                margin=40,
                style=filled
            ];
            registration [group="toolkit.pi_plugin.logic",
                height=2.5,
                label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">扩展工厂与 flags</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">默认导出扩展工厂调用 PiExtension.register；通过<BR/>registerFlag/getFlag 读取必填 toolkit-mcp-port（整数<BR/>1..65535）和显式 toolkit-assets-config<BR/>文件输入。资产配置缺失以 Option 表达未启用；不补另一份默认值。工厂不打开<BR/>socket、监听或工程。</FONT></TD></TR></TABLE>>,
                likec4_id="toolkit.pi_plugin.logic.registration",
                likec4_level=2,
                margin="0.223,0.223",
                width=4.445];
            lifecycle [group="toolkit.pi_plugin.logic",
                height=2.5,
                label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">会话拥有的工作区资源</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">输入 session_start 的新 ctx.cwd、只读配置、注入 logger<BR/>与官方 ExtensionAPI；open 按 Host→HTTP→MCP<BR/>注册建立资源，session_shutdown 按注销 MCP→关闭 HTTP→关闭<BR/>Host<BR/>释放，启动失败逆序释放已取得资源。可取消的前置切换和分叉事件不关闭当前资源；实际替换及</FONT></TD></TR></TABLE>>,
                likec4_id="toolkit.pi_plugin.logic.lifecycle",
                likec4_level=2,
                margin="0.223,0.223",
                width=4.445];
            context [group="toolkit.pi_plugin.logic",
                height=2.5,
                label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Skills 与结果上下文</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">resources_discover 提供同树版本的 MechToolkit<BR/>Skill；tool_call/tool_result<BR/>只关联官方调用标识、结果和取消，不维护工具 schema<BR/>或第二任务状态。会话记录仅保存交付内容与任务标识，跨会话标识不能复活已关闭 Host<BR/>的任务。</FONT></TD></TR></TABLE>>,
                likec4_id="toolkit.pi_plugin.logic.context",
                likec4_level=2,
                margin="0.223,0.223",
                width=4.445];
        }
    }
    subgraph cluster_mcp {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>MCP 协议接入</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.mcp",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        logic [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工具合同与 HTTP 接入</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">实现 HTTP 工具合同；请求生命周期受 Host 控制。patch<BR/>匹配只在单次请求内消费原视图文本与顺序编辑，输出完整更新文本后经 Host<BR/>准备候选，不读取或写入工程，不拥有分析、缓存或提交。stdio 原型不属于现役架构。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.mcp.logic",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    subgraph cluster_host {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>工作区 HOST</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.host",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        logic_1 [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Host 组合根与受控入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer<BR/>共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由<BR/>Host 主动分派，工程状态经实体层读取。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.host.logic",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    pi [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Pi 只读参数归一化</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">PiConfigSource 从扩展传入的 flags 与显式配置输入产生<BR/>ToolkitConfig；当前 read 失败。具体资产配置与凭据来源在入口确定，不读取<BR/>VS Code、不消费环境变量，不创建或同步配置。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.config.logic.pi",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    registration -> lifecycle [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">声明会话唯一工作区资源</FONT></TD></TR></TABLE>>,
        likec4_id="1lvrtot",
        style=dashed,
        weight=4];
    registration -> context [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">绑定官方上下文输入</FONT></TD></TR></TABLE>>,
        likec4_id="1a5bflw",
        style=dashed];
    logic -> logic_1 [arrowhead=normal,
        likec4_id="3c9uus",
        style=dashed,
        weight=2];
    lifecycle -> logic_1 [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">绑定唯一 Host 生命周期合同</FONT></TD></TR></TABLE>>,
        likec4_id="6xps0t",
        style=dashed];
    context -> logic [arrowhead=normal,
        likec4_id="1lsz3jv",
        ltail=cluster_logic,
        style=dashed,
        xlabel=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">启动回环 HTTP，交由 Pi 官方 MCP 客户端消费</FONT></TD></TR></TABLE>>];
    invocations [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">调用记录与取消</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Host 单侧提交具名开始和结束事件；本服务仅拥有同一工作区 Scope<BR/>的调用标识、时间、结果状态与诊断记录，主动交付只读记录。业务执行及取消归 Host 原生<BR/>Scope，记录不接收回调或完整请求响应，不建立第二执行器；关闭释放记录。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.invocations",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    logic_1 -> invocations [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">外部请求登记结果与取消；状态刷新只读取</FONT></TD></TR></TABLE>>,
        likec4_id="1umz6pl",
        minlen=1,
        style=dashed,
        weight=3];
}
`;case`pi_components`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=pi_components,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    registration [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">扩展工厂与 flags</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">默认导出扩展工厂调用 PiExtension.register；通过<BR/>registerFlag/getFlag 读取必填 toolkit-mcp-port（整数<BR/>1..65535）和显式 toolkit-assets-config<BR/>文件输入。资产配置缺失以 Option 表达未启用；不补另一份默认值。工厂不打开<BR/>socket、监听或工程。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.pi_plugin.logic.registration",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    lifecycle [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">会话拥有的工作区资源</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">输入 session_start 的新 ctx.cwd、只读配置、注入 logger<BR/>与官方 ExtensionAPI；open 按 Host→HTTP→MCP<BR/>注册建立资源，session_shutdown 按注销 MCP→关闭 HTTP→关闭<BR/>Host<BR/>释放，启动失败逆序释放已取得资源。可取消的前置切换和分叉事件不关闭当前资源；实际替换及</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.pi_plugin.logic.lifecycle",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    registration -> lifecycle [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">声明会话唯一工作区资源</FONT></TD></TR></TABLE>>,
        likec4_id="1lvrtot",
        minlen=1,
        style=dashed];
    context [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Skills 与结果上下文</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">resources_discover 提供同树版本的 MechToolkit<BR/>Skill；tool_call/tool_result<BR/>只关联官方调用标识、结果和取消，不维护工具 schema<BR/>或第二任务状态。会话记录仅保存交付内容与任务标识，跨会话标识不能复活已关闭 Host<BR/>的任务。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.pi_plugin.logic.context",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    registration -> context [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">绑定官方上下文输入</FONT></TD></TR></TABLE>>,
        likec4_id="1a5bflw",
        minlen=1,
        style=dashed];
}
`;case`change_plan`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=change_plan,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_canvas {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>CANVAS 四向转换</B></FONT>>,
            likec4_depth=1,
            likec4_id="pure.canvas",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        logic [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">四向格式转换</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">以 Canvas 节点为中心的纯计算。Base64 是原版旧数据兼容格式。</FONT></TD></TR></TABLE>>,
            likec4_id="pure.canvas.logic",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    change_plan [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">变更计划纯计算</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">视图编辑、重命名、脚本与 Canvas<BR/>导入导出的无状态纯计算计划。单次同步调用消费同次逻辑快照、完整读取基准、原分析及具名格式编辑、重构意图或实体操作请求，输出既有强类型操作集合、诊断和实际依赖基准。Editing<BR/>调用 Entities 物化内存候选，Entities<BR/>从候选及未改变依赖准备语义输入，Editing<BR/>调用既有纯分析校验候选的受影响绑定后交付；候选不替换工作区快照或写工程。Entities</FONT></TD></TR></TABLE>>,
        likec4_id="pure.change_plan",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    device_context [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">全局变量、零件元数据与零件上下文</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">承载调用方提供的变量、元数据和脚本关联；不现场查询工程。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.script.context.device_context",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    change_plan -> device_context [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">复用有序脚本清单的格式读取</FONT></TD></TR></TABLE>>,
        likec4_id="1pe2rh0",
        style=dashed];
    analysis [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">纯符号表与调用图</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">基于实体快照、第一层 LocalAst<BR/>和显式平台语义生成零件方法符号表和调用图；平台输入由同一 SDK 文档提供，不消费第二层<BR/>Context 或转换依据</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.analysis",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    change_plan -> analysis [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">只读符号表与调用图</FONT></TD></TR></TABLE>>,
        likec4_id="8j3odq",
        style=dashed,
        weight=3];
    change_plan -> logic [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">复用 Canvas 二进制与内联转换</FONT></TD></TR></TABLE>>,
        likec4_id="1x6ne88",
        minlen=1,
        style=dashed,
        weight=4];
    local_ast [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">局部 AST</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">承载局部脚本语句与源码布局；不保存跨工程身份或进程缓存。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.script.ast.local_ast",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    change_plan -> local_ast [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">按语义修改变量、脚本及 Canvas 调用</FONT></TD></TR></TABLE>>,
        likec4_id="1utb9fl",
        style=dashed];
    logic_1 [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工程设置、路径、GUID 与权威逻辑实体</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">解析工程设置、路径、GUID 与逻辑实体合同；输入由调用方提供，不读取工程。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.project_model.logic",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    change_plan -> logic_1 [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">复用实体快照与统一操作合同</FONT></TD></TR></TABLE>>,
        likec4_id="1wpfvy1",
        style=dashed,
        weight=2];
    device_context -> local_ast [arrowhead=normal,
        likec4_id="4lxv4v",
        style=dashed,
        weight=3];
    device_context -> logic_1 [arrowhead=normal,
        likec4_id="1n712sn",
        style=dashed,
        weight=2];
    analysis -> local_ast [arrowhead=normal,
        likec4_id="18grj51",
        style=dashed,
        weight=3];
    analysis -> logic_1 [arrowhead=normal,
        likec4_id=eyajml,
        style=dashed,
        weight=3];
    local_ast -> logic_1 [arrowhead=normal,
        likec4_id="27186q",
        style=dashed,
        weight=2];
}
`;case`frontend_canvas_display`:return`digraph {
  likec4_viewId = "frontend_canvas_display";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "plugin" [
    likec4_id = "frontend.plugin";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">VSCode 宿主与 Effect 组合根</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">绑定原生配置、webview 与同一 Host<BR/>生命周期；组件经具名入口获取和关闭，调用方以 try/finally<BR/>持有资源；请求接受具名输入与 AbortSignal，不接收跨模块业务回调。Canvas<BR/>预览沿用 Host 的 Views、实体资源与唯一 CPU renderer，只展示<BR/>PNG 和文本，不独立读取或监听工程文件；领域能力交给 Host。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic" [
    likec4_id = "toolkit.host.logic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Host 组合根与受控入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer<BR/>共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由<BR/>Host 主动分派，工程状态经实体层读取。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "view_service" [
    likec4_id = "toolkit.view_service";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第三层：视图关联与交付</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context<BR/>与基准，经共享转换交付视图。files 在启动时对照已有 TS<BR/>产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory<BR/>按需读取。缓存归转换服务，源数据与派生数据隔离。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "preview" [
    likec4_id = "toolkit.preview";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Canvas 预览业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接收具名 HTML 视图、viewport、固定字体与显式时间及组合根注入的 CPU<BR/>后端；只读实体资源与调色板，调用唯一 renderer，交付源身份、PNG<BR/>结果和完整读取基准。工作区独立拥有预览缓存，不参与视图刷新或文件写出。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "entities" [
    likec4_id = "toolkit.entities";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第二层：工程实体</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID<BR/>和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity<BR/>是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity<BR/>与 ToolkitEntity 直接继承，TS/HTML 视图经<BR/>ToolkitEntity</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "renderer" [
    likec4_id = "renderer";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Canvas CPU 渲染引擎</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">结构化<BR/>CanvasDocument、viewport、资源字节与调色板、固定字体、显式时间输入，经<BR/>CanvasKit/Skia CPU surface 输出<BR/>PNG、尺寸、资源指纹与诊断。渲染会话拥有临时布局与图形资源；调用方提供完整输入。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "plugin" -> "logic" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">文档定位源身份；同一 Host.openPreview，面板持有<BR/>take/close 资源</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "view_service" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">读取具名 HTML/XML 与完整来源基准</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "preview" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">同一 viewport、字体、显式时间与唯一 CPU 后端</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "preview" -> "entities" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">读取本次实际引用资源及 revision</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "preview" -> "renderer" [
    likec4_id = "step-05";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">共用 CPU 渲染，交付 PNG 与最终基准</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "view_service" [
    likec4_id = "step-06";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">工程变化的同次影响驱动已有展示；前端只消费产物</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
}`;case`initial_read`:return`digraph {
  likec4_viewId = "initial_read";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "logic" [
    likec4_id = "toolkit.host.logic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Host 组合根与受控入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer<BR/>共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由<BR/>Host 主动分派，工程状态经实体层读取。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "files" [
    likec4_id = "toolkit.files";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第一层：文件管理与监听</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">持有唯一工程根并提供原始字节、实际元数据、目录枚举及四类文件变更原语；实体层唯一编排工程业务<BR/>IO。仅有一份工作区 Effect Cache 管理有界字节内容，键为含 revision<BR/>的 FileMetadata；Chokidar 提供实际变化目录批次；Host 在工作区<BR/>Scope 内装配并单一消费监听，文件层不解析实体或驱动上层业务。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "entities" [
    likec4_id = "toolkit.entities";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第二层：工程实体</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID<BR/>和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity<BR/>是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity<BR/>与 ToolkitEntity 直接继承，TS/HTML 视图经<BR/>ToolkitEntity</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "semantic" [
    likec4_id = "toolkit.semantic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">语义装配</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">由实体层单侧调用的无状态纯装配：SdkDocument 按导出的版本化 JSON<BR/>校验原始签名、参数及枚举成员显示名、Notes<BR/>和零件类型。SemanticAssembly<BR/>消费同次工程逻辑快照、符号及调用分析和平台数据，输出完整零件 Context<BR/>和转换依据。复用既有身份、Context</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "view_service" [
    likec4_id = "toolkit.view_service";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第三层：视图关联与交付</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context<BR/>与基准，经共享转换交付视图。files 在启动时对照已有 TS<BR/>产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory<BR/>按需读取。缓存归转换服务，源数据与派生数据隔离。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "ts" [
    likec4_id = "toolkit.conversion.ts";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">零件与 TS 视图双向转换</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">内部零件实体与 TS 视图双向转换，消费完整 Context<BR/>和显式语义依据，以同次打印状态交付正文、位置映射与独立索引声明。共享 Canvas<BR/>服务完成内联双向转换。工作区 Scope 按零件路径持有官方 AST<BR/>与片段状态，视图层统一驱动更新、删除与释放</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "html" [
    likec4_id = "toolkit.conversion.html";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">独立 Canvas 与 HTML 视图双向转换</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">工作区 Layer 取得共享 CanvasConversion，无状态组合独立<BR/>Canvas 实体与视图相对路径，复用既有片段转换及固定文档壳交付完整 HTML/XML<BR/>视图；反向读取当前文本并保持原实体身份、来源及完整基准。Views<BR/>唯一调度交付与持久化；缓存、资源读取和 Scope 由共享服务拥有，PNG 由<BR/>Preview/Renderer 独立交付。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "preview" [
    likec4_id = "toolkit.preview";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Canvas 预览业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接收具名 HTML 视图、viewport、固定字体与显式时间及组合根注入的 CPU<BR/>后端；只读实体资源与调色板，调用唯一 renderer，交付源身份、PNG<BR/>结果和完整读取基准。工作区独立拥有预览缓存，不参与视图刷新或文件写出。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic" -> "files" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">建立监听并等待 ready；期间实际变化保持登记</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "entities" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">首次完整装配与确定读取基准；后续批次复用同一实体服务按变化目录重读</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "entities" -> "semantic" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">按快照装配完整 Context 与转换依据</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "view_service" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">按模式交付具名视图</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "view_service" -> "ts" [
    likec4_id = "step-05";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">零件到 TS 视图</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "view_service" -> "html" [
    likec4_id = "step-06";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">Canvas 到 HTML/XML 视图</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "entities" [
    likec4_id = "step-07";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>6</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">files：枚举现存派生路径；memory 跳过</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "view_service" [
    likec4_id = "step-08";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>7</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">files：按完整源声明计算发布和删除；解析失败保留未确定范围，路径冲突交付诊断</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "preview" [
    likec4_id = "step-09";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>8</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">files Canvas：以固定视口、字体和时间渲染同次视图</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "view_service" [
    likec4_id = "step-10";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>9</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">files Canvas：交回同次 PNG 与实际依赖，装配展示壳</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "entities" -> "view_service" [
    likec4_id = "step-11";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>10</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">files：执行派生发布和删除；期间监听变化仍由 Host 批次处理</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
}`;case`diagnostics_read`:return`digraph {
  likec4_viewId = "diagnostics_read";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "logic" [
    likec4_id = "toolkit.host.logic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Host 组合根与受控入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer<BR/>共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由<BR/>Host 主动分派，工程状态经实体层读取。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "diagnostics" [
    likec4_id = "toolkit.diagnostics";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">诊断业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按受控入口读取实体与同次分析，执行脚本和调用图 Lint。read_lint<BR/>同时交付工具链 tsconfig 的原生 TypeScript 编译诊断，由 Host<BR/>持有编译程序。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "entities" [
    likec4_id = "toolkit.entities";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第二层：工程实体</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID<BR/>和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity<BR/>是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity<BR/>与 ToolkitEntity 直接继承，TS/HTML 视图经<BR/>ToolkitEntity</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic_1" [
    likec4_id = "toolkit.analysis.logic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">纯分析计算</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">消费实体快照、第一层 LocalAst<BR/>及显式平台核心类型、方法签名和回调规则，生成零件级符号表、调用边与未解析诊断；平台数据由实体读取时从宿主提供的<BR/>SDK 文档准备，不读取文件、不持有状态</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "lint" [
    likec4_id = "toolkit.lint";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">脚本静态检查纯计算</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">消费同次结构化输入；ScriptLint 按方法绑定检查 LocalAst 与完整<BR/>Context，CallGraphLint<BR/>每次对完整分析执行一次跨方法检查，共用具名诊断合同。规则不读取工程、不重新解析或构建调用图、不持有诊断状态。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic" -> "diagnostics" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">inspect：明确基准与请求</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "diagnostics" -> "entities" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">主动读取确定快照</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "diagnostics" -> "logic_1" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">复用同次实体读取已计算的符号与调用关系</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "diagnostics" -> "lint" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">按绑定执行 ScriptLint，再对同一完整图执行一次<BR/>CallGraphLint；交付具名诊断</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
}`;case`preview_read`:return`digraph {
  likec4_viewId = "preview_read";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "logic" [
    likec4_id = "toolkit.host.logic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Host 组合根与受控入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer<BR/>共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由<BR/>Host 主动分派，工程状态经实体层读取。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "view_service" [
    likec4_id = "toolkit.view_service";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第三层：视图关联与交付</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context<BR/>与基准，经共享转换交付视图。files 在启动时对照已有 TS<BR/>产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory<BR/>按需读取。缓存归转换服务，源数据与派生数据隔离。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "preview" [
    likec4_id = "toolkit.preview";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Canvas 预览业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接收具名 HTML 视图、viewport、固定字体与显式时间及组合根注入的 CPU<BR/>后端；只读实体资源与调色板，调用唯一 renderer，交付源身份、PNG<BR/>结果和完整读取基准。工作区独立拥有预览缓存，不参与视图刷新或文件写出。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "entities" [
    likec4_id = "toolkit.entities";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第二层：工程实体</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID<BR/>和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity<BR/>是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity<BR/>与 ToolkitEntity 直接继承，TS/HTML 视图经<BR/>ToolkitEntity</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "renderer" [
    likec4_id = "renderer";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Canvas CPU 渲染引擎</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">结构化<BR/>CanvasDocument、viewport、资源字节与调色板、固定字体、显式时间输入，经<BR/>CanvasKit/Skia CPU surface 输出<BR/>PNG、尺寸、资源指纹与诊断。渲染会话拥有临时布局与图形资源；调用方提供完整输入。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic" -> "view_service" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">读取具名 HTML/XML 视图</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "preview" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">交付结构化 Canvas 与明确渲染输入</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "preview" -> "entities" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">按实际基准读取资源</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "preview" -> "renderer" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">进程内 CPU 渲染并返回 PNG 与诊断</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
}`;case`source_refresh`:return`digraph {
  likec4_viewId = "source_refresh";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "logic" [
    likec4_id = "toolkit.host.logic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Host 组合根与受控入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer<BR/>共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由<BR/>Host 主动分派，工程状态经实体层读取。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "files" [
    likec4_id = "toolkit.files";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第一层：文件管理与监听</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">持有唯一工程根并提供原始字节、实际元数据、目录枚举及四类文件变更原语；实体层唯一编排工程业务<BR/>IO。仅有一份工作区 Effect Cache 管理有界字节内容，键为含 revision<BR/>的 FileMetadata；Chokidar 提供实际变化目录批次；Host 在工作区<BR/>Scope 内装配并单一消费监听，文件层不解析实体或驱动上层业务。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "entities" [
    likec4_id = "toolkit.entities";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第二层：工程实体</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID<BR/>和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity<BR/>是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity<BR/>与 ToolkitEntity 直接继承，TS/HTML 视图经<BR/>ToolkitEntity</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "view_service" [
    likec4_id = "toolkit.view_service";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第三层：视图关联与交付</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context<BR/>与基准，经共享转换交付视图。files 在启动时对照已有 TS<BR/>产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory<BR/>按需读取。缓存归转换服务，源数据与派生数据隔离。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "ts" [
    likec4_id = "toolkit.conversion.ts";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">零件与 TS 视图双向转换</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">内部零件实体与 TS 视图双向转换，消费完整 Context<BR/>和显式语义依据，以同次打印状态交付正文、位置映射与独立索引声明。共享 Canvas<BR/>服务完成内联双向转换。工作区 Scope 按零件路径持有官方 AST<BR/>与片段状态，视图层统一驱动更新、删除与释放</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "html" [
    likec4_id = "toolkit.conversion.html";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">独立 Canvas 与 HTML 视图双向转换</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">工作区 Layer 取得共享 CanvasConversion，无状态组合独立<BR/>Canvas 实体与视图相对路径，复用既有片段转换及固定文档壳交付完整 HTML/XML<BR/>视图；反向读取当前文本并保持原实体身份、来源及完整基准。Views<BR/>唯一调度交付与持久化；缓存、资源读取和 Scope 由共享服务拥有，PNG 由<BR/>Preview/Renderer 独立交付。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "preview" [
    likec4_id = "toolkit.preview";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Canvas 预览业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接收具名 HTML 视图、viewport、固定字体与显式时间及组合根注入的 CPU<BR/>后端；只读实体资源与调色板，调用唯一 renderer，交付源身份、PNG<BR/>结果和完整读取基准。工作区独立拥有预览缓存，不参与视图刷新或文件写出。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic" -> "files" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">take：取得精确变化路径</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "entities" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">批次刷新：单次许可内分类、重读并取得同次完整语义基准，交付派生路径及更新删除标识</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "view_service" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">refresh：交付实际变化、基准和展示依赖，取得受影响视图及展示</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "entities" -> "view_service" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">读取格式实体与实际资源</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "view_service" -> "ts" [
    likec4_id = "step-05";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">更新或删除 TS 派生结果</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "view_service" -> "html" [
    likec4_id = "step-06";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">更新或删除 HTML 派生结果</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "preview" [
    likec4_id = "step-07";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>6</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">files Canvas：以固定视口、字体和时间渲染同次视图，取得 PNG<BR/>与实际依赖</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "view_service" [
    likec4_id = "step-08";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>7</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">files Canvas：交回 PNG 与依赖，装配 HTML 展示壳</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "entities" -> "view_service" [
    likec4_id = "step-09";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>8</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">files：发布或删除派生内容；TS 正文与索引同批交付</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "logic" -> "preview" [
    likec4_id = "step-10";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>9</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">按实际影响刷新已打开的展示；memory 仅按展示请求生成视图</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
}`;case`commit_refresh`:return`digraph {
  likec4_viewId = "commit_refresh";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "logic" [
    likec4_id = "toolkit.host.logic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Host 组合根与受控入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer<BR/>共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由<BR/>Host 主动分派，工程状态经实体层读取。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "editing" [
    likec4_id = "toolkit.editing";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">编辑业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">读取视图原文或快速重构意图与完整基准，按输入反向转换或读取结构化语义，以 Change<BR/>Plan 形成统一 EntityChange/Schematics<BR/>候选，校验后经实体提交。提交后实体重读实际文件，由 Host 主动调用 Views。TS<BR/>编辑已接通原文与基准核对、反向转换、候选分析、提交及刷新。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "entities" [
    likec4_id = "toolkit.entities";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第二层：工程实体</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID<BR/>和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity<BR/>是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity<BR/>与 ToolkitEntity 直接继承，TS/HTML 视图经<BR/>ToolkitEntity</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "files" [
    likec4_id = "toolkit.files";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第一层：文件管理与监听</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">持有唯一工程根并提供原始字节、实际元数据、目录枚举及四类文件变更原语；实体层唯一编排工程业务<BR/>IO。仅有一份工作区 Effect Cache 管理有界字节内容，键为含 revision<BR/>的 FileMetadata；Chokidar 提供实际变化目录批次；Host 在工作区<BR/>Scope 内装配并单一消费监听，文件层不解析实体或驱动上层业务。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "view_service" [
    likec4_id = "toolkit.view_service";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第三层：视图关联与交付</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context<BR/>与基准，经共享转换交付视图。files 在启动时对照已有 TS<BR/>产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory<BR/>按需读取。缓存归转换服务，源数据与派生数据隔离。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic" -> "editing" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">提交明确候选与原读取基准</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "editing" -> "entities" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">commit：核对基准并提交</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "entities" -> "files" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">实际 IO；成功或失败均重读磁盘事实</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "editing" -> "entities" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">交付同次实际重读结果及写入或重读错误</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "logic" -> "editing" [
    likec4_id = "step-05";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">交付实际变化与错误；重读失败时不生成变化集合</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "logic" -> "view_service" [
    likec4_id = "step-06";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">重读成功时按实际变化刷新，包括写入失败或请求中断后的收尾</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
}`;case`refactor_prepare`:return`digraph {
  likec4_viewId = "refactor_prepare";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "logic" [
    likec4_id = "toolkit.host.logic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Host 组合根与受控入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer<BR/>共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由<BR/>Host 主动分派，工程状态经实体层读取。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "editing" [
    likec4_id = "toolkit.editing";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">编辑业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">读取视图原文或快速重构意图与完整基准，按输入反向转换或读取结构化语义，以 Change<BR/>Plan 形成统一 EntityChange/Schematics<BR/>候选，校验后经实体提交。提交后实体重读实际文件，由 Host 主动调用 Views。TS<BR/>编辑已接通原文与基准核对、反向转换、候选分析、提交及刷新。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "entities" [
    likec4_id = "toolkit.entities";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第二层：工程实体</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID<BR/>和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity<BR/>是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity<BR/>与 ToolkitEntity 直接继承，TS/HTML 视图经<BR/>ToolkitEntity</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "change_plan" [
    likec4_id = "pure.change_plan";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">变更计划纯计算</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">视图编辑、重命名、脚本与 Canvas<BR/>导入导出的无状态纯计算计划。单次同步调用消费同次逻辑快照、完整读取基准、原分析及具名格式编辑、重构意图或实体操作请求，输出既有强类型操作集合、诊断和实际依赖基准。Editing<BR/>调用 Entities 物化内存候选，Entities<BR/>从候选及未改变依赖准备语义输入，Editing<BR/>调用既有纯分析校验候选的受影响绑定后交付；候选不替换工作区快照或写工程。Entities</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic_1" [
    likec4_id = "toolkit.analysis.logic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">纯分析计算</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">消费实体快照、第一层 LocalAst<BR/>及显式平台核心类型、方法签名和回调规则，生成零件级符号表、调用边与未解析诊断；平台数据由实体读取时从宿主提供的<BR/>SDK 文档准备，不读取文件、不持有状态</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic" -> "editing" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">refactor：目标与原读取基准</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "editing" -> "entities" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">读取目标、关联实体与完整语义基准</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "editing" -> "change_plan" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">同次快照、分析与 RefactorChangePlanRequest</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "editing" -> "entities" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">物化统一 EntityChange，从候选及未改变依赖准备语义输入，零写入</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "editing" -> "logic_1" [
    likec4_id = "step-05";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">分析候选语义并校验受影响绑定，提交复用 commit</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
}`;case`workspace_close`:return`digraph {
  likec4_viewId = "workspace_close";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "logic" [
    likec4_id = "toolkit.host.logic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Host 组合根与受控入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer<BR/>共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由<BR/>Host 主动分派，工程状态经实体层读取。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "invocations" [
    likec4_id = "toolkit.invocations";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">调用记录与取消</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Host 单侧提交具名开始和结束事件；本服务仅拥有同一工作区 Scope<BR/>的调用标识、时间、结果状态与诊断记录，主动交付只读记录。业务执行及取消归 Host 原生<BR/>Scope，记录不接收回调或完整请求响应，不建立第二执行器；关闭释放记录。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "view_service" [
    likec4_id = "toolkit.view_service";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第三层：视图关联与交付</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context<BR/>与基准，经共享转换交付视图。files 在启动时对照已有 TS<BR/>产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory<BR/>按需读取。缓存归转换服务，源数据与派生数据隔离。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "entities" [
    likec4_id = "toolkit.entities";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第二层：工程实体</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID<BR/>和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity<BR/>是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity<BR/>与 ToolkitEntity 直接继承，TS/HTML 视图经<BR/>ToolkitEntity</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "files" [
    likec4_id = "toolkit.files";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第一层：文件管理与监听</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">持有唯一工程根并提供原始字节、实际元数据、目录枚举及四类文件变更原语；实体层唯一编排工程业务<BR/>IO。仅有一份工作区 Effect Cache 管理有界字节内容，键为含 revision<BR/>的 FileMetadata；Chokidar 提供实际变化目录批次；Host 在工作区<BR/>Scope 内装配并单一消费监听，文件层不解析实体或驱动上层业务。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic" -> "invocations" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">结束调用与取消等待</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "view_service" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">释放派生关联与转换资源</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "entities" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">释放文件派生快照</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "files" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">关闭唯一监听与 IO Scope</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
}`;case`workspace_lifecycle`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=workspace_lifecycle,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_host {
        graph [color="#1c3979",
            fillcolor="#1a468d",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>工作区 HOST</B></FONT>>,
            likec4_depth=2,
            likec4_id="toolkit.host",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        subgraph cluster_logic {
            graph [color="#1b3d88",
                fillcolor="#194b9e",
                label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>HOST 组合根与受控入口</B></FONT>>,
                likec4_depth=1,
                likec4_id="toolkit.host.logic",
                likec4_level=1,
                margin=40,
                style=filled
            ];
            asset_commands [height=2.5,
                label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Host 资产命令与工程提交协调</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接受确认后在工作区执行，先进入工程编排边界再取得候选消费许可，固定候选内容并走共享<BR/>Editing 提交。统一交付实际提交及视图刷新结果，通过提交标识向候选交付回执。</FONT></TD></TR></TABLE>>,
                likec4_id="toolkit.host.logic.asset_commands",
                likec4_level=2,
                margin="0.223,0.223",
                width=4.445];
            lifecycle [group="toolkit.host.logic",
                height=2.5,
                label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">唯一工作区生命周期</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Host.open 建立工作区 Scope 和唯一配置输入；Host.close<BR/>取消调用并释放实体、监听和转换缓存。</FONT></TD></TR></TABLE>>,
                likec4_id="toolkit.host.logic.lifecycle",
                likec4_level=2,
                margin="0.223,0.223",
                width=4.445];
            refresh [group="toolkit.host.logic",
                height=2.5,
                label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">唯一文件变化主动调度</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">在唯一工作区 Scope 消费监听批次，主动调用实体分类与源重读，再把实际结果交给<BR/>Views；按 Views 返回的影响调用具名 Preview<BR/>请求刷新已打开展示。源与派生分类归 Entities，影响计算、files 发布及<BR/>memory 按需交付归 Views，绘制归 Preview/Renderer。Host<BR/>在同一工作区串行编排监听批次、编辑提交、资产确认及业务读取触发的实体重建与派生交付，防止较旧结果覆盖较新结果；展示登记与首次内容读取也在此边界衔接，避免漏掉源变化。已处于该边界的调用不重复获取，实体许可释放后</FONT></TD></TR></TABLE>>,
                likec4_id="toolkit.host.logic.refresh",
                likec4_level=2,
                margin="0.223,0.223",
                width=4.445];
            composition [group="toolkit.host.logic",
                height=2.5,
                label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">服务组合根</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">装配唯一 files 与 watcher，等待监听 ready 后创建<BR/>entities，再装配 conversion、views 与业务；所有业务入口通过同一<BR/>Host。组合根拥有服务生命周期，不执行转换或编辑算法。</FONT></TD></TR></TABLE>>,
                likec4_id="toolkit.host.logic.composition",
                likec4_level=2,
                margin="0.223,0.223",
                width=4.445];
        }
    }
    subgraph cluster_entities {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>第二层：工程实体</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.entities",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        script_sources [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">脚本来源批量读取</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">在同一实体许可和逻辑快照下读取选定的内联与仓库来源；复用 BeScript 解析器交付<BR/>AST 及原字节。交付前统一复核正文、清单和伴生身份修订。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.entities.script_sources",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        assembly [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">逻辑来源与单次归属装配</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">LogicalEntitySources 按格式声明读取来源；EntityAssembly<BR/>私有拥有同次实体、诊断和归属集合，通过实体目录声明登记父级并生成最终快照，查询仅交付只读集合，不跨快照保留状态。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.entities.assembly",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        refresh_1 [group="toolkit.entities",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">显式重读与基准交付</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接受 Host<BR/>传入的精确路径批次，在与提交共享的单次串行许可内分类源与派生路径、重读源目录并取得同次语义基准，一并交付派生路径及实际更新删除标识；派生目录事件保留目录范围供<BR/>Views 计算受影响产物。重读 IO<BR/>失败后由后续源事件或业务读取触发共享的完整重建，以最后成功发布的逻辑快照与重建结果计算实际变化并交<BR/>Host</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.entities.refresh",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        transaction [group="toolkit.entities",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">提交与实际重读</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接受 Editing 的唯一 EntityChange<BR/>候选，在实体许可内核对完整基准、写入并重读实际文件。按提交标识保留写入与重读阶段结果。重读失败时保留本次提交的预期效果，在同一实体服务重建后核对实际文件、目录、资源身份和引用，向<BR/>Host 交付实际变化或冲突。原写入结果保持可查询，原候选只应用一次。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.entities.transaction",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        state [group="toolkit.entities",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">文件派生实体快照</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">工程文件是唯一权威；MST 持有文件派生快照和不可变逻辑快照，提供快照替换、读取及<BR/>GUID<BR/>身份查询。重读、语义装配、完整基准读取与派生文件发布由实体服务编排，不进入状态容器。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.entities.state",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    subgraph cluster_view_service {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>第三层：视图关联与交付</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.view_service",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        refresh_2 [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">唯一派生刷新</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Host 提供同次实体基准、源更新删除、派生路径及各展示登记的实际依赖。Views<BR/>调用共享转换并返回派生视图、删除路径和受影响的展示登记。files 的 Canvas<BR/>HTML 发布前交付具名视图给 Host，Host 以固定 1080×2160、时间 0<BR/>和组合根字体及后端调用 Preview，再将同次 PNG 交回 Views<BR/>嵌入展示壳并经实体发布或纠偏。Views 维护成功发布的 Canvas</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.view_service.refresh",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    asset_commands -> script_sources [style=invis];
    lifecycle -> refresh [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">启动工作区 Scope 内的单一监听消费</FONT></TD></TR></TABLE>>,
        likec4_id="1iu9g4h",
        style=dashed,
        weight=4];
    lifecycle -> composition [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">建立与释放同一工作区服务</FONT></TD></TR></TABLE>>,
        likec4_id="1bjtvus",
        style=dashed];
    files [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第一层：文件管理与监听</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">持有唯一工程根并提供原始字节、实际元数据、目录枚举及四类文件变更原语；实体层唯一编排工程业务<BR/>IO。仅有一份工作区 Effect Cache 管理有界字节内容，键为含 revision<BR/>的 FileMetadata；Chokidar 提供实际变化目录批次；Host 在工作区<BR/>Scope 内装配并单一消费监听，文件层不解析实体或驱动上层业务。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.files",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    script_sources -> assembly [style=invis];
    invocations [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">调用记录与取消</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Host 单侧提交具名开始和结束事件；本服务仅拥有同一工作区 Scope<BR/>的调用标识、时间、结果状态与诊断记录，主动交付只读记录。业务执行及取消归 Host 原生<BR/>Scope，记录不接收回调或完整请求响应，不建立第二执行器；关闭释放记录。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.invocations",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    refresh -> composition [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">读取同一工作区共享实例</FONT></TD></TR></TABLE>>,
        likec4_id="1ey1zj",
        style=dashed,
        weight=4];
    refresh -> refresh_1 [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">交付精确变化路径，接收源重读及派生分类结果</FONT></TD></TR></TABLE>>,
        likec4_id="1gumydz",
        style=dashed];
    refresh -> refresh_2 [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">把同次实体重读和展示依赖交给 Views，消费派生视图及预览影响</FONT></TD></TR></TABLE>>,
        likec4_id=r40yg5,
        minlen=1,
        style=dashed];
    composition -> files [arrowhead=normal,
        likec4_id="1dck7kv",
        ltail=cluster_logic,
        minlen=1,
        style=dashed,
        xlabel=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Host 装配并单一消费文件变化；工程业务 IO 归实体</FONT></TD></TR></TABLE>>];
    composition -> invocations [arrowhead=normal,
        likec4_id="1umz6pl",
        ltail=cluster_logic,
        minlen=1,
        style=dashed,
        xlabel=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">外部请求登记结果与取消；状态刷新只读取</FONT></TD></TR></TABLE>>];
    refresh_1 -> transaction [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">重建后核对待恢复提交的预期效果</FONT></TD></TR></TABLE>>,
        likec4_id=rm8l5f,
        style=dashed,
        weight=4];
    refresh_1 -> state [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">比较实际重读前后的逻辑实体事实</FONT></TD></TR></TABLE>>,
        likec4_id=fitk5c,
        style=dashed,
        weight=4];
    transaction -> state [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">提交收尾重读实际文件并更新快照或错误结果</FONT></TD></TR></TABLE>>,
        likec4_id="16nlpdl",
        style=dashed];
}
`;case`read_flow`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=read_flow,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_conversion {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>仅缓存状态的转换服务</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.conversion",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        ts [group="toolkit.conversion",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">零件与 TS 视图双向转换</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">内部零件实体与 TS 视图双向转换，消费完整 Context<BR/>和显式语义依据，以同次打印状态交付正文、位置映射与独立索引声明。共享 Canvas<BR/>服务完成内联双向转换。工作区 Scope 按零件路径持有官方 AST<BR/>与片段状态，视图层统一驱动更新、删除与释放</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.conversion.ts",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        html [group="toolkit.conversion",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">独立 Canvas 与 HTML 视图双向转换</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">工作区 Layer 取得共享 CanvasConversion，无状态组合独立<BR/>Canvas 实体与视图相对路径，复用既有片段转换及固定文档壳交付完整 HTML/XML<BR/>视图；反向读取当前文本并保持原实体身份、来源及完整基准。Views<BR/>唯一调度交付与持久化；缓存、资源读取和 Scope 由共享服务拥有，PNG 由<BR/>Preview/Renderer 独立交付。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.conversion.html",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        canvas [group="toolkit.conversion",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Canvas 与 HTML 片段双向转换</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Canvas 实体、Base64 与 Hjson 和 HTML<BR/>片段六向互转；资源读取经实体层，唯一原生 Effect Cache 归工作区<BR/>Scope，按方向、输入和实际资源指纹失效</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.conversion.canvas",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    subgraph cluster_analysis {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>纯符号表与调用图</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.analysis",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        logic [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">纯分析计算</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">消费实体快照、第一层 LocalAst<BR/>及显式平台核心类型、方法签名和回调规则，生成零件级符号表、调用边与未解析诊断；平台数据由实体读取时从宿主提供的<BR/>SDK 文档准备，不读取文件、不持有状态</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.analysis.logic",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    language [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">语言查询业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">输入工程相对文档标识、文本版本、完整基准与取消信号，按查询种类接收位置或文档范围；读取同次实体、分析和诊断，交付定义、引用、悬停、诊断、文档链接、符号及语义<BR/>token。文档来源与方法绑定分别确定；共享源码查询保留全部实际引用作用域，零件视图使用对应绑定。结果携带文档版本和实际依赖，源定位与生成视图坐标按真实映射交付；LSP<BR/>接入层只转换标准消息。实体层拥有工程状态，查询结果不产生第二状态树。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.language",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    view_service [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第三层：视图关联与交付</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context<BR/>与基准，经共享转换交付视图。files 在启动时对照已有 TS<BR/>产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory<BR/>按需读取。缓存归转换服务，源数据与派生数据隔离。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.view_service",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    language -> view_service [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">读取 TS 派生坐标</FONT></TD></TR></TABLE>>,
        likec4_id=p6203b,
        style=dashed,
        weight=2];
    diagnostics [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">诊断业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按受控入口读取实体与同次分析，执行脚本和调用图 Lint。read_lint<BR/>同时交付工具链 tsconfig 的原生 TypeScript 编译诊断，由 Host<BR/>持有编译程序。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.diagnostics",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    language -> diagnostics [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">共享诊断服务和唯一结果类型</FONT></TD></TR></TABLE>>,
        likec4_id=yzkur0,
        style=dashed,
        weight=2];
    lint [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">脚本静态检查纯计算</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">消费同次结构化输入；ScriptLint 按方法绑定检查 LocalAst 与完整<BR/>Context，CallGraphLint<BR/>每次对完整分析执行一次跨方法检查，共用具名诊断合同。规则不读取工程、不重新解析或构建调用图、不持有诊断状态。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.lint",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    language -> lint [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">保留纯检查诊断及来源</FONT></TD></TR></TABLE>>,
        likec4_id="1ymklqf",
        style=dashed,
        weight=2];
    entities [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第二层：工程实体</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID<BR/>和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity<BR/>是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity<BR/>与 ToolkitEntity 直接继承，TS/HTML 视图经<BR/>ToolkitEntity</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.entities",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    language -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">共享实体服务与完整读取基准</FONT></TD></TR></TABLE>>,
        likec4_id="1d5a4hx",
        style=dashed,
        weight=2];
    language -> logic [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">读取同次分析的绑定与调用关系</FONT></TD></TR></TABLE>>,
        likec4_id=mnjv62,
        style=dashed];
    view_service -> ts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">视图唯一驱动转换与缓存释放</FONT></TD></TR></TABLE>>,
        likec4_id="15l4i38",
        style=dashed];
    view_service -> html [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">从具名 Canvas 实体提供 HTML 视图</FONT></TD></TR></TABLE>>,
        likec4_id="15cuzzi",
        style=dashed];
    view_service -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">视图主动读取实体；派生结果经实体入口交付</FONT></TD></TR></TABLE>>,
        likec4_id="1v65nko",
        style=dashed,
        weight=2];
    diagnostics -> lint [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">调用纯检查，诊断状态归 Diagnostics</FONT></TD></TR></TABLE>>,
        likec4_id="1qaf7j5",
        style=dashed,
        weight=2];
    diagnostics -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">诊断主动读取实体快照</FONT></TD></TR></TABLE>>,
        likec4_id="1ocmz6r",
        style=dashed,
        weight=2];
    semantic [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">语义装配</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">由实体层单侧调用的无状态纯装配：SdkDocument 按导出的版本化 JSON<BR/>校验原始签名、参数及枚举成员显示名、Notes<BR/>和零件类型。SemanticAssembly<BR/>消费同次工程逻辑快照、符号及调用分析和平台数据，输出完整零件 Context<BR/>和转换依据。复用既有身份、Context</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.semantic",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    diagnostics -> semantic [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">读取已装配的零件上下文</FONT></TD></TR></TABLE>>,
        likec4_id=lovnmc,
        style=dashed,
        weight=2];
    diagnostics -> logic [arrowhead=normal,
        likec4_id="1v9dzho",
        style=dashed];
    lint -> logic [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">分析结果</FONT></TD></TR></TABLE>>,
        likec4_id=lfgfon,
        style=dashed];
    ts -> canvas [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">内部 Canvas 双向转换</FONT></TD></TR></TABLE>>,
        likec4_id=p3hzd1,
        style=dashed,
        weight=2];
    ts -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">转换读取原版零件及基准，具名视图保留源身份，反向结果由原版实体交付</FONT></TD></TR></TABLE>>,
        likec4_id="1vvg3q",
        style=dashed];
    html -> canvas [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">共享片段服务的工作区装配</FONT></TD></TR></TABLE>>,
        likec4_id=lird4v,
        style=dashed,
        weight=2];
    html -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">独立 Canvas 与视图实体</FONT></TD></TR></TABLE>>,
        likec4_id="1mpc4e4",
        style=dashed];
    canvas -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">实体输入与资源依赖</FONT></TD></TR></TABLE>>,
        likec4_id="1454bu1",
        style=dashed];
    files [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第一层：文件管理与监听</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">持有唯一工程根并提供原始字节、实际元数据、目录枚举及四类文件变更原语；实体层唯一编排工程业务<BR/>IO。仅有一份工作区 Effect Cache 管理有界字节内容，键为含 revision<BR/>的 FileMetadata；Chokidar 提供实际变化目录批次；Host 在工作区<BR/>Scope 内装配并单一消费监听，文件层不解析实体或驱动上层业务。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.files",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    entities -> files [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">实体层唯一业务 IO；读取与提交分别授权到文件</FONT></TD></TR></TABLE>>,
        likec4_id=s8mehu,
        minlen=1,
        style=dashed,
        weight=2];
    entities -> semantic [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">快照语义装配</FONT></TD></TR></TABLE>>,
        likec4_id="1qb7q1p",
        style=dashed,
        weight=2];
    entities -> logic [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">从同次快照与脚本 AST 构造符号表及调用图</FONT></TD></TR></TABLE>>,
        likec4_id="1qpfeg5",
        style=dashed];
    semantic -> logic [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">符号表与调用图</FONT></TD></TR></TABLE>>,
        likec4_id=qfckz6,
        style=dashed];
}
`;case`write_flow`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=write_flow,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_conversion {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>仅缓存状态的转换服务</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.conversion",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        ts [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">零件与 TS 视图双向转换</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">内部零件实体与 TS 视图双向转换，消费完整 Context<BR/>和显式语义依据，以同次打印状态交付正文、位置映射与独立索引声明。共享 Canvas<BR/>服务完成内联双向转换。工作区 Scope 按零件路径持有官方 AST<BR/>与片段状态，视图层统一驱动更新、删除与释放</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.conversion.ts",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        html [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">独立 Canvas 与 HTML 视图双向转换</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">工作区 Layer 取得共享 CanvasConversion，无状态组合独立<BR/>Canvas 实体与视图相对路径，复用既有片段转换及固定文档壳交付完整 HTML/XML<BR/>视图；反向读取当前文本并保持原实体身份、来源及完整基准。Views<BR/>唯一调度交付与持久化；缓存、资源读取和 Scope 由共享服务拥有，PNG 由<BR/>Preview/Renderer 独立交付。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.conversion.html",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    subgraph cluster_entities {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>第二层：工程实体</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.entities",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        script_sources [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">脚本来源批量读取</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">在同一实体许可和逻辑快照下读取选定的内联与仓库来源；复用 BeScript 解析器交付<BR/>AST 及原字节。交付前统一复核正文、清单和伴生身份修订。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.entities.script_sources",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        assembly [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">逻辑来源与单次归属装配</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">LogicalEntitySources 按格式声明读取来源；EntityAssembly<BR/>私有拥有同次实体、诊断和归属集合，通过实体目录声明登记父级并生成最终快照，查询仅交付只读集合，不跨快照保留状态。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.entities.assembly",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        refresh [group="toolkit.entities",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">显式重读与基准交付</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接受 Host<BR/>传入的精确路径批次，在与提交共享的单次串行许可内分类源与派生路径、重读源目录并取得同次语义基准，一并交付派生路径及实际更新删除标识；派生目录事件保留目录范围供<BR/>Views 计算受影响产物。重读 IO<BR/>失败后由后续源事件或业务读取触发共享的完整重建，以最后成功发布的逻辑快照与重建结果计算实际变化并交<BR/>Host</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.entities.refresh",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        transaction [group="toolkit.entities",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">提交与实际重读</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接受 Editing 的唯一 EntityChange<BR/>候选，在实体许可内核对完整基准、写入并重读实际文件。按提交标识保留写入与重读阶段结果。重读失败时保留本次提交的预期效果，在同一实体服务重建后核对实际文件、目录、资源身份和引用，向<BR/>Host 交付实际变化或冲突。原写入结果保持可查询，原候选只应用一次。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.entities.transaction",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        state [group="toolkit.entities",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">文件派生实体快照</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">工程文件是唯一权威；MST 持有文件派生快照和不可变逻辑快照，提供快照替换、读取及<BR/>GUID<BR/>身份查询。重读、语义装配、完整基准读取与派生文件发布由实体服务编排，不进入状态容器。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.entities.state",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    subgraph cluster_analysis {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>纯符号表与调用图</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.analysis",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        logic [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">纯分析计算</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">消费实体快照、第一层 LocalAst<BR/>及显式平台核心类型、方法签名和回调规则，生成零件级符号表、调用边与未解析诊断；平台数据由实体读取时从宿主提供的<BR/>SDK 文档准备，不读取文件、不持有状态</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.analysis.logic",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    editing [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">编辑业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">读取视图原文或快速重构意图与完整基准，按输入反向转换或读取结构化语义，以 Change<BR/>Plan 形成统一 EntityChange/Schematics<BR/>候选，校验后经实体提交。提交后实体重读实际文件，由 Host 主动调用 Views。TS<BR/>编辑已接通原文与基准核对、反向转换、候选分析、提交及刷新。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.editing",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    change_plan [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">变更计划纯计算</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">视图编辑、重命名、脚本与 Canvas<BR/>导入导出的无状态纯计算计划。单次同步调用消费同次逻辑快照、完整读取基准、原分析及具名格式编辑、重构意图或实体操作请求，输出既有强类型操作集合、诊断和实际依赖基准。Editing<BR/>调用 Entities 物化内存候选，Entities<BR/>从候选及未改变依赖准备语义输入，Editing<BR/>调用既有纯分析校验候选的受影响绑定后交付；候选不替换工作区快照或写工程。Entities</FONT></TD></TR></TABLE>>,
        likec4_id="pure.change_plan",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    editing -> change_plan [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">统一变更计划与候选</FONT></TD></TR></TABLE>>,
        likec4_id="153fvcw",
        minlen=0,
        style=dashed,
        weight=2];
    editing -> ts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">核对当前视图并复用 fromTs 反向转换</FONT></TD></TR></TABLE>>,
        likec4_id=xann5z,
        minlen=1,
        style=dashed,
        weight=2];
    editing -> html [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">复核独立 Canvas 视图并反向转换编辑后的 HTML</FONT></TD></TR></TABLE>>,
        likec4_id=xljdh9,
        minlen=1,
        style=dashed,
        weight=2];
    editing -> logic [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">核对原始与候选的符号和调用诊断</FONT></TD></TR></TABLE>>,
        likec4_id=qpigtg,
        style=dashed,
        weight=3];
    editing -> transaction [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">复用实体提交、重读及工程恢复</FONT></TD></TR></TABLE>>,
        likec4_id=qd9wgx,
        style=dashed,
        weight=2];
    change_plan -> logic [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">只读符号表与调用图</FONT></TD></TR></TABLE>>,
        likec4_id="9b3nvy",
        style=dashed];
    script_sources -> assembly [style=invis];
    refresh_1 [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">唯一派生刷新</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Host 提供同次实体基准、源更新删除、派生路径及各展示登记的实际依赖。Views<BR/>调用共享转换并返回派生视图、删除路径和受影响的展示登记。files 的 Canvas<BR/>HTML 发布前交付具名视图给 Host，Host 以固定 1080×2160、时间 0<BR/>和组合根字体及后端调用 Preview，再将同次 PNG 交回 Views<BR/>嵌入展示壳并经实体发布或纠偏。Views 维护成功发布的 Canvas</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.view_service.refresh",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    assembly -> refresh_1 [style=invis];
    refresh -> transaction [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">重建后核对待恢复提交的预期效果</FONT></TD></TR></TABLE>>,
        likec4_id=rm8l5f,
        style=dashed,
        weight=2];
    refresh -> state [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">比较实际重读前后的逻辑实体事实</FONT></TD></TR></TABLE>>,
        likec4_id=fitk5c,
        style=dashed];
    files [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第一层：文件管理与监听</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">持有唯一工程根并提供原始字节、实际元数据、目录枚举及四类文件变更原语；实体层唯一编排工程业务<BR/>IO。仅有一份工作区 Effect Cache 管理有界字节内容，键为含 revision<BR/>的 FileMetadata；Chokidar 提供实际变化目录批次；Host 在工作区<BR/>Scope 内装配并单一消费监听，文件层不解析实体或驱动上层业务。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.files",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    transaction -> state [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">提交收尾重读实际文件并更新快照或错误结果</FONT></TD></TR></TABLE>>,
        likec4_id="16nlpdl",
        style=dashed,
        weight=2];
    state -> files [arrowhead=normal,
        likec4_id=s8mehu,
        ltail=cluster_entities,
        minlen=1,
        style=dashed,
        xlabel=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">实体层唯一业务 IO；读取与提交分别授权到文件</FONT></TD></TR></TABLE>>];
}
`;case`preview_flow`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=preview_flow,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_host {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>工作区 HOST</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.host",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        logic [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Host 组合根与受控入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer<BR/>共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由<BR/>Host 主动分派，工程状态经实体层读取。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.host.logic",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    plugin [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">VSCode 宿主与 Effect 组合根</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">绑定原生配置、webview 与同一 Host<BR/>生命周期；组件经具名入口获取和关闭，调用方以 try/finally<BR/>持有资源；请求接受具名输入与 AbortSignal，不接收跨模块业务回调。Canvas<BR/>预览沿用 Host 的 Views、实体资源与唯一 CPU renderer，只展示<BR/>PNG 和文本，不独立读取或监听工程文件；领域能力交给 Host。</FONT></TD></TR></TABLE>>,
        likec4_id="frontend.plugin",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    plugin -> logic [arrowhead=normal,
        likec4_id="7py01v",
        style=dashed];
    preview [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Canvas 预览业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接收具名 HTML 视图、viewport、固定字体与显式时间及组合根注入的 CPU<BR/>后端；只读实体资源与调色板，调用唯一 renderer，交付源身份、PNG<BR/>结果和完整读取基准。工作区独立拥有预览缓存，不参与视图刷新或文件写出。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.preview",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    plugin -> preview [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">组合扩展固定字体与 CPU 后端</FONT></TD></TR></TABLE>>,
        likec4_id=nrk0w9,
        style=dashed,
        weight=2];
    logic -> preview [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">WorkspaceServices.ts 装配预览；Host.ts 提交渲染命令</FONT></TD></TR></TABLE>>,
        likec4_id="1o0krs0",
        style=dashed,
        weight=3];
    entities [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第二层：工程实体</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID<BR/>和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity<BR/>是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity<BR/>与 ToolkitEntity 直接继承，TS/HTML 视图经<BR/>ToolkitEntity</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.entities",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    logic -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Host 主动重读实体；WorkspaceServices 读取状态</FONT></TD></TR></TABLE>>,
        likec4_id="1mhoktz",
        style=dashed,
        weight=3];
    preview -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">预览只读实体资源</FONT></TD></TR></TABLE>>,
        likec4_id="1sllrx9",
        style=dashed,
        weight=3];
    renderer [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Canvas CPU 渲染引擎</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">结构化<BR/>CanvasDocument、viewport、资源字节与调色板、固定字体、显式时间输入，经<BR/>CanvasKit/Skia CPU surface 输出<BR/>PNG、尺寸、资源指纹与诊断。渲染会话拥有临时布局与图形资源；调用方提供完整输入。</FONT></TD></TR></TABLE>>,
        likec4_id=renderer,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    preview -> renderer [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">复用唯一渲染引擎</FONT></TD></TR></TABLE>>,
        likec4_id=bnuwgt,
        minlen=1,
        style=dashed,
        weight=2];
}
`;case`bescript_first_layer`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=bescript_first_layer,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_conversion {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>三层纯转换设计</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.script.conversion",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        first [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">BEScript 文本与局部 AST 转换</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Issue 45<BR/>的实现归属：唯一正文词法、控制结构、调用与反向序列化入口；依赖文本合同和局部<BR/>AST，不依赖 Host</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.script.conversion.first",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    subgraph cluster_ast {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>局部 AST 层</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.script.ast",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        local_ast [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">局部 AST</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">承载局部脚本语句与源码布局；不保存跨工程身份或进程缓存。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.script.ast.local_ast",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    subgraph cluster_text {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>原版文本层</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.script.text",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        code_file [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">.code 文件</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">解析文件版本、头部与原始正文；正文语义交由第一层转换。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.script.text.code_file",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        vocabulary [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">类型与转义</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">定义 BEScript 词汇类型与有限转义；不解析控制结构或读取工程。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.script.text.vocabulary",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    first -> local_ast [arrowhead=normal,
        likec4_id="2v6qka",
        style=dashed,
        weight=3];
    first -> code_file [arrowhead=normal,
        likec4_id=zgcb4x,
        style=dashed,
        weight=3];
    first -> vocabulary [arrowhead=normal,
        likec4_id="1sr25j3",
        style=dashed,
        weight=3];
    bescript [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">BEScript 内部格式</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">约束文本、AST 和 TS 转换的保真行为；不承担 Host 生命周期。</FONT></TD></TR></TABLE>>,
        likec4_id="specifications.bescript",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    first -> bescript [arrowhead=normal,
        likec4_id=ciduwf,
        style=dashed];
    local_ast -> code_file [arrowhead=normal,
        likec4_id="8fvj8x",
        style=dashed,
        weight=3];
    local_ast -> vocabulary [arrowhead=normal,
        likec4_id="141rezz",
        style=dashed,
        weight=3];
    local_ast -> bescript [arrowhead=normal,
        likec4_id="1p5137j",
        style=dashed];
    code_file -> vocabulary [arrowhead=normal,
        likec4_id="4njnw4",
        minlen=0,
        style=dashed,
        weight=5];
    code_file -> bescript [arrowhead=normal,
        likec4_id="18fu1tw",
        style=dashed];
    vocabulary -> bescript [arrowhead=normal,
        likec4_id="1r7eph6",
        style=dashed];
}
`;case`bescript_second_layer`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=bescript_second_layer,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_conversion {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>三层纯转换设计</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.script.conversion",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        second [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Context 与官方 TS AST 业务转换</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Issue 46 的实现归属：DeviceTsConverter<BR/>组合零件外壳、全局变量与组，单向调用 MethodMapping<BR/>完成方法来源、签名、可见性及正文双向映射；变量、调用和 Canvas<BR/>各由所属映射负责。仅消费 Context<BR/>与显式语义输入，不读取工程或缓存；可接受第三层传入的同身份官方方法节点以避免重复生成，不持有缓存或失效规则</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.script.conversion.second",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    subgraph cluster_context {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>零件上下文层</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.script.context",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        device_context [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">全局变量、零件元数据与零件上下文</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">承载调用方提供的变量、元数据和脚本关联；不现场查询工程。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.script.context.device_context",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    subgraph cluster_ast {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>局部 AST 层</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.script.ast",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        local_ast [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">局部 AST</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">承载局部脚本语句与源码布局；不保存跨工程身份或进程缓存。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.script.ast.local_ast",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    tests [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工程格式测试</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">验证工程格式纯计算的合法、非法与保真行为；不修改源夹具。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.project_model.tests",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    logic_1 [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工程设置、路径、GUID 与权威逻辑实体</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">解析工程设置、路径、GUID 与逻辑实体合同；输入由调用方提供，不读取工程。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.project_model.logic",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    tests -> logic_1 [arrowhead=normal,
        likec4_id="14dubtt",
        minlen=0,
        style=dashed,
        weight=4];
    logic [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">四向格式转换</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">以 Canvas 节点为中心的纯计算。Base64 是原版旧数据兼容格式。</FONT></TD></TR></TABLE>>,
        likec4_id="pure.canvas.logic",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    second -> logic [arrowhead=normal,
        likec4_id="1wczzkp",
        minlen=1,
        style=dashed];
    second -> device_context [arrowhead=normal,
        likec4_id=ttdudh,
        style=dashed,
        weight=4];
    second -> local_ast [arrowhead=normal,
        likec4_id="1lghoj4",
        style=dashed,
        weight=4];
    second -> logic_1 [arrowhead=normal,
        likec4_id="7vf0dk",
        style=dashed,
        weight=3];
    bescript [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">BEScript 内部格式</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">约束文本、AST 和 TS 转换的保真行为；不承担 Host 生命周期。</FONT></TD></TR></TABLE>>,
        likec4_id="specifications.bescript",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    second -> bescript [arrowhead=normal,
        likec4_id="1kn27s5",
        style=dashed,
        weight=2];
    device_context -> local_ast [arrowhead=normal,
        likec4_id="4lxv4v",
        style=dashed,
        weight=3];
    device_context -> logic_1 [arrowhead=normal,
        likec4_id="1n712sn",
        style=dashed,
        weight=2];
    device_context -> bescript [arrowhead=normal,
        likec4_id="1ojmxt6",
        style=dashed];
    local_ast -> logic_1 [arrowhead=normal,
        likec4_id="27186q",
        style=dashed,
        weight=2];
    local_ast -> bescript [arrowhead=normal,
        likec4_id="1p5137j",
        style=dashed];
}
`;case`bescript_third_layer`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=bescript_third_layer,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_host {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>工作区 HOST</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.host",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        logic [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Host 组合根与受控入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer<BR/>共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由<BR/>Host 主动分派，工程状态经实体层读取。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.host.logic",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    subgraph cluster_conversion {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>仅缓存状态的转换服务</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.conversion",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        ts [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">零件与 TS 视图双向转换</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">内部零件实体与 TS 视图双向转换，消费完整 Context<BR/>和显式语义依据，以同次打印状态交付正文、位置映射与独立索引声明。共享 Canvas<BR/>服务完成内联双向转换。工作区 Scope 按零件路径持有官方 AST<BR/>与片段状态，视图层统一驱动更新、删除与释放</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.conversion.ts",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        canvas [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Canvas 与 HTML 片段双向转换</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Canvas 实体、Base64 与 Hjson 和 HTML<BR/>片段六向互转；资源读取经实体层，唯一原生 Effect Cache 归工作区<BR/>Scope，按方向、输入和实际资源指纹失效</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.conversion.canvas",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    subgraph cluster_script {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>BESCRIPT 纯计算包</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.script",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        third [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">官方 TS 解析打印与局部装配</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Issue 47 的实现归属：官方 parser、factory、printer<BR/>和有独立差分依据的局部片段装配；以第二层投影的来源与方法绑定按实际装配文本交付逐行映射。规范打印和原文恢复各自计算坐标。缓存状态由<BR/>TS 转换服务显式传入，无进程全局状态，无 BEScript 业务解释</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.script.conversion.third",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    view_service [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第三层：视图关联与交付</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context<BR/>与基准，经共享转换交付视图。files 在启动时对照已有 TS<BR/>产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory<BR/>按需读取。缓存归转换服务，源数据与派生数据隔离。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.view_service",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    logic -> view_service [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Host 提交同次重读与展示依赖，消费 Views<BR/>返回的派生视图、删除路径和展示影响</FONT></TD></TR></TABLE>>,
        likec4_id=nlg1xh,
        style=dashed,
        weight=2];
    logic -> ts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">WorkspaceServices.ts 仅装配；缓存由视图驱动</FONT></TD></TR></TABLE>>,
        likec4_id=l211qz,
        style=dashed,
        weight=2];
    logic -> canvas [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">WorkspaceServices.ts 仅装配共享转换</FONT></TD></TR></TABLE>>,
        likec4_id="1e755g",
        style=dashed];
    view_service -> ts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">视图唯一驱动转换与缓存释放</FONT></TD></TR></TABLE>>,
        likec4_id="15l4i38",
        style=dashed,
        weight=3];
    ts -> canvas [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">内部 Canvas 双向转换</FONT></TD></TR></TABLE>>,
        likec4_id=p3hzd1,
        minlen=0,
        style=dashed,
        weight=4];
    ts -> third [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">官方 TS 解析打印合同</FONT></TD></TR></TABLE>>,
        likec4_id=isiqz3,
        style=dashed,
        weight=2];
    bescript [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">BEScript 内部格式</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">约束文本、AST 和 TS 转换的保真行为；不承担 Host 生命周期。</FONT></TD></TR></TABLE>>,
        likec4_id="specifications.bescript",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    ts -> bescript [arrowhead=normal,
        likec4_id=hiqq43,
        style=dashed,
        weight=2];
    third -> bescript [arrowhead=normal,
        likec4_id="1oqmeu",
        style=dashed];
}
`;case`index`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=index,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    frontend [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">单一前端扩展</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">提供 VS Code 配置、侧栏与 Host 接入；领域状态保留在 Toolkit。</FONT></TD></TR></TABLE>>,
        likec4_id=frontend,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    toolkit [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Toolkit TypeScript 产品</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">拥有工程 Host、实体与业务服务及接入合同；前端与渲染器按声明边界消费。</FONT></TD></TR></TABLE>>,
        likec4_id=toolkit,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    frontend -> toolkit [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id=dht39m,
        style=dashed];
    pure [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">业务纯计算</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">无状态纯函数。完整输入由调用者提供，同样输入产生同样结果，不读取文件、网络、配置、环境变量、当前时间或进程全局状态。</FONT></TD></TR></TABLE>>,
        likec4_id=pure,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    frontend -> pure [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">生成扩展测试使用的原生 Canvas 文件</FONT></TD></TR></TABLE>>,
        likec4_id="1qt99km",
        style=dashed];
    toolkit -> frontend [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">通过原生配置适配验证当前值、边界与读取失败</FONT></TD></TR></TABLE>>,
        likec4_id="1t0kw96",
        style=dashed];
    canvas [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Canvas 渲染产品</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">组织 Canvas 渲染行为验证；正式渲染逻辑由 renderer 拥有。</FONT></TD></TR></TABLE>>,
        likec4_id=canvas,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    toolkit -> canvas [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id=coigks,
        style=dashed];
    toolkit -> pure [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id=ve3bhy,
        style=dashed];
    canvas -> pure [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">由真实转换构造合法文档，以二进制前后比较验证输入保真</FONT></TD></TR></TABLE>>,
        likec4_id="15q9368",
        style=dashed];
    pure -> toolkit [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id="8tnsdy",
        style=dashed];
}
`;case`runtime`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=runtime,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    pi_plugin [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Pi 官方扩展适配（搁置）</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">只保留 Pi 进程内扩展、memory Host、回环 HTTP MCP<BR/>及结果交付的架构参考。Pi 集成搁置，排除在主要任务、发布和验收范围之外。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.pi_plugin",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    host [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工作区 Host</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">拥有单工作区服务生命周期、共享装配与受控入口；领域事实由实体服务提供。共享文件和<BR/>Canvas 测试资源由 test_support 单独承载，供各现役测试主动持有和释放。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.host",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    pi_plugin -> host [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id="5fg2qt",
        style=dashed];
    mcp [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">MCP 协议接入</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">提供协议工具与传输接入；领域操作经 Host，不直接访问工程文件。预览消费 Host 的<BR/>PNG，资产结果消费任务交付的已校验原图及实际 MIME，协议边界编码原生图像内容。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.mcp",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    pi_plugin -> mcp [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">启动回环 HTTP，交由 Pi 官方 MCP 客户端消费</FONT></TD></TR></TABLE>>,
        likec4_id="1hz4l2z",
        style=dashed];
    config [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">配置来源抽象与实现</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">定义只读配置来源合同；默认值由前端原生配置声明。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.config",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    pi_plugin -> config [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">官方显式参数进入统一只读配置</FONT></TD></TR></TABLE>>,
        likec4_id=b3gf7z,
        style=dashed];
    language_tests [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">语言查询合同测试</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">真实实体与诊断 Layer 装配，验证缺少 SDK 时的请求保真及源工程零写入。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.language_tests",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    language_tests -> host [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">独占测试工程生命周期</FONT></TD></TR></TABLE>>,
        likec4_id="1qt8ypu",
        style=dashed];
    language [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">语言查询业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">输入工程相对文档标识、文本版本、完整基准与取消信号，按查询种类接收位置或文档范围；读取同次实体、分析和诊断，交付定义、引用、悬停、诊断、文档链接、符号及语义<BR/>token。文档来源与方法绑定分别确定；共享源码查询保留全部实际引用作用域，零件视图使用对应绑定。结果携带文档版本和实际依赖，源定位与生成视图坐标按真实映射交付；LSP<BR/>接入层只转换标准消息。实体层拥有工程状态，查询结果不产生第二状态树。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.language",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    language_tests -> language [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">真实装配与四类请求执行</FONT></TD></TR></TABLE>>,
        likec4_id=ntvpkg,
        style=dashed];
    view_service [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第三层：视图关联与交付</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context<BR/>与基准，经共享转换交付视图。files 在启动时对照已有 TS<BR/>产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory<BR/>按需读取。缓存归转换服务，源数据与派生数据隔离。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.view_service",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    language_tests -> view_service [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">装配真实视图 Layer</FONT></TD></TR></TABLE>>,
        likec4_id=ldbiod,
        style=dashed];
    diagnostics [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">诊断业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按受控入口读取实体与同次分析，执行脚本和调用图 Lint。read_lint<BR/>同时交付工具链 tsconfig 的原生 TypeScript 编译诊断，由 Host<BR/>持有编译程序。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.diagnostics",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    language_tests -> diagnostics [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">注入真实诊断 Layer</FONT></TD></TR></TABLE>>,
        likec4_id=d4mr86,
        style=dashed];
    conversion [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">仅缓存状态的转换服务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">组织共享转换缓存与完整语义输入；工程文件是唯一权威，实体层负责文件派生快照和写入。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.conversion",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    language_tests -> conversion [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id=eww4qi,
        style=dashed];
    entities [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第二层：工程实体</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID<BR/>和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity<BR/>是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity<BR/>与 ToolkitEntity 直接继承，TS/HTML 视图经<BR/>ToolkitEntity</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.entities",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    language_tests -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">建立真实实体 Layer</FONT></TD></TR></TABLE>>,
        likec4_id="1bre0an",
        style=dashed];
    files [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第一层：文件管理与监听</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">持有唯一工程根并提供原始字节、实际元数据、目录枚举及四类文件变更原语；实体层唯一编排工程业务<BR/>IO。仅有一份工作区 Effect Cache 管理有界字节内容，键为含 revision<BR/>的 FileMetadata；Chokidar 提供实际变化目录批次；Host 在工作区<BR/>Scope 内装配并单一消费监听，文件层不解析实体或驱动上层业务。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.files",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    language_tests -> files [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">建立真实文件边界</FONT></TD></TR></TABLE>>,
        likec4_id=cq67yv,
        style=dashed];
    project_model [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工程格式纯计算包</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">提供工程格式数据合同和纯计算；不持有 IO、Host 或实体运行状态。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.project_model",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    language_tests -> project_model [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">读取实际文件修订</FONT></TD></TR></TABLE>>,
        likec4_id="10fq4h3",
        style=dashed];
    lint_tests [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">脚本静态检查合同测试</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">以真实解析、完整零件 Context<BR/>和调用分析验证规则结果、来源定位、多绑定作用域、直接及潜在递归，以独立预期与属性输入验证错误发现能力。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.lint_tests",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    lint_test_support [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">纯检查结构化测试输入</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">复用正式解析器和分析器构造共享源码及多零件绑定；只持有测试所需的显式工程模型。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.lint_test_support",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    lint_tests -> lint_test_support [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">真实结构化测试输入</FONT></TD></TR></TABLE>>,
        likec4_id="1hvzxjd",
        style=dashed];
    lint [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">脚本静态检查纯计算</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">消费同次结构化输入；ScriptLint 按方法绑定检查 LocalAst 与完整<BR/>Context，CallGraphLint<BR/>每次对完整分析执行一次跨方法检查，共用具名诊断合同。规则不读取工程、不重新解析或构建调用图、不持有诊断状态。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.lint",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    lint_tests -> lint [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">验证方法规则和完整图规则</FONT></TD></TR></TABLE>>,
        likec4_id="1dly2mo",
        style=dashed];
    script [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">BEScript 纯计算包</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">数据合同与三层纯转换设计分开登记；纯转换函数不读取工程或拥有跨请求缓存，TS<BR/>视图转换服务持有缓存状态并传入完整语义依据</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.script",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    lint_tests -> script [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">消费共享 AST 类型</FONT></TD></TR></TABLE>>,
        likec4_id="1p91hr4",
        style=dashed];
    assets [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">生成任务与候选选择</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">持有 Host Scope<BR/>内的生成任务记录及候选身份，分派生成与校验。生成状态由执行事实决定，候选的可用性由校验与消费事实决定。明确确认交由<BR/>Host 的工程提交链执行。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.assets",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    host -> assets [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id="1ifs6h",
        style=dashed];
    editing [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">编辑业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">读取视图原文或快速重构意图与完整基准，按输入反向转换或读取结构化语义，以 Change<BR/>Plan 形成统一 EntityChange/Schematics<BR/>候选，校验后经实体提交。提交后实体重读实际文件，由 Host 主动调用 Views。TS<BR/>编辑已接通原文与基准核对、反向转换、候选分析、提交及刷新。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.editing",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    host -> editing [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id="1in91na",
        style=dashed];
    host -> language [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id=lqx394,
        style=dashed];
    invocations [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">调用记录与取消</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Host 单侧提交具名开始和结束事件；本服务仅拥有同一工作区 Scope<BR/>的调用标识、时间、结果状态与诊断记录，主动交付只读记录。业务执行及取消归 Host 原生<BR/>Scope，记录不接收回调或完整请求响应，不建立第二执行器；关闭释放记录。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.invocations",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    host -> invocations [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id="1yw3gl5",
        minlen=1,
        style=dashed];
    preview [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Canvas 预览业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接收具名 HTML 视图、viewport、固定字体与显式时间及组合根注入的 CPU<BR/>后端；只读实体资源与调色板，调用唯一 renderer，交付源身份、PNG<BR/>结果和完整读取基准。工作区独立拥有预览缓存，不参与视图刷新或文件写出。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.preview",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    host -> preview [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id=zjs9eo,
        style=dashed];
    host -> mcp [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">实际调用 patch 匹配空壳验证明确失败与顺序输入保真</FONT></TD></TR></TABLE>>,
        likec4_id="10gj510",
        style=dashed];
    asset_generation [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">生成能力与远端执行</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">能力定义输入角色、输出分组和验收语义。工作流绑定选择对应提供者的原生<BR/>graph。Toolkit 侧复用 Node.js、Effect 和<BR/>CanvasKit。生成、处理和打包避免新增 Python 运行时、包、子进程或本地<BR/>ComfyUI。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.asset_generation",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    host -> asset_generation [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">验证请求和实际工作流产物</FONT></TD></TR></TABLE>>,
        likec4_id=rkldtv,
        style=dashed];
    asset_processing [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">产物校验与切片预览</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">消费具名的候选文件组及其验收要求，交付实际解码和测量结果。九宫格预览按显式参数装配现有<BR/>CanvasDocument 并复用 CPU renderer。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.asset_processing",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    host -> asset_processing [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id=msyr8u,
        style=dashed];
    asset_candidates [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工程外字节暂存</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">工作区内唯一暂存职责。保存请求输入及生成输出字节，交付可重读标识。输入与输出分别按各自寿命释放。候选的业务身份、成员关系和有效性由资产任务记录管理。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.asset_candidates",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    host -> asset_candidates [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id=tl5egz,
        style=dashed];
    host -> view_service [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id=lw4zwl,
        style=dashed];
    host -> diagnostics [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id=bed2am,
        style=dashed];
    host -> config [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">验证公开参数和独立凭据</FONT></TD></TR></TABLE>>,
        likec4_id="1wfk4rk",
        style=dashed];
    host -> conversion [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id=ic57qq,
        style=dashed];
    host -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id=wfscc7,
        style=dashed];
    host -> files [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id="1ww6vz3",
        style=dashed];
    semantic [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">语义装配</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">由实体层单侧调用的无状态纯装配：SdkDocument 按导出的版本化 JSON<BR/>校验原始签名、参数及枚举成员显示名、Notes<BR/>和零件类型。SemanticAssembly<BR/>消费同次工程逻辑快照、符号及调用分析和平台数据，输出完整零件 Context<BR/>和转换依据。复用既有身份、Context</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.semantic",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    host -> semantic [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id="1k5zg8w",
        style=dashed];
    analysis [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">纯符号表与调用图</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">基于实体快照、第一层 LocalAst<BR/>和显式平台语义生成零件方法符号表和调用图；平台输入由同一 SDK 文档提供，不消费第二层<BR/>Context 或转换依据</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.analysis",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    host -> analysis [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">运行实际符号与调用分析验证零件语义装配</FONT></TD></TR></TABLE>>,
        likec4_id="1yqnjug",
        style=dashed];
    host -> script [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">独立序列化验证实体反向语义</FONT></TD></TR></TABLE>>,
        likec4_id="7tmu9x",
        style=dashed];
    host -> project_model [arrowhead=normal,
        likec4_id=m33uen,
        style=dashed];
    lint_test_support -> lint [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">构造纯检查输入</FONT></TD></TR></TABLE>>,
        likec4_id=qvfddf,
        style=dashed];
    lint_test_support -> analysis [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">同次符号和调用分析</FONT></TD></TR></TABLE>>,
        likec4_id=sdr3b2,
        style=dashed];
    lint_test_support -> script [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id=l07h1f,
        style=dashed];
    lint_test_support -> project_model [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">真实逻辑实体</FONT></TD></TR></TABLE>>,
        likec4_id=vy2zs9,
        style=dashed];
    assets -> asset_generation [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">将生成及评阅委托给能力入口</FONT></TD></TR></TABLE>>,
        likec4_id="1tcl29s",
        style=dashed];
    assets -> asset_processing [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">交付候选文件组与验收要求，或选定图片与切片参数</FONT></TD></TR></TABLE>>,
        likec4_id="1kzknfx",
        style=dashed];
    assets -> asset_candidates [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">持有暂存标识并按候选寿命读取与释放</FONT></TD></TR></TABLE>>,
        likec4_id="1pn4b5s",
        style=dashed];
    editing -> view_service [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">只读取具名视图；提交后的派生刷新由Host驱动</FONT></TD></TR></TABLE>>,
        likec4_id="189g1uh",
        style=dashed];
    editing -> conversion [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id="1n4xkoe",
        style=dashed];
    editing -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">编辑候选经唯一实体入口提交</FONT></TD></TR></TABLE>>,
        likec4_id="7fr08b",
        style=dashed];
    editing -> semantic [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">验证候选零件的转换上下文</FONT></TD></TR></TABLE>>,
        likec4_id=i2tfoc,
        style=dashed];
    editing -> analysis [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">核对原始与候选的符号和调用诊断</FONT></TD></TR></TABLE>>,
        likec4_id="15chuhw",
        style=dashed];
    editing -> project_model [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">纯变更计划使用当前逻辑实体快照</FONT></TD></TR></TABLE>>,
        likec4_id="5w3jcj",
        style=dashed];
    language -> view_service [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">读取 TS 派生坐标</FONT></TD></TR></TABLE>>,
        likec4_id=p6203b,
        style=dashed];
    language -> diagnostics [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">共享诊断服务和唯一结果类型</FONT></TD></TR></TABLE>>,
        likec4_id=yzkur0,
        style=dashed];
    language -> lint [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">保留纯检查诊断及来源</FONT></TD></TR></TABLE>>,
        likec4_id="1ymklqf",
        style=dashed];
    language -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">共享实体服务与完整读取基准</FONT></TD></TR></TABLE>>,
        likec4_id="1d5a4hx",
        style=dashed];
    language -> analysis [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">读取同次分析的绑定与调用关系</FONT></TD></TR></TABLE>>,
        likec4_id="118rh1m",
        style=dashed];
    language -> project_model [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">定位工程文档的来源实体</FONT></TD></TR></TABLE>>,
        likec4_id=uh3b6l,
        style=dashed];
    configuration [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">产品类型检查配置</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">声明产品 TypeScript 检查范围并继承根选项；不提供运行时配置。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.configuration",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    preview -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">预览只读实体资源</FONT></TD></TR></TABLE>>,
        likec4_id="1sllrx9",
        style=dashed];
    mcp -> host [arrowhead=normal,
        likec4_id="8i5zec",
        style=dashed];
    asset_generation -> config [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id="1lb7iq1",
        style=dashed];
    view_service -> conversion [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id="1179acd",
        style=dashed];
    view_service -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">视图主动读取实体；派生结果经实体入口交付</FONT></TD></TR></TABLE>>,
        likec4_id="1v65nko",
        style=dashed];
    view_service -> project_model [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">从本次逻辑快照识别独立 Canvas 及其来源</FONT></TD></TR></TABLE>>,
        likec4_id="1vdu1s",
        style=dashed];
    diagnostics -> lint [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">调用纯检查，诊断状态归 Diagnostics</FONT></TD></TR></TABLE>>,
        likec4_id="1qaf7j5",
        style=dashed];
    diagnostics -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">诊断主动读取实体快照</FONT></TD></TR></TABLE>>,
        likec4_id="1ocmz6r",
        style=dashed];
    diagnostics -> semantic [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">读取已装配的零件上下文</FONT></TD></TR></TABLE>>,
        likec4_id=lovnmc,
        style=dashed];
    diagnostics -> analysis [arrowhead=normal,
        likec4_id=n7xncc,
        style=dashed];
    diagnostics -> project_model [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">关联诊断所属零件</FONT></TD></TR></TABLE>>,
        likec4_id="1u5mynv",
        style=dashed];
    conversion -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id=wzq6kv,
        style=dashed];
    conversion -> script [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id=xqe1j1,
        style=dashed];
    conversion -> project_model [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id="61nw2f",
        style=dashed];
    lint -> analysis [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">分析结果</FONT></TD></TR></TABLE>>,
        likec4_id="824rqf",
        style=dashed];
    lint -> script [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id=tardui,
        style=dashed];
    entities -> files [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">实体层唯一业务 IO；读取与提交分别授权到文件</FONT></TD></TR></TABLE>>,
        likec4_id=s8mehu,
        style=dashed];
    entities -> semantic [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">快照语义装配</FONT></TD></TR></TABLE>>,
        likec4_id="1qb7q1p",
        style=dashed];
    entities -> analysis [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">从同次快照与脚本 AST 构造符号表及调用图</FONT></TD></TR></TABLE>>,
        likec4_id="1l81yed",
        style=dashed];
    entities -> script [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id="1va8n2w",
        style=dashed];
    entities -> project_model [arrowhead=normal,
        likec4_id="41vmfm",
        style=dashed];
    files -> project_model [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">文件边界使用统一相对路径校验与文件事实合同</FONT></TD></TR></TABLE>>,
        likec4_id="14zt1oa",
        style=dashed];
    semantic -> analysis [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">符号表与调用图</FONT></TD></TR></TABLE>>,
        likec4_id=nr7jxu,
        style=dashed];
    semantic -> script [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id="1p3q24v",
        style=dashed];
    semantic -> project_model [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">工程逻辑快照合同</FONT></TD></TR></TABLE>>,
        likec4_id="1pxnp45",
        style=dashed];
    analysis -> script [arrowhead=normal,
        likec4_id="182qrzr",
        style=dashed];
    analysis -> project_model [arrowhead=normal,
        likec4_id=k0jsv1,
        style=dashed];
    script -> conversion [arrowhead=normal,
        likec4_id=exegm5,
        style=dashed];
    script -> project_model [arrowhead=normal,
        likec4_id="1v5xug0",
        style=dashed];
}
`;case`workspace_services`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=workspace_services,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_host {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>工作区 HOST</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.host",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        logic [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Host 组合根与受控入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer<BR/>共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由<BR/>Host 主动分派，工程状态经实体层读取。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.host.logic",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    subgraph cluster_conversion {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>仅缓存状态的转换服务</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.conversion",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        ts [group="toolkit.conversion",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">零件与 TS 视图双向转换</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">内部零件实体与 TS 视图双向转换，消费完整 Context<BR/>和显式语义依据，以同次打印状态交付正文、位置映射与独立索引声明。共享 Canvas<BR/>服务完成内联双向转换。工作区 Scope 按零件路径持有官方 AST<BR/>与片段状态，视图层统一驱动更新、删除与释放</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.conversion.ts",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        html [group="toolkit.conversion",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">独立 Canvas 与 HTML 视图双向转换</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">工作区 Layer 取得共享 CanvasConversion，无状态组合独立<BR/>Canvas 实体与视图相对路径，复用既有片段转换及固定文档壳交付完整 HTML/XML<BR/>视图；反向读取当前文本并保持原实体身份、来源及完整基准。Views<BR/>唯一调度交付与持久化；缓存、资源读取和 Scope 由共享服务拥有，PNG 由<BR/>Preview/Renderer 独立交付。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.conversion.html",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        canvas [group="toolkit.conversion",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Canvas 与 HTML 片段双向转换</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Canvas 实体、Base64 与 Hjson 和 HTML<BR/>片段六向互转；资源读取经实体层，唯一原生 Effect Cache 归工作区<BR/>Scope，按方向、输入和实际资源指纹失效</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.conversion.canvas",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    diagnostics [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">诊断业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按受控入口读取实体与同次分析，执行脚本和调用图 Lint。read_lint<BR/>同时交付工具链 tsconfig 的原生 TypeScript 编译诊断，由 Host<BR/>持有编译程序。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.diagnostics",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    logic -> diagnostics [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">WorkspaceServices.ts 装配诊断与受控业务入口</FONT></TD></TR></TABLE>>,
        likec4_id="758sf2",
        style=dashed,
        weight=3];
    editing [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">编辑业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">读取视图原文或快速重构意图与完整基准，按输入反向转换或读取结构化语义，以 Change<BR/>Plan 形成统一 EntityChange/Schematics<BR/>候选，校验后经实体提交。提交后实体重读实际文件，由 Host 主动调用 Views。TS<BR/>编辑已接通原文与基准核对、反向转换、候选分析、提交及刷新。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.editing",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    logic -> editing [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">WorkspaceServices.ts 装配编辑；Host.ts 提交业务命令</FONT></TD></TR></TABLE>>,
        likec4_id="82xi1i",
        style=dashed,
        weight=3];
    preview [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Canvas 预览业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接收具名 HTML 视图、viewport、固定字体与显式时间及组合根注入的 CPU<BR/>后端；只读实体资源与调色板，调用唯一 renderer，交付源身份、PNG<BR/>结果和完整读取基准。工作区独立拥有预览缓存，不参与视图刷新或文件写出。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.preview",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    logic -> preview [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">WorkspaceServices.ts 装配预览；Host.ts 提交渲染命令</FONT></TD></TR></TABLE>>,
        likec4_id="1o0krs0",
        style=dashed,
        weight=3];
    assets [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">生成任务与候选选择</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">持有 Host Scope<BR/>内的生成任务记录及候选身份，分派生成与校验。生成状态由执行事实决定，候选的可用性由校验与消费事实决定。明确确认交由<BR/>Host 的工程提交链执行。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.assets",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    logic -> assets [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">工作区装配及命令分发</FONT></TD></TR></TABLE>>,
        likec4_id="1utryw9",
        minlen=1,
        style=dashed,
        weight=3];
    view_service [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第三层：视图关联与交付</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context<BR/>与基准，经共享转换交付视图。files 在启动时对照已有 TS<BR/>产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory<BR/>按需读取。缓存归转换服务，源数据与派生数据隔离。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.view_service",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    logic -> view_service [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Host 提交同次重读与展示依赖，消费 Views<BR/>返回的派生视图、删除路径和展示影响</FONT></TD></TR></TABLE>>,
        likec4_id=nlg1xh,
        style=dashed,
        weight=3];
    change_plan [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">变更计划纯计算</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">视图编辑、重命名、脚本与 Canvas<BR/>导入导出的无状态纯计算计划。单次同步调用消费同次逻辑快照、完整读取基准、原分析及具名格式编辑、重构意图或实体操作请求，输出既有强类型操作集合、诊断和实际依赖基准。Editing<BR/>调用 Entities 物化内存候选，Entities<BR/>从候选及未改变依赖准备语义输入，Editing<BR/>调用既有纯分析校验候选的受影响绑定后交付；候选不替换工作区快照或写工程。Entities</FONT></TD></TR></TABLE>>,
        likec4_id="pure.change_plan",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    logic -> change_plan [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">构建具备实际读取基准的零件大纲意图</FONT></TD></TR></TABLE>>,
        likec4_id="7yh1cs",
        style=dashed];
    logic -> ts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">WorkspaceServices.ts 仅装配；缓存由视图驱动</FONT></TD></TR></TABLE>>,
        likec4_id=l211qz,
        style=dashed,
        weight=2];
    logic -> html [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">WorkspaceServices.ts 仅装配 HTML 转换</FONT></TD></TR></TABLE>>,
        likec4_id="1mfonoh",
        style=dashed,
        weight=2];
    logic -> canvas [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">WorkspaceServices.ts 仅装配共享转换</FONT></TD></TR></TABLE>>,
        likec4_id="1e755g",
        style=dashed,
        weight=2];
    entities [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第二层：工程实体</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID<BR/>和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity<BR/>是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity<BR/>与 ToolkitEntity 直接继承，TS/HTML 视图经<BR/>ToolkitEntity</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.entities",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    logic -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Host 主动重读实体；WorkspaceServices 读取状态</FONT></TD></TR></TABLE>>,
        likec4_id="1mhoktz",
        style=dashed,
        weight=3];
    files [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第一层：文件管理与监听</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">持有唯一工程根并提供原始字节、实际元数据、目录枚举及四类文件变更原语；实体层唯一编排工程业务<BR/>IO。仅有一份工作区 Effect Cache 管理有界字节内容，键为含 revision<BR/>的 FileMetadata；Chokidar 提供实际变化目录批次；Host 在工作区<BR/>Scope 内装配并单一消费监听，文件层不解析实体或驱动上层业务。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.files",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    logic -> files [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Host 装配并单一消费文件变化；工程业务 IO 归实体</FONT></TD></TR></TABLE>>,
        likec4_id="1dck7kv",
        style=dashed,
        weight=3];
    semantic [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">语义装配</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">由实体层单侧调用的无状态纯装配：SdkDocument 按导出的版本化 JSON<BR/>校验原始签名、参数及枚举成员显示名、Notes<BR/>和零件类型。SemanticAssembly<BR/>消费同次工程逻辑快照、符号及调用分析和平台数据，输出完整零件 Context<BR/>和转换依据。复用既有身份、Context</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.semantic",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    logic -> semantic [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">将显式 SDK 输入交给同一工作区</FONT></TD></TR></TABLE>>,
        likec4_id=b6rmrk,
        style=dashed,
        weight=3];
    diagnostics -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">诊断主动读取实体快照</FONT></TD></TR></TABLE>>,
        likec4_id="1ocmz6r",
        style=dashed,
        weight=3];
    diagnostics -> semantic [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">读取已装配的零件上下文</FONT></TD></TR></TABLE>>,
        likec4_id=lovnmc,
        style=dashed,
        weight=2];
    analysis [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">纯符号表与调用图</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">基于实体快照、第一层 LocalAst<BR/>和显式平台语义生成零件方法符号表和调用图；平台输入由同一 SDK 文档提供，不消费第二层<BR/>Context 或转换依据</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.analysis",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    diagnostics -> analysis [arrowhead=normal,
        likec4_id=n7xncc,
        style=dashed,
        weight=3];
    editing -> view_service [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">只读取具名视图；提交后的派生刷新由Host驱动</FONT></TD></TR></TABLE>>,
        likec4_id="189g1uh",
        style=dashed,
        weight=3];
    editing -> change_plan [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">统一变更计划与候选</FONT></TD></TR></TABLE>>,
        likec4_id="153fvcw",
        style=dashed,
        weight=2];
    editing -> ts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">核对当前视图并复用 fromTs 反向转换</FONT></TD></TR></TABLE>>,
        likec4_id=xann5z,
        style=dashed,
        weight=2];
    editing -> html [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">复核独立 Canvas 视图并反向转换编辑后的 HTML</FONT></TD></TR></TABLE>>,
        likec4_id=xljdh9,
        style=dashed,
        weight=2];
    editing -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">编辑候选经唯一实体入口提交</FONT></TD></TR></TABLE>>,
        likec4_id="7fr08b",
        style=dashed,
        weight=3];
    editing -> semantic [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">验证候选零件的转换上下文</FONT></TD></TR></TABLE>>,
        likec4_id=i2tfoc,
        style=dashed,
        weight=3];
    editing -> analysis [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">核对原始与候选的符号和调用诊断</FONT></TD></TR></TABLE>>,
        likec4_id="15chuhw",
        style=dashed,
        weight=3];
    preview -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">预览只读实体资源</FONT></TD></TR></TABLE>>,
        likec4_id="1sllrx9",
        style=dashed,
        weight=3];
    view_service -> ts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">视图唯一驱动转换与缓存释放</FONT></TD></TR></TABLE>>,
        likec4_id="15l4i38",
        style=dashed,
        weight=2];
    view_service -> html [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">从具名 Canvas 实体提供 HTML 视图</FONT></TD></TR></TABLE>>,
        likec4_id="15cuzzi",
        style=dashed,
        weight=2];
    view_service -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">视图主动读取实体；派生结果经实体入口交付</FONT></TD></TR></TABLE>>,
        likec4_id="1v65nko",
        style=dashed,
        weight=3];
    change_plan -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">只引用格式实体和读取基准；不调用实体服务或建立 Tree</FONT></TD></TR></TABLE>>,
        likec4_id="19nt3s1",
        style=dashed,
        weight=2];
    change_plan -> analysis [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">只读符号表与调用图</FONT></TD></TR></TABLE>>,
        likec4_id="8j3odq",
        style=dashed,
        weight=2];
    ts -> canvas [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">内部 Canvas 双向转换</FONT></TD></TR></TABLE>>,
        likec4_id=p3hzd1,
        style=dashed,
        weight=3];
    ts -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">转换读取原版零件及基准，具名视图保留源身份，反向结果由原版实体交付</FONT></TD></TR></TABLE>>,
        likec4_id="1vvg3q",
        style=dashed,
        weight=2];
    html -> canvas [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">共享片段服务的工作区装配</FONT></TD></TR></TABLE>>,
        likec4_id=lird4v,
        style=dashed,
        weight=3];
    html -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">独立 Canvas 与视图实体</FONT></TD></TR></TABLE>>,
        likec4_id="1mpc4e4",
        style=dashed,
        weight=2];
    canvas -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">实体输入与资源依赖</FONT></TD></TR></TABLE>>,
        likec4_id="1454bu1",
        style=dashed,
        weight=2];
    entities -> files [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">实体层唯一业务 IO；读取与提交分别授权到文件</FONT></TD></TR></TABLE>>,
        likec4_id=s8mehu,
        style=dashed,
        weight=3];
    entities -> semantic [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">快照语义装配</FONT></TD></TR></TABLE>>,
        likec4_id="1qb7q1p",
        style=dashed,
        weight=3];
    entities -> analysis [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">从同次快照与脚本 AST 构造符号表及调用图</FONT></TD></TR></TABLE>>,
        likec4_id="1l81yed",
        style=dashed,
        weight=3];
    semantic -> analysis [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">符号表与调用图</FONT></TD></TR></TABLE>>,
        likec4_id=nr7jxu,
        style=dashed,
        weight=3];
}
`;case`frontend`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=frontend,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    packaging [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">扩展清单与构建入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">声明 VS Code ESM 扩展入口、原生配置默认值与 Webview UI；正式<BR/>VSIX 在顶层构建区装配包内入口、共享运行依赖、WASM、固定字体、语言资源及同树版本的<BR/>Skill，运行时只按扩展位置读取，不依赖开发仓库；不承载领域业务。</FONT></TD></TR></TABLE>>,
        likec4_id="frontend.packaging",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    tests [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">前端行为与生命周期测试</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">验证前端交互、配置与宿主释放；不建立生产配置副本。</FONT></TD></TR></TABLE>>,
        likec4_id="frontend.tests",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    plugin [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">VSCode 宿主与 Effect 组合根</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">绑定原生配置、webview 与同一 Host<BR/>生命周期；组件经具名入口获取和关闭，调用方以 try/finally<BR/>持有资源；请求接受具名输入与 AbortSignal，不接收跨模块业务回调。Canvas<BR/>预览沿用 Host 的 Views、实体资源与唯一 CPU renderer，只展示<BR/>PNG 和文本，不独立读取或监听工程文件；领域能力交给 Host。</FONT></TD></TR></TABLE>>,
        likec4_id="frontend.plugin",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    tests -> plugin [arrowhead=normal,
        likec4_id="9hsati",
        style=dashed];
    language [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">标准语言服务接入</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">VS Code 通过进程内标准 LSP 使用同一 Host。Toolkit<BR/>在编辑器提供的语法呈现和只读语言查询均由 LSP 交付。Host<BR/>提供语义及范围，接入层拥有消息连接和客户端生命周期。</FONT></TD></TR></TABLE>>,
        likec4_id="frontend.language",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    tests -> language [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">通过标准协议验证真实 Host 导航及文档关闭</FONT></TD></TR></TABLE>>,
        likec4_id="1ndm8kd",
        style=dashed];
    ui [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">单页侧栏、配置区与展开日志</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">显示侧栏与配置交互，消费宿主合同；不直接使用 VS Code 或文件 IO。</FONT></TD></TR></TABLE>>,
        likec4_id="frontend.ui",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    tests -> ui [arrowhead=normal,
        likec4_id="1vsv44z",
        style=dashed];
    host_client [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">只读合同与配置计划</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">提供前端通信合同。简易一键配置只支持 Claude Code、Codex 和<BR/>Cursor，仅管理各目标的 HTTP MCP 配置和 Skill。Claude Code<BR/>和 Codex 借助官方 CLI，Cursor 由结构化文件编辑和原子写交付。</FONT></TD></TR></TABLE>>,
        likec4_id="frontend.host_client",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    tests -> host_client [arrowhead=normal,
        likec4_id="1pin51l",
        style=dashed];
    plugin -> language [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">启动标准客户端，关闭时先释放消息连接</FONT></TD></TR></TABLE>>,
        likec4_id=a85rwx,
        style=dashed];
    plugin -> ui [arrowhead=normal,
        likec4_id="1wvvclb",
        style=dashed];
    plugin -> host_client [arrowhead=normal,
        likec4_id="1qie1ol",
        style=dashed];
    ui -> host_client [arrowhead=normal,
        likec4_id=snk428,
        style=dashed];
}
`;case`pure_functions`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=pure_functions,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    change_plan [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">变更计划纯计算</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">视图编辑、重命名、脚本与 Canvas<BR/>导入导出的无状态纯计算计划。单次同步调用消费同次逻辑快照、完整读取基准、原分析及具名格式编辑、重构意图或实体操作请求，输出既有强类型操作集合、诊断和实际依赖基准。Editing<BR/>调用 Entities 物化内存候选，Entities<BR/>从候选及未改变依赖准备语义输入，Editing<BR/>调用既有纯分析校验候选的受影响绑定后交付；候选不替换工作区快照或写工程。Entities</FONT></TD></TR></TABLE>>,
        likec4_id="pure.change_plan",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    canvas [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Canvas 四向转换</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">内联 Base64、内联 Hjson、Canvas 二进制与 HTML<BR/>视图之间的无状态转换</FONT></TD></TR></TABLE>>,
        likec4_id="pure.canvas",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    change_plan -> canvas [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">复用 Canvas 二进制与内联转换</FONT></TD></TR></TABLE>>,
        likec4_id=s0yo94,
        style=dashed];
}
`;case`canvas`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=canvas,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    renderer_tests [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Canvas 渲染测试</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">在 Node 中验证 PNG 像素、重复编码、Spine 姿态、缺失资源报告与文档保真。</FONT></TD></TR></TABLE>>,
        likec4_id="canvas.renderer_tests",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    renderer_support [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">CPU 后端测试支持</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">供两类渲染测试复用唯一官方 CanvasKit<BR/>初始化边界；每次返回独立后端，不保存跨测试状态或实现业务渲染。</FONT></TD></TR></TABLE>>,
        likec4_id="canvas.renderer_support",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    renderer_tests -> renderer_support [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">复用官方 CPU 后端初始化边界</FONT></TD></TR></TABLE>>,
        likec4_id="1yjd0ow",
        minlen=1,
        style=dashed,
        weight=3];
    entry [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">唯一渲染入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">CanvasRenderer 接收完整输入，驱动校验、布局、绘制与 PNG<BR/>编码，同一请求独占并释放会话。</FONT></TD></TR></TABLE>>,
        likec4_id="renderer.entry",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    renderer_tests -> entry [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">验证文档经唯一入口交付 PNG</FONT></TD></TR></TABLE>>,
        likec4_id="15qbyb0",
        style=dashed];
    contracts [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">CanvasDocument 与渲染合同</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">持久化 Fields、节点类型、布局与文本结果、完整输入及 PNG<BR/>输出合同；资源按文档引用标识绑定字节，工程相对路径显式可选以支持未入库候选。PNG<BR/>同次携带节点索引链、名称、类型及 viewport<BR/>四角供树形视图和选中高亮使用，不承担解析或绘制。</FONT></TD></TR></TABLE>>,
        likec4_id="renderer.contracts",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    renderer_tests -> contracts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">核对渲染前后的完整请求输入</FONT></TD></TR></TABLE>>,
        likec4_id="1q5oqex",
        style=dashed];
    nodes [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">节点能力调度</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按节点类型固定顺序调用能力；不持有 DOM。</FONT></TD></TR></TABLE>>,
        likec4_id="renderer.nodes",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    entry -> nodes [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">能力调度</FONT></TD></TR></TABLE>>,
        likec4_id="15y49t9",
        style=dashed,
        weight=3];
    layout [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">确定性布局计算</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按校验后的节点专属字段与固定字体度量计算矩形、裁剪与文本行；布局树携带对应节点身份及有效值，供节点绘制和子节点布局使用，结果只存在当前渲染会话。</FONT></TD></TR></TABLE>>,
        likec4_id="renderer.layout",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    entry -> layout [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">布局阶段</FONT></TD></TR></TABLE>>,
        likec4_id="12amepw",
        style=dashed,
        weight=3];
    dom_schema [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">文档输入校验</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">严格校验结构化文档，按唯一映射表提取与节点身份和顺序对应的节点专属 Option<BR/>Schema，供同次布局及绘制消费；保留原文档，不将投影写回持久化字段。</FONT></TD></TR></TABLE>>,
        likec4_id="renderer.dom_schema",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    entry -> dom_schema [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">文档校验</FONT></TD></TR></TABLE>>,
        likec4_id="6rtspi",
        style=dashed,
        weight=3];
    state [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">渲染会话与资源结算</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">CpuRenderSession<BR/>登记资源、收束加载和释放、保留失败原因并输出诊断；显式时间保证确定性。</FONT></TD></TR></TABLE>>,
        likec4_id="renderer.state",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    entry -> state [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">独占会话与资源结算</FONT></TD></TR></TABLE>>,
        likec4_id="160650p",
        style=dashed,
        weight=3];
    entry -> contracts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">唯一入口输入输出</FONT></TD></TR></TABLE>>,
        likec4_id=duify7,
        style=dashed,
        weight=3];
    features [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">节点绘制特性</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按节点类型与固定能力顺序编排矩形、文本、滚动内容和 Spine<BR/>网格绘制；图片、九宫格与渐变合成委托 images，共用同次布局和 CPU 会话。</FONT></TD></TR></TABLE>>,
        likec4_id="renderer.features",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    nodes -> features [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">递归顺序由调度拥有，节点投影由特性拥有</FONT></TD></TR></TABLE>>,
        likec4_id="1w13ke6",
        style=dashed];
    nodes -> layout [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">消费确定布局节点</FONT></TD></TR></TABLE>>,
        likec4_id=o36xdv,
        style=dashed];
    nodes -> state [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">共享同次绘制会话</FONT></TD></TR></TABLE>>,
        likec4_id="6y0oem",
        style=dashed];
    images [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">图片合成</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">资源字节解码、九宫格、渐变与颜色乘法；使用 CPU 图形后端。</FONT></TD></TR></TABLE>>,
        likec4_id="renderer.images",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    features -> images [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">复用节点投影输入和同次会话合同</FONT></TD></TR></TABLE>>,
        likec4_id=tauteh,
        style=dashed];
    images -> layout [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">消费同一布局结果</FONT></TD></TR></TABLE>>,
        likec4_id="1gnn92c",
        style=dashed];
    images -> state [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">使用会话拥有的资源</FONT></TD></TR></TABLE>>,
        likec4_id=a01hzd,
        style=dashed];
    layout -> dom_schema [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">消费同次校验后的节点字段与身份</FONT></TD></TR></TABLE>>,
        likec4_id="16vnct4",
        style=dashed];
    fields [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">特性有效值</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">唯一字段默认值与启用白名单，不修改持久化输入。</FONT></TD></TR></TABLE>>,
        likec4_id="renderer.fields",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    layout -> fields [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">持有节点有效值的唯一布局结果</FONT></TD></TR></TABLE>>,
        likec4_id="9kkpep",
        style=dashed];
    values [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">富文本解析</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">只解析原版富文本方言；持久化字段、枚举、颜色与 GUID 使用 Canvas<BR/>领域合同，不复制转换层解析器。</FONT></TD></TR></TABLE>>,
        likec4_id="renderer.values",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    layout -> values [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">持有解析后的同次文本段</FONT></TD></TR></TABLE>>,
        likec4_id="1y3eiqw",
        style=dashed];
    layout -> state [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">读取同次会话的固定字体</FONT></TD></TR></TABLE>>,
        likec4_id=yh82zr,
        style=dashed];
    layout -> contracts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">交付唯一布局结果</FONT></TD></TR></TABLE>>,
        likec4_id="1mt06i9",
        style=dashed,
        weight=3];
    schema [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">结构化节点 Schema</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">声明结构化 Canvas 节点的确定类型字段；HTML/XML<BR/>解析归纯转换，本节点不执行解析或绘制。</FONT></TD></TR></TABLE>>,
        likec4_id="renderer.schema",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    dom_schema -> schema [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">提取节点专属字段</FONT></TD></TR></TABLE>>,
        likec4_id="1f66237",
        style=dashed];
    fields -> schema [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">消费唯一节点 Schema</FONT></TD></TR></TABLE>>,
        likec4_id=tclqga,
        style=dashed];
    fields -> contracts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">消费节点类型白名单</FONT></TD></TR></TABLE>>,
        likec4_id="10lcm4a",
        style=dashed,
        weight=3];
    values -> contracts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">产生具名文本段</FONT></TD></TR></TABLE>>,
        likec4_id="25q783",
        style=dashed,
        weight=3];
    raster [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">CPU 光栅化与 PNG 编码</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">CanvasKit WASM/Skia 软件 surface<BR/>承担字体度量、文字、路径、位图与网格，禁用 GPU。</FONT></TD></TR></TABLE>>,
        likec4_id="renderer.raster",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    state -> raster [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">会话拥有独占软件 surface</FONT></TD></TR></TABLE>>,
        likec4_id="1yxnz2",
        style=dashed];
    state -> contracts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">会话与资源状态</FONT></TD></TR></TABLE>>,
        likec4_id=i96xss,
        style=dashed,
        weight=3];
    schema -> contracts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">文档节点类型</FONT></TD></TR></TABLE>>,
        likec4_id="189d00q",
        style=dashed,
        weight=3];
    raster -> contracts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">像素与 PNG 结果</FONT></TD></TR></TABLE>>,
        likec4_id=ss6xjc,
        style=dashed,
        weight=3];
}
`;case`tooling`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=tooling,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    tests [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">自身回归测试</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">验证治理规则与真实 CLI 行为；夹具隔离，不改产品源码。</FONT></TD></TR></TABLE>>,
        likec4_id="tools.tests",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    testing [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">测试夹具</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">提供隔离 Git 行为夹具；不承载正式检视状态。</FONT></TD></TR></TABLE>>,
        likec4_id="tools.testing",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    tests -> testing [arrowhead=normal,
        likec4_id=ma3eft,
        style=dashed];
    cli [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">CLI 与进程边界</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">装配项目检查、格式修复、需求图检视和 Node 产物打包。内部 CLI 在 Node<BR/>进程内装载 TypeScript，通过 esbuild Node API<BR/>打包，后台进程隐藏窗口并交还输出和退出状态。格式算法由 Prettier、LikeC4 和<BR/>pre-commit-hooks 执行。</FONT></TD></TR></TABLE>>,
        likec4_id="tools.cli",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    tests -> cli [arrowhead=normal,
        likec4_id="5qyg9",
        style=dashed];
    coding [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Java 风格规则</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">通过 TypeScript AST 校验项目编码纪律；不修改受检源码。</FONT></TD></TR></TABLE>>,
        likec4_id="tools.coding",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    tests -> coding [arrowhead=normal,
        likec4_id="1k7n45j",
        style=dashed];
    architecture [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">架构模型解析</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">解析聚合 C4，分析文件归属、依赖、源码声明与环境变量边界；不另建架构清单。</FONT></TD></TR></TABLE>>,
        likec4_id="tools.architecture",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    tests -> architecture [arrowhead=normal,
        likec4_id="1qs5pru",
        style=dashed];
    hooks [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Git 钩子转发</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">纯转发薄壳：零判定逻辑，全部判定经唯一入口 cli</FONT></TD></TR></TABLE>>,
        likec4_id="tools.hooks",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    hooks -> cli [arrowhead=normal,
        likec4_id=zneixo,
        minlen=1,
        style=dashed];
    testing -> cli [arrowhead=normal,
        likec4_id="1d3hwu2",
        style=dashed];
    cli -> coding [arrowhead=normal,
        likec4_id=wrjcuc,
        style=dashed];
    cli -> architecture [arrowhead=normal,
        likec4_id=ukxjw9,
        style=dashed];
    coding -> architecture [arrowhead=normal,
        likec4_id=krg9p3,
        style=dashed];
    requirement_documents [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">新版需求图与文档环境</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">原文、解读、决策及关系共用 Sphinx-Needs TOML；uv 锁定正式文档环境。</FONT></TD></TR></TABLE>>,
        likec4_id="tools.requirement_documents",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    test_metrics [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">模块测试指标基线</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">显式 record 写入的官方覆盖率与变异实测基线，check 只读比较。</FONT></TD></TR></TABLE>>,
        likec4_id="tools.test_metrics",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    requirement_documents -> test_metrics [style=invis];
}
`;case`repository`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=repository,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    build [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">pnpm 与依赖锁定</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">声明根依赖、锁定、类型与构建入口和 CI；成员配置继承根配置。StrykerJS<BR/>core、Vitest runner 与 TypeScript checker<BR/>执行变异测试，fast-check 负责属性测试，按需启用 Vitest<BR/>coverage-v8 进行覆盖率评估；根 scripts<BR/>执行模块指标棘轮，精确版本由根包清单和锁文件持有。</FONT></TD></TR></TABLE>>,
        likec4_id="repository.build",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    instructions [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">开发指引</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">提供开发纪律和入口导航；架构事实只引用 C4，不复制模块定义。</FONT></TD></TR></TABLE>>,
        likec4_id="repository.instructions",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    build -> instructions [style=invis];
    git [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">版本控制</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">声明忽略、属性与子模块定位；生命周期由原生 Git 管理。</FONT></TD></TR></TABLE>>,
        likec4_id="repository.git",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    instructions -> git [style=invis];
    editor [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">编辑器配置</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">声明开发编辑器格式与工作区选项；推荐 VS Code ESLint 扩展以执行仓库现役<BR/>ESLint 配置，不作为产品运行配置。</FONT></TD></TR></TABLE>>,
        likec4_id="repository.editor",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    git -> editor [style=invis];
}
`;case`specifications`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=specifications,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    tooling [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">治理契约</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">约束治理检查与检视行为；模型定义架构，规范定义实现验收。</FONT></TD></TR></TABLE>>,
        likec4_id="specifications.tooling",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    layout [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">文件布局契约</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">约束文件登记与配置继承的检查行为；具体归属只读 C4。</FONT></TD></TR></TABLE>>,
        likec4_id="specifications.layout",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    tooling -> layout [style=invis];
    development [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">开发与协作契约</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">约束开发操作、授权与 CI 调度；hooks、审计存储与登记算法引用治理契约。</FONT></TD></TR></TABLE>>,
        likec4_id="specifications.development",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    layout -> development [style=invis];
    runtime [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Toolkit 运行时合同</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">约束 Host、协议和服务的运行行为；服务边界以 C4 为准。</FONT></TD></TR></TABLE>>,
        likec4_id="specifications.runtime",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    development -> runtime [style=invis];
    workspace_files [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工程文件合同</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">约束工程文件 IO、监听与路径行为；不拥有运行时工程数据。</FONT></TD></TR></TABLE>>,
        likec4_id="specifications.workspace_files",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    hjson [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Hjson 统一格式合同</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">约束 Hjson 解析和写出保真；格式合同不定义 IO 归属。</FONT></TD></TR></TABLE>>,
        likec4_id="specifications.hjson",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    workspace_files -> hjson [style=invis];
    entities [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第二层实体基础设施合同</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">约束实体更新、身份和提交行为；实体状态由现役实体模块拥有。</FONT></TD></TR></TABLE>>,
        likec4_id="specifications.entities",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    hjson -> entities [style=invis];
    host_configuration [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">保留 Host 配置合同</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">约束配置输入的读取行为；不引入第二配置来源。</FONT></TD></TR></TABLE>>,
        likec4_id="specifications.host_configuration",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    entities -> host_configuration [style=invis];
    bescript [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">BEScript 内部格式</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">约束文本、AST 和 TS 转换的保真行为；不承担 Host 生命周期。</FONT></TD></TR></TABLE>>,
        likec4_id="specifications.bescript",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    canvas_render [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Canvas 渲染规范</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">约束 Canvas 显示与字段映射行为；渲染模块关系由 C4 定义。</FONT></TD></TR></TABLE>>,
        likec4_id="specifications.canvas_render",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    bescript -> canvas_render [style=invis];
    vscode_frontend [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">VS Code 前端职责</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">约束前端交互与配置行为；模块职责与依赖只引用架构图。</FONT></TD></TR></TABLE>>,
        likec4_id="specifications.vscode_frontend",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    canvas_render -> vscode_frontend [style=invis];
    canvas [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Canvas 转换合同</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">约束四种 Canvas<BR/>表示的纯格式转换，以及工作区六向转换服务的结果隔离、缓存、资源核对与生命周期。</FONT></TD></TR></TABLE>>,
        likec4_id="specifications.canvas",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    vscode_frontend -> canvas [style=invis];
    preview [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">静态预览与发布合同</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">约束静态预览产物与发布验证；不成为运行时产品入口。</FONT></TD></TR></TABLE>>,
        likec4_id="specifications.preview",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    analysis [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工程分析合同</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">约束纯函数符号表、零件方法局部变量和调用图。</FONT></TD></TR></TABLE>>,
        likec4_id="specifications.analysis",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    preview -> analysis [style=invis];
}
`;case`documentation`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=documentation,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    manual [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">MechToolkit 发布与开发指南</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">技能与对外指南作为普通文件随本仓库提交维护；不作为 tools 自举输入。可选本地<BR/>reference 资料独立于仓库结构。</FONT></TD></TR></TABLE>>,
        likec4_id="documentation.manual",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
}
`;default:throw Error(`Unknown viewId: `+e)}},t=e=>{switch(e){case`assets_context`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1723pt" height="856pt"
 viewBox="0.00 0.00 1723.00 856.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 840.65)">
<!-- frontend -->
<g id="node1" class="node">
<title>frontend</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="954.63,-825.6 521.08,-825.6 521.08,-645.6 954.63,-645.6 954.63,-825.6"/>
<text xml:space="preserve" text-anchor="start" x="687.85" y="-738.6" font-family="Arial" font-size="20.00" fill="#eff6ff">单一前端扩展</text>
<text xml:space="preserve" text-anchor="start" x="541.14" y="-715.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">提供 VS Code 配置、侧栏与 Host 接入；领域状态保留在 Toolkit。</text>
</g>
<!-- toolkit -->
<g id="node2" class="node">
<title>toolkit</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1117.46,-502.8 642.26,-502.8 642.26,-322.8 1117.46,-322.8 1117.46,-502.8"/>
<text xml:space="preserve" text-anchor="start" x="780.38" y="-415.8" font-family="Arial" font-size="20.00" fill="#eff6ff">Toolkit TypeScript 产品</text>
<text xml:space="preserve" text-anchor="start" x="662.31" y="-392.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">拥有工程 Host、实体与业务服务及接入合同；前端与渲染器按声明边界消费。</text>
</g>
<!-- asset_settings -->
<g id="node3" class="node">
<title>asset_settings</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1692.72,-825.6 1064.99,-825.6 1064.99,-645.6 1692.72,-645.6 1692.72,-825.6"/>
<text xml:space="preserve" text-anchor="start" x="1277.71" y="-747.6" font-family="Arial" font-size="20.00" fill="#eff6ff">VS Code 原生工作区配置</text>
<text xml:space="preserve" text-anchor="start" x="1330.1" y="-724.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">提供显式 Comfy</text>
<text xml:space="preserve" text-anchor="start" x="1085.05" y="-706.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">提供者、公开端点、工作流选择和可选凭据。凭据从同一来源独立交付，并在选定提供者的调用边界读取。</text>
</g>
<!-- runninghub -->
<g id="node4" class="node">
<title>runninghub</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="557.71,-180 0,-180 0,0 557.71,0 557.71,-180"/>
<text xml:space="preserve" text-anchor="start" x="162.14" y="-111" font-family="Arial" font-size="20.00" fill="#eff6ff">RunningHub 原生 ComfyUI</text>
<text xml:space="preserve" text-anchor="start" x="96.71" y="-88" font-family="Arial" font-size="15.00" fill="#bfdbfe">执行已验证的原生 API graph。使用 /proxy 或 /proxy&#45;plus 的</text>
<text xml:space="preserve" text-anchor="start" x="167.55" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">upload/image、prompt、history 和</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-52" font-family="Arial" font-size="15.00" fill="#bfdbfe">view。公共模型清单仅供核对，账户收藏是独立事实。远端取消以已核实的任务级接口为准。</text>
</g>
<!-- comfy_cloud -->
<g id="node5" class="node">
<title>comfy_cloud</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1092.46,-180 667.25,-180 667.25,0 1092.46,0 1092.46,-180"/>
<text xml:space="preserve" text-anchor="start" x="802.61" y="-102" font-family="Arial" font-size="20.00" fill="#eff6ff">官方 Comfy Cloud</text>
<text xml:space="preserve" text-anchor="start" x="687.72" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">通过官方 Comfy API v2 执行工作流。使用 Bearer 凭据、assets</text>
<text xml:space="preserve" text-anchor="start" x="687.31" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">上传及下载、jobs 提交及查询。任务级取消以 job 的实际状态为准。</text>
</g>
<!-- asset_storage -->
<g id="node6" class="node">
<title>asset_storage</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1657.46,-180 1202.25,-180 1202.25,0 1657.46,0 1657.46,-180"/>
<text xml:space="preserve" text-anchor="start" x="1371.51" y="-102" font-family="Arial" font-size="20.00" fill="#eff6ff">工程外资产暂存</text>
<text xml:space="preserve" text-anchor="start" x="1222.31" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">玩家机器上由 Host Scope 独占的临时字节存储。相对工程定位和 GUID</text>
<text xml:space="preserve" text-anchor="start" x="1379.85" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">由工程实体定义。</text>
</g>
<!-- frontend&#45;&gt;toolkit -->
<g id="edge1" class="edge">
<title>frontend&#45;&gt;toolkit</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M712.54,-645.89C708.98,-618.36 709.72,-588.51 720.86,-562.8 729.07,-543.86 741.01,-526.22 754.7,-510.19"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="756.54,-512.08 759.55,-504.72 752.61,-508.59 756.54,-512.08"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="720.86,-562.8 720.86,-585.6 747.86,-585.6 747.86,-562.8 720.86,-562.8"/>
<text xml:space="preserve" text-anchor="start" x="723.86" y="-571" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- toolkit&#45;&gt;frontend -->
<g id="edge3" class="edge">
<title>toolkit&#45;&gt;frontend</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M840.54,-502.63C822.19,-544.08 800.3,-593.54 781.45,-636.13"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="779.08,-634.98 778.45,-642.9 783.89,-637.1 779.08,-634.98"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="813.11,-562.8 813.11,-585.6 1064.16,-585.6 1064.16,-562.8 813.11,-562.8"/>
<text xml:space="preserve" text-anchor="start" x="816.11" y="-568.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">通过原生配置适配验证当前值、边界与读取失败</text>
</g>
<!-- toolkit&#45;&gt;runninghub -->
<g id="edge4" class="edge">
<title>toolkit&#45;&gt;runninghub</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M665.18,-322.84C624.2,-304.14 582.07,-283.72 543.45,-262.8 500.74,-239.66 455.86,-211.94 415.45,-185.58"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="417.14,-183.55 409.43,-181.64 414.26,-187.94 417.14,-183.55"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="543.45,-240 543.45,-262.8 852.86,-262.8 852.86,-240 543.45,-240"/>
<text xml:space="preserve" text-anchor="start" x="546.45" y="-245.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">原生代理上传、prompt、history、view 与公开模型事实</text>
</g>
<!-- toolkit&#45;&gt;comfy_cloud -->
<g id="edge5" class="edge">
<title>toolkit&#45;&gt;comfy_cloud</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M879.86,-322.87C879.86,-281.67 879.86,-232.56 879.86,-190.17"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="882.48,-190.36 879.86,-182.86 877.23,-190.36 882.48,-190.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="879.86,-240 879.86,-262.8 1142.6,-262.8 1142.6,-240 879.86,-240"/>
<text xml:space="preserve" text-anchor="start" x="882.86" y="-245.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">Comfy API v2 的 assets、jobs 与任务级取消</text>
</g>
<!-- toolkit&#45;&gt;asset_storage -->
<g id="edge6" class="edge">
<title>toolkit&#45;&gt;asset_storage</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1060.58,-322.82C1097.15,-303.73 1135.05,-283.16 1169.86,-262.8 1210.62,-238.96 1253.82,-211.4 1293.04,-185.43"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1294.03,-187.92 1298.83,-181.59 1291.13,-183.55 1294.03,-187.92"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1206.19,-240 1206.19,-262.8 1376.35,-262.8 1376.35,-240 1206.19,-240"/>
<text xml:space="preserve" text-anchor="start" x="1209.19" y="-245.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">暂存原始内容及按 Scope 释放</text>
</g>
<!-- asset_settings&#45;&gt;toolkit -->
<g id="edge2" class="edge">
<title>asset_settings&#45;&gt;toolkit</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1240.52,-645.67C1174,-602.9 1094.22,-551.61 1026.63,-508.16"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1028.3,-506.11 1020.58,-504.27 1025.47,-510.53 1028.3,-506.11"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1144.32,-562.8 1144.32,-585.6 1348.69,-585.6 1348.69,-562.8 1144.32,-562.8"/>
<text xml:space="preserve" text-anchor="start" x="1147.32" y="-568.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">同一宿主来源提供公开参数和凭据端口</text>
</g>
</g>
</svg>
`;case`assets_pipeline`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2930pt" height="1583pt"
 viewBox="0.00 0.00 2930.00 1583.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1568.05)">
<g id="clust1" class="cluster">
<title>cluster_mcp</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="1342.86,-1279.8 1342.86,-1545 1932.86,-1545 1932.86,-1279.8 1342.86,-1279.8"/>
<text xml:space="preserve" text-anchor="start" x="1350.86" y="-1532.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">MCP 协议接入</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_host</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="1357.86,-977.6 1357.86,-1242.8 1917.86,-1242.8 1917.86,-977.6 1357.86,-977.6"/>
<text xml:space="preserve" text-anchor="start" x="1365.86" y="-1229.9" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">工作区 HOST</text>
</g>
<g id="clust3" class="cluster">
<title>cluster_config</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="659.86,-8 659.86,-273.2 1191.86,-273.2 1191.86,-8 659.86,-8"/>
<text xml:space="preserve" text-anchor="start" x="667.86" y="-260.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">配置来源抽象与实现</text>
</g>
<!-- logic -->
<g id="node1" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1900.88,-1491.8 1374.83,-1491.8 1374.83,-1311.8 1900.88,-1311.8 1900.88,-1491.8"/>
<text xml:space="preserve" text-anchor="start" x="1547.85" y="-1422.8" font-family="Arial" font-size="20.00" fill="#eff6ff">工具合同与 HTTP 接入</text>
<text xml:space="preserve" text-anchor="start" x="1469.9" y="-1399.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">实现 HTTP 工具合同；请求生命周期受 Host 控制。patch</text>
<text xml:space="preserve" text-anchor="start" x="1420.31" y="-1381.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">匹配只在单次请求内消费原视图文本与顺序编辑，输出完整更新文本后经 Host</text>
<text xml:space="preserve" text-anchor="start" x="1394.89" y="-1363.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">准备候选，不读取或写入工程，不拥有分析、缓存或提交。stdio 原型不属于现役架构。</text>
</g>
<!-- logic_1 -->
<g id="node2" class="node">
<title>logic_1</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1886.31,-1189.6 1389.41,-1189.6 1389.41,-1009.6 1886.31,-1009.6 1886.31,-1189.6"/>
<text xml:space="preserve" text-anchor="start" x="1547.84" y="-1120.6" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 组合根与受控入口</text>
<text xml:space="preserve" text-anchor="start" x="1459.46" y="-1097.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer</text>
<text xml:space="preserve" text-anchor="start" x="1409.47" y="-1079.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由</text>
<text xml:space="preserve" text-anchor="start" x="1520.33" y="-1061.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 主动分派，工程状态经实体层读取。</text>
</g>
<!-- logic_2 -->
<g id="node3" class="node">
<title>logic_2</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1160.15,-220 691.57,-220 691.57,-40 1160.15,-40 1160.15,-220"/>
<text xml:space="preserve" text-anchor="start" x="875.85" y="-151" font-family="Arial" font-size="20.00" fill="#eff6ff">只读配置来源</text>
<text xml:space="preserve" text-anchor="start" x="728.71" y="-128" font-family="Arial" font-size="15.00" fill="#bfdbfe">提供统一只读 ConfigSource、ToolkitConfig 和资产凭据端口。VS</text>
<text xml:space="preserve" text-anchor="start" x="794.55" y="-110" font-family="Arial" font-size="15.00" fill="#bfdbfe">Code 的 WorkspaceConfiguration 适配由</text>
<text xml:space="preserve" text-anchor="start" x="711.62" y="-92" font-family="Arial" font-size="15.00" fill="#bfdbfe">frontend.plugin 承载，默认值由宿主原生声明，凭据按远端执行边界读取。</text>
</g>
<!-- assets -->
<g id="node4" class="node">
<title>assets</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1373.23,-866.8 620.48,-866.8 620.48,-686.8 1373.23,-686.8 1373.23,-866.8"/>
<text xml:space="preserve" text-anchor="start" x="921.84" y="-797.8" font-family="Arial" font-size="20.00" fill="#eff6ff">生成任务与候选选择</text>
<text xml:space="preserve" text-anchor="start" x="943.5" y="-774.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有 Host Scope</text>
<text xml:space="preserve" text-anchor="start" x="640.54" y="-756.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">内的生成任务记录及候选身份，分派生成与校验。生成状态由执行事实决定，候选的可用性由校验与消费事实决定。明确确认交由</text>
<text xml:space="preserve" text-anchor="start" x="923.09" y="-738.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 的工程提交链执行。</text>
</g>
<!-- editing -->
<g id="node5" class="node">
<title>editing</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2405.31,-866.8 1858.4,-866.8 1858.4,-686.8 2405.31,-686.8 2405.31,-866.8"/>
<text xml:space="preserve" text-anchor="start" x="2098.52" y="-806.8" font-family="Arial" font-size="20.00" fill="#eff6ff">编辑业务</text>
<text xml:space="preserve" text-anchor="start" x="1878.46" y="-783.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">读取视图原文或快速重构意图与完整基准，按输入反向转换或读取结构化语义，以 Change</text>
<text xml:space="preserve" text-anchor="start" x="2001.8" y="-765.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Plan 形成统一 EntityChange/Schematics</text>
<text xml:space="preserve" text-anchor="start" x="1893.06" y="-747.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">候选，校验后经实体提交。提交后实体重读实际文件，由 Host 主动调用 Views。TS</text>
<text xml:space="preserve" text-anchor="start" x="1950.57" y="-729.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">编辑已接通原文与基准核对、反向转换、候选分析、提交及刷新。</text>
</g>
<!-- asset_processing -->
<g id="node6" class="node">
<title>asset_processing</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="577.72,-544 0,-544 0,-364 577.72,-364 577.72,-544"/>
<text xml:space="preserve" text-anchor="start" x="213.84" y="-466" font-family="Arial" font-size="20.00" fill="#eff6ff">产物校验与切片预览</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-443" font-family="Arial" font-size="15.00" fill="#bfdbfe">消费具名的候选文件组及其验收要求，交付实际解码和测量结果。九宫格预览按显式参数装配现有</text>
<text xml:space="preserve" text-anchor="start" x="153.81" y="-425" font-family="Arial" font-size="15.00" fill="#bfdbfe">CanvasDocument 并复用 CPU renderer。</text>
</g>
<!-- asset_candidates -->
<g id="node7" class="node">
<title>asset_candidates</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2239.5,-544 1274.21,-544 1274.21,-364 2239.5,-364 2239.5,-544"/>
<text xml:space="preserve" text-anchor="start" x="1698.51" y="-457" font-family="Arial" font-size="20.00" fill="#eff6ff">工程外字节暂存</text>
<text xml:space="preserve" text-anchor="start" x="1294.27" y="-434" font-family="Arial" font-size="15.00" fill="#bfdbfe">工作区内唯一暂存职责。保存请求输入及生成输出字节，交付可重读标识。输入与输出分别按各自寿命释放。候选的业务身份、成员关系和有效性由资产任务记录管理。</text>
</g>
<!-- entities -->
<g id="node8" class="node">
<title>entities</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2899.99,-544 2349.73,-544 2349.73,-364 2899.99,-364 2899.99,-544"/>
<text xml:space="preserve" text-anchor="start" x="2558.18" y="-493" font-family="Arial" font-size="20.00" fill="#eff6ff">第二层：工程实体</text>
<text xml:space="preserve" text-anchor="start" x="2429.83" y="-470" font-family="Arial" font-size="15.00" fill="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID</text>
<text xml:space="preserve" text-anchor="start" x="2419.82" y="-452" font-family="Arial" font-size="15.00" fill="#bfdbfe">和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity</text>
<text xml:space="preserve" text-anchor="start" x="2369.79" y="-434" font-family="Arial" font-size="15.00" fill="#bfdbfe">是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity</text>
<text xml:space="preserve" text-anchor="start" x="2489.42" y="-416" font-family="Arial" font-size="15.00" fill="#bfdbfe">与 ToolkitEntity 直接继承，TS/HTML 视图经</text>
<text xml:space="preserve" text-anchor="start" x="2584.01" y="-398" font-family="Arial" font-size="15.00" fill="#bfdbfe">ToolkitEntity</text>
</g>
<!-- asset_generation -->
<g id="node9" class="node">
<title>asset_generation</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1163.89,-544 687.82,-544 687.82,-364 1163.89,-364 1163.89,-544"/>
<text xml:space="preserve" text-anchor="start" x="850.84" y="-484" font-family="Arial" font-size="20.00" fill="#eff6ff">生成能力与远端执行</text>
<text xml:space="preserve" text-anchor="start" x="713.32" y="-461" font-family="Arial" font-size="15.00" fill="#bfdbfe">能力定义输入角色、输出分组和验收语义。工作流绑定选择对应提供者的原生</text>
<text xml:space="preserve" text-anchor="start" x="796.22" y="-443" font-family="Arial" font-size="15.00" fill="#bfdbfe">graph。Toolkit 侧复用 Node.js、Effect 和</text>
<text xml:space="preserve" text-anchor="start" x="707.88" y="-425" font-family="Arial" font-size="15.00" fill="#bfdbfe">CanvasKit。生成、处理和打包避免新增 Python 运行时、包、子进程或本地</text>
<text xml:space="preserve" text-anchor="start" x="890.44" y="-407" font-family="Arial" font-size="15.00" fill="#bfdbfe">ComfyUI。</text>
</g>
<!-- renderer -->
<g id="node10" class="node">
<title>renderer</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="562.71,-220 15,-220 15,-40 562.71,-40 562.71,-220"/>
<text xml:space="preserve" text-anchor="start" x="194.94" y="-160" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas CPU 渲染引擎</text>
<text xml:space="preserve" text-anchor="start" x="270.1" y="-137" font-family="Arial" font-size="15.00" fill="#bfdbfe">结构化</text>
<text xml:space="preserve" text-anchor="start" x="51.29" y="-119" font-family="Arial" font-size="15.00" fill="#bfdbfe">CanvasDocument、viewport、资源字节与调色板、固定字体、显式时间输入，经</text>
<text xml:space="preserve" text-anchor="start" x="178.82" y="-101" font-family="Arial" font-size="15.00" fill="#bfdbfe">CanvasKit/Skia CPU surface 输出</text>
<text xml:space="preserve" text-anchor="start" x="35.06" y="-83" font-family="Arial" font-size="15.00" fill="#bfdbfe">PNG、尺寸、资源指纹与诊断。渲染会话拥有临时布局与图形资源；调用方提供完整输入。</text>
</g>
<!-- logic&#45;&gt;logic_1 -->
<g id="edge1" class="edge">
<title>logic&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1637.86,-1311.95C1637.86,-1276.63 1637.86,-1235.84 1637.86,-1199.58"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1640.48,-1200.01 1637.86,-1192.51 1635.23,-1200.01 1640.48,-1200.01"/>
</g>
<!-- logic_1&#45;&gt;assets -->
<g id="edge2" class="edge">
<title>logic_1&#45;&gt;assets</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1460.16,-1009.67C1374.18,-966.64 1270.98,-914.99 1183.82,-871.37"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1185.22,-869.13 1177.34,-868.12 1182.87,-873.83 1185.22,-869.13"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1336.58,-926.8 1336.58,-949.6 1459.27,-949.6 1459.27,-926.8 1336.58,-926.8"/>
<text xml:space="preserve" text-anchor="start" x="1339.58" y="-932.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">工作区装配及命令分发</text>
</g>
<!-- logic_1&#45;&gt;editing -->
<g id="edge3" class="edge">
<title>logic_1&#45;&gt;editing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1774.81,-1009.67C1840.66,-966.9 1919.64,-915.61 1986.55,-872.16"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1987.67,-874.56 1992.53,-868.28 1984.81,-870.16 1987.67,-874.56"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1899.67,-926.8 1899.67,-949.6 2223.86,-949.6 2223.86,-926.8 1899.67,-926.8"/>
<text xml:space="preserve" text-anchor="start" x="1902.67" y="-932.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">WorkspaceServices.ts 装配编辑；Host.ts 提交业务命令</text>
</g>
<!-- logic_1&#45;&gt;asset_processing -->
<g id="edge4" class="edge">
<title>logic_1&#45;&gt;asset_processing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1389.44,-1077.67C1085.59,-1047.43 594.4,-982.12 454.84,-866.8 360.38,-788.75 319.23,-648.86 301.61,-554.01"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="304.23,-553.73 300.31,-546.81 299.06,-554.66 304.23,-553.73"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="454.84,-765.4 454.84,-788.2 565.86,-788.2 565.86,-765.4 454.84,-765.4"/>
<text xml:space="preserve" text-anchor="start" x="457.84" y="-771.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">共享工作区处理服务</text>
</g>
<!-- logic_1&#45;&gt;asset_candidates -->
<g id="edge5" class="edge">
<title>logic_1&#45;&gt;asset_candidates</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1646.18,-1009.65C1654.86,-925.85 1670.36,-797.05 1692.84,-686.8 1701.83,-642.68 1714.61,-594.59 1726.39,-553.71"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1728.87,-554.59 1728.44,-546.65 1723.83,-553.13 1728.87,-554.59"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1692.84,-765.4 1692.84,-788.2 1803.86,-788.2 1803.86,-765.4 1692.84,-765.4"/>
<text xml:space="preserve" text-anchor="start" x="1695.84" y="-771.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">共享工作区暂存服务</text>
</g>
<!-- logic_1&#45;&gt;entities -->
<g id="edge6" class="edge">
<title>logic_1&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1886.23,-1055.29C2096.94,-1013.87 2377.72,-946.1 2459.86,-866.8 2547.05,-782.63 2589.39,-646.35 2609.08,-553.82"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2611.63,-554.45 2610.58,-546.57 2606.49,-553.38 2611.63,-554.45"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2570.44,-765.4 2570.44,-788.2 2865.07,-788.2 2865.07,-765.4 2570.44,-765.4"/>
<text xml:space="preserve" text-anchor="start" x="2573.44" y="-771.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">Host 主动重读实体；WorkspaceServices 读取状态</text>
</g>
<!-- assets&#45;&gt;asset_processing -->
<g id="edge8" class="edge">
<title>assets&#45;&gt;asset_processing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M792.39,-686.92C747.83,-667.3 701,-646.5 657.47,-626.8 601.99,-601.69 542.04,-574 486.94,-548.31"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="488.08,-545.95 480.17,-545.16 485.86,-550.71 488.08,-545.95"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="657.47,-604 657.47,-626.8 931.86,-626.8 931.86,-604 657.47,-604"/>
<text xml:space="preserve" text-anchor="start" x="660.47" y="-609.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">交付候选文件组与验收要求，或选定图片与切片参数</text>
</g>
<!-- assets&#45;&gt;asset_candidates -->
<g id="edge9" class="edge">
<title>assets&#45;&gt;asset_candidates</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1171.07,-686.85C1227.74,-659.08 1291.28,-629.16 1350.49,-604 1395.86,-584.72 1444.66,-565.53 1492.16,-547.66"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1493.02,-550.14 1499.12,-545.05 1491.18,-545.23 1493.02,-550.14"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1350.49,-604 1350.49,-626.8 1554.86,-626.8 1554.86,-604 1350.49,-604"/>
<text xml:space="preserve" text-anchor="start" x="1353.49" y="-609.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">持有暂存标识并按候选寿命读取与释放</text>
</g>
<!-- assets&#45;&gt;asset_generation -->
<g id="edge7" class="edge">
<title>assets&#45;&gt;asset_generation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M977.18,-686.87C968.04,-645.58 957.14,-596.35 947.75,-553.9"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="950.36,-553.54 946.17,-546.79 945.23,-554.68 950.36,-553.54"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="963.49,-604 963.49,-626.8 1121.18,-626.8 1121.18,-604 963.49,-604"/>
<text xml:space="preserve" text-anchor="start" x="966.49" y="-609.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">将生成及评阅委托给能力入口</text>
</g>
<!-- editing&#45;&gt;entities -->
<g id="edge10" class="edge">
<title>editing&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2260.14,-686.87C2299.67,-659.89 2343.5,-630.41 2384.16,-604 2411.8,-586.05 2441.48,-567.27 2470.23,-549.34"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2471.57,-551.6 2476.55,-545.41 2468.79,-547.15 2471.57,-551.6"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2384.16,-604 2384.16,-626.8 2541.86,-626.8 2541.86,-604 2384.16,-604"/>
<text xml:space="preserve" text-anchor="start" x="2387.16" y="-609.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">编辑候选经唯一实体入口提交</text>
</g>
<!-- asset_processing&#45;&gt;renderer -->
<g id="edge12" class="edge">
<title>asset_processing&#45;&gt;renderer</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M288.86,-364.16C288.86,-322.63 288.86,-273.02 288.86,-230.26"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="291.48,-230.36 288.86,-222.86 286.23,-230.36 291.48,-230.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="288.86,-281.2 288.86,-304 430.23,-304 430.23,-281.2 288.86,-281.2"/>
<text xml:space="preserve" text-anchor="start" x="291.86" y="-287" font-family="Arial" font-size="14.00" fill="#c9c9c9">复用 Canvas CPU 预览</text>
</g>
<!-- asset_generation&#45;&gt;logic_2 -->
<g id="edge11" class="edge">
<title>asset_generation&#45;&gt;logic_2</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M925.86,-364.16C925.86,-322.63 925.86,-273.02 925.86,-230.26"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="928.48,-230.36 925.86,-222.86 923.23,-230.36 928.48,-230.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="925.86,-281.2 925.86,-304 1095.22,-304 1095.22,-281.2 925.86,-281.2"/>
<text xml:space="preserve" text-anchor="start" x="928.86" y="-287" font-family="Arial" font-size="14.00" fill="#c9c9c9">注入的公开配置与独立凭据端口</text>
</g>
</g>
</svg>
`;case`assets_components`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="8194pt" height="983pt"
 viewBox="0.00 0.00 8194.00 983.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 968.25)">
<g id="clust1" class="cluster">
<title>cluster_asset_generation</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-945.2 1827,-945.2 1827,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-932.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">生成能力与远端执行</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_host</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="5562,-672 5562,-937.2 6178,-937.2 6178,-672 5562,-672"/>
<text xml:space="preserve" text-anchor="start" x="5570" y="-924.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">工作区 HOST</text>
</g>
<g id="clust3" class="cluster">
<title>cluster_assets</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="3050,-8 3050,-613.2 6353,-613.2 6353,-8 3050,-8"/>
<text xml:space="preserve" text-anchor="start" x="3058" y="-600.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">生成任务与候选选择</text>
</g>
<g id="clust4" class="cluster">
<title>cluster_editing</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="6698,-340 6698,-605.2 7240,-605.2 7240,-340 6698,-340"/>
<text xml:space="preserve" text-anchor="start" x="6706" y="-592.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">编辑业务</text>
</g>
<g id="clust5" class="cluster">
<title>cluster_entities</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="6361,-16 6361,-281.2 7577,-281.2 7577,-16 6361,-16"/>
<text xml:space="preserve" text-anchor="start" x="6369" y="-268.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">第二层：工程实体</text>
</g>
<!-- entry -->
<g id="node1" class="node">
<title>entry</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1787.13,-884 996.87,-884 996.87,-704 1787.13,-704 1787.13,-884"/>
<text xml:space="preserve" text-anchor="start" x="1316.99" y="-797" font-family="Arial" font-size="20.00" fill="#eff6ff">生成与评阅调用入口</text>
<text xml:space="preserve" text-anchor="start" x="1016.93" y="-774" font-family="Arial" font-size="15.00" fill="#bfdbfe">以明确能力和工作流准备原生执行。生成将输出角色交给能力分组。评阅在明确的评阅工作流中取得观察意见，保持所选候选内容不变。</text>
</g>
<!-- workflows -->
<g id="node2" class="node">
<title>workflows</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="555.86,-552 48.14,-552 48.14,-372 555.86,-372 555.86,-552"/>
<text xml:space="preserve" text-anchor="start" x="243.66" y="-492" font-family="Arial" font-size="20.00" fill="#eff6ff">生产工作流绑定</text>
<text xml:space="preserve" text-anchor="start" x="220.73" y="-469" font-family="Arial" font-size="15.00" fill="#bfdbfe">按显式提供者和 workflowId</text>
<text xml:space="preserve" text-anchor="start" x="104.02" y="-451" font-family="Arial" font-size="15.00" fill="#bfdbfe">选择已验证条目，绑定输入角色、模型节点及输出角色。RunningHub</text>
<text xml:space="preserve" text-anchor="start" x="127.38" y="-433" font-family="Arial" font-size="15.00" fill="#bfdbfe">用实际模型清单、账户收藏及六个月窗口校核。Comfy Cloud</text>
<text xml:space="preserve" text-anchor="start" x="68.19" y="-415" font-family="Arial" font-size="15.00" fill="#bfdbfe">核对其托管节点、模型和实际产物。向执行边界交付 graph、上传描述和输出映射。</text>
</g>
<!-- transport -->
<g id="node3" class="node">
<title>transport</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1787.13,-552 996.87,-552 996.87,-372 1787.13,-372 1787.13,-552"/>
<text xml:space="preserve" text-anchor="start" x="1301.99" y="-483" font-family="Arial" font-size="20.00" fill="#eff6ff">Comfy 提供者执行边界</text>
<text xml:space="preserve" text-anchor="start" x="1195.67" y="-460" font-family="Arial" font-size="15.00" fill="#bfdbfe">按显式配置调用一个提供者，以 Node fetch、AbortSignal、Effect</text>
<text xml:space="preserve" text-anchor="start" x="1303.23" y="-442" font-family="Arial" font-size="15.00" fill="#bfdbfe">和 Zod 执行该提供者的 HTTP</text>
<text xml:space="preserve" text-anchor="start" x="1016.93" y="-424" font-family="Arial" font-size="15.00" fill="#bfdbfe">协议。交付带提供者身份的远端任务标识、执行及取消事实、具名输出字节流。提供者错误原样进入本次执行结果，选择不会自动切换。</text>
</g>
<!-- capabilities -->
<g id="node4" class="node">
<title>capabilities</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1351.42,-228 98.58,-228 98.58,-48 1351.42,-48 1351.42,-228"/>
<text xml:space="preserve" text-anchor="start" x="649.99" y="-141" font-family="Arial" font-size="20.00" fill="#eff6ff">能力输入与候选分组</text>
<text xml:space="preserve" text-anchor="start" x="118.63" y="-118" font-family="Arial" font-size="15.00" fill="#bfdbfe">定义原图、风格参考或遮罩的输入角色、必需输出、可选候选分组及可声明的质量要求。单张贴图、序列帧和互相依赖的模型文件组各由对应能力确定成员。按工作流交付的输出角色组装并检查完整性，再交给本地校验。</text>
</g>
<!-- asset_commands -->
<g id="node5" class="node">
<title>asset_commands</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="6146.36,-884 5593.64,-884 5593.64,-704 6146.36,-704 6146.36,-884"/>
<text xml:space="preserve" text-anchor="start" x="5754.98" y="-806" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 资产命令与工程提交协调</text>
<text xml:space="preserve" text-anchor="start" x="5613.7" y="-783" font-family="Arial" font-size="15.00" fill="#bfdbfe">接受确认后在工作区执行，先进入工程编排边界再取得候选消费许可，固定候选内容并走共享</text>
<text xml:space="preserve" text-anchor="start" x="5638.69" y="-765" font-family="Arial" font-size="15.00" fill="#bfdbfe">Editing 提交。统一交付实际提交及视图刷新结果，通过提交标识向候选交付回执。</text>
</g>
<!-- scheduler -->
<g id="node6" class="node">
<title>scheduler</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4355.68,-552 3090.32,-552 3090.32,-372 4355.68,-372 4355.68,-552"/>
<text xml:space="preserve" text-anchor="start" x="3689.66" y="-483" font-family="Arial" font-size="20.00" fill="#eff6ff">生成调度</text>
<text xml:space="preserve" text-anchor="start" x="3514.61" y="-460" font-family="Arial" font-size="15.00" fill="#bfdbfe">接受前接管请求输入字节，接受后由 Host Scope 持有 Fiber。以 Effect</text>
<text xml:space="preserve" text-anchor="start" x="3684.23" y="-442" font-family="Arial" font-size="15.00" fill="#bfdbfe">Semaphore</text>
<text xml:space="preserve" text-anchor="start" x="3110.38" y="-424" font-family="Arial" font-size="15.00" fill="#bfdbfe">限制同时运行的生成任务为四个。调用方中断只结束等待，显式取消停止本地任务并交付已知的远端停止事实。执行结果通过能力合同组装并校验，整批成功后登记候选；失败释放本次未交付产物。状态查询读取任务事实。</text>
</g>
<!-- confirmation -->
<g id="node7" class="node">
<title>confirmation</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5630.67,-552 4465.33,-552 4465.33,-372 5630.67,-372 5630.67,-552"/>
<text xml:space="preserve" text-anchor="start" x="4989.66" y="-465" font-family="Arial" font-size="20.00" fill="#eff6ff">候选确认与保留</text>
<text xml:space="preserve" text-anchor="start" x="4485.39" y="-442" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有候选消费许可并按其身份固定已校验的整组字节。确认受理时记录工程提交标识，按工程回执归还可用性或消费候选。预览、确认和丢弃协调同一候选寿命，工程给出可重试结果后才可重新接受确认。</text>
</g>
<!-- review -->
<g id="node8" class="node">
<title>review</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="6313.36,-552 5740.64,-552 5740.64,-372 6313.36,-372 6313.36,-552"/>
<text xml:space="preserve" text-anchor="start" x="5951.99" y="-474" font-family="Arial" font-size="20.00" fill="#eff6ff">选定候选的只读操作</text>
<text xml:space="preserve" text-anchor="start" x="5908.23" y="-451" font-family="Arial" font-size="15.00" fill="#bfdbfe">按候选身份读取已校验图片。切片预览交付</text>
<text xml:space="preserve" text-anchor="start" x="5760.7" y="-433" font-family="Arial" font-size="15.00" fill="#bfdbfe">PNG，远端视觉评阅交付观察意见。可重做预览或评阅，结果独立于生成任务终态及工程提交。</text>
</g>
<!-- contracts -->
<g id="node9" class="node">
<title>contracts</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5486.89,-228 4609.11,-228 4609.11,-48 5486.89,-48 5486.89,-228"/>
<text xml:space="preserve" text-anchor="start" x="4989.66" y="-150" font-family="Arial" font-size="20.00" fill="#eff6ff">任务与候选合同</text>
<text xml:space="preserve" text-anchor="start" x="4930.86" y="-127" font-family="Arial" font-size="15.00" fill="#bfdbfe">taskId 查询一次生成执行。candidateId</text>
<text xml:space="preserve" text-anchor="start" x="4629.17" y="-109" font-family="Arial" font-size="15.00" fill="#bfdbfe">选择一件已经通过校验的候选。候选记录成员角色与暂存标识，整个文件组作为一个选择和导入单位。生成诊断、候选可用性与工程提交回执各自交付。</text>
</g>
<!-- asset_import -->
<g id="node10" class="node">
<title>asset_import</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="7207.85,-552 6730.15,-552 6730.15,-372 7207.85,-372 7207.85,-552"/>
<text xml:space="preserve" text-anchor="start" x="6902.32" y="-483" font-family="Arial" font-size="20.00" fill="#eff6ff">工程资产导入准备</text>
<text xml:space="preserve" text-anchor="start" x="6760.2" y="-460" font-family="Arial" font-size="15.00" fill="#bfdbfe">消费已校验的具名文件组、目标工程相对路径和写入意图。按真实 CreatAI</text>
<text xml:space="preserve" text-anchor="start" x="6796.87" y="-442" font-family="Arial" font-size="15.00" fill="#bfdbfe">格式与目录基准准备统一 EntityChange，包含资源、GUID</text>
<text xml:space="preserve" text-anchor="start" x="6750.21" y="-424" font-family="Arial" font-size="15.00" fill="#bfdbfe">和由明确意图要求的引用操作。复用现有实体提交，返回实际重读的资源身份。</text>
</g>
<!-- transaction -->
<g id="node11" class="node">
<title>transaction</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="7545.41,-228 6392.59,-228 6392.59,-48 7545.41,-48 7545.41,-228"/>
<text xml:space="preserve" text-anchor="start" x="6910.66" y="-159" font-family="Arial" font-size="20.00" fill="#eff6ff">提交与实际重读</text>
<text xml:space="preserve" text-anchor="start" x="6863.53" y="-136" font-family="Arial" font-size="15.00" fill="#bfdbfe">接受 Editing 的唯一 EntityChange</text>
<text xml:space="preserve" text-anchor="start" x="6412.64" y="-118" font-family="Arial" font-size="15.00" fill="#bfdbfe">候选，在实体许可内核对完整基准、写入并重读实际文件。按提交标识保留写入与重读阶段结果。重读失败时保留本次提交的预期效果，在同一实体服务重建后核对实际文件、目录、资源身份和引用，向</text>
<text xml:space="preserve" text-anchor="start" x="6763.96" y="-100" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 交付实际变化或冲突。原写入结果保持可查询，原候选只应用一次。</text>
</g>
<!-- inspection -->
<g id="node12" class="node">
<title>inspection</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="8130.03,-884 7673.97,-884 7673.97,-704 8130.03,-704 8130.03,-884"/>
<text xml:space="preserve" text-anchor="start" x="7843.66" y="-806" font-family="Arial" font-size="20.00" fill="#eff6ff">确定性内容校验</text>
<text xml:space="preserve" text-anchor="start" x="7694.03" y="-783" font-family="Arial" font-size="15.00" fill="#bfdbfe">按已分组的成员和要求解码并交付实测信息。图片核对格式、尺寸和 alpha</text>
<text xml:space="preserve" text-anchor="start" x="7695.71" y="-765" font-family="Arial" font-size="15.00" fill="#bfdbfe">像素。音视频和模型组根据发布格式及真实产物选择解码与引用校验能力。</text>
</g>
<!-- slice -->
<g id="node13" class="node">
<title>slice</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="8164.2,-552 7639.8,-552 7639.8,-372 8164.2,-372 8164.2,-552"/>
<text xml:space="preserve" text-anchor="start" x="7823.64" y="-483" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas 九宫格预览</text>
<text xml:space="preserve" text-anchor="start" x="7739.45" y="-460" font-family="Arial" font-size="15.00" fill="#bfdbfe">用候选图片、slicedBorderLB/RT、slicedRectLB/RT</text>
<text xml:space="preserve" text-anchor="start" x="7659.85" y="-442" font-family="Arial" font-size="15.00" fill="#bfdbfe">和目标尺寸装配 CanvasDocument。文档内临时引用绑定实际图片字节。唯一 CPU</text>
<text xml:space="preserve" text-anchor="start" x="7815.72" y="-424" font-family="Arial" font-size="15.00" fill="#bfdbfe">renderer 交付多尺寸 PNG。</text>
</g>
<!-- storage -->
<g id="node14" class="node">
<title>storage</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="8148.36,-228 7655.64,-228 7655.64,-48 8148.36,-48 8148.36,-228"/>
<text xml:space="preserve" text-anchor="start" x="7818.65" y="-150" font-family="Arial" font-size="20.00" fill="#eff6ff">暂存标识与独立字节流</text>
<text xml:space="preserve" text-anchor="start" x="7675.69" y="-127" font-family="Arial" font-size="15.00" fill="#bfdbfe">单次消费原始字节流，按暂存标识打开独立读取流。释放指定内容，Host Scope</text>
<text xml:space="preserve" text-anchor="start" x="7779.48" y="-109" font-family="Arial" font-size="15.00" fill="#bfdbfe">结束时回收所属暂存。绝对路径限文件 IO。</text>
</g>
<!-- runninghub -->
<g id="node15" class="node">
<title>runninghub</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2424.86,-228 1867.14,-228 1867.14,-48 2424.86,-48 2424.86,-228"/>
<text xml:space="preserve" text-anchor="start" x="2029.29" y="-159" font-family="Arial" font-size="20.00" fill="#eff6ff">RunningHub 原生 ComfyUI</text>
<text xml:space="preserve" text-anchor="start" x="1963.86" y="-136" font-family="Arial" font-size="15.00" fill="#bfdbfe">执行已验证的原生 API graph。使用 /proxy 或 /proxy&#45;plus 的</text>
<text xml:space="preserve" text-anchor="start" x="2034.7" y="-118" font-family="Arial" font-size="15.00" fill="#bfdbfe">upload/image、prompt、history 和</text>
<text xml:space="preserve" text-anchor="start" x="1887.2" y="-100" font-family="Arial" font-size="15.00" fill="#bfdbfe">view。公共模型清单仅供核对，账户收藏是独立事实。远端取消以已核实的任务级接口为准。</text>
</g>
<!-- comfy_cloud -->
<g id="node16" class="node">
<title>comfy_cloud</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2959.61,-228 2534.39,-228 2534.39,-48 2959.61,-48 2959.61,-228"/>
<text xml:space="preserve" text-anchor="start" x="2669.75" y="-150" font-family="Arial" font-size="20.00" fill="#eff6ff">官方 Comfy Cloud</text>
<text xml:space="preserve" text-anchor="start" x="2554.86" y="-127" font-family="Arial" font-size="15.00" fill="#bfdbfe">通过官方 Comfy API v2 执行工作流。使用 Bearer 凭据、assets</text>
<text xml:space="preserve" text-anchor="start" x="2554.45" y="-109" font-family="Arial" font-size="15.00" fill="#bfdbfe">上传及下载、jobs 提交及查询。任务级取消以 job 的实际状态为准。</text>
</g>
<!-- entry&#45;&gt;workflows -->
<g id="edge3" class="edge">
<title>entry&#45;&gt;workflows</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M997.09,-752.93C861.19,-730.77 710.19,-696.59 578.63,-644 524.7,-622.44 470.18,-589.64 423.96,-557.86"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="425.57,-555.78 417.92,-553.66 422.58,-560.1 425.57,-555.78"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="578.63,-621.2 578.63,-644 748,-644 748,-621.2 578.63,-621.2"/>
<text xml:space="preserve" text-anchor="start" x="581.63" y="-627" font-family="Arial" font-size="14.00" fill="#c9c9c9">选择并绑定已验证的具体工作流</text>
</g>
<!-- entry&#45;&gt;transport -->
<g id="edge4" class="edge">
<title>entry&#45;&gt;transport</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1392,-704.13C1392,-660.3 1392,-607.28 1392,-562.14"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1394.63,-562.27 1392,-554.77 1389.38,-562.27 1394.63,-562.27"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1392,-621.2 1392,-644 1573.03,-644 1573.03,-621.2 1392,-621.2"/>
<text xml:space="preserve" text-anchor="start" x="1395" y="-627" font-family="Arial" font-size="14.00" fill="#c9c9c9">交付原生执行输入并接收远端输出</text>
</g>
<!-- entry&#45;&gt;capabilities -->
<g id="edge5" class="edge">
<title>entry&#45;&gt;capabilities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M997.07,-724.5C934.73,-698.44 876.08,-662.57 830.98,-613.2 737.37,-510.74 720.31,-344.12 720.07,-238.13"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="722.69,-238.28 720.09,-230.77 717.44,-238.26 722.69,-238.28"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="830.98,-450.6 830.98,-473.4 942,-473.4 942,-450.6 830.98,-450.6"/>
<text xml:space="preserve" text-anchor="start" x="833.98" y="-456.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">组装并验证候选成员</text>
</g>
<!-- workflows&#45;&gt;capabilities -->
<g id="edge8" class="edge">
<title>workflows&#45;&gt;capabilities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M418.71,-372.16C475.11,-329.22 542.86,-277.65 600.28,-233.94"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="601.52,-236.29 605.9,-229.66 598.34,-232.12 601.52,-236.29"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="526.18,-289.2 526.18,-312 660.54,-312 660.54,-289.2 526.18,-289.2"/>
<text xml:space="preserve" text-anchor="start" x="529.18" y="-295" font-family="Arial" font-size="14.00" fill="#c9c9c9">核对能力角色与候选合同</text>
</g>
<!-- transport&#45;&gt;runninghub -->
<g id="edge9" class="edge">
<title>transport&#45;&gt;runninghub</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1631.53,-372.08C1703.55,-344.19 1782.43,-312.49 1854,-281.2 1888.62,-266.06 1925.13,-249.11 1960.15,-232.32"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1961.16,-234.75 1966.78,-229.14 1958.88,-230.02 1961.16,-234.75"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1829.51,-289.2 1829.51,-312 2138.92,-312 2138.92,-289.2 1829.51,-289.2"/>
<text xml:space="preserve" text-anchor="start" x="1832.51" y="-295" font-family="Arial" font-size="14.00" fill="#c9c9c9">原生代理上传、prompt、history、view 与公开模型事实</text>
</g>
<!-- transport&#45;&gt;comfy_cloud -->
<g id="edge10" class="edge">
<title>transport&#45;&gt;comfy_cloud</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1786.94,-427.05C1996.82,-401.25 2256.85,-356.78 2480,-281.2 2517.37,-268.54 2555.81,-251.07 2591.46,-232.69"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2592.34,-235.19 2597.78,-229.4 2589.91,-230.53 2592.34,-235.19"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2451.96,-289.2 2451.96,-312 2714.71,-312 2714.71,-289.2 2451.96,-289.2"/>
<text xml:space="preserve" text-anchor="start" x="2454.96" y="-295" font-family="Arial" font-size="14.00" fill="#c9c9c9">Comfy API v2 的 assets、jobs 与任务级取消</text>
</g>
<!-- asset_commands&#45;&gt;confirmation -->
<g id="edge6" class="edge">
<title>asset_commands&#45;&gt;confirmation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5648.37,-704.02C5534.13,-658.16 5394.91,-602.27 5279.31,-555.86"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5280.36,-553.46 5272.43,-553.1 5278.41,-558.33 5280.36,-553.46"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5483.65,-621.2 5483.65,-644 5641.34,-644 5641.34,-621.2 5483.65,-621.2"/>
<text xml:space="preserve" text-anchor="start" x="5486.65" y="-627" font-family="Arial" font-size="14.00" fill="#c9c9c9">固定候选并交付工程提交回执</text>
</g>
<!-- asset_commands&#45;&gt;asset_import -->
<g id="edge7" class="edge">
<title>asset_commands&#45;&gt;asset_import</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M6146.26,-710.05C6322.78,-657.04 6549.75,-588.89 6720.58,-537.6"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6721.13,-540.17 6727.56,-535.5 6719.62,-535.14 6721.13,-540.17"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="6419.5,-621.2 6419.5,-644 6590.42,-644 6590.42,-621.2 6419.5,-621.2"/>
<text xml:space="preserve" text-anchor="start" x="6422.5" y="-627" font-family="Arial" font-size="14.00" fill="#c9c9c9">由 Host 准备导入并走共享提交</text>
</g>
<!-- scheduler&#45;&gt;contracts -->
<g id="edge11" class="edge">
<title>scheduler&#45;&gt;contracts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4089.01,-372.05C4270.37,-327.98 4489.07,-274.83 4671.8,-230.42"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4672.24,-233.02 4678.9,-228.7 4671,-227.92 4672.24,-233.02"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4425.23,-289.2 4425.23,-312 4571.26,-312 4571.26,-289.2 4425.23,-289.2"/>
<text xml:space="preserve" text-anchor="start" x="4428.23" y="-295" font-family="Arial" font-size="14.00" fill="#c9c9c9">登记独立的任务和候选事实</text>
</g>
<!-- confirmation&#45;&gt;contracts -->
<g id="edge12" class="edge">
<title>confirmation&#45;&gt;contracts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5048,-372.16C5048,-330.63 5048,-281.02 5048,-238.26"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5050.63,-238.36 5048,-230.86 5045.38,-238.36 5050.63,-238.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5048,-289.2 5048,-312 5240.7,-312 5240.7,-289.2 5048,-289.2"/>
<text xml:space="preserve" text-anchor="start" x="5051" y="-295" font-family="Arial" font-size="14.00" fill="#c9c9c9">按候选标识协调消费及关联工程提交</text>
</g>
<!-- review&#45;&gt;contracts -->
<g id="edge13" class="edge">
<title>review&#45;&gt;contracts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5779.65,-372.06C5748.19,-361.09 5716.38,-350.17 5686,-340 5576.14,-303.22 5455.02,-264.58 5348.09,-231.12"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5348.95,-228.63 5341.01,-228.9 5347.39,-233.65 5348.95,-228.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5599.63,-289.2 5599.63,-312 5687.31,-312 5687.31,-289.2 5599.63,-289.2"/>
<text xml:space="preserve" text-anchor="start" x="5602.63" y="-295" font-family="Arial" font-size="14.00" fill="#c9c9c9">选择已校验候选</text>
</g>
<!-- asset_import&#45;&gt;transaction -->
<g id="edge14" class="edge">
<title>asset_import&#45;&gt;transaction</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M6969,-372.16C6969,-330.63 6969,-281.02 6969,-238.26"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6971.63,-238.36 6969,-230.86 6966.38,-238.36 6971.63,-238.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="6969,-289.2 6969,-312 7138.37,-312 7138.37,-289.2 6969,-289.2"/>
<text xml:space="preserve" text-anchor="start" x="6972" y="-295" font-family="Arial" font-size="14.00" fill="#c9c9c9">复用实体提交、重读及工程恢复</text>
</g>
<!-- inspection&#45;&gt;slice -->
<!-- slice&#45;&gt;storage -->
</g>
</svg>
`;case`asset_generation_flow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="6044pt" height="1118pt"
 viewBox="0.00 0.00 6044.00 1118.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1103.05)">
<!-- logic -->
<g id="node1" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="526.05,-642 0,-642 0,-462 526.05,-462 526.05,-642"/>
<text xml:space="preserve" text-anchor="start" x="173.02" y="-573" font-family="Arial" font-size="20.00" fill="#eff6ff">工具合同与 HTTP 接入</text>
<text xml:space="preserve" text-anchor="start" x="95.07" y="-550" font-family="Arial" font-size="15.00" fill="#bfdbfe">实现 HTTP 工具合同；请求生命周期受 Host 控制。patch</text>
<text xml:space="preserve" text-anchor="start" x="45.48" y="-532" font-family="Arial" font-size="15.00" fill="#bfdbfe">匹配只在单次请求内消费原视图文本与顺序编辑，输出完整更新文本后经 Host</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-514" font-family="Arial" font-size="15.00" fill="#bfdbfe">准备候选，不读取或写入工程，不拥有分析、缓存或提交。stdio 原型不属于现役架构。</text>
</g>
<!-- logic_1 -->
<g id="node2" class="node">
<title>logic_1</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1368.65,-642 871.76,-642 871.76,-462 1368.65,-462 1368.65,-642"/>
<text xml:space="preserve" text-anchor="start" x="1030.18" y="-573" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 组合根与受控入口</text>
<text xml:space="preserve" text-anchor="start" x="941.8" y="-550" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer</text>
<text xml:space="preserve" text-anchor="start" x="891.81" y="-532" font-family="Arial" font-size="15.00" fill="#bfdbfe">共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由</text>
<text xml:space="preserve" text-anchor="start" x="1002.68" y="-514" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 主动分派，工程状态经实体层读取。</text>
</g>
<!-- scheduler -->
<g id="node3" class="node">
<title>scheduler</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2997.4,-642 1732.05,-642 1732.05,-462 2997.4,-462 2997.4,-642"/>
<text xml:space="preserve" text-anchor="start" x="2331.38" y="-573" font-family="Arial" font-size="20.00" fill="#eff6ff">生成调度</text>
<text xml:space="preserve" text-anchor="start" x="2156.33" y="-550" font-family="Arial" font-size="15.00" fill="#bfdbfe">接受前接管请求输入字节，接受后由 Host Scope 持有 Fiber。以 Effect</text>
<text xml:space="preserve" text-anchor="start" x="2325.95" y="-532" font-family="Arial" font-size="15.00" fill="#bfdbfe">Semaphore</text>
<text xml:space="preserve" text-anchor="start" x="1752.1" y="-514" font-family="Arial" font-size="15.00" fill="#bfdbfe">限制同时运行的生成任务为四个。调用方中断只结束等待，显式取消停止本地任务并交付已知的远端停止事实。执行结果通过能力合同组装并校验，整批成功后登记候选；失败释放本次未交付产物。状态查询读取任务事实。</text>
</g>
<!-- storage -->
<g id="node4" class="node">
<title>storage</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4094.27,-1088 3601.54,-1088 3601.54,-908 4094.27,-908 4094.27,-1088"/>
<text xml:space="preserve" text-anchor="start" x="3764.56" y="-1010" font-family="Arial" font-size="20.00" fill="#eff6ff">暂存标识与独立字节流</text>
<text xml:space="preserve" text-anchor="start" x="3621.6" y="-987" font-family="Arial" font-size="15.00" fill="#bfdbfe">单次消费原始字节流，按暂存标识打开独立读取流。释放指定内容，Host Scope</text>
<text xml:space="preserve" text-anchor="start" x="3725.38" y="-969" font-family="Arial" font-size="15.00" fill="#bfdbfe">结束时回收所属暂存。绝对路径限文件 IO。</text>
</g>
<!-- entry -->
<g id="node5" class="node">
<title>entry</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4243.04,-782 3452.78,-782 3452.78,-602 4243.04,-602 4243.04,-782"/>
<text xml:space="preserve" text-anchor="start" x="3772.89" y="-695" font-family="Arial" font-size="20.00" fill="#eff6ff">生成与评阅调用入口</text>
<text xml:space="preserve" text-anchor="start" x="3472.83" y="-672" font-family="Arial" font-size="15.00" fill="#bfdbfe">以明确能力和工作流准备原生执行。生成将输出角色交给能力分组。评阅在明确的评阅工作流中取得观察意见，保持所选候选内容不变。</text>
</g>
<!-- workflows -->
<g id="node6" class="node">
<title>workflows</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5641.14,-1076 5133.42,-1076 5133.42,-896 5641.14,-896 5641.14,-1076"/>
<text xml:space="preserve" text-anchor="start" x="5328.94" y="-1016" font-family="Arial" font-size="20.00" fill="#eff6ff">生产工作流绑定</text>
<text xml:space="preserve" text-anchor="start" x="5306.01" y="-993" font-family="Arial" font-size="15.00" fill="#bfdbfe">按显式提供者和 workflowId</text>
<text xml:space="preserve" text-anchor="start" x="5189.3" y="-975" font-family="Arial" font-size="15.00" fill="#bfdbfe">选择已验证条目，绑定输入角色、模型节点及输出角色。RunningHub</text>
<text xml:space="preserve" text-anchor="start" x="5212.66" y="-957" font-family="Arial" font-size="15.00" fill="#bfdbfe">用实际模型清单、账户收藏及六个月窗口校核。Comfy Cloud</text>
<text xml:space="preserve" text-anchor="start" x="5153.47" y="-939" font-family="Arial" font-size="15.00" fill="#bfdbfe">核对其托管节点、模型和实际产物。向执行边界交付 graph、上传描述和输出映射。</text>
</g>
<!-- transport -->
<g id="node7" class="node">
<title>transport</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5782.41,-773 4992.15,-773 4992.15,-593 5782.41,-593 5782.41,-773"/>
<text xml:space="preserve" text-anchor="start" x="5297.27" y="-704" font-family="Arial" font-size="20.00" fill="#eff6ff">Comfy 提供者执行边界</text>
<text xml:space="preserve" text-anchor="start" x="5190.96" y="-681" font-family="Arial" font-size="15.00" fill="#bfdbfe">按显式配置调用一个提供者，以 Node fetch、AbortSignal、Effect</text>
<text xml:space="preserve" text-anchor="start" x="5298.52" y="-663" font-family="Arial" font-size="15.00" fill="#bfdbfe">和 Zod 执行该提供者的 HTTP</text>
<text xml:space="preserve" text-anchor="start" x="5012.21" y="-645" font-family="Arial" font-size="15.00" fill="#bfdbfe">协议。交付带提供者身份的远端任务标识、执行及取消事实、具名输出字节流。提供者错误原样进入本次执行结果，选择不会自动切换。</text>
</g>
<!-- capabilities -->
<g id="node8" class="node">
<title>capabilities</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="6013.71,-474 4760.86,-474 4760.86,-294 6013.71,-294 6013.71,-474"/>
<text xml:space="preserve" text-anchor="start" x="5312.27" y="-387" font-family="Arial" font-size="20.00" fill="#eff6ff">能力输入与候选分组</text>
<text xml:space="preserve" text-anchor="start" x="4780.91" y="-364" font-family="Arial" font-size="15.00" fill="#bfdbfe">定义原图、风格参考或遮罩的输入角色、必需输出、可选候选分组及可声明的质量要求。单张贴图、序列帧和互相依赖的模型文件组各由对应能力确定成员。按工作流交付的输出角色组装并检查完整性，再交给本地校验。</text>
</g>
<!-- inspection -->
<g id="node9" class="node">
<title>inspection</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4075.94,-479 3619.88,-479 3619.88,-299 4075.94,-299 4075.94,-479"/>
<text xml:space="preserve" text-anchor="start" x="3789.56" y="-401" font-family="Arial" font-size="20.00" fill="#eff6ff">确定性内容校验</text>
<text xml:space="preserve" text-anchor="start" x="3639.94" y="-378" font-family="Arial" font-size="15.00" fill="#bfdbfe">按已分组的成员和要求解码并交付实测信息。图片核对格式、尺寸和 alpha</text>
<text xml:space="preserve" text-anchor="start" x="3641.62" y="-360" font-family="Arial" font-size="15.00" fill="#bfdbfe">像素。音视频和模型组根据发布格式及真实产物选择解码与引用校验能力。</text>
</g>
<!-- contracts -->
<g id="node10" class="node">
<title>contracts</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4286.8,-180 3409.02,-180 3409.02,0 4286.8,0 4286.8,-180"/>
<text xml:space="preserve" text-anchor="start" x="3789.56" y="-102" font-family="Arial" font-size="20.00" fill="#eff6ff">任务与候选合同</text>
<text xml:space="preserve" text-anchor="start" x="3730.77" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">taskId 查询一次生成执行。candidateId</text>
<text xml:space="preserve" text-anchor="start" x="3429.08" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">选择一件已经通过校验的候选。候选记录成员角色与暂存标识，整个文件组作为一个选择和导入单位。生成诊断、候选可用性与工程提交回执各自交付。</text>
</g>
<!-- logic&#45;&gt;logic_1 -->
<g id="edge1" class="edge">
<title>logic&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M525.84,-552C632.52,-552 755.5,-552 861.73,-552"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="861.43,-554.63 868.93,-552 861.43,-549.38 861.43,-554.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="589.05,-555 589.05,-587.8 613.05,-587.8 613.05,-555 589.05,-555"/>
<text xml:space="preserve" text-anchor="start" x="597.16" y="-568.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="616.05,-555 616.05,-587.8 808.76,-587.8 808.76,-555 616.05,-555"/>
<text xml:space="preserve" text-anchor="start" x="619.05" y="-565.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">具名请求、输入角色与本次质量要求</text>
</g>
<!-- logic&#45;&gt;logic_1 -->
<g id="edge17" class="edge">
<title>logic&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M535.67,-492.48C552.66,-490 569.56,-487.87 586.05,-486.2 685.86,-476.11 712,-475.64 811.76,-486.2 831.43,-488.28 851.7,-491.09 872,-494.39"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="535.68,-489.83 528.65,-493.53 536.45,-495.02 535.68,-489.83"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="608.6,-489.2 608.6,-522 640.18,-522 640.18,-489.2 608.6,-489.2"/>
<text xml:space="preserve" text-anchor="start" x="616.6" y="-502.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">16</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="643.18,-489.2 643.18,-522 789.2,-522 789.2,-489.2 643.18,-489.2"/>
<text xml:space="preserve" text-anchor="start" x="646.18" y="-500" font-family="Arial" font-size="14.00" fill="#c9c9c9">候选清单及已校验图片内容</text>
</g>
<!-- logic_1&#45;&gt;scheduler -->
<g id="edge2" class="edge">
<title>logic_1&#45;&gt;scheduler</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1368.44,-586.99C1388.78,-589.01 1409.04,-590.73 1428.65,-592 1523.4,-598.14 1623.61,-599.39 1721.85,-597.67"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1721.8,-600.29 1729.25,-597.53 1721.7,-595.04 1721.8,-600.29"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1487.17,-601.36 1487.17,-634.16 1511.17,-634.16 1511.17,-601.36 1487.17,-601.36"/>
<text xml:space="preserve" text-anchor="start" x="1495.28" y="-614.56" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1514.17,-601.36 1514.17,-634.16 1613.52,-634.16 1613.52,-601.36 1514.17,-601.36"/>
<text xml:space="preserve" text-anchor="start" x="1517.17" y="-612.16" font-family="Arial" font-size="14.00" fill="#c9c9c9">提交给工作区任务</text>
</g>
<!-- logic_1&#45;&gt;scheduler -->
<g id="edge4" class="edge">
<title>logic_1&#45;&gt;scheduler</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1379.06,-528.78C1395.83,-527.75 1412.47,-526.88 1428.65,-526.2 1526.71,-522.09 1630.59,-521.36 1732.08,-522.64"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1378.94,-526.15 1371.62,-529.24 1379.27,-531.39 1378.94,-526.15"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1472.39,-529.2 1472.39,-562 1496.39,-562 1496.39,-529.2 1472.39,-529.2"/>
<text xml:space="preserve" text-anchor="start" x="1480.49" y="-542.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1499.39,-529.2 1499.39,-562 1628.31,-562 1628.31,-529.2 1499.39,-529.2"/>
<text xml:space="preserve" text-anchor="start" x="1502.39" y="-540" font-family="Arial" font-size="14.00" fill="#c9c9c9">接受后立即返回 taskId</text>
</g>
<!-- logic_1&#45;&gt;scheduler -->
<g id="edge16" class="edge">
<title>logic_1&#45;&gt;scheduler</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1368.46,-467.96C1388.65,-463.24 1408.89,-459.21 1428.65,-456.2 1588.39,-431.89 1764.44,-440.71 1920.3,-460.68"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1919.75,-463.26 1927.53,-461.62 1920.43,-458.05 1919.75,-463.26"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1431.65,-459.2 1431.65,-492 1463.22,-492 1463.22,-459.2 1431.65,-459.2"/>
<text xml:space="preserve" text-anchor="start" x="1439.65" y="-472.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">15</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1466.22,-459.2 1466.22,-492 1669.05,-492 1669.05,-459.2 1466.22,-459.2"/>
<text xml:space="preserve" text-anchor="start" x="1469.22" y="-470" font-family="Arial" font-size="14.00" fill="#c9c9c9">按 taskId 查询实际状态或已登记候选</text>
</g>
<!-- scheduler&#45;&gt;storage -->
<g id="edge3" class="edge">
<title>scheduler&#45;&gt;storage</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2508.04,-641.92C2643.79,-723.17 2856.75,-839.07 3057.4,-900 3231.17,-952.77 3434.72,-977.19 3591.61,-988.45"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3591.19,-991.05 3598.86,-988.96 3591.56,-985.82 3591.19,-991.05"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3145.87,-963.31 3145.87,-996.11 3169.87,-996.11 3169.87,-963.31 3145.87,-963.31"/>
<text xml:space="preserve" text-anchor="start" x="3153.98" y="-976.51" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3172.87,-963.31 3172.87,-996.11 3260.55,-996.11 3260.55,-963.31 3172.87,-963.31"/>
<text xml:space="preserve" text-anchor="start" x="3175.87" y="-974.11" font-family="Arial" font-size="14.00" fill="#c9c9c9">接管请求输入流</text>
</g>
<!-- scheduler&#45;&gt;storage -->
<g id="edge12" class="edge">
<title>scheduler&#45;&gt;storage</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2691.06,-641.99C2883.05,-695.93 3130.48,-766.92 3349.02,-834.2 3428.25,-858.59 3514.15,-886.37 3591.93,-912.03"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3591.04,-914.5 3598.99,-914.36 3592.69,-909.52 3591.04,-914.5"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3142.08,-837.2 3142.08,-870 3173.65,-870 3173.65,-837.2 3142.08,-837.2"/>
<text xml:space="preserve" text-anchor="start" x="3150.08" y="-850.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">11</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3176.65,-837.2 3176.65,-870 3264.34,-870 3264.34,-837.2 3176.65,-837.2"/>
<text xml:space="preserve" text-anchor="start" x="3179.65" y="-848" font-family="Arial" font-size="14.00" fill="#c9c9c9">暂存各成员字节</text>
</g>
<!-- scheduler&#45;&gt;entry -->
<g id="edge5" class="edge">
<title>scheduler&#45;&gt;entry</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2997.37,-611.7C3148.18,-625.96 3305.16,-640.79 3442.54,-653.78"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3442.09,-656.37 3449.8,-654.47 3442.58,-651.15 3442.09,-656.37"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3087.52,-645.72 3087.52,-678.52 3111.52,-678.52 3111.52,-645.72 3087.52,-645.72"/>
<text xml:space="preserve" text-anchor="start" x="3095.63" y="-658.92" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3114.52,-645.72 3114.52,-678.52 3318.9,-678.52 3318.9,-645.72 3114.52,-645.72"/>
<text xml:space="preserve" text-anchor="start" x="3117.52" y="-656.52" font-family="Arial" font-size="14.00" fill="#c9c9c9">取得执行许可后交付工作区持有的输入</text>
</g>
<!-- scheduler&#45;&gt;entry -->
<g id="edge11" class="edge">
<title>scheduler&#45;&gt;entry</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3007.59,-526.87C3121.69,-529.58 3239.14,-537.05 3349.02,-552.2 3424.51,-562.6 3504.67,-581.48 3578.11,-602.06"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3007.86,-524.25 3000.3,-526.7 3007.74,-529.5 3007.86,-524.25"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3060.4,-555.2 3060.4,-588 3091.97,-588 3091.97,-555.2 3060.4,-555.2"/>
<text xml:space="preserve" text-anchor="start" x="3068.4" y="-568.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">10</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3094.97,-555.2 3094.97,-588 3346.02,-588 3346.02,-555.2 3094.97,-555.2"/>
<text xml:space="preserve" text-anchor="start" x="3097.97" y="-566" font-family="Arial" font-size="14.00" fill="#c9c9c9">有明确角色的候选组、验收要求和远端执行事实</text>
</g>
<!-- scheduler&#45;&gt;inspection -->
<g id="edge13" class="edge">
<title>scheduler&#45;&gt;inspection</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2997.02,-470.05C3017.38,-467.7 3037.55,-465.41 3057.4,-463.2 3242.67,-442.61 3452.82,-423.04 3609.7,-409.18"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3609.7,-411.81 3616.94,-408.54 3609.24,-406.58 3609.7,-411.81"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3089.57,-466.2 3089.57,-499 3121.14,-499 3121.14,-466.2 3089.57,-466.2"/>
<text xml:space="preserve" text-anchor="start" x="3097.57" y="-479.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">12</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3124.14,-466.2 3124.14,-499 3316.85,-499 3316.85,-466.2 3124.14,-466.2"/>
<text xml:space="preserve" text-anchor="start" x="3127.14" y="-477" font-family="Arial" font-size="14.00" fill="#c9c9c9">暂存提供的独立读取流、角色与要求</text>
</g>
<!-- scheduler&#45;&gt;inspection -->
<g id="edge14" class="edge">
<title>scheduler&#45;&gt;inspection</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2648.45,-459.08C2772.46,-422.98 2920.65,-386.06 3057.4,-368.2 3185.92,-351.42 3219.44,-365.49 3349.02,-368.2 3437.68,-370.05 3535.16,-373.75 3620.18,-377.53"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2647.8,-456.54 2641.34,-461.16 2649.27,-461.58 2647.8,-456.54"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3147.92,-371.2 3147.92,-404 3179.49,-404 3179.49,-371.2 3147.92,-371.2"/>
<text xml:space="preserve" text-anchor="start" x="3155.92" y="-384.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">13</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3182.49,-371.2 3182.49,-404 3258.5,-404 3258.5,-371.2 3182.49,-371.2"/>
<text xml:space="preserve" text-anchor="start" x="3185.49" y="-382" font-family="Arial" font-size="14.00" fill="#c9c9c9">实测校验结果</text>
</g>
<!-- scheduler&#45;&gt;contracts -->
<g id="edge15" class="edge">
<title>scheduler&#45;&gt;contracts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2589.13,-462.02C2723.62,-409.54 2898.95,-344.07 3057.4,-294.2 3186.06,-253.71 3328.29,-215.07 3456.19,-182.52"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3456.6,-185.12 3463.22,-180.73 3455.3,-180.04 3456.6,-185.12"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3101.24,-297.2 3101.24,-330 3132.81,-330 3132.81,-297.2 3101.24,-297.2"/>
<text xml:space="preserve" text-anchor="start" x="3109.24" y="-310.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">14</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3135.81,-297.2 3135.81,-330 3305.18,-330 3305.18,-297.2 3135.81,-297.2"/>
<text xml:space="preserve" text-anchor="start" x="3138.81" y="-308" font-family="Arial" font-size="14.00" fill="#c9c9c9">全批通过后登记候选标识及成员</text>
</g>
<!-- entry&#45;&gt;workflows -->
<g id="edge6" class="edge">
<title>entry&#45;&gt;workflows</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4113.45,-781.97C4171.24,-803.64 4231.61,-827.85 4286.8,-853 4314.49,-865.62 4317.72,-877.02 4346.8,-886 4602.78,-965.01 4909.58,-986.13 5123.25,-989.86"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5123.1,-992.48 5130.64,-989.98 5123.19,-987.23 5123.1,-992.48"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4425.64,-960.44 4425.64,-993.24 4449.64,-993.24 4449.64,-960.44 4425.64,-960.44"/>
<text xml:space="preserve" text-anchor="start" x="4433.75" y="-973.64" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4452.64,-960.44 4452.64,-993.24 4622.01,-993.24 4622.01,-960.44 4452.64,-960.44"/>
<text xml:space="preserve" text-anchor="start" x="4455.64" y="-971.24" font-family="Arial" font-size="14.00" fill="#c9c9c9">匹配能力、输入角色及模型节点</text>
</g>
<!-- entry&#45;&gt;workflows -->
<g id="edge7" class="edge">
<title>entry&#45;&gt;workflows</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4253.21,-745.41C4395.21,-766.13 4555.54,-791.75 4700.86,-820.2 4845.03,-848.43 5004.65,-886.62 5133.55,-919.24"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4253.81,-742.84 4246.01,-744.36 4253.05,-748.04 4253.81,-742.84"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4417.46,-823.2 4417.46,-856 4441.46,-856 4441.46,-823.2 4417.46,-823.2"/>
<text xml:space="preserve" text-anchor="start" x="4425.57" y="-836.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">6</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4444.46,-823.2 4444.46,-856 4630.19,-856 4630.19,-823.2 4444.46,-823.2"/>
<text xml:space="preserve" text-anchor="start" x="4447.46" y="-834" font-family="Arial" font-size="14.00" fill="#c9c9c9">原生 graph、上传描述、输出映射</text>
</g>
<!-- entry&#45;&gt;transport -->
<g id="edge8" class="edge">
<title>entry&#45;&gt;transport</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4242.93,-673.15C4278.05,-671.96 4313.06,-670.94 4346.8,-670.2 4556.3,-665.62 4789.6,-667.82 4982,-671.6"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4981.72,-674.22 4989.27,-671.75 4981.82,-668.97 4981.72,-674.22"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4464.14,-673.2 4464.14,-706 4488.14,-706 4488.14,-673.2 4464.14,-673.2"/>
<text xml:space="preserve" text-anchor="start" x="4472.25" y="-686.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">7</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4491.14,-673.2 4491.14,-706 4583.51,-706 4583.51,-673.2 4491.14,-673.2"/>
<text xml:space="preserve" text-anchor="start" x="4494.14" y="-684" font-family="Arial" font-size="14.00" fill="#c9c9c9">执行具体 graph</text>
</g>
<!-- entry&#45;&gt;transport -->
<g id="edge9" class="edge">
<title>entry&#45;&gt;transport</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4253.06,-612.89C4284.68,-608.6 4316.21,-604.94 4346.8,-602.2 4559.99,-583.13 4798.02,-598.91 4992.45,-621.43"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4252.85,-610.27 4245.78,-613.89 4253.57,-615.47 4252.85,-610.27"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4349.8,-605.2 4349.8,-638 4373.8,-638 4373.8,-605.2 4349.8,-605.2"/>
<text xml:space="preserve" text-anchor="start" x="4357.9" y="-618.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">8</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4376.8,-605.2 4376.8,-638 4697.86,-638 4697.86,-605.2 4376.8,-605.2"/>
<text xml:space="preserve" text-anchor="start" x="4379.8" y="-616" font-family="Arial" font-size="14.00" fill="#c9c9c9">由选定提供者返回远端任务标识、执行事实与具名输出字节流</text>
</g>
<!-- entry&#45;&gt;capabilities -->
<g id="edge10" class="edge">
<title>entry&#45;&gt;capabilities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4092.7,-602.09C4172.78,-575.17 4262.8,-547.67 4346.8,-528.2 4476.44,-498.14 4616.74,-473.49 4751.05,-453.62"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4751.09,-456.27 4758.12,-452.58 4750.32,-451.07 4751.09,-456.27"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4425.64,-531.2 4425.64,-564 4449.64,-564 4449.64,-531.2 4425.64,-531.2"/>
<text xml:space="preserve" text-anchor="start" x="4433.75" y="-544.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">9</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4452.64,-531.2 4452.64,-564 4622.01,-564 4622.01,-531.2 4452.64,-531.2"/>
<text xml:space="preserve" text-anchor="start" x="4455.64" y="-542" font-family="Arial" font-size="14.00" fill="#c9c9c9">按输出角色组装完整候选文件组</text>
</g>
</g>
</svg>
`;case`asset_confirmation_flow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="4515pt" height="1049pt"
 viewBox="0.00 0.00 4515.00 1049.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1034.05)">
<!-- logic -->
<g id="node1" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="526.05,-711 0,-711 0,-531 526.05,-531 526.05,-711"/>
<text xml:space="preserve" text-anchor="start" x="173.02" y="-642" font-family="Arial" font-size="20.00" fill="#eff6ff">工具合同与 HTTP 接入</text>
<text xml:space="preserve" text-anchor="start" x="95.07" y="-619" font-family="Arial" font-size="15.00" fill="#bfdbfe">实现 HTTP 工具合同；请求生命周期受 Host 控制。patch</text>
<text xml:space="preserve" text-anchor="start" x="45.48" y="-601" font-family="Arial" font-size="15.00" fill="#bfdbfe">匹配只在单次请求内消费原视图文本与顺序编辑，输出完整更新文本后经 Host</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-583" font-family="Arial" font-size="15.00" fill="#bfdbfe">准备候选，不读取或写入工程，不拥有分析、缓存或提交。stdio 原型不属于现役架构。</text>
</g>
<!-- asset_commands -->
<g id="node2" class="node">
<title>asset_commands</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1463.36,-711 910.64,-711 910.64,-531 1463.36,-531 1463.36,-711"/>
<text xml:space="preserve" text-anchor="start" x="1071.98" y="-633" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 资产命令与工程提交协调</text>
<text xml:space="preserve" text-anchor="start" x="930.7" y="-610" font-family="Arial" font-size="15.00" fill="#bfdbfe">接受确认后在工作区执行，先进入工程编排边界再取得候选消费许可，固定候选内容并走共享</text>
<text xml:space="preserve" text-anchor="start" x="955.69" y="-592" font-family="Arial" font-size="15.00" fill="#bfdbfe">Editing 提交。统一交付实际提交及视图刷新结果，通过提交标识向候选交付回执。</text>
</g>
<!-- confirmation -->
<g id="node3" class="node">
<title>confirmation</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3032.74,-1019 1867.4,-1019 1867.4,-839 3032.74,-839 3032.74,-1019"/>
<text xml:space="preserve" text-anchor="start" x="2391.73" y="-932" font-family="Arial" font-size="20.00" fill="#eff6ff">候选确认与保留</text>
<text xml:space="preserve" text-anchor="start" x="1887.46" y="-909" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有候选消费许可并按其身份固定已校验的整组字节。确认受理时记录工程提交标识，按工程回执归还可用性或消费候选。预览、确认和丢弃协调同一候选寿命，工程给出可重试结果后才可重新接受确认。</text>
</g>
<!-- asset_import -->
<g id="node4" class="node">
<title>asset_import</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2688.92,-729 2211.22,-729 2211.22,-549 2688.92,-549 2688.92,-729"/>
<text xml:space="preserve" text-anchor="start" x="2383.39" y="-660" font-family="Arial" font-size="20.00" fill="#eff6ff">工程资产导入准备</text>
<text xml:space="preserve" text-anchor="start" x="2241.28" y="-637" font-family="Arial" font-size="15.00" fill="#bfdbfe">消费已校验的具名文件组、目标工程相对路径和写入意图。按真实 CreatAI</text>
<text xml:space="preserve" text-anchor="start" x="2277.94" y="-619" font-family="Arial" font-size="15.00" fill="#bfdbfe">格式与目录基准准备统一 EntityChange，包含资源、GUID</text>
<text xml:space="preserve" text-anchor="start" x="2231.28" y="-601" font-family="Arial" font-size="15.00" fill="#bfdbfe">和由明确意图要求的引用操作。复用现有实体提交，返回实际重读的资源身份。</text>
</g>
<!-- transaction -->
<g id="node5" class="node">
<title>transaction</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4484.59,-575 3331.76,-575 3331.76,-395 4484.59,-395 4484.59,-575"/>
<text xml:space="preserve" text-anchor="start" x="3849.83" y="-506" font-family="Arial" font-size="20.00" fill="#eff6ff">提交与实际重读</text>
<text xml:space="preserve" text-anchor="start" x="3802.71" y="-483" font-family="Arial" font-size="15.00" fill="#bfdbfe">接受 Editing 的唯一 EntityChange</text>
<text xml:space="preserve" text-anchor="start" x="3351.82" y="-465" font-family="Arial" font-size="15.00" fill="#bfdbfe">候选，在实体许可内核对完整基准、写入并重读实际文件。按提交标识保留写入与重读阶段结果。重读失败时保留本次提交的预期效果，在同一实体服务重建后核对实际文件、目录、资源身份和引用，向</text>
<text xml:space="preserve" text-anchor="start" x="3703.14" y="-447" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 交付实际变化或冲突。原写入结果保持可查询，原候选只应用一次。</text>
</g>
<!-- view_service -->
<g id="node6" class="node">
<title>view_service</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2700.18,-180 2199.96,-180 2199.96,0 2700.18,0 2700.18,-180"/>
<text xml:space="preserve" text-anchor="start" x="2358.39" y="-120" font-family="Arial" font-size="20.00" fill="#eff6ff">第三层：视图关联与交付</text>
<text xml:space="preserve" text-anchor="start" x="2220.02" y="-97" font-family="Arial" font-size="15.00" fill="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context</text>
<text xml:space="preserve" text-anchor="start" x="2285.46" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">与基准，经共享转换交付视图。files 在启动时对照已有 TS</text>
<text xml:space="preserve" text-anchor="start" x="2235.45" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory</text>
<text xml:space="preserve" text-anchor="start" x="2300.04" y="-43" font-family="Arial" font-size="15.00" fill="#bfdbfe">按需读取。缓存归转换服务，源数据与派生数据隔离。</text>
</g>
<!-- logic&#45;&gt;asset_commands -->
<g id="edge1" class="edge">
<title>logic&#45;&gt;asset_commands</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M525.76,-621C642.67,-621 780.75,-621 900.34,-621"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="900.22,-623.63 907.72,-621 900.22,-618.38 900.22,-623.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="596.83,-624 596.83,-656.8 620.83,-656.8 620.83,-624 596.83,-624"/>
<text xml:space="preserve" text-anchor="start" x="604.93" y="-637.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="623.83,-624 623.83,-656.8 839.87,-656.8 839.87,-624 623.83,-624"/>
<text xml:space="preserve" text-anchor="start" x="626.83" y="-634.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">候选标识、目标工程相对路径及写入意图</text>
</g>
<!-- logic&#45;&gt;asset_commands -->
<g id="edge8" class="edge">
<title>logic&#45;&gt;asset_commands</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M535.67,-561.48C552.66,-559 569.56,-556.87 586.05,-555.2 703.05,-543.37 733.6,-543.83 850.64,-555.2 870.28,-557.11 890.47,-559.63 910.74,-562.58"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="535.68,-558.83 528.65,-562.53 536.45,-564.02 535.68,-558.83"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="589.05,-558.2 589.05,-591 613.05,-591 613.05,-558.2 589.05,-558.2"/>
<text xml:space="preserve" text-anchor="start" x="597.16" y="-571.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">7</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="616.05,-558.2 616.05,-591 847.64,-591 847.64,-558.2 616.05,-558.2"/>
<text xml:space="preserve" text-anchor="start" x="619.05" y="-569" font-family="Arial" font-size="14.00" fill="#c9c9c9">交付实际 GUID、资源相对路径与阶段结果</text>
</g>
<!-- asset_commands&#45;&gt;confirmation -->
<g id="edge2" class="edge">
<title>asset_commands&#45;&gt;confirmation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1315.18,-710.85C1375.55,-749.13 1450.34,-790.52 1523.36,-815 1628.98,-850.41 1744.69,-875.03 1857.44,-892.08"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1856.84,-894.65 1864.65,-893.16 1857.62,-889.46 1856.84,-894.65"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1526.36,-885.04 1526.36,-917.84 1550.36,-917.84 1550.36,-885.04 1526.36,-885.04"/>
<text xml:space="preserve" text-anchor="start" x="1534.46" y="-898.24" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1553.36,-885.04 1553.36,-917.84 1804.4,-917.84 1804.4,-885.04 1553.36,-885.04"/>
<text xml:space="preserve" text-anchor="start" x="1556.36" y="-895.84" font-family="Arial" font-size="14.00" fill="#c9c9c9">在工作区编排边界内固定候选，取得具名文件组</text>
</g>
<!-- asset_commands&#45;&gt;confirmation -->
<g id="edge7" class="edge">
<title>asset_commands&#45;&gt;confirmation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1463.22,-658.41C1572.6,-678.28 1698.15,-707.47 1807.4,-749.2 1836.2,-760.2 1838.83,-772.42 1867.4,-784 1915.32,-803.41 1966.54,-820.75 2017.98,-836.09"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2017.09,-838.56 2025.02,-838.17 2018.57,-833.53 2017.09,-838.56"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1567.2,-752.2 1567.2,-785 1591.2,-785 1591.2,-752.2 1567.2,-752.2"/>
<text xml:space="preserve" text-anchor="start" x="1575.31" y="-765.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">6</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1594.2,-752.2 1594.2,-785 1763.56,-785 1763.56,-752.2 1594.2,-752.2"/>
<text xml:space="preserve" text-anchor="start" x="1597.2" y="-763" font-family="Arial" font-size="14.00" fill="#c9c9c9">交付提交回执，成功后消费候选</text>
</g>
<!-- asset_commands&#45;&gt;asset_import -->
<g id="edge3" class="edge">
<title>asset_commands&#45;&gt;asset_import</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1462.91,-601.68C1483.36,-600.69 1503.68,-599.84 1523.36,-599.2 1752.95,-591.75 2014.44,-604.99 2200.81,-618.16"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2200.61,-620.78 2208.28,-618.7 2200.98,-615.54 2200.61,-620.78"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1552.4,-602.2 1552.4,-635 1576.4,-635 1576.4,-602.2 1552.4,-602.2"/>
<text xml:space="preserve" text-anchor="start" x="1560.51" y="-615.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1579.4,-602.2 1579.4,-635 1778.36,-635 1778.36,-602.2 1579.4,-602.2"/>
<text xml:space="preserve" text-anchor="start" x="1582.4" y="-613" font-family="Arial" font-size="14.00" fill="#c9c9c9">按工程格式准备统一 EntityChange</text>
</g>
<!-- asset_commands&#45;&gt;transaction -->
<g id="edge5" class="edge">
<title>asset_commands&#45;&gt;transaction</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1473.42,-535.24C1593.82,-503.29 1736.23,-470.97 1867.4,-455.2 2359.03,-396.08 2922.07,-410.42 3331.88,-435.62"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1472.82,-532.69 1466.25,-537.16 1474.17,-537.76 1472.82,-532.69"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2322.72,-458.2 2322.72,-491 2346.72,-491 2346.72,-458.2 2322.72,-458.2"/>
<text xml:space="preserve" text-anchor="start" x="2330.82" y="-471.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2349.72,-458.2 2349.72,-491 2577.43,-491 2577.43,-458.2 2349.72,-458.2"/>
<text xml:space="preserve" text-anchor="start" x="2352.72" y="-469" font-family="Arial" font-size="14.00" fill="#c9c9c9">提交标识、写入及重读阶段结果和实际变化</text>
</g>
<!-- asset_commands&#45;&gt;view_service -->
<g id="edge6" class="edge">
<title>asset_commands&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1251.07,-531.07C1311.62,-451.82 1410.38,-339.7 1523.36,-278.2 1730.14,-165.64 1996.11,-120.14 2189.86,-101.88"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2189.95,-104.51 2197.18,-101.21 2189.47,-99.28 2189.95,-104.51"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1567.2,-281.2 1567.2,-314 1591.2,-314 1591.2,-281.2 1567.2,-281.2"/>
<text xml:space="preserve" text-anchor="start" x="1575.31" y="-294.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1594.2,-281.2 1594.2,-314 1763.56,-314 1763.56,-281.2 1594.2,-281.2"/>
<text xml:space="preserve" text-anchor="start" x="1597.2" y="-292" font-family="Arial" font-size="14.00" fill="#c9c9c9">用同次成功重读的变化刷新视图</text>
</g>
<!-- asset_import&#45;&gt;transaction -->
<g id="edge4" class="edge">
<title>asset_import&#45;&gt;transaction</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2688.67,-613.87C2860.45,-595.7 3100.32,-570.33 3321.84,-546.91"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3321.85,-549.54 3329.03,-546.15 3321.3,-544.32 3321.85,-549.54"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3095.74,-569.62 3095.74,-602.42 3119.74,-602.42 3119.74,-569.62 3095.74,-569.62"/>
<text xml:space="preserve" text-anchor="start" x="3103.84" y="-582.82" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3122.74,-569.62 3122.74,-602.42 3268.76,-602.42 3268.76,-569.62 3122.74,-569.62"/>
<text xml:space="preserve" text-anchor="start" x="3125.74" y="-580.42" font-family="Arial" font-size="14.00" fill="#c9c9c9">复核基准、写入和实际重读</text>
</g>
</g>
</svg>
`;case`asset_cancel_flow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="4815pt" height="642pt"
 viewBox="0.00 0.00 4815.00 642.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 626.5)">
<!-- logic -->
<g id="node1" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="496.89,-598 0,-598 0,-418 496.89,-418 496.89,-598"/>
<text xml:space="preserve" text-anchor="start" x="158.43" y="-529" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 组合根与受控入口</text>
<text xml:space="preserve" text-anchor="start" x="70.04" y="-506" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-488" font-family="Arial" font-size="15.00" fill="#bfdbfe">共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由</text>
<text xml:space="preserve" text-anchor="start" x="130.92" y="-470" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 主动分派，工程状态经实体层读取。</text>
</g>
<!-- scheduler -->
<g id="node2" class="node">
<title>scheduler</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2114.2,-470 848.85,-470 848.85,-290 2114.2,-290 2114.2,-470"/>
<text xml:space="preserve" text-anchor="start" x="1448.18" y="-401" font-family="Arial" font-size="20.00" fill="#eff6ff">生成调度</text>
<text xml:space="preserve" text-anchor="start" x="1273.13" y="-378" font-family="Arial" font-size="15.00" fill="#bfdbfe">接受前接管请求输入字节，接受后由 Host Scope 持有 Fiber。以 Effect</text>
<text xml:space="preserve" text-anchor="start" x="1442.75" y="-360" font-family="Arial" font-size="15.00" fill="#bfdbfe">Semaphore</text>
<text xml:space="preserve" text-anchor="start" x="868.9" y="-342" font-family="Arial" font-size="15.00" fill="#bfdbfe">限制同时运行的生成任务为四个。调用方中断只结束等待，显式取消停止本地任务并交付已知的远端停止事实。执行结果通过能力合同组装并校验，整批成功后登记候选；失败释放本次未交付产物。状态查询读取任务事实。</text>
</g>
<!-- transport -->
<g id="node3" class="node">
<title>transport</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3285.17,-470 2494.91,-470 2494.91,-290 3285.17,-290 3285.17,-470"/>
<text xml:space="preserve" text-anchor="start" x="2800.02" y="-401" font-family="Arial" font-size="20.00" fill="#eff6ff">Comfy 提供者执行边界</text>
<text xml:space="preserve" text-anchor="start" x="2693.71" y="-378" font-family="Arial" font-size="15.00" fill="#bfdbfe">按显式配置调用一个提供者，以 Node fetch、AbortSignal、Effect</text>
<text xml:space="preserve" text-anchor="start" x="2801.27" y="-360" font-family="Arial" font-size="15.00" fill="#bfdbfe">和 Zod 执行该提供者的 HTTP</text>
<text xml:space="preserve" text-anchor="start" x="2514.96" y="-342" font-family="Arial" font-size="15.00" fill="#bfdbfe">协议。交付带提供者身份的远端任务标识、执行及取消事实、具名输出字节流。提供者错误原样进入本次执行结果，选择不会自动切换。</text>
</g>
<!-- storage -->
<g id="node4" class="node">
<title>storage</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3136.4,-180 2643.67,-180 2643.67,0 3136.4,0 3136.4,-180"/>
<text xml:space="preserve" text-anchor="start" x="2806.69" y="-102" font-family="Arial" font-size="20.00" fill="#eff6ff">暂存标识与独立字节流</text>
<text xml:space="preserve" text-anchor="start" x="2663.73" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">单次消费原始字节流，按暂存标识打开独立读取流。释放指定内容，Host Scope</text>
<text xml:space="preserve" text-anchor="start" x="2767.51" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">结束时回收所属暂存。绝对路径限文件 IO。</text>
</g>
<!-- confirmation -->
<g id="node5" class="node">
<title>confirmation</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4784.53,-453 3619.2,-453 3619.2,-273 4784.53,-273 4784.53,-453"/>
<text xml:space="preserve" text-anchor="start" x="4143.52" y="-366" font-family="Arial" font-size="20.00" fill="#eff6ff">候选确认与保留</text>
<text xml:space="preserve" text-anchor="start" x="3639.26" y="-343" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有候选消费许可并按其身份固定已校验的整组字节。确认受理时记录工程提交标识，按工程回执归还可用性或消费候选。预览、确认和丢弃协调同一候选寿命，工程给出可重试结果后才可重新接受确认。</text>
</g>
<!-- logic&#45;&gt;scheduler -->
<g id="edge1" class="edge">
<title>logic&#45;&gt;scheduler</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M496.72,-482.29C596.59,-471.91 716.9,-459.4 838.59,-446.74"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="838.66,-449.38 845.85,-445.99 838.12,-444.15 838.66,-449.38"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="559.89,-476.67 559.89,-509.47 583.89,-509.47 583.89,-476.67 559.89,-476.67"/>
<text xml:space="preserve" text-anchor="start" x="568" y="-489.87" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="586.89,-476.67 586.89,-509.47 785.85,-509.47 785.85,-476.67 586.89,-476.67"/>
<text xml:space="preserve" text-anchor="start" x="589.89" y="-487.47" font-family="Arial" font-size="14.00" fill="#c9c9c9">显式取消生成，或关闭 Host Scope</text>
</g>
<!-- logic&#45;&gt;confirmation -->
<g id="edge4" class="edge">
<title>logic&#45;&gt;confirmation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M496.79,-535.12C517.11,-536.68 537.34,-538.02 556.89,-539 659.85,-544.18 685.76,-539.29 788.85,-539 1898.33,-535.89 2180.2,-625.11 3285.17,-525 3444.27,-510.59 3617.18,-483.11 3769.47,-454.82"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3769.6,-457.47 3776.49,-453.52 3768.64,-452.31 3769.6,-457.47"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2253.04,-575.65 2253.04,-608.45 2277.04,-608.45 2277.04,-575.65 2253.04,-575.65"/>
<text xml:space="preserve" text-anchor="start" x="2261.15" y="-588.85" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2280.04,-575.65 2280.04,-608.45 2356.06,-608.45 2356.06,-575.65 2280.04,-575.65"/>
<text xml:space="preserve" text-anchor="start" x="2283.04" y="-586.45" font-family="Arial" font-size="14.00" fill="#c9c9c9">明确丢弃候选</text>
</g>
<!-- scheduler&#45;&gt;transport -->
<g id="edge2" class="edge">
<title>scheduler&#45;&gt;transport</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2114.04,-380C2240.02,-380 2369.1,-380 2484.89,-380"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2484.81,-382.63 2492.31,-380 2484.81,-377.38 2484.81,-382.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2177.2,-383 2177.2,-415.8 2201.2,-415.8 2201.2,-383 2177.2,-383"/>
<text xml:space="preserve" text-anchor="start" x="2185.3" y="-396.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2204.2,-383 2204.2,-415.8 2431.91,-415.8 2431.91,-383 2204.2,-383"/>
<text xml:space="preserve" text-anchor="start" x="2207.2" y="-393.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">停止本地执行，返回已核实的远端停止事实</text>
</g>
<!-- scheduler&#45;&gt;storage -->
<g id="edge3" class="edge">
<title>scheduler&#45;&gt;storage</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1918.88,-290.03C2153.36,-241.68 2434.31,-183.76 2633.39,-142.71"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2633.92,-145.28 2640.73,-141.2 2632.86,-140.14 2633.92,-145.28"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2218.04,-238 2218.04,-270.8 2242.04,-270.8 2242.04,-238 2218.04,-238"/>
<text xml:space="preserve" text-anchor="start" x="2226.14" y="-251.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2245.04,-238 2245.04,-270.8 2391.07,-270.8 2391.07,-238 2245.04,-238"/>
<text xml:space="preserve" text-anchor="start" x="2248.04" y="-248.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">释放上传输入与未交付产物</text>
</g>
<!-- storage&#45;&gt;confirmation -->
<g id="edge5" class="edge">
<title>storage&#45;&gt;confirmation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3146.48,-143.24C3323.32,-180.1 3563.03,-230.06 3769.21,-273.03"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3147.09,-140.69 3139.22,-141.73 3146.02,-145.83 3147.09,-140.69"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3348.17,-229.5 3348.17,-262.3 3372.17,-262.3 3372.17,-229.5 3348.17,-229.5"/>
<text xml:space="preserve" text-anchor="start" x="3356.27" y="-242.7" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3375.17,-229.5 3375.17,-262.3 3556.2,-262.3 3556.2,-229.5 3375.17,-229.5"/>
<text xml:space="preserve" text-anchor="start" x="3378.17" y="-240.3" font-family="Arial" font-size="14.00" fill="#c9c9c9">取得消费许可后释放候选所属字节</text>
</g>
</g>
</svg>
`;case`asset_review_flow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="4220pt" height="790pt"
 viewBox="0.00 0.00 4220.00 790.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 775.05)">
<!-- logic -->
<g id="node1" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="526.05,-470 0,-470 0,-290 526.05,-290 526.05,-470"/>
<text xml:space="preserve" text-anchor="start" x="173.02" y="-401" font-family="Arial" font-size="20.00" fill="#eff6ff">工具合同与 HTTP 接入</text>
<text xml:space="preserve" text-anchor="start" x="95.07" y="-378" font-family="Arial" font-size="15.00" fill="#bfdbfe">实现 HTTP 工具合同；请求生命周期受 Host 控制。patch</text>
<text xml:space="preserve" text-anchor="start" x="45.48" y="-360" font-family="Arial" font-size="15.00" fill="#bfdbfe">匹配只在单次请求内消费原视图文本与顺序编辑，输出完整更新文本后经 Host</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-342" font-family="Arial" font-size="15.00" fill="#bfdbfe">准备候选，不读取或写入工程，不拥有分析、缓存或提交。stdio 原型不属于现役架构。</text>
</g>
<!-- logic_1 -->
<g id="node2" class="node">
<title>logic_1</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1418.44,-470 921.54,-470 921.54,-290 1418.44,-290 1418.44,-470"/>
<text xml:space="preserve" text-anchor="start" x="1079.97" y="-401" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 组合根与受控入口</text>
<text xml:space="preserve" text-anchor="start" x="991.58" y="-378" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer</text>
<text xml:space="preserve" text-anchor="start" x="941.6" y="-360" font-family="Arial" font-size="15.00" fill="#bfdbfe">共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由</text>
<text xml:space="preserve" text-anchor="start" x="1052.46" y="-342" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 主动分派，工程状态经实体层读取。</text>
</g>
<!-- review -->
<g id="node3" class="node">
<title>review</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2266.84,-470 1694.12,-470 1694.12,-290 2266.84,-290 2266.84,-470"/>
<text xml:space="preserve" text-anchor="start" x="1905.47" y="-392" font-family="Arial" font-size="20.00" fill="#eff6ff">选定候选的只读操作</text>
<text xml:space="preserve" text-anchor="start" x="1861.71" y="-369" font-family="Arial" font-size="15.00" fill="#bfdbfe">按候选身份读取已校验图片。切片预览交付</text>
<text xml:space="preserve" text-anchor="start" x="1714.18" y="-351" font-family="Arial" font-size="15.00" fill="#bfdbfe">PNG，远端视觉评阅交付观察意见。可重做预览或评阅，结果独立于生成任务终态及工程提交。</text>
</g>
<!-- storage -->
<g id="node4" class="node">
<title>storage</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3242.37,-760 2749.64,-760 2749.64,-580 3242.37,-580 3242.37,-760"/>
<text xml:space="preserve" text-anchor="start" x="2912.65" y="-682" font-family="Arial" font-size="20.00" fill="#eff6ff">暂存标识与独立字节流</text>
<text xml:space="preserve" text-anchor="start" x="2769.7" y="-659" font-family="Arial" font-size="15.00" fill="#bfdbfe">单次消费原始字节流，按暂存标识打开独立读取流。释放指定内容，Host Scope</text>
<text xml:space="preserve" text-anchor="start" x="2873.48" y="-641" font-family="Arial" font-size="15.00" fill="#bfdbfe">结束时回收所属暂存。绝对路径限文件 IO。</text>
</g>
<!-- slice -->
<g id="node5" class="node">
<title>slice</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3258.2,-470 2733.8,-470 2733.8,-290 3258.2,-290 3258.2,-470"/>
<text xml:space="preserve" text-anchor="start" x="2917.64" y="-401" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas 九宫格预览</text>
<text xml:space="preserve" text-anchor="start" x="2833.45" y="-378" font-family="Arial" font-size="15.00" fill="#bfdbfe">用候选图片、slicedBorderLB/RT、slicedRectLB/RT</text>
<text xml:space="preserve" text-anchor="start" x="2753.86" y="-360" font-family="Arial" font-size="15.00" fill="#bfdbfe">和目标尺寸装配 CanvasDocument。文档内临时引用绑定实际图片字节。唯一 CPU</text>
<text xml:space="preserve" text-anchor="start" x="2909.73" y="-342" font-family="Arial" font-size="15.00" fill="#bfdbfe">renderer 交付多尺寸 PNG。</text>
</g>
<!-- entry -->
<g id="node6" class="node">
<title>entry</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4189.71,-470 3770.32,-470 3770.32,-290 4189.71,-290 4189.71,-470"/>
<text xml:space="preserve" text-anchor="start" x="3930" y="-392" font-family="Arial" font-size="20.00" fill="#eff6ff">唯一渲染入口</text>
<text xml:space="preserve" text-anchor="start" x="3790.37" y="-369" font-family="Arial" font-size="15.00" fill="#bfdbfe">CanvasRenderer 接收完整输入，驱动校验、布局、绘制与 PNG</text>
<text xml:space="preserve" text-anchor="start" x="3886.24" y="-351" font-family="Arial" font-size="15.00" fill="#bfdbfe">编码，同一请求独占并释放会话。</text>
</g>
<!-- entry_1 -->
<g id="node7" class="node">
<title>entry_1</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3391.13,-180 2600.87,-180 2600.87,0 3391.13,0 3391.13,-180"/>
<text xml:space="preserve" text-anchor="start" x="2920.99" y="-93" font-family="Arial" font-size="20.00" fill="#eff6ff">生成与评阅调用入口</text>
<text xml:space="preserve" text-anchor="start" x="2620.93" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">以明确能力和工作流准备原生执行。生成将输出角色交给能力分组。评阅在明确的评阅工作流中取得观察意见，保持所选候选内容不变。</text>
</g>
<!-- logic&#45;&gt;logic_1 -->
<g id="edge1" class="edge">
<title>logic&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M525.78,-380C647.01,-380 790.59,-380 911.31,-380"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="911.28,-382.63 918.78,-380 911.28,-377.38 911.28,-382.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="625.61,-383 625.61,-415.8 649.61,-415.8 649.61,-383 625.61,-383"/>
<text xml:space="preserve" text-anchor="start" x="633.72" y="-396.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="652.61,-383 652.61,-415.8 821.98,-415.8 821.98,-383 652.61,-383"/>
<text xml:space="preserve" text-anchor="start" x="655.61" y="-393.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">候选标识、切片尺寸或评阅指令</text>
</g>
<!-- logic&#45;&gt;logic_1 -->
<g id="edge7" class="edge">
<title>logic&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M535.67,-320.48C552.66,-318 569.56,-315.87 586.05,-314.2 707.87,-301.88 739.78,-301.32 861.54,-314.2 881.22,-316.28 901.49,-319.09 921.79,-322.39"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="535.68,-317.83 528.65,-321.53 536.45,-323.02 535.68,-317.83"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="589.05,-317.2 589.05,-350 613.05,-350 613.05,-317.2 589.05,-317.2"/>
<text xml:space="preserve" text-anchor="start" x="597.16" y="-330.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">6</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="616.05,-317.2 616.05,-350 858.54,-350 858.54,-317.2 616.05,-317.2"/>
<text xml:space="preserve" text-anchor="start" x="619.05" y="-328" font-family="Arial" font-size="14.00" fill="#c9c9c9">返回预览 PNG 或评阅意见，供后续明确选择</text>
</g>
<!-- logic_1&#45;&gt;review -->
<g id="edge2" class="edge">
<title>logic_1&#45;&gt;review</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1418.23,-380C1502.09,-380 1596.62,-380 1683.86,-380"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1683.66,-382.63 1691.16,-380 1683.66,-377.38 1683.66,-382.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1481.44,-383 1481.44,-415.8 1505.44,-415.8 1505.44,-383 1481.44,-383"/>
<text xml:space="preserve" text-anchor="start" x="1489.54" y="-396.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1508.44,-383 1508.44,-415.8 1631.12,-415.8 1631.12,-383 1508.44,-383"/>
<text xml:space="preserve" text-anchor="start" x="1511.44" y="-393.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取已校验的选定候选</text>
</g>
<!-- review&#45;&gt;storage -->
<g id="edge3" class="edge">
<title>review&#45;&gt;storage</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2266.84,-461.65C2415.5,-504.19 2595.8,-555.77 2739.79,-596.98"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2738.82,-599.43 2746.75,-598.97 2740.26,-594.38 2738.82,-599.43"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2353.18,-536.7 2353.18,-569.5 2377.18,-569.5 2377.18,-536.7 2353.18,-536.7"/>
<text xml:space="preserve" text-anchor="start" x="2361.28" y="-549.9" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2380.18,-536.7 2380.18,-569.5 2514.54,-569.5 2514.54,-536.7 2380.18,-536.7"/>
<text xml:space="preserve" text-anchor="start" x="2383.18" y="-547.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">打开本次操作独立字节流</text>
</g>
<!-- review&#45;&gt;slice -->
<g id="edge4" class="edge">
<title>review&#45;&gt;slice</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2266.84,-380C2410.06,-380 2582.65,-380 2723.85,-380"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2723.43,-382.63 2730.93,-380 2723.43,-377.38 2723.43,-382.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2330.23,-383 2330.23,-415.8 2354.23,-415.8 2354.23,-383 2330.23,-383"/>
<text xml:space="preserve" text-anchor="start" x="2338.34" y="-396.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2357.23,-383 2357.23,-415.8 2537.48,-415.8 2537.48,-383 2357.23,-383"/>
<text xml:space="preserve" text-anchor="start" x="2360.23" y="-393.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">按原生向量及目标尺寸请求 PNG</text>
</g>
<!-- review&#45;&gt;entry_1 -->
<g id="edge6" class="edge">
<title>review&#45;&gt;entry_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2266.84,-298.35C2392.51,-262.39 2540.8,-219.96 2670.65,-182.81"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2671.36,-185.33 2677.85,-180.75 2669.92,-180.29 2671.36,-185.33"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2329.84,-280.92 2329.84,-313.72 2353.84,-313.72 2353.84,-280.92 2329.84,-280.92"/>
<text xml:space="preserve" text-anchor="start" x="2337.95" y="-294.12" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2356.84,-280.92 2356.84,-313.72 2537.87,-313.72 2537.87,-280.92 2356.84,-280.92"/>
<text xml:space="preserve" text-anchor="start" x="2359.84" y="-291.72" font-family="Arial" font-size="14.00" fill="#c9c9c9">按明确工作流请求独立的视觉评阅</text>
</g>
<!-- slice&#45;&gt;entry -->
<g id="edge5" class="edge">
<title>slice&#45;&gt;entry</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3257.91,-380C3414.68,-380 3611.9,-380 3760.44,-380"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3760.07,-382.63 3767.57,-380 3760.07,-377.38 3760.07,-382.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3454.13,-383 3454.13,-415.8 3478.13,-415.8 3478.13,-383 3454.13,-383"/>
<text xml:space="preserve" text-anchor="start" x="3462.24" y="-396.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3481.13,-383 3481.13,-415.8 3707.32,-415.8 3707.32,-383 3481.13,-383"/>
<text xml:space="preserve" text-anchor="start" x="3484.13" y="-393.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">渲染绑定候选图片的 CanvasDocument</text>
</g>
</g>
</svg>
`;case`asset_reconciliation_flow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="4450pt" height="816pt"
 viewBox="0.00 0.00 4450.00 816.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 801.05)">
<!-- transaction -->
<g id="node1" class="node">
<title>transaction</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1152.83,-279 0,-279 0,-99 1152.83,-99 1152.83,-279"/>
<text xml:space="preserve" text-anchor="start" x="518.07" y="-210" font-family="Arial" font-size="20.00" fill="#eff6ff">提交与实际重读</text>
<text xml:space="preserve" text-anchor="start" x="470.95" y="-187" font-family="Arial" font-size="15.00" fill="#bfdbfe">接受 Editing 的唯一 EntityChange</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-169" font-family="Arial" font-size="15.00" fill="#bfdbfe">候选，在实体许可内核对完整基准、写入并重读实际文件。按提交标识保留写入与重读阶段结果。重读失败时保留本次提交的预期效果，在同一实体服务重建后核对实际文件、目录、资源身份和引用，向</text>
<text xml:space="preserve" text-anchor="start" x="371.37" y="-151" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 交付实际变化或冲突。原写入结果保持可查询，原候选只应用一次。</text>
</g>
<!-- logic -->
<g id="node2" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="839.44,-569 313.39,-569 313.39,-389 839.44,-389 839.44,-569"/>
<text xml:space="preserve" text-anchor="start" x="486.4" y="-500" font-family="Arial" font-size="20.00" fill="#eff6ff">工具合同与 HTTP 接入</text>
<text xml:space="preserve" text-anchor="start" x="408.46" y="-477" font-family="Arial" font-size="15.00" fill="#bfdbfe">实现 HTTP 工具合同；请求生命周期受 Host 控制。patch</text>
<text xml:space="preserve" text-anchor="start" x="358.87" y="-459" font-family="Arial" font-size="15.00" fill="#bfdbfe">匹配只在单次请求内消费原视图文本与顺序编辑，输出完整更新文本后经 Host</text>
<text xml:space="preserve" text-anchor="start" x="333.44" y="-441" font-family="Arial" font-size="15.00" fill="#bfdbfe">准备候选，不读取或写入工程，不拥有分析、缓存或提交。stdio 原型不属于现役架构。</text>
</g>
<!-- asset_commands -->
<g id="node3" class="node">
<title>asset_commands</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2445.07,-712 1892.36,-712 1892.36,-532 2445.07,-532 2445.07,-712"/>
<text xml:space="preserve" text-anchor="start" x="2053.69" y="-634" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 资产命令与工程提交协调</text>
<text xml:space="preserve" text-anchor="start" x="1912.42" y="-611" font-family="Arial" font-size="15.00" fill="#bfdbfe">接受确认后在工作区执行，先进入工程编排边界再取得候选消费许可，固定候选内容并走共享</text>
<text xml:space="preserve" text-anchor="start" x="1937.41" y="-593" font-family="Arial" font-size="15.00" fill="#bfdbfe">Editing 提交。统一交付实际提交及视图刷新结果，通过提交标识向候选交付回执。</text>
</g>
<!-- confirmation -->
<g id="node4" class="node">
<title>confirmation</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4419.95,-786 3254.62,-786 3254.62,-606 4419.95,-606 4419.95,-786"/>
<text xml:space="preserve" text-anchor="start" x="3778.94" y="-699" font-family="Arial" font-size="20.00" fill="#eff6ff">候选确认与保留</text>
<text xml:space="preserve" text-anchor="start" x="3274.67" y="-676" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有候选消费许可并按其身份固定已校验的整组字节。确认受理时记录工程提交标识，按工程回执归还可用性或消费候选。预览、确认和丢弃协调同一候选寿命，工程给出可重试结果后才可重新接受确认。</text>
</g>
<!-- refresh -->
<g id="node5" class="node">
<title>refresh</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2838.9,-401 1498.53,-401 1498.53,-221 2838.9,-221 2838.9,-401"/>
<text xml:space="preserve" text-anchor="start" x="2085.37" y="-350" font-family="Arial" font-size="20.00" fill="#eff6ff">唯一文件变化主动调度</text>
<text xml:space="preserve" text-anchor="start" x="1930.74" y="-327" font-family="Arial" font-size="15.00" fill="#bfdbfe">在唯一工作区 Scope 消费监听批次，主动调用实体分类与源重读，再把实际结果交给</text>
<text xml:space="preserve" text-anchor="start" x="2027.01" y="-309" font-family="Arial" font-size="15.00" fill="#bfdbfe">Views；按 Views 返回的影响调用具名 Preview</text>
<text xml:space="preserve" text-anchor="start" x="1964.08" y="-291" font-family="Arial" font-size="15.00" fill="#bfdbfe">请求刷新已打开展示。源与派生分类归 Entities，影响计算、files 发布及</text>
<text xml:space="preserve" text-anchor="start" x="1977.41" y="-273" font-family="Arial" font-size="15.00" fill="#bfdbfe">memory 按需交付归 Views，绘制归 Preview/Renderer。Host</text>
<text xml:space="preserve" text-anchor="start" x="1518.59" y="-255" font-family="Arial" font-size="15.00" fill="#bfdbfe">在同一工作区串行编排监听批次、编辑提交、资产确认及业务读取触发的实体重建与派生交付，防止较旧结果覆盖较新结果；展示登记与首次内容读取也在此边界衔接，避免漏掉源变化。已处于该边界的调用不重复获取，实体许可释放后</text>
</g>
<!-- refresh_1 -->
<g id="node6" class="node">
<title>refresh_1</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4351.18,-180 3323.38,-180 3323.38,0 4351.18,0 4351.18,-180"/>
<text xml:space="preserve" text-anchor="start" x="3762.27" y="-129" font-family="Arial" font-size="20.00" fill="#eff6ff">显式重读与基准交付</text>
<text xml:space="preserve" text-anchor="start" x="3807.27" y="-106" font-family="Arial" font-size="15.00" fill="#bfdbfe">接受 Host</text>
<text xml:space="preserve" text-anchor="start" x="3343.43" y="-88" font-family="Arial" font-size="15.00" fill="#bfdbfe">传入的精确路径批次，在与提交共享的单次串行许可内分类源与派生路径、重读源目录并取得同次语义基准，一并交付派生路径及实际更新删除标识；派生目录事件保留目录范围供</text>
<text xml:space="preserve" text-anchor="start" x="3742.68" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">Views 计算受影响产物。重读 IO</text>
<text xml:space="preserve" text-anchor="start" x="3530.97" y="-52" font-family="Arial" font-size="15.00" fill="#bfdbfe">失败后由后续源事件或业务读取触发共享的完整重建，以最后成功发布的逻辑快照与重建结果计算实际变化并交</text>
<text xml:space="preserve" text-anchor="start" x="3821.86" y="-34" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host</text>
</g>
<!-- view_service -->
<g id="node7" class="node">
<title>view_service</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4087.39,-487 3587.17,-487 3587.17,-307 4087.39,-307 4087.39,-487"/>
<text xml:space="preserve" text-anchor="start" x="3745.6" y="-427" font-family="Arial" font-size="20.00" fill="#eff6ff">第三层：视图关联与交付</text>
<text xml:space="preserve" text-anchor="start" x="3607.23" y="-404" font-family="Arial" font-size="15.00" fill="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context</text>
<text xml:space="preserve" text-anchor="start" x="3672.67" y="-386" font-family="Arial" font-size="15.00" fill="#bfdbfe">与基准，经共享转换交付视图。files 在启动时对照已有 TS</text>
<text xml:space="preserve" text-anchor="start" x="3622.66" y="-368" font-family="Arial" font-size="15.00" fill="#bfdbfe">产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory</text>
<text xml:space="preserve" text-anchor="start" x="3687.25" y="-350" font-family="Arial" font-size="15.00" fill="#bfdbfe">按需读取。缓存归转换服务，源数据与派生数据隔离。</text>
</g>
<!-- transaction&#45;&gt;asset_commands -->
<g id="edge1" class="edge">
<title>transaction&#45;&gt;asset_commands</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1077.87,-278.94C1104.86,-294.58 1130.16,-312.8 1152.83,-334 1215.96,-393.05 1145.74,-464.49 1212.83,-519 1397.92,-669.38 1674.24,-683.88 1882.08,-667.39"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1882.27,-670.01 1889.53,-666.78 1881.84,-664.78 1882.27,-670.01"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1215.83,-628.55 1215.83,-661.35 1239.83,-661.35 1239.83,-628.55 1215.83,-628.55"/>
<text xml:space="preserve" text-anchor="start" x="1223.94" y="-641.75" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1242.83,-628.55 1242.83,-661.35 1435.53,-661.35 1435.53,-628.55 1242.83,-628.55"/>
<text xml:space="preserve" text-anchor="start" x="1245.83" y="-639.35" font-family="Arial" font-size="14.00" fill="#c9c9c9">交付写入事实、重读错误和提交标识</text>
</g>
<!-- transaction&#45;&gt;refresh -->
<g id="edge5" class="edge">
<title>transaction&#45;&gt;refresh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1152.67,-233.13C1261.55,-241.48 1376.39,-250.29 1488.13,-258.87"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1487.88,-261.48 1495.56,-259.44 1488.29,-256.24 1487.88,-261.48"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1227.5,-256.66 1227.5,-289.46 1251.5,-289.46 1251.5,-256.66 1227.5,-256.66"/>
<text xml:space="preserve" text-anchor="start" x="1235.61" y="-269.86" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1254.5,-256.66 1254.5,-289.46 1423.86,-289.46 1423.86,-256.66 1254.5,-256.66"/>
<text xml:space="preserve" text-anchor="start" x="1257.5" y="-267.46" font-family="Arial" font-size="14.00" fill="#c9c9c9">交付实际变更、资源身份或冲突</text>
</g>
<!-- transaction&#45;&gt;refresh_1 -->
<g id="edge4" class="edge">
<title>transaction&#45;&gt;refresh_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1163.09,-145.2C1274.42,-138.15 1390.02,-131.7 1498.53,-127.2 2126.39,-101.16 2849.8,-93.01 3323.58,-90.64"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1163.01,-142.57 1155.7,-145.67 1163.35,-147.81 1163.01,-142.57"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2058.86,-130.2 2058.86,-163 2082.86,-163 2082.86,-130.2 2058.86,-130.2"/>
<text xml:space="preserve" text-anchor="start" x="2066.97" y="-143.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2085.86,-130.2 2085.86,-163 2278.57,-163 2278.57,-130.2 2085.86,-130.2"/>
<text xml:space="preserve" text-anchor="start" x="2088.86" y="-141" font-family="Arial" font-size="14.00" fill="#c9c9c9">以重建后的实际文件核对待恢复提交</text>
</g>
<!-- logic&#45;&gt;asset_commands -->
<g id="edge8" class="edge">
<title>logic&#45;&gt;asset_commands</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M839.37,-467.99C953.98,-463.7 1090.05,-459.31 1212.83,-457.2 1313.13,-455.48 1338.84,-446.07 1438.53,-457.2 1586.86,-473.75 1749.07,-508.69 1882.76,-542.15"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1881.89,-544.64 1889.8,-543.92 1883.17,-539.55 1881.89,-544.64"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1233.33,-460.2 1233.33,-493 1257.33,-493 1257.33,-460.2 1233.33,-460.2"/>
<text xml:space="preserve" text-anchor="start" x="1241.44" y="-473.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">7</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1260.33,-460.2 1260.33,-493 1418.03,-493 1418.03,-460.2 1260.33,-460.2"/>
<text xml:space="preserve" text-anchor="start" x="1263.33" y="-471" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取已记录的候选和提交结果</text>
</g>
<!-- asset_commands&#45;&gt;confirmation -->
<g id="edge2" class="edge">
<title>asset_commands&#45;&gt;confirmation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2444.91,-634.22C2661.7,-643.85 2971.75,-657.61 3244.17,-669.71"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3244.03,-672.33 3251.63,-670.04 3244.26,-667.08 3244.03,-672.33"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2931.07,-668.63 2931.07,-701.43 2955.07,-701.43 2955.07,-668.63 2931.07,-668.63"/>
<text xml:space="preserve" text-anchor="start" x="2939.18" y="-681.83" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2958.07,-668.63 2958.07,-701.43 3162.44,-701.43 3162.44,-668.63 2958.07,-668.63"/>
<text xml:space="preserve" text-anchor="start" x="2961.07" y="-679.43" font-family="Arial" font-size="14.00" fill="#c9c9c9">保存提交标识及待恢复回执，保留候选</text>
</g>
<!-- asset_commands&#45;&gt;confirmation -->
<g id="edge7" class="edge">
<title>asset_commands&#45;&gt;confirmation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2445.01,-596.15C2651.6,-580.89 2941.24,-568.26 3194.62,-589.2 3240.85,-593.02 3288.77,-598.37 3336.64,-604.65"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3336.07,-607.22 3343.85,-605.6 3336.76,-602.02 3336.07,-607.22"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2901.9,-592.2 2901.9,-625 2925.9,-625 2925.9,-592.2 2901.9,-592.2"/>
<text xml:space="preserve" text-anchor="start" x="2910.01" y="-605.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">6</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2928.9,-592.2 2928.9,-625 3191.62,-625 3191.62,-592.2 2928.9,-592.2"/>
<text xml:space="preserve" text-anchor="start" x="2931.9" y="-603" font-family="Arial" font-size="14.00" fill="#c9c9c9">按提交标识交付核对结论，归还可用性或消费候选</text>
</g>
<!-- refresh&#45;&gt;refresh_1 -->
<g id="edge3" class="edge">
<title>refresh&#45;&gt;refresh_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2838.87,-222.26C2996.81,-201.32 3162.94,-179.29 3313.34,-159.35"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3313.59,-161.96 3320.68,-158.37 3312.9,-156.76 3313.59,-161.96"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2936.91,-216.73 2936.91,-249.53 2960.91,-249.53 2960.91,-216.73 2936.91,-216.73"/>
<text xml:space="preserve" text-anchor="start" x="2945.01" y="-229.93" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2963.91,-216.73 2963.91,-249.53 3156.61,-249.53 3156.61,-216.73 2963.91,-216.73"/>
<text xml:space="preserve" text-anchor="start" x="2966.91" y="-227.53" font-family="Arial" font-size="14.00" fill="#c9c9c9">实际文件事件或共享工作区重新读取</text>
</g>
<!-- refresh&#45;&gt;view_service -->
<g id="edge6" class="edge">
<title>refresh&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2838.87,-345.53C3098.1,-358.91 3379.4,-373.42 3576.97,-383.62"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3576.55,-386.23 3584.18,-383.99 3576.82,-380.98 3576.55,-386.23"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2942.74,-364.7 2942.74,-397.5 2966.74,-397.5 2966.74,-364.7 2942.74,-364.7"/>
<text xml:space="preserve" text-anchor="start" x="2950.85" y="-377.9" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2969.74,-364.7 2969.74,-397.5 3150.77,-397.5 3150.77,-364.7 2969.74,-364.7"/>
<text xml:space="preserve" text-anchor="start" x="2972.74" y="-375.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">刷新实际变化，单独交付刷新错误</text>
</g>
</g>
</svg>
`;case`asset_implementation_order`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="4887pt" height="1370pt"
 viewBox="0.00 0.00 4887.00 1370.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1355.05)">
<!-- scheduler -->
<g id="node1" class="node">
<title>scheduler</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1265.35,-470 0,-470 0,-290 1265.35,-290 1265.35,-470"/>
<text xml:space="preserve" text-anchor="start" x="599.34" y="-401" font-family="Arial" font-size="20.00" fill="#eff6ff">生成调度</text>
<text xml:space="preserve" text-anchor="start" x="424.28" y="-378" font-family="Arial" font-size="15.00" fill="#bfdbfe">接受前接管请求输入字节，接受后由 Host Scope 持有 Fiber。以 Effect</text>
<text xml:space="preserve" text-anchor="start" x="593.9" y="-360" font-family="Arial" font-size="15.00" fill="#bfdbfe">Semaphore</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-342" font-family="Arial" font-size="15.00" fill="#bfdbfe">限制同时运行的生成任务为四个。调用方中断只结束等待，显式取消停止本地任务并交付已知的远端停止事实。执行结果通过能力合同组装并校验，整批成功后登记候选；失败释放本次未交付产物。状态查询读取任务事实。</text>
</g>
<!-- inspection -->
<g id="node2" class="node">
<title>inspection</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2768.9,-760 2312.84,-760 2312.84,-580 2768.9,-580 2768.9,-760"/>
<text xml:space="preserve" text-anchor="start" x="2482.53" y="-682" font-family="Arial" font-size="20.00" fill="#eff6ff">确定性内容校验</text>
<text xml:space="preserve" text-anchor="start" x="2332.9" y="-659" font-family="Arial" font-size="15.00" fill="#bfdbfe">按已分组的成员和要求解码并交付实测信息。图片核对格式、尺寸和 alpha</text>
<text xml:space="preserve" text-anchor="start" x="2334.58" y="-641" font-family="Arial" font-size="15.00" fill="#bfdbfe">像素。音视频和模型组根据发布格式及真实产物选择解码与引用校验能力。</text>
</g>
<!-- review -->
<g id="node3" class="node">
<title>review</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="919.03,-1050 346.32,-1050 346.32,-870 919.03,-870 919.03,-1050"/>
<text xml:space="preserve" text-anchor="start" x="557.66" y="-972" font-family="Arial" font-size="20.00" fill="#eff6ff">选定候选的只读操作</text>
<text xml:space="preserve" text-anchor="start" x="513.9" y="-949" font-family="Arial" font-size="15.00" fill="#bfdbfe">按候选身份读取已校验图片。切片预览交付</text>
<text xml:space="preserve" text-anchor="start" x="366.37" y="-931" font-family="Arial" font-size="15.00" fill="#bfdbfe">PNG，远端视觉评阅交付观察意见。可重做预览或评阅，结果独立于生成任务终态及工程提交。</text>
</g>
<!-- slice -->
<g id="node4" class="node">
<title>slice</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2803.07,-1050 2278.67,-1050 2278.67,-870 2803.07,-870 2803.07,-1050"/>
<text xml:space="preserve" text-anchor="start" x="2462.51" y="-981" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas 九宫格预览</text>
<text xml:space="preserve" text-anchor="start" x="2378.32" y="-958" font-family="Arial" font-size="15.00" fill="#bfdbfe">用候选图片、slicedBorderLB/RT、slicedRectLB/RT</text>
<text xml:space="preserve" text-anchor="start" x="2298.73" y="-940" font-family="Arial" font-size="15.00" fill="#bfdbfe">和目标尺寸装配 CanvasDocument。文档内临时引用绑定实际图片字节。唯一 CPU</text>
<text xml:space="preserve" text-anchor="start" x="2454.6" y="-922" font-family="Arial" font-size="15.00" fill="#bfdbfe">renderer 交付多尺寸 PNG。</text>
</g>
<!-- asset_commands -->
<g id="node5" class="node">
<title>asset_commands</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2817.23,-470 2264.52,-470 2264.52,-290 2817.23,-290 2817.23,-470"/>
<text xml:space="preserve" text-anchor="start" x="2425.85" y="-392" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 资产命令与工程提交协调</text>
<text xml:space="preserve" text-anchor="start" x="2284.57" y="-369" font-family="Arial" font-size="15.00" fill="#bfdbfe">接受确认后在工作区执行，先进入工程编排边界再取得候选消费许可，固定候选内容并走共享</text>
<text xml:space="preserve" text-anchor="start" x="2309.57" y="-351" font-family="Arial" font-size="15.00" fill="#bfdbfe">Editing 提交。统一交付实际提交及视图刷新结果，通过提交标识向候选交付回执。</text>
</g>
<!-- transaction -->
<g id="node6" class="node">
<title>transaction</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4856.43,-470 3703.61,-470 3703.61,-290 4856.43,-290 4856.43,-470"/>
<text xml:space="preserve" text-anchor="start" x="4221.68" y="-401" font-family="Arial" font-size="20.00" fill="#eff6ff">提交与实际重读</text>
<text xml:space="preserve" text-anchor="start" x="4174.55" y="-378" font-family="Arial" font-size="15.00" fill="#bfdbfe">接受 Editing 的唯一 EntityChange</text>
<text xml:space="preserve" text-anchor="start" x="3723.66" y="-360" font-family="Arial" font-size="15.00" fill="#bfdbfe">候选，在实体许可内核对完整基准、写入并重读实际文件。按提交标识保留写入与重读阶段结果。重读失败时保留本次提交的预期效果，在同一实体服务重建后核对实际文件、目录、资源身份和引用，向</text>
<text xml:space="preserve" text-anchor="start" x="4074.98" y="-342" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 交付实际变化或冲突。原写入结果保持可查询，原候选只应用一次。</text>
</g>
<!-- entry -->
<g id="node7" class="node">
<title>entry</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1027.8,-1340 237.55,-1340 237.55,-1160 1027.8,-1160 1027.8,-1340"/>
<text xml:space="preserve" text-anchor="start" x="557.66" y="-1253" font-family="Arial" font-size="20.00" fill="#eff6ff">生成与评阅调用入口</text>
<text xml:space="preserve" text-anchor="start" x="257.6" y="-1230" font-family="Arial" font-size="15.00" fill="#bfdbfe">以明确能力和工作流准备原生执行。生成将输出角色交给能力分组。评阅在明确的评阅工作流中取得观察意见，保持所选候选内容不变。</text>
</g>
<!-- transport -->
<g id="node8" class="node">
<title>transport</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2936,-1340 2145.74,-1340 2145.74,-1160 2936,-1160 2936,-1340"/>
<text xml:space="preserve" text-anchor="start" x="2450.86" y="-1271" font-family="Arial" font-size="20.00" fill="#eff6ff">Comfy 提供者执行边界</text>
<text xml:space="preserve" text-anchor="start" x="2344.55" y="-1248" font-family="Arial" font-size="15.00" fill="#bfdbfe">按显式配置调用一个提供者，以 Node fetch、AbortSignal、Effect</text>
<text xml:space="preserve" text-anchor="start" x="2452.11" y="-1230" font-family="Arial" font-size="15.00" fill="#bfdbfe">和 Zod 执行该提供者的 HTTP</text>
<text xml:space="preserve" text-anchor="start" x="2165.8" y="-1212" font-family="Arial" font-size="15.00" fill="#bfdbfe">协议。交付带提供者身份的远端任务标识、执行及取消事实、具名输出字节流。提供者错误原样进入本次执行结果，选择不会自动切换。</text>
</g>
<!-- capabilities -->
<g id="node9" class="node">
<title>capabilities</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3167.3,-180 1914.45,-180 1914.45,0 3167.3,0 3167.3,-180"/>
<text xml:space="preserve" text-anchor="start" x="2465.86" y="-93" font-family="Arial" font-size="20.00" fill="#eff6ff">能力输入与候选分组</text>
<text xml:space="preserve" text-anchor="start" x="1934.5" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">定义原图、风格参考或遮罩的输入角色、必需输出、可选候选分组及可声明的质量要求。单张贴图、序列帧和互相依赖的模型文件组各由对应能力确定成员。按工作流交付的输出角色组装并检查完整性，再交给本地校验。</text>
</g>
<!-- scheduler&#45;&gt;inspection -->
<g id="edge1" class="edge">
<title>scheduler&#45;&gt;inspection</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1225.06,-469.97C1588.64,-525.28 2034.69,-593.14 2302.63,-633.91"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2302.08,-636.48 2309.89,-635.01 2302.87,-631.29 2302.08,-636.48"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1392.91,-562.5 1392.91,-602.1 1416.91,-602.1 1416.91,-562.5 1392.91,-562.5"/>
<text xml:space="preserve" text-anchor="start" x="1401.02" y="-579.1" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1419.91,-562.5 1419.91,-602.1 1786.88,-602.1 1786.88,-562.5 1419.91,-562.5"/>
<text xml:space="preserve" text-anchor="start" x="1422.91" y="-585.1" font-family="Arial" font-size="14.00" fill="#c9c9c9">1a · 用已知 PNG 定下候选文件合同，验证流式暂存、解码、尺寸及</text>
<text xml:space="preserve" text-anchor="start" x="1586.27" y="-568.3" font-family="Arial" font-size="14.00" fill="#c9c9c9">alpha</text>
</g>
<!-- scheduler&#45;&gt;asset_commands -->
<g id="edge5" class="edge">
<title>scheduler&#45;&gt;asset_commands</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1275.55,-380C1612.16,-380 2006.95,-380 2264.66,-380"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1275.63,-377.38 1268.13,-380 1275.63,-382.63 1275.63,-377.38"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1328.35,-383 1328.35,-439.4 1352.35,-439.4 1352.35,-383 1328.35,-383"/>
<text xml:space="preserve" text-anchor="start" x="1336.46" y="-408" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1355.35,-383 1355.35,-439.4 1851.45,-439.4 1851.45,-383 1355.35,-383"/>
<text xml:space="preserve" text-anchor="start" x="1589.78" y="-422.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">2b ·</text>
<text xml:space="preserve" text-anchor="start" x="1358.35" y="-405.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">验证显式选择、四并发、按提供者报告取消事实、释放和生成到引用。验收后按已验证能力注册</text>
<text xml:space="preserve" text-anchor="start" x="1479.31" y="-388.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">MCP。Toolkit 交付复用现有 Node.js 运行时</text>
</g>
<!-- scheduler&#45;&gt;capabilities -->
<g id="edge6" class="edge">
<title>scheduler&#45;&gt;capabilities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1225.06,-290.03C1451.8,-255.53 1710.61,-216.16 1938.29,-181.52"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1938.41,-184.16 1945.43,-180.44 1937.62,-178.97 1938.41,-184.16"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1373.86,-272.5 1373.86,-312.1 1397.86,-312.1 1397.86,-272.5 1373.86,-272.5"/>
<text xml:space="preserve" text-anchor="start" x="1381.97" y="-289.1" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1400.86,-272.5 1400.86,-312.1 1805.94,-312.1 1805.94,-272.5 1400.86,-272.5"/>
<text xml:space="preserve" text-anchor="start" x="1496.04" y="-295.1" font-family="Arial" font-size="14.00" fill="#c9c9c9">3 · 按各自真实工作流、校验与 CreatAI</text>
<text xml:space="preserve" text-anchor="start" x="1403.86" y="-278.3" font-family="Arial" font-size="14.00" fill="#c9c9c9">发布合同逐项接入图像编辑、视频或帧组、音乐、音效、图生 3D 和视觉评阅</text>
</g>
<!-- review&#45;&gt;slice -->
<g id="edge2" class="edge">
<title>review&#45;&gt;slice</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M918.79,-960C1283.45,-960 1910.46,-960 2268.42,-960"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2268.4,-962.63 2275.9,-960 2268.4,-957.38 2268.4,-962.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1470.32,-963 1470.32,-995.8 1494.32,-995.8 1494.32,-963 1470.32,-963"/>
<text xml:space="preserve" text-anchor="start" x="1478.42" y="-976.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1497.32,-963 1497.32,-995.8 1709.48,-995.8 1709.48,-963 1497.32,-963"/>
<text xml:space="preserve" text-anchor="start" x="1500.32" y="-973.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">1b · 用同一候选验证多尺寸九宫格像素</text>
</g>
<!-- asset_commands&#45;&gt;transaction -->
<g id="edge3" class="edge">
<title>asset_commands&#45;&gt;transaction</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2817.13,-380C3051.84,-380 3397.29,-380 3693.45,-380"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3693.44,-382.63 3700.94,-380 3693.44,-377.38 3693.44,-382.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3230.3,-383 3230.3,-415.8 3254.3,-415.8 3254.3,-383 3230.3,-383"/>
<text xml:space="preserve" text-anchor="start" x="3238.4" y="-396.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3257.3,-383 3257.3,-415.8 3640.61,-415.8 3640.61,-383 3257.3,-383"/>
<text xml:space="preserve" text-anchor="start" x="3260.3" y="-393.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">1c · 验证显式确认、实际 GUID、Canvas 引用和重读失败后只写一次</text>
</g>
<!-- entry&#45;&gt;transport -->
<g id="edge4" class="edge">
<title>entry&#45;&gt;transport</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1027.77,-1250C1351.77,-1250 1809.06,-1250 2135.76,-1250"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2135.34,-1252.63 2142.84,-1250 2135.34,-1247.38 2135.34,-1252.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1433.37,-1253 1433.37,-1292.6 1457.37,-1292.6 1457.37,-1253 1433.37,-1253"/>
<text xml:space="preserve" text-anchor="start" x="1441.48" y="-1269.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1460.37,-1253 1460.37,-1292.6 1746.43,-1292.6 1746.43,-1253 1460.37,-1253"/>
<text xml:space="preserve" text-anchor="start" x="1514.71" y="-1275.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">2a · 任一提供者可先交付真实 UI</text>
<text xml:space="preserve" text-anchor="start" x="1463.37" y="-1258.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">贴图。新增提供者独立验证工作流、节点、模型和产物</text>
</g>
</g>
</svg>
`;case`asset_runninghub_execution`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3022pt" height="210pt"
 viewBox="0.00 0.00 3022.00 210.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 195.05)">
<!-- entry -->
<g id="node1" class="node">
<title>entry</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="790.26,-180 0,-180 0,0 790.26,0 790.26,-180"/>
<text xml:space="preserve" text-anchor="start" x="320.11" y="-93" font-family="Arial" font-size="20.00" fill="#eff6ff">生成与评阅调用入口</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">以明确能力和工作流准备原生执行。生成将输出角色交给能力分组。评阅在明确的评阅工作流中取得观察意见，保持所选候选内容不变。</text>
</g>
<!-- transport -->
<g id="node2" class="node">
<title>transport</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2019.64,-180 1229.38,-180 1229.38,0 2019.64,0 2019.64,-180"/>
<text xml:space="preserve" text-anchor="start" x="1534.5" y="-111" font-family="Arial" font-size="20.00" fill="#eff6ff">Comfy 提供者执行边界</text>
<text xml:space="preserve" text-anchor="start" x="1428.19" y="-88" font-family="Arial" font-size="15.00" fill="#bfdbfe">按显式配置调用一个提供者，以 Node fetch、AbortSignal、Effect</text>
<text xml:space="preserve" text-anchor="start" x="1535.74" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">和 Zod 执行该提供者的 HTTP</text>
<text xml:space="preserve" text-anchor="start" x="1249.44" y="-52" font-family="Arial" font-size="15.00" fill="#bfdbfe">协议。交付带提供者身份的远端任务标识、执行及取消事实、具名输出字节流。提供者错误原样进入本次执行结果，选择不会自动切换。</text>
</g>
<!-- runninghub -->
<g id="node3" class="node">
<title>runninghub</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2991.57,-180 2433.86,-180 2433.86,0 2991.57,0 2991.57,-180"/>
<text xml:space="preserve" text-anchor="start" x="2596" y="-111" font-family="Arial" font-size="20.00" fill="#eff6ff">RunningHub 原生 ComfyUI</text>
<text xml:space="preserve" text-anchor="start" x="2530.57" y="-88" font-family="Arial" font-size="15.00" fill="#bfdbfe">执行已验证的原生 API graph。使用 /proxy 或 /proxy&#45;plus 的</text>
<text xml:space="preserve" text-anchor="start" x="2601.41" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">upload/image、prompt、history 和</text>
<text xml:space="preserve" text-anchor="start" x="2453.92" y="-52" font-family="Arial" font-size="15.00" fill="#bfdbfe">view。公共模型清单仅供核对，账户收藏是独立事实。远端取消以已核实的任务级接口为准。</text>
</g>
<!-- entry&#45;&gt;transport -->
<g id="edge1" class="edge">
<title>entry&#45;&gt;transport</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M789.97,-90C927.1,-90 1081.12,-90 1219.09,-90"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1218.9,-92.63 1226.4,-90 1218.9,-87.38 1218.9,-92.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="853.26,-93 853.26,-125.8 877.26,-125.8 877.26,-93 853.26,-93"/>
<text xml:space="preserve" text-anchor="start" x="861.37" y="-106.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="880.26,-93 880.26,-125.8 1166.38,-125.8 1166.38,-93 880.26,-93"/>
<text xml:space="preserve" text-anchor="start" x="883.26" y="-103.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">显式选择 RunningHub 和对应已验证的 API graph</text>
</g>
<!-- transport&#45;&gt;runninghub -->
<g id="edge2" class="edge">
<title>transport&#45;&gt;runninghub</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2019.58,-90C2153.15,-90 2299.77,-90 2423.54,-90"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2423.4,-92.63 2430.9,-90 2423.4,-87.38 2423.4,-92.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2082.64,-93 2082.64,-125.8 2106.64,-125.8 2106.64,-93 2082.64,-93"/>
<text xml:space="preserve" text-anchor="start" x="2090.75" y="-106.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2109.64,-93 2109.64,-125.8 2370.86,-125.8 2370.86,-93 2109.64,-93"/>
<text xml:space="preserve" text-anchor="start" x="2112.64" y="-103.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">upload/image → prompt → history → view</text>
</g>
<!-- transport&#45;&gt;runninghub -->
<g id="edge3" class="edge">
<title>transport&#45;&gt;runninghub</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2029.77,-27.22C2141.29,-17.32 2262.29,-13.44 2373.86,-24.2 2393.49,-26.09 2413.67,-28.59 2433.94,-31.51"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2029.6,-24.6 2022.36,-27.89 2030.07,-29.83 2029.6,-24.6"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2112.61,-27.2 2112.61,-60 2136.61,-60 2136.61,-27.2 2112.61,-27.2"/>
<text xml:space="preserve" text-anchor="start" x="2120.72" y="-40.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2139.61,-27.2 2139.61,-60 2340.89,-60 2340.89,-27.2 2139.61,-27.2"/>
<text xml:space="preserve" text-anchor="start" x="2142.61" y="-38" font-family="Arial" font-size="14.00" fill="#c9c9c9">promptId、执行事实与具名节点输出</text>
</g>
</g>
</svg>
`;case`asset_comfy_cloud_execution`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2919pt" height="210pt"
 viewBox="0.00 0.00 2919.00 210.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 195.05)">
<!-- entry -->
<g id="node1" class="node">
<title>entry</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="790.26,-180 0,-180 0,0 790.26,0 790.26,-180"/>
<text xml:space="preserve" text-anchor="start" x="320.11" y="-93" font-family="Arial" font-size="20.00" fill="#eff6ff">生成与评阅调用入口</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">以明确能力和工作流准备原生执行。生成将输出角色交给能力分组。评阅在明确的评阅工作流中取得观察意见，保持所选候选内容不变。</text>
</g>
<!-- transport -->
<g id="node2" class="node">
<title>transport</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2022.72,-180 1232.46,-180 1232.46,0 2022.72,0 2022.72,-180"/>
<text xml:space="preserve" text-anchor="start" x="1537.58" y="-111" font-family="Arial" font-size="20.00" fill="#eff6ff">Comfy 提供者执行边界</text>
<text xml:space="preserve" text-anchor="start" x="1431.27" y="-88" font-family="Arial" font-size="15.00" fill="#bfdbfe">按显式配置调用一个提供者，以 Node fetch、AbortSignal、Effect</text>
<text xml:space="preserve" text-anchor="start" x="1538.83" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">和 Zod 执行该提供者的 HTTP</text>
<text xml:space="preserve" text-anchor="start" x="1252.52" y="-52" font-family="Arial" font-size="15.00" fill="#bfdbfe">协议。交付带提供者身份的远端任务标识、执行及取消事实、具名输出字节流。提供者错误原样进入本次执行结果，选择不会自动切换。</text>
</g>
<!-- comfy_cloud -->
<g id="node3" class="node">
<title>comfy_cloud</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2888.58,-180 2463.36,-180 2463.36,0 2888.58,0 2888.58,-180"/>
<text xml:space="preserve" text-anchor="start" x="2598.72" y="-102" font-family="Arial" font-size="20.00" fill="#eff6ff">官方 Comfy Cloud</text>
<text xml:space="preserve" text-anchor="start" x="2483.83" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">通过官方 Comfy API v2 执行工作流。使用 Bearer 凭据、assets</text>
<text xml:space="preserve" text-anchor="start" x="2483.42" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">上传及下载、jobs 提交及查询。任务级取消以 job 的实际状态为准。</text>
</g>
<!-- entry&#45;&gt;transport -->
<g id="edge1" class="edge">
<title>entry&#45;&gt;transport</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M790.11,-90C928.14,-90 1083.32,-90 1222.19,-90"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1222.06,-92.63 1229.56,-90 1222.06,-87.38 1222.06,-92.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="853.26,-93 853.26,-125.8 877.26,-125.8 877.26,-93 853.26,-93"/>
<text xml:space="preserve" text-anchor="start" x="861.37" y="-106.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="880.26,-93 880.26,-125.8 1169.46,-125.8 1169.46,-93 880.26,-93"/>
<text xml:space="preserve" text-anchor="start" x="883.26" y="-103.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">显式选择 Comfy Cloud 和对应已验证的 API graph</text>
</g>
<!-- transport&#45;&gt;comfy_cloud -->
<g id="edge2" class="edge">
<title>transport&#45;&gt;comfy_cloud</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2022.69,-90C2168.21,-90 2327.95,-90 2452.92,-90"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2452.85,-92.63 2460.35,-90 2452.85,-87.38 2452.85,-92.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2085.72,-93 2085.72,-125.8 2109.72,-125.8 2109.72,-93 2085.72,-93"/>
<text xml:space="preserve" text-anchor="start" x="2093.83" y="-106.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2112.72,-93 2112.72,-125.8 2400.36,-125.8 2400.36,-93 2112.72,-93"/>
<text xml:space="preserve" text-anchor="start" x="2115.72" y="-103.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">上传 assets、提交 jobs、按 job ID 查询并下载输出</text>
</g>
<!-- transport&#45;&gt;comfy_cloud -->
<g id="edge3" class="edge">
<title>transport&#45;&gt;comfy_cloud</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2032.7,-24.58C2152.21,-13.62 2283.21,-9.85 2403.36,-24.2 2423,-26.54 2443.26,-29.81 2463.46,-33.64"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2032.51,-21.96 2025.29,-25.27 2033,-27.18 2032.51,-21.96"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2120.74,-27.2 2120.74,-60 2144.74,-60 2144.74,-27.2 2120.74,-27.2"/>
<text xml:space="preserve" text-anchor="start" x="2128.85" y="-40.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2147.74,-27.2 2147.74,-60 2365.35,-60 2365.35,-27.2 2147.74,-27.2"/>
<text xml:space="preserve" text-anchor="start" x="2150.74" y="-38" font-family="Arial" font-size="14.00" fill="#c9c9c9">job ID、实际状态、具名输出与内容链接</text>
</g>
</g>
</svg>
`;case`canvas_render`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2815pt" height="2470pt"
 viewBox="0.00 0.00 2815.00 2470.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 2454.65)">
<!-- entry -->
<g id="node1" class="node">
<title>entry</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1487.69,-2439.6 1068.31,-2439.6 1068.31,-2259.6 1487.69,-2259.6 1487.69,-2439.6"/>
<text xml:space="preserve" text-anchor="start" x="1227.99" y="-2361.6" font-family="Arial" font-size="20.00" fill="#eff6ff">唯一渲染入口</text>
<text xml:space="preserve" text-anchor="start" x="1088.36" y="-2338.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">CanvasRenderer 接收完整输入，驱动校验、布局、绘制与 PNG</text>
<text xml:space="preserve" text-anchor="start" x="1184.23" y="-2320.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">编码，同一请求独占并释放会话。</text>
</g>
<!-- nodes -->
<g id="node2" class="node">
<title>nodes</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1900.02,-2116.8 1579.98,-2116.8 1579.98,-1936.8 1900.02,-1936.8 1900.02,-2116.8"/>
<text xml:space="preserve" text-anchor="start" x="1689.99" y="-2029.8" font-family="Arial" font-size="20.00" fill="#eff6ff">节点能力调度</text>
<text xml:space="preserve" text-anchor="start" x="1607.9" y="-2006.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">按节点类型固定顺序调用能力；不持有 DOM。</text>
</g>
<!-- layout -->
<g id="node3" class="node">
<title>layout</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1912.14,-1148.4 971.86,-1148.4 971.86,-968.4 1912.14,-968.4 1912.14,-1148.4"/>
<text xml:space="preserve" text-anchor="start" x="1383.66" y="-1061.4" font-family="Arial" font-size="20.00" fill="#eff6ff">确定性布局计算</text>
<text xml:space="preserve" text-anchor="start" x="991.91" y="-1038.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">按校验后的节点专属字段与固定字体度量计算矩形、裁剪与文本行；布局树携带对应节点身份及有效值，供节点绘制和子节点布局使用，结果只存在当前渲染会话。</text>
</g>
<!-- dom_schema -->
<g id="node4" class="node">
<title>dom_schema</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="667.53,-825.6 166.47,-825.6 166.47,-645.6 667.53,-645.6 667.53,-825.6"/>
<text xml:space="preserve" text-anchor="start" x="366.99" y="-747.6" font-family="Arial" font-size="20.00" fill="#eff6ff">文档输入校验</text>
<text xml:space="preserve" text-anchor="start" x="186.53" y="-724.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">严格校验结构化文档，按唯一映射表提取与节点身份和顺序对应的节点专属 Option</text>
<text xml:space="preserve" text-anchor="start" x="201.95" y="-706.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Schema，供同次布局及绘制消费；保留原文档，不将投影写回持久化字段。</text>
</g>
<!-- state -->
<g id="node5" class="node">
<title>state</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2565.85,-825.6 2088.15,-825.6 2088.15,-645.6 2565.85,-645.6 2565.85,-825.6"/>
<text xml:space="preserve" text-anchor="start" x="2251.99" y="-747.6" font-family="Arial" font-size="20.00" fill="#eff6ff">渲染会话与资源结算</text>
<text xml:space="preserve" text-anchor="start" x="2261.96" y="-724.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">CpuRenderSession</text>
<text xml:space="preserve" text-anchor="start" x="2108.21" y="-706.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">登记资源、收束加载和释放、保留失败原因并输出诊断；显式时间保证确定性。</text>
</g>
<!-- contracts -->
<g id="node6" class="node">
<title>contracts</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1762.85,-180 1215.15,-180 1215.15,0 1762.85,0 1762.85,-180"/>
<text xml:space="preserve" text-anchor="start" x="1365.06" y="-120" font-family="Arial" font-size="20.00" fill="#eff6ff">CanvasDocument 与渲染合同</text>
<text xml:space="preserve" text-anchor="start" x="1311.05" y="-97" font-family="Arial" font-size="15.00" fill="#bfdbfe">持久化 Fields、节点类型、布局与文本结果、完整输入及 PNG</text>
<text xml:space="preserve" text-anchor="start" x="1235.2" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">输出合同；资源按文档引用标识绑定字节，工程相对路径显式可选以支持未入库候选。PNG</text>
<text xml:space="preserve" text-anchor="start" x="1358.97" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">同次携带节点索引链、名称、类型及 viewport</text>
<text xml:space="preserve" text-anchor="start" x="1338.97" y="-43" font-family="Arial" font-size="15.00" fill="#bfdbfe">四角供树形视图和选中高亮使用，不承担解析或绘制。</text>
</g>
<!-- features -->
<g id="node7" class="node">
<title>features</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2161.6,-1794 1666.4,-1794 1666.4,-1614 2161.6,-1614 2161.6,-1794"/>
<text xml:space="preserve" text-anchor="start" x="1863.99" y="-1716" font-family="Arial" font-size="20.00" fill="#eff6ff">节点绘制特性</text>
<text xml:space="preserve" text-anchor="start" x="1736.45" y="-1693" font-family="Arial" font-size="15.00" fill="#bfdbfe">按节点类型与固定能力顺序编排矩形、文本、滚动内容和 Spine</text>
<text xml:space="preserve" text-anchor="start" x="1686.45" y="-1675" font-family="Arial" font-size="15.00" fill="#bfdbfe">网格绘制；图片、九宫格与渐变合成委托 images，共用同次布局和 CPU 会话。</text>
</g>
<!-- images -->
<g id="node8" class="node">
<title>images</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2116.59,-1471.2 1711.41,-1471.2 1711.41,-1291.2 2116.59,-1291.2 2116.59,-1471.2"/>
<text xml:space="preserve" text-anchor="start" x="1880.66" y="-1384.2" font-family="Arial" font-size="20.00" fill="#eff6ff">图片合成</text>
<text xml:space="preserve" text-anchor="start" x="1731.47" y="-1361.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">资源字节解码、九宫格、渐变与颜色乘法；使用 CPU 图形后端。</text>
</g>
<!-- fields -->
<g id="node9" class="node">
<title>fields</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1104.83,-825.6 777.17,-825.6 777.17,-645.6 1104.83,-645.6 1104.83,-825.6"/>
<text xml:space="preserve" text-anchor="start" x="899.33" y="-738.6" font-family="Arial" font-size="20.00" fill="#eff6ff">特性有效值</text>
<text xml:space="preserve" text-anchor="start" x="797.22" y="-715.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一字段默认值与启用白名单，不修改持久化输入。</text>
</g>
<!-- values -->
<g id="node10" class="node">
<title>values</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1668.77,-825.6 1215.23,-825.6 1215.23,-645.6 1668.77,-645.6 1668.77,-825.6"/>
<text xml:space="preserve" text-anchor="start" x="1400.33" y="-747.6" font-family="Arial" font-size="20.00" fill="#eff6ff">富文本解析</text>
<text xml:space="preserve" text-anchor="start" x="1235.29" y="-724.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">只解析原版富文本方言；持久化字段、枚举、颜色与 GUID 使用 Canvas</text>
<text xml:space="preserve" text-anchor="start" x="1348.23" y="-706.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">领域合同，不复制转换层解析器。</text>
</g>
<!-- schema -->
<g id="node11" class="node">
<title>schema</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="938.34,-502.8 575.66,-502.8 575.66,-322.8 938.34,-322.8 938.34,-502.8"/>
<text xml:space="preserve" text-anchor="start" x="675.86" y="-424.8" font-family="Arial" font-size="20.00" fill="#eff6ff">结构化节点 Schema</text>
<text xml:space="preserve" text-anchor="start" x="595.71" y="-401.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">声明结构化 Canvas 节点的确定类型字段；HTML/XML</text>
<text xml:space="preserve" text-anchor="start" x="638.23" y="-383.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">解析归纯转换，本节点不执行解析或绘制。</text>
</g>
<!-- raster -->
<g id="node12" class="node">
<title>raster</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2660.92,-502.8 2309.08,-502.8 2309.08,-322.8 2660.92,-322.8 2660.92,-502.8"/>
<text xml:space="preserve" text-anchor="start" x="2383.87" y="-424.8" font-family="Arial" font-size="20.00" fill="#eff6ff">CPU 光栅化与 PNG 编码</text>
<text xml:space="preserve" text-anchor="start" x="2367.46" y="-401.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">CanvasKit WASM/Skia 软件 surface</text>
<text xml:space="preserve" text-anchor="start" x="2329.14" y="-383.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">承担字体度量、文字、路径、位图与网格，禁用 GPU。</text>
</g>
<!-- entry&#45;&gt;nodes -->
<g id="edge1" class="edge">
<title>entry&#45;&gt;nodes</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1406.08,-2259.67C1467.54,-2216.99 1541.23,-2165.82 1603.72,-2122.43"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1604.92,-2124.79 1609.59,-2118.36 1601.93,-2120.48 1604.92,-2124.79"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1522.85,-2176.8 1522.85,-2199.6 1575.53,-2199.6 1575.53,-2176.8 1522.85,-2176.8"/>
<text xml:space="preserve" text-anchor="start" x="1525.85" y="-2182.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">能力调度</text>
</g>
<!-- entry&#45;&gt;layout -->
<g id="edge2" class="edge">
<title>entry&#45;&gt;layout</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1278,-2259.75C1278,-2195.35 1278,-2106.19 1278,-2027.8 1278,-2027.8 1278,-2027.8 1278,-1380.2 1278,-1298.8 1320.38,-1217.27 1362.05,-1156.76"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1364.04,-1158.5 1366.18,-1150.85 1359.73,-1155.49 1364.04,-1158.5"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1278,-1692.6 1278,-1715.4 1330.68,-1715.4 1330.68,-1692.6 1278,-1692.6"/>
<text xml:space="preserve" text-anchor="start" x="1281" y="-1698.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">布局阶段</text>
</g>
<!-- entry&#45;&gt;dom_schema -->
<g id="edge3" class="edge">
<title>entry&#45;&gt;dom_schema</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1068.5,-2310.16C823.79,-2259.15 452,-2159.91 452,-2027.8 452,-2027.8 452,-2027.8 452,-1057.4 452,-982.84 442.54,-899.1 433.46,-835.87"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="436.06,-835.55 432.38,-828.51 430.87,-836.31 436.06,-835.55"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="452,-1531.2 452,-1554 504.68,-1554 504.68,-1531.2 452,-1531.2"/>
<text xml:space="preserve" text-anchor="start" x="455" y="-1537" font-family="Arial" font-size="14.00" fill="#c9c9c9">文档校验</text>
</g>
<!-- entry&#45;&gt;state -->
<g id="edge4" class="edge">
<title>entry&#45;&gt;state</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1487.37,-2343.58C1876.95,-2328.52 2674,-2268.32 2674,-2027.8 2674,-2027.8 2674,-2027.8 2674,-1057.4 2674,-960.53 2600.18,-884.77 2520.64,-831.26"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2522.16,-829.12 2514.45,-827.17 2519.26,-833.5 2522.16,-829.12"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2674,-1531.2 2674,-1554 2785.02,-1554 2785.02,-1531.2 2674,-1531.2"/>
<text xml:space="preserve" text-anchor="start" x="2677" y="-1537" font-family="Arial" font-size="14.00" fill="#c9c9c9">独占会话与资源结算</text>
</g>
<!-- entry&#45;&gt;contracts -->
<g id="edge5" class="edge">
<title>entry&#45;&gt;contracts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1068.4,-2339.05C705.83,-2316.75 0,-2245.41 0,-2027.8 0,-2027.8 0,-2027.8 0,-411.8 0,-167.94 772.9,-108.95 1205,-95.02"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1205.02,-97.65 1212.44,-94.79 1204.86,-92.4 1205.02,-97.65"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="0,-1208.4 0,-1231.2 99.35,-1231.2 99.35,-1208.4 0,-1208.4"/>
<text xml:space="preserve" text-anchor="start" x="3" y="-1214.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">唯一入口输入输出</text>
</g>
<!-- nodes&#45;&gt;layout -->
<g id="edge7" class="edge">
<title>nodes&#45;&gt;layout</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1682.84,-1937.02C1657.84,-1895.01 1629.96,-1843.33 1611,-1794 1526.74,-1574.81 1477.57,-1301.97 1455.7,-1158.39"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1458.34,-1158.29 1454.62,-1151.27 1453.15,-1159.08 1458.34,-1158.29"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1534.88,-1531.2 1534.88,-1554 1634.23,-1554 1634.23,-1531.2 1534.88,-1531.2"/>
<text xml:space="preserve" text-anchor="start" x="1537.88" y="-1537" font-family="Arial" font-size="14.00" fill="#c9c9c9">消费确定布局节点</text>
</g>
<!-- nodes&#45;&gt;state -->
<g id="edge8" class="edge">
<title>nodes&#45;&gt;state</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1899.82,-2017.35C2097.71,-1997.27 2409,-1929.93 2409,-1705 2409,-1705 2409,-1705 2409,-1057.4 2409,-981.14 2386.98,-897.78 2365.77,-835.15"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2368.28,-834.38 2363.35,-828.14 2363.31,-836.09 2368.28,-834.38"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2409,-1369.8 2409,-1392.6 2508.35,-1392.6 2508.35,-1369.8 2409,-1369.8"/>
<text xml:space="preserve" text-anchor="start" x="2412" y="-1375.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">共享同次绘制会话</text>
</g>
<!-- nodes&#45;&gt;features -->
<g id="edge6" class="edge">
<title>nodes&#45;&gt;features</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1788.24,-1936.87C1810.82,-1895.23 1837.78,-1845.52 1860.94,-1802.83"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1863.11,-1804.33 1864.38,-1796.49 1858.49,-1801.83 1863.11,-1804.33"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1832.22,-1854 1832.22,-1876.8 2059.93,-1876.8 2059.93,-1854 1832.22,-1854"/>
<text xml:space="preserve" text-anchor="start" x="1835.22" y="-1859.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">递归顺序由调度拥有，节点投影由特性拥有</text>
</g>
<!-- layout&#45;&gt;dom_schema -->
<g id="edge12" class="edge">
<title>layout&#45;&gt;dom_schema</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1157.84,-968.47C1007.25,-921.34 823.61,-863.86 676.83,-817.92"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="678.05,-815.55 670.11,-815.82 676.48,-820.56 678.05,-815.55"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="960.23,-885.6 960.23,-908.4 1141.27,-908.4 1141.27,-885.6 960.23,-885.6"/>
<text xml:space="preserve" text-anchor="start" x="963.23" y="-891.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">消费同次校验后的节点字段与身份</text>
</g>
<!-- layout&#45;&gt;state -->
<g id="edge15" class="edge">
<title>layout&#45;&gt;state</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1691.23,-968.46C1746.19,-948.76 1804.08,-927.93 1858,-908.4 1929.69,-882.43 2007.46,-854.04 2078.68,-827.94"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2079.25,-830.53 2085.39,-825.48 2077.44,-825.6 2079.25,-830.53"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1908.92,-885.6 1908.92,-908.4 2043.28,-908.4 2043.28,-885.6 1908.92,-885.6"/>
<text xml:space="preserve" text-anchor="start" x="1911.92" y="-891.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取同次会话的固定字体</text>
</g>
<!-- layout&#45;&gt;contracts -->
<g id="edge16" class="edge">
<title>layout&#45;&gt;contracts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1597.62,-968.47C1647.48,-931.28 1696.79,-883.19 1724,-825.6 1827.2,-607.19 1668.24,-331.79 1565.37,-188.2"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1567.58,-186.78 1561.06,-182.23 1563.32,-189.85 1567.58,-186.78"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1749.75,-562.8 1749.75,-585.6 1849.1,-585.6 1849.1,-562.8 1749.75,-562.8"/>
<text xml:space="preserve" text-anchor="start" x="1752.75" y="-568.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">交付唯一布局结果</text>
</g>
<!-- layout&#45;&gt;fields -->
<g id="edge13" class="edge">
<title>layout&#45;&gt;fields</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1303.11,-968.47C1236.32,-925.7 1156.23,-874.41 1088.36,-830.96"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1090.01,-828.9 1082.28,-827.06 1087.18,-833.32 1090.01,-828.9"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1206.52,-885.6 1206.52,-908.4 1375.89,-908.4 1375.89,-885.6 1206.52,-885.6"/>
<text xml:space="preserve" text-anchor="start" x="1209.52" y="-891.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">持有节点有效值的唯一布局结果</text>
</g>
<!-- layout&#45;&gt;values -->
<g id="edge14" class="edge">
<title>layout&#45;&gt;values</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1442,-968.47C1442,-927.27 1442,-878.16 1442,-835.77"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1444.63,-835.96 1442,-828.46 1439.38,-835.96 1444.63,-835.96"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1442,-885.6 1442,-908.4 1576.36,-908.4 1576.36,-885.6 1442,-885.6"/>
<text xml:space="preserve" text-anchor="start" x="1445" y="-891.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">持有解析后的同次文本段</text>
</g>
<!-- dom_schema&#45;&gt;schema -->
<g id="edge17" class="edge">
<title>dom_schema&#45;&gt;schema</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M511.26,-645.67C556.03,-603.42 609.61,-552.87 655.3,-509.76"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="657,-511.76 660.65,-504.71 653.4,-507.94 657,-511.76"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="597.19,-562.8 597.19,-585.6 696.55,-585.6 696.55,-562.8 597.19,-562.8"/>
<text xml:space="preserve" text-anchor="start" x="600.19" y="-568.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">提取节点专属字段</text>
</g>
<!-- state&#45;&gt;contracts -->
<g id="edge22" class="edge">
<title>state&#45;&gt;contracts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2262.62,-645.62C2169.81,-519.41 2000.54,-297.33 1918,-240 1874.03,-209.46 1823.21,-184.64 1772.26,-164.65"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1773.51,-162.32 1765.57,-162.07 1771.62,-167.22 1773.51,-162.32"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2154.66,-401.4 2154.66,-424.2 2242.35,-424.2 2242.35,-401.4 2154.66,-401.4"/>
<text xml:space="preserve" text-anchor="start" x="2157.66" y="-407.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">会话与资源状态</text>
</g>
<!-- state&#45;&gt;raster -->
<g id="edge21" class="edge">
<title>state&#45;&gt;raster</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2370.8,-645.67C2391.26,-604.12 2415.69,-554.53 2436.69,-511.9"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2438.95,-513.23 2439.91,-505.35 2434.24,-510.91 2438.95,-513.23"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2410.74,-562.8 2410.74,-585.6 2559.89,-585.6 2559.89,-562.8 2410.74,-562.8"/>
<text xml:space="preserve" text-anchor="start" x="2413.74" y="-568.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">会话拥有独占软件 surface</text>
</g>
<!-- features&#45;&gt;images -->
<g id="edge9" class="edge">
<title>features&#45;&gt;images</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1914,-1614.07C1914,-1572.87 1914,-1523.76 1914,-1481.37"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1916.63,-1481.56 1914,-1474.06 1911.38,-1481.56 1916.63,-1481.56"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1914,-1531.2 1914,-1554 2095.03,-1554 2095.03,-1531.2 1914,-1531.2"/>
<text xml:space="preserve" text-anchor="start" x="1917" y="-1537" font-family="Arial" font-size="14.00" fill="#c9c9c9">复用节点投影输入和同次会话合同</text>
</g>
<!-- images&#45;&gt;layout -->
<g id="edge10" class="edge">
<title>images&#45;&gt;layout</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1783.15,-1291.27C1720.35,-1248.59 1645.07,-1197.42 1581.23,-1154.03"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1582.88,-1151.98 1575.2,-1149.93 1579.93,-1156.32 1582.88,-1151.98"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1692.15,-1208.4 1692.15,-1231.2 1791.5,-1231.2 1791.5,-1208.4 1692.15,-1208.4"/>
<text xml:space="preserve" text-anchor="start" x="1695.15" y="-1214.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">消费同一布局结果</text>
</g>
<!-- images&#45;&gt;state -->
<g id="edge11" class="edge">
<title>images&#45;&gt;state</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1970.99,-1291.39C2047.92,-1171.5 2184.52,-958.63 2264.29,-834.33"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2266.45,-835.81 2268.3,-828.08 2262.04,-832.98 2266.45,-835.81"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2174.99,-1047 2174.99,-1069.8 2286.01,-1069.8 2286.01,-1047 2174.99,-1047"/>
<text xml:space="preserve" text-anchor="start" x="2177.99" y="-1052.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">使用会话拥有的资源</text>
</g>
<!-- fields&#45;&gt;contracts -->
<g id="edge19" class="edge">
<title>fields&#45;&gt;contracts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1016.62,-645.79C1119,-525.54 1301.04,-311.75 1406.74,-187.61"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1408.45,-189.65 1411.31,-182.24 1404.45,-186.25 1408.45,-189.65"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1287.3,-401.4 1287.3,-424.2 1398.32,-424.2 1398.32,-401.4 1287.3,-401.4"/>
<text xml:space="preserve" text-anchor="start" x="1290.3" y="-407.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">消费节点类型白名单</text>
</g>
<!-- fields&#45;&gt;schema -->
<g id="edge18" class="edge">
<title>fields&#45;&gt;schema</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M889.99,-645.67C866.11,-604.03 837.6,-554.32 813.11,-511.63"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="815.46,-510.46 809.46,-505.26 810.91,-513.07 815.46,-510.46"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="854.52,-562.8 854.52,-585.6 985.78,-585.6 985.78,-562.8 854.52,-562.8"/>
<text xml:space="preserve" text-anchor="start" x="857.52" y="-568.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">消费唯一节点 Schema</text>
</g>
<!-- values&#45;&gt;contracts -->
<g id="edge20" class="edge">
<title>values&#45;&gt;contracts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1448.49,-645.79C1457.21,-526.38 1472.66,-314.73 1481.75,-190.23"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1484.36,-190.63 1482.28,-182.95 1479.12,-190.24 1484.36,-190.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1471.7,-401.4 1471.7,-424.2 1559.38,-424.2 1559.38,-401.4 1471.7,-401.4"/>
<text xml:space="preserve" text-anchor="start" x="1474.7" y="-407.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">产生具名文本段</text>
</g>
<!-- schema&#45;&gt;contracts -->
<g id="edge23" class="edge">
<title>schema&#45;&gt;contracts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M866.14,-323.01C906.16,-293.57 952.97,-262.59 998.99,-240 1063.6,-208.29 1136.34,-181.73 1205.61,-160.25"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1206.07,-162.85 1212.46,-158.14 1204.52,-157.83 1206.07,-162.85"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="998.99,-240 998.99,-262.8 1075,-262.8 1075,-240 998.99,-240"/>
<text xml:space="preserve" text-anchor="start" x="1001.99" y="-245.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">文档节点类型</text>
</g>
<!-- raster&#45;&gt;contracts -->
<g id="edge24" class="edge">
<title>raster&#45;&gt;contracts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2355.25,-322.96C2306.46,-292.9 2249.36,-261.52 2194,-240 2059.91,-187.87 1904.02,-152.5 1772.97,-129.37"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1773.6,-126.81 1765.76,-128.1 1772.7,-131.98 1773.6,-126.81"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2244.59,-240 2244.59,-262.8 2347.05,-262.8 2347.05,-240 2244.59,-240"/>
<text xml:space="preserve" text-anchor="start" x="2247.59" y="-245.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">像素与 PNG 结果</text>
</g>
</g>
</svg>
`;case`pi_session_start`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3056pt" height="1065pt"
 viewBox="0.00 0.00 3056.00 1065.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1050.05)">
<!-- pi_agent -->
<g id="node1" class="node">
<title>pi_agent</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="533.79,-315 0,-315 0,-135 533.79,-135 533.79,-315"/>
<text xml:space="preserve" text-anchor="start" x="213.55" y="-246" font-family="Arial" font-size="20.00" fill="#eff6ff">Pi 官方运行时</text>
<text xml:space="preserve" text-anchor="start" x="191.87" y="-223" font-family="Arial" font-size="15.00" fill="#bfdbfe">外部 Pi v1.0.0，官方提交</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-205" font-family="Arial" font-size="15.00" fill="#bfdbfe">a13d35a742c6ef8462812a28fbe1d8c8b7431c32。拥有会话、扩展事件、MCP</text>
<text xml:space="preserve" text-anchor="start" x="62.67" y="-187" font-family="Arial" font-size="15.00" fill="#bfdbfe">客户端、工具取消与文本和图片交付；Toolkit 不建立第二 Agent 会话。</text>
</g>
<!-- logic -->
<g id="node2" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1342.83,-562 917.61,-562 917.61,-382 1342.83,-382 1342.83,-562"/>
<text xml:space="preserve" text-anchor="start" x="1055.2" y="-511" font-family="Arial" font-size="20.00" fill="#eff6ff">扩展生命周期与接入</text>
<text xml:space="preserve" text-anchor="start" x="961.83" y="-488" font-family="Arial" font-size="15.00" fill="#bfdbfe">扩展工厂只注册 flags 和事件；session_start 从 ctx.cwd</text>
<text xml:space="preserve" text-anchor="start" x="953.11" y="-470" font-family="Arial" font-size="15.00" fill="#bfdbfe">建立专属 memory Host 和 HTTP 服务，再向 Pi 登记 MCP</text>
<text xml:space="preserve" text-anchor="start" x="945.55" y="-452" font-family="Arial" font-size="15.00" fill="#bfdbfe">endpoint；连接由 Pi 管理。session_shutdown 先注销 MCP</text>
<text xml:space="preserve" text-anchor="start" x="937.66" y="-434" font-family="Arial" font-size="15.00" fill="#bfdbfe">登记，再关闭 HTTP，最后关闭 Host。new/resume/fork/reload</text>
<text xml:space="preserve" text-anchor="start" x="980.19" y="-416" font-family="Arial" font-size="15.00" fill="#bfdbfe">使用同一开始结束合同，不从会话历史重建工程状态。</text>
</g>
<!-- logic_1 -->
<g id="node3" class="node">
<title>logic_1</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2178.27,-1035 1709.68,-1035 1709.68,-855 2178.27,-855 2178.27,-1035"/>
<text xml:space="preserve" text-anchor="start" x="1893.97" y="-966" font-family="Arial" font-size="20.00" fill="#eff6ff">只读配置来源</text>
<text xml:space="preserve" text-anchor="start" x="1746.82" y="-943" font-family="Arial" font-size="15.00" fill="#bfdbfe">提供统一只读 ConfigSource、ToolkitConfig 和资产凭据端口。VS</text>
<text xml:space="preserve" text-anchor="start" x="1812.67" y="-925" font-family="Arial" font-size="15.00" fill="#bfdbfe">Code 的 WorkspaceConfiguration 适配由</text>
<text xml:space="preserve" text-anchor="start" x="1729.74" y="-907" font-family="Arial" font-size="15.00" fill="#bfdbfe">frontend.plugin 承载，默认值由宿主原生声明，凭据按远端执行边界读取。</text>
</g>
<!-- logic_2 -->
<g id="node4" class="node">
<title>logic_2</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2192.42,-745 1695.53,-745 1695.53,-565 2192.42,-565 2192.42,-745"/>
<text xml:space="preserve" text-anchor="start" x="1853.96" y="-676" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 组合根与受控入口</text>
<text xml:space="preserve" text-anchor="start" x="1765.57" y="-653" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer</text>
<text xml:space="preserve" text-anchor="start" x="1715.59" y="-635" font-family="Arial" font-size="15.00" fill="#bfdbfe">共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由</text>
<text xml:space="preserve" text-anchor="start" x="1826.45" y="-617" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 主动分派，工程状态经实体层读取。</text>
</g>
<!-- logic_3 -->
<g id="node5" class="node">
<title>logic_3</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3026.05,-180 2500,-180 2500,0 3026.05,0 3026.05,-180"/>
<text xml:space="preserve" text-anchor="start" x="2673.02" y="-111" font-family="Arial" font-size="20.00" fill="#eff6ff">工具合同与 HTTP 接入</text>
<text xml:space="preserve" text-anchor="start" x="2595.07" y="-88" font-family="Arial" font-size="15.00" fill="#bfdbfe">实现 HTTP 工具合同；请求生命周期受 Host 控制。patch</text>
<text xml:space="preserve" text-anchor="start" x="2545.48" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">匹配只在单次请求内消费原视图文本与顺序编辑，输出完整更新文本后经 Host</text>
<text xml:space="preserve" text-anchor="start" x="2520.06" y="-52" font-family="Arial" font-size="15.00" fill="#bfdbfe">准备候选，不读取或写入工程，不拥有分析、缓存或提交。stdio 原型不属于现役架构。</text>
</g>
<!-- view_service -->
<g id="node6" class="node">
<title>view_service</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3013.14,-1001 2512.92,-1001 2512.92,-821 3013.14,-821 3013.14,-1001"/>
<text xml:space="preserve" text-anchor="start" x="2671.34" y="-941" font-family="Arial" font-size="20.00" fill="#eff6ff">第三层：视图关联与交付</text>
<text xml:space="preserve" text-anchor="start" x="2532.97" y="-918" font-family="Arial" font-size="15.00" fill="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context</text>
<text xml:space="preserve" text-anchor="start" x="2598.41" y="-900" font-family="Arial" font-size="15.00" fill="#bfdbfe">与基准，经共享转换交付视图。files 在启动时对照已有 TS</text>
<text xml:space="preserve" text-anchor="start" x="2548.41" y="-882" font-family="Arial" font-size="15.00" fill="#bfdbfe">产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory</text>
<text xml:space="preserve" text-anchor="start" x="2613" y="-864" font-family="Arial" font-size="15.00" fill="#bfdbfe">按需读取。缓存归转换服务，源数据与派生数据隔离。</text>
</g>
<!-- preview -->
<g id="node7" class="node">
<title>preview</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3003.54,-711 2522.51,-711 2522.51,-531 3003.54,-531 3003.54,-711"/>
<text xml:space="preserve" text-anchor="start" x="2693" y="-642" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas 预览业务</text>
<text xml:space="preserve" text-anchor="start" x="2542.57" y="-619" font-family="Arial" font-size="15.00" fill="#bfdbfe">接收具名 HTML 视图、viewport、固定字体与显式时间及组合根注入的 CPU</text>
<text xml:space="preserve" text-anchor="start" x="2560.06" y="-601" font-family="Arial" font-size="15.00" fill="#bfdbfe">后端；只读实体资源与调色板，调用唯一 renderer，交付源身份、PNG</text>
<text xml:space="preserve" text-anchor="start" x="2544.24" y="-583" font-family="Arial" font-size="15.00" fill="#bfdbfe">结果和完整读取基准。工作区独立拥有预览缓存，不参与视图刷新或文件写出。</text>
</g>
<!-- pi_agent&#45;&gt;logic -->
<g id="edge1" class="edge">
<title>pi_agent&#45;&gt;logic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M472.33,-314.88C512.16,-330.55 553.93,-345.73 593.79,-358 695.33,-389.26 810.3,-414.96 907.6,-433.99"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="907.02,-436.55 914.89,-435.41 908.03,-431.4 907.02,-436.55"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="614.27,-426.35 614.27,-459.15 638.27,-459.15 638.27,-426.35 614.27,-426.35"/>
<text xml:space="preserve" text-anchor="start" x="622.38" y="-439.55" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="641.27,-426.35 641.27,-459.15 837.12,-459.15 837.12,-426.35 641.27,-426.35"/>
<text xml:space="preserve" text-anchor="start" x="644.27" y="-437.15" font-family="Arial" font-size="14.00" fill="#c9c9c9">session_start：ctx.cwd 与 flags</text>
</g>
<!-- pi_agent&#45;&gt;logic -->
<g id="edge5" class="edge">
<title>pi_agent&#45;&gt;logic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M544.03,-224.96C645.17,-232.23 758.95,-249.16 857.61,-285.4 917.62,-307.44 976.99,-345.8 1024.85,-382.02"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="544.33,-222.35 536.67,-224.45 543.97,-227.58 544.33,-222.35"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="596.79,-288.4 596.79,-328 620.79,-328 620.79,-288.4 596.79,-288.4"/>
<text xml:space="preserve" text-anchor="start" x="604.89" y="-305" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="623.79,-288.4 623.79,-328 854.61,-328 854.61,-288.4 623.79,-288.4"/>
<text xml:space="preserve" text-anchor="start" x="626.79" y="-311" font-family="Arial" font-size="14.00" fill="#c9c9c9">registerMcpServer：登记本会话 HTTP</text>
<text xml:space="preserve" text-anchor="start" x="638.05" y="-294.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">endpoint；连接与同名覆盖由 Pi 管理</text>
</g>
<!-- pi_agent&#45;&gt;logic_3 -->
<g id="edge6" class="edge">
<title>pi_agent&#45;&gt;logic_3</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M533.76,-206.71C554.07,-205.42 574.26,-204.17 593.79,-203 1275.94,-162.2 2079.34,-122.52 2490.14,-102.83"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2489.98,-105.46 2497.35,-102.48 2489.73,-100.22 2489.98,-105.46"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1438.5,-159.78 1438.5,-192.58 1462.5,-192.58 1462.5,-159.78 1438.5,-159.78"/>
<text xml:space="preserve" text-anchor="start" x="1446.61" y="-172.98" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1465.5,-159.78 1465.5,-192.58 1599.86,-192.58 1599.86,-159.78 1465.5,-159.78"/>
<text xml:space="preserve" text-anchor="start" x="1468.5" y="-170.58" font-family="Arial" font-size="14.00" fill="#c9c9c9">具名工具请求与取消信号</text>
</g>
<!-- pi_agent&#45;&gt;logic_3 -->
<g id="edge10" class="edge">
<title>pi_agent&#45;&gt;logic_3</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M543.45,-169C560.46,-166.13 577.34,-163.43 593.79,-161 951.27,-108.17 1041.91,-98.18 1402.83,-80.2 1506.12,-75.05 1532.11,-79.75 1635.53,-80.2 1931.83,-81.49 2271.96,-84.68 2500.27,-87.08"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="543.37,-166.35 536.41,-170.2 544.25,-171.52 543.37,-166.35"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1405.83,-83.2 1405.83,-116 1429.83,-116 1429.83,-83.2 1405.83,-83.2"/>
<text xml:space="preserve" text-anchor="start" x="1413.93" y="-96.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">9</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1432.83,-83.2 1432.83,-116 1632.53,-116 1632.53,-83.2 1432.83,-83.2"/>
<text xml:space="preserve" text-anchor="start" x="1435.83" y="-94" font-family="Arial" font-size="14.00" fill="#c9c9c9">文本、PNG、结构化结果或实际错误</text>
</g>
<!-- logic&#45;&gt;logic_1 -->
<g id="edge2" class="edge">
<title>logic&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1262.76,-561.9C1306.78,-591.12 1356.46,-623.17 1402.83,-651 1519.69,-721.14 1654.31,-794.43 1759.93,-850.29"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1758.55,-852.54 1766.41,-853.72 1761,-847.9 1758.55,-852.54"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1467.67,-779.54 1467.67,-812.34 1491.67,-812.34 1491.67,-779.54 1467.67,-779.54"/>
<text xml:space="preserve" text-anchor="start" x="1475.78" y="-792.74" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1494.67,-779.54 1494.67,-812.34 1570.68,-812.34 1570.68,-779.54 1494.67,-779.54"/>
<text xml:space="preserve" text-anchor="start" x="1497.67" y="-790.34" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取显式配置</text>
</g>
<!-- logic&#45;&gt;logic_2 -->
<g id="edge3" class="edge">
<title>logic&#45;&gt;logic_2</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1342.64,-519.66C1447.52,-543.31 1575.09,-572.06 1685.61,-596.98"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1684.72,-599.47 1692.62,-598.56 1685.88,-594.35 1684.72,-599.47"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1447.45,-588.27 1447.45,-621.07 1471.45,-621.07 1471.45,-588.27 1447.45,-588.27"/>
<text xml:space="preserve" text-anchor="start" x="1455.55" y="-601.47" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1474.45,-588.27 1474.45,-621.07 1590.91,-621.07 1590.91,-588.27 1474.45,-588.27"/>
<text xml:space="preserve" text-anchor="start" x="1477.45" y="-599.07" font-family="Arial" font-size="14.00" fill="#c9c9c9">建立 memory Host</text>
</g>
<!-- logic&#45;&gt;logic_3 -->
<g id="edge4" class="edge">
<title>logic&#45;&gt;logic_3</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1342.62,-445.3C1604.02,-409.22 2060.85,-336.08 2440,-223 2477.01,-211.96 2515.58,-198.16 2552.64,-183.66"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2553.2,-186.26 2559.21,-181.07 2551.27,-181.38 2553.2,-186.26"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1837.61,-393.24 1837.61,-426.04 1861.61,-426.04 1861.61,-393.24 1837.61,-393.24"/>
<text xml:space="preserve" text-anchor="start" x="1845.72" y="-406.44" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1864.61,-393.24 1864.61,-426.04 2050.34,-426.04 2050.34,-393.24 1864.61,-393.24"/>
<text xml:space="preserve" text-anchor="start" x="1867.61" y="-404.04" font-family="Arial" font-size="14.00" fill="#c9c9c9">启动回环 HTTP，取得 endpoint</text>
</g>
<!-- logic_2&#45;&gt;logic_3 -->
<g id="edge7" class="edge">
<title>logic_2&#45;&gt;logic_3</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2083.49,-559.22C2236.84,-453.18 2482.11,-283.57 2631.97,-179.94"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2082.06,-557.02 2077.38,-563.44 2085.04,-561.33 2082.06,-557.02"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2277.2,-442.72 2277.2,-475.52 2301.2,-475.52 2301.2,-442.72 2277.2,-442.72"/>
<text xml:space="preserve" text-anchor="start" x="2285.31" y="-455.92" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">6</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2304.2,-442.72 2304.2,-475.52 2415.22,-475.52 2415.22,-442.72 2304.2,-442.72"/>
<text xml:space="preserve" text-anchor="start" x="2307.2" y="-453.52" font-family="Arial" font-size="14.00" fill="#c9c9c9">受控读取或预览请求</text>
</g>
<!-- logic_2&#45;&gt;view_service -->
<g id="edge8" class="edge">
<title>logic_2&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2192.34,-732.5C2290.63,-763.3 2403.75,-798.75 2503.16,-829.89"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2502.21,-832.34 2510.15,-832.08 2503.78,-827.33 2502.21,-832.34"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2255.42,-808.93 2255.42,-841.73 2279.42,-841.73 2279.42,-808.93 2255.42,-808.93"/>
<text xml:space="preserve" text-anchor="start" x="2263.53" y="-822.13" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">7</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2282.42,-808.93 2282.42,-841.73 2437,-841.73 2437,-808.93 2282.42,-808.93"/>
<text xml:space="preserve" text-anchor="start" x="2285.42" y="-819.73" font-family="Arial" font-size="14.00" fill="#c9c9c9">取得 HTML/XML 具名视图</text>
</g>
<!-- logic_2&#45;&gt;preview -->
<g id="edge9" class="edge">
<title>logic_2&#45;&gt;preview</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2192.34,-644.71C2293.6,-640.49 2410.59,-635.62 2512.12,-631.4"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2512.11,-634.03 2519.5,-631.09 2511.9,-628.78 2512.11,-634.03"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2265.92,-645.05 2265.92,-677.85 2289.92,-677.85 2289.92,-645.05 2265.92,-645.05"/>
<text xml:space="preserve" text-anchor="start" x="2274.03" y="-658.25" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">8</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2292.92,-645.05 2292.92,-677.85 2426.5,-677.85 2426.5,-645.05 2292.92,-645.05"/>
<text xml:space="preserve" text-anchor="start" x="2295.92" y="-655.85" font-family="Arial" font-size="14.00" fill="#c9c9c9">视图与完整资源到 PNG</text>
</g>
</g>
</svg>
`;case`pi_session_shutdown`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2240pt" height="500pt"
 viewBox="0.00 0.00 2240.00 500.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 485.05)">
<!-- pi_agent -->
<g id="node1" class="node">
<title>pi_agent</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="533.79,-325 0,-325 0,-145 533.79,-145 533.79,-325"/>
<text xml:space="preserve" text-anchor="start" x="213.55" y="-256" font-family="Arial" font-size="20.00" fill="#eff6ff">Pi 官方运行时</text>
<text xml:space="preserve" text-anchor="start" x="191.87" y="-233" font-family="Arial" font-size="15.00" fill="#bfdbfe">外部 Pi v1.0.0，官方提交</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-215" font-family="Arial" font-size="15.00" fill="#bfdbfe">a13d35a742c6ef8462812a28fbe1d8c8b7431c32。拥有会话、扩展事件、MCP</text>
<text xml:space="preserve" text-anchor="start" x="62.67" y="-197" font-family="Arial" font-size="15.00" fill="#bfdbfe">客户端、工具取消与文本和图片交付；Toolkit 不建立第二 Agent 会话。</text>
</g>
<!-- logic -->
<g id="node2" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1341.29,-325 916.08,-325 916.08,-145 1341.29,-145 1341.29,-325"/>
<text xml:space="preserve" text-anchor="start" x="1053.67" y="-274" font-family="Arial" font-size="20.00" fill="#eff6ff">扩展生命周期与接入</text>
<text xml:space="preserve" text-anchor="start" x="960.3" y="-251" font-family="Arial" font-size="15.00" fill="#bfdbfe">扩展工厂只注册 flags 和事件；session_start 从 ctx.cwd</text>
<text xml:space="preserve" text-anchor="start" x="951.58" y="-233" font-family="Arial" font-size="15.00" fill="#bfdbfe">建立专属 memory Host 和 HTTP 服务，再向 Pi 登记 MCP</text>
<text xml:space="preserve" text-anchor="start" x="944.02" y="-215" font-family="Arial" font-size="15.00" fill="#bfdbfe">endpoint；连接由 Pi 管理。session_shutdown 先注销 MCP</text>
<text xml:space="preserve" text-anchor="start" x="936.13" y="-197" font-family="Arial" font-size="15.00" fill="#bfdbfe">登记，再关闭 HTTP，最后关闭 Host。new/resume/fork/reload</text>
<text xml:space="preserve" text-anchor="start" x="978.66" y="-179" font-family="Arial" font-size="15.00" fill="#bfdbfe">使用同一开始结束合同，不从会话历史重建工程状态。</text>
</g>
<!-- logic_1 -->
<g id="node3" class="node">
<title>logic_1</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2209.96,-470 1683.91,-470 1683.91,-290 2209.96,-290 2209.96,-470"/>
<text xml:space="preserve" text-anchor="start" x="1856.92" y="-401" font-family="Arial" font-size="20.00" fill="#eff6ff">工具合同与 HTTP 接入</text>
<text xml:space="preserve" text-anchor="start" x="1778.98" y="-378" font-family="Arial" font-size="15.00" fill="#bfdbfe">实现 HTTP 工具合同；请求生命周期受 Host 控制。patch</text>
<text xml:space="preserve" text-anchor="start" x="1729.39" y="-360" font-family="Arial" font-size="15.00" fill="#bfdbfe">匹配只在单次请求内消费原视图文本与顺序编辑，输出完整更新文本后经 Host</text>
<text xml:space="preserve" text-anchor="start" x="1703.96" y="-342" font-family="Arial" font-size="15.00" fill="#bfdbfe">准备候选，不读取或写入工程，不拥有分析、缓存或提交。stdio 原型不属于现役架构。</text>
</g>
<!-- logic_2 -->
<g id="node4" class="node">
<title>logic_2</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2195.38,-180 1698.49,-180 1698.49,0 2195.38,0 2195.38,-180"/>
<text xml:space="preserve" text-anchor="start" x="1856.91" y="-111" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 组合根与受控入口</text>
<text xml:space="preserve" text-anchor="start" x="1768.53" y="-88" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer</text>
<text xml:space="preserve" text-anchor="start" x="1718.54" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由</text>
<text xml:space="preserve" text-anchor="start" x="1829.41" y="-52" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 主动分派，工程状态经实体层读取。</text>
</g>
<!-- pi_agent&#45;&gt;logic -->
<g id="edge1" class="edge">
<title>pi_agent&#45;&gt;logic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M533.75,-235C653.09,-235 792.27,-235 905.89,-235"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="905.58,-237.63 913.08,-235 905.58,-232.38 905.58,-237.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="650.84,-238 650.84,-270.8 674.84,-270.8 674.84,-238 650.84,-238"/>
<text xml:space="preserve" text-anchor="start" x="658.95" y="-251.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="677.84,-238 677.84,-270.8 799.02,-270.8 799.02,-238 677.84,-238"/>
<text xml:space="preserve" text-anchor="start" x="680.84" y="-248.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">session_shutdown</text>
</g>
<!-- pi_agent&#45;&gt;logic -->
<g id="edge2" class="edge">
<title>pi_agent&#45;&gt;logic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M543.55,-175.37C560.5,-172.94 577.34,-170.84 593.79,-169.2 709.78,-157.61 740.32,-155.38 856.08,-169.2 875.71,-171.54 895.97,-174.81 916.17,-178.64"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="543.6,-172.71 536.56,-176.4 544.37,-177.91 543.6,-172.71"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="596.79,-172.2 596.79,-205 620.79,-205 620.79,-172.2 596.79,-172.2"/>
<text xml:space="preserve" text-anchor="start" x="604.89" y="-185.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="623.79,-172.2 623.79,-205 853.08,-205 853.08,-172.2 623.79,-172.2"/>
<text xml:space="preserve" text-anchor="start" x="626.79" y="-183" font-family="Arial" font-size="14.00" fill="#c9c9c9">unregisterMcpServer：结束连接与调用</text>
</g>
<!-- logic&#45;&gt;logic_1 -->
<g id="edge3" class="edge">
<title>logic&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1341.22,-272.58C1442.79,-290.62 1565.72,-312.46 1674.14,-331.72"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1673.42,-334.26 1681.27,-332.98 1674.34,-329.09 1673.42,-334.26"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1452.54,-323.49 1452.54,-356.29 1476.54,-356.29 1476.54,-323.49 1452.54,-323.49"/>
<text xml:space="preserve" text-anchor="start" x="1460.65" y="-336.69" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1479.54,-323.49 1479.54,-356.29 1572.66,-356.29 1572.66,-323.49 1479.54,-323.49"/>
<text xml:space="preserve" text-anchor="start" x="1482.54" y="-334.29" font-family="Arial" font-size="14.00" fill="#c9c9c9">关闭回环 HTTP</text>
</g>
<!-- logic&#45;&gt;logic_2 -->
<g id="edge4" class="edge">
<title>logic&#45;&gt;logic_2</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1341.22,-197.42C1447.37,-178.57 1576.83,-155.57 1688.69,-135.7"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1688.86,-138.33 1695.79,-134.44 1687.94,-133.16 1688.86,-138.33"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1404.29,-186.96 1404.29,-219.76 1428.29,-219.76 1428.29,-186.96 1404.29,-186.96"/>
<text xml:space="preserve" text-anchor="start" x="1412.4" y="-200.16" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1431.29,-186.96 1431.29,-219.76 1620.91,-219.76 1620.91,-186.96 1431.29,-186.96"/>
<text xml:space="preserve" text-anchor="start" x="1434.29" y="-197.76" font-family="Arial" font-size="14.00" fill="#c9c9c9">关闭 Scope，取消调用并释放候选</text>
</g>
</g>
</svg>
`;case`pi_context`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1467pt" height="574pt"
 viewBox="0.00 0.00 1467.00 574.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 559.05)">
<g id="clust1" class="cluster">
<title>cluster_documentation</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="858.89,-8 858.89,-273.2 1428.89,-273.2 1428.89,-8 858.89,-8"/>
<text xml:space="preserve" text-anchor="start" x="866.89" y="-260.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">产品规范与参考</text>
</g>
<!-- manual -->
<g id="node1" class="node">
<title>manual</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1396.5,-220 891.29,-220 891.29,-40 1396.5,-40 1396.5,-220"/>
<text xml:space="preserve" text-anchor="start" x="1028.86" y="-142" font-family="Arial" font-size="20.00" fill="#eff6ff">MechToolkit 发布与开发指南</text>
<text xml:space="preserve" text-anchor="start" x="911.34" y="-119" font-family="Arial" font-size="15.00" fill="#bfdbfe">技能与对外指南作为普通文件随本仓库提交维护；不作为 tools 自举输入。可选本地</text>
<text xml:space="preserve" text-anchor="start" x="1047.61" y="-101" font-family="Arial" font-size="15.00" fill="#bfdbfe">reference 资料独立于仓库结构。</text>
</g>
<!-- pi_agent -->
<g id="node2" class="node">
<title>pi_agent</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="533.79,-544 0,-544 0,-364 533.79,-364 533.79,-544"/>
<text xml:space="preserve" text-anchor="start" x="213.55" y="-475" font-family="Arial" font-size="20.00" fill="#eff6ff">Pi 官方运行时</text>
<text xml:space="preserve" text-anchor="start" x="191.87" y="-452" font-family="Arial" font-size="15.00" fill="#bfdbfe">外部 Pi v1.0.0，官方提交</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-434" font-family="Arial" font-size="15.00" fill="#bfdbfe">a13d35a742c6ef8462812a28fbe1d8c8b7431c32。拥有会话、扩展事件、MCP</text>
<text xml:space="preserve" text-anchor="start" x="62.67" y="-416" font-family="Arial" font-size="15.00" fill="#bfdbfe">客户端、工具取消与文本和图片交付；Toolkit 不建立第二 Agent 会话。</text>
</g>
<!-- toolkit -->
<g id="node3" class="node">
<title>toolkit</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1381.49,-544 906.29,-544 906.29,-364 1381.49,-364 1381.49,-544"/>
<text xml:space="preserve" text-anchor="start" x="1044.42" y="-457" font-family="Arial" font-size="20.00" fill="#eff6ff">Toolkit TypeScript 产品</text>
<text xml:space="preserve" text-anchor="start" x="926.35" y="-434" font-family="Arial" font-size="15.00" fill="#bfdbfe">拥有工程 Host、实体与业务服务及接入合同；前端与渲染器按声明边界消费。</text>
</g>
<!-- pi_agent&#45;&gt;toolkit -->
<g id="edge1" class="edge">
<title>pi_agent&#45;&gt;toolkit</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M533.59,-454C648.8,-454 782.8,-454 895.85,-454"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="895.84,-456.63 903.34,-454 895.84,-451.38 895.84,-456.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="588.68,-457 588.68,-479.8 851.39,-479.8 851.39,-457 588.68,-457"/>
<text xml:space="preserve" text-anchor="start" x="591.68" y="-462.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">官方扩展加载、会话事件、MCP 连接与结果交付</text>
</g>
<!-- toolkit&#45;&gt;manual -->
<g id="edge2" class="edge">
<title>toolkit&#45;&gt;manual</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1143.89,-364.16C1143.89,-322.63 1143.89,-273.02 1143.89,-230.26"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1146.52,-230.36 1143.89,-222.86 1141.27,-230.36 1146.52,-230.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1143.89,-281.2 1143.89,-304 1317.15,-304 1317.15,-281.2 1143.89,-281.2"/>
<text xml:space="preserve" text-anchor="start" x="1146.89" y="-287" font-family="Arial" font-size="14.00" fill="#c9c9c9">同树版本的 MechToolkit Skill</text>
</g>
</g>
</svg>
`;case`pi_integration`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1932pt" height="1602pt"
 viewBox="0.00 0.00 1932.00 1602.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1587.45)">
<g id="clust1" class="cluster">
<title>cluster_pi_plugin</title>
<polygon fill="#1a468d" stroke="#1c3979" points="8,-875.2 8,-1564.4 1378,-1564.4 1378,-875.2 8,-875.2"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-1551.5" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">PI 官方扩展适配（搁置）</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_logic</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="40,-907.2 40,-1511.2 1346,-1511.2 1346,-907.2 40,-907.2"/>
<text xml:space="preserve" text-anchor="start" x="48" y="-1498.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">扩展生命周期与接入</text>
</g>
<g id="clust3" class="cluster">
<title>cluster_mcp</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="708,-593 708,-858.2 1298,-858.2 1298,-593 708,-593"/>
<text xml:space="preserve" text-anchor="start" x="716" y="-845.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">MCP 协议接入</text>
</g>
<g id="clust4" class="cluster">
<title>cluster_host</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="723,-290.8 723,-556 1283,-556 1283,-290.8 723,-290.8"/>
<text xml:space="preserve" text-anchor="start" x="731" y="-543.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">工作区 HOST</text>
</g>
<!-- registration -->
<g id="node1" class="node">
<title>registration</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="615.36,-1450 122.64,-1450 122.64,-1270 615.36,-1270 615.36,-1450"/>
<text xml:space="preserve" text-anchor="start" x="303.42" y="-1399" font-family="Arial" font-size="20.00" fill="#eff6ff">扩展工厂与 flags</text>
<text xml:space="preserve" text-anchor="start" x="218.95" y="-1376" font-family="Arial" font-size="15.00" fill="#bfdbfe">默认导出扩展工厂调用 PiExtension.register；通过</text>
<text xml:space="preserve" text-anchor="start" x="202.7" y="-1358" font-family="Arial" font-size="15.00" fill="#bfdbfe">registerFlag/getFlag 读取必填 toolkit&#45;mcp&#45;port（整数</text>
<text xml:space="preserve" text-anchor="start" x="246.44" y="-1340" font-family="Arial" font-size="15.00" fill="#bfdbfe">1..65535）和显式 toolkit&#45;assets&#45;config</text>
<text xml:space="preserve" text-anchor="start" x="142.7" y="-1322" font-family="Arial" font-size="15.00" fill="#bfdbfe">文件输入。资产配置缺失以 Option 表达未启用；不补另一份默认值。工厂不打开</text>
<text xml:space="preserve" text-anchor="start" x="303.57" y="-1304" font-family="Arial" font-size="15.00" fill="#bfdbfe">socket、监听或工程。</text>
</g>
<!-- lifecycle -->
<g id="node2" class="node">
<title>lifecycle</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="657.86,-1127.2 80.14,-1127.2 80.14,-947.2 657.86,-947.2 657.86,-1127.2"/>
<text xml:space="preserve" text-anchor="start" x="285.65" y="-1076.2" font-family="Arial" font-size="20.00" fill="#eff6ff">会话拥有的工作区资源</text>
<text xml:space="preserve" text-anchor="start" x="195.61" y="-1053.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">输入 session_start 的新 ctx.cwd、只读配置、注入 logger</text>
<text xml:space="preserve" text-anchor="start" x="205.61" y="-1035.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">与官方 ExtensionAPI；open 按 Host→HTTP→MCP</text>
<text xml:space="preserve" text-anchor="start" x="164.78" y="-1017.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">注册建立资源，session_shutdown 按注销 MCP→关闭 HTTP→关闭</text>
<text xml:space="preserve" text-anchor="start" x="353.58" y="-999.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host</text>
<text xml:space="preserve" text-anchor="start" x="100.2" y="-981.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">释放，启动失败逆序释放已取得资源。可取消的前置切换和分叉事件不关闭当前资源；实际替换及</text>
</g>
<!-- context -->
<g id="node3" class="node">
<title>context</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1305.86,-1127.2 768.14,-1127.2 768.14,-947.2 1305.86,-947.2 1305.86,-1127.2"/>
<text xml:space="preserve" text-anchor="start" x="960.88" y="-1076.2" font-family="Arial" font-size="20.00" fill="#eff6ff">Skills 与结果上下文</text>
<text xml:space="preserve" text-anchor="start" x="883.62" y="-1053.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">resources_discover 提供同树版本的 MechToolkit</text>
<text xml:space="preserve" text-anchor="start" x="952.79" y="-1035.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Skill；tool_call/tool_result</text>
<text xml:space="preserve" text-anchor="start" x="877.38" y="-1017.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">只关联官方调用标识、结果和取消，不维护工具 schema</text>
<text xml:space="preserve" text-anchor="start" x="788.2" y="-999.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">或第二任务状态。会话记录仅保存交付内容与任务标识，跨会话标识不能复活已关闭 Host</text>
<text xml:space="preserve" text-anchor="start" x="1012" y="-981.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">的任务。</text>
</g>
<!-- logic -->
<g id="node4" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1266.03,-805 739.97,-805 739.97,-625 1266.03,-625 1266.03,-805"/>
<text xml:space="preserve" text-anchor="start" x="912.99" y="-736" font-family="Arial" font-size="20.00" fill="#eff6ff">工具合同与 HTTP 接入</text>
<text xml:space="preserve" text-anchor="start" x="835.04" y="-713" font-family="Arial" font-size="15.00" fill="#bfdbfe">实现 HTTP 工具合同；请求生命周期受 Host 控制。patch</text>
<text xml:space="preserve" text-anchor="start" x="785.46" y="-695" font-family="Arial" font-size="15.00" fill="#bfdbfe">匹配只在单次请求内消费原视图文本与顺序编辑，输出完整更新文本后经 Host</text>
<text xml:space="preserve" text-anchor="start" x="760.03" y="-677" font-family="Arial" font-size="15.00" fill="#bfdbfe">准备候选，不读取或写入工程，不拥有分析、缓存或提交。stdio 原型不属于现役架构。</text>
</g>
<!-- logic_1 -->
<g id="node5" class="node">
<title>logic_1</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1251.45,-502.8 754.55,-502.8 754.55,-322.8 1251.45,-322.8 1251.45,-502.8"/>
<text xml:space="preserve" text-anchor="start" x="912.98" y="-433.8" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 组合根与受控入口</text>
<text xml:space="preserve" text-anchor="start" x="824.6" y="-410.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer</text>
<text xml:space="preserve" text-anchor="start" x="774.61" y="-392.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由</text>
<text xml:space="preserve" text-anchor="start" x="885.48" y="-374.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 主动分派，工程状态经实体层读取。</text>
</g>
<!-- pi -->
<g id="node6" class="node">
<title>pi</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1901.54,-1450 1410.46,-1450 1410.46,-1270 1901.54,-1270 1901.54,-1450"/>
<text xml:space="preserve" text-anchor="start" x="1585.99" y="-1381" font-family="Arial" font-size="20.00" fill="#eff6ff">Pi 只读参数归一化</text>
<text xml:space="preserve" text-anchor="start" x="1488.03" y="-1358" font-family="Arial" font-size="15.00" fill="#bfdbfe">PiConfigSource 从扩展传入的 flags 与显式配置输入产生</text>
<text xml:space="preserve" text-anchor="start" x="1430.52" y="-1340" font-family="Arial" font-size="15.00" fill="#bfdbfe">ToolkitConfig；当前 read 失败。具体资产配置与凭据来源在入口确定，不读取</text>
<text xml:space="preserve" text-anchor="start" x="1513.46" y="-1322" font-family="Arial" font-size="15.00" fill="#bfdbfe">VS Code、不消费环境变量，不创建或同步配置。</text>
</g>
<!-- invocations -->
<g id="node7" class="node">
<title>invocations</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1280.19,-180 725.81,-180 725.81,0 1280.19,0 1280.19,-180"/>
<text xml:space="preserve" text-anchor="start" x="944.66" y="-111" font-family="Arial" font-size="20.00" fill="#eff6ff">调用记录与取消</text>
<text xml:space="preserve" text-anchor="start" x="805.86" y="-88" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 单侧提交具名开始和结束事件；本服务仅拥有同一工作区 Scope</text>
<text xml:space="preserve" text-anchor="start" x="745.86" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">的调用标识、时间、结果状态与诊断记录，主动交付只读记录。业务执行及取消归 Host 原生</text>
<text xml:space="preserve" text-anchor="start" x="781.7" y="-52" font-family="Arial" font-size="15.00" fill="#bfdbfe">Scope，记录不接收回调或完整请求响应，不建立第二执行器；关闭释放记录。</text>
</g>
<!-- registration&#45;&gt;lifecycle -->
<g id="edge1" class="edge">
<title>registration&#45;&gt;lifecycle</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M369,-1270.07C369,-1228.87 369,-1179.76 369,-1137.37"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="371.63,-1137.56 369,-1130.06 366.38,-1137.56 371.63,-1137.56"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="369,-1187.2 369,-1210 503.36,-1210 503.36,-1187.2 369,-1187.2"/>
<text xml:space="preserve" text-anchor="start" x="372" y="-1193" font-family="Arial" font-size="14.00" fill="#c9c9c9">声明会话唯一工作区资源</text>
</g>
<!-- registration&#45;&gt;context -->
<g id="edge2" class="edge">
<title>registration&#45;&gt;context</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M554.19,-1270.07C643.87,-1227 751.55,-1175.28 842.44,-1131.64"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="843.39,-1134.09 849.01,-1128.48 841.12,-1129.36 843.39,-1134.09"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="723.03,-1187.2 723.03,-1210 834.05,-1210 834.05,-1187.2 723.03,-1187.2"/>
<text xml:space="preserve" text-anchor="start" x="726.03" y="-1193" font-family="Arial" font-size="14.00" fill="#c9c9c9">绑定官方上下文输入</text>
</g>
<!-- lifecycle&#45;&gt;logic_1 -->
<g id="edge4" class="edge">
<title>lifecycle&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M377.19,-947.57C390.85,-848.77 426.97,-690.13 521.75,-593 581.73,-531.53 664.71,-490.94 744.9,-464.23"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="745.47,-466.81 751.78,-461.98 743.84,-461.82 745.47,-466.81"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="521.75,-703.6 521.75,-726.4 681,-726.4 681,-703.6 521.75,-703.6"/>
<text xml:space="preserve" text-anchor="start" x="524.75" y="-709.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">绑定唯一 Host 生命周期合同</text>
</g>
<!-- context&#45;&gt;logic -->
<g id="edge5" class="edge">
<title>context&#45;&gt;logic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1023.3,-907.2C1020.05,-876.56 1016.63,-844.33 1013.54,-815.25"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1016.17,-815.13 1012.76,-807.95 1010.95,-815.69 1016.17,-815.13"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="748.93,-855.92 748.93,-878.72 1017.86,-878.72 1017.86,-855.92 748.93,-855.92"/>
<text xml:space="preserve" text-anchor="start" x="751.93" y="-861.72" font-family="Arial" font-size="14.00" fill="#c9c9c9">启动回环 HTTP，交由 Pi 官方 MCP 客户端消费</text>
</g>
<!-- logic&#45;&gt;logic_1 -->
<g id="edge3" class="edge">
<title>logic&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1003,-625.15C1003,-589.83 1003,-549.04 1003,-512.78"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1005.63,-513.21 1003,-505.71 1000.38,-513.21 1005.63,-513.21"/>
</g>
<!-- logic_1&#45;&gt;invocations -->
<g id="edge6" class="edge">
<title>logic_1&#45;&gt;invocations</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1003,-322.87C1003,-281.67 1003,-232.56 1003,-190.17"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1005.63,-190.36 1003,-182.86 1000.38,-190.36 1005.63,-190.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1003,-240 1003,-262.8 1230.71,-262.8 1230.71,-240 1003,-240"/>
<text xml:space="preserve" text-anchor="start" x="1006" y="-245.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">外部请求登记结果与取消；状态刷新只读取</text>
</g>
</g>
</svg>
`;case`pi_components`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1256pt" height="533pt"
 viewBox="0.00 0.00 1256.00 533.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 517.85)">
<!-- registration -->
<g id="node1" class="node">
<title>registration</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="869.22,-502.8 376.5,-502.8 376.5,-322.8 869.22,-322.8 869.22,-502.8"/>
<text xml:space="preserve" text-anchor="start" x="557.28" y="-451.8" font-family="Arial" font-size="20.00" fill="#eff6ff">扩展工厂与 flags</text>
<text xml:space="preserve" text-anchor="start" x="472.81" y="-428.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">默认导出扩展工厂调用 PiExtension.register；通过</text>
<text xml:space="preserve" text-anchor="start" x="456.55" y="-410.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">registerFlag/getFlag 读取必填 toolkit&#45;mcp&#45;port（整数</text>
<text xml:space="preserve" text-anchor="start" x="500.3" y="-392.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">1..65535）和显式 toolkit&#45;assets&#45;config</text>
<text xml:space="preserve" text-anchor="start" x="396.55" y="-374.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">文件输入。资产配置缺失以 Option 表达未启用；不补另一份默认值。工厂不打开</text>
<text xml:space="preserve" text-anchor="start" x="557.42" y="-356.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">socket、监听或工程。</text>
</g>
<!-- lifecycle -->
<g id="node2" class="node">
<title>lifecycle</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="577.72,-180 0,-180 0,0 577.72,0 577.72,-180"/>
<text xml:space="preserve" text-anchor="start" x="205.51" y="-129" font-family="Arial" font-size="20.00" fill="#eff6ff">会话拥有的工作区资源</text>
<text xml:space="preserve" text-anchor="start" x="115.47" y="-106" font-family="Arial" font-size="15.00" fill="#bfdbfe">输入 session_start 的新 ctx.cwd、只读配置、注入 logger</text>
<text xml:space="preserve" text-anchor="start" x="125.47" y="-88" font-family="Arial" font-size="15.00" fill="#bfdbfe">与官方 ExtensionAPI；open 按 Host→HTTP→MCP</text>
<text xml:space="preserve" text-anchor="start" x="84.63" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">注册建立资源，session_shutdown 按注销 MCP→关闭 HTTP→关闭</text>
<text xml:space="preserve" text-anchor="start" x="273.44" y="-52" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-34" font-family="Arial" font-size="15.00" fill="#bfdbfe">释放，启动失败逆序释放已取得资源。可取消的前置切换和分叉事件不关闭当前资源；实际替换及</text>
</g>
<!-- context -->
<g id="node3" class="node">
<title>context</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1225.71,-180 688,-180 688,0 1225.71,0 1225.71,-180"/>
<text xml:space="preserve" text-anchor="start" x="880.74" y="-129" font-family="Arial" font-size="20.00" fill="#eff6ff">Skills 与结果上下文</text>
<text xml:space="preserve" text-anchor="start" x="803.47" y="-106" font-family="Arial" font-size="15.00" fill="#bfdbfe">resources_discover 提供同树版本的 MechToolkit</text>
<text xml:space="preserve" text-anchor="start" x="872.65" y="-88" font-family="Arial" font-size="15.00" fill="#bfdbfe">Skill；tool_call/tool_result</text>
<text xml:space="preserve" text-anchor="start" x="797.24" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">只关联官方调用标识、结果和取消，不维护工具 schema</text>
<text xml:space="preserve" text-anchor="start" x="708.06" y="-52" font-family="Arial" font-size="15.00" fill="#bfdbfe">或第二任务状态。会话记录仅保存交付内容与任务标识，跨会话标识不能复活已关闭 Host</text>
<text xml:space="preserve" text-anchor="start" x="931.85" y="-34" font-family="Arial" font-size="15.00" fill="#bfdbfe">的任务。</text>
</g>
<!-- registration&#45;&gt;lifecycle -->
<g id="edge1" class="edge">
<title>registration&#45;&gt;lifecycle</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M530.26,-322.87C486.28,-280.62 433.65,-230.07 388.76,-186.96"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="390.75,-185.23 383.53,-181.93 387.12,-189.01 390.75,-185.23"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="465.87,-240 465.87,-262.8 600.23,-262.8 600.23,-240 465.87,-240"/>
<text xml:space="preserve" text-anchor="start" x="468.87" y="-245.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">声明会话唯一工作区资源</text>
</g>
<!-- registration&#45;&gt;context -->
<g id="edge2" class="edge">
<title>registration&#45;&gt;context</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M715.45,-322.87C759.43,-280.62 812.07,-230.07 856.95,-186.96"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="858.6,-189.01 862.19,-181.93 854.96,-185.23 858.6,-189.01"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="799.87,-240 799.87,-262.8 910.89,-262.8 910.89,-240 799.87,-240"/>
<text xml:space="preserve" text-anchor="start" x="802.87" y="-245.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">绑定官方上下文输入</text>
</g>
</g>
</svg>
`;case`change_plan`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2218pt" height="1158pt"
 viewBox="0.00 0.00 2218.00 1158.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1142.85)">
<g id="clust1" class="cluster">
<title>cluster_canvas</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-591.8 8,-857 502,-857 502,-591.8 8,-591.8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-844.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">CANVAS 四向转换</text>
</g>
<!-- logic -->
<g id="node1" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="469.7,-803.8 40.3,-803.8 40.3,-623.8 469.7,-623.8 469.7,-803.8"/>
<text xml:space="preserve" text-anchor="start" x="204.99" y="-716.8" font-family="Arial" font-size="20.00" fill="#eff6ff">四向格式转换</text>
<text xml:space="preserve" text-anchor="start" x="60.36" y="-693.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">以 Canvas 节点为中心的纯计算。Base64 是原版旧数据兼容格式。</text>
</g>
<!-- change_plan -->
<g id="node2" class="node">
<title>change_plan</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1185.34,-1127.8 86.66,-1127.8 86.66,-947.8 1185.34,-947.8 1185.34,-1127.8"/>
<text xml:space="preserve" text-anchor="start" x="577.66" y="-1076.8" font-family="Arial" font-size="20.00" fill="#eff6ff">变更计划纯计算</text>
<text xml:space="preserve" text-anchor="start" x="533.47" y="-1053.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">视图编辑、重命名、脚本与 Canvas</text>
<text xml:space="preserve" text-anchor="start" x="106.72" y="-1035.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">导入导出的无状态纯计算计划。单次同步调用消费同次逻辑快照、完整读取基准、原分析及具名格式编辑、重构意图或实体操作请求，输出既有强类型操作集合、诊断和实际依赖基准。Editing</text>
<text xml:space="preserve" text-anchor="start" x="526.38" y="-1017.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">调用 Entities 物化内存候选，Entities</text>
<text xml:space="preserve" text-anchor="start" x="513.05" y="-999.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">从候选及未改变依赖准备语义输入，Editing</text>
<text xml:space="preserve" text-anchor="start" x="386.36" y="-981.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">调用既有纯分析校验候选的受影响绑定后交付；候选不替换工作区快照或写工程。Entities</text>
</g>
<!-- device_context -->
<g id="node3" class="node">
<title>device_context</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1192.09,-803.8 801.91,-803.8 801.91,-623.8 1192.09,-623.8 1192.09,-803.8"/>
<text xml:space="preserve" text-anchor="start" x="863.64" y="-716.8" font-family="Arial" font-size="20.00" fill="#eff6ff">全局变量、零件元数据与零件上下文</text>
<text xml:space="preserve" text-anchor="start" x="821.97" y="-693.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">承载调用方提供的变量、元数据和脚本关联；不现场查询工程。</text>
</g>
<!-- analysis -->
<g id="node4" class="node">
<title>analysis</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1869.44,-803.8 1302.56,-803.8 1302.56,-623.8 1869.44,-623.8 1869.44,-803.8"/>
<text xml:space="preserve" text-anchor="start" x="1519.32" y="-734.8" font-family="Arial" font-size="20.00" fill="#eff6ff">纯符号表与调用图</text>
<text xml:space="preserve" text-anchor="start" x="1492.64" y="-711.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">基于实体快照、第一层 LocalAst</text>
<text xml:space="preserve" text-anchor="start" x="1322.61" y="-693.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">和显式平台语义生成零件方法符号表和调用图；平台输入由同一 SDK 文档提供，不消费第二层</text>
<text xml:space="preserve" text-anchor="start" x="1526.81" y="-675.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Context 或转换依据</text>
</g>
<!-- local_ast -->
<g id="node5" class="node">
<title>local_ast</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1781.09,-481 1390.91,-481 1390.91,-301 1781.09,-301 1781.09,-481"/>
<text xml:space="preserve" text-anchor="start" x="1547.1" y="-394" font-family="Arial" font-size="20.00" fill="#eff6ff">局部 AST</text>
<text xml:space="preserve" text-anchor="start" x="1410.97" y="-371" font-family="Arial" font-size="15.00" fill="#bfdbfe">承载局部脚本语句与源码布局；不保存跨工程身份或进程缓存。</text>
</g>
<!-- logic_1 -->
<g id="node6" class="node">
<title>logic_1</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1472.18,-180 977.82,-180 977.82,0 1472.18,0 1472.18,-180"/>
<text xml:space="preserve" text-anchor="start" x="1072.2" y="-93" font-family="Arial" font-size="20.00" fill="#eff6ff">工程设置、路径、GUID 与权威逻辑实体</text>
<text xml:space="preserve" text-anchor="start" x="997.88" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">解析工程设置、路径、GUID 与逻辑实体合同；输入由调用方提供，不读取工程。</text>
</g>
<!-- change_plan&#45;&gt;logic -->
<g id="edge3" class="edge">
<title>change_plan&#45;&gt;logic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M455.34,-947.85C426.96,-929.97 399.11,-909.82 375.06,-887.8 351.22,-865.97 329.52,-838.57 311.34,-812.07"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="313.62,-810.76 307.25,-806.01 309.27,-813.7 313.62,-810.76"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="375.06,-865 375.06,-887.8 553,-887.8 553,-865 375.06,-865"/>
<text xml:space="preserve" text-anchor="start" x="378.06" y="-870.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">复用 Canvas 二进制与内联转换</text>
</g>
<!-- change_plan&#45;&gt;device_context -->
<g id="edge1" class="edge">
<title>change_plan&#45;&gt;device_context</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M735.6,-947.96C783.44,-905.29 840.84,-854.09 889.65,-810.55"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="891.3,-812.6 895.15,-805.64 887.81,-808.68 891.3,-812.6"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="827.32,-865 827.32,-887.8 985.02,-887.8 985.02,-865 827.32,-865"/>
<text xml:space="preserve" text-anchor="start" x="830.32" y="-870.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">复用有序脚本清单的格式读取</text>
</g>
<!-- change_plan&#45;&gt;analysis -->
<g id="edge2" class="edge">
<title>change_plan&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M962.78,-947.91C1055.33,-920.77 1155.71,-889.47 1247,-857 1288.79,-842.14 1332.87,-824.87 1374.92,-807.59"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1375.69,-810.11 1381.63,-804.82 1373.69,-805.26 1375.69,-810.11"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1214.65,-865 1214.65,-887.8 1325.67,-887.8 1325.67,-865 1214.65,-865"/>
<text xml:space="preserve" text-anchor="start" x="1217.65" y="-870.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">只读符号表与调用图</text>
</g>
<!-- change_plan&#45;&gt;local_ast -->
<g id="edge4" class="edge">
<title>change_plan&#45;&gt;local_ast</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1185.14,-993.62C1512.26,-962.17 1873.54,-914.99 1924,-857 2001.37,-768.08 1982.41,-694.18 1924,-591.8 1893.6,-538.52 1842.81,-498.01 1789.72,-467.87"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1791.31,-465.75 1783.48,-464.41 1788.76,-470.34 1791.31,-465.75"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1975.16,-702.4 1975.16,-725.2 2188.11,-725.2 2188.11,-702.4 1975.16,-702.4"/>
<text xml:space="preserve" text-anchor="start" x="1978.16" y="-708.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">按语义修改变量、脚本及 Canvas 调用</text>
</g>
<!-- change_plan&#45;&gt;logic_1 -->
<g id="edge5" class="edge">
<title>change_plan&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M644.58,-947.87C656.6,-854.36 684.5,-705.32 747,-591.8 837.08,-428.19 993.93,-278.68 1103.29,-186.43"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1104.71,-188.67 1108.77,-181.84 1101.33,-184.65 1104.71,-188.67"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="776.34,-541 776.34,-563.8 934.03,-563.8 934.03,-541 776.34,-541"/>
<text xml:space="preserve" text-anchor="start" x="779.34" y="-546.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">复用实体快照与统一操作合同</text>
</g>
<!-- device_context&#45;&gt;local_ast -->
<g id="edge6" class="edge">
<title>device_context&#45;&gt;local_ast</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1160.29,-623.87C1239.05,-580.97 1333.54,-529.5 1413.48,-485.97"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1414.66,-488.31 1419.99,-482.42 1412.15,-483.7 1414.66,-488.31"/>
</g>
<!-- device_context&#45;&gt;logic_1 -->
<g id="edge7" class="edge">
<title>device_context&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1018.22,-624.13C1042.68,-527.62 1086.71,-369.73 1142,-240 1149.2,-223.11 1157.78,-205.65 1166.66,-188.91"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1168.94,-190.2 1170.18,-182.35 1164.32,-187.71 1168.94,-190.2"/>
</g>
<!-- analysis&#45;&gt;local_ast -->
<g id="edge8" class="edge">
<title>analysis&#45;&gt;local_ast</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1586,-623.87C1586,-582.67 1586,-533.56 1586,-491.17"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1588.63,-491.36 1586,-483.86 1583.38,-491.36 1588.63,-491.36"/>
</g>
<!-- analysis&#45;&gt;logic_1 -->
<g id="edge9" class="edge">
<title>analysis&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1464.81,-624.05C1418.68,-584.8 1369.27,-535.24 1336,-481 1280.79,-390.99 1252.17,-272.57 1237.94,-189.94"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1240.56,-189.73 1236.73,-182.77 1235.39,-190.6 1240.56,-189.73"/>
</g>
<!-- local_ast&#45;&gt;logic_1 -->
<g id="edge10" class="edge">
<title>local_ast&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1478.67,-301.1C1435.04,-264.97 1384.55,-223.15 1340.16,-186.38"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1342.01,-184.51 1334.56,-181.75 1338.67,-188.55 1342.01,-184.51"/>
</g>
</g>
</svg>
`;case`frontend_canvas_display`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3329pt" height="654pt"
 viewBox="0.00 0.00 3329.00 654.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 639.05)">
<!-- plugin -->
<g id="node1" class="node">
<title>plugin</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="497.75,-479 0,-479 0,-299 497.75,-299 497.75,-479"/>
<text xml:space="preserve" text-anchor="start" x="127.72" y="-428" font-family="Arial" font-size="20.00" fill="#eff6ff">VSCode 宿主与 Effect 组合根</text>
<text xml:space="preserve" text-anchor="start" x="138.01" y="-405" font-family="Arial" font-size="15.00" fill="#bfdbfe">绑定原生配置、webview 与同一 Host</text>
<text xml:space="preserve" text-anchor="start" x="79.68" y="-387" font-family="Arial" font-size="15.00" fill="#bfdbfe">生命周期；组件经具名入口获取和关闭，调用方以 try/finally</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-369" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有资源；请求接受具名输入与 AbortSignal，不接收跨模块业务回调。Canvas</text>
<text xml:space="preserve" text-anchor="start" x="52.58" y="-351" font-family="Arial" font-size="15.00" fill="#bfdbfe">预览沿用 Host 的 Views、实体资源与唯一 CPU renderer，只展示</text>
<text xml:space="preserve" text-anchor="start" x="63.01" y="-333" font-family="Arial" font-size="15.00" fill="#bfdbfe">PNG 和文本，不独立读取或监听工程文件；领域能力交给 Host。</text>
</g>
<!-- logic -->
<g id="node2" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1446.18,-479 949.29,-479 949.29,-299 1446.18,-299 1446.18,-479"/>
<text xml:space="preserve" text-anchor="start" x="1107.72" y="-410" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 组合根与受控入口</text>
<text xml:space="preserve" text-anchor="start" x="1019.33" y="-387" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer</text>
<text xml:space="preserve" text-anchor="start" x="969.34" y="-369" font-family="Arial" font-size="15.00" fill="#bfdbfe">共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由</text>
<text xml:space="preserve" text-anchor="start" x="1080.21" y="-351" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 主动分派，工程状态经实体层读取。</text>
</g>
<!-- view_service -->
<g id="node3" class="node">
<title>view_service</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2373.79,-624 1873.58,-624 1873.58,-444 2373.79,-444 2373.79,-624"/>
<text xml:space="preserve" text-anchor="start" x="2032" y="-564" font-family="Arial" font-size="20.00" fill="#eff6ff">第三层：视图关联与交付</text>
<text xml:space="preserve" text-anchor="start" x="1893.63" y="-541" font-family="Arial" font-size="15.00" fill="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context</text>
<text xml:space="preserve" text-anchor="start" x="1959.07" y="-523" font-family="Arial" font-size="15.00" fill="#bfdbfe">与基准，经共享转换交付视图。files 在启动时对照已有 TS</text>
<text xml:space="preserve" text-anchor="start" x="1909.06" y="-505" font-family="Arial" font-size="15.00" fill="#bfdbfe">产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory</text>
<text xml:space="preserve" text-anchor="start" x="1973.66" y="-487" font-family="Arial" font-size="15.00" fill="#bfdbfe">按需读取。缓存归转换服务，源数据与派生数据隔离。</text>
</g>
<!-- preview -->
<g id="node4" class="node">
<title>preview</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2364.2,-325 1883.17,-325 1883.17,-145 2364.2,-145 2364.2,-325"/>
<text xml:space="preserve" text-anchor="start" x="2053.66" y="-256" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas 预览业务</text>
<text xml:space="preserve" text-anchor="start" x="1903.23" y="-233" font-family="Arial" font-size="15.00" fill="#bfdbfe">接收具名 HTML 视图、viewport、固定字体与显式时间及组合根注入的 CPU</text>
<text xml:space="preserve" text-anchor="start" x="1920.72" y="-215" font-family="Arial" font-size="15.00" fill="#bfdbfe">后端；只读实体资源与调色板，调用唯一 renderer，交付源身份、PNG</text>
<text xml:space="preserve" text-anchor="start" x="1904.89" y="-197" font-family="Arial" font-size="15.00" fill="#bfdbfe">结果和完整读取基准。工作区独立拥有预览缓存，不参与视图刷新或文件写出。</text>
</g>
<!-- entities -->
<g id="node5" class="node">
<title>entities</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3298.54,-470 2748.28,-470 2748.28,-290 3298.54,-290 3298.54,-470"/>
<text xml:space="preserve" text-anchor="start" x="2956.73" y="-419" font-family="Arial" font-size="20.00" fill="#eff6ff">第二层：工程实体</text>
<text xml:space="preserve" text-anchor="start" x="2828.38" y="-396" font-family="Arial" font-size="15.00" fill="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID</text>
<text xml:space="preserve" text-anchor="start" x="2818.36" y="-378" font-family="Arial" font-size="15.00" fill="#bfdbfe">和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity</text>
<text xml:space="preserve" text-anchor="start" x="2768.33" y="-360" font-family="Arial" font-size="15.00" fill="#bfdbfe">是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity</text>
<text xml:space="preserve" text-anchor="start" x="2887.96" y="-342" font-family="Arial" font-size="15.00" fill="#bfdbfe">与 ToolkitEntity 直接继承，TS/HTML 视图经</text>
<text xml:space="preserve" text-anchor="start" x="2982.56" y="-324" font-family="Arial" font-size="15.00" fill="#bfdbfe">ToolkitEntity</text>
</g>
<!-- renderer -->
<g id="node6" class="node">
<title>renderer</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3297.26,-180 2749.55,-180 2749.55,0 3297.26,0 3297.26,-180"/>
<text xml:space="preserve" text-anchor="start" x="2929.49" y="-120" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas CPU 渲染引擎</text>
<text xml:space="preserve" text-anchor="start" x="3004.65" y="-97" font-family="Arial" font-size="15.00" fill="#bfdbfe">结构化</text>
<text xml:space="preserve" text-anchor="start" x="2785.84" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">CanvasDocument、viewport、资源字节与调色板、固定字体、显式时间输入，经</text>
<text xml:space="preserve" text-anchor="start" x="2913.37" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">CanvasKit/Skia CPU surface 输出</text>
<text xml:space="preserve" text-anchor="start" x="2769.61" y="-43" font-family="Arial" font-size="15.00" fill="#bfdbfe">PNG、尺寸、资源指纹与诊断。渲染会话拥有临时布局与图形资源；调用方提供完整输入。</text>
</g>
<!-- plugin&#45;&gt;logic -->
<g id="edge1" class="edge">
<title>plugin&#45;&gt;logic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M497.72,-389C633.64,-389 801.92,-389 939.31,-389"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="939.04,-391.63 946.54,-389 939.04,-386.38 939.04,-391.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="560.75,-392 560.75,-431.6 584.75,-431.6 584.75,-392 560.75,-392"/>
<text xml:space="preserve" text-anchor="start" x="568.86" y="-408.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="587.75,-392 587.75,-431.6 886.29,-431.6 886.29,-392 587.75,-392"/>
<text xml:space="preserve" text-anchor="start" x="590.75" y="-414.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">文档定位源身份；同一 Host.openPreview，面板持有</text>
<text xml:space="preserve" text-anchor="start" x="691.89" y="-397.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">take/close 资源</text>
</g>
<!-- logic&#45;&gt;view_service -->
<g id="edge2" class="edge">
<title>logic&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1446.03,-427.81C1575.11,-448.07 1732.93,-472.83 1863.68,-493.35"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1863.03,-495.91 1870.85,-494.48 1863.85,-490.72 1863.03,-495.91"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1539.92,-485.96 1539.92,-518.76 1563.92,-518.76 1563.92,-485.96 1539.92,-485.96"/>
<text xml:space="preserve" text-anchor="start" x="1548.02" y="-499.16" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1566.92,-485.96 1566.92,-518.76 1779.84,-518.76 1779.84,-485.96 1566.92,-485.96"/>
<text xml:space="preserve" text-anchor="start" x="1569.92" y="-496.76" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取具名 HTML/XML 与完整来源基准</text>
</g>
<!-- logic&#45;&gt;view_service -->
<g id="edge6" class="edge">
<title>logic&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1446.1,-353.93C1559.55,-345.22 1694.91,-345.34 1813.58,-374.2 1868.84,-387.64 1925.26,-412.8 1974.51,-439.25"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1973.12,-441.48 1980.96,-442.76 1975.62,-436.87 1973.12,-441.48"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1509.19,-377.2 1509.19,-410 1533.19,-410 1533.19,-377.2 1509.19,-377.2"/>
<text xml:space="preserve" text-anchor="start" x="1517.29" y="-390.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1536.19,-377.2 1536.19,-410 1810.57,-410 1810.57,-377.2 1536.19,-377.2"/>
<text xml:space="preserve" text-anchor="start" x="1539.19" y="-388" font-family="Arial" font-size="14.00" fill="#c9c9c9">工程变化的同次影响驱动已有展示；前端只消费产物</text>
</g>
<!-- logic&#45;&gt;preview -->
<g id="edge3" class="edge">
<title>logic&#45;&gt;preview</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1441.76,-299.11C1463.36,-293.03 1485.04,-287.59 1506.18,-283.2 1625.32,-258.46 1759.8,-246.18 1872.69,-240.18"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1872.82,-242.8 1880.18,-239.79 1872.55,-237.56 1872.82,-242.8"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1509.18,-286.2 1509.18,-319 1533.18,-319 1533.18,-286.2 1509.18,-286.2"/>
<text xml:space="preserve" text-anchor="start" x="1517.29" y="-299.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1536.18,-286.2 1536.18,-319 1810.58,-319 1810.58,-286.2 1536.18,-286.2"/>
<text xml:space="preserve" text-anchor="start" x="1539.18" y="-297" font-family="Arial" font-size="14.00" fill="#c9c9c9">同一 viewport、字体、显式时间与唯一 CPU 后端</text>
</g>
<!-- preview&#45;&gt;entities -->
<g id="edge4" class="edge">
<title>preview&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2364.08,-273.67C2479.14,-292.25 2617.87,-314.66 2738.25,-334.1"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2737.55,-336.65 2745.37,-335.25 2738.39,-331.47 2737.55,-336.65"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2454.29,-327.75 2454.29,-360.55 2478.29,-360.55 2478.29,-327.75 2454.29,-327.75"/>
<text xml:space="preserve" text-anchor="start" x="2462.4" y="-340.95" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2481.29,-327.75 2481.29,-360.55 2667.78,-360.55 2667.78,-327.75 2481.29,-327.75"/>
<text xml:space="preserve" text-anchor="start" x="2484.29" y="-338.55" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取本次实际引用资源及 revision</text>
</g>
<!-- preview&#45;&gt;renderer -->
<g id="edge5" class="edge">
<title>preview&#45;&gt;renderer</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2364.08,-196.33C2479.52,-177.69 2618.79,-155.19 2739.44,-135.7"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2739.6,-138.34 2746.58,-134.55 2738.76,-133.16 2739.6,-138.34"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2436.79,-186.96 2436.79,-219.76 2460.79,-219.76 2460.79,-186.96 2436.79,-186.96"/>
<text xml:space="preserve" text-anchor="start" x="2444.9" y="-200.16" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2463.79,-186.96 2463.79,-219.76 2685.28,-219.76 2685.28,-186.96 2463.79,-186.96"/>
<text xml:space="preserve" text-anchor="start" x="2466.79" y="-197.76" font-family="Arial" font-size="14.00" fill="#c9c9c9">共用 CPU 渲染，交付 PNG 与最终基准</text>
</g>
</g>
</svg>
`;case`initial_read`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3532pt" height="1567pt"
 viewBox="0.00 0.00 3532.00 1567.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1552.05)">
<!-- logic -->
<g id="node1" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="496.89,-883 0,-883 0,-703 496.89,-703 496.89,-883"/>
<text xml:space="preserve" text-anchor="start" x="158.43" y="-814" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 组合根与受控入口</text>
<text xml:space="preserve" text-anchor="start" x="70.04" y="-791" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-773" font-family="Arial" font-size="15.00" fill="#bfdbfe">共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由</text>
<text xml:space="preserve" text-anchor="start" x="130.92" y="-755" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 主动分派，工程状态经实体层读取。</text>
</g>
<!-- files -->
<g id="node2" class="node">
<title>files</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1656.19,-1537 1040.97,-1537 1040.97,-1357 1656.19,-1357 1656.19,-1537"/>
<text xml:space="preserve" text-anchor="start" x="1256.9" y="-1477" font-family="Arial" font-size="20.00" fill="#eff6ff">第一层：文件管理与监听</text>
<text xml:space="preserve" text-anchor="start" x="1061.03" y="-1454" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有唯一工程根并提供原始字节、实际元数据、目录枚举及四类文件变更原语；实体层唯一编排工程业务</text>
<text xml:space="preserve" text-anchor="start" x="1140.61" y="-1436" font-family="Arial" font-size="15.00" fill="#bfdbfe">IO。仅有一份工作区 Effect Cache 管理有界字节内容，键为含 revision</text>
<text xml:space="preserve" text-anchor="start" x="1147.27" y="-1418" font-family="Arial" font-size="15.00" fill="#bfdbfe">的 FileMetadata；Chokidar 提供实际变化目录批次；Host 在工作区</text>
<text xml:space="preserve" text-anchor="start" x="1156.45" y="-1400" font-family="Arial" font-size="15.00" fill="#bfdbfe">Scope 内装配并单一消费监听，文件层不解析实体或驱动上层业务。</text>
</g>
<!-- entities -->
<g id="node3" class="node">
<title>entities</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1623.71,-729 1073.45,-729 1073.45,-549 1623.71,-549 1623.71,-729"/>
<text xml:space="preserve" text-anchor="start" x="1281.9" y="-678" font-family="Arial" font-size="20.00" fill="#eff6ff">第二层：工程实体</text>
<text xml:space="preserve" text-anchor="start" x="1153.55" y="-655" font-family="Arial" font-size="15.00" fill="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID</text>
<text xml:space="preserve" text-anchor="start" x="1143.54" y="-637" font-family="Arial" font-size="15.00" fill="#bfdbfe">和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity</text>
<text xml:space="preserve" text-anchor="start" x="1093.51" y="-619" font-family="Arial" font-size="15.00" fill="#bfdbfe">是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity</text>
<text xml:space="preserve" text-anchor="start" x="1213.14" y="-601" font-family="Arial" font-size="15.00" fill="#bfdbfe">与 ToolkitEntity 直接继承，TS/HTML 视图经</text>
<text xml:space="preserve" text-anchor="start" x="1307.73" y="-583" font-family="Arial" font-size="15.00" fill="#bfdbfe">ToolkitEntity</text>
</g>
<!-- semantic -->
<g id="node4" class="node">
<title>semantic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2638.25,-1198 2167.2,-1198 2167.2,-1018 2638.25,-1018 2638.25,-1198"/>
<text xml:space="preserve" text-anchor="start" x="2369.38" y="-1147" font-family="Arial" font-size="20.00" fill="#eff6ff">语义装配</text>
<text xml:space="preserve" text-anchor="start" x="2187.67" y="-1124" font-family="Arial" font-size="15.00" fill="#bfdbfe">由实体层单侧调用的无状态纯装配：SdkDocument 按导出的版本化 JSON</text>
<text xml:space="preserve" text-anchor="start" x="2270.61" y="-1106" font-family="Arial" font-size="15.00" fill="#bfdbfe">校验原始签名、参数及枚举成员显示名、Notes</text>
<text xml:space="preserve" text-anchor="start" x="2301.44" y="-1088" font-family="Arial" font-size="15.00" fill="#bfdbfe">和零件类型。SemanticAssembly</text>
<text xml:space="preserve" text-anchor="start" x="2187.26" y="-1070" font-family="Arial" font-size="15.00" fill="#bfdbfe">消费同次工程逻辑快照、符号及调用分析和平台数据，输出完整零件 Context</text>
<text xml:space="preserve" text-anchor="start" x="2295.61" y="-1052" font-family="Arial" font-size="15.00" fill="#bfdbfe">和转换依据。复用既有身份、Context</text>
</g>
<!-- view_service -->
<g id="node5" class="node">
<title>view_service</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2652.83,-699 2152.61,-699 2152.61,-519 2652.83,-519 2652.83,-699"/>
<text xml:space="preserve" text-anchor="start" x="2311.04" y="-639" font-family="Arial" font-size="20.00" fill="#eff6ff">第三层：视图关联与交付</text>
<text xml:space="preserve" text-anchor="start" x="2172.67" y="-616" font-family="Arial" font-size="15.00" fill="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context</text>
<text xml:space="preserve" text-anchor="start" x="2238.11" y="-598" font-family="Arial" font-size="15.00" fill="#bfdbfe">与基准，经共享转换交付视图。files 在启动时对照已有 TS</text>
<text xml:space="preserve" text-anchor="start" x="2188.1" y="-580" font-family="Arial" font-size="15.00" fill="#bfdbfe">产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory</text>
<text xml:space="preserve" text-anchor="start" x="2252.69" y="-562" font-family="Arial" font-size="15.00" fill="#bfdbfe">按需读取。缓存归转换服务，源数据与派生数据隔离。</text>
</g>
<!-- ts -->
<g id="node6" class="node">
<title>ts</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3499.48,-844 2979.26,-844 2979.26,-664 3499.48,-664 3499.48,-844"/>
<text xml:space="preserve" text-anchor="start" x="3146.02" y="-784" font-family="Arial" font-size="20.00" fill="#eff6ff">零件与 TS 视图双向转换</text>
<text xml:space="preserve" text-anchor="start" x="3085.17" y="-761" font-family="Arial" font-size="15.00" fill="#bfdbfe">内部零件实体与 TS 视图双向转换，消费完整 Context</text>
<text xml:space="preserve" text-anchor="start" x="2999.32" y="-743" font-family="Arial" font-size="15.00" fill="#bfdbfe">和显式语义依据，以同次打印状态交付正文、位置映射与独立索引声明。共享 Canvas</text>
<text xml:space="preserve" text-anchor="start" x="3053.49" y="-725" font-family="Arial" font-size="15.00" fill="#bfdbfe">服务完成内联双向转换。工作区 Scope 按零件路径持有官方 AST</text>
<text xml:space="preserve" text-anchor="start" x="3108.1" y="-707" font-family="Arial" font-size="15.00" fill="#bfdbfe">与片段状态，视图层统一驱动更新、删除与释放</text>
</g>
<!-- html -->
<g id="node7" class="node">
<title>html</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3501.98,-554 2976.76,-554 2976.76,-374 3501.98,-374 3501.98,-554"/>
<text xml:space="preserve" text-anchor="start" x="3092.12" y="-503" font-family="Arial" font-size="20.00" fill="#eff6ff">独立 Canvas 与 HTML 视图双向转换</text>
<text xml:space="preserve" text-anchor="start" x="3057.23" y="-480" font-family="Arial" font-size="15.00" fill="#bfdbfe">工作区 Layer 取得共享 CanvasConversion，无状态组合独立</text>
<text xml:space="preserve" text-anchor="start" x="2996.82" y="-462" font-family="Arial" font-size="15.00" fill="#bfdbfe">Canvas 实体与视图相对路径，复用既有片段转换及固定文档壳交付完整 HTML/XML</text>
<text xml:space="preserve" text-anchor="start" x="3044.33" y="-444" font-family="Arial" font-size="15.00" fill="#bfdbfe">视图；反向读取当前文本并保持原实体身份、来源及完整基准。Views</text>
<text xml:space="preserve" text-anchor="start" x="3020.57" y="-426" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一调度交付与持久化；缓存、资源读取和 Scope 由共享服务拥有，PNG 由</text>
<text xml:space="preserve" text-anchor="start" x="3146.01" y="-408" font-family="Arial" font-size="15.00" fill="#bfdbfe">Preview/Renderer 独立交付。</text>
</g>
<!-- preview -->
<g id="node8" class="node">
<title>preview</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1589.1,-180 1108.07,-180 1108.07,0 1589.1,0 1589.1,-180"/>
<text xml:space="preserve" text-anchor="start" x="1278.56" y="-111" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas 预览业务</text>
<text xml:space="preserve" text-anchor="start" x="1128.12" y="-88" font-family="Arial" font-size="15.00" fill="#bfdbfe">接收具名 HTML 视图、viewport、固定字体与显式时间及组合根注入的 CPU</text>
<text xml:space="preserve" text-anchor="start" x="1145.62" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">后端；只读实体资源与调色板，调用唯一 renderer，交付源身份、PNG</text>
<text xml:space="preserve" text-anchor="start" x="1129.79" y="-52" font-family="Arial" font-size="15.00" fill="#bfdbfe">结果和完整读取基准。工作区独立拥有预览缓存，不参与视图刷新或文件写出。</text>
</g>
<!-- logic&#45;&gt;files -->
<g id="edge1" class="edge">
<title>logic&#45;&gt;files</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M279.15,-882.54C321.78,-996.4 411.6,-1190.26 556.89,-1291 694.58,-1386.47 876.46,-1426.75 1031.06,-1442.6"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1030.47,-1445.18 1038.19,-1443.31 1030.99,-1439.95 1030.47,-1445.18"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="627.96,-1437.08 627.96,-1469.88 651.96,-1469.88 651.96,-1437.08 627.96,-1437.08"/>
<text xml:space="preserve" text-anchor="start" x="636.06" y="-1450.28" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="654.96,-1437.08 654.96,-1469.88 909.91,-1469.88 909.91,-1437.08 654.96,-1437.08"/>
<text xml:space="preserve" text-anchor="start" x="657.96" y="-1447.88" font-family="Arial" font-size="14.00" fill="#c9c9c9">建立监听并等待 ready；期间实际变化保持登记</text>
</g>
<!-- logic&#45;&gt;entities -->
<g id="edge2" class="edge">
<title>logic&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M496.57,-758.34C664.87,-734.74 888.08,-703.44 1063.68,-678.81"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1063.79,-681.45 1070.85,-677.81 1063.06,-676.25 1063.79,-681.45"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="559.89,-750.49 559.89,-783.29 583.89,-783.29 583.89,-750.49 559.89,-750.49"/>
<text xml:space="preserve" text-anchor="start" x="568" y="-763.69" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="586.89,-750.49 586.89,-783.29 977.97,-783.29 977.97,-750.49 586.89,-750.49"/>
<text xml:space="preserve" text-anchor="start" x="589.89" y="-761.29" font-family="Arial" font-size="14.00" fill="#c9c9c9">首次完整装配与确定读取基准；后续批次复用同一实体服务按变化目录重读</text>
</g>
<!-- logic&#45;&gt;entities -->
<g id="edge7" class="edge">
<title>logic&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M381.6,-703.16C433.84,-672.75 495.89,-642.6 556.89,-627.2 721.17,-585.73 910.82,-586.98 1063.2,-599.41"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1062.93,-602.02 1070.62,-600.03 1063.37,-596.79 1062.93,-602.02"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="642.75,-630.2 642.75,-663 666.75,-663 666.75,-630.2 642.75,-630.2"/>
<text xml:space="preserve" text-anchor="start" x="650.85" y="-643.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">6</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="669.75,-630.2 669.75,-663 895.12,-663 895.12,-630.2 669.75,-630.2"/>
<text xml:space="preserve" text-anchor="start" x="672.75" y="-641" font-family="Arial" font-size="14.00" fill="#c9c9c9">files：枚举现存派生路径；memory 跳过</text>
</g>
<!-- logic&#45;&gt;view_service -->
<g id="edge4" class="edge">
<title>logic&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M332.74,-882.79C389.82,-937.44 470.6,-1002.28 556.89,-1032 1202.23,-1254.26 1484.56,-1345.05 2092.61,-1035 2110.42,-1025.92 2248.3,-830.23 2333.79,-707.27"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2335.74,-709.06 2337.87,-701.4 2331.43,-706.06 2335.74,-709.06"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1279.57,-1237.64 1279.57,-1270.44 1303.57,-1270.44 1303.57,-1237.64 1279.57,-1237.64"/>
<text xml:space="preserve" text-anchor="start" x="1287.68" y="-1250.84" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1306.57,-1237.64 1306.57,-1270.44 1417.59,-1270.44 1417.59,-1237.64 1306.57,-1237.64"/>
<text xml:space="preserve" text-anchor="start" x="1309.57" y="-1248.44" font-family="Arial" font-size="14.00" fill="#c9c9c9">按模式交付具名视图</text>
</g>
<!-- logic&#45;&gt;view_service -->
<g id="edge8" class="edge">
<title>logic&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M496.89,-810.5C517.18,-811.51 537.38,-812.37 556.89,-813 1045.38,-828.87 1172.01,-850.62 1656.19,-784 1819.87,-761.48 2000.31,-719.59 2142.68,-682.44"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2143.34,-684.98 2149.93,-680.54 2142.01,-679.9 2143.34,-684.98"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1115.43,-832.5 1115.43,-865.3 1139.43,-865.3 1139.43,-832.5 1115.43,-832.5"/>
<text xml:space="preserve" text-anchor="start" x="1123.53" y="-845.7" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">7</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1142.43,-832.5 1142.43,-865.3 1581.74,-865.3 1581.74,-832.5 1142.43,-832.5"/>
<text xml:space="preserve" text-anchor="start" x="1145.43" y="-843.3" font-family="Arial" font-size="14.00" fill="#c9c9c9">files：按完整源声明计算发布和删除；解析失败保留未确定范围，路径冲突交付诊断</text>
</g>
<!-- logic&#45;&gt;view_service -->
<g id="edge10" class="edge">
<title>logic&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M348.25,-703.08C405.44,-655.51 480.96,-599.88 556.89,-565 757.37,-472.92 821.73,-479.75 1040.97,-455.2 1312.7,-424.77 1384.17,-427.43 1656.19,-455.2 1819.57,-471.88 2000.01,-508.6 2142.44,-541.99"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2141.78,-544.53 2149.69,-543.69 2142.99,-539.42 2141.78,-544.53"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1181.54,-458.2 1181.54,-491 1205.54,-491 1205.54,-458.2 1181.54,-458.2"/>
<text xml:space="preserve" text-anchor="start" x="1189.65" y="-471.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">9</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1208.54,-458.2 1208.54,-491 1515.62,-491 1515.62,-458.2 1208.54,-458.2"/>
<text xml:space="preserve" text-anchor="start" x="1211.54" y="-469" font-family="Arial" font-size="14.00" fill="#c9c9c9">files Canvas：交回同次 PNG 与实际依赖，装配展示壳</text>
</g>
<!-- logic&#45;&gt;preview -->
<g id="edge9" class="edge">
<title>logic&#45;&gt;preview</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M278.29,-703.12C320.41,-586.68 410.12,-385.9 556.89,-278.2 713.73,-163.11 930.96,-117.4 1098.04,-99.72"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1098.27,-102.33 1105.46,-98.95 1097.73,-97.11 1098.27,-102.33"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="609.28,-281.2 609.28,-314 633.28,-314 633.28,-281.2 609.28,-281.2"/>
<text xml:space="preserve" text-anchor="start" x="617.39" y="-294.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">8</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="636.28,-281.2 636.28,-314 928.58,-314 928.58,-281.2 636.28,-281.2"/>
<text xml:space="preserve" text-anchor="start" x="639.28" y="-292" font-family="Arial" font-size="14.00" fill="#c9c9c9">files Canvas：以固定视口、字体和时间渲染同次视图</text>
</g>
<!-- entities&#45;&gt;semantic -->
<g id="edge3" class="edge">
<title>entities&#45;&gt;semantic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1551.2,-728.87C1734.57,-810.61 2004.23,-930.81 2190.53,-1013.86"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2189.21,-1016.14 2197.13,-1016.8 2191.35,-1011.35 2189.21,-1016.14"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1789.88,-972.42 1789.88,-1005.22 1813.88,-1005.22 1813.88,-972.42 1789.88,-972.42"/>
<text xml:space="preserve" text-anchor="start" x="1797.98" y="-985.62" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1816.88,-972.42 1816.88,-1005.22 2018.93,-1005.22 2018.93,-972.42 1816.88,-972.42"/>
<text xml:space="preserve" text-anchor="start" x="1819.88" y="-983.22" font-family="Arial" font-size="14.00" fill="#c9c9c9">按快照装配完整 Context 与转换依据</text>
</g>
<!-- entities&#45;&gt;view_service -->
<g id="edge11" class="edge">
<title>entities&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1633.75,-630.9C1795.85,-626.28 1997.13,-620.54 2152.96,-616.09"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1634.06,-628.26 1626.64,-631.1 1634.21,-633.51 1634.06,-628.26"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1719.19,-631.44 1719.19,-664.24 1750.77,-664.24 1750.77,-631.44 1719.19,-631.44"/>
<text xml:space="preserve" text-anchor="start" x="1727.19" y="-644.64" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">10</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1753.77,-631.44 1753.77,-664.24 2089.61,-664.24 2089.61,-631.44 1753.77,-631.44"/>
<text xml:space="preserve" text-anchor="start" x="1756.77" y="-642.24" font-family="Arial" font-size="14.00" fill="#c9c9c9">files：执行派生发布和删除；期间监听变化仍由 Host 批次处理</text>
</g>
<!-- view_service&#45;&gt;ts -->
<g id="edge5" class="edge">
<title>view_service&#45;&gt;ts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2652.73,-652.26C2752.46,-669.58 2867.59,-689.59 2969.24,-707.24"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2968.52,-709.78 2976.36,-708.48 2969.42,-704.61 2968.52,-709.78"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2756.29,-697.49 2756.29,-730.29 2780.29,-730.29 2780.29,-697.49 2756.29,-697.49"/>
<text xml:space="preserve" text-anchor="start" x="2764.4" y="-710.69" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2783.29,-697.49 2783.29,-730.29 2873.31,-730.29 2873.31,-697.49 2783.29,-697.49"/>
<text xml:space="preserve" text-anchor="start" x="2786.29" y="-708.29" font-family="Arial" font-size="14.00" fill="#c9c9c9">零件到 TS 视图</text>
</g>
<!-- view_service&#45;&gt;html -->
<g id="edge6" class="edge">
<title>view_service&#45;&gt;html</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2652.73,-565.74C2751.54,-548.57 2865.48,-528.78 2966.44,-511.24"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2966.87,-513.83 2973.81,-509.96 2965.97,-508.66 2966.87,-513.83"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2715.83,-556.75 2715.83,-589.55 2739.83,-589.55 2739.83,-556.75 2715.83,-556.75"/>
<text xml:space="preserve" text-anchor="start" x="2723.94" y="-569.95" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2742.83,-556.75 2742.83,-589.55 2913.76,-589.55 2913.76,-556.75 2742.83,-556.75"/>
<text xml:space="preserve" text-anchor="start" x="2745.83" y="-567.55" font-family="Arial" font-size="14.00" fill="#c9c9c9">Canvas 到 HTML/XML 视图</text>
</g>
</g>
</svg>
`;case`diagnostics_read`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2397pt" height="790pt"
 viewBox="0.00 0.00 2397.00 790.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 775.05)">
<!-- logic -->
<g id="node1" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="496.89,-470 0,-470 0,-290 496.89,-290 496.89,-470"/>
<text xml:space="preserve" text-anchor="start" x="158.43" y="-401" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 组合根与受控入口</text>
<text xml:space="preserve" text-anchor="start" x="70.04" y="-378" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-360" font-family="Arial" font-size="15.00" fill="#bfdbfe">共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由</text>
<text xml:space="preserve" text-anchor="start" x="130.92" y="-342" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 主动分派，工程状态经实体层读取。</text>
</g>
<!-- diagnostics -->
<g id="node2" class="node">
<title>diagnostics</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1219.67,-470 793.6,-470 793.6,-290 1219.67,-290 1219.67,-470"/>
<text xml:space="preserve" text-anchor="start" x="973.3" y="-401" font-family="Arial" font-size="20.00" fill="#eff6ff">诊断业务</text>
<text xml:space="preserve" text-anchor="start" x="813.66" y="-378" font-family="Arial" font-size="15.00" fill="#bfdbfe">按受控入口读取实体与同次分析，执行脚本和调用图 Lint。read_lint</text>
<text xml:space="preserve" text-anchor="start" x="819.08" y="-360" font-family="Arial" font-size="15.00" fill="#bfdbfe">同时交付工具链 tsconfig 的原生 TypeScript 编译诊断，由 Host</text>
<text xml:space="preserve" text-anchor="start" x="962.88" y="-342" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有编译程序。</text>
</g>
<!-- entities -->
<g id="node3" class="node">
<title>entities</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2278.29,-760 1728.03,-760 1728.03,-580 2278.29,-580 2278.29,-760"/>
<text xml:space="preserve" text-anchor="start" x="1936.48" y="-709" font-family="Arial" font-size="20.00" fill="#eff6ff">第二层：工程实体</text>
<text xml:space="preserve" text-anchor="start" x="1808.13" y="-686" font-family="Arial" font-size="15.00" fill="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID</text>
<text xml:space="preserve" text-anchor="start" x="1798.12" y="-668" font-family="Arial" font-size="15.00" fill="#bfdbfe">和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity</text>
<text xml:space="preserve" text-anchor="start" x="1748.09" y="-650" font-family="Arial" font-size="15.00" fill="#bfdbfe">是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity</text>
<text xml:space="preserve" text-anchor="start" x="1867.72" y="-632" font-family="Arial" font-size="15.00" fill="#bfdbfe">与 ToolkitEntity 直接继承，TS/HTML 视图经</text>
<text xml:space="preserve" text-anchor="start" x="1962.31" y="-614" font-family="Arial" font-size="15.00" fill="#bfdbfe">ToolkitEntity</text>
</g>
<!-- logic_1 -->
<g id="node4" class="node">
<title>logic_1</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2367.03,-470 1639.29,-470 1639.29,-290 2367.03,-290 2367.03,-470"/>
<text xml:space="preserve" text-anchor="start" x="1961.48" y="-401" font-family="Arial" font-size="20.00" fill="#eff6ff">纯分析计算</text>
<text xml:space="preserve" text-anchor="start" x="1909.8" y="-378" font-family="Arial" font-size="15.00" fill="#bfdbfe">消费实体快照、第一层 LocalAst</text>
<text xml:space="preserve" text-anchor="start" x="1659.34" y="-360" font-family="Arial" font-size="15.00" fill="#bfdbfe">及显式平台核心类型、方法签名和回调规则，生成零件级符号表、调用边与未解析诊断；平台数据由实体读取时从宿主提供的</text>
<text xml:space="preserve" text-anchor="start" x="1885.63" y="-342" font-family="Arial" font-size="15.00" fill="#bfdbfe">SDK 文档准备，不读取文件、不持有状态</text>
</g>
<!-- lint -->
<g id="node5" class="node">
<title>lint</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2360.78,-180 1645.54,-180 1645.54,0 2360.78,0 2360.78,-180"/>
<text xml:space="preserve" text-anchor="start" x="1928.14" y="-111" font-family="Arial" font-size="20.00" fill="#eff6ff">脚本静态检查纯计算</text>
<text xml:space="preserve" text-anchor="start" x="1811.85" y="-88" font-family="Arial" font-size="15.00" fill="#bfdbfe">消费同次结构化输入；ScriptLint 按方法绑定检查 LocalAst 与完整</text>
<text xml:space="preserve" text-anchor="start" x="1925.2" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">Context，CallGraphLint</text>
<text xml:space="preserve" text-anchor="start" x="1665.59" y="-52" font-family="Arial" font-size="15.00" fill="#bfdbfe">每次对完整分析执行一次跨方法检查，共用具名诊断合同。规则不读取工程、不重新解析或构建调用图、不持有诊断状态。</text>
</g>
<!-- logic&#45;&gt;diagnostics -->
<g id="edge1" class="edge">
<title>logic&#45;&gt;diagnostics</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M496.79,-380C589.19,-380 693.47,-380 783.46,-380"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="783.28,-382.63 790.78,-380 783.28,-377.38 783.28,-382.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="559.89,-383 559.89,-415.8 583.89,-415.8 583.89,-383 559.89,-383"/>
<text xml:space="preserve" text-anchor="start" x="568" y="-396.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="586.89,-383 586.89,-415.8 730.6,-415.8 730.6,-383 586.89,-383"/>
<text xml:space="preserve" text-anchor="start" x="589.89" y="-393.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">inspect：明确基准与请求</text>
</g>
<!-- diagnostics&#45;&gt;entities -->
<g id="edge2" class="edge">
<title>diagnostics&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1219.46,-441.77C1364.86,-484.17 1559.5,-540.92 1718.3,-587.23"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1717.38,-589.69 1725.32,-589.27 1718.85,-584.65 1717.38,-589.69"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1366.3,-545.36 1366.3,-578.16 1390.3,-578.16 1390.3,-545.36 1366.3,-545.36"/>
<text xml:space="preserve" text-anchor="start" x="1374.41" y="-558.56" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1393.3,-545.36 1393.3,-578.16 1492.65,-578.16 1492.65,-545.36 1393.3,-545.36"/>
<text xml:space="preserve" text-anchor="start" x="1396.3" y="-556.16" font-family="Arial" font-size="14.00" fill="#c9c9c9">主动读取确定快照</text>
</g>
<!-- diagnostics&#45;&gt;logic_1 -->
<g id="edge3" class="edge">
<title>diagnostics&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1219.46,-380C1338.55,-380 1490.65,-380 1629.05,-380"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1628.89,-382.63 1636.39,-380 1628.89,-377.38 1628.89,-382.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1302.12,-383 1302.12,-415.8 1326.12,-415.8 1326.12,-383 1302.12,-383"/>
<text xml:space="preserve" text-anchor="start" x="1310.23" y="-396.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1329.12,-383 1329.12,-415.8 1556.83,-415.8 1556.83,-383 1329.12,-383"/>
<text xml:space="preserve" text-anchor="start" x="1332.12" y="-393.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">复用同次实体读取已计算的符号与调用关系</text>
</g>
<!-- diagnostics&#45;&gt;lint -->
<g id="edge4" class="edge">
<title>diagnostics&#45;&gt;lint</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1219.46,-318.23C1354.53,-278.85 1532.09,-227.07 1683.94,-182.79"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1684.53,-185.35 1690.99,-180.73 1683.06,-180.31 1684.53,-185.35"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1282.67,-297.31 1282.67,-336.91 1306.67,-336.91 1306.67,-297.31 1282.67,-297.31"/>
<text xml:space="preserve" text-anchor="start" x="1290.77" y="-313.91" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1309.67,-297.31 1309.67,-336.91 1576.29,-336.91 1576.29,-297.31 1309.67,-297.31"/>
<text xml:space="preserve" text-anchor="start" x="1312.67" y="-319.91" font-family="Arial" font-size="14.00" fill="#c9c9c9">按绑定执行 ScriptLint，再对同一完整图执行一次</text>
<text xml:space="preserve" text-anchor="start" x="1359.33" y="-303.11" font-family="Arial" font-size="14.00" fill="#c9c9c9">CallGraphLint；交付具名诊断</text>
</g>
</g>
</svg>
`;case`preview_read`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2295pt" height="645pt"
 viewBox="0.00 0.00 2295.00 645.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 630.05)">
<!-- logic -->
<g id="node1" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="496.89,-470 0,-470 0,-290 496.89,-290 496.89,-470"/>
<text xml:space="preserve" text-anchor="start" x="158.43" y="-401" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 组合根与受控入口</text>
<text xml:space="preserve" text-anchor="start" x="70.04" y="-378" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-360" font-family="Arial" font-size="15.00" fill="#bfdbfe">共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由</text>
<text xml:space="preserve" text-anchor="start" x="130.92" y="-342" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 主动分派，工程状态经实体层读取。</text>
</g>
<!-- view_service -->
<g id="node2" class="node">
<title>view_service</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1351.39,-615 851.17,-615 851.17,-435 1351.39,-435 1351.39,-615"/>
<text xml:space="preserve" text-anchor="start" x="1009.59" y="-555" font-family="Arial" font-size="20.00" fill="#eff6ff">第三层：视图关联与交付</text>
<text xml:space="preserve" text-anchor="start" x="871.23" y="-532" font-family="Arial" font-size="15.00" fill="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context</text>
<text xml:space="preserve" text-anchor="start" x="936.66" y="-514" font-family="Arial" font-size="15.00" fill="#bfdbfe">与基准，经共享转换交付视图。files 在启动时对照已有 TS</text>
<text xml:space="preserve" text-anchor="start" x="886.66" y="-496" font-family="Arial" font-size="15.00" fill="#bfdbfe">产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory</text>
<text xml:space="preserve" text-anchor="start" x="951.25" y="-478" font-family="Arial" font-size="15.00" fill="#bfdbfe">按需读取。缓存归转换服务，源数据与派生数据隔离。</text>
</g>
<!-- preview -->
<g id="node3" class="node">
<title>preview</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1341.79,-325 860.76,-325 860.76,-145 1341.79,-145 1341.79,-325"/>
<text xml:space="preserve" text-anchor="start" x="1031.25" y="-256" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas 预览业务</text>
<text xml:space="preserve" text-anchor="start" x="880.82" y="-233" font-family="Arial" font-size="15.00" fill="#bfdbfe">接收具名 HTML 视图、viewport、固定字体与显式时间及组合根注入的 CPU</text>
<text xml:space="preserve" text-anchor="start" x="898.31" y="-215" font-family="Arial" font-size="15.00" fill="#bfdbfe">后端；只读实体资源与调色板，调用唯一 renderer，交付源身份、PNG</text>
<text xml:space="preserve" text-anchor="start" x="882.49" y="-197" font-family="Arial" font-size="15.00" fill="#bfdbfe">结果和完整读取基准。工作区独立拥有预览缓存，不参与视图刷新或文件写出。</text>
</g>
<!-- entities -->
<g id="node4" class="node">
<title>entities</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2264.46,-470 1714.2,-470 1714.2,-290 2264.46,-290 2264.46,-470"/>
<text xml:space="preserve" text-anchor="start" x="1922.65" y="-419" font-family="Arial" font-size="20.00" fill="#eff6ff">第二层：工程实体</text>
<text xml:space="preserve" text-anchor="start" x="1794.3" y="-396" font-family="Arial" font-size="15.00" fill="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID</text>
<text xml:space="preserve" text-anchor="start" x="1784.29" y="-378" font-family="Arial" font-size="15.00" fill="#bfdbfe">和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity</text>
<text xml:space="preserve" text-anchor="start" x="1734.26" y="-360" font-family="Arial" font-size="15.00" fill="#bfdbfe">是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity</text>
<text xml:space="preserve" text-anchor="start" x="1853.89" y="-342" font-family="Arial" font-size="15.00" fill="#bfdbfe">与 ToolkitEntity 直接继承，TS/HTML 视图经</text>
<text xml:space="preserve" text-anchor="start" x="1948.48" y="-324" font-family="Arial" font-size="15.00" fill="#bfdbfe">ToolkitEntity</text>
</g>
<!-- renderer -->
<g id="node5" class="node">
<title>renderer</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2263.19,-180 1715.48,-180 1715.48,0 2263.19,0 2263.19,-180"/>
<text xml:space="preserve" text-anchor="start" x="1895.42" y="-120" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas CPU 渲染引擎</text>
<text xml:space="preserve" text-anchor="start" x="1970.58" y="-97" font-family="Arial" font-size="15.00" fill="#bfdbfe">结构化</text>
<text xml:space="preserve" text-anchor="start" x="1751.76" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">CanvasDocument、viewport、资源字节与调色板、固定字体、显式时间输入，经</text>
<text xml:space="preserve" text-anchor="start" x="1879.29" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">CanvasKit/Skia CPU surface 输出</text>
<text xml:space="preserve" text-anchor="start" x="1735.53" y="-43" font-family="Arial" font-size="15.00" fill="#bfdbfe">PNG、尺寸、资源指纹与诊断。渲染会话拥有临时布局与图形资源；调用方提供完整输入。</text>
</g>
<!-- logic&#45;&gt;view_service -->
<g id="edge1" class="edge">
<title>logic&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M496.69,-422.13C604.81,-440.56 731.68,-462.18 841.12,-480.83"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="840.5,-483.39 848.33,-482.06 841.38,-478.22 840.5,-483.39"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="583.24,-472.75 583.24,-505.55 607.24,-505.55 607.24,-472.75 583.24,-472.75"/>
<text xml:space="preserve" text-anchor="start" x="591.35" y="-485.95" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="610.24,-472.75 610.24,-505.55 764.82,-505.55 764.82,-472.75 610.24,-472.75"/>
<text xml:space="preserve" text-anchor="start" x="613.24" y="-483.55" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取具名 HTML/XML 视图</text>
</g>
<!-- logic&#45;&gt;preview -->
<g id="edge2" class="edge">
<title>logic&#45;&gt;preview</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M496.69,-337.87C608.01,-318.89 739.21,-296.53 850.8,-277.52"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="850.92,-280.16 857.87,-276.31 850.04,-274.98 850.92,-280.16"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="559.89,-327.75 559.89,-360.55 583.89,-360.55 583.89,-327.75 559.89,-327.75"/>
<text xml:space="preserve" text-anchor="start" x="568" y="-340.95" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="586.89,-327.75 586.89,-360.55 788.17,-360.55 788.17,-327.75 586.89,-327.75"/>
<text xml:space="preserve" text-anchor="start" x="589.89" y="-338.55" font-family="Arial" font-size="14.00" fill="#c9c9c9">交付结构化 Canvas 与明确渲染输入</text>
</g>
<!-- preview&#45;&gt;entities -->
<g id="edge3" class="edge">
<title>preview&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1341.77,-274.19C1453.57,-292.49 1587.47,-314.4 1704.35,-333.53"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1703.71,-336.08 1711.54,-334.7 1704.56,-330.9 1703.71,-336.08"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1463.79,-327.75 1463.79,-360.55 1487.79,-360.55 1487.79,-327.75 1463.79,-327.75"/>
<text xml:space="preserve" text-anchor="start" x="1471.89" y="-340.95" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1490.79,-327.75 1490.79,-360.55 1601.81,-360.55 1601.81,-327.75 1490.79,-327.75"/>
<text xml:space="preserve" text-anchor="start" x="1493.79" y="-338.55" font-family="Arial" font-size="14.00" fill="#c9c9c9">按实际基准读取资源</text>
</g>
<!-- preview&#45;&gt;renderer -->
<g id="edge4" class="edge">
<title>preview&#45;&gt;renderer</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1341.77,-195.81C1453.94,-177.45 1588.37,-155.45 1705.52,-136.28"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1705.75,-138.9 1712.73,-135.1 1704.9,-133.72 1705.75,-138.9"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1414.39,-186.96 1414.39,-219.76 1438.39,-219.76 1438.39,-186.96 1414.39,-186.96"/>
<text xml:space="preserve" text-anchor="start" x="1422.5" y="-200.16" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1441.39,-186.96 1441.39,-219.76 1651.2,-219.76 1651.2,-186.96 1441.39,-186.96"/>
<text xml:space="preserve" text-anchor="start" x="1444.39" y="-197.76" font-family="Arial" font-size="14.00" fill="#c9c9c9">进程内 CPU 渲染并返回 PNG 与诊断</text>
</g>
</g>
</svg>
`;case`source_refresh`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3542pt" height="1308pt"
 viewBox="0.00 0.00 3542.00 1308.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1293.05)">
<!-- logic -->
<g id="node1" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="496.89,-609 0,-609 0,-429 496.89,-429 496.89,-609"/>
<text xml:space="preserve" text-anchor="start" x="158.43" y="-540" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 组合根与受控入口</text>
<text xml:space="preserve" text-anchor="start" x="70.04" y="-517" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-499" font-family="Arial" font-size="15.00" fill="#bfdbfe">共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由</text>
<text xml:space="preserve" text-anchor="start" x="130.92" y="-481" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 主动分派，工程状态经实体层读取。</text>
</g>
<!-- files -->
<g id="node2" class="node">
<title>files</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1737.88,-1278 1122.65,-1278 1122.65,-1098 1737.88,-1098 1737.88,-1278"/>
<text xml:space="preserve" text-anchor="start" x="1338.58" y="-1218" font-family="Arial" font-size="20.00" fill="#eff6ff">第一层：文件管理与监听</text>
<text xml:space="preserve" text-anchor="start" x="1142.71" y="-1195" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有唯一工程根并提供原始字节、实际元数据、目录枚举及四类文件变更原语；实体层唯一编排工程业务</text>
<text xml:space="preserve" text-anchor="start" x="1222.29" y="-1177" font-family="Arial" font-size="15.00" fill="#bfdbfe">IO。仅有一份工作区 Effect Cache 管理有界字节内容，键为含 revision</text>
<text xml:space="preserve" text-anchor="start" x="1228.95" y="-1159" font-family="Arial" font-size="15.00" fill="#bfdbfe">的 FileMetadata；Chokidar 提供实际变化目录批次；Host 在工作区</text>
<text xml:space="preserve" text-anchor="start" x="1238.13" y="-1141" font-family="Arial" font-size="15.00" fill="#bfdbfe">Scope 内装配并单一消费监听，文件层不解析实体或驱动上层业务。</text>
</g>
<!-- entities -->
<g id="node3" class="node">
<title>entities</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1705.39,-729 1155.13,-729 1155.13,-549 1705.39,-549 1705.39,-729"/>
<text xml:space="preserve" text-anchor="start" x="1363.58" y="-678" font-family="Arial" font-size="20.00" fill="#eff6ff">第二层：工程实体</text>
<text xml:space="preserve" text-anchor="start" x="1235.23" y="-655" font-family="Arial" font-size="15.00" fill="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID</text>
<text xml:space="preserve" text-anchor="start" x="1225.22" y="-637" font-family="Arial" font-size="15.00" fill="#bfdbfe">和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity</text>
<text xml:space="preserve" text-anchor="start" x="1175.19" y="-619" font-family="Arial" font-size="15.00" fill="#bfdbfe">是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity</text>
<text xml:space="preserve" text-anchor="start" x="1294.82" y="-601" font-family="Arial" font-size="15.00" fill="#bfdbfe">与 ToolkitEntity 直接继承，TS/HTML 视图经</text>
<text xml:space="preserve" text-anchor="start" x="1389.42" y="-583" font-family="Arial" font-size="15.00" fill="#bfdbfe">ToolkitEntity</text>
</g>
<!-- view_service -->
<g id="node4" class="node">
<title>view_service</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2677.15,-592 2176.93,-592 2176.93,-412 2677.15,-412 2677.15,-592"/>
<text xml:space="preserve" text-anchor="start" x="2335.36" y="-532" font-family="Arial" font-size="20.00" fill="#eff6ff">第三层：视图关联与交付</text>
<text xml:space="preserve" text-anchor="start" x="2196.99" y="-509" font-family="Arial" font-size="15.00" fill="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context</text>
<text xml:space="preserve" text-anchor="start" x="2262.43" y="-491" font-family="Arial" font-size="15.00" fill="#bfdbfe">与基准，经共享转换交付视图。files 在启动时对照已有 TS</text>
<text xml:space="preserve" text-anchor="start" x="2212.42" y="-473" font-family="Arial" font-size="15.00" fill="#bfdbfe">产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory</text>
<text xml:space="preserve" text-anchor="start" x="2277.01" y="-455" font-family="Arial" font-size="15.00" fill="#bfdbfe">按需读取。缓存归转换服务，源数据与派生数据隔离。</text>
</g>
<!-- ts -->
<g id="node5" class="node">
<title>ts</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3509.78,-737 2989.56,-737 2989.56,-557 3509.78,-557 3509.78,-737"/>
<text xml:space="preserve" text-anchor="start" x="3156.32" y="-677" font-family="Arial" font-size="20.00" fill="#eff6ff">零件与 TS 视图双向转换</text>
<text xml:space="preserve" text-anchor="start" x="3095.46" y="-654" font-family="Arial" font-size="15.00" fill="#bfdbfe">内部零件实体与 TS 视图双向转换，消费完整 Context</text>
<text xml:space="preserve" text-anchor="start" x="3009.61" y="-636" font-family="Arial" font-size="15.00" fill="#bfdbfe">和显式语义依据，以同次打印状态交付正文、位置映射与独立索引声明。共享 Canvas</text>
<text xml:space="preserve" text-anchor="start" x="3063.79" y="-618" font-family="Arial" font-size="15.00" fill="#bfdbfe">服务完成内联双向转换。工作区 Scope 按零件路径持有官方 AST</text>
<text xml:space="preserve" text-anchor="start" x="3118.39" y="-600" font-family="Arial" font-size="15.00" fill="#bfdbfe">与片段状态，视图层统一驱动更新、删除与释放</text>
</g>
<!-- html -->
<g id="node6" class="node">
<title>html</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3512.28,-447 2987.06,-447 2987.06,-267 3512.28,-267 3512.28,-447"/>
<text xml:space="preserve" text-anchor="start" x="3102.41" y="-396" font-family="Arial" font-size="20.00" fill="#eff6ff">独立 Canvas 与 HTML 视图双向转换</text>
<text xml:space="preserve" text-anchor="start" x="3067.52" y="-373" font-family="Arial" font-size="15.00" fill="#bfdbfe">工作区 Layer 取得共享 CanvasConversion，无状态组合独立</text>
<text xml:space="preserve" text-anchor="start" x="3007.12" y="-355" font-family="Arial" font-size="15.00" fill="#bfdbfe">Canvas 实体与视图相对路径，复用既有片段转换及固定文档壳交付完整 HTML/XML</text>
<text xml:space="preserve" text-anchor="start" x="3054.63" y="-337" font-family="Arial" font-size="15.00" fill="#bfdbfe">视图；反向读取当前文本并保持原实体身份、来源及完整基准。Views</text>
<text xml:space="preserve" text-anchor="start" x="3030.87" y="-319" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一调度交付与持久化；缓存、资源读取和 Scope 由共享服务拥有，PNG 由</text>
<text xml:space="preserve" text-anchor="start" x="3156.3" y="-301" font-family="Arial" font-size="15.00" fill="#bfdbfe">Preview/Renderer 独立交付。</text>
</g>
<!-- preview -->
<g id="node7" class="node">
<title>preview</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1670.78,-180 1189.75,-180 1189.75,0 1670.78,0 1670.78,-180"/>
<text xml:space="preserve" text-anchor="start" x="1360.24" y="-111" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas 预览业务</text>
<text xml:space="preserve" text-anchor="start" x="1209.81" y="-88" font-family="Arial" font-size="15.00" fill="#bfdbfe">接收具名 HTML 视图、viewport、固定字体与显式时间及组合根注入的 CPU</text>
<text xml:space="preserve" text-anchor="start" x="1227.3" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">后端；只读实体资源与调色板，调用唯一 renderer，交付源身份、PNG</text>
<text xml:space="preserve" text-anchor="start" x="1211.47" y="-52" font-family="Arial" font-size="15.00" fill="#bfdbfe">结果和完整读取基准。工作区独立拥有预览缓存，不参与视图刷新或文件写出。</text>
</g>
<!-- logic&#45;&gt;files -->
<g id="edge1" class="edge">
<title>logic&#45;&gt;files</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M277.12,-608.83C318.2,-726.11 407.01,-928.59 556.89,-1032 718.32,-1143.36 935.26,-1182.51 1112.42,-1193.74"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1112.02,-1196.34 1119.67,-1194.17 1112.34,-1191.1 1112.02,-1196.34"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="727.53,-1191.62 727.53,-1224.42 751.53,-1224.42 751.53,-1191.62 727.53,-1191.62"/>
<text xml:space="preserve" text-anchor="start" x="735.64" y="-1204.82" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="754.53,-1191.62 754.53,-1224.42 892.01,-1224.42 892.01,-1191.62 754.53,-1191.62"/>
<text xml:space="preserve" text-anchor="start" x="757.53" y="-1202.42" font-family="Arial" font-size="14.00" fill="#c9c9c9">take：取得精确变化路径</text>
</g>
<!-- logic&#45;&gt;entities -->
<g id="edge2" class="edge">
<title>logic&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M496.78,-544.16C685.98,-563.4 947.13,-589.96 1144.95,-610.08"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1144.47,-612.67 1152.19,-610.82 1145,-607.45 1144.47,-612.67"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="559.89,-603.19 559.89,-635.99 583.89,-635.99 583.89,-603.19 559.89,-603.19"/>
<text xml:space="preserve" text-anchor="start" x="568" y="-616.39" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="586.89,-603.19 586.89,-635.99 1059.65,-635.99 1059.65,-603.19 586.89,-603.19"/>
<text xml:space="preserve" text-anchor="start" x="589.89" y="-613.99" font-family="Arial" font-size="14.00" fill="#c9c9c9">批次刷新：单次许可内分类、重读并取得同次完整语义基准，交付派生路径及更新删除标识</text>
</g>
<!-- logic&#45;&gt;view_service -->
<g id="edge3" class="edge">
<title>logic&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M418.77,-608.89C462.87,-629.81 510.93,-650.47 556.89,-666 1056.64,-834.84 1217.67,-871.36 1737.88,-784 1923.34,-752.86 2120.53,-665.86 2256.06,-596.66"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2257.14,-599.05 2262.62,-593.3 2254.74,-594.38 2257.14,-599.05"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1240.28,-832.83 1240.28,-865.63 1264.28,-865.63 1264.28,-832.83 1240.28,-832.83"/>
<text xml:space="preserve" text-anchor="start" x="1248.39" y="-846.03" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1267.28,-832.83 1267.28,-865.63 1620.25,-865.63 1620.25,-832.83 1267.28,-832.83"/>
<text xml:space="preserve" text-anchor="start" x="1270.28" y="-843.63" font-family="Arial" font-size="14.00" fill="#c9c9c9">refresh：交付实际变化、基准和展示依赖，取得受影响视图及展示</text>
</g>
<!-- logic&#45;&gt;view_service -->
<g id="edge8" class="edge">
<title>logic&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M496.66,-496.11C671.36,-481.12 911.13,-462.92 1122.65,-455.2 1395.9,-445.23 1464.6,-445.92 1737.88,-455.2 1879.74,-460.02 2037.78,-470.41 2166.59,-480.18"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2166.3,-482.79 2173.97,-480.74 2166.7,-477.55 2166.3,-482.79"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1263.62,-458.2 1263.62,-491 1287.62,-491 1287.62,-458.2 1263.62,-458.2"/>
<text xml:space="preserve" text-anchor="start" x="1271.73" y="-471.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">7</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1290.62,-458.2 1290.62,-491 1596.91,-491 1596.91,-458.2 1290.62,-458.2"/>
<text xml:space="preserve" text-anchor="start" x="1293.62" y="-469" font-family="Arial" font-size="14.00" fill="#c9c9c9">files Canvas：交回 PNG 与依赖，装配 HTML 展示壳</text>
</g>
<!-- logic&#45;&gt;preview -->
<g id="edge7" class="edge">
<title>logic&#45;&gt;preview</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M337.4,-429.08C394.99,-375.35 474.61,-310.22 556.89,-271.4 764.48,-173.48 837.95,-213.79 1062.65,-167 1100.58,-159.1 1140.7,-150.71 1179.95,-142.48"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1180.41,-145.07 1187.21,-140.96 1179.33,-139.93 1180.41,-145.07"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="615.51,-274.4 615.51,-314 639.51,-314 639.51,-274.4 615.51,-274.4"/>
<text xml:space="preserve" text-anchor="start" x="623.61" y="-291" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">6</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="642.51,-274.4 642.51,-314 1004.04,-314 1004.04,-274.4 642.51,-274.4"/>
<text xml:space="preserve" text-anchor="start" x="645.51" y="-297" font-family="Arial" font-size="14.00" fill="#c9c9c9">files Canvas：以固定视口、字体和时间渲染同次视图，取得 PNG</text>
<text xml:space="preserve" text-anchor="start" x="794.1" y="-280.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">与实际依赖</text>
</g>
<!-- logic&#45;&gt;preview -->
<g id="edge10" class="edge">
<title>logic&#45;&gt;preview</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M285.75,-429.34C331.97,-328.67 422.32,-170.34 556.89,-101.2 748.78,-2.61 997.19,-10.26 1179.83,-36.45"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1179.32,-39.03 1187.12,-37.51 1180.08,-33.83 1179.32,-39.03"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="626.02,-104.2 626.02,-137 650.02,-137 650.02,-104.2 626.02,-104.2"/>
<text xml:space="preserve" text-anchor="start" x="634.13" y="-117.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">9</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="653.02,-104.2 653.02,-137 993.52,-137 993.52,-104.2 653.02,-104.2"/>
<text xml:space="preserve" text-anchor="start" x="656.02" y="-115" font-family="Arial" font-size="14.00" fill="#c9c9c9">按实际影响刷新已打开的展示；memory 仅按展示请求生成视图</text>
</g>
<!-- entities&#45;&gt;view_service -->
<g id="edge4" class="edge">
<title>entities&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1715.07,-599.92C1860.84,-579.84 2036.83,-555.6 2177.24,-536.26"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1715.14,-597.26 1708.06,-600.88 1715.85,-602.46 1715.14,-597.26"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1876.72,-589.8 1876.72,-622.6 1900.72,-622.6 1900.72,-589.8 1876.72,-589.8"/>
<text xml:space="preserve" text-anchor="start" x="1884.83" y="-603" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1903.72,-589.8 1903.72,-622.6 2038.08,-622.6 2038.08,-589.8 1903.72,-589.8"/>
<text xml:space="preserve" text-anchor="start" x="1906.72" y="-600.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取格式实体与实际资源</text>
</g>
<!-- entities&#45;&gt;view_service -->
<g id="edge9" class="edge">
<title>entities&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1608.8,-544.78C1667.35,-518.47 1733.89,-493.46 1797.88,-480.2 1921.16,-454.65 2060.9,-456.56 2177.24,-466.36"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1607.97,-542.27 1602.23,-547.76 1610.14,-547.05 1607.97,-542.27"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1800.88,-483.2 1800.88,-516 1824.88,-516 1824.88,-483.2 1800.88,-483.2"/>
<text xml:space="preserve" text-anchor="start" x="1808.98" y="-496.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">8</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1827.88,-483.2 1827.88,-516 2113.93,-516 2113.93,-483.2 1827.88,-483.2"/>
<text xml:space="preserve" text-anchor="start" x="1830.88" y="-494" font-family="Arial" font-size="14.00" fill="#c9c9c9">files：发布或删除派生内容；TS 正文与索引同批交付</text>
</g>
<!-- view_service&#45;&gt;ts -->
<g id="edge5" class="edge">
<title>view_service&#45;&gt;ts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2677.04,-546C2772.59,-562.88 2882.01,-582.21 2979.38,-599.42"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2978.85,-601.99 2986.69,-600.71 2979.76,-596.82 2978.85,-601.99"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2750.26,-590.49 2750.26,-623.29 2774.26,-623.29 2774.26,-590.49 2750.26,-590.49"/>
<text xml:space="preserve" text-anchor="start" x="2758.37" y="-603.69" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2777.26,-590.49 2777.26,-623.29 2913.95,-623.29 2913.95,-590.49 2777.26,-590.49"/>
<text xml:space="preserve" text-anchor="start" x="2780.26" y="-601.29" font-family="Arial" font-size="14.00" fill="#c9c9c9">更新或删除 TS 派生结果</text>
</g>
<!-- view_service&#45;&gt;html -->
<g id="edge6" class="edge">
<title>view_service&#45;&gt;html</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2677.04,-458C2771.79,-441.26 2880.19,-422.11 2976.94,-405.01"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2977.26,-407.62 2984.19,-403.73 2976.34,-402.45 2977.26,-407.62"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2740.15,-449.75 2740.15,-482.55 2764.15,-482.55 2764.15,-449.75 2740.15,-449.75"/>
<text xml:space="preserve" text-anchor="start" x="2748.26" y="-462.95" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2767.15,-449.75 2767.15,-482.55 2924.06,-482.55 2924.06,-449.75 2767.15,-449.75"/>
<text xml:space="preserve" text-anchor="start" x="2770.15" y="-460.55" font-family="Arial" font-size="14.00" fill="#c9c9c9">更新或删除 HTML 派生结果</text>
</g>
</g>
</svg>
`;case`commit_refresh`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3447pt" height="509pt"
 viewBox="0.00 0.00 3447.00 509.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 494.05)">
<!-- logic -->
<g id="node1" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="496.89,-334 0,-334 0,-154 496.89,-154 496.89,-334"/>
<text xml:space="preserve" text-anchor="start" x="158.43" y="-265" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 组合根与受控入口</text>
<text xml:space="preserve" text-anchor="start" x="70.04" y="-242" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-224" font-family="Arial" font-size="15.00" fill="#bfdbfe">共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由</text>
<text xml:space="preserve" text-anchor="start" x="130.92" y="-206" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 主动分派，工程状态经实体层读取。</text>
</g>
<!-- editing -->
<g id="node2" class="node">
<title>editing</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1529.54,-479 982.62,-479 982.62,-299 1529.54,-299 1529.54,-479"/>
<text xml:space="preserve" text-anchor="start" x="1222.74" y="-419" font-family="Arial" font-size="20.00" fill="#eff6ff">编辑业务</text>
<text xml:space="preserve" text-anchor="start" x="1002.68" y="-396" font-family="Arial" font-size="15.00" fill="#bfdbfe">读取视图原文或快速重构意图与完整基准，按输入反向转换或读取结构化语义，以 Change</text>
<text xml:space="preserve" text-anchor="start" x="1126.02" y="-378" font-family="Arial" font-size="15.00" fill="#bfdbfe">Plan 形成统一 EntityChange/Schematics</text>
<text xml:space="preserve" text-anchor="start" x="1017.28" y="-360" font-family="Arial" font-size="15.00" fill="#bfdbfe">候选，校验后经实体提交。提交后实体重读实际文件，由 Host 主动调用 Views。TS</text>
<text xml:space="preserve" text-anchor="start" x="1074.79" y="-342" font-family="Arial" font-size="15.00" fill="#bfdbfe">编辑已接通原文与基准核对、反向转换、候选分析、提交及刷新。</text>
</g>
<!-- entities -->
<g id="node3" class="node">
<title>entities</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2448.84,-479 1898.58,-479 1898.58,-299 2448.84,-299 2448.84,-479"/>
<text xml:space="preserve" text-anchor="start" x="2107.03" y="-428" font-family="Arial" font-size="20.00" fill="#eff6ff">第二层：工程实体</text>
<text xml:space="preserve" text-anchor="start" x="1978.68" y="-405" font-family="Arial" font-size="15.00" fill="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID</text>
<text xml:space="preserve" text-anchor="start" x="1968.66" y="-387" font-family="Arial" font-size="15.00" fill="#bfdbfe">和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity</text>
<text xml:space="preserve" text-anchor="start" x="1918.63" y="-369" font-family="Arial" font-size="15.00" fill="#bfdbfe">是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity</text>
<text xml:space="preserve" text-anchor="start" x="2038.26" y="-351" font-family="Arial" font-size="15.00" fill="#bfdbfe">与 ToolkitEntity 直接继承，TS/HTML 视图经</text>
<text xml:space="preserve" text-anchor="start" x="2132.86" y="-333" font-family="Arial" font-size="15.00" fill="#bfdbfe">ToolkitEntity</text>
</g>
<!-- files -->
<g id="node4" class="node">
<title>files</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3416.76,-479 2801.54,-479 2801.54,-299 3416.76,-299 3416.76,-479"/>
<text xml:space="preserve" text-anchor="start" x="3017.47" y="-419" font-family="Arial" font-size="20.00" fill="#eff6ff">第一层：文件管理与监听</text>
<text xml:space="preserve" text-anchor="start" x="2821.59" y="-396" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有唯一工程根并提供原始字节、实际元数据、目录枚举及四类文件变更原语；实体层唯一编排工程业务</text>
<text xml:space="preserve" text-anchor="start" x="2901.18" y="-378" font-family="Arial" font-size="15.00" fill="#bfdbfe">IO。仅有一份工作区 Effect Cache 管理有界字节内容，键为含 revision</text>
<text xml:space="preserve" text-anchor="start" x="2907.84" y="-360" font-family="Arial" font-size="15.00" fill="#bfdbfe">的 FileMetadata；Chokidar 提供实际变化目录批次；Host 在工作区</text>
<text xml:space="preserve" text-anchor="start" x="2917.02" y="-342" font-family="Arial" font-size="15.00" fill="#bfdbfe">Scope 内装配并单一消费监听，文件层不解析实体或驱动上层业务。</text>
</g>
<!-- view_service -->
<g id="node5" class="node">
<title>view_service</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1506.19,-180 1005.97,-180 1005.97,0 1506.19,0 1506.19,-180"/>
<text xml:space="preserve" text-anchor="start" x="1164.4" y="-120" font-family="Arial" font-size="20.00" fill="#eff6ff">第三层：视图关联与交付</text>
<text xml:space="preserve" text-anchor="start" x="1026.03" y="-97" font-family="Arial" font-size="15.00" fill="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context</text>
<text xml:space="preserve" text-anchor="start" x="1091.46" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">与基准，经共享转换交付视图。files 在启动时对照已有 TS</text>
<text xml:space="preserve" text-anchor="start" x="1041.46" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory</text>
<text xml:space="preserve" text-anchor="start" x="1106.05" y="-43" font-family="Arial" font-size="15.00" fill="#bfdbfe">按需读取。缓存归转换服务，源数据与派生数据隔离。</text>
</g>
<!-- logic&#45;&gt;editing -->
<g id="edge1" class="edge">
<title>logic&#45;&gt;editing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M496.74,-279.66C640.71,-300.42 822.75,-326.66 972.38,-348.24"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="971.85,-350.81 979.65,-349.29 972.6,-345.62 971.85,-350.81"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="653.25,-340.96 653.25,-373.76 677.25,-373.76 677.25,-340.96 653.25,-340.96"/>
<text xml:space="preserve" text-anchor="start" x="661.35" y="-354.16" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="680.25,-340.96 680.25,-373.76 826.27,-373.76 826.27,-340.96 680.25,-340.96"/>
<text xml:space="preserve" text-anchor="start" x="683.25" y="-351.76" font-family="Arial" font-size="14.00" fill="#c9c9c9">提交明确候选与原读取基准</text>
</g>
<!-- logic&#45;&gt;editing -->
<g id="edge5" class="edge">
<title>logic&#45;&gt;editing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M506.92,-206.33C633.65,-195.46 787.79,-193.79 922.62,-225.2 986.86,-240.16 1052.95,-269.4 1109.12,-299.09"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="506.94,-203.69 499.7,-206.96 507.41,-208.92 506.94,-203.69"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="594.9,-228.2 594.9,-261 618.9,-261 618.9,-228.2 594.9,-228.2"/>
<text xml:space="preserve" text-anchor="start" x="603.01" y="-241.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="621.9,-228.2 621.9,-261 884.62,-261 884.62,-228.2 621.9,-228.2"/>
<text xml:space="preserve" text-anchor="start" x="624.9" y="-239" font-family="Arial" font-size="14.00" fill="#c9c9c9">交付实际变化与错误；重读失败时不生成变化集合</text>
</g>
<!-- logic&#45;&gt;view_service -->
<g id="edge6" class="edge">
<title>logic&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M476.55,-154.09C503.32,-145.9 530.5,-138.66 556.89,-133.2 700.19,-103.58 863.26,-92.27 995.74,-88.6"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="995.58,-91.23 1003.01,-88.41 995.44,-85.98 995.58,-91.23"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="559.89,-136.2 559.89,-169 583.89,-169 583.89,-136.2 559.89,-136.2"/>
<text xml:space="preserve" text-anchor="start" x="568" y="-149.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="586.89,-136.2 586.89,-169 919.62,-169 919.62,-136.2 586.89,-136.2"/>
<text xml:space="preserve" text-anchor="start" x="589.89" y="-147" font-family="Arial" font-size="14.00" fill="#c9c9c9">重读成功时按实际变化刷新，包括写入失败或请求中断后的收尾</text>
</g>
<!-- editing&#45;&gt;entities -->
<g id="edge2" class="edge">
<title>editing&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1529.32,-389C1642.53,-389 1773.98,-389 1888.43,-389"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1888.22,-391.63 1895.72,-389 1888.22,-386.38 1888.22,-391.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1628.33,-392 1628.33,-424.8 1652.33,-424.8 1652.33,-392 1628.33,-392"/>
<text xml:space="preserve" text-anchor="start" x="1636.43" y="-405.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1655.33,-392 1655.33,-424.8 1799.79,-424.8 1799.79,-392 1655.33,-392"/>
<text xml:space="preserve" text-anchor="start" x="1658.33" y="-402.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">commit：核对基准并提交</text>
</g>
<!-- editing&#45;&gt;entities -->
<g id="edge4" class="edge">
<title>editing&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1539.45,-329.21C1556.35,-326.85 1573.14,-324.81 1589.54,-323.2 1699.69,-312.4 1728.41,-312.46 1838.58,-323.2 1858.29,-325.12 1878.56,-327.67 1898.92,-330.64"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1539.54,-326.55 1532.49,-330.21 1540.28,-331.75 1539.54,-326.55"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1592.54,-326.2 1592.54,-359 1616.54,-359 1616.54,-326.2 1592.54,-326.2"/>
<text xml:space="preserve" text-anchor="start" x="1600.64" y="-339.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1619.54,-326.2 1619.54,-359 1835.58,-359 1835.58,-326.2 1619.54,-326.2"/>
<text xml:space="preserve" text-anchor="start" x="1622.54" y="-337" font-family="Arial" font-size="14.00" fill="#c9c9c9">交付同次实际重读结果及写入或重读错误</text>
</g>
<!-- entities&#45;&gt;files -->
<g id="edge3" class="edge">
<title>entities&#45;&gt;files</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2448.78,-389C2556.23,-389 2680.21,-389 2791.46,-389"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2791.32,-391.63 2798.82,-389 2791.32,-386.38 2791.32,-391.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2511.84,-392 2511.84,-424.8 2535.84,-424.8 2535.84,-392 2511.84,-392"/>
<text xml:space="preserve" text-anchor="start" x="2519.94" y="-405.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2538.84,-392 2538.84,-424.8 2738.54,-424.8 2738.54,-392 2538.84,-392"/>
<text xml:space="preserve" text-anchor="start" x="2541.84" y="-402.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">实际 IO；成功或失败均重读磁盘事实</text>
</g>
</g>
</svg>
`;case`refactor_prepare`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3011pt" height="799pt"
 viewBox="0.00 0.00 3011.00 799.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 784.05)">
<!-- logic -->
<g id="node1" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="496.89,-547 0,-547 0,-367 496.89,-367 496.89,-547"/>
<text xml:space="preserve" text-anchor="start" x="158.43" y="-478" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 组合根与受控入口</text>
<text xml:space="preserve" text-anchor="start" x="70.04" y="-455" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-437" font-family="Arial" font-size="15.00" fill="#bfdbfe">共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由</text>
<text xml:space="preserve" text-anchor="start" x="130.92" y="-419" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 主动分派，工程状态经实体层读取。</text>
</g>
<!-- editing -->
<g id="node2" class="node">
<title>editing</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1355.29,-547 808.38,-547 808.38,-367 1355.29,-367 1355.29,-547"/>
<text xml:space="preserve" text-anchor="start" x="1048.49" y="-487" font-family="Arial" font-size="20.00" fill="#eff6ff">编辑业务</text>
<text xml:space="preserve" text-anchor="start" x="828.43" y="-464" font-family="Arial" font-size="15.00" fill="#bfdbfe">读取视图原文或快速重构意图与完整基准，按输入反向转换或读取结构化语义，以 Change</text>
<text xml:space="preserve" text-anchor="start" x="951.77" y="-446" font-family="Arial" font-size="15.00" fill="#bfdbfe">Plan 形成统一 EntityChange/Schematics</text>
<text xml:space="preserve" text-anchor="start" x="843.03" y="-428" font-family="Arial" font-size="15.00" fill="#bfdbfe">候选，校验后经实体提交。提交后实体重读实际文件，由 Host 主动调用 Views。TS</text>
<text xml:space="preserve" text-anchor="start" x="900.55" y="-410" font-family="Arial" font-size="15.00" fill="#bfdbfe">编辑已接通原文与基准核对、反向转换、候选分析、提交及刷新。</text>
</g>
<!-- entities -->
<g id="node3" class="node">
<title>entities</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2706.75,-769 2156.49,-769 2156.49,-589 2706.75,-589 2706.75,-769"/>
<text xml:space="preserve" text-anchor="start" x="2364.94" y="-718" font-family="Arial" font-size="20.00" fill="#eff6ff">第二层：工程实体</text>
<text xml:space="preserve" text-anchor="start" x="2236.59" y="-695" font-family="Arial" font-size="15.00" fill="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID</text>
<text xml:space="preserve" text-anchor="start" x="2226.58" y="-677" font-family="Arial" font-size="15.00" fill="#bfdbfe">和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity</text>
<text xml:space="preserve" text-anchor="start" x="2176.55" y="-659" font-family="Arial" font-size="15.00" fill="#bfdbfe">是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity</text>
<text xml:space="preserve" text-anchor="start" x="2296.18" y="-641" font-family="Arial" font-size="15.00" fill="#bfdbfe">与 ToolkitEntity 直接继承，TS/HTML 视图经</text>
<text xml:space="preserve" text-anchor="start" x="2390.78" y="-623" font-family="Arial" font-size="15.00" fill="#bfdbfe">ToolkitEntity</text>
</g>
<!-- change_plan -->
<g id="node4" class="node">
<title>change_plan</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2980.96,-470 1882.29,-470 1882.29,-290 2980.96,-290 2980.96,-470"/>
<text xml:space="preserve" text-anchor="start" x="2373.28" y="-419" font-family="Arial" font-size="20.00" fill="#eff6ff">变更计划纯计算</text>
<text xml:space="preserve" text-anchor="start" x="2329.1" y="-396" font-family="Arial" font-size="15.00" fill="#bfdbfe">视图编辑、重命名、脚本与 Canvas</text>
<text xml:space="preserve" text-anchor="start" x="1902.34" y="-378" font-family="Arial" font-size="15.00" fill="#bfdbfe">导入导出的无状态纯计算计划。单次同步调用消费同次逻辑快照、完整读取基准、原分析及具名格式编辑、重构意图或实体操作请求，输出既有强类型操作集合、诊断和实际依赖基准。Editing</text>
<text xml:space="preserve" text-anchor="start" x="2322.01" y="-360" font-family="Arial" font-size="15.00" fill="#bfdbfe">调用 Entities 物化内存候选，Entities</text>
<text xml:space="preserve" text-anchor="start" x="2308.67" y="-342" font-family="Arial" font-size="15.00" fill="#bfdbfe">从候选及未改变依赖准备语义输入，Editing</text>
<text xml:space="preserve" text-anchor="start" x="2181.99" y="-324" font-family="Arial" font-size="15.00" fill="#bfdbfe">调用既有纯分析校验候选的受影响绑定后交付；候选不替换工作区快照或写工程。Entities</text>
</g>
<!-- logic_1 -->
<g id="node5" class="node">
<title>logic_1</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2795.5,-180 2067.75,-180 2067.75,0 2795.5,0 2795.5,-180"/>
<text xml:space="preserve" text-anchor="start" x="2389.95" y="-111" font-family="Arial" font-size="20.00" fill="#eff6ff">纯分析计算</text>
<text xml:space="preserve" text-anchor="start" x="2338.26" y="-88" font-family="Arial" font-size="15.00" fill="#bfdbfe">消费实体快照、第一层 LocalAst</text>
<text xml:space="preserve" text-anchor="start" x="2087.81" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">及显式平台核心类型、方法签名和回调规则，生成零件级符号表、调用边与未解析诊断；平台数据由实体读取时从宿主提供的</text>
<text xml:space="preserve" text-anchor="start" x="2314.1" y="-52" font-family="Arial" font-size="15.00" fill="#bfdbfe">SDK 文档准备，不读取文件、不持有状态</text>
</g>
<!-- logic&#45;&gt;editing -->
<g id="edge1" class="edge">
<title>logic&#45;&gt;editing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M496.64,-457C591.41,-457 700.24,-457 798.09,-457"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="797.91,-459.63 805.41,-457 797.91,-454.38 797.91,-459.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="559.89,-460 559.89,-492.8 583.89,-492.8 583.89,-460 559.89,-460"/>
<text xml:space="preserve" text-anchor="start" x="568" y="-473.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="586.89,-460 586.89,-492.8 745.38,-492.8 745.38,-460 586.89,-460"/>
<text xml:space="preserve" text-anchor="start" x="589.89" y="-470.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">refactor：目标与原读取基准</text>
</g>
<!-- editing&#45;&gt;entities -->
<g id="edge2" class="edge">
<title>editing&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1316.48,-546.92C1349.31,-557.29 1382.9,-566.73 1415.29,-574 1658.56,-628.58 1941.09,-654.88 2146.26,-667.5"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2145.92,-670.11 2153.57,-667.95 2146.24,-664.87 2145.92,-670.11"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1508.94,-640.34 1508.94,-673.14 1532.94,-673.14 1532.94,-640.34 1508.94,-640.34"/>
<text xml:space="preserve" text-anchor="start" x="1517.04" y="-653.54" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1535.94,-640.34 1535.94,-673.14 1728.64,-673.14 1728.64,-640.34 1535.94,-640.34"/>
<text xml:space="preserve" text-anchor="start" x="1538.94" y="-651.14" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取目标、关联实体与完整语义基准</text>
</g>
<!-- editing&#45;&gt;entities -->
<g id="edge4" class="edge">
<title>editing&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1354.86,-462.54C1495.27,-468.75 1668.86,-481.64 1822.29,-508.2 1822.85,-508.3 1988.46,-554.8 2146.71,-599.25"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2145.8,-601.72 2153.73,-601.22 2147.22,-596.66 2145.8,-601.72"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1418.29,-511.2 1418.29,-544 1442.29,-544 1442.29,-511.2 1418.29,-511.2"/>
<text xml:space="preserve" text-anchor="start" x="1426.39" y="-524.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1445.29,-511.2 1445.29,-544 1819.29,-544 1819.29,-511.2 1445.29,-511.2"/>
<text xml:space="preserve" text-anchor="start" x="1448.29" y="-522" font-family="Arial" font-size="14.00" fill="#c9c9c9">物化统一 EntityChange，从候选及未改变依赖准备语义输入，零写入</text>
</g>
<!-- editing&#45;&gt;change_plan -->
<g id="edge3" class="edge">
<title>editing&#45;&gt;change_plan</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1354.92,-369.31C1375.2,-364.88 1395.48,-361.08 1415.29,-358.2 1562.61,-336.77 1723.2,-331.85 1872.29,-334.88"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1871.96,-337.5 1879.52,-335.03 1872.08,-332.25 1871.96,-337.5"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1462.61,-361.2 1462.61,-394 1486.61,-394 1486.61,-361.2 1462.61,-361.2"/>
<text xml:space="preserve" text-anchor="start" x="1470.72" y="-374.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1489.61,-361.2 1489.61,-394 1774.97,-394 1774.97,-361.2 1489.61,-361.2"/>
<text xml:space="preserve" text-anchor="start" x="1492.61" y="-372" font-family="Arial" font-size="14.00" fill="#c9c9c9">同次快照、分析与 RefactorChangePlanRequest</text>
</g>
<!-- editing&#45;&gt;logic_1 -->
<g id="edge5" class="edge">
<title>editing&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1216.45,-367.16C1275.21,-331.41 1346.42,-292.96 1415.29,-268.2 1621.28,-194.15 1862.21,-150.18 2057.66,-124.45"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2057.72,-127.09 2064.82,-123.52 2057.04,-121.88 2057.72,-127.09"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1466.93,-271.2 1466.93,-304 1490.93,-304 1490.93,-271.2 1466.93,-271.2"/>
<text xml:space="preserve" text-anchor="start" x="1475.04" y="-284.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1493.93,-271.2 1493.93,-304 1770.64,-304 1770.64,-271.2 1493.93,-271.2"/>
<text xml:space="preserve" text-anchor="start" x="1496.93" y="-282" font-family="Arial" font-size="14.00" fill="#c9c9c9">分析候选语义并校验受影响绑定，提交复用 commit</text>
</g>
</g>
</svg>
`;case`workspace_close`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1445pt" height="1080pt"
 viewBox="0.00 0.00 1445.00 1080.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1065.05)">
<!-- logic -->
<g id="node1" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="496.89,-615 0,-615 0,-435 496.89,-435 496.89,-615"/>
<text xml:space="preserve" text-anchor="start" x="158.43" y="-546" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 组合根与受控入口</text>
<text xml:space="preserve" text-anchor="start" x="70.04" y="-523" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-505" font-family="Arial" font-size="15.00" fill="#bfdbfe">共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由</text>
<text xml:space="preserve" text-anchor="start" x="130.92" y="-487" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 主动分派，工程状态经实体层读取。</text>
</g>
<!-- invocations -->
<g id="node2" class="node">
<title>invocations</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1384.63,-1050 830.25,-1050 830.25,-870 1384.63,-870 1384.63,-1050"/>
<text xml:space="preserve" text-anchor="start" x="1049.1" y="-981" font-family="Arial" font-size="20.00" fill="#eff6ff">调用记录与取消</text>
<text xml:space="preserve" text-anchor="start" x="910.31" y="-958" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 单侧提交具名开始和结束事件；本服务仅拥有同一工作区 Scope</text>
<text xml:space="preserve" text-anchor="start" x="850.31" y="-940" font-family="Arial" font-size="15.00" fill="#bfdbfe">的调用标识、时间、结果状态与诊断记录，主动交付只读记录。业务执行及取消归 Host 原生</text>
<text xml:space="preserve" text-anchor="start" x="886.14" y="-922" font-family="Arial" font-size="15.00" fill="#bfdbfe">Scope，记录不接收回调或完整请求响应，不建立第二执行器；关闭释放记录。</text>
</g>
<!-- view_service -->
<g id="node3" class="node">
<title>view_service</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1357.55,-760 857.33,-760 857.33,-580 1357.55,-580 1357.55,-760"/>
<text xml:space="preserve" text-anchor="start" x="1015.76" y="-700" font-family="Arial" font-size="20.00" fill="#eff6ff">第三层：视图关联与交付</text>
<text xml:space="preserve" text-anchor="start" x="877.39" y="-677" font-family="Arial" font-size="15.00" fill="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context</text>
<text xml:space="preserve" text-anchor="start" x="942.83" y="-659" font-family="Arial" font-size="15.00" fill="#bfdbfe">与基准，经共享转换交付视图。files 在启动时对照已有 TS</text>
<text xml:space="preserve" text-anchor="start" x="892.82" y="-641" font-family="Arial" font-size="15.00" fill="#bfdbfe">产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory</text>
<text xml:space="preserve" text-anchor="start" x="957.41" y="-623" font-family="Arial" font-size="15.00" fill="#bfdbfe">按需读取。缓存归转换服务，源数据与派生数据隔离。</text>
</g>
<!-- entities -->
<g id="node4" class="node">
<title>entities</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1382.57,-470 832.31,-470 832.31,-290 1382.57,-290 1382.57,-470"/>
<text xml:space="preserve" text-anchor="start" x="1040.76" y="-419" font-family="Arial" font-size="20.00" fill="#eff6ff">第二层：工程实体</text>
<text xml:space="preserve" text-anchor="start" x="912.41" y="-396" font-family="Arial" font-size="15.00" fill="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID</text>
<text xml:space="preserve" text-anchor="start" x="902.4" y="-378" font-family="Arial" font-size="15.00" fill="#bfdbfe">和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity</text>
<text xml:space="preserve" text-anchor="start" x="852.37" y="-360" font-family="Arial" font-size="15.00" fill="#bfdbfe">是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity</text>
<text xml:space="preserve" text-anchor="start" x="972" y="-342" font-family="Arial" font-size="15.00" fill="#bfdbfe">与 ToolkitEntity 直接继承，TS/HTML 视图经</text>
<text xml:space="preserve" text-anchor="start" x="1066.6" y="-324" font-family="Arial" font-size="15.00" fill="#bfdbfe">ToolkitEntity</text>
</g>
<!-- files -->
<g id="node5" class="node">
<title>files</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1415.06,-180 799.83,-180 799.83,0 1415.06,0 1415.06,-180"/>
<text xml:space="preserve" text-anchor="start" x="1015.76" y="-120" font-family="Arial" font-size="20.00" fill="#eff6ff">第一层：文件管理与监听</text>
<text xml:space="preserve" text-anchor="start" x="819.89" y="-97" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有唯一工程根并提供原始字节、实际元数据、目录枚举及四类文件变更原语；实体层唯一编排工程业务</text>
<text xml:space="preserve" text-anchor="start" x="899.47" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">IO。仅有一份工作区 Effect Cache 管理有界字节内容，键为含 revision</text>
<text xml:space="preserve" text-anchor="start" x="906.13" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">的 FileMetadata；Chokidar 提供实际变化目录批次；Host 在工作区</text>
<text xml:space="preserve" text-anchor="start" x="915.31" y="-43" font-family="Arial" font-size="15.00" fill="#bfdbfe">Scope 内装配并单一消费监听，文件层不解析实体或驱动上层业务。</text>
</g>
<!-- logic&#45;&gt;invocations -->
<g id="edge1" class="edge">
<title>logic&#45;&gt;invocations</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M415.58,-614.93C524.28,-673.18 669.76,-750.01 799.83,-815 833.32,-831.73 869.08,-849.09 903.92,-865.74"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="902.61,-868.02 910.51,-868.88 904.87,-863.28 902.61,-868.02"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="579.35,-787.63 579.35,-820.43 603.35,-820.43 603.35,-787.63 579.35,-787.63"/>
<text xml:space="preserve" text-anchor="start" x="587.46" y="-800.83" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="606.35,-787.63 606.35,-820.43 717.37,-820.43 717.37,-787.63 606.35,-787.63"/>
<text xml:space="preserve" text-anchor="start" x="609.35" y="-798.43" font-family="Arial" font-size="14.00" fill="#c9c9c9">结束调用与取消等待</text>
</g>
<!-- logic&#45;&gt;view_service -->
<g id="edge2" class="edge">
<title>logic&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M496.75,-566.84C606.66,-585.44 736.07,-607.33 847.33,-626.16"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="846.87,-628.74 854.71,-627.41 847.75,-623.57 846.87,-628.74"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="567.68,-609.18 567.68,-641.98 591.68,-641.98 591.68,-609.18 567.68,-609.18"/>
<text xml:space="preserve" text-anchor="start" x="575.79" y="-622.38" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="594.68,-609.18 594.68,-641.98 729.04,-641.98 729.04,-609.18 594.68,-609.18"/>
<text xml:space="preserve" text-anchor="start" x="597.68" y="-619.98" font-family="Arial" font-size="14.00" fill="#c9c9c9">释放派生关联与转换资源</text>
</g>
<!-- logic&#45;&gt;entities -->
<g id="edge3" class="edge">
<title>logic&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M496.75,-483.16C598.53,-465.94 717.03,-445.89 822.35,-428.07"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="822.55,-430.7 829.51,-426.86 821.68,-425.52 822.55,-430.7"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="585.19,-472.75 585.19,-505.55 609.19,-505.55 609.19,-472.75 585.19,-472.75"/>
<text xml:space="preserve" text-anchor="start" x="593.29" y="-485.95" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="612.19,-472.75 612.19,-505.55 711.54,-505.55 711.54,-472.75 612.19,-472.75"/>
<text xml:space="preserve" text-anchor="start" x="615.19" y="-483.55" font-family="Arial" font-size="14.00" fill="#c9c9c9">释放文件派生快照</text>
</g>
<!-- logic&#45;&gt;files -->
<g id="edge4" class="edge">
<title>logic&#45;&gt;files</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M415.58,-435.07C524.28,-376.82 669.76,-299.99 799.83,-235 833.32,-218.27 869.08,-200.91 903.92,-184.26"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="904.87,-186.72 910.51,-181.12 902.61,-181.98 904.87,-186.72"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="559.89,-362.94 559.89,-395.74 583.89,-395.74 583.89,-362.94 559.89,-362.94"/>
<text xml:space="preserve" text-anchor="start" x="568" y="-376.14" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="586.89,-362.94 586.89,-395.74 736.83,-395.74 736.83,-362.94 586.89,-362.94"/>
<text xml:space="preserve" text-anchor="start" x="589.89" y="-373.74" font-family="Arial" font-size="14.00" fill="#c9c9c9">关闭唯一监听与 IO Scope</text>
</g>
</g>
</svg>
`;case`workspace_lifecycle`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="5254pt" height="1701pt"
 viewBox="0.00 0.00 5254.00 1701.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1685.85)">
<g id="clust1" class="cluster">
<title>cluster_host</title>
<polygon fill="#1a468d" stroke="#1c3979" points="2602,-641.6 2602,-1662.8 4642,-1662.8 4642,-641.6 2602,-641.6"/>
<text xml:space="preserve" text-anchor="start" x="2610" y="-1649.9" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">工作区 HOST</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_logic</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="2634,-673.6 2634,-1609.6 4610,-1609.6 4610,-673.6 2634,-673.6"/>
<text xml:space="preserve" text-anchor="start" x="2642" y="-1596.7" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">HOST 组合根与受控入口</text>
</g>
<g id="clust3" class="cluster">
<title>cluster_entities</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-954.8 2594,-954.8 2594,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-941.9" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">第二层：工程实体</text>
</g>
<g id="clust4" class="cluster">
<title>cluster_view_service</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="4650,-681.6 4650,-946.8 5216,-946.8 5216,-681.6 4650,-681.6"/>
<text xml:space="preserve" text-anchor="start" x="4658" y="-933.9" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">第三层：视图关联与交付</text>
</g>
<!-- asset_commands -->
<g id="node1" class="node">
<title>asset_commands</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3226.36,-1548.4 2673.64,-1548.4 2673.64,-1368.4 3226.36,-1368.4 3226.36,-1548.4"/>
<text xml:space="preserve" text-anchor="start" x="2834.98" y="-1470.4" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 资产命令与工程提交协调</text>
<text xml:space="preserve" text-anchor="start" x="2693.7" y="-1447.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">接受确认后在工作区执行，先进入工程编排边界再取得候选消费许可，固定候选内容并走共享</text>
<text xml:space="preserve" text-anchor="start" x="2718.69" y="-1429.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">Editing 提交。统一交付实际提交及视图刷新结果，通过提交标识向候选交付回执。</text>
</g>
<!-- lifecycle -->
<g id="node2" class="node">
<title>lifecycle</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3732.04,-1548.4 3335.96,-1548.4 3335.96,-1368.4 3732.04,-1368.4 3732.04,-1548.4"/>
<text xml:space="preserve" text-anchor="start" x="3458.99" y="-1470.4" font-family="Arial" font-size="20.00" fill="#eff6ff">唯一工作区生命周期</text>
<text xml:space="preserve" text-anchor="start" x="3356.01" y="-1447.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host.open 建立工作区 Scope 和唯一配置输入；Host.close</text>
<text xml:space="preserve" text-anchor="start" x="3421.48" y="-1429.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">取消调用并释放实体、监听和转换缓存。</text>
</g>
<!-- refresh -->
<g id="node3" class="node">
<title>refresh</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4204.18,-1225.6 2863.82,-1225.6 2863.82,-1045.6 4204.18,-1045.6 4204.18,-1225.6"/>
<text xml:space="preserve" text-anchor="start" x="3450.65" y="-1174.6" font-family="Arial" font-size="20.00" fill="#eff6ff">唯一文件变化主动调度</text>
<text xml:space="preserve" text-anchor="start" x="3296.03" y="-1151.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">在唯一工作区 Scope 消费监听批次，主动调用实体分类与源重读，再把实际结果交给</text>
<text xml:space="preserve" text-anchor="start" x="3392.3" y="-1133.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Views；按 Views 返回的影响调用具名 Preview</text>
<text xml:space="preserve" text-anchor="start" x="3329.37" y="-1115.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">请求刷新已打开展示。源与派生分类归 Entities，影响计算、files 发布及</text>
<text xml:space="preserve" text-anchor="start" x="3342.7" y="-1097.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">memory 按需交付归 Views，绘制归 Preview/Renderer。Host</text>
<text xml:space="preserve" text-anchor="start" x="2883.87" y="-1079.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">在同一工作区串行编排监听批次、编辑提交、资产确认及业务读取触发的实体重建与派生交付，防止较旧结果覆盖较新结果；展示登记与首次内容读取也在此边界衔接，避免漏掉源变化。已处于该边界的调用不重复获取，实体许可释放后</text>
</g>
<!-- composition -->
<g id="node4" class="node">
<title>composition</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3755.78,-893.6 3312.22,-893.6 3312.22,-713.6 3755.78,-713.6 3755.78,-893.6"/>
<text xml:space="preserve" text-anchor="start" x="3492.33" y="-824.6" font-family="Arial" font-size="20.00" fill="#eff6ff">服务组合根</text>
<text xml:space="preserve" text-anchor="start" x="3383.96" y="-801.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">装配唯一 files 与 watcher，等待监听 ready 后创建</text>
<text xml:space="preserve" text-anchor="start" x="3332.27" y="-783.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">entities，再装配 conversion、views 与业务；所有业务入口通过同一</text>
<text xml:space="preserve" text-anchor="start" x="3368.55" y="-765.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host。组合根拥有服务生命周期，不执行转换或编辑算法。</text>
</g>
<!-- script_sources -->
<g id="node5" class="node">
<title>script_sources</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1046.86,-893.6 529.14,-893.6 529.14,-713.6 1046.86,-713.6 1046.86,-893.6"/>
<text xml:space="preserve" text-anchor="start" x="721.32" y="-815.6" font-family="Arial" font-size="20.00" fill="#eff6ff">脚本来源批量读取</text>
<text xml:space="preserve" text-anchor="start" x="549.2" y="-792.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">在同一实体许可和逻辑快照下读取选定的内联与仓库来源；复用 BeScript 解析器交付</text>
<text xml:space="preserve" text-anchor="start" x="615.05" y="-774.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">AST 及原字节。交付前统一复核正文、清单和伴生身份修订。</text>
</g>
<!-- assembly -->
<g id="node6" class="node">
<title>assembly</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="788.12,-550.8 47.88,-550.8 47.88,-370.8 788.12,-370.8 788.12,-550.8"/>
<text xml:space="preserve" text-anchor="start" x="326.32" y="-472.8" font-family="Arial" font-size="20.00" fill="#eff6ff">逻辑来源与单次归属装配</text>
<text xml:space="preserve" text-anchor="start" x="232.1" y="-449.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">LogicalEntitySources 按格式声明读取来源；EntityAssembly</text>
<text xml:space="preserve" text-anchor="start" x="67.93" y="-431.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">私有拥有同次实体、诊断和归属集合，通过实体目录声明登记父级并生成最终快照，查询仅交付只读集合，不跨快照保留状态。</text>
</g>
<!-- refresh_1 -->
<g id="node7" class="node">
<title>refresh_1</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2553.9,-893.6 1526.1,-893.6 1526.1,-713.6 2553.9,-713.6 2553.9,-893.6"/>
<text xml:space="preserve" text-anchor="start" x="1964.99" y="-842.6" font-family="Arial" font-size="20.00" fill="#eff6ff">显式重读与基准交付</text>
<text xml:space="preserve" text-anchor="start" x="2009.99" y="-819.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">接受 Host</text>
<text xml:space="preserve" text-anchor="start" x="1546.15" y="-801.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">传入的精确路径批次，在与提交共享的单次串行许可内分类源与派生路径、重读源目录并取得同次语义基准，一并交付派生路径及实际更新删除标识；派生目录事件保留目录范围供</text>
<text xml:space="preserve" text-anchor="start" x="1945.4" y="-783.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Views 计算受影响产物。重读 IO</text>
<text xml:space="preserve" text-anchor="start" x="1733.69" y="-765.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">失败后由后续源事件或业务读取触发共享的完整重建，以最后成功发布的逻辑快照与重建结果计算实际变化并交</text>
<text xml:space="preserve" text-anchor="start" x="2024.58" y="-747.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host</text>
</g>
<!-- transaction -->
<g id="node8" class="node">
<title>transaction</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2051.41,-550.8 898.59,-550.8 898.59,-370.8 2051.41,-370.8 2051.41,-550.8"/>
<text xml:space="preserve" text-anchor="start" x="1416.66" y="-481.8" font-family="Arial" font-size="20.00" fill="#eff6ff">提交与实际重读</text>
<text xml:space="preserve" text-anchor="start" x="1369.53" y="-458.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">接受 Editing 的唯一 EntityChange</text>
<text xml:space="preserve" text-anchor="start" x="918.64" y="-440.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">候选，在实体许可内核对完整基准、写入并重读实际文件。按提交标识保留写入与重读阶段结果。重读失败时保留本次提交的预期效果，在同一实体服务重建后核对实际文件、目录、资源身份和引用，向</text>
<text xml:space="preserve" text-anchor="start" x="1269.96" y="-422.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 交付实际变化或冲突。原写入结果保持可查询，原候选只应用一次。</text>
</g>
<!-- state -->
<g id="node9" class="node">
<title>state</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2553.61,-228 1988.39,-228 1988.39,-48 2553.61,-48 2553.61,-228"/>
<text xml:space="preserve" text-anchor="start" x="2204.32" y="-159" font-family="Arial" font-size="20.00" fill="#eff6ff">文件派生实体快照</text>
<text xml:space="preserve" text-anchor="start" x="2021.79" y="-136" font-family="Arial" font-size="15.00" fill="#bfdbfe">工程文件是唯一权威；MST 持有文件派生快照和不可变逻辑快照，提供快照替换、读取及</text>
<text xml:space="preserve" text-anchor="start" x="2252.25" y="-118" font-family="Arial" font-size="15.00" fill="#bfdbfe">GUID</text>
<text xml:space="preserve" text-anchor="start" x="2008.45" y="-100" font-family="Arial" font-size="15.00" fill="#bfdbfe">身份查询。重读、语义装配、完整基准读取与派生文件发布由实体服务编排，不进入状态容器。</text>
</g>
<!-- refresh_2 -->
<g id="node10" class="node">
<title>refresh_2</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5184.35,-893.6 4681.65,-893.6 4681.65,-713.6 5184.35,-713.6 5184.35,-893.6"/>
<text xml:space="preserve" text-anchor="start" x="4882.99" y="-842.6" font-family="Arial" font-size="20.00" fill="#eff6ff">唯一派生刷新</text>
<text xml:space="preserve" text-anchor="start" x="4701.7" y="-819.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 提供同次实体基准、源更新删除、派生路径及各展示登记的实际依赖。Views</text>
<text xml:space="preserve" text-anchor="start" x="4708.78" y="-801.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">调用共享转换并返回派生视图、删除路径和受影响的展示登记。files 的 Canvas</text>
<text xml:space="preserve" text-anchor="start" x="4723.34" y="-783.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">HTML 发布前交付具名视图给 Host，Host 以固定 1080×2160、时间 0</text>
<text xml:space="preserve" text-anchor="start" x="4749.21" y="-765.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">和组合根字体及后端调用 Preview，再将同次 PNG 交回 Views</text>
<text xml:space="preserve" text-anchor="start" x="4745.87" y="-747.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">嵌入展示壳并经实体发布或纠偏。Views 维护成功发布的 Canvas</text>
</g>
<!-- files -->
<g id="node11" class="node">
<title>files</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4224.61,-550.8 3609.39,-550.8 3609.39,-370.8 4224.61,-370.8 4224.61,-550.8"/>
<text xml:space="preserve" text-anchor="start" x="3825.32" y="-490.8" font-family="Arial" font-size="20.00" fill="#eff6ff">第一层：文件管理与监听</text>
<text xml:space="preserve" text-anchor="start" x="3629.44" y="-467.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有唯一工程根并提供原始字节、实际元数据、目录枚举及四类文件变更原语；实体层唯一编排工程业务</text>
<text xml:space="preserve" text-anchor="start" x="3709.03" y="-449.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">IO。仅有一份工作区 Effect Cache 管理有界字节内容，键为含 revision</text>
<text xml:space="preserve" text-anchor="start" x="3715.69" y="-431.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">的 FileMetadata；Chokidar 提供实际变化目录批次；Host 在工作区</text>
<text xml:space="preserve" text-anchor="start" x="3724.87" y="-413.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Scope 内装配并单一消费监听，文件层不解析实体或驱动上层业务。</text>
</g>
<!-- invocations -->
<g id="node12" class="node">
<title>invocations</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3499.19,-550.8 2944.81,-550.8 2944.81,-370.8 3499.19,-370.8 3499.19,-550.8"/>
<text xml:space="preserve" text-anchor="start" x="3163.66" y="-481.8" font-family="Arial" font-size="20.00" fill="#eff6ff">调用记录与取消</text>
<text xml:space="preserve" text-anchor="start" x="3024.86" y="-458.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 单侧提交具名开始和结束事件；本服务仅拥有同一工作区 Scope</text>
<text xml:space="preserve" text-anchor="start" x="2964.86" y="-440.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">的调用标识、时间、结果状态与诊断记录，主动交付只读记录。业务执行及取消归 Host 原生</text>
<text xml:space="preserve" text-anchor="start" x="3000.7" y="-422.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Scope，记录不接收回调或完整请求响应，不建立第二执行器；关闭释放记录。</text>
</g>
<!-- asset_commands&#45;&gt;script_sources -->
<!-- lifecycle&#45;&gt;refresh -->
<g id="edge2" class="edge">
<title>lifecycle&#45;&gt;refresh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3534,-1368.47C3534,-1327.27 3534,-1278.16 3534,-1235.77"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3536.63,-1235.96 3534,-1228.46 3531.38,-1235.96 3536.63,-1235.96"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3534,-1285.6 3534,-1308.4 3739.17,-1308.4 3739.17,-1285.6 3534,-1285.6"/>
<text xml:space="preserve" text-anchor="start" x="3537" y="-1291.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">启动工作区 Scope 内的单一监听消费</text>
</g>
<!-- lifecycle&#45;&gt;composition -->
<g id="edge3" class="edge">
<title>lifecycle&#45;&gt;composition</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3731.72,-1421.19C3924.01,-1381.48 4196.08,-1311.78 4259,-1225.6 4306.17,-1160.99 4305.8,-1110.48 4259,-1045.6 4199.92,-963.7 3954.6,-893.96 3765.51,-850.89"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3766.27,-848.37 3758.37,-849.28 3765.11,-853.49 3766.27,-848.37"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4294.24,-1124.2 4294.24,-1147 4440.27,-1147 4440.27,-1124.2 4294.24,-1124.2"/>
<text xml:space="preserve" text-anchor="start" x="4297.24" y="-1130" font-family="Arial" font-size="14.00" fill="#c9c9c9">建立与释放同一工作区服务</text>
</g>
<!-- refresh&#45;&gt;composition -->
<g id="edge5" class="edge">
<title>refresh&#45;&gt;composition</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3534,-1045.73C3534,-1001.9 3534,-948.88 3534,-903.74"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3536.63,-903.87 3534,-896.37 3531.38,-903.87 3536.63,-903.87"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3534,-962.8 3534,-985.6 3668.36,-985.6 3668.36,-962.8 3534,-962.8"/>
<text xml:space="preserve" text-anchor="start" x="3537" y="-968.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取同一工作区共享实例</text>
</g>
<!-- refresh&#45;&gt;refresh_1 -->
<g id="edge6" class="edge">
<title>refresh&#45;&gt;refresh_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3042.29,-1045.62C2901.32,-1018.38 2747.72,-987.05 2607,-954.8 2530.14,-937.19 2447.89,-916.48 2370.56,-896.18"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2371.51,-893.71 2363.59,-894.34 2370.17,-898.79 2371.51,-893.71"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2732.36,-962.8 2732.36,-985.6 2983.41,-985.6 2983.41,-962.8 2732.36,-962.8"/>
<text xml:space="preserve" text-anchor="start" x="2735.36" y="-968.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">交付精确变化路径，接收源重读及派生分类结果</text>
</g>
<!-- refresh&#45;&gt;refresh_2 -->
<g id="edge7" class="edge">
<title>refresh&#45;&gt;refresh_2</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4203.92,-1059.27C4348.75,-1033.64 4499.59,-999.66 4637,-954.8 4681.91,-940.14 4728.42,-919.46 4770.88,-898.13"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4771.96,-900.52 4777.47,-894.79 4769.59,-895.84 4771.96,-900.52"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4608.49,-962.8 4608.49,-985.6 4959.11,-985.6 4959.11,-962.8 4608.49,-962.8"/>
<text xml:space="preserve" text-anchor="start" x="4611.49" y="-968.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">把同次实体重读和展示依赖交给 Views，消费派生视图及预览影响</text>
</g>
<!-- composition&#45;&gt;files -->
<g id="edge8" class="edge">
<title>composition&#45;&gt;files</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3678.97,-673.6C3722.31,-635.04 3769.03,-593.47 3809.5,-557.45"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3811.09,-559.56 3814.94,-552.61 3807.6,-555.64 3811.09,-559.56"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3464.96,-612.26 3464.96,-635.06 3747.9,-635.06 3747.9,-612.26 3464.96,-612.26"/>
<text xml:space="preserve" text-anchor="start" x="3467.96" y="-618.06" font-family="Arial" font-size="14.00" fill="#c9c9c9">Host 装配并单一消费文件变化；工程业务 IO 归实体</text>
</g>
<!-- composition&#45;&gt;invocations -->
<g id="edge9" class="edge">
<title>composition&#45;&gt;invocations</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3415.9,-673.6C3380.9,-635.36 3343.18,-594.16 3310.4,-558.36"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3312.34,-556.59 3305.34,-552.83 3308.47,-560.14 3312.34,-556.59"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3131.67,-611.86 3131.67,-634.66 3359.38,-634.66 3359.38,-611.86 3131.67,-611.86"/>
<text xml:space="preserve" text-anchor="start" x="3134.67" y="-617.66" font-family="Arial" font-size="14.00" fill="#c9c9c9">外部请求登记结果与取消；状态刷新只读取</text>
</g>
<!-- script_sources&#45;&gt;assembly -->
<!-- refresh_1&#45;&gt;transaction -->
<g id="edge10" class="edge">
<title>refresh_1&#45;&gt;transaction</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1892.66,-713.73C1812.37,-665.3 1713.03,-605.38 1631.38,-556.12"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1632.89,-553.97 1625.11,-552.35 1630.18,-558.47 1632.89,-553.97"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1757.5,-610.8 1757.5,-633.6 1938.53,-633.6 1938.53,-610.8 1757.5,-610.8"/>
<text xml:space="preserve" text-anchor="start" x="1760.5" y="-616.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">重建后核对待恢复提交的预期效果</text>
</g>
<!-- refresh_1&#45;&gt;state -->
<g id="edge11" class="edge">
<title>refresh_1&#45;&gt;state</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2070.91,-713.79C2113.99,-590.05 2191.81,-366.49 2236.65,-237.68"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2239.1,-238.62 2239.09,-230.67 2234.14,-236.89 2239.1,-238.62"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2189.69,-449.4 2189.69,-472.2 2370.72,-472.2 2370.72,-449.4 2189.69,-449.4"/>
<text xml:space="preserve" text-anchor="start" x="2192.69" y="-455.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">比较实际重读前后的逻辑实体事实</text>
</g>
<!-- transaction&#45;&gt;state -->
<g id="edge12" class="edge">
<title>transaction&#45;&gt;state</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1695.67,-370.87C1803.08,-327.58 1932.15,-275.56 2040.8,-231.78"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2041.46,-234.34 2047.43,-229.1 2039.5,-229.47 2041.46,-234.34"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1896.87,-288 1896.87,-310.8 2136.25,-310.8 2136.25,-288 1896.87,-288"/>
<text xml:space="preserve" text-anchor="start" x="1899.87" y="-293.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">提交收尾重读实际文件并更新快照或错误结果</text>
</g>
</g>
</svg>
`;case`read_flow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3835pt" height="1874pt"
 viewBox="0.00 0.00 3835.00 1874.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1859.45)">
<g id="clust1" class="cluster">
<title>cluster_conversion</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-646.8 8,-1250.8 1244,-1250.8 1244,-646.8 8,-646.8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-1237.9" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">仅缓存状态的转换服务</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_analysis</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="2192,-8 2192,-273.2 2984,-273.2 2984,-8 2192,-8"/>
<text xml:space="preserve" text-anchor="start" x="2200" y="-260.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">纯符号表与调用图</text>
</g>
<!-- ts -->
<g id="node1" class="node">
<title>ts</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1204.11,-1189.6 683.89,-1189.6 683.89,-1009.6 1204.11,-1009.6 1204.11,-1189.6"/>
<text xml:space="preserve" text-anchor="start" x="850.65" y="-1129.6" font-family="Arial" font-size="20.00" fill="#eff6ff">零件与 TS 视图双向转换</text>
<text xml:space="preserve" text-anchor="start" x="789.8" y="-1106.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">内部零件实体与 TS 视图双向转换，消费完整 Context</text>
<text xml:space="preserve" text-anchor="start" x="703.95" y="-1088.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">和显式语义依据，以同次打印状态交付正文、位置映射与独立索引声明。共享 Canvas</text>
<text xml:space="preserve" text-anchor="start" x="758.12" y="-1070.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">服务完成内联双向转换。工作区 Scope 按零件路径持有官方 AST</text>
<text xml:space="preserve" text-anchor="start" x="812.72" y="-1052.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">与片段状态，视图层统一驱动更新、删除与释放</text>
</g>
<!-- html -->
<g id="node2" class="node">
<title>html</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="573.61,-1189.6 48.39,-1189.6 48.39,-1009.6 573.61,-1009.6 573.61,-1189.6"/>
<text xml:space="preserve" text-anchor="start" x="163.74" y="-1138.6" font-family="Arial" font-size="20.00" fill="#eff6ff">独立 Canvas 与 HTML 视图双向转换</text>
<text xml:space="preserve" text-anchor="start" x="128.85" y="-1115.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">工作区 Layer 取得共享 CanvasConversion，无状态组合独立</text>
<text xml:space="preserve" text-anchor="start" x="68.45" y="-1097.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Canvas 实体与视图相对路径，复用既有片段转换及固定文档壳交付完整 HTML/XML</text>
<text xml:space="preserve" text-anchor="start" x="115.96" y="-1079.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">视图；反向读取当前文本并保持原实体身份、来源及完整基准。Views</text>
<text xml:space="preserve" text-anchor="start" x="92.2" y="-1061.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一调度交付与持久化；缓存、资源读取和 Scope 由共享服务拥有，PNG 由</text>
<text xml:space="preserve" text-anchor="start" x="217.63" y="-1043.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Preview/Renderer 独立交付。</text>
</g>
<!-- canvas -->
<g id="node3" class="node">
<title>canvas</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="789.19,-866.8 354.81,-866.8 354.81,-686.8 789.19,-686.8 789.19,-866.8"/>
<text xml:space="preserve" text-anchor="start" x="444.19" y="-797.8" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas 与 HTML 片段双向转换</text>
<text xml:space="preserve" text-anchor="start" x="439.87" y="-774.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Canvas 实体、Base64 与 Hjson 和 HTML</text>
<text xml:space="preserve" text-anchor="start" x="374.86" y="-756.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">片段六向互转；资源读取经实体层，唯一原生 Effect Cache 归工作区</text>
<text xml:space="preserve" text-anchor="start" x="450.71" y="-738.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Scope，按方向、输入和实际资源指纹失效</text>
</g>
<!-- logic -->
<g id="node4" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2951.87,-220 2224.13,-220 2224.13,-40 2951.87,-40 2951.87,-220"/>
<text xml:space="preserve" text-anchor="start" x="2546.33" y="-151" font-family="Arial" font-size="20.00" fill="#eff6ff">纯分析计算</text>
<text xml:space="preserve" text-anchor="start" x="2494.64" y="-128" font-family="Arial" font-size="15.00" fill="#bfdbfe">消费实体快照、第一层 LocalAst</text>
<text xml:space="preserve" text-anchor="start" x="2244.18" y="-110" font-family="Arial" font-size="15.00" fill="#bfdbfe">及显式平台核心类型、方法签名和回调规则，生成零件级符号表、调用边与未解析诊断；平台数据由实体读取时从宿主提供的</text>
<text xml:space="preserve" text-anchor="start" x="2470.48" y="-92" font-family="Arial" font-size="15.00" fill="#bfdbfe">SDK 文档准备，不读取文件、不持有状态</text>
</g>
<!-- language -->
<g id="node5" class="node">
<title>language</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2839.67,-1844.4 1784.33,-1844.4 1784.33,-1664.4 2839.67,-1664.4 2839.67,-1844.4"/>
<text xml:space="preserve" text-anchor="start" x="2261.99" y="-1775.4" font-family="Arial" font-size="20.00" fill="#eff6ff">语言查询业务</text>
<text xml:space="preserve" text-anchor="start" x="1824.4" y="-1752.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">输入工程相对文档标识、文本版本、完整基准与取消信号，按查询种类接收位置或文档范围；读取同次实体、分析和诊断，交付定义、引用、悬停、诊断、文档链接、符号及语义</text>
<text xml:space="preserve" text-anchor="start" x="1804.38" y="-1734.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">token。文档来源与方法绑定分别确定；共享源码查询保留全部实际引用作用域，零件视图使用对应绑定。结果携带文档版本和实际依赖，源定位与生成视图坐标按真实映射交付；LSP</text>
<text xml:space="preserve" text-anchor="start" x="2099.46" y="-1716.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">接入层只转换标准消息。实体层拥有工程状态，查询结果不产生第二状态树。</text>
</g>
<!-- view_service -->
<g id="node6" class="node">
<title>view_service</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1767.11,-1521.6 1266.89,-1521.6 1266.89,-1341.6 1767.11,-1341.6 1767.11,-1521.6"/>
<text xml:space="preserve" text-anchor="start" x="1425.32" y="-1461.6" font-family="Arial" font-size="20.00" fill="#eff6ff">第三层：视图关联与交付</text>
<text xml:space="preserve" text-anchor="start" x="1286.95" y="-1438.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context</text>
<text xml:space="preserve" text-anchor="start" x="1352.38" y="-1420.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">与基准，经共享转换交付视图。files 在启动时对照已有 TS</text>
<text xml:space="preserve" text-anchor="start" x="1302.38" y="-1402.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory</text>
<text xml:space="preserve" text-anchor="start" x="1366.97" y="-1384.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">按需读取。缓存归转换服务，源数据与派生数据隔离。</text>
</g>
<!-- diagnostics -->
<g id="node7" class="node">
<title>diagnostics</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2525.03,-1189.6 2098.97,-1189.6 2098.97,-1009.6 2525.03,-1009.6 2525.03,-1189.6"/>
<text xml:space="preserve" text-anchor="start" x="2278.66" y="-1120.6" font-family="Arial" font-size="20.00" fill="#eff6ff">诊断业务</text>
<text xml:space="preserve" text-anchor="start" x="2119.03" y="-1097.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">按受控入口读取实体与同次分析，执行脚本和调用图 Lint。read_lint</text>
<text xml:space="preserve" text-anchor="start" x="2124.45" y="-1079.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">同时交付工具链 tsconfig 的原生 TypeScript 编译诊断，由 Host</text>
<text xml:space="preserve" text-anchor="start" x="2268.24" y="-1061.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有编译程序。</text>
</g>
<!-- lint -->
<g id="node8" class="node">
<title>lint</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3469.62,-866.8 2754.38,-866.8 2754.38,-686.8 3469.62,-686.8 3469.62,-866.8"/>
<text xml:space="preserve" text-anchor="start" x="3036.99" y="-797.8" font-family="Arial" font-size="20.00" fill="#eff6ff">脚本静态检查纯计算</text>
<text xml:space="preserve" text-anchor="start" x="2920.7" y="-774.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">消费同次结构化输入；ScriptLint 按方法绑定检查 LocalAst 与完整</text>
<text xml:space="preserve" text-anchor="start" x="3034.04" y="-756.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Context，CallGraphLint</text>
<text xml:space="preserve" text-anchor="start" x="2774.43" y="-738.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">每次对完整分析执行一次跨方法检查，共用具名诊断合同。规则不读取工程、不重新解析或构建调用图、不持有诊断状态。</text>
</g>
<!-- entities -->
<g id="node9" class="node">
<title>entities</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1855.13,-866.8 1304.87,-866.8 1304.87,-686.8 1855.13,-686.8 1855.13,-866.8"/>
<text xml:space="preserve" text-anchor="start" x="1513.32" y="-815.8" font-family="Arial" font-size="20.00" fill="#eff6ff">第二层：工程实体</text>
<text xml:space="preserve" text-anchor="start" x="1384.97" y="-792.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID</text>
<text xml:space="preserve" text-anchor="start" x="1374.96" y="-774.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity</text>
<text xml:space="preserve" text-anchor="start" x="1324.93" y="-756.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity</text>
<text xml:space="preserve" text-anchor="start" x="1444.56" y="-738.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">与 ToolkitEntity 直接继承，TS/HTML 视图经</text>
<text xml:space="preserve" text-anchor="start" x="1539.15" y="-720.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">ToolkitEntity</text>
</g>
<!-- semantic -->
<g id="node10" class="node">
<title>semantic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2421.52,-544 1950.48,-544 1950.48,-364 2421.52,-364 2421.52,-544"/>
<text xml:space="preserve" text-anchor="start" x="2152.66" y="-493" font-family="Arial" font-size="20.00" fill="#eff6ff">语义装配</text>
<text xml:space="preserve" text-anchor="start" x="1970.95" y="-470" font-family="Arial" font-size="15.00" fill="#bfdbfe">由实体层单侧调用的无状态纯装配：SdkDocument 按导出的版本化 JSON</text>
<text xml:space="preserve" text-anchor="start" x="2053.89" y="-452" font-family="Arial" font-size="15.00" fill="#bfdbfe">校验原始签名、参数及枚举成员显示名、Notes</text>
<text xml:space="preserve" text-anchor="start" x="2084.72" y="-434" font-family="Arial" font-size="15.00" fill="#bfdbfe">和零件类型。SemanticAssembly</text>
<text xml:space="preserve" text-anchor="start" x="1970.53" y="-416" font-family="Arial" font-size="15.00" fill="#bfdbfe">消费同次工程逻辑快照、符号及调用分析和平台数据，输出完整零件 Context</text>
<text xml:space="preserve" text-anchor="start" x="2078.89" y="-398" font-family="Arial" font-size="15.00" fill="#bfdbfe">和转换依据。复用既有身份、Context</text>
</g>
<!-- files -->
<g id="node11" class="node">
<title>files</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1380.61,-544 765.39,-544 765.39,-364 1380.61,-364 1380.61,-544"/>
<text xml:space="preserve" text-anchor="start" x="981.32" y="-484" font-family="Arial" font-size="20.00" fill="#eff6ff">第一层：文件管理与监听</text>
<text xml:space="preserve" text-anchor="start" x="785.44" y="-461" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有唯一工程根并提供原始字节、实际元数据、目录枚举及四类文件变更原语；实体层唯一编排工程业务</text>
<text xml:space="preserve" text-anchor="start" x="865.03" y="-443" font-family="Arial" font-size="15.00" fill="#bfdbfe">IO。仅有一份工作区 Effect Cache 管理有界字节内容，键为含 revision</text>
<text xml:space="preserve" text-anchor="start" x="871.69" y="-425" font-family="Arial" font-size="15.00" fill="#bfdbfe">的 FileMetadata；Chokidar 提供实际变化目录批次；Host 在工作区</text>
<text xml:space="preserve" text-anchor="start" x="880.87" y="-407" font-family="Arial" font-size="15.00" fill="#bfdbfe">Scope 内装配并单一消费监听，文件层不解析实体或驱动上层业务。</text>
</g>
<!-- ts&#45;&gt;canvas -->
<g id="edge14" class="edge">
<title>ts&#45;&gt;canvas</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M683.98,-1025.59C621.99,-1002.78 568.33,-976.5 549.74,-949.6 535.1,-928.41 532.74,-902.18 536.09,-876.64"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="538.64,-877.33 537.23,-869.51 533.45,-876.5 538.64,-877.33"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="549.74,-926.8 549.74,-949.6 681,-949.6 681,-926.8 549.74,-926.8"/>
<text xml:space="preserve" text-anchor="start" x="552.74" y="-932.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">内部 Canvas 双向转换</text>
</g>
<!-- ts&#45;&gt;entities -->
<g id="edge15" class="edge">
<title>ts&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M984.18,-1009.72C1001.74,-979.56 1025,-948.14 1053.92,-926.8 1134.47,-867.37 1174.67,-893.99 1271,-866.8 1278.93,-864.56 1286.96,-862.29 1295.08,-859.99"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1295.59,-862.57 1302.09,-858 1294.16,-857.52 1295.59,-862.57"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1053.92,-926.8 1053.92,-949.6 1445,-949.6 1445,-926.8 1053.92,-926.8"/>
<text xml:space="preserve" text-anchor="start" x="1056.92" y="-932.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">转换读取原版零件及基准，具名视图保留源身份，反向结果由原版实体交付</text>
</g>
<!-- html&#45;&gt;canvas -->
<g id="edge16" class="edge">
<title>html&#45;&gt;canvas</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M278.38,-1009.68C273.43,-981.54 274.13,-951.39 288.97,-926.8 303.61,-902.56 323.64,-882.07 346.34,-864.79"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="347.88,-866.91 352.37,-860.35 344.77,-862.68 347.88,-866.91"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="288.97,-926.8 288.97,-949.6 435,-949.6 435,-926.8 288.97,-926.8"/>
<text xml:space="preserve" text-anchor="start" x="291.97" y="-932.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">共享片段服务的工作区装配</text>
</g>
<!-- html&#45;&gt;entities -->
<g id="edge17" class="edge">
<title>html&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M565.21,-1009.66C656.95,-980.03 761.85,-948.97 859.07,-926.8 1039.45,-885.67 1090.15,-905.83 1271,-866.8 1278.87,-865.1 1286.83,-863.31 1294.84,-861.45"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1295.38,-864.02 1302.08,-859.74 1294.18,-858.91 1295.38,-864.02"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="859.07,-926.8 859.07,-949.6 1002,-949.6 1002,-926.8 859.07,-926.8"/>
<text xml:space="preserve" text-anchor="start" x="862.07" y="-932.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">独立 Canvas 与视图实体</text>
</g>
<!-- canvas&#45;&gt;entities -->
<g id="edge18" class="edge">
<title>canvas&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M789.17,-776.8C936.96,-776.8 1134.08,-776.8 1294.55,-776.8"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1294.54,-779.43 1302.04,-776.8 1294.54,-774.18 1294.54,-779.43"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="991.52,-779.8 991.52,-802.6 1102.54,-802.6 1102.54,-779.8 991.52,-779.8"/>
<text xml:space="preserve" text-anchor="start" x="994.52" y="-785.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">实体输入与资源依赖</text>
</g>
<!-- language&#45;&gt;logic -->
<g id="edge5" class="edge">
<title>language&#45;&gt;logic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2839.56,-1721.81C3208.67,-1684.7 3636,-1604.59 3636,-1432.6 3636,-1432.6 3636,-1432.6 3636,-453 3636,-307.61 3262.81,-221.08 2961.83,-174.93"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2962.4,-172.36 2954.59,-173.83 2961.61,-177.55 2962.4,-172.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3636,-926.8 3636,-949.6 3805.37,-949.6 3805.37,-926.8 3636,-926.8"/>
<text xml:space="preserve" text-anchor="start" x="3639" y="-932.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取同次分析的绑定与调用关系</text>
</g>
<!-- language&#45;&gt;view_service -->
<g id="edge1" class="edge">
<title>language&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1900.86,-1664.44C1848.4,-1647.41 1796.31,-1627.5 1748.32,-1604.4 1706.1,-1584.08 1663.81,-1555.63 1627.15,-1527.72"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1628.88,-1525.73 1621.33,-1523.24 1625.68,-1529.9 1628.88,-1525.73"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1748.32,-1581.6 1748.32,-1604.4 1850,-1604.4 1850,-1581.6 1748.32,-1581.6"/>
<text xml:space="preserve" text-anchor="start" x="1751.32" y="-1587.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取 TS 派生坐标</text>
</g>
<!-- language&#45;&gt;diagnostics -->
<g id="edge2" class="edge">
<title>language&#45;&gt;diagnostics</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2312,-1664.68C2312,-1543.38 2312,-1326.41 2312,-1199.84"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2314.63,-1199.91 2312,-1192.41 2309.38,-1199.91 2314.63,-1199.91"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2312,-1420.2 2312,-1443 2469.7,-1443 2469.7,-1420.2 2312,-1420.2"/>
<text xml:space="preserve" text-anchor="start" x="2315" y="-1426" font-family="Arial" font-size="14.00" fill="#c9c9c9">共享诊断服务和唯一结果类型</text>
</g>
<!-- language&#45;&gt;lint -->
<g id="edge3" class="edge">
<title>language&#45;&gt;lint</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2385.83,-1664.48C2508.5,-1516.58 2761.82,-1210.46 2974,-949.6 2993.71,-925.36 3014.89,-899.11 3034.6,-874.59"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3036.39,-876.54 3039.04,-869.05 3032.3,-873.26 3036.39,-876.54"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2716.04,-1258.8 2716.04,-1281.6 2838.73,-1281.6 2838.73,-1258.8 2716.04,-1258.8"/>
<text xml:space="preserve" text-anchor="start" x="2719.04" y="-1264.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">保留纯检查诊断及来源</text>
</g>
<!-- language&#45;&gt;entities -->
<g id="edge4" class="edge">
<title>language&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2262.45,-1664.45C2180.2,-1520.2 2006.27,-1229.28 1823,-1009.6 1783.19,-961.88 1734.39,-913.7 1691.01,-873.73"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1692.79,-871.8 1685.48,-868.67 1689.24,-875.67 1692.79,-871.8"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2024.81,-1258.8 2024.81,-1281.6 2182.51,-1281.6 2182.51,-1258.8 2024.81,-1258.8"/>
<text xml:space="preserve" text-anchor="start" x="2027.81" y="-1264.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">共享实体服务与完整读取基准</text>
</g>
<!-- view_service&#45;&gt;ts -->
<g id="edge6" class="edge">
<title>view_service&#45;&gt;ts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1362.69,-1341.73C1283.54,-1296.15 1187.14,-1240.63 1106.8,-1194.36"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1108.52,-1192.32 1100.71,-1190.85 1105.9,-1196.87 1108.52,-1192.32"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1247.68,-1258.8 1247.68,-1281.6 1405.38,-1281.6 1405.38,-1258.8 1247.68,-1258.8"/>
<text xml:space="preserve" text-anchor="start" x="1250.68" y="-1264.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">视图唯一驱动转换与缓存释放</text>
</g>
<!-- view_service&#45;&gt;html -->
<g id="edge7" class="edge">
<title>view_service&#45;&gt;html</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1267.36,-1396.58C1087.06,-1368.04 839.3,-1320.61 629,-1250.8 582.47,-1235.36 533.85,-1214.82 489.03,-1193.92"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="490.17,-1191.55 482.26,-1190.74 487.93,-1196.3 490.17,-1191.55"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="722.77,-1258.8 722.77,-1281.6 934.93,-1281.6 934.93,-1258.8 722.77,-1258.8"/>
<text xml:space="preserve" text-anchor="start" x="725.77" y="-1264.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">从具名 Canvas 实体提供 HTML 视图</text>
</g>
<!-- view_service&#45;&gt;entities -->
<g id="edge8" class="edge">
<title>view_service&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1525.56,-1341.88C1537.27,-1220.58 1558.21,-1003.61 1570.42,-877.04"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1573.03,-877.32 1571.14,-869.6 1567.81,-876.81 1573.03,-877.32"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1556.81,-1088.2 1556.81,-1111 1796.19,-1111 1796.19,-1088.2 1556.81,-1088.2"/>
<text xml:space="preserve" text-anchor="start" x="1559.81" y="-1094" font-family="Arial" font-size="14.00" fill="#c9c9c9">视图主动读取实体；派生结果经实体入口交付</text>
</g>
<!-- diagnostics&#45;&gt;logic -->
<g id="edge12" class="edge">
<title>diagnostics&#45;&gt;logic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2362.49,-1009.74C2384.82,-967.49 2409.83,-915.65 2427,-866.8 2504.75,-645.58 2552.57,-373.24 2574.25,-229.95"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2576.79,-230.66 2575.31,-222.85 2571.6,-229.88 2576.79,-230.66"/>
</g>
<!-- diagnostics&#45;&gt;lint -->
<g id="edge9" class="edge">
<title>diagnostics&#45;&gt;lint</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2524.81,-1013.26C2634.44,-969.3 2768.3,-915.62 2880.51,-870.63"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2881.47,-873.07 2887.45,-867.84 2879.51,-868.2 2881.47,-873.07"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2735.99,-926.8 2735.99,-949.6 2946.6,-949.6 2946.6,-926.8 2735.99,-926.8"/>
<text xml:space="preserve" text-anchor="start" x="2738.99" y="-932.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">调用纯检查，诊断状态归 Diagnostics</text>
</g>
<!-- diagnostics&#45;&gt;entities -->
<g id="edge10" class="edge">
<title>diagnostics&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2156.17,-1009.74C2104.11,-981.6 2045.27,-951.44 1990,-926.8 1945.83,-907.11 1898.19,-887.97 1851.56,-870.34"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1852.71,-867.97 1844.77,-867.78 1850.86,-872.88 1852.71,-867.97"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2035.02,-926.8 2035.02,-949.6 2157.71,-949.6 2157.71,-926.8 2035.02,-926.8"/>
<text xml:space="preserve" text-anchor="start" x="2038.02" y="-932.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">诊断主动读取实体快照</text>
</g>
<!-- diagnostics&#45;&gt;semantic -->
<g id="edge11" class="edge">
<title>diagnostics&#45;&gt;semantic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2294.61,-1009.79C2271.24,-890.38 2229.8,-678.73 2205.43,-554.23"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2208.01,-553.76 2203.99,-546.91 2202.86,-554.77 2208.01,-553.76"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2265.62,-765.4 2265.62,-788.2 2399.98,-788.2 2399.98,-765.4 2265.62,-765.4"/>
<text xml:space="preserve" text-anchor="start" x="2268.62" y="-771.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取已装配的零件上下文</text>
</g>
<!-- lint&#45;&gt;logic -->
<g id="edge13" class="edge">
<title>lint&#45;&gt;logic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3039.69,-686.82C2941.82,-566.39 2767.83,-352.29 2666.75,-227.9"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2668.87,-226.36 2662.11,-222.19 2664.8,-229.67 2668.87,-226.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2919.13,-442.6 2919.13,-465.4 2971.81,-465.4 2971.81,-442.6 2919.13,-442.6"/>
<text xml:space="preserve" text-anchor="start" x="2922.13" y="-448.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">分析结果</text>
</g>
<!-- entities&#45;&gt;logic -->
<g id="edge21" class="edge">
<title>entities&#45;&gt;logic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1570.61,-686.88C1566.02,-594.15 1574.41,-450.52 1655.62,-364 1732.97,-281.59 1989.59,-221.15 2214.06,-182.51"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2214.45,-185.1 2221.4,-181.25 2213.57,-179.93 2214.45,-185.1"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1655.62,-442.6 1655.62,-465.4 1895,-465.4 1895,-442.6 1655.62,-442.6"/>
<text xml:space="preserve" text-anchor="start" x="1658.62" y="-448.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">从同次快照与脚本 AST 构造符号表及调用图</text>
</g>
<!-- entities&#45;&gt;semantic -->
<g id="edge20" class="edge">
<title>entities&#45;&gt;semantic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1748,-686.87C1829.11,-643.93 1926.45,-592.4 2008.75,-548.83"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2009.86,-551.21 2015.26,-545.38 2007.4,-546.57 2009.86,-551.21"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1901.17,-604 1901.17,-626.8 1977.18,-626.8 1977.18,-604 1901.17,-604"/>
<text xml:space="preserve" text-anchor="start" x="1904.17" y="-609.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">快照语义装配</text>
</g>
<!-- entities&#45;&gt;files -->
<g id="edge19" class="edge">
<title>entities&#45;&gt;files</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1364.98,-686.88C1328.86,-668.82 1292.56,-648.61 1259.95,-626.8 1227.33,-604.98 1194.78,-577.56 1166.2,-551.06"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1168.12,-549.26 1160.85,-546.06 1164.53,-553.1 1168.12,-549.26"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1259.95,-604 1259.95,-626.8 1518,-626.8 1518,-604 1259.95,-604"/>
<text xml:space="preserve" text-anchor="start" x="1262.95" y="-609.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">实体层唯一业务 IO；读取与提交分别授权到文件</text>
</g>
<!-- semantic&#45;&gt;logic -->
<g id="edge22" class="edge">
<title>semantic&#45;&gt;logic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2296.91,-364.16C2350.41,-321.31 2414.63,-269.86 2469.13,-226.21"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2470.53,-228.46 2474.74,-221.72 2467.24,-224.36 2470.53,-228.46"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2399.05,-281.2 2399.05,-304 2486.74,-304 2486.74,-281.2 2399.05,-281.2"/>
<text xml:space="preserve" text-anchor="start" x="2402.05" y="-287" font-family="Arial" font-size="14.00" fill="#c9c9c9">符号表与调用图</text>
</g>
</g>
</svg>
`;case`write_flow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="5628pt" height="1235pt"
 viewBox="0.00 0.00 5628.00 1235.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1220.05)">
<g id="clust1" class="cluster">
<title>cluster_conversion</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-583.8 8,-865 1244,-865 1244,-583.8 8,-583.8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-852.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">仅缓存状态的转换服务</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_entities</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="2573,-261 2573,-1197 5056,-1197 5056,-261 2573,-261"/>
<text xml:space="preserve" text-anchor="start" x="2581" y="-1184.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">第二层：工程实体</text>
</g>
<g id="clust3" class="cluster">
<title>cluster_analysis</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="1281,-591.8 1281,-857 2073,-857 2073,-591.8 1281,-591.8"/>
<text xml:space="preserve" text-anchor="start" x="1289" y="-844.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">纯符号表与调用图</text>
</g>
<!-- ts -->
<g id="node1" class="node">
<title>ts</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="568.11,-803.8 47.89,-803.8 47.89,-623.8 568.11,-623.8 568.11,-803.8"/>
<text xml:space="preserve" text-anchor="start" x="214.65" y="-743.8" font-family="Arial" font-size="20.00" fill="#eff6ff">零件与 TS 视图双向转换</text>
<text xml:space="preserve" text-anchor="start" x="153.8" y="-720.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">内部零件实体与 TS 视图双向转换，消费完整 Context</text>
<text xml:space="preserve" text-anchor="start" x="67.95" y="-702.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">和显式语义依据，以同次打印状态交付正文、位置映射与独立索引声明。共享 Canvas</text>
<text xml:space="preserve" text-anchor="start" x="122.12" y="-684.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">服务完成内联双向转换。工作区 Scope 按零件路径持有官方 AST</text>
<text xml:space="preserve" text-anchor="start" x="176.72" y="-666.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">与片段状态，视图层统一驱动更新、删除与释放</text>
</g>
<!-- html -->
<g id="node2" class="node">
<title>html</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1203.61,-803.8 678.39,-803.8 678.39,-623.8 1203.61,-623.8 1203.61,-803.8"/>
<text xml:space="preserve" text-anchor="start" x="793.74" y="-752.8" font-family="Arial" font-size="20.00" fill="#eff6ff">独立 Canvas 与 HTML 视图双向转换</text>
<text xml:space="preserve" text-anchor="start" x="758.85" y="-729.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">工作区 Layer 取得共享 CanvasConversion，无状态组合独立</text>
<text xml:space="preserve" text-anchor="start" x="698.45" y="-711.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Canvas 实体与视图相对路径，复用既有片段转换及固定文档壳交付完整 HTML/XML</text>
<text xml:space="preserve" text-anchor="start" x="745.96" y="-693.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">视图；反向读取当前文本并保持原实体身份、来源及完整基准。Views</text>
<text xml:space="preserve" text-anchor="start" x="722.2" y="-675.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一调度交付与持久化；缓存、资源读取和 Scope 由共享服务拥有，PNG 由</text>
<text xml:space="preserve" text-anchor="start" x="847.63" y="-657.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Preview/Renderer 独立交付。</text>
</g>
<!-- script_sources -->
<g id="node3" class="node">
<title>script_sources</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4904.86,-1135.8 4387.14,-1135.8 4387.14,-955.8 4904.86,-955.8 4904.86,-1135.8"/>
<text xml:space="preserve" text-anchor="start" x="4579.32" y="-1057.8" font-family="Arial" font-size="20.00" fill="#eff6ff">脚本来源批量读取</text>
<text xml:space="preserve" text-anchor="start" x="4407.2" y="-1034.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">在同一实体许可和逻辑快照下读取选定的内联与仓库来源；复用 BeScript 解析器交付</text>
<text xml:space="preserve" text-anchor="start" x="4473.05" y="-1016.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">AST 及原字节。交付前统一复核正文、清单和伴生身份修订。</text>
</g>
<!-- assembly -->
<g id="node4" class="node">
<title>assembly</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5016.12,-803.8 4275.88,-803.8 4275.88,-623.8 5016.12,-623.8 5016.12,-803.8"/>
<text xml:space="preserve" text-anchor="start" x="4554.32" y="-725.8" font-family="Arial" font-size="20.00" fill="#eff6ff">逻辑来源与单次归属装配</text>
<text xml:space="preserve" text-anchor="start" x="4460.1" y="-702.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">LogicalEntitySources 按格式声明读取来源；EntityAssembly</text>
<text xml:space="preserve" text-anchor="start" x="4295.93" y="-684.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">私有拥有同次实体、诊断和归属集合，通过实体目录声明登记父级并生成最终快照，查询仅交付只读集合，不跨快照保留状态。</text>
</g>
<!-- refresh -->
<g id="node5" class="node">
<title>refresh</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3702.9,-1135.8 2675.1,-1135.8 2675.1,-955.8 3702.9,-955.8 3702.9,-1135.8"/>
<text xml:space="preserve" text-anchor="start" x="3113.99" y="-1084.8" font-family="Arial" font-size="20.00" fill="#eff6ff">显式重读与基准交付</text>
<text xml:space="preserve" text-anchor="start" x="3158.99" y="-1061.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">接受 Host</text>
<text xml:space="preserve" text-anchor="start" x="2695.15" y="-1043.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">传入的精确路径批次，在与提交共享的单次串行许可内分类源与派生路径、重读源目录并取得同次语义基准，一并交付派生路径及实际更新删除标识；派生目录事件保留目录范围供</text>
<text xml:space="preserve" text-anchor="start" x="3094.4" y="-1025.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Views 计算受影响产物。重读 IO</text>
<text xml:space="preserve" text-anchor="start" x="2882.69" y="-1007.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">失败后由后续源事件或业务读取触发共享的完整重建，以最后成功发布的逻辑快照与重建结果计算实际变化并交</text>
<text xml:space="preserve" text-anchor="start" x="3173.58" y="-989.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host</text>
</g>
<!-- transaction -->
<g id="node6" class="node">
<title>transaction</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3765.41,-803.8 2612.59,-803.8 2612.59,-623.8 3765.41,-623.8 3765.41,-803.8"/>
<text xml:space="preserve" text-anchor="start" x="3130.66" y="-734.8" font-family="Arial" font-size="20.00" fill="#eff6ff">提交与实际重读</text>
<text xml:space="preserve" text-anchor="start" x="3083.53" y="-711.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">接受 Editing 的唯一 EntityChange</text>
<text xml:space="preserve" text-anchor="start" x="2632.64" y="-693.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">候选，在实体许可内核对完整基准、写入并重读实际文件。按提交标识保留写入与重读阶段结果。重读失败时保留本次提交的预期效果，在同一实体服务重建后核对实际文件、目录、资源身份和引用，向</text>
<text xml:space="preserve" text-anchor="start" x="2983.96" y="-675.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 交付实际变化或冲突。原写入结果保持可查询，原候选只应用一次。</text>
</g>
<!-- state -->
<g id="node7" class="node">
<title>state</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3471.61,-481 2906.39,-481 2906.39,-301 3471.61,-301 3471.61,-481"/>
<text xml:space="preserve" text-anchor="start" x="3122.32" y="-412" font-family="Arial" font-size="20.00" fill="#eff6ff">文件派生实体快照</text>
<text xml:space="preserve" text-anchor="start" x="2939.79" y="-389" font-family="Arial" font-size="15.00" fill="#bfdbfe">工程文件是唯一权威；MST 持有文件派生快照和不可变逻辑快照，提供快照替换、读取及</text>
<text xml:space="preserve" text-anchor="start" x="3170.25" y="-371" font-family="Arial" font-size="15.00" fill="#bfdbfe">GUID</text>
<text xml:space="preserve" text-anchor="start" x="2926.45" y="-353" font-family="Arial" font-size="15.00" fill="#bfdbfe">身份查询。重读、语义装配、完整基准读取与派生文件发布由实体服务编排，不进入状态容器。</text>
</g>
<!-- logic -->
<g id="node8" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2040.87,-803.8 1313.13,-803.8 1313.13,-623.8 2040.87,-623.8 2040.87,-803.8"/>
<text xml:space="preserve" text-anchor="start" x="1635.33" y="-734.8" font-family="Arial" font-size="20.00" fill="#eff6ff">纯分析计算</text>
<text xml:space="preserve" text-anchor="start" x="1583.64" y="-711.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">消费实体快照、第一层 LocalAst</text>
<text xml:space="preserve" text-anchor="start" x="1333.18" y="-693.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">及显式平台核心类型、方法签名和回调规则，生成零件级符号表、调用边与未解析诊断；平台数据由实体读取时从宿主提供的</text>
<text xml:space="preserve" text-anchor="start" x="1559.48" y="-675.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">SDK 文档准备，不读取文件、不持有状态</text>
</g>
<!-- editing -->
<g id="node9" class="node">
<title>editing</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1214.46,-1135.8 667.54,-1135.8 667.54,-955.8 1214.46,-955.8 1214.46,-1135.8"/>
<text xml:space="preserve" text-anchor="start" x="907.66" y="-1075.8" font-family="Arial" font-size="20.00" fill="#eff6ff">编辑业务</text>
<text xml:space="preserve" text-anchor="start" x="687.6" y="-1052.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">读取视图原文或快速重构意图与完整基准，按输入反向转换或读取结构化语义，以 Change</text>
<text xml:space="preserve" text-anchor="start" x="810.94" y="-1034.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Plan 形成统一 EntityChange/Schematics</text>
<text xml:space="preserve" text-anchor="start" x="702.2" y="-1016.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">候选，校验后经实体提交。提交后实体重读实际文件，由 Host 主动调用 Views。TS</text>
<text xml:space="preserve" text-anchor="start" x="759.71" y="-998.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">编辑已接通原文与基准核对、反向转换、候选分析、提交及刷新。</text>
</g>
<!-- change_plan -->
<g id="node10" class="node">
<title>change_plan</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2533.34,-1135.8 1434.66,-1135.8 1434.66,-955.8 2533.34,-955.8 2533.34,-1135.8"/>
<text xml:space="preserve" text-anchor="start" x="1925.66" y="-1084.8" font-family="Arial" font-size="20.00" fill="#eff6ff">变更计划纯计算</text>
<text xml:space="preserve" text-anchor="start" x="1881.47" y="-1061.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">视图编辑、重命名、脚本与 Canvas</text>
<text xml:space="preserve" text-anchor="start" x="1454.72" y="-1043.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">导入导出的无状态纯计算计划。单次同步调用消费同次逻辑快照、完整读取基准、原分析及具名格式编辑、重构意图或实体操作请求，输出既有强类型操作集合、诊断和实际依赖基准。Editing</text>
<text xml:space="preserve" text-anchor="start" x="1874.38" y="-1025.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">调用 Entities 物化内存候选，Entities</text>
<text xml:space="preserve" text-anchor="start" x="1861.05" y="-1007.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">从候选及未改变依赖准备语义输入，Editing</text>
<text xml:space="preserve" text-anchor="start" x="1734.36" y="-989.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">调用既有纯分析校验候选的受影响绑定后交付；候选不替换工作区快照或写工程。Entities</text>
</g>
<!-- refresh_1 -->
<g id="node11" class="node">
<title>refresh_1</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5598.35,-481 5095.65,-481 5095.65,-301 5598.35,-301 5598.35,-481"/>
<text xml:space="preserve" text-anchor="start" x="5296.99" y="-430" font-family="Arial" font-size="20.00" fill="#eff6ff">唯一派生刷新</text>
<text xml:space="preserve" text-anchor="start" x="5115.7" y="-407" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 提供同次实体基准、源更新删除、派生路径及各展示登记的实际依赖。Views</text>
<text xml:space="preserve" text-anchor="start" x="5122.78" y="-389" font-family="Arial" font-size="15.00" fill="#bfdbfe">调用共享转换并返回派生视图、删除路径和受影响的展示登记。files 的 Canvas</text>
<text xml:space="preserve" text-anchor="start" x="5137.34" y="-371" font-family="Arial" font-size="15.00" fill="#bfdbfe">HTML 发布前交付具名视图给 Host，Host 以固定 1080×2160、时间 0</text>
<text xml:space="preserve" text-anchor="start" x="5163.21" y="-353" font-family="Arial" font-size="15.00" fill="#bfdbfe">和组合根字体及后端调用 Preview，再将同次 PNG 交回 Views</text>
<text xml:space="preserve" text-anchor="start" x="5159.87" y="-335" font-family="Arial" font-size="15.00" fill="#bfdbfe">嵌入展示壳并经实体发布或纠偏。Views 维护成功发布的 Canvas</text>
</g>
<!-- files -->
<g id="node12" class="node">
<title>files</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3496.61,-180 2881.39,-180 2881.39,0 3496.61,0 3496.61,-180"/>
<text xml:space="preserve" text-anchor="start" x="3097.32" y="-120" font-family="Arial" font-size="20.00" fill="#eff6ff">第一层：文件管理与监听</text>
<text xml:space="preserve" text-anchor="start" x="2901.44" y="-97" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有唯一工程根并提供原始字节、实际元数据、目录枚举及四类文件变更原语；实体层唯一编排工程业务</text>
<text xml:space="preserve" text-anchor="start" x="2981.03" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">IO。仅有一份工作区 Effect Cache 管理有界字节内容，键为含 revision</text>
<text xml:space="preserve" text-anchor="start" x="2987.69" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">的 FileMetadata；Chokidar 提供实际变化目录批次；Host 在工作区</text>
<text xml:space="preserve" text-anchor="start" x="2996.87" y="-43" font-family="Arial" font-size="15.00" fill="#bfdbfe">Scope 内装配并单一消费监听，文件层不解析实体或驱动上层业务。</text>
</g>
<!-- script_sources&#45;&gt;assembly -->
<!-- assembly&#45;&gt;refresh_1 -->
<!-- refresh&#45;&gt;transaction -->
<g id="edge9" class="edge">
<title>refresh&#45;&gt;transaction</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3189,-955.93C3189,-912.1 3189,-859.08 3189,-813.94"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3191.63,-814.07 3189,-806.57 3186.38,-814.07 3191.63,-814.07"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3189,-873 3189,-895.8 3370.03,-895.8 3370.03,-873 3189,-873"/>
<text xml:space="preserve" text-anchor="start" x="3192" y="-878.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">重建后核对待恢复提交的预期效果</text>
</g>
<!-- refresh&#45;&gt;state -->
<g id="edge10" class="edge">
<title>refresh&#45;&gt;state</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3642.74,-955.84C3725.08,-930.61 3793.41,-900.23 3820,-865 3895.3,-765.25 3894.42,-684.2 3820,-583.8 3777.3,-526.2 3625.35,-479.05 3481.26,-445.91"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3482.19,-443.43 3474.29,-444.32 3481.02,-448.55 3482.19,-443.43"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3876.14,-702.4 3876.14,-725.2 4057.18,-725.2 4057.18,-702.4 3876.14,-702.4"/>
<text xml:space="preserve" text-anchor="start" x="3879.14" y="-708.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">比较实际重读前后的逻辑实体事实</text>
</g>
<!-- transaction&#45;&gt;state -->
<g id="edge11" class="edge">
<title>transaction&#45;&gt;state</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3189,-623.87C3189,-582.67 3189,-533.56 3189,-491.17"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3191.63,-491.36 3189,-483.86 3186.38,-491.36 3191.63,-491.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3189,-541 3189,-563.8 3428.38,-563.8 3428.38,-541 3189,-541"/>
<text xml:space="preserve" text-anchor="start" x="3192" y="-546.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">提交收尾重读实际文件并更新快照或错误结果</text>
</g>
<!-- state&#45;&gt;files -->
<g id="edge12" class="edge">
<title>state&#45;&gt;files</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3189,-261C3189,-237.31 3189,-212.93 3189,-190.28"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3191.63,-190.34 3189,-182.84 3186.38,-190.34 3191.63,-190.34"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2930.95,-220.25 2930.95,-243.05 3189,-243.05 3189,-220.25 2930.95,-220.25"/>
<text xml:space="preserve" text-anchor="start" x="2933.95" y="-226.05" font-family="Arial" font-size="14.00" fill="#c9c9c9">实体层唯一业务 IO；读取与提交分别授权到文件</text>
</g>
<!-- editing&#45;&gt;ts -->
<g id="edge2" class="edge">
<title>editing&#45;&gt;ts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M770.53,-955.93C683,-910.3 576.38,-854.72 487.58,-808.42"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="489.04,-806.22 481.18,-805.08 486.62,-810.88 489.04,-806.22"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="643.48,-873 643.48,-895.8 852.51,-895.8 852.51,-873 643.48,-873"/>
<text xml:space="preserve" text-anchor="start" x="646.48" y="-878.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">核对当前视图并复用 fromTs 反向转换</text>
</g>
<!-- editing&#45;&gt;html -->
<g id="edge3" class="edge">
<title>editing&#45;&gt;html</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M941,-955.93C941,-912.1 941,-859.08 941,-813.94"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="943.63,-814.07 941,-806.57 938.38,-814.07 943.63,-814.07"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="941,-873 941,-895.8 1219.28,-895.8 1219.28,-873 941,-873"/>
<text xml:space="preserve" text-anchor="start" x="944" y="-878.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">复核独立 Canvas 视图并反向转换编辑后的 HTML</text>
</g>
<!-- editing&#45;&gt;transaction -->
<g id="edge5" class="edge">
<title>editing&#45;&gt;transaction</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1214.21,-965.29C1348.62,-929.94 1513.79,-892.07 1664.63,-873 1760.64,-860.87 2003.53,-872.51 2100,-865 2272.02,-851.6 2458.35,-828.94 2627.43,-805.22"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2627.71,-807.83 2634.77,-804.19 2626.98,-802.63 2627.71,-807.83"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1664.63,-873 1664.63,-895.8 1834,-895.8 1834,-873 1664.63,-873"/>
<text xml:space="preserve" text-anchor="start" x="1667.63" y="-878.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">复用实体提交、重读及工程恢复</text>
</g>
<!-- editing&#45;&gt;logic -->
<g id="edge4" class="edge">
<title>editing&#45;&gt;logic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1139.2,-955.93C1241.39,-910.11 1365.95,-854.27 1469.45,-807.86"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1470.23,-810.39 1476,-804.92 1468.08,-805.6 1470.23,-810.39"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1309,-873 1309,-895.8 1490.03,-895.8 1490.03,-873 1309,-873"/>
<text xml:space="preserve" text-anchor="start" x="1312" y="-878.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">核对原始与候选的符号和调用诊断</text>
</g>
<!-- editing&#45;&gt;change_plan -->
<g id="edge1" class="edge">
<title>editing&#45;&gt;change_plan</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1214.35,-1045.8C1279.57,-1045.8 1351.53,-1045.8 1424.49,-1045.8"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1424.26,-1048.43 1431.76,-1045.8 1424.26,-1043.18 1424.26,-1048.43"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1269.05,-1048.8 1269.05,-1071.6 1380.07,-1071.6 1380.07,-1048.8 1269.05,-1048.8"/>
<text xml:space="preserve" text-anchor="start" x="1272.05" y="-1054.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">统一变更计划与候选</text>
</g>
<!-- change_plan&#45;&gt;logic -->
<g id="edge6" class="edge">
<title>change_plan&#45;&gt;logic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1926.54,-956.04C1907.04,-928.36 1884.28,-898.44 1861,-873 1841.41,-851.59 1819.05,-830.25 1796.81,-810.49"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1798.59,-808.56 1791.23,-805.57 1795.12,-812.5 1798.59,-808.56"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1879.85,-873 1879.85,-895.8 1990.87,-895.8 1990.87,-873 1879.85,-873"/>
<text xml:space="preserve" text-anchor="start" x="1882.85" y="-878.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">只读符号表与调用图</text>
</g>
</g>
</svg>
`;case`preview_flow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1238pt" height="1158pt"
 viewBox="0.00 0.00 1238.00 1158.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1142.85)">
<g id="clust1" class="cluster">
<title>cluster_host</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="172.13,-613.6 172.13,-878.8 732.13,-878.8 732.13,-613.6 172.13,-613.6"/>
<text xml:space="preserve" text-anchor="start" x="180.13" y="-865.9" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">工作区 HOST</text>
</g>
<!-- logic -->
<g id="node1" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="700.58,-825.6 203.68,-825.6 203.68,-645.6 700.58,-645.6 700.58,-825.6"/>
<text xml:space="preserve" text-anchor="start" x="362.11" y="-756.6" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 组合根与受控入口</text>
<text xml:space="preserve" text-anchor="start" x="273.73" y="-733.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer</text>
<text xml:space="preserve" text-anchor="start" x="223.74" y="-715.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由</text>
<text xml:space="preserve" text-anchor="start" x="334.6" y="-697.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 主动分派，工程状态经实体层读取。</text>
</g>
<!-- plugin -->
<g id="node2" class="node">
<title>plugin</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1169,-1127.8 671.25,-1127.8 671.25,-947.8 1169,-947.8 1169,-1127.8"/>
<text xml:space="preserve" text-anchor="start" x="798.97" y="-1076.8" font-family="Arial" font-size="20.00" fill="#eff6ff">VSCode 宿主与 Effect 组合根</text>
<text xml:space="preserve" text-anchor="start" x="809.27" y="-1053.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">绑定原生配置、webview 与同一 Host</text>
<text xml:space="preserve" text-anchor="start" x="750.93" y="-1035.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">生命周期；组件经具名入口获取和关闭，调用方以 try/finally</text>
<text xml:space="preserve" text-anchor="start" x="691.31" y="-1017.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有资源；请求接受具名输入与 AbortSignal，不接收跨模块业务回调。Canvas</text>
<text xml:space="preserve" text-anchor="start" x="723.83" y="-999.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">预览沿用 Host 的 Views、实体资源与唯一 CPU renderer，只展示</text>
<text xml:space="preserve" text-anchor="start" x="734.26" y="-981.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">PNG 和文本，不独立读取或监听工程文件；领域能力交给 Host。</text>
</g>
<!-- preview -->
<g id="node3" class="node">
<title>preview</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1160.64,-502.8 679.61,-502.8 679.61,-322.8 1160.64,-322.8 1160.64,-502.8"/>
<text xml:space="preserve" text-anchor="start" x="850.1" y="-433.8" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas 预览业务</text>
<text xml:space="preserve" text-anchor="start" x="699.67" y="-410.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">接收具名 HTML 视图、viewport、固定字体与显式时间及组合根注入的 CPU</text>
<text xml:space="preserve" text-anchor="start" x="717.16" y="-392.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">后端；只读实体资源与调色板，调用唯一 renderer，交付源身份、PNG</text>
<text xml:space="preserve" text-anchor="start" x="701.34" y="-374.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">结果和完整读取基准。工作区独立拥有预览缓存，不参与视图刷新或文件写出。</text>
</g>
<!-- entities -->
<g id="node4" class="node">
<title>entities</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="550.26,-180 0,-180 0,0 550.26,0 550.26,-180"/>
<text xml:space="preserve" text-anchor="start" x="208.45" y="-129" font-family="Arial" font-size="20.00" fill="#eff6ff">第二层：工程实体</text>
<text xml:space="preserve" text-anchor="start" x="80.1" y="-106" font-family="Arial" font-size="15.00" fill="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID</text>
<text xml:space="preserve" text-anchor="start" x="70.09" y="-88" font-family="Arial" font-size="15.00" fill="#bfdbfe">和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity</text>
<text xml:space="preserve" text-anchor="start" x="139.69" y="-52" font-family="Arial" font-size="15.00" fill="#bfdbfe">与 ToolkitEntity 直接继承，TS/HTML 视图经</text>
<text xml:space="preserve" text-anchor="start" x="234.28" y="-34" font-family="Arial" font-size="15.00" fill="#bfdbfe">ToolkitEntity</text>
</g>
<!-- renderer -->
<g id="node5" class="node">
<title>renderer</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1207.98,-180 660.27,-180 660.27,0 1207.98,0 1207.98,-180"/>
<text xml:space="preserve" text-anchor="start" x="840.21" y="-120" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas CPU 渲染引擎</text>
<text xml:space="preserve" text-anchor="start" x="915.38" y="-97" font-family="Arial" font-size="15.00" fill="#bfdbfe">结构化</text>
<text xml:space="preserve" text-anchor="start" x="696.56" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">CanvasDocument、viewport、资源字节与调色板、固定字体、显式时间输入，经</text>
<text xml:space="preserve" text-anchor="start" x="824.09" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">CanvasKit/Skia CPU surface 输出</text>
<text xml:space="preserve" text-anchor="start" x="680.33" y="-43" font-family="Arial" font-size="15.00" fill="#bfdbfe">PNG、尺寸、资源指纹与诊断。渲染会话拥有临时布局与图形资源；调用方提供完整输入。</text>
</g>
<!-- logic&#45;&gt;preview -->
<g id="edge3" class="edge">
<title>logic&#45;&gt;preview</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M467.56,-646.02C476.54,-616.43 490.69,-585.29 512.94,-562.8 538.16,-537.31 601.01,-510.16 669.97,-486.11"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="670.65,-488.65 676.88,-483.73 668.94,-483.69 670.65,-488.65"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="512.94,-562.8 512.94,-585.6 837.13,-585.6 837.13,-562.8 512.94,-562.8"/>
<text xml:space="preserve" text-anchor="start" x="515.94" y="-568.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">WorkspaceServices.ts 装配预览；Host.ts 提交渲染命令</text>
</g>
<!-- logic&#45;&gt;entities -->
<g id="edge4" class="edge">
<title>logic&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M395.52,-645.67C371.44,-603.84 345.32,-552.35 329.5,-502.8 296.46,-399.26 283.48,-274.9 278.39,-190.13"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="281.01,-190.09 277.96,-182.75 275.77,-190.39 281.01,-190.09"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="329.5,-401.4 329.5,-424.2 624.13,-424.2 624.13,-401.4 329.5,-401.4"/>
<text xml:space="preserve" text-anchor="start" x="332.5" y="-407.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">Host 主动重读实体；WorkspaceServices 读取状态</text>
</g>
<!-- plugin&#45;&gt;logic -->
<g id="edge1" class="edge">
<title>plugin&#45;&gt;logic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M781.61,-947.95C724.2,-911.12 657.52,-868.35 599.23,-830.96"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="600.97,-828.96 593.24,-827.12 598.14,-833.38 600.97,-828.96"/>
</g>
<!-- plugin&#45;&gt;preview -->
<g id="edge2" class="edge">
<title>plugin&#45;&gt;preview</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M920.13,-947.87C920.13,-832.8 920.13,-632.9 920.13,-513.02"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="922.75,-513.27 920.13,-505.77 917.5,-513.27 922.75,-513.27"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="920.13,-724.2 920.13,-747 1091.83,-747 1091.83,-724.2 920.13,-724.2"/>
<text xml:space="preserve" text-anchor="start" x="923.13" y="-730" font-family="Arial" font-size="14.00" fill="#c9c9c9">组合扩展固定字体与 CPU 后端</text>
</g>
<!-- preview&#45;&gt;entities -->
<g id="edge5" class="edge">
<title>preview&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M741.32,-322.87C654.81,-279.84 550.96,-228.19 463.26,-184.57"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="464.6,-182.31 456.72,-181.32 462.27,-187.01 464.6,-182.31"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="616.97,-240 616.97,-262.8 716.32,-262.8 716.32,-240 616.97,-240"/>
<text xml:space="preserve" text-anchor="start" x="619.97" y="-245.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">预览只读实体资源</text>
</g>
<!-- preview&#45;&gt;renderer -->
<g id="edge6" class="edge">
<title>preview&#45;&gt;renderer</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M924.01,-322.87C925.81,-281.67 927.95,-232.56 929.8,-190.17"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="932.42,-190.46 930.12,-182.85 927.17,-190.23 932.42,-190.46"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="927.55,-240 927.55,-262.8 1026.9,-262.8 1026.9,-240 927.55,-240"/>
<text xml:space="preserve" text-anchor="start" x="930.55" y="-245.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">复用唯一渲染引擎</text>
</g>
</g>
</svg>
`;case`bescript_first_layer`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1233pt" height="1171pt"
 viewBox="0.00 0.00 1233.00 1171.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1156.25)">
<g id="clust1" class="cluster">
<title>cluster_conversion</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="169,-868 169,-1133.2 749,-1133.2 749,-868 169,-868"/>
<text xml:space="preserve" text-anchor="start" x="177" y="-1120.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">三层纯转换设计</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_ast</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="593,-568 593,-833.2 1047,-833.2 1047,-568 593,-568"/>
<text xml:space="preserve" text-anchor="start" x="601" y="-820.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">局部 AST 层</text>
</g>
<g id="clust3" class="cluster">
<title>cluster_text</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-260 8,-541.2 996,-541.2 996,-260 8,-260"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-528.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">原版文本层</text>
</g>
<!-- first -->
<g id="node1" class="node">
<title>first</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="716.6,-1080 201.4,-1080 201.4,-900 716.6,-900 716.6,-1080"/>
<text xml:space="preserve" text-anchor="start" x="333.97" y="-1011" font-family="Arial" font-size="20.00" fill="#eff6ff">BEScript 文本与局部 AST 转换</text>
<text xml:space="preserve" text-anchor="start" x="430.65" y="-988" font-family="Arial" font-size="15.00" fill="#bfdbfe">Issue 45</text>
<text xml:space="preserve" text-anchor="start" x="221.45" y="-970" font-family="Arial" font-size="15.00" fill="#bfdbfe">的实现归属：唯一正文词法、控制结构、调用与反向序列化入口；依赖文本合同和局部</text>
<text xml:space="preserve" text-anchor="start" x="401.9" y="-952" font-family="Arial" font-size="15.00" fill="#bfdbfe">AST，不依赖 Host</text>
</g>
<!-- local_ast -->
<g id="node2" class="node">
<title>local_ast</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1015.09,-780 624.91,-780 624.91,-600 1015.09,-600 1015.09,-780"/>
<text xml:space="preserve" text-anchor="start" x="781.1" y="-693" font-family="Arial" font-size="20.00" fill="#eff6ff">局部 AST</text>
<text xml:space="preserve" text-anchor="start" x="644.97" y="-670" font-family="Arial" font-size="15.00" fill="#bfdbfe">承载局部脚本语句与源码布局；不保存跨工程身份或进程缓存。</text>
</g>
<!-- code_file -->
<g id="node3" class="node">
<title>code_file</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="425.84,-480 48.16,-480 48.16,-300 425.84,-300 425.84,-480"/>
<text xml:space="preserve" text-anchor="start" x="193.09" y="-393" font-family="Arial" font-size="20.00" fill="#eff6ff">.code 文件</text>
<text xml:space="preserve" text-anchor="start" x="68.22" y="-370" font-family="Arial" font-size="15.00" fill="#bfdbfe">解析文件版本、头部与原始正文；正文语义交由第一层转换。</text>
</g>
<!-- vocabulary -->
<g id="node4" class="node">
<title>vocabulary</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="955.68,-480 536.32,-480 536.32,-300 955.68,-300 955.68,-480"/>
<text xml:space="preserve" text-anchor="start" x="704.33" y="-393" font-family="Arial" font-size="20.00" fill="#eff6ff">类型与转义</text>
<text xml:space="preserve" text-anchor="start" x="556.38" y="-370" font-family="Arial" font-size="15.00" fill="#bfdbfe">定义 BEScript 词汇类型与有限转义；不解析控制结构或读取工程。</text>
</g>
<!-- bescript -->
<g id="node5" class="node">
<title>bescript</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1141.59,-180 726.41,-180 726.41,0 1141.59,0 1141.59,-180"/>
<text xml:space="preserve" text-anchor="start" x="858.98" y="-93" font-family="Arial" font-size="20.00" fill="#eff6ff">BEScript 内部格式</text>
<text xml:space="preserve" text-anchor="start" x="746.46" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">约束文本、AST 和 TS 转换的保真行为；不承担 Host 生命周期。</text>
</g>
<!-- first&#45;&gt;local_ast -->
<g id="edge1" class="edge">
<title>first&#45;&gt;local_ast</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M566.33,-900.4C609.86,-864.47 660.22,-822.9 704.54,-786.31"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="706.01,-788.5 710.12,-781.7 702.67,-784.45 706.01,-788.5"/>
</g>
<!-- first&#45;&gt;code_file -->
<g id="edge2" class="edge">
<title>first&#45;&gt;code_file</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M408.04,-900.16C396.7,-878.62 385.3,-855.39 376,-833.2 327.86,-718.39 287.14,-580.86 262.46,-489.99"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="265.03,-489.45 260.54,-482.89 259.96,-490.82 265.03,-489.45"/>
</g>
<!-- first&#45;&gt;vocabulary -->
<g id="edge3" class="edge">
<title>first&#45;&gt;vocabulary</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M467.45,-900.35C479.05,-811.36 505.81,-672.8 566,-568 582.72,-538.9 605.54,-511.37 629.32,-487.07"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="631.15,-488.95 634.58,-481.78 627.43,-485.25 631.15,-488.95"/>
</g>
<!-- first&#45;&gt;bescript -->
<g id="edge4" class="edge">
<title>first&#45;&gt;bescript</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M716.6,-952.53C862.16,-926.57 1024.65,-886.76 1074,-833.2 1247.25,-645.16 1227.4,-493.4 1123,-260 1110.89,-232.93 1092.06,-208.39 1070.89,-186.94"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1072.97,-185.31 1065.78,-181.91 1069.28,-189.05 1072.97,-185.31"/>
</g>
<!-- local_ast&#45;&gt;code_file -->
<g id="edge5" class="edge">
<title>local_ast&#45;&gt;code_file</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M625.07,-609.6C577.33,-588.63 526.81,-565.13 481,-541.2 448.56,-524.25 414.61,-504.64 382.7,-485.29"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="384.11,-483.07 376.34,-481.41 381.38,-487.56 384.11,-483.07"/>
</g>
<!-- local_ast&#45;&gt;vocabulary -->
<g id="edge6" class="edge">
<title>local_ast&#45;&gt;vocabulary</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M798,-600.4C789.35,-565.58 779.39,-525.47 770.52,-489.73"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="773.13,-489.36 768.77,-482.71 768.03,-490.63 773.13,-489.36"/>
</g>
<!-- local_ast&#45;&gt;bescript -->
<g id="edge7" class="edge">
<title>local_ast&#45;&gt;bescript</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M976.86,-600.07C995.41,-582.96 1011.73,-563.35 1023,-541.2 1079.68,-429.82 1052.99,-381.33 1023,-260 1017.05,-235.95 1007,-211.55 995.74,-189.04"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="998.17,-188.02 992.41,-182.55 993.5,-190.42 998.17,-188.02"/>
</g>
<!-- code_file&#45;&gt;vocabulary -->
<g id="edge8" class="edge">
<title>code_file&#45;&gt;vocabulary</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M425.39,-390C458.97,-390 492.54,-390 526.12,-390"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="526.01,-392.63 533.51,-390 526.01,-387.38 526.01,-392.63"/>
</g>
<!-- code_file&#45;&gt;bescript -->
<g id="edge9" class="edge">
<title>code_file&#45;&gt;bescript</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M397.97,-300.15C425.38,-286.11 453.78,-272.21 481,-260 556.65,-226.06 641.36,-193.15 716.88,-165.53"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="717.53,-168.09 723.67,-163.06 715.73,-163.16 717.53,-168.09"/>
</g>
<!-- vocabulary&#45;&gt;bescript -->
<g id="edge10" class="edge">
<title>vocabulary&#45;&gt;bescript</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M801.9,-300.4C824.14,-265.14 849.81,-224.44 872.58,-188.36"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="874.6,-190.08 876.38,-182.34 870.16,-187.28 874.6,-190.08"/>
</g>
</g>
</svg>
`;case`bescript_second_layer`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1905pt" height="1171pt"
 viewBox="0.00 0.00 1905.00 1171.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1156.25)">
<g id="clust1" class="cluster">
<title>cluster_conversion</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="442.09,-868 442.09,-1133.2 1208.09,-1133.2 1208.09,-868 442.09,-868"/>
<text xml:space="preserve" text-anchor="start" x="450.09" y="-1120.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">三层纯转换设计</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_context</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="520.09,-568 520.09,-833.2 974.09,-833.2 974.09,-568 520.09,-568"/>
<text xml:space="preserve" text-anchor="start" x="528.09" y="-820.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">零件上下文层</text>
</g>
<g id="clust3" class="cluster">
<title>cluster_ast</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="1237.09,-268 1237.09,-533.2 1691.09,-533.2 1691.09,-268 1237.09,-268"/>
<text xml:space="preserve" text-anchor="start" x="1245.09" y="-520.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">局部 AST 层</text>
</g>
<!-- second -->
<g id="node1" class="node">
<title>second</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1176.46,-1080 473.72,-1080 473.72,-900 1176.46,-900 1176.46,-1080"/>
<text xml:space="preserve" text-anchor="start" x="688.94" y="-1029" font-family="Arial" font-size="20.00" fill="#eff6ff">Context 与官方 TS AST 业务转换</text>
<text xml:space="preserve" text-anchor="start" x="692.96" y="-1006" font-family="Arial" font-size="15.00" fill="#bfdbfe">Issue 46 的实现归属：DeviceTsConverter</text>
<text xml:space="preserve" text-anchor="start" x="656.7" y="-988" font-family="Arial" font-size="15.00" fill="#bfdbfe">组合零件外壳、全局变量与组，单向调用 MethodMapping</text>
<text xml:space="preserve" text-anchor="start" x="628.79" y="-970" font-family="Arial" font-size="15.00" fill="#bfdbfe">完成方法来源、签名、可见性及正文双向映射；变量、调用和 Canvas</text>
<text xml:space="preserve" text-anchor="start" x="722.14" y="-952" font-family="Arial" font-size="15.00" fill="#bfdbfe">各由所属映射负责。仅消费 Context</text>
<text xml:space="preserve" text-anchor="start" x="493.78" y="-934" font-family="Arial" font-size="15.00" fill="#bfdbfe">与显式语义输入，不读取工程或缓存；可接受第三层传入的同身份官方方法节点以避免重复生成，不持有缓存或失效规则</text>
</g>
<!-- device_context -->
<g id="node2" class="node">
<title>device_context</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="942.18,-780 552,-780 552,-600 942.18,-600 942.18,-780"/>
<text xml:space="preserve" text-anchor="start" x="613.73" y="-693" font-family="Arial" font-size="20.00" fill="#eff6ff">全局变量、零件元数据与零件上下文</text>
<text xml:space="preserve" text-anchor="start" x="572.06" y="-670" font-family="Arial" font-size="15.00" fill="#bfdbfe">承载调用方提供的变量、元数据和脚本关联；不现场查询工程。</text>
</g>
<!-- local_ast -->
<g id="node3" class="node">
<title>local_ast</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1659.18,-480 1269,-480 1269,-300 1659.18,-300 1659.18,-480"/>
<text xml:space="preserve" text-anchor="start" x="1425.19" y="-393" font-family="Arial" font-size="20.00" fill="#eff6ff">局部 AST</text>
<text xml:space="preserve" text-anchor="start" x="1289.06" y="-370" font-family="Arial" font-size="15.00" fill="#bfdbfe">承载局部脚本语句与源码布局；不保存跨工程身份或进程缓存。</text>
</g>
<!-- tests -->
<g id="node4" class="node">
<title>tests</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="390.18,-180 0,-180 0,0 390.18,0 390.18,-180"/>
<text xml:space="preserve" text-anchor="start" x="145.08" y="-93" font-family="Arial" font-size="20.00" fill="#eff6ff">工程格式测试</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">验证工程格式纯计算的合法、非法与保真行为；不修改源夹具。</text>
</g>
<!-- logic_1 -->
<g id="node5" class="node">
<title>logic_1</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="994.27,-180 499.91,-180 499.91,0 994.27,0 994.27,-180"/>
<text xml:space="preserve" text-anchor="start" x="594.29" y="-93" font-family="Arial" font-size="20.00" fill="#eff6ff">工程设置、路径、GUID 与权威逻辑实体</text>
<text xml:space="preserve" text-anchor="start" x="519.97" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">解析工程设置、路径、GUID 与逻辑实体合同；输入由调用方提供，不读取工程。</text>
</g>
<!-- logic -->
<g id="node6" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1481.79,-780 1052.39,-780 1052.39,-600 1481.79,-600 1481.79,-780"/>
<text xml:space="preserve" text-anchor="start" x="1217.08" y="-693" font-family="Arial" font-size="20.00" fill="#eff6ff">四向格式转换</text>
<text xml:space="preserve" text-anchor="start" x="1072.45" y="-670" font-family="Arial" font-size="15.00" fill="#bfdbfe">以 Canvas 节点为中心的纯计算。Base64 是原版旧数据兼容格式。</text>
</g>
<!-- bescript -->
<g id="node7" class="node">
<title>bescript</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1874.68,-180 1459.5,-180 1459.5,0 1874.68,0 1874.68,-180"/>
<text xml:space="preserve" text-anchor="start" x="1592.07" y="-93" font-family="Arial" font-size="20.00" fill="#eff6ff">BEScript 内部格式</text>
<text xml:space="preserve" text-anchor="start" x="1479.55" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">约束文本、AST 和 TS 转换的保真行为；不承担 Host 生命周期。</text>
</g>
<!-- second&#45;&gt;device_context -->
<g id="edge3" class="edge">
<title>second&#45;&gt;device_context</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M801.9,-900.4C792.79,-865.58 782.29,-825.47 772.93,-789.73"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="775.53,-789.3 771.09,-782.7 770.45,-790.62 775.53,-789.3"/>
</g>
<!-- second&#45;&gt;local_ast -->
<g id="edge4" class="edge">
<title>second&#45;&gt;local_ast</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1176.07,-953.59C1331.39,-929.96 1489.69,-892.1 1537.09,-833.2 1615.43,-735.87 1566.77,-586.67 1519.62,-488.96"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1522.05,-487.96 1516.39,-482.38 1517.34,-490.27 1522.05,-487.96"/>
</g>
<!-- second&#45;&gt;logic_1 -->
<g id="edge5" class="edge">
<title>second&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M558.13,-900.07C532.54,-881.72 509.91,-859.67 493.09,-833.2 359.81,-623.43 545.61,-335.59 663.31,-187.57"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="665.03,-189.62 667.67,-182.12 660.93,-186.34 665.03,-189.62"/>
</g>
<!-- second&#45;&gt;logic -->
<g id="edge2" class="edge">
<title>second&#45;&gt;logic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M956.81,-900.2C1010.3,-864.13 1072.18,-822.41 1126.55,-785.76"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1127.94,-787.98 1132.69,-781.61 1125.01,-783.63 1127.94,-787.98"/>
</g>
<!-- second&#45;&gt;bescript -->
<g id="edge6" class="edge">
<title>second&#45;&gt;bescript</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1176.33,-959.27C1365.21,-936.22 1573.06,-897.1 1641.09,-833.2 1816.1,-668.81 1750.25,-350.84 1701.35,-189.72"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1703.91,-189.1 1699.19,-182.7 1698.89,-190.64 1703.91,-189.1"/>
</g>
<!-- device_context&#45;&gt;local_ast -->
<g id="edge7" class="edge">
<title>device_context&#45;&gt;local_ast</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M918.52,-600.13C944.47,-588.41 971.21,-577.27 997.09,-568 1059.08,-545.8 1078.71,-554.28 1141.09,-533.2 1182.82,-519.1 1226.59,-501.7 1267.96,-483.97"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1268.96,-486.4 1274.81,-481.02 1266.88,-481.58 1268.96,-486.4"/>
</g>
<!-- device_context&#45;&gt;logic_1 -->
<g id="edge8" class="edge">
<title>device_context&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M747.09,-600.12C747.09,-490.48 747.09,-304.62 747.09,-190.37"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="749.72,-190.41 747.09,-182.91 744.47,-190.41 749.72,-190.41"/>
</g>
<!-- device_context&#45;&gt;bescript -->
<g id="edge9" class="edge">
<title>device_context&#45;&gt;bescript</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M825.57,-600.41C912.05,-507.23 1059,-361.41 1210.09,-268 1283.89,-222.37 1371.42,-185.01 1450.02,-156.57"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1450.54,-159.17 1456.71,-154.17 1448.76,-154.23 1450.54,-159.17"/>
</g>
<!-- local_ast&#45;&gt;logic_1 -->
<g id="edge10" class="edge">
<title>local_ast&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1269.11,-307.96C1176.81,-269.6 1066.1,-223.59 970.43,-183.83"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="971.66,-181.49 963.72,-181.04 969.64,-186.34 971.66,-181.49"/>
</g>
<!-- local_ast&#45;&gt;bescript -->
<g id="edge11" class="edge">
<title>local_ast&#45;&gt;bescript</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1524.45,-300.4C1548.47,-265.14 1576.19,-224.44 1600.77,-188.36"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1602.86,-189.95 1604.91,-182.28 1598.52,-187 1602.86,-189.95"/>
</g>
<!-- tests&#45;&gt;logic_1 -->
<g id="edge1" class="edge">
<title>tests&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M389.96,-90C423.25,-90 456.55,-90 489.84,-90"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="489.64,-92.63 497.14,-90 489.64,-87.38 489.64,-92.63"/>
</g>
</g>
</svg>
`;case`bescript_third_layer`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1877pt" height="1568pt"
 viewBox="0.00 0.00 1877.00 1568.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1552.85)">
<g id="clust1" class="cluster">
<title>cluster_host</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="739,-1264.6 739,-1529.8 1299,-1529.8 1299,-1264.6 739,-1264.6"/>
<text xml:space="preserve" text-anchor="start" x="747" y="-1516.9" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">工作区 HOST</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_conversion</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="564,-585 564,-866.2 1839,-866.2 1839,-585 564,-585"/>
<text xml:space="preserve" text-anchor="start" x="572" y="-853.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">仅缓存状态的转换服务</text>
</g>
<g id="clust3" class="cluster">
<title>cluster_script</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-269 8,-534.2 924,-534.2 924,-269 8,-269"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-521.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">BESCRIPT 纯计算包</text>
</g>
<!-- logic -->
<g id="node1" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1267.45,-1476.6 770.55,-1476.6 770.55,-1296.6 1267.45,-1296.6 1267.45,-1476.6"/>
<text xml:space="preserve" text-anchor="start" x="928.98" y="-1407.6" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 组合根与受控入口</text>
<text xml:space="preserve" text-anchor="start" x="840.6" y="-1384.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer</text>
<text xml:space="preserve" text-anchor="start" x="790.61" y="-1366.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由</text>
<text xml:space="preserve" text-anchor="start" x="901.48" y="-1348.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 主动分派，工程状态经实体层读取。</text>
</g>
<!-- ts -->
<g id="node2" class="node">
<title>ts</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1124.11,-805 603.89,-805 603.89,-625 1124.11,-625 1124.11,-805"/>
<text xml:space="preserve" text-anchor="start" x="770.65" y="-745" font-family="Arial" font-size="20.00" fill="#eff6ff">零件与 TS 视图双向转换</text>
<text xml:space="preserve" text-anchor="start" x="709.8" y="-722" font-family="Arial" font-size="15.00" fill="#bfdbfe">内部零件实体与 TS 视图双向转换，消费完整 Context</text>
<text xml:space="preserve" text-anchor="start" x="623.95" y="-704" font-family="Arial" font-size="15.00" fill="#bfdbfe">和显式语义依据，以同次打印状态交付正文、位置映射与独立索引声明。共享 Canvas</text>
<text xml:space="preserve" text-anchor="start" x="678.12" y="-686" font-family="Arial" font-size="15.00" fill="#bfdbfe">服务完成内联双向转换。工作区 Scope 按零件路径持有官方 AST</text>
<text xml:space="preserve" text-anchor="start" x="732.72" y="-668" font-family="Arial" font-size="15.00" fill="#bfdbfe">与片段状态，视图层统一驱动更新、删除与释放</text>
</g>
<!-- canvas -->
<g id="node3" class="node">
<title>canvas</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1799.19,-805 1364.81,-805 1364.81,-625 1799.19,-625 1799.19,-805"/>
<text xml:space="preserve" text-anchor="start" x="1454.19" y="-736" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas 与 HTML 片段双向转换</text>
<text xml:space="preserve" text-anchor="start" x="1449.87" y="-713" font-family="Arial" font-size="15.00" fill="#bfdbfe">Canvas 实体、Base64 与 Hjson 和 HTML</text>
<text xml:space="preserve" text-anchor="start" x="1384.86" y="-695" font-family="Arial" font-size="15.00" fill="#bfdbfe">片段六向互转；资源读取经实体层，唯一原生 Effect Cache 归工作区</text>
<text xml:space="preserve" text-anchor="start" x="1460.71" y="-677" font-family="Arial" font-size="15.00" fill="#bfdbfe">Scope，按方向、输入和实际资源指纹失效</text>
</g>
<!-- third -->
<g id="node4" class="node">
<title>third</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="892.39,-481 39.61,-481 39.61,-301 892.39,-301 892.39,-481"/>
<text xml:space="preserve" text-anchor="start" x="355.98" y="-412" font-family="Arial" font-size="20.00" fill="#eff6ff">官方 TS 解析打印与局部装配</text>
<text xml:space="preserve" text-anchor="start" x="305.94" y="-389" font-family="Arial" font-size="15.00" fill="#bfdbfe">Issue 47 的实现归属：官方 parser、factory、printer</text>
<text xml:space="preserve" text-anchor="start" x="59.67" y="-371" font-family="Arial" font-size="15.00" fill="#bfdbfe">和有独立差分依据的局部片段装配；以第二层投影的来源与方法绑定按实际装配文本交付逐行映射。规范打印和原文恢复各自计算坐标。缓存状态由</text>
<text xml:space="preserve" text-anchor="start" x="283.46" y="-353" font-family="Arial" font-size="15.00" fill="#bfdbfe">TS 转换服务显式传入，无进程全局状态，无 BEScript 业务解释</text>
</g>
<!-- view_service -->
<g id="node5" class="node">
<title>view_service</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1269.11,-1137 768.89,-1137 768.89,-957 1269.11,-957 1269.11,-1137"/>
<text xml:space="preserve" text-anchor="start" x="927.32" y="-1077" font-family="Arial" font-size="20.00" fill="#eff6ff">第三层：视图关联与交付</text>
<text xml:space="preserve" text-anchor="start" x="788.95" y="-1054" font-family="Arial" font-size="15.00" fill="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context</text>
<text xml:space="preserve" text-anchor="start" x="854.38" y="-1036" font-family="Arial" font-size="15.00" fill="#bfdbfe">与基准，经共享转换交付视图。files 在启动时对照已有 TS</text>
<text xml:space="preserve" text-anchor="start" x="804.38" y="-1018" font-family="Arial" font-size="15.00" fill="#bfdbfe">产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory</text>
<text xml:space="preserve" text-anchor="start" x="868.97" y="-1000" font-family="Arial" font-size="15.00" fill="#bfdbfe">按需读取。缓存归转换服务，源数据与派生数据隔离。</text>
</g>
<!-- bescript -->
<g id="node6" class="node">
<title>bescript</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1265.59,-180 850.41,-180 850.41,0 1265.59,0 1265.59,-180"/>
<text xml:space="preserve" text-anchor="start" x="982.98" y="-93" font-family="Arial" font-size="20.00" fill="#eff6ff">BEScript 内部格式</text>
<text xml:space="preserve" text-anchor="start" x="870.46" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">约束文本、AST 和 TS 转换的保真行为；不承担 Host 生命周期。</text>
</g>
<!-- logic&#45;&gt;ts -->
<g id="edge2" class="edge">
<title>logic&#45;&gt;ts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M770.62,-1345.11C648.34,-1311.28 511.54,-1249.51 437.27,-1137 393.2,-1070.24 396.94,-1026.09 437.27,-957 474.24,-893.66 534.69,-845.65 598.62,-809.83"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="599.71,-812.23 605.01,-806.32 597.17,-807.63 599.71,-812.23"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="437.27,-1035.6 437.27,-1058.4 714,-1058.4 714,-1035.6 437.27,-1035.6"/>
<text xml:space="preserve" text-anchor="start" x="440.27" y="-1041.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">WorkspaceServices.ts 仅装配；缓存由视图驱动</text>
</g>
<!-- logic&#45;&gt;canvas -->
<g id="edge3" class="edge">
<title>logic&#45;&gt;canvas</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1212.04,-1296.65C1239.69,-1279.08 1266.38,-1259.03 1289,-1236.6 1412.79,-1113.84 1500.35,-927.83 1545.88,-814.56"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1548.29,-815.6 1548.63,-807.66 1543.41,-813.65 1548.29,-815.6"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1481.31,-1035.6 1481.31,-1058.4 1711.36,-1058.4 1711.36,-1035.6 1481.31,-1035.6"/>
<text xml:space="preserve" text-anchor="start" x="1484.31" y="-1041.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">WorkspaceServices.ts 仅装配共享转换</text>
</g>
<!-- logic&#45;&gt;view_service -->
<g id="edge1" class="edge">
<title>logic&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1019,-1296.9C1019,-1250.94 1019,-1194.67 1019,-1147.27"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1021.63,-1147.51 1019,-1140.01 1016.38,-1147.51 1021.63,-1147.51"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1019,-1197 1019,-1236.6 1262.28,-1236.6 1262.28,-1197 1019,-1197"/>
<text xml:space="preserve" text-anchor="start" x="1022" y="-1219.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">Host 提交同次重读与展示依赖，消费 Views</text>
<text xml:space="preserve" text-anchor="start" x="1022" y="-1202.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">返回的派生视图、删除路径和展示影响</text>
</g>
<!-- ts&#45;&gt;canvas -->
<g id="edge5" class="edge">
<title>ts&#45;&gt;canvas</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1123.98,-715C1199.5,-715 1281.37,-715 1354.72,-715"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1354.49,-717.63 1361.99,-715 1354.49,-712.38 1354.49,-717.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1178.83,-718 1178.83,-740.8 1310.09,-740.8 1310.09,-718 1178.83,-718"/>
<text xml:space="preserve" text-anchor="start" x="1181.83" y="-723.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">内部 Canvas 双向转换</text>
</g>
<!-- ts&#45;&gt;third -->
<g id="edge6" class="edge">
<title>ts&#45;&gt;third</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M754.19,-625.16C701.23,-582.31 637.64,-530.86 583.68,-487.21"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="585.63,-485.41 578.15,-482.73 582.33,-489.49 585.63,-485.41"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="676.93,-542.2 676.93,-565 801.95,-565 801.95,-542.2 676.93,-542.2"/>
<text xml:space="preserve" text-anchor="start" x="679.93" y="-548" font-family="Arial" font-size="14.00" fill="#c9c9c9">官方 TS 解析打印合同</text>
</g>
<!-- ts&#45;&gt;bescript -->
<g id="edge7" class="edge">
<title>ts&#45;&gt;bescript</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M911.68,-625.07C925.68,-596.59 940.13,-564.56 951,-534.2 992.29,-418.85 1022.77,-280.96 1040.41,-189.96"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1042.99,-190.49 1041.82,-182.63 1037.83,-189.5 1042.99,-190.49"/>
</g>
<!-- third&#45;&gt;bescript -->
<g id="edge8" class="edge">
<title>third&#45;&gt;bescript</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M642.02,-301.1C714.66,-264.41 798.91,-221.86 872.51,-184.68"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="873.68,-187.03 879.19,-181.31 871.31,-182.35 873.68,-187.03"/>
</g>
<!-- view_service&#45;&gt;ts -->
<g id="edge4" class="edge">
<title>view_service&#45;&gt;ts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M977.26,-957.13C956.5,-912.93 931.35,-859.39 910.03,-814"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="912.53,-813.15 906.97,-807.48 907.78,-815.38 912.53,-813.15"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="946.15,-874.2 946.15,-897 1103.84,-897 1103.84,-874.2 946.15,-874.2"/>
<text xml:space="preserve" text-anchor="start" x="949.15" y="-880" font-family="Arial" font-size="14.00" fill="#c9c9c9">视图唯一驱动转换与缓存释放</text>
</g>
</g>
</svg>
`;case`index`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1063pt" height="1178pt"
 viewBox="0.00 0.00 1063.00 1178.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1163.45)">
<!-- frontend -->
<g id="node1" class="node">
<title>frontend</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="793.21,-1148.4 359.66,-1148.4 359.66,-968.4 793.21,-968.4 793.21,-1148.4"/>
<text xml:space="preserve" text-anchor="start" x="526.43" y="-1061.4" font-family="Arial" font-size="20.00" fill="#eff6ff">单一前端扩展</text>
<text xml:space="preserve" text-anchor="start" x="379.72" y="-1038.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">提供 VS Code 配置、侧栏与 Host 接入；领域状态保留在 Toolkit。</text>
</g>
<!-- toolkit -->
<g id="node2" class="node">
<title>toolkit</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="672.04,-825.6 196.84,-825.6 196.84,-645.6 672.04,-645.6 672.04,-825.6"/>
<text xml:space="preserve" text-anchor="start" x="334.96" y="-738.6" font-family="Arial" font-size="20.00" fill="#eff6ff">Toolkit TypeScript 产品</text>
<text xml:space="preserve" text-anchor="start" x="216.89" y="-715.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">拥有工程 Host、实体与业务服务及接入合同；前端与渲染器按声明边界消费。</text>
</g>
<!-- pure -->
<g id="node3" class="node">
<title>pure</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="932.06,-180 166.81,-180 166.81,0 932.06,0 932.06,-180"/>
<text xml:space="preserve" text-anchor="start" x="507.76" y="-93" font-family="Arial" font-size="20.00" fill="#eff6ff">业务纯计算</text>
<text xml:space="preserve" text-anchor="start" x="186.87" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">无状态纯函数。完整输入由调用者提供，同样输入产生同样结果，不读取文件、网络、配置、环境变量、当前时间或进程全局状态。</text>
</g>
<!-- canvas -->
<g id="node4" class="node">
<title>canvas</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="515.38,-502.8 113.5,-502.8 113.5,-322.8 515.38,-322.8 515.38,-502.8"/>
<text xml:space="preserve" text-anchor="start" x="244.41" y="-415.8" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas 渲染产品</text>
<text xml:space="preserve" text-anchor="start" x="133.55" y="-392.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">组织 Canvas 渲染行为验证；正式渲染逻辑由 renderer 拥有。</text>
</g>
<!-- frontend&#45;&gt;toolkit -->
<g id="edge1" class="edge">
<title>frontend&#45;&gt;toolkit</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M458.14,-968.74C441.59,-950.72 427,-930.44 417.44,-908.4 407.69,-885.9 405.91,-860.24 408,-835.73"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="410.6,-836.05 408.8,-828.32 405.38,-835.49 410.6,-836.05"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="417.44,-885.6 417.44,-908.4 444.44,-908.4 444.44,-885.6 417.44,-885.6"/>
<text xml:space="preserve" text-anchor="start" x="420.44" y="-893.8" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- frontend&#45;&gt;pure -->
<g id="edge2" class="edge">
<title>frontend&#45;&gt;pure</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M739.4,-968.42C758.7,-951.07 775.68,-931.1 787.44,-908.4 792.1,-899.4 787.66,-895.73 787.44,-885.6 781.21,-598.46 896.76,-492.25 759.44,-240 748.73,-220.34 734.18,-202.67 717.69,-186.96"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="719.52,-185.07 712.22,-181.93 715.97,-188.94 719.52,-185.07"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="820.4,-562.8 820.4,-585.6 1033.35,-585.6 1033.35,-562.8 820.4,-562.8"/>
<text xml:space="preserve" text-anchor="start" x="823.4" y="-568.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">生成扩展测试使用的原生 Canvas 文件</text>
</g>
<!-- toolkit&#45;&gt;frontend -->
<g id="edge3" class="edge">
<title>toolkit&#45;&gt;frontend</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M473.76,-825.43C492.1,-866.88 514,-916.34 532.85,-958.93"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="530.41,-959.9 535.85,-965.7 535.21,-957.78 530.41,-959.9"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="509.7,-885.6 509.7,-908.4 760.74,-908.4 760.74,-885.6 509.7,-885.6"/>
<text xml:space="preserve" text-anchor="start" x="512.7" y="-891.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">通过原生配置适配验证当前值、边界与读取失败</text>
</g>
<!-- toolkit&#45;&gt;pure -->
<g id="edge5" class="edge">
<title>toolkit&#45;&gt;pure</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M197.01,-650.8C131.81,-615.61 68.83,-567.43 31.44,-502.8 -8.61,-433.55 -12.06,-389.93 31.44,-322.8 70.53,-262.49 129.4,-217.73 193.6,-184.55"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="194.49,-187.05 199.99,-181.32 192.11,-182.36 194.49,-187.05"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="31.44,-401.4 31.44,-424.2 58.44,-424.2 58.44,-401.4 31.44,-401.4"/>
<text xml:space="preserve" text-anchor="start" x="34.44" y="-409.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- toolkit&#45;&gt;canvas -->
<g id="edge4" class="edge">
<title>toolkit&#45;&gt;canvas</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M401.17,-645.67C385.69,-604.29 367.24,-554.95 351.33,-512.43"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="353.81,-511.57 348.73,-505.46 348.9,-513.41 353.81,-511.57"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="378.04,-562.8 378.04,-585.6 405.03,-585.6 405.03,-562.8 378.04,-562.8"/>
<text xml:space="preserve" text-anchor="start" x="381.04" y="-571" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- pure&#45;&gt;toolkit -->
<g id="edge7" class="edge">
<title>pure&#45;&gt;toolkit</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M653.22,-179.61C670.82,-204.47 681.69,-232.93 675.44,-262.8 646.29,-402.13 564.31,-545.42 504.03,-636.97"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="501.89,-635.44 499.94,-643.14 506.27,-638.34 501.89,-635.44"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="659.39,-401.4 659.39,-424.2 686.38,-424.2 686.38,-401.4 659.39,-401.4"/>
<text xml:space="preserve" text-anchor="start" x="662.39" y="-409.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- canvas&#45;&gt;pure -->
<g id="edge6" class="edge">
<title>canvas&#45;&gt;pure</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M316.12,-322.82C319.98,-294.68 327.82,-264.54 343.04,-240 355.22,-220.37 371.04,-202.54 388.49,-186.59"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="389.93,-188.83 393.8,-181.89 386.45,-184.9 389.93,-188.83"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="343.04,-240 343.04,-262.8 652.44,-262.8 652.44,-240 343.04,-240"/>
<text xml:space="preserve" text-anchor="start" x="346.04" y="-245.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">由真实转换构造合法文档，以二进制前后比较验证输入保真</text>
</g>
</g>
</svg>
`;case`runtime`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="10682pt" height="3093pt"
 viewBox="0.00 0.00 10682.00 3093.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 3078.45)">
<!-- pi_plugin -->
<g id="node1" class="node">
<title>pi_plugin</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="616.35,-3063.4 133.65,-3063.4 133.65,-2883.4 616.35,-2883.4 616.35,-3063.4"/>
<text xml:space="preserve" text-anchor="start" x="279.98" y="-2985.4" font-family="Arial" font-size="20.00" fill="#eff6ff">Pi 官方扩展适配（搁置）</text>
<text xml:space="preserve" text-anchor="start" x="204.14" y="-2962.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">只保留 Pi 进程内扩展、memory Host、回环 HTTP MCP</text>
<text xml:space="preserve" text-anchor="start" x="153.71" y="-2944.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">及结果交付的架构参考。Pi 集成搁置，排除在主要任务、发布和验收范围之外。</text>
</g>
<!-- host -->
<g id="node2" class="node">
<title>host</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4389.1,-2740.6 3848.9,-2740.6 3848.9,-2560.6 4389.1,-2560.6 4389.1,-2740.6"/>
<text xml:space="preserve" text-anchor="start" x="4070.66" y="-2662.6" font-family="Arial" font-size="20.00" fill="#eff6ff">工作区 Host</text>
<text xml:space="preserve" text-anchor="start" x="3868.95" y="-2639.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">拥有单工作区服务生命周期、共享装配与受控入口；领域事实由实体服务提供。共享文件和</text>
<text xml:space="preserve" text-anchor="start" x="3896.01" y="-2621.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Canvas 测试资源由 test_support 单独承载，供各现役测试主动持有和释放。</text>
</g>
<!-- mcp -->
<g id="node3" class="node">
<title>mcp</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3957.51,-2417.8 3416.49,-2417.8 3416.49,-2237.8 3957.51,-2237.8 3957.51,-2417.8"/>
<text xml:space="preserve" text-anchor="start" x="3628.66" y="-2339.8" font-family="Arial" font-size="20.00" fill="#eff6ff">MCP 协议接入</text>
<text xml:space="preserve" text-anchor="start" x="3443.62" y="-2316.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">提供协议工具与传输接入；领域操作经 Host，不直接访问工程文件。预览消费 Host 的</text>
<text xml:space="preserve" text-anchor="start" x="3436.54" y="-2298.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">PNG，资产结果消费任务交付的已校验原图及实际 MIME，协议边界编码原生图像内容。</text>
</g>
<!-- config -->
<g id="node4" class="node">
<title>config</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="993.09,-1772.2 652.91,-1772.2 652.91,-1592.2 993.09,-1592.2 993.09,-1772.2"/>
<text xml:space="preserve" text-anchor="start" x="747.99" y="-1685.2" font-family="Arial" font-size="20.00" fill="#eff6ff">配置来源抽象与实现</text>
<text xml:space="preserve" text-anchor="start" x="672.97" y="-1662.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">定义只读配置来源合同；默认值由前端原生配置声明。</text>
</g>
<!-- language_tests -->
<g id="node5" class="node">
<title>language_tests</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="7375.61,-3063.4 6900.39,-3063.4 6900.39,-2883.4 7375.61,-2883.4 7375.61,-3063.4"/>
<text xml:space="preserve" text-anchor="start" x="7071.32" y="-2976.4" font-family="Arial" font-size="20.00" fill="#eff6ff">语言查询合同测试</text>
<text xml:space="preserve" text-anchor="start" x="6920.45" y="-2953.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">真实实体与诊断 Layer 装配，验证缺少 SDK 时的请求保真及源工程零写入。</text>
</g>
<!-- language -->
<g id="node6" class="node">
<title>language</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="8615.67,-2417.8 7560.33,-2417.8 7560.33,-2237.8 8615.67,-2237.8 8615.67,-2417.8"/>
<text xml:space="preserve" text-anchor="start" x="8037.99" y="-2348.8" font-family="Arial" font-size="20.00" fill="#eff6ff">语言查询业务</text>
<text xml:space="preserve" text-anchor="start" x="7600.4" y="-2325.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">输入工程相对文档标识、文本版本、完整基准与取消信号，按查询种类接收位置或文档范围；读取同次实体、分析和诊断，交付定义、引用、悬停、诊断、文档链接、符号及语义</text>
<text xml:space="preserve" text-anchor="start" x="7580.38" y="-2307.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">token。文档来源与方法绑定分别确定；共享源码查询保留全部实际引用作用域，零件视图使用对应绑定。结果携带文档版本和实际依赖，源定位与生成视图坐标按真实映射交付；LSP</text>
<text xml:space="preserve" text-anchor="start" x="7875.46" y="-2289.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">接入层只转换标准消息。实体层拥有工程状态，查询结果不产生第二状态树。</text>
</g>
<!-- view_service -->
<g id="node7" class="node">
<title>view_service</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5110.11,-2095 4609.89,-2095 4609.89,-1915 5110.11,-1915 5110.11,-2095"/>
<text xml:space="preserve" text-anchor="start" x="4768.32" y="-2035" font-family="Arial" font-size="20.00" fill="#eff6ff">第三层：视图关联与交付</text>
<text xml:space="preserve" text-anchor="start" x="4629.95" y="-2012" font-family="Arial" font-size="15.00" fill="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context</text>
<text xml:space="preserve" text-anchor="start" x="4695.38" y="-1994" font-family="Arial" font-size="15.00" fill="#bfdbfe">与基准，经共享转换交付视图。files 在启动时对照已有 TS</text>
<text xml:space="preserve" text-anchor="start" x="4645.38" y="-1976" font-family="Arial" font-size="15.00" fill="#bfdbfe">产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory</text>
<text xml:space="preserve" text-anchor="start" x="4709.97" y="-1958" font-family="Arial" font-size="15.00" fill="#bfdbfe">按需读取。缓存归转换服务，源数据与派生数据隔离。</text>
</g>
<!-- diagnostics -->
<g id="node8" class="node">
<title>diagnostics</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="7788.03,-1772.2 7361.97,-1772.2 7361.97,-1592.2 7788.03,-1592.2 7788.03,-1772.2"/>
<text xml:space="preserve" text-anchor="start" x="7541.66" y="-1703.2" font-family="Arial" font-size="20.00" fill="#eff6ff">诊断业务</text>
<text xml:space="preserve" text-anchor="start" x="7382.03" y="-1680.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">按受控入口读取实体与同次分析，执行脚本和调用图 Lint。read_lint</text>
<text xml:space="preserve" text-anchor="start" x="7387.45" y="-1662.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">同时交付工具链 tsconfig 的原生 TypeScript 编译诊断，由 Host</text>
<text xml:space="preserve" text-anchor="start" x="7531.24" y="-1644.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有编译程序。</text>
</g>
<!-- conversion -->
<g id="node9" class="node">
<title>conversion</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4429.36,-1772.2 3876.64,-1772.2 3876.64,-1592.2 4429.36,-1592.2 4429.36,-1772.2"/>
<text xml:space="preserve" text-anchor="start" x="4069.65" y="-1685.2" font-family="Arial" font-size="20.00" fill="#eff6ff">仅缓存状态的转换服务</text>
<text xml:space="preserve" text-anchor="start" x="3896.7" y="-1662.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">组织共享转换缓存与完整语义输入；工程文件是唯一权威，实体层负责文件派生快照和写入。</text>
</g>
<!-- entities -->
<g id="node10" class="node">
<title>entities</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5888.13,-1449.4 5337.87,-1449.4 5337.87,-1269.4 5888.13,-1269.4 5888.13,-1449.4"/>
<text xml:space="preserve" text-anchor="start" x="5546.32" y="-1398.4" font-family="Arial" font-size="20.00" fill="#eff6ff">第二层：工程实体</text>
<text xml:space="preserve" text-anchor="start" x="5417.97" y="-1375.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID</text>
<text xml:space="preserve" text-anchor="start" x="5407.96" y="-1357.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity</text>
<text xml:space="preserve" text-anchor="start" x="5357.93" y="-1339.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity</text>
<text xml:space="preserve" text-anchor="start" x="5477.56" y="-1321.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">与 ToolkitEntity 直接继承，TS/HTML 视图经</text>
<text xml:space="preserve" text-anchor="start" x="5572.15" y="-1303.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">ToolkitEntity</text>
</g>
<!-- files -->
<g id="node11" class="node">
<title>files</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2565.61,-1126.6 1950.39,-1126.6 1950.39,-946.6 2565.61,-946.6 2565.61,-1126.6"/>
<text xml:space="preserve" text-anchor="start" x="2166.32" y="-1066.6" font-family="Arial" font-size="20.00" fill="#eff6ff">第一层：文件管理与监听</text>
<text xml:space="preserve" text-anchor="start" x="1970.44" y="-1043.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有唯一工程根并提供原始字节、实际元数据、目录枚举及四类文件变更原语；实体层唯一编排工程业务</text>
<text xml:space="preserve" text-anchor="start" x="2050.03" y="-1025.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">IO。仅有一份工作区 Effect Cache 管理有界字节内容，键为含 revision</text>
<text xml:space="preserve" text-anchor="start" x="2056.69" y="-1007.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">的 FileMetadata；Chokidar 提供实际变化目录批次；Host 在工作区</text>
<text xml:space="preserve" text-anchor="start" x="2065.87" y="-989.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Scope 内装配并单一消费监听，文件层不解析实体或驱动上层业务。</text>
</g>
<!-- project_model -->
<g id="node12" class="node">
<title>project_model</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5527.35,-180 5094.65,-180 5094.65,0 5527.35,0 5527.35,-180"/>
<text xml:space="preserve" text-anchor="start" x="5244.32" y="-93" font-family="Arial" font-size="20.00" fill="#eff6ff">工程格式纯计算包</text>
<text xml:space="preserve" text-anchor="start" x="5114.71" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">提供工程格式数据合同和纯计算；不持有 IO、Host 或实体运行状态。</text>
</g>
<!-- lint_tests -->
<g id="node13" class="node">
<title>lint_tests</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="10121.87,-3063.4 9444.13,-3063.4 9444.13,-2883.4 10121.87,-2883.4 10121.87,-3063.4"/>
<text xml:space="preserve" text-anchor="start" x="9699.65" y="-2985.4" font-family="Arial" font-size="20.00" fill="#eff6ff">脚本静态检查合同测试</text>
<text xml:space="preserve" text-anchor="start" x="9692.56" y="-2962.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">以真实解析、完整零件 Context</text>
<text xml:space="preserve" text-anchor="start" x="9464.19" y="-2944.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">和调用分析验证规则结果、来源定位、多绑定作用域、直接及潜在递归，以独立预期与属性输入验证错误发现能力。</text>
</g>
<!-- lint_test_support -->
<g id="node14" class="node">
<title>lint_test_support</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="9701.85,-1449.4 9174.15,-1449.4 9174.15,-1269.4 9701.85,-1269.4 9701.85,-1449.4"/>
<text xml:space="preserve" text-anchor="start" x="9354.65" y="-1362.4" font-family="Arial" font-size="20.00" fill="#eff6ff">纯检查结构化测试输入</text>
<text xml:space="preserve" text-anchor="start" x="9194.2" y="-1339.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">复用正式解析器和分析器构造共享源码及多零件绑定；只持有测试所需的显式工程模型。</text>
</g>
<!-- lint -->
<g id="node15" class="node">
<title>lint</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="8684.62,-1126.6 7969.38,-1126.6 7969.38,-946.6 8684.62,-946.6 8684.62,-1126.6"/>
<text xml:space="preserve" text-anchor="start" x="8251.99" y="-1057.6" font-family="Arial" font-size="20.00" fill="#eff6ff">脚本静态检查纯计算</text>
<text xml:space="preserve" text-anchor="start" x="8135.7" y="-1034.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">消费同次结构化输入；ScriptLint 按方法绑定检查 LocalAst 与完整</text>
<text xml:space="preserve" text-anchor="start" x="8249.04" y="-1016.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Context，CallGraphLint</text>
<text xml:space="preserve" text-anchor="start" x="7989.43" y="-998.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">每次对完整分析执行一次跨方法检查，共用具名诊断合同。规则不读取工程、不重新解析或构建调用图、不持有诊断状态。</text>
</g>
<!-- script -->
<g id="node16" class="node">
<title>script</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="6509.68,-481 6000.32,-481 6000.32,-301 6509.68,-301 6509.68,-481"/>
<text xml:space="preserve" text-anchor="start" x="6179.98" y="-403" font-family="Arial" font-size="20.00" fill="#eff6ff">BEScript 纯计算包</text>
<text xml:space="preserve" text-anchor="start" x="6020.37" y="-380" font-family="Arial" font-size="15.00" fill="#bfdbfe">数据合同与三层纯转换设计分开登记；纯转换函数不读取工程或拥有跨请求缓存，TS</text>
<text xml:space="preserve" text-anchor="start" x="6123.72" y="-362" font-family="Arial" font-size="15.00" fill="#bfdbfe">视图转换服务持有缓存状态并传入完整语义依据</text>
</g>
<!-- assets -->
<g id="node17" class="node">
<title>assets</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2343.38,-2417.8 1590.62,-2417.8 1590.62,-2237.8 2343.38,-2237.8 2343.38,-2417.8"/>
<text xml:space="preserve" text-anchor="start" x="1891.99" y="-2348.8" font-family="Arial" font-size="20.00" fill="#eff6ff">生成任务与候选选择</text>
<text xml:space="preserve" text-anchor="start" x="1913.64" y="-2325.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有 Host Scope</text>
<text xml:space="preserve" text-anchor="start" x="1610.68" y="-2307.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">内的生成任务记录及候选身份，分派生成与校验。生成状态由执行事实决定，候选的可用性由校验与消费事实决定。明确确认交由</text>
<text xml:space="preserve" text-anchor="start" x="1893.23" y="-2289.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 的工程提交链执行。</text>
</g>
<!-- editing -->
<g id="node18" class="node">
<title>editing</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5526.46,-2417.8 4979.54,-2417.8 4979.54,-2237.8 5526.46,-2237.8 5526.46,-2417.8"/>
<text xml:space="preserve" text-anchor="start" x="5219.66" y="-2357.8" font-family="Arial" font-size="20.00" fill="#eff6ff">编辑业务</text>
<text xml:space="preserve" text-anchor="start" x="4999.6" y="-2334.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">读取视图原文或快速重构意图与完整基准，按输入反向转换或读取结构化语义，以 Change</text>
<text xml:space="preserve" text-anchor="start" x="5122.94" y="-2316.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Plan 形成统一 EntityChange/Schematics</text>
<text xml:space="preserve" text-anchor="start" x="5014.2" y="-2298.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">候选，校验后经实体提交。提交后实体重读实际文件，由 Host 主动调用 Views。TS</text>
<text xml:space="preserve" text-anchor="start" x="5071.71" y="-2280.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">编辑已接通原文与基准核对、反向转换、候选分析、提交及刷新。</text>
</g>
<!-- invocations -->
<g id="node19" class="node">
<title>invocations</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4869.19,-2417.8 4314.81,-2417.8 4314.81,-2237.8 4869.19,-2237.8 4869.19,-2417.8"/>
<text xml:space="preserve" text-anchor="start" x="4533.66" y="-2348.8" font-family="Arial" font-size="20.00" fill="#eff6ff">调用记录与取消</text>
<text xml:space="preserve" text-anchor="start" x="4394.86" y="-2325.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 单侧提交具名开始和结束事件；本服务仅拥有同一工作区 Scope</text>
<text xml:space="preserve" text-anchor="start" x="4334.86" y="-2307.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">的调用标识、时间、结果状态与诊断记录，主动交付只读记录。业务执行及取消归 Host 原生</text>
<text xml:space="preserve" text-anchor="start" x="4370.7" y="-2289.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Scope，记录不接收回调或完整请求响应，不建立第二执行器；关闭释放记录。</text>
</g>
<!-- preview -->
<g id="node20" class="node">
<title>preview</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="6117.51,-2417.8 5636.49,-2417.8 5636.49,-2237.8 6117.51,-2237.8 6117.51,-2417.8"/>
<text xml:space="preserve" text-anchor="start" x="5806.98" y="-2348.8" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas 预览业务</text>
<text xml:space="preserve" text-anchor="start" x="5656.54" y="-2325.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">接收具名 HTML 视图、viewport、固定字体与显式时间及组合根注入的 CPU</text>
<text xml:space="preserve" text-anchor="start" x="5674.03" y="-2307.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">后端；只读实体资源与调色板，调用唯一 renderer，交付源身份、PNG</text>
<text xml:space="preserve" text-anchor="start" x="5658.21" y="-2289.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">结果和完整读取基准。工作区独立拥有预览缓存，不参与视图刷新或文件写出。</text>
</g>
<!-- asset_generation -->
<g id="node21" class="node">
<title>asset_generation</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1351.04,-2095 874.96,-2095 874.96,-1915 1351.04,-1915 1351.04,-2095"/>
<text xml:space="preserve" text-anchor="start" x="1037.99" y="-2035" font-family="Arial" font-size="20.00" fill="#eff6ff">生成能力与远端执行</text>
<text xml:space="preserve" text-anchor="start" x="900.46" y="-2012" font-family="Arial" font-size="15.00" fill="#bfdbfe">能力定义输入角色、输出分组和验收语义。工作流绑定选择对应提供者的原生</text>
<text xml:space="preserve" text-anchor="start" x="983.36" y="-1994" font-family="Arial" font-size="15.00" fill="#bfdbfe">graph。Toolkit 侧复用 Node.js、Effect 和</text>
<text xml:space="preserve" text-anchor="start" x="895.02" y="-1976" font-family="Arial" font-size="15.00" fill="#bfdbfe">CanvasKit。生成、处理和打包避免新增 Python 运行时、包、子进程或本地</text>
<text xml:space="preserve" text-anchor="start" x="1077.58" y="-1958" font-family="Arial" font-size="15.00" fill="#bfdbfe">ComfyUI。</text>
</g>
<!-- asset_processing -->
<g id="node22" class="node">
<title>asset_processing</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2260.86,-2095 1683.14,-2095 1683.14,-1915 2260.86,-1915 2260.86,-2095"/>
<text xml:space="preserve" text-anchor="start" x="1896.99" y="-2017" font-family="Arial" font-size="20.00" fill="#eff6ff">产物校验与切片预览</text>
<text xml:space="preserve" text-anchor="start" x="1703.2" y="-1994" font-family="Arial" font-size="15.00" fill="#bfdbfe">消费具名的候选文件组及其验收要求，交付实际解码和测量结果。九宫格预览按显式参数装配现有</text>
<text xml:space="preserve" text-anchor="start" x="1836.95" y="-1976" font-family="Arial" font-size="15.00" fill="#bfdbfe">CanvasDocument 并复用 CPU renderer。</text>
</g>
<!-- asset_candidates -->
<g id="node23" class="node">
<title>asset_candidates</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3336.65,-2095 2371.35,-2095 2371.35,-1915 3336.65,-1915 3336.65,-2095"/>
<text xml:space="preserve" text-anchor="start" x="2795.66" y="-2008" font-family="Arial" font-size="20.00" fill="#eff6ff">工程外字节暂存</text>
<text xml:space="preserve" text-anchor="start" x="2391.41" y="-1985" font-family="Arial" font-size="15.00" fill="#bfdbfe">工作区内唯一暂存职责。保存请求输入及生成输出字节，交付可重读标识。输入与输出分别按各自寿命释放。候选的业务身份、成员关系和有效性由资产任务记录管理。</text>
</g>
<!-- semantic -->
<g id="node24" class="node">
<title>semantic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="6289.52,-1126.6 5818.48,-1126.6 5818.48,-946.6 6289.52,-946.6 6289.52,-1126.6"/>
<text xml:space="preserve" text-anchor="start" x="6020.66" y="-1075.6" font-family="Arial" font-size="20.00" fill="#eff6ff">语义装配</text>
<text xml:space="preserve" text-anchor="start" x="5838.95" y="-1052.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">由实体层单侧调用的无状态纯装配：SdkDocument 按导出的版本化 JSON</text>
<text xml:space="preserve" text-anchor="start" x="5921.89" y="-1034.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">校验原始签名、参数及枚举成员显示名、Notes</text>
<text xml:space="preserve" text-anchor="start" x="5952.72" y="-1016.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">和零件类型。SemanticAssembly</text>
<text xml:space="preserve" text-anchor="start" x="5838.53" y="-998.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">消费同次工程逻辑快照、符号及调用分析和平台数据，输出完整零件 Context</text>
<text xml:space="preserve" text-anchor="start" x="5946.89" y="-980.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">和转换依据。复用既有身份、Context</text>
</g>
<!-- analysis -->
<g id="node25" class="node">
<title>analysis</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="7531.44,-803.8 6964.56,-803.8 6964.56,-623.8 7531.44,-623.8 7531.44,-803.8"/>
<text xml:space="preserve" text-anchor="start" x="7181.32" y="-734.8" font-family="Arial" font-size="20.00" fill="#eff6ff">纯符号表与调用图</text>
<text xml:space="preserve" text-anchor="start" x="7154.64" y="-711.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">基于实体快照、第一层 LocalAst</text>
<text xml:space="preserve" text-anchor="start" x="6984.61" y="-693.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">和显式平台语义生成零件方法符号表和调用图；平台输入由同一 SDK 文档提供，不消费第二层</text>
<text xml:space="preserve" text-anchor="start" x="7188.81" y="-675.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Context 或转换依据</text>
</g>
<!-- configuration -->
<g id="node26" class="node">
<title>configuration</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="10652.1,-3063.4 10231.9,-3063.4 10231.9,-2883.4 10652.1,-2883.4 10652.1,-3063.4"/>
<text xml:space="preserve" text-anchor="start" x="10375.32" y="-2976.4" font-family="Arial" font-size="20.00" fill="#eff6ff">产品类型检查配置</text>
<text xml:space="preserve" text-anchor="start" x="10251.96" y="-2953.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">声明产品 TypeScript 检查范围并继承根选项；不提供运行时配置。</text>
</g>
<!-- pi_plugin&#45;&gt;host -->
<g id="edge1" class="edge">
<title>pi_plugin&#45;&gt;host</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M616.33,-2951.72C1280.16,-2894.84 3130.98,-2736.26 3838.81,-2675.61"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3838.88,-2678.24 3846.13,-2674.98 3838.43,-2673.01 3838.88,-2678.24"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2359.26,-2800.6 2359.26,-2823.4 2386.25,-2823.4 2386.25,-2800.6 2359.26,-2800.6"/>
<text xml:space="preserve" text-anchor="start" x="2362.26" y="-2808.8" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- pi_plugin&#45;&gt;mcp -->
<g id="edge2" class="edge">
<title>pi_plugin&#45;&gt;mcp</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M616.28,-2897.8C984.81,-2787.07 1711.8,-2581.18 2344,-2477.8 2681.45,-2422.62 2771.36,-2457.27 3111,-2417.8 3207.49,-2406.59 3312.62,-2391.27 3406.33,-2376.5"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3406.54,-2379.12 3413.54,-2375.36 3405.72,-2373.94 3406.54,-2379.12"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1888.96,-2639.2 1888.96,-2662 2157.88,-2662 2157.88,-2639.2 1888.96,-2639.2"/>
<text xml:space="preserve" text-anchor="start" x="1891.96" y="-2645" font-family="Arial" font-size="14.00" fill="#c9c9c9">启动回环 HTTP，交由 Pi 官方 MCP 客户端消费</text>
</g>
<!-- pi_plugin&#45;&gt;config -->
<g id="edge3" class="edge">
<title>pi_plugin&#45;&gt;config</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M341.01,-2883.57C326.48,-2841 311.23,-2788.88 304,-2740.6 270.73,-2518.39 262.88,-2441.99 356.63,-2237.8 441.3,-2053.39 604.41,-1881.2 713.51,-1779.03"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="715.03,-1781.2 718.73,-1774.17 711.45,-1777.36 715.03,-1781.2"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="356.63,-2316.4 356.63,-2339.2 526,-2339.2 526,-2316.4 356.63,-2316.4"/>
<text xml:space="preserve" text-anchor="start" x="359.63" y="-2322.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">官方显式参数进入统一只读配置</text>
</g>
<!-- host&#45;&gt;mcp -->
<g id="edge20" class="edge">
<title>host&#45;&gt;mcp</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3848.92,-2614.29C3783.22,-2592.25 3720.31,-2556.95 3679.92,-2500.6 3664.96,-2479.71 3660.85,-2453.45 3662,-2427.79"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3664.6,-2428.3 3662.51,-2420.63 3659.36,-2427.93 3664.6,-2428.3"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3679.92,-2477.8 3679.92,-2500.6 3973,-2500.6 3973,-2477.8 3679.92,-2477.8"/>
<text xml:space="preserve" text-anchor="start" x="3682.92" y="-2483.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">实际调用 patch 匹配空壳验证明确失败与顺序输入保真</text>
</g>
<!-- host&#45;&gt;config -->
<g id="edge26" class="edge">
<title>host&#45;&gt;config</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3848.91,-2637.3C3144.78,-2605.02 1303,-2519.09 1241,-2500.6 992.01,-2426.35 910.65,-2338.5 820,-2095 782.19,-1993.43 790.21,-1867.76 803.04,-1782.14"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="805.61,-1782.71 804.16,-1774.89 800.42,-1781.9 805.61,-1782.71"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="851.28,-2155 851.28,-2177.8 985.64,-2177.8 985.64,-2155 851.28,-2155"/>
<text xml:space="preserve" text-anchor="start" x="854.28" y="-2160.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">验证公开参数和独立凭据</text>
</g>
<!-- host&#45;&gt;language -->
<g id="edge17" class="edge">
<title>host&#45;&gt;language</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4388.82,-2645.14C5073.05,-2632.61 6863.25,-2591.87 7451,-2500.6 7484.3,-2495.43 7621.58,-2458.71 7760.21,-2420.54"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7760.74,-2423.12 7767.28,-2418.59 7759.35,-2418.06 7760.74,-2423.12"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="7545.06,-2477.8 7545.06,-2500.6 7572.06,-2500.6 7572.06,-2477.8 7545.06,-2477.8"/>
<text xml:space="preserve" text-anchor="start" x="7548.06" y="-2486" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- host&#45;&gt;view_service -->
<g id="edge24" class="edge">
<title>host&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4120.84,-2560.87C4127.4,-2468.99 4151.3,-2326.68 4233.01,-2237.8 4328.12,-2134.34 4473.54,-2076.89 4600.4,-2045.08"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4600.68,-2047.71 4607.34,-2043.37 4599.43,-2042.61 4600.68,-2047.71"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4233.01,-2316.4 4233.01,-2339.2 4260,-2339.2 4260,-2316.4 4233.01,-2316.4"/>
<text xml:space="preserve" text-anchor="start" x="4236.01" y="-2324.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- host&#45;&gt;diagnostics -->
<g id="edge25" class="edge">
<title>host&#45;&gt;diagnostics</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4389,-2648.42C5066.68,-2643.68 6801.94,-2619.91 7033,-2500.6 7323.99,-2350.34 7483.68,-1964.47 7545.1,-1781.84"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7547.55,-1782.78 7547.43,-1774.84 7542.57,-1781.12 7547.55,-1782.78"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="7370.8,-2155 7370.8,-2177.8 7397.8,-2177.8 7397.8,-2155 7370.8,-2155"/>
<text xml:space="preserve" text-anchor="start" x="7373.8" y="-2163.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- host&#45;&gt;conversion -->
<g id="edge27" class="edge">
<title>host&#45;&gt;conversion</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3849.03,-2601.99C3656.05,-2561.83 3420.39,-2498.07 3361,-2417.8 3313.42,-2353.49 3322.46,-2307.91 3361,-2237.8 3418.06,-2134.01 3488.04,-2161.57 3586,-2095 3740.28,-1990.17 3913.14,-1863.19 4026.98,-1778.21"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4028.21,-1780.56 4032.65,-1773.97 4025.07,-1776.36 4028.21,-1780.56"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3451.41,-2155 3451.41,-2177.8 3478.4,-2177.8 3478.4,-2155 3451.41,-2155"/>
<text xml:space="preserve" text-anchor="start" x="3454.41" y="-2163.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- host&#45;&gt;entities -->
<g id="edge28" class="edge">
<title>host&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4389.1,-2638.81C4919.52,-2614.82 6056.12,-2548.61 6173,-2417.8 6318.19,-2255.3 6346.32,-2020.98 6026,-1592.2 5982.76,-1534.32 5920.55,-1488.87 5857.48,-1454.12"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5859.08,-1452.01 5851.24,-1450.74 5856.58,-1456.62 5859.08,-1452.01"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="6272.27,-1993.6 6272.27,-2016.4 6299.27,-2016.4 6299.27,-1993.6 6272.27,-1993.6"/>
<text xml:space="preserve" text-anchor="start" x="6275.27" y="-2001.8" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- host&#45;&gt;files -->
<g id="edge29" class="edge">
<title>host&#45;&gt;files</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3849.01,-2635C3202.69,-2598.77 1614.2,-2501.59 1536,-2417.8 1362.08,-2231.45 1517,-2099.5 1517,-1844.6 1517,-1844.6 1517,-1844.6 1517,-1358.4 1517,-1260.09 1739.45,-1173.2 1940.59,-1114.73"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1941.07,-1117.33 1947.55,-1112.72 1939.61,-1112.28 1941.07,-1117.33"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1517,-1832.2 1517,-1855 1543.99,-1855 1543.99,-1832.2 1517,-1832.2"/>
<text xml:space="preserve" text-anchor="start" x="1520" y="-1840.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- host&#45;&gt;project_model -->
<g id="edge33" class="edge">
<title>host&#45;&gt;project_model</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3848.98,-2636.86C3129.31,-2602.79 1215.14,-2511.46 1149,-2500.6 1015.47,-2478.67 964.77,-2498.3 856,-2417.8 612.46,-2237.56 487,-2147.58 487,-1844.6 487,-1844.6 487,-1844.6 487,-390 487,-156.66 4129.88,-103.07 5084.33,-93.04"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5084.25,-95.66 5091.72,-92.96 5084.19,-90.41 5084.25,-95.66"/>
</g>
<!-- host&#45;&gt;script -->
<g id="edge32" class="edge">
<title>host&#45;&gt;script</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4389.05,-2642.53C5043.6,-2624.31 6668.11,-2572.1 6761,-2500.6 6791.67,-2476.99 6777.95,-2455.18 6788,-2417.8 6819,-2302.47 6805.78,-2268.14 6844,-2155 6928.1,-1906.07 7079.8,-1849.17 7025,-1592.2 7016.59,-1552.78 7019.71,-1534.28 6988,-1509.4 6870.71,-1417.39 6775.02,-1541.75 6658,-1449.4 6500.93,-1325.44 6338.67,-729.27 6278.92,-490.85"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6281.51,-490.38 6277.14,-483.74 6276.42,-491.65 6281.51,-490.38"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="7009.15,-1509.4 7009.15,-1532.2 7166.84,-1532.2 7166.84,-1509.4 7009.15,-1509.4"/>
<text xml:space="preserve" text-anchor="start" x="7012.15" y="-1515.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">独立序列化验证实体反向语义</text>
</g>
<!-- host&#45;&gt;assets -->
<g id="edge15" class="edge">
<title>host&#45;&gt;assets</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3848.98,-2646.15C3516.84,-2637.18 2937.48,-2606.14 2453.01,-2500.6 2365.72,-2481.59 2272.62,-2451.28 2191.5,-2421.38"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2192.45,-2418.93 2184.51,-2418.79 2190.63,-2423.86 2192.45,-2418.93"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2453.01,-2477.8 2453.01,-2500.6 2480,-2500.6 2480,-2477.8 2453.01,-2477.8"/>
<text xml:space="preserve" text-anchor="start" x="2456.01" y="-2486" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- host&#45;&gt;editing -->
<g id="edge16" class="edge">
<title>host&#45;&gt;editing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4388.82,-2573.27C4564.02,-2523.71 4791.98,-2459.22 4969.78,-2408.92"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4970.39,-2411.48 4976.89,-2406.91 4968.96,-2406.42 4970.39,-2411.48"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4720,-2477.8 4720,-2500.6 4747,-2500.6 4747,-2477.8 4720,-2477.8"/>
<text xml:space="preserve" text-anchor="start" x="4723" y="-2486" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- host&#45;&gt;invocations -->
<g id="edge18" class="edge">
<title>host&#45;&gt;invocations</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4250.13,-2560.67C4313.06,-2517.99 4388.5,-2466.82 4452.48,-2423.43"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4453.79,-2425.71 4458.52,-2419.33 4450.84,-2421.37 4453.79,-2425.71"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4369.68,-2477.8 4369.68,-2500.6 4396.68,-2500.6 4396.68,-2477.8 4369.68,-2477.8"/>
<text xml:space="preserve" text-anchor="start" x="4372.68" y="-2486" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- host&#45;&gt;preview -->
<g id="edge19" class="edge">
<title>host&#45;&gt;preview</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4388.86,-2617.9C4683.83,-2580.68 5169.34,-2511.87 5581,-2417.8 5595.91,-2414.39 5611.17,-2410.64 5626.52,-2406.66"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5627.1,-2409.22 5633.69,-2404.78 5625.77,-2404.15 5627.1,-2409.22"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5263.47,-2477.8 5263.47,-2500.6 5290.47,-2500.6 5290.47,-2477.8 5263.47,-2477.8"/>
<text xml:space="preserve" text-anchor="start" x="5266.47" y="-2486" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- host&#45;&gt;asset_generation -->
<g id="edge21" class="edge">
<title>host&#45;&gt;asset_generation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3848.97,-2642.15C3197.95,-2623.2 1578.07,-2569.69 1342,-2500.6 1270.4,-2479.64 1239.74,-2478.22 1195.97,-2417.8 1129.71,-2326.33 1113.26,-2194.83 1110.59,-2105.2"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1113.22,-2105.21 1110.41,-2097.78 1107.97,-2105.34 1113.22,-2105.21"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1195.97,-2316.4 1195.97,-2339.2 1342,-2339.2 1342,-2316.4 1195.97,-2316.4"/>
<text xml:space="preserve" text-anchor="start" x="1198.97" y="-2322.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">验证请求和实际工作流产物</text>
</g>
<!-- host&#45;&gt;asset_processing -->
<g id="edge22" class="edge">
<title>host&#45;&gt;asset_processing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3849.02,-2638.77C3609.77,-2623.63 3253.01,-2587.35 2954,-2500.6 2854.3,-2471.67 2586.73,-2315.64 2271,-2155 2235.5,-2136.94 2197.52,-2117.84 2160.96,-2099.57"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2162.29,-2097.3 2154.41,-2096.29 2159.94,-2101.99 2162.29,-2097.3"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2768.56,-2316.4 2768.56,-2339.2 2795.55,-2339.2 2795.55,-2316.4 2768.56,-2316.4"/>
<text xml:space="preserve" text-anchor="start" x="2771.56" y="-2324.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- host&#45;&gt;asset_candidates -->
<g id="edge23" class="edge">
<title>host&#45;&gt;asset_candidates</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3849.15,-2637.76C3525.36,-2617.21 3011.17,-2562.17 2893.01,-2417.8 2821.95,-2330.98 2823.09,-2196.76 2834.78,-2105.33"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2837.37,-2105.74 2835.77,-2097.95 2832.17,-2105.04 2837.37,-2105.74"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2893.01,-2316.4 2893.01,-2339.2 2920,-2339.2 2920,-2316.4 2893.01,-2316.4"/>
<text xml:space="preserve" text-anchor="start" x="2896.01" y="-2324.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- host&#45;&gt;semantic -->
<g id="edge30" class="edge">
<title>host&#45;&gt;semantic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4389.05,-2643.18C5028.3,-2626.72 6586.92,-2578.75 6668,-2500.6 6779.1,-2393.52 6661.69,-2304.21 6701,-2155 6777.37,-1865.16 7092.31,-1735.9 6896,-1509.4 6834.54,-1438.49 6562.22,-1490.78 6478,-1449.4 6329.07,-1376.23 6199.11,-1231.19 6123.58,-1134.27"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6125.86,-1132.93 6119.2,-1128.61 6121.71,-1136.14 6125.86,-1132.93"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="6883.67,-1832.2 6883.67,-1855 6910.67,-1855 6910.67,-1832.2 6883.67,-1832.2"/>
<text xml:space="preserve" text-anchor="start" x="6886.67" y="-1840.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- host&#45;&gt;analysis -->
<g id="edge31" class="edge">
<title>host&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4388.93,-2646.61C5368.84,-2634.43 8689.07,-2581.2 8842,-2417.8 8896.67,-2359.39 8873.31,-2311.42 8842,-2237.8 8821.23,-2188.98 8796.66,-2189.08 8756,-2155 8617.02,-2038.5 8586.93,-1998.6 8426,-1915 8338.95,-1869.78 8069.7,-1848.7 8008.29,-1772.2 7867.52,-1596.85 8069.56,-1461.09 7952,-1269.4 7891.64,-1170.98 7827.47,-1195.73 7735,-1126.6 7598.58,-1024.61 7450.26,-896.49 7353.6,-810.48"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7355.47,-808.63 7348.12,-805.6 7351.98,-812.55 7355.47,-808.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="8008.29,-1670.8 8008.29,-1693.6 8236,-1693.6 8236,-1670.8 8008.29,-1670.8"/>
<text xml:space="preserve" text-anchor="start" x="8011.29" y="-1676.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">运行实际符号与调用分析验证零件语义装配</text>
</g>
<!-- mcp&#45;&gt;host -->
<g id="edge54" class="edge">
<title>mcp&#45;&gt;host</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3906.96,-2417.74C3938.46,-2435.24 3969.22,-2455.28 3996,-2477.8 4020.95,-2498.79 4043.4,-2525.91 4062.08,-2552.38"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4059.86,-2553.78 4066.29,-2558.45 4064.18,-2550.79 4059.86,-2553.78"/>
</g>
<!-- language_tests&#45;&gt;host -->
<g id="edge4" class="edge">
<title>language_tests&#45;&gt;host</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M6900.47,-2947.16C6350.02,-2888.67 4989.23,-2744.07 4399.28,-2681.38"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4399.67,-2678.78 4391.94,-2680.6 4399.12,-2684.01 4399.67,-2678.78"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5719.02,-2800.6 5719.02,-2823.4 5841.71,-2823.4 5841.71,-2800.6 5719.02,-2800.6"/>
<text xml:space="preserve" text-anchor="start" x="5722.02" y="-2806.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">独占测试工程生命周期</text>
</g>
<!-- language_tests&#45;&gt;language -->
<g id="edge5" class="edge">
<title>language_tests&#45;&gt;language</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7375.28,-2945.88C7553.71,-2921.79 7779.55,-2881.15 7853,-2823.4 7979.04,-2724.29 8041.01,-2541.09 8068.62,-2427.62"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="8071.13,-2428.39 8070.32,-2420.49 8066.03,-2427.17 8071.13,-2428.39"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="8027,-2639.2 8027,-2662 8161.36,-2662 8161.36,-2639.2 8027,-2639.2"/>
<text xml:space="preserve" text-anchor="start" x="8030" y="-2645" font-family="Arial" font-size="14.00" fill="#c9c9c9">真实装配与四类请求执行</text>
</g>
<!-- language_tests&#45;&gt;view_service -->
<g id="edge6" class="edge">
<title>language_tests&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7052.04,-2883.4C6893.99,-2725.61 6539.71,-2398.36 6173,-2237.8 5828.75,-2087.07 5393.07,-2034.29 5120.37,-2015.85"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5120.61,-2013.24 5112.95,-2015.36 5120.26,-2018.48 5120.61,-2013.24"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="6609.31,-2477.8 6609.31,-2500.6 6724.24,-2500.6 6724.24,-2477.8 6609.31,-2477.8"/>
<text xml:space="preserve" text-anchor="start" x="6612.31" y="-2483.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">装配真实视图 Layer</text>
</g>
<!-- language_tests&#45;&gt;diagnostics -->
<g id="edge7" class="edge">
<title>language_tests&#45;&gt;diagnostics</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7375.33,-2938.38C7537.9,-2912.73 7757.68,-2873.43 7948,-2823.4 8304.34,-2729.73 8497.33,-2742.75 8671,-2417.8 8708.71,-2347.24 8710.3,-2307.48 8671,-2237.8 8578.3,-2073.46 8090.1,-1871.33 7797.44,-1762.17"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7798.76,-1759.86 7790.81,-1759.7 7796.93,-1764.78 7798.76,-1759.86"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="8699.88,-2316.4 8699.88,-2339.2 8814.81,-2339.2 8814.81,-2316.4 8699.88,-2316.4"/>
<text xml:space="preserve" text-anchor="start" x="8702.88" y="-2322.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">注入真实诊断 Layer</text>
</g>
<!-- language_tests&#45;&gt;conversion -->
<g id="edge8" class="edge">
<title>language_tests&#45;&gt;conversion</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M6900.75,-2972.5C5813.84,-2971.8 1354.25,-2955.77 1157,-2740.6 1102.94,-2681.63 1102.73,-2619.38 1157,-2560.6 1427.09,-2268.06 2569.2,-2554.91 2943,-2417.8 3173.74,-2333.17 3206.77,-2256.54 3392,-2095 3475.16,-2022.47 3471.48,-1976.64 3563,-1915 3655.08,-1852.99 3766.19,-1803.86 3867.05,-1767.08"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3867.77,-1769.61 3873.93,-1764.59 3865.99,-1764.68 3867.77,-1769.61"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3237.37,-2316.4 3237.37,-2339.2 3264.36,-2339.2 3264.36,-2316.4 3237.37,-2316.4"/>
<text xml:space="preserve" text-anchor="start" x="3240.37" y="-2324.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- language_tests&#45;&gt;entities -->
<g id="edge9" class="edge">
<title>language_tests&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7325.42,-2883.46C7489.46,-2792.39 7688.63,-2641.34 7599,-2477.8 7575.18,-2434.34 7545.19,-2446.8 7505,-2417.8 7183.25,-2185.62 7090.15,-2137.95 6812,-1855 6675.16,-1715.8 6709.17,-1608.5 6541,-1509.4 6513,-1492.9 6160.4,-1439.23 5898.09,-1401.04"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5898.81,-1398.49 5891.01,-1400.01 5898.05,-1403.69 5898.81,-1398.49"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="7170.42,-2155 7170.42,-2177.8 7285.34,-2177.8 7285.34,-2155 7170.42,-2155"/>
<text xml:space="preserve" text-anchor="start" x="7173.42" y="-2160.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">建立真实实体 Layer</text>
</g>
<!-- language_tests&#45;&gt;files -->
<g id="edge10" class="edge">
<title>language_tests&#45;&gt;files</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M6900.55,-2970.56C5878.93,-2962.07 1884.31,-2922.75 1331,-2823.4 1118.58,-2785.26 550.38,-2519.63 526,-2500.6 410.51,-2410.45 418.09,-2352.55 327,-2237.8 185.69,-2059.77 0,-2071.89 0,-1844.6 0,-1844.6 0,-1844.6 0,-1358.4 0,-1164.8 1317.97,-1079.77 1940.07,-1050.42"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1940.15,-1053.04 1947.51,-1050.07 1939.9,-1047.8 1940.15,-1053.04"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="159.31,-1993.6 159.31,-2016.4 258.66,-2016.4 258.66,-1993.6 159.31,-1993.6"/>
<text xml:space="preserve" text-anchor="start" x="162.31" y="-1999.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">建立真实文件边界</text>
</g>
<!-- language_tests&#45;&gt;project_model -->
<g id="edge11" class="edge">
<title>language_tests&#45;&gt;project_model</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7375.41,-2936.68C7565.23,-2907.64 7838.02,-2864.84 8076,-2823.4 8270.75,-2789.49 8325.65,-2803.66 8513,-2740.6 8724.64,-2669.36 10312,-2067.91 10312,-1844.6 10312,-1844.6 10312,-1844.6 10312,-390 10312,-189.29 10078.72,-271.74 9669,-240 8091.07,-117.76 6184.01,-95.81 5537.68,-91.86"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5537.87,-89.24 5530.35,-91.82 5537.84,-94.49 5537.87,-89.24"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="10312,-1509.4 10312,-1532.2 10411.35,-1532.2 10411.35,-1509.4 10312,-1509.4"/>
<text xml:space="preserve" text-anchor="start" x="10315" y="-1515.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取实际文件修订</text>
</g>
<!-- language&#45;&gt;view_service -->
<g id="edge47" class="edge">
<title>language&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7560.38,-2274.36C6859.83,-2204.74 5649.62,-2084.47 5120.41,-2031.88"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5120.7,-2029.27 5112.97,-2031.14 5120.18,-2034.49 5120.7,-2029.27"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="6570.79,-2155 6570.79,-2177.8 6672.47,-2177.8 6672.47,-2155 6570.79,-2155"/>
<text xml:space="preserve" text-anchor="start" x="6573.79" y="-2160.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取 TS 派生坐标</text>
</g>
<!-- language&#45;&gt;diagnostics -->
<g id="edge48" class="edge">
<title>language&#45;&gt;diagnostics</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8017.21,-2237.99C7921.46,-2117.86 7751.3,-1904.38 7652.3,-1780.18"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7654.5,-1778.73 7647.78,-1774.5 7650.4,-1782 7654.5,-1778.73"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="7899.18,-1993.6 7899.18,-2016.4 8056.88,-2016.4 8056.88,-1993.6 7899.18,-1993.6"/>
<text xml:space="preserve" text-anchor="start" x="7902.18" y="-1999.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">共享诊断服务和唯一结果类型</text>
</g>
<!-- language&#45;&gt;entities -->
<g id="edge50" class="edge">
<title>language&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7761.87,-2237.8C7467.17,-2153.1 7024.2,-2015.07 6654.3,-1855 6359.67,-1727.5 6312.49,-1641.75 6020,-1509.4 5976.48,-1489.71 5929.51,-1470.62 5883.49,-1453.05"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5884.46,-1450.61 5876.51,-1450.39 5882.59,-1455.51 5884.46,-1450.61"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="6654.3,-1832.2 6654.3,-1855 6812,-1855 6812,-1832.2 6654.3,-1832.2"/>
<text xml:space="preserve" text-anchor="start" x="6657.3" y="-1838" font-family="Arial" font-size="14.00" fill="#c9c9c9">共享实体服务与完整读取基准</text>
</g>
<!-- language&#45;&gt;project_model -->
<g id="edge52" class="edge">
<title>language&#45;&gt;project_model</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8323.55,-2237.86C8554.67,-2151.66 8917.76,-2019.03 9236,-1915 9448.77,-1845.45 9539.71,-1906.23 9719,-1772.2 9962.06,-1590.51 10090,-1502.46 10090,-1199 10090,-1199 10090,-1199 10090,-390 10090,-100.14 10485.13,-316.83 9106,-240 7752.86,-164.62 6126.2,-114.23 5537.5,-97.3"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5537.8,-94.68 5530.22,-97.09 5537.65,-99.93 5537.8,-94.68"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="10090,-1186.6 10090,-1209.4 10224.36,-1209.4 10224.36,-1186.6 10090,-1186.6"/>
<text xml:space="preserve" text-anchor="start" x="10093" y="-1192.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">定位工程文档的来源实体</text>
</g>
<!-- language&#45;&gt;lint -->
<g id="edge49" class="edge">
<title>language&#45;&gt;lint</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8122.65,-2238.08C8163.34,-2129.87 8229.53,-1940.54 8263,-1772.2 8307.6,-1547.88 8321.12,-1278.89 8325.22,-1136.82"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="8327.84,-1136.99 8325.42,-1129.42 8322.59,-1136.85 8327.84,-1136.99"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="8291.22,-1670.8 8291.22,-1693.6 8413.91,-1693.6 8413.91,-1670.8 8291.22,-1670.8"/>
<text xml:space="preserve" text-anchor="start" x="8294.22" y="-1676.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">保留纯检查诊断及来源</text>
</g>
<!-- language&#45;&gt;analysis -->
<g id="edge51" class="edge">
<title>language&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8184.61,-2237.91C8321.32,-2100.78 8543.8,-1828.7 8441,-1592.2 8316.41,-1305.57 8144.98,-1337.15 7914,-1126.6 7794.86,-1018 7799.1,-951.76 7664,-863.8 7626.12,-839.13 7583.63,-817.93 7540.67,-799.9"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7541.94,-797.58 7534.01,-797.14 7539.93,-802.43 7541.94,-797.58"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="8411.7,-1509.4 8411.7,-1532.2 8581.07,-1532.2 8581.07,-1509.4 8411.7,-1509.4"/>
<text xml:space="preserve" text-anchor="start" x="8414.7" y="-1515.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取同次分析的绑定与调用关系</text>
</g>
<!-- view_service&#45;&gt;conversion -->
<g id="edge56" class="edge">
<title>view_service&#45;&gt;conversion</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4625.94,-1915.16C4578.91,-1896.14 4530.1,-1875.57 4485.01,-1855 4432.64,-1831.12 4376.72,-1803.17 4325.99,-1776.84"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4327.46,-1774.64 4319.59,-1773.51 4325.03,-1779.3 4327.46,-1774.64"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4485.01,-1832.2 4485.01,-1855 4512,-1855 4512,-1832.2 4485.01,-1832.2"/>
<text xml:space="preserve" text-anchor="start" x="4488.01" y="-1840.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- view_service&#45;&gt;entities -->
<g id="edge57" class="edge">
<title>view_service&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4856.61,-1915.34C4857.93,-1823.52 4874.21,-1681.26 4953.62,-1592.2 5048.95,-1485.28 5196.57,-1427.68 5327.99,-1396.65"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5328.56,-1399.21 5335.28,-1394.96 5327.38,-1394.09 5328.56,-1399.21"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4953.62,-1670.8 4953.62,-1693.6 5193,-1693.6 5193,-1670.8 4953.62,-1670.8"/>
<text xml:space="preserve" text-anchor="start" x="4956.62" y="-1676.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">视图主动读取实体；派生结果经实体入口交付</text>
</g>
<!-- view_service&#45;&gt;project_model -->
<g id="edge58" class="edge">
<title>view_service&#45;&gt;project_model</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4841.23,-1915.26C4817.13,-1812.79 4769.21,-1641.42 4694,-1509.4 4582.77,-1314.15 4442.02,-1337.22 4363.72,-1126.6 4324.94,-1022.29 4364,-987.49 4364,-876.2 4364,-876.2 4364,-876.2 4364,-390 4364,-239.49 4804.47,-155.21 5084.61,-116.82"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5084.85,-119.44 5091.93,-115.82 5084.14,-114.23 5084.85,-119.44"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4363.72,-1025.2 4363.72,-1048 4600,-1048 4600,-1025.2 4363.72,-1025.2"/>
<text xml:space="preserve" text-anchor="start" x="4366.72" y="-1031" font-family="Arial" font-size="14.00" fill="#c9c9c9">从本次逻辑快照识别独立 Canvas 及其来源</text>
</g>
<!-- diagnostics&#45;&gt;entities -->
<g id="edge60" class="edge">
<title>diagnostics&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7362.38,-1638.65C7176.82,-1602.16 6900.12,-1549.32 6658,-1509.4 6401.6,-1467.12 6108.61,-1425.96 5898.25,-1397.66"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5898.76,-1395.08 5890.98,-1396.68 5898.06,-1400.28 5898.76,-1395.08"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="6783.09,-1509.4 6783.09,-1532.2 6905.78,-1532.2 6905.78,-1509.4 6783.09,-1509.4"/>
<text xml:space="preserve" text-anchor="start" x="6786.09" y="-1515.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">诊断主动读取实体快照</text>
</g>
<!-- diagnostics&#45;&gt;project_model -->
<g id="edge63" class="edge">
<title>diagnostics&#45;&gt;project_model</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7787.87,-1611.23C7815.61,-1603.87 7843.83,-1597.25 7871,-1592.2 8284.23,-1515.37 9413.59,-1691.75 9757,-1449.4 9856.46,-1379.21 9868,-1320.73 9868,-1199 9868,-1199 9868,-1199 9868,-390 9868,-159.16 9838.48,-292.59 9023,-240 7703.7,-154.92 6117.29,-110.56 5537.35,-96.26"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5537.78,-93.64 5530.22,-96.08 5537.66,-98.89 5537.78,-93.64"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="9868,-863.8 9868,-886.6 9967.35,-886.6 9967.35,-863.8 9868,-863.8"/>
<text xml:space="preserve" text-anchor="start" x="9871" y="-869.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">关联诊断所属零件</text>
</g>
<!-- diagnostics&#45;&gt;lint -->
<g id="edge59" class="edge">
<title>diagnostics&#45;&gt;lint</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7678.77,-1592.39C7819.69,-1471.78 8070.56,-1257.07 8215.41,-1133.1"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="8216.79,-1135.37 8220.79,-1128.5 8213.38,-1131.39 8216.79,-1135.37"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="8050.21,-1348 8050.21,-1370.8 8260.82,-1370.8 8260.82,-1348 8050.21,-1348"/>
<text xml:space="preserve" text-anchor="start" x="8053.21" y="-1353.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">调用纯检查，诊断状态归 Diagnostics</text>
</g>
<!-- diagnostics&#45;&gt;semantic -->
<g id="edge61" class="edge">
<title>diagnostics&#45;&gt;semantic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7436.54,-1592.38C7389.68,-1564.09 7336.43,-1533.83 7286,-1509.4 7239.44,-1486.85 6644.89,-1261.11 6299.08,-1130.23"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6300.21,-1127.85 6292.26,-1127.65 6298.35,-1132.76 6300.21,-1127.85"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="7132.54,-1348 7132.54,-1370.8 7266.9,-1370.8 7266.9,-1348 7132.54,-1348"/>
<text xml:space="preserve" text-anchor="start" x="7135.54" y="-1353.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取已装配的零件上下文</text>
</g>
<!-- diagnostics&#45;&gt;analysis -->
<g id="edge62" class="edge">
<title>diagnostics&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7544.97,-1592.45C7483.82,-1411.72 7345.24,-1002.18 7281.37,-813.43"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7283.88,-812.65 7278.99,-806.39 7278.91,-814.33 7283.88,-812.65"/>
</g>
<!-- conversion&#45;&gt;entities -->
<g id="edge64" class="edge">
<title>conversion&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4429.17,-1596.72C4532.66,-1566.77 4651.66,-1534.34 4761.01,-1509.4 4948.5,-1466.63 5161.63,-1429.37 5327.81,-1402.8"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5328.21,-1405.4 5335.2,-1401.62 5327.38,-1400.21 5328.21,-1405.4"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4761.01,-1509.4 4761.01,-1532.2 4788,-1532.2 4788,-1509.4 4761.01,-1509.4"/>
<text xml:space="preserve" text-anchor="start" x="4764.01" y="-1517.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- conversion&#45;&gt;project_model -->
<g id="edge66" class="edge">
<title>conversion&#45;&gt;project_model</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4125.06,-1592.29C4107.44,-1528.44 4088,-1439.96 4088,-1360.4 4088,-1360.4 4088,-1360.4 4088,-390 4088,-187.15 4730.89,-121.27 5084.44,-100.38"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5084.46,-103.01 5091.79,-99.95 5084.15,-97.76 5084.46,-103.01"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4088,-863.8 4088,-886.6 4114.99,-886.6 4114.99,-863.8 4088,-863.8"/>
<text xml:space="preserve" text-anchor="start" x="4091" y="-872" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- conversion&#45;&gt;script -->
<g id="edge65" class="edge">
<title>conversion&#45;&gt;script</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4196.99,-1592.6C4254.3,-1484.71 4363.6,-1302.57 4501,-1186.6 4548.4,-1146.59 4573.17,-1157.42 4627,-1126.6 5029.56,-896.09 5062.68,-719.14 5491,-541 5649.87,-474.93 5839.7,-437.72 5990.39,-417.01"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5990.64,-419.63 5997.72,-416.02 5989.93,-414.42 5990.64,-419.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4887.79,-1025.2 4887.79,-1048 4914.78,-1048 4914.78,-1025.2 4887.79,-1025.2"/>
<text xml:space="preserve" text-anchor="start" x="4890.79" y="-1033.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- entities&#45;&gt;files -->
<g id="edge69" class="edge">
<title>entities&#45;&gt;files</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5338.09,-1332.11C4721.39,-1273.15 3230.5,-1130.59 2575.56,-1067.96"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2576.23,-1065.39 2568.52,-1067.29 2575.73,-1070.62 2576.23,-1065.39"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4036.1,-1186.6 4036.1,-1209.4 4294.14,-1209.4 4294.14,-1186.6 4036.1,-1186.6"/>
<text xml:space="preserve" text-anchor="start" x="4039.1" y="-1192.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">实体层唯一业务 IO；读取与提交分别授权到文件</text>
</g>
<!-- entities&#45;&gt;project_model -->
<g id="edge73" class="edge">
<title>entities&#45;&gt;project_model</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5512.25,-1269.56C5367.34,-1134.28 5106.47,-860.83 5006,-563.8 4957.45,-420.27 5079.72,-277.09 5183.62,-186.53"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5185.13,-188.7 5189.09,-181.81 5181.7,-184.72 5185.13,-188.7"/>
</g>
<!-- entities&#45;&gt;script -->
<g id="edge72" class="edge">
<title>entities&#45;&gt;script</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5634.83,-1269.78C5658.47,-1183.37 5701.26,-1050.2 5763,-946.6 5870.09,-766.92 6039.49,-591.86 6148.93,-487.97"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6150.54,-490.07 6154.18,-483.01 6146.93,-486.25 6150.54,-490.07"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5813.29,-863.8 5813.29,-886.6 5840.29,-886.6 5840.29,-863.8 5813.29,-863.8"/>
<text xml:space="preserve" text-anchor="start" x="5816.29" y="-872" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- entities&#45;&gt;semantic -->
<g id="edge70" class="edge">
<title>entities&#45;&gt;semantic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5735.26,-1269.47C5793.81,-1226.87 5863.98,-1175.83 5923.55,-1132.49"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5924.92,-1134.74 5929.44,-1128.21 5921.83,-1130.5 5924.92,-1134.74"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5846.72,-1186.6 5846.72,-1209.4 5922.74,-1209.4 5922.74,-1186.6 5846.72,-1186.6"/>
<text xml:space="preserve" text-anchor="start" x="5849.72" y="-1192.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">快照语义装配</text>
</g>
<!-- entities&#45;&gt;analysis -->
<g id="edge71" class="edge">
<title>entities&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5887.73,-1280.02C6026.24,-1238.33 6196.02,-1183.92 6345,-1126.6 6597.51,-1029.45 6879.98,-896.56 7060.66,-808.31"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7061.68,-810.73 7067.27,-805.08 7059.38,-806.01 7061.68,-810.73"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="6762.08,-1025.2 6762.08,-1048 7001.46,-1048 7001.46,-1025.2 6762.08,-1025.2"/>
<text xml:space="preserve" text-anchor="start" x="6765.08" y="-1031" font-family="Arial" font-size="14.00" fill="#c9c9c9">从同次快照与脚本 AST 构造符号表及调用图</text>
</g>
<!-- files&#45;&gt;project_model -->
<g id="edge74" class="edge">
<title>files&#45;&gt;project_model</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2347.17,-946.61C2526.4,-774.21 2950.89,-397.81 3390,-240 3696.09,-129.99 4645.67,-101.14 5084.46,-93.62"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5084.25,-96.25 5091.71,-93.5 5084.16,-91 5084.25,-96.25"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2831.59,-541 2831.59,-563.8 3082.64,-563.8 3082.64,-541 2831.59,-541"/>
<text xml:space="preserve" text-anchor="start" x="2834.59" y="-546.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">文件边界使用统一相对路径校验与文件事实合同</text>
</g>
<!-- lint_tests&#45;&gt;lint_test_support -->
<g id="edge12" class="edge">
<title>lint_tests&#45;&gt;lint_test_support</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M9939.65,-2883.71C10015.33,-2828.28 10090,-2748.92 10090,-2651.6 10090,-2651.6 10090,-2651.6 10090,-1681.2 10090,-1502.44 9890.25,-1423.29 9711.88,-1388.24"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="9712.62,-1385.71 9704.76,-1386.87 9711.63,-1390.87 9712.62,-1385.71"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="10090,-2155 10090,-2177.8 10201.02,-2177.8 10201.02,-2155 10090,-2155"/>
<text xml:space="preserve" text-anchor="start" x="10093" y="-2160.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">真实结构化测试输入</text>
</g>
<!-- lint_tests&#45;&gt;lint -->
<g id="edge13" class="edge">
<title>lint_tests&#45;&gt;lint</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M9732.8,-2883.69C9721.84,-2863.93 9710.41,-2843.02 9700,-2823.4 9468.78,-2387.52 9498.52,-2225.06 9200,-1832.2 8979.12,-1541.52 8642.93,-1270.63 8458.85,-1132.74"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="8460.48,-1130.67 8452.9,-1128.28 8457.33,-1134.88 8460.48,-1130.67"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="9372.57,-1993.6 9372.57,-2016.4 9518.6,-2016.4 9518.6,-1993.6 9372.57,-1993.6"/>
<text xml:space="preserve" text-anchor="start" x="9375.57" y="-1999.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">验证方法规则和完整图规则</text>
</g>
<!-- lint_tests&#45;&gt;script -->
<g id="edge14" class="edge">
<title>lint_tests&#45;&gt;script</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M9765.7,-2883.47C9749.25,-2799.95 9723.46,-2671.58 9699,-2560.6 9635.52,-2272.63 9684.11,-2175.54 9546,-1915 9414.49,-1666.92 9220.82,-1711.07 9119,-1449.4 9037.96,-1241.14 9256.91,-1124.76 9122,-946.6 8809.32,-533.67 7169.25,-426.6 6519.99,-400.19"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6520.18,-397.57 6512.58,-399.89 6519.97,-402.82 6520.18,-397.57"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="9434.64,-1670.8 9434.64,-1693.6 9545.66,-1693.6 9545.66,-1670.8 9434.64,-1670.8"/>
<text xml:space="preserve" text-anchor="start" x="9437.64" y="-1676.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">消费共享 AST 类型</text>
</g>
<!-- lint_test_support&#45;&gt;project_model -->
<g id="edge37" class="edge">
<title>lint_test_support&#45;&gt;project_model</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M9524.3,-1269.55C9573.72,-1209.19 9626,-1124.75 9626,-1037.6 9626,-1037.6 9626,-1037.6 9626,-390 9626,-183.07 6426.27,-110.81 5537.55,-94.73"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5537.77,-92.1 5530.22,-94.59 5537.68,-97.35 5537.77,-92.1"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="9626,-702.4 9626,-725.2 9702.01,-725.2 9702.01,-702.4 9626,-702.4"/>
<text xml:space="preserve" text-anchor="start" x="9629" y="-708.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">真实逻辑实体</text>
</g>
<!-- lint_test_support&#45;&gt;lint -->
<g id="edge34" class="edge">
<title>lint_test_support&#45;&gt;lint</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M9174.36,-1282.27C9015.65,-1236.45 8812.54,-1177.8 8644.97,-1129.41"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="8645.84,-1126.93 8637.91,-1127.37 8644.39,-1131.98 8645.84,-1126.93"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="8915.81,-1186.6 8915.81,-1209.4 9003.49,-1209.4 9003.49,-1186.6 8915.81,-1186.6"/>
<text xml:space="preserve" text-anchor="start" x="8918.81" y="-1192.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">构造纯检查输入</text>
</g>
<!-- lint_test_support&#45;&gt;script -->
<g id="edge36" class="edge">
<title>lint_test_support&#45;&gt;script</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M9443.74,-1269.55C9449.42,-1097.4 9434.19,-719.69 9211,-541 9106.86,-457.62 7225.91,-411.46 6519.85,-397.01"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6520.12,-394.39 6512.57,-396.86 6520.01,-399.64 6520.12,-394.39"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="9406.6,-863.8 9406.6,-886.6 9433.59,-886.6 9433.59,-863.8 9406.6,-863.8"/>
<text xml:space="preserve" text-anchor="start" x="9409.6" y="-872" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- lint_test_support&#45;&gt;analysis -->
<g id="edge35" class="edge">
<title>lint_test_support&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M9322.17,-1269.5C9189.37,-1172.67 8961.37,-1021.6 8740,-946.6 8239.25,-776.94 8077.22,-908.59 7559,-803.8 7553.18,-802.62 7547.31,-801.39 7541.41,-800.11"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7542.29,-797.62 7534.4,-798.57 7541.16,-802.75 7542.29,-797.62"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="9103.23,-1025.2 9103.23,-1048 9214.25,-1048 9214.25,-1025.2 9103.23,-1025.2"/>
<text xml:space="preserve" text-anchor="start" x="9106.23" y="-1031" font-family="Arial" font-size="14.00" fill="#c9c9c9">同次符号和调用分析</text>
</g>
<!-- lint&#45;&gt;script -->
<g id="edge68" class="edge">
<title>lint&#45;&gt;script</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8173.2,-946.68C8126.38,-919.83 8074.69,-890.43 8027,-863.8 7832.17,-755.01 7796.71,-697.25 7586,-623.8 7228.74,-499.27 6793.28,-439.64 6519.99,-412.57"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6520.26,-409.96 6512.54,-411.84 6519.75,-415.18 6520.26,-409.96"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="7921.77,-702.4 7921.77,-725.2 7948.76,-725.2 7948.76,-702.4 7921.77,-702.4"/>
<text xml:space="preserve" text-anchor="start" x="7924.77" y="-710.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- lint&#45;&gt;analysis -->
<g id="edge67" class="edge">
<title>lint&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8116.63,-946.62C8044.31,-917.92 7962.33,-887.45 7886,-863.8 7774.85,-829.36 7650.64,-798.65 7541.57,-774.19"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7542.24,-771.65 7534.35,-772.58 7541.1,-776.78 7542.24,-771.65"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="7947.17,-863.8 7947.17,-886.6 7999.85,-886.6 7999.85,-863.8 7947.17,-863.8"/>
<text xml:space="preserve" text-anchor="start" x="7950.17" y="-869.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">分析结果</text>
</g>
<!-- script&#45;&gt;conversion -->
<g id="edge80" class="edge">
<title>script&#45;&gt;conversion</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M6089.8,-480.92C6012.47,-523.23 5919.43,-575.11 5837,-623.8 5258.62,-965.41 4586.59,-1398.6 4297.41,-1586.8"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4296.36,-1584.35 4291.5,-1590.65 4299.22,-1588.75 4296.36,-1584.35"/>
</g>
<!-- script&#45;&gt;project_model -->
<g id="edge81" class="edge">
<title>script&#45;&gt;project_model</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M6000.47,-309.38C5855.95,-263.61 5676.63,-206.81 5537.08,-162.61"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5537.94,-160.13 5529.99,-160.36 5536.35,-165.13 5537.94,-160.13"/>
</g>
<!-- assets&#45;&gt;asset_generation -->
<g id="edge38" class="edge">
<title>assets&#45;&gt;asset_generation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1730.25,-2237.87C1614.9,-2194.53 1476.26,-2142.46 1359.63,-2098.64"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1360.62,-2096.21 1352.68,-2096.03 1358.77,-2101.13 1360.62,-2096.21"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1565.61,-2155 1565.61,-2177.8 1723.3,-2177.8 1723.3,-2155 1565.61,-2155"/>
<text xml:space="preserve" text-anchor="start" x="1568.61" y="-2160.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">将生成及评阅委托给能力入口</text>
</g>
<!-- assets&#45;&gt;asset_processing -->
<g id="edge39" class="edge">
<title>assets&#45;&gt;asset_processing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1968.39,-2237.87C1969.03,-2196.67 1969.79,-2147.56 1970.45,-2105.17"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1973.08,-2105.4 1970.57,-2097.86 1967.83,-2105.31 1973.08,-2105.4"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1969.65,-2155 1969.65,-2177.8 2244.04,-2177.8 2244.04,-2155 1969.65,-2155"/>
<text xml:space="preserve" text-anchor="start" x="1972.65" y="-2160.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">交付候选文件组与验收要求，或选定图片与切片参数</text>
</g>
<!-- assets&#45;&gt;asset_candidates -->
<g id="edge40" class="edge">
<title>assets&#45;&gt;asset_candidates</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2212.9,-2237.87C2332.83,-2194.49 2476.99,-2142.35 2598.21,-2098.51"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2599,-2101.02 2605.16,-2096 2597.21,-2096.08 2599,-2101.02"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2437.1,-2155 2437.1,-2177.8 2641.47,-2177.8 2641.47,-2155 2437.1,-2155"/>
<text xml:space="preserve" text-anchor="start" x="2440.1" y="-2160.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">持有暂存标识并按候选寿命读取与释放</text>
</g>
<!-- editing&#45;&gt;view_service -->
<g id="edge41" class="edge">
<title>editing&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5014.46,-2237.94C4986.04,-2220.85 4959.13,-2200.91 4936.5,-2177.8 4916.46,-2157.33 4901.18,-2130.72 4889.73,-2104.58"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4892.2,-2103.66 4886.87,-2097.77 4887.36,-2105.7 4892.2,-2103.66"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4936.5,-2155 4936.5,-2177.8 5193,-2177.8 5193,-2155 4936.5,-2155"/>
<text xml:space="preserve" text-anchor="start" x="4939.5" y="-2160.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">只读取具名视图；提交后的派生刷新由Host驱动</text>
</g>
<!-- editing&#45;&gt;conversion -->
<g id="edge42" class="edge">
<title>editing&#45;&gt;conversion</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4979.63,-2246.84C4791.26,-2190.47 4567.93,-2120.64 4528.01,-2095 4398.87,-2012.08 4285.72,-1873.7 4218.37,-1780.5"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4220.67,-1779.2 4214.16,-1774.64 4216.4,-1782.26 4220.67,-1779.2"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4528.01,-1993.6 4528.01,-2016.4 4555,-2016.4 4555,-1993.6 4528.01,-1993.6"/>
<text xml:space="preserve" text-anchor="start" x="4531.01" y="-2001.8" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- editing&#45;&gt;entities -->
<g id="edge43" class="edge">
<title>editing&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5286.06,-2238.05C5353.42,-2057.23 5506.1,-1647.37 5576.36,-1458.75"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5578.74,-1459.9 5578.89,-1451.95 5573.82,-1458.07 5578.74,-1459.9"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5437.15,-1832.2 5437.15,-1855 5594.85,-1855 5594.85,-1832.2 5437.15,-1832.2"/>
<text xml:space="preserve" text-anchor="start" x="5440.15" y="-1838" font-family="Arial" font-size="14.00" fill="#c9c9c9">编辑候选经唯一实体入口提交</text>
</g>
<!-- editing&#45;&gt;project_model -->
<g id="edge46" class="edge">
<title>editing&#45;&gt;project_model</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4979.9,-2251.99C4961,-2247.1 4942.23,-2242.33 4924,-2237.8 4253.96,-2071.4 3473,-2373.59 3473,-1683.2 3473,-1683.2 3473,-1683.2 3473,-390 3473,-228.5 4592.87,-136.94 5084.34,-104.54"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5084.42,-107.17 5091.73,-104.06 5084.08,-101.93 5084.42,-107.17"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3473,-1186.6 3473,-1209.4 3654.03,-1209.4 3654.03,-1186.6 3473,-1186.6"/>
<text xml:space="preserve" text-anchor="start" x="3476" y="-1192.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">纯变更计划使用当前逻辑实体快照</text>
</g>
<!-- editing&#45;&gt;semantic -->
<g id="edge44" class="edge">
<title>editing&#45;&gt;semantic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5353.85,-2238.07C5452.85,-2147.82 5604.52,-2000.85 5714,-1855 5838.27,-1689.44 5864.56,-1640.98 5943,-1449.4 5985.33,-1346.02 6016.32,-1221.47 6034.63,-1136.61"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6037.17,-1137.3 6036.17,-1129.42 6032.03,-1136.2 6037.17,-1137.3"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5881.36,-1670.8 5881.36,-1693.6 6027.39,-1693.6 6027.39,-1670.8 5881.36,-1670.8"/>
<text xml:space="preserve" text-anchor="start" x="5884.36" y="-1676.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">验证候选零件的转换上下文</text>
</g>
<!-- editing&#45;&gt;analysis -->
<g id="edge45" class="edge">
<title>editing&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5424.11,-2237.9C5500.17,-2196.69 5589.97,-2145.69 5668,-2095 5850.06,-1976.74 6247.49,-1587.72 6449.97,-1509.4 6580.52,-1458.9 6971.65,-1541.57 7077,-1449.4 7260.11,-1289.21 7267.5,-974.6 7257.79,-814.09"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7260.41,-814.09 7257.32,-806.77 7255.18,-814.42 7260.41,-814.09"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="6449.97,-1509.4 6449.97,-1532.2 6631,-1532.2 6631,-1509.4 6449.97,-1509.4"/>
<text xml:space="preserve" text-anchor="start" x="6452.97" y="-1515.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">核对原始与候选的符号和调用诊断</text>
</g>
<!-- preview&#45;&gt;entities -->
<g id="edge53" class="edge">
<title>preview&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5826.89,-2237.95C5769.46,-2131.14 5677.99,-1944.7 5637,-1772.2 5612.13,-1667.53 5608.18,-1543.89 5609.17,-1459.59"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5611.79,-1459.82 5609.27,-1452.28 5606.54,-1459.74 5611.79,-1459.82"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5658.81,-1832.2 5658.81,-1855 5758.16,-1855 5758.16,-1832.2 5658.81,-1832.2"/>
<text xml:space="preserve" text-anchor="start" x="5661.81" y="-1838" font-family="Arial" font-size="14.00" fill="#c9c9c9">预览只读实体资源</text>
</g>
<!-- asset_generation&#45;&gt;config -->
<g id="edge55" class="edge">
<title>asset_generation&#45;&gt;config</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1032.6,-1915.07C994.57,-1873 949.09,-1822.68 910.23,-1779.69"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="912.31,-1778.08 905.33,-1774.28 908.41,-1781.6 912.31,-1778.08"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="976.7,-1832.2 976.7,-1855 1003.69,-1855 1003.69,-1832.2 976.7,-1832.2"/>
<text xml:space="preserve" text-anchor="start" x="979.7" y="-1840.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- semantic&#45;&gt;project_model -->
<g id="edge77" class="edge">
<title>semantic&#45;&gt;project_model</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5855.92,-946.65C5827.64,-929.1 5800.29,-909.06 5777,-886.6 5562.2,-679.47 5413.14,-352.14 5347.96,-189.49"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5350.51,-188.77 5345.29,-182.78 5345.63,-190.72 5350.51,-188.77"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5530.89,-541 5530.89,-563.8 5630.24,-563.8 5630.24,-541 5530.89,-541"/>
<text xml:space="preserve" text-anchor="start" x="5533.89" y="-546.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">工程逻辑快照合同</text>
</g>
<!-- semantic&#45;&gt;script -->
<g id="edge76" class="edge">
<title>semantic&#45;&gt;script</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M6081.74,-946.79C6119.07,-827.26 6185.26,-615.31 6224.13,-490.85"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6226.59,-491.77 6226.32,-483.82 6221.58,-490.2 6226.59,-491.77"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="6181.02,-702.4 6181.02,-725.2 6208.01,-725.2 6208.01,-702.4 6181.02,-702.4"/>
<text xml:space="preserve" text-anchor="start" x="6184.02" y="-710.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- semantic&#45;&gt;analysis -->
<g id="edge75" class="edge">
<title>semantic&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M6289.4,-953.99C6380.62,-923.74 6486.29,-890.36 6583.32,-863.8 6703.99,-830.77 6838.44,-799.59 6954.67,-774.38"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6955.05,-776.98 6961.82,-772.83 6953.94,-771.85 6955.05,-776.98"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="6583.32,-863.8 6583.32,-886.6 6671,-886.6 6671,-863.8 6583.32,-863.8"/>
<text xml:space="preserve" text-anchor="start" x="6586.32" y="-869.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">符号表与调用图</text>
</g>
<!-- analysis&#45;&gt;project_model -->
<g id="edge79" class="edge">
<title>analysis&#45;&gt;project_model</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7131.97,-623.95C7001.41,-528.64 6779.44,-380.31 6565,-301 6220.36,-173.54 5793.71,-123.05 5537.42,-103.32"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5537.93,-100.73 5530.25,-102.78 5537.53,-105.96 5537.93,-100.73"/>
</g>
<!-- analysis&#45;&gt;script -->
<g id="edge78" class="edge">
<title>analysis&#45;&gt;script</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M6972.71,-623.87C6831.04,-578.1 6659.16,-522.57 6519.13,-477.33"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6520.35,-474.97 6512.41,-475.16 6518.74,-479.96 6520.35,-474.97"/>
</g>
</g>
</svg>
`;case`workspace_services`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="6886pt" height="1937pt"
 viewBox="0.00 0.00 6886.00 1937.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1921.85)">
<g id="clust1" class="cluster">
<title>cluster_host</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="3053.28,-1612.4 3053.28,-1898.8 3613.28,-1898.8 3613.28,-1612.4 3053.28,-1612.4"/>
<text xml:space="preserve" text-anchor="start" x="3061.28" y="-1885.9" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">工作区 HOST</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_conversion</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="64.28,-605.6 64.28,-1230.8 1300.28,-1230.8 1300.28,-605.6 64.28,-605.6"/>
<text xml:space="preserve" text-anchor="start" x="72.28" y="-1217.9" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">仅缓存状态的转换服务</text>
</g>
<!-- logic -->
<g id="node1" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3581.73,-1824.4 3084.83,-1824.4 3084.83,-1644.4 3581.73,-1644.4 3581.73,-1824.4"/>
<text xml:space="preserve" text-anchor="start" x="3243.26" y="-1755.4" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 组合根与受控入口</text>
<text xml:space="preserve" text-anchor="start" x="3154.88" y="-1732.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer</text>
<text xml:space="preserve" text-anchor="start" x="3104.89" y="-1714.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由</text>
<text xml:space="preserve" text-anchor="start" x="3215.75" y="-1696.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 主动分派，工程状态经实体层读取。</text>
</g>
<!-- ts -->
<g id="node2" class="node">
<title>ts</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1260.39,-1148.4 740.17,-1148.4 740.17,-968.4 1260.39,-968.4 1260.39,-1148.4"/>
<text xml:space="preserve" text-anchor="start" x="906.93" y="-1088.4" font-family="Arial" font-size="20.00" fill="#eff6ff">零件与 TS 视图双向转换</text>
<text xml:space="preserve" text-anchor="start" x="846.07" y="-1065.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">内部零件实体与 TS 视图双向转换，消费完整 Context</text>
<text xml:space="preserve" text-anchor="start" x="760.22" y="-1047.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">和显式语义依据，以同次打印状态交付正文、位置映射与独立索引声明。共享 Canvas</text>
<text xml:space="preserve" text-anchor="start" x="814.4" y="-1029.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">服务完成内联双向转换。工作区 Scope 按零件路径持有官方 AST</text>
<text xml:space="preserve" text-anchor="start" x="869" y="-1011.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">与片段状态，视图层统一驱动更新、删除与释放</text>
</g>
<!-- html -->
<g id="node3" class="node">
<title>html</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="629.89,-1148.4 104.67,-1148.4 104.67,-968.4 629.89,-968.4 629.89,-1148.4"/>
<text xml:space="preserve" text-anchor="start" x="220.02" y="-1097.4" font-family="Arial" font-size="20.00" fill="#eff6ff">独立 Canvas 与 HTML 视图双向转换</text>
<text xml:space="preserve" text-anchor="start" x="185.13" y="-1074.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">工作区 Layer 取得共享 CanvasConversion，无状态组合独立</text>
<text xml:space="preserve" text-anchor="start" x="124.73" y="-1056.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">Canvas 实体与视图相对路径，复用既有片段转换及固定文档壳交付完整 HTML/XML</text>
<text xml:space="preserve" text-anchor="start" x="172.24" y="-1038.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">视图；反向读取当前文本并保持原实体身份、来源及完整基准。Views</text>
<text xml:space="preserve" text-anchor="start" x="148.47" y="-1020.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一调度交付与持久化；缓存、资源读取和 Scope 由共享服务拥有，PNG 由</text>
<text xml:space="preserve" text-anchor="start" x="273.91" y="-1002.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">Preview/Renderer 独立交付。</text>
</g>
<!-- canvas -->
<g id="node4" class="node">
<title>canvas</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1217.47,-825.6 783.09,-825.6 783.09,-645.6 1217.47,-645.6 1217.47,-825.6"/>
<text xml:space="preserve" text-anchor="start" x="872.47" y="-756.6" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas 与 HTML 片段双向转换</text>
<text xml:space="preserve" text-anchor="start" x="868.15" y="-733.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Canvas 实体、Base64 与 Hjson 和 HTML</text>
<text xml:space="preserve" text-anchor="start" x="803.14" y="-715.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">片段六向互转；资源读取经实体层，唯一原生 Effect Cache 归工作区</text>
<text xml:space="preserve" text-anchor="start" x="878.99" y="-697.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Scope，按方向、输入和实际资源指纹失效</text>
</g>
<!-- diagnostics -->
<g id="node5" class="node">
<title>diagnostics</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2527.31,-1148.4 2101.25,-1148.4 2101.25,-968.4 2527.31,-968.4 2527.31,-1148.4"/>
<text xml:space="preserve" text-anchor="start" x="2280.94" y="-1079.4" font-family="Arial" font-size="20.00" fill="#eff6ff">诊断业务</text>
<text xml:space="preserve" text-anchor="start" x="2121.3" y="-1056.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">按受控入口读取实体与同次分析，执行脚本和调用图 Lint。read_lint</text>
<text xml:space="preserve" text-anchor="start" x="2126.73" y="-1038.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">同时交付工具链 tsconfig 的原生 TypeScript 编译诊断，由 Host</text>
<text xml:space="preserve" text-anchor="start" x="2270.52" y="-1020.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有编译程序。</text>
</g>
<!-- editing -->
<g id="node6" class="node">
<title>editing</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3606.73,-1501.6 3059.82,-1501.6 3059.82,-1321.6 3606.73,-1321.6 3606.73,-1501.6"/>
<text xml:space="preserve" text-anchor="start" x="3299.94" y="-1441.6" font-family="Arial" font-size="20.00" fill="#eff6ff">编辑业务</text>
<text xml:space="preserve" text-anchor="start" x="3079.88" y="-1418.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">读取视图原文或快速重构意图与完整基准，按输入反向转换或读取结构化语义，以 Change</text>
<text xml:space="preserve" text-anchor="start" x="3203.22" y="-1400.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Plan 形成统一 EntityChange/Schematics</text>
<text xml:space="preserve" text-anchor="start" x="3094.48" y="-1382.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">候选，校验后经实体提交。提交后实体重读实际文件，由 Host 主动调用 Views。TS</text>
<text xml:space="preserve" text-anchor="start" x="3151.99" y="-1364.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">编辑已接通原文与基准核对、反向转换、候选分析、提交及刷新。</text>
</g>
<!-- preview -->
<g id="node7" class="node">
<title>preview</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5707.79,-1501.6 5226.76,-1501.6 5226.76,-1321.6 5707.79,-1321.6 5707.79,-1501.6"/>
<text xml:space="preserve" text-anchor="start" x="5397.25" y="-1432.6" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas 预览业务</text>
<text xml:space="preserve" text-anchor="start" x="5246.82" y="-1409.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">接收具名 HTML 视图、viewport、固定字体与显式时间及组合根注入的 CPU</text>
<text xml:space="preserve" text-anchor="start" x="5264.31" y="-1391.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">后端；只读实体资源与调色板，调用唯一 renderer，交付源身份、PNG</text>
<text xml:space="preserve" text-anchor="start" x="5248.49" y="-1373.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">结果和完整读取基准。工作区独立拥有预览缓存，不参与视图刷新或文件写出。</text>
</g>
<!-- assets -->
<g id="node8" class="node">
<title>assets</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="6855.65,-1501.6 6102.9,-1501.6 6102.9,-1321.6 6855.65,-1321.6 6855.65,-1501.6"/>
<text xml:space="preserve" text-anchor="start" x="6404.26" y="-1432.6" font-family="Arial" font-size="20.00" fill="#eff6ff">生成任务与候选选择</text>
<text xml:space="preserve" text-anchor="start" x="6425.92" y="-1409.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有 Host Scope</text>
<text xml:space="preserve" text-anchor="start" x="6122.96" y="-1391.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">内的生成任务记录及候选身份，分派生成与校验。生成状态由执行事实决定，候选的可用性由校验与消费事实决定。明确确认交由</text>
<text xml:space="preserve" text-anchor="start" x="6405.51" y="-1373.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 的工程提交链执行。</text>
</g>
<!-- view_service -->
<g id="node9" class="node">
<title>view_service</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3968.39,-1148.4 3468.17,-1148.4 3468.17,-968.4 3968.39,-968.4 3968.39,-1148.4"/>
<text xml:space="preserve" text-anchor="start" x="3626.59" y="-1088.4" font-family="Arial" font-size="20.00" fill="#eff6ff">第三层：视图关联与交付</text>
<text xml:space="preserve" text-anchor="start" x="3488.22" y="-1065.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context</text>
<text xml:space="preserve" text-anchor="start" x="3553.66" y="-1047.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">与基准，经共享转换交付视图。files 在启动时对照已有 TS</text>
<text xml:space="preserve" text-anchor="start" x="3503.66" y="-1029.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory</text>
<text xml:space="preserve" text-anchor="start" x="3568.25" y="-1011.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">按需读取。缓存归转换服务，源数据与派生数据隔离。</text>
</g>
<!-- change_plan -->
<g id="node10" class="node">
<title>change_plan</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5398.62,-1148.4 4299.94,-1148.4 4299.94,-968.4 5398.62,-968.4 5398.62,-1148.4"/>
<text xml:space="preserve" text-anchor="start" x="4790.93" y="-1097.4" font-family="Arial" font-size="20.00" fill="#eff6ff">变更计划纯计算</text>
<text xml:space="preserve" text-anchor="start" x="4746.75" y="-1074.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">视图编辑、重命名、脚本与 Canvas</text>
<text xml:space="preserve" text-anchor="start" x="4320" y="-1056.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">导入导出的无状态纯计算计划。单次同步调用消费同次逻辑快照、完整读取基准、原分析及具名格式编辑、重构意图或实体操作请求，输出既有强类型操作集合、诊断和实际依赖基准。Editing</text>
<text xml:space="preserve" text-anchor="start" x="4739.66" y="-1038.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">调用 Entities 物化内存候选，Entities</text>
<text xml:space="preserve" text-anchor="start" x="4726.33" y="-1020.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">从候选及未改变依赖准备语义输入，Editing</text>
<text xml:space="preserve" text-anchor="start" x="4599.64" y="-1002.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">调用既有纯分析校验候选的受影响绑定后交付；候选不替换工作区快照或写工程。Entities</text>
</g>
<!-- entities -->
<g id="node11" class="node">
<title>entities</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3100.41,-825.6 2550.15,-825.6 2550.15,-645.6 3100.41,-645.6 3100.41,-825.6"/>
<text xml:space="preserve" text-anchor="start" x="2758.6" y="-774.6" font-family="Arial" font-size="20.00" fill="#eff6ff">第二层：工程实体</text>
<text xml:space="preserve" text-anchor="start" x="2630.25" y="-751.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID</text>
<text xml:space="preserve" text-anchor="start" x="2620.24" y="-733.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity</text>
<text xml:space="preserve" text-anchor="start" x="2570.21" y="-715.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity</text>
<text xml:space="preserve" text-anchor="start" x="2689.84" y="-697.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">与 ToolkitEntity 直接继承，TS/HTML 视图经</text>
<text xml:space="preserve" text-anchor="start" x="2784.43" y="-679.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">ToolkitEntity</text>
</g>
<!-- files -->
<g id="node12" class="node">
<title>files</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2236.89,-502.8 1621.67,-502.8 1621.67,-322.8 2236.89,-322.8 2236.89,-502.8"/>
<text xml:space="preserve" text-anchor="start" x="1837.59" y="-442.8" font-family="Arial" font-size="20.00" fill="#eff6ff">第一层：文件管理与监听</text>
<text xml:space="preserve" text-anchor="start" x="1641.72" y="-419.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有唯一工程根并提供原始字节、实际元数据、目录枚举及四类文件变更原语；实体层唯一编排工程业务</text>
<text xml:space="preserve" text-anchor="start" x="1721.3" y="-401.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">IO。仅有一份工作区 Effect Cache 管理有界字节内容，键为含 revision</text>
<text xml:space="preserve" text-anchor="start" x="1727.97" y="-383.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">的 FileMetadata；Chokidar 提供实际变化目录批次；Host 在工作区</text>
<text xml:space="preserve" text-anchor="start" x="1737.15" y="-365.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Scope 内装配并单一消费监听，文件层不解析实体或驱动上层业务。</text>
</g>
<!-- semantic -->
<g id="node13" class="node">
<title>semantic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3573.8,-502.8 3102.75,-502.8 3102.75,-322.8 3573.8,-322.8 3573.8,-502.8"/>
<text xml:space="preserve" text-anchor="start" x="3304.94" y="-451.8" font-family="Arial" font-size="20.00" fill="#eff6ff">语义装配</text>
<text xml:space="preserve" text-anchor="start" x="3123.22" y="-428.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">由实体层单侧调用的无状态纯装配：SdkDocument 按导出的版本化 JSON</text>
<text xml:space="preserve" text-anchor="start" x="3206.16" y="-410.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">校验原始签名、参数及枚举成员显示名、Notes</text>
<text xml:space="preserve" text-anchor="start" x="3237" y="-392.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">和零件类型。SemanticAssembly</text>
<text xml:space="preserve" text-anchor="start" x="3122.81" y="-374.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">消费同次工程逻辑快照、符号及调用分析和平台数据，输出完整零件 Context</text>
<text xml:space="preserve" text-anchor="start" x="3231.17" y="-356.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">和转换依据。复用既有身份、Context</text>
</g>
<!-- analysis -->
<g id="node14" class="node">
<title>analysis</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3621.72,-180 3054.84,-180 3054.84,0 3621.72,0 3621.72,-180"/>
<text xml:space="preserve" text-anchor="start" x="3271.6" y="-111" font-family="Arial" font-size="20.00" fill="#eff6ff">纯符号表与调用图</text>
<text xml:space="preserve" text-anchor="start" x="3244.92" y="-88" font-family="Arial" font-size="15.00" fill="#bfdbfe">基于实体快照、第一层 LocalAst</text>
<text xml:space="preserve" text-anchor="start" x="3074.89" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">和显式平台语义生成零件方法符号表和调用图；平台输入由同一 SDK 文档提供，不消费第二层</text>
<text xml:space="preserve" text-anchor="start" x="3279.09" y="-52" font-family="Arial" font-size="15.00" fill="#bfdbfe">Context 或转换依据</text>
</g>
<!-- logic&#45;&gt;ts -->
<g id="edge7" class="edge">
<title>logic&#45;&gt;ts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3085.07,-1731.21C2714.58,-1724.14 1996.34,-1695.75 1397.28,-1584.4 1271.06,-1560.94 1210.18,-1593.51 1120.55,-1501.6 1030.96,-1409.73 1006.52,-1258.09 1000.7,-1158.46"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1003.32,-1158.46 1000.31,-1151.11 998.08,-1158.74 1003.32,-1158.46"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1120.55,-1400.2 1120.55,-1423 1397.28,-1423 1397.28,-1400.2 1120.55,-1400.2"/>
<text xml:space="preserve" text-anchor="start" x="1123.55" y="-1406" font-family="Arial" font-size="14.00" fill="#c9c9c9">WorkspaceServices.ts 仅装配；缓存由视图驱动</text>
</g>
<!-- logic&#45;&gt;html -->
<g id="edge8" class="edge">
<title>logic&#45;&gt;html</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3085.03,-1723C2476.64,-1695.83 946.24,-1616.8 746.67,-1501.6 602.81,-1418.56 487.4,-1260.1 423.14,-1157.15"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="425.43,-1155.86 419.25,-1150.86 420.96,-1158.62 425.43,-1155.86"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="746.67,-1400.2 746.67,-1423 999.28,-1423 999.28,-1400.2 746.67,-1400.2"/>
<text xml:space="preserve" text-anchor="start" x="749.67" y="-1406" font-family="Arial" font-size="14.00" fill="#c9c9c9">WorkspaceServices.ts 仅装配 HTML 转换</text>
</g>
<!-- logic&#45;&gt;canvas -->
<g id="edge9" class="edge">
<title>logic&#45;&gt;canvas</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3085.02,-1729.91C2487.6,-1718.8 984.69,-1674.05 516.28,-1501.6 291.12,-1418.71 169.05,-1438.7 49.28,-1230.8 -8.94,-1129.75 -22.76,-1060.11 49.28,-968.4 137.58,-855.99 520.51,-791.22 772.71,-760.02"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="772.99,-762.63 780.12,-759.11 772.35,-757.42 772.99,-762.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="65.89,-1238.8 65.89,-1261.6 295.94,-1261.6 295.94,-1238.8 65.89,-1238.8"/>
<text xml:space="preserve" text-anchor="start" x="68.89" y="-1244.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">WorkspaceServices.ts 仅装配共享转换</text>
</g>
<!-- logic&#45;&gt;diagnostics -->
<g id="edge1" class="edge">
<title>logic&#45;&gt;diagnostics</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3084.99,-1703.46C2839.69,-1668.56 2488.37,-1602.46 2397.55,-1501.6 2313.48,-1408.25 2302.17,-1257.69 2305.39,-1158.63"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2308,-1158.93 2305.66,-1151.34 2302.76,-1158.73 2308,-1158.93"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2397.55,-1400.2 2397.55,-1423 2674.28,-1423 2674.28,-1400.2 2397.55,-1400.2"/>
<text xml:space="preserve" text-anchor="start" x="2400.55" y="-1406" font-family="Arial" font-size="14.00" fill="#c9c9c9">WorkspaceServices.ts 装配诊断与受控业务入口</text>
</g>
<!-- logic&#45;&gt;editing -->
<g id="edge2" class="edge">
<title>logic&#45;&gt;editing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3333.28,-1644.47C3333.28,-1603.27 3333.28,-1554.16 3333.28,-1511.77"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3335.9,-1511.96 3333.28,-1504.46 3330.65,-1511.96 3335.9,-1511.96"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3333.28,-1561.6 3333.28,-1584.4 3657.46,-1584.4 3657.46,-1561.6 3333.28,-1561.6"/>
<text xml:space="preserve" text-anchor="start" x="3336.28" y="-1567.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">WorkspaceServices.ts 装配编辑；Host.ts 提交业务命令</text>
</g>
<!-- logic&#45;&gt;preview -->
<g id="edge3" class="edge">
<title>logic&#45;&gt;preview</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3581.59,-1721.67C3881.6,-1704.55 4400.72,-1665.49 4839.28,-1584.4 4965.24,-1561.11 5102.74,-1524.78 5216.88,-1491.51"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5217.43,-1494.08 5223.9,-1489.46 5215.96,-1489.04 5217.43,-1494.08"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4943.56,-1561.6 4943.56,-1584.4 5267.75,-1584.4 5267.75,-1561.6 4943.56,-1561.6"/>
<text xml:space="preserve" text-anchor="start" x="4946.56" y="-1567.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">WorkspaceServices.ts 装配预览；Host.ts 提交渲染命令</text>
</g>
<!-- logic&#45;&gt;assets -->
<g id="edge4" class="edge">
<title>logic&#45;&gt;assets</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3581.46,-1729.21C4155.07,-1717.97 5558.88,-1681.19 6020.28,-1584.4 6104.9,-1566.65 6194.67,-1535.92 6272.16,-1505.31"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6272.73,-1507.91 6278.73,-1502.7 6270.79,-1503.03 6272.73,-1507.91"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="6097.95,-1561.6 6097.95,-1584.4 6220.64,-1584.4 6220.64,-1561.6 6097.95,-1561.6"/>
<text xml:space="preserve" text-anchor="start" x="6100.95" y="-1567.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">工作区装配及命令分发</text>
</g>
<!-- logic&#45;&gt;view_service -->
<g id="edge5" class="edge">
<title>logic&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3581.54,-1662.65C3620.12,-1642.54 3656.37,-1616.93 3684.28,-1584.4 3787.07,-1464.58 3786.86,-1395.32 3766.28,-1238.8 3762.79,-1212.3 3756.53,-1184.14 3749.66,-1158.19"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3752.28,-1157.83 3747.79,-1151.28 3747.21,-1159.21 3752.28,-1157.83"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3777.08,-1391.8 3777.08,-1431.4 4020.36,-1431.4 4020.36,-1391.8 3777.08,-1391.8"/>
<text xml:space="preserve" text-anchor="start" x="3780.08" y="-1414.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">Host 提交同次重读与展示依赖，消费 Views</text>
<text xml:space="preserve" text-anchor="start" x="3780.08" y="-1397.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">返回的派生视图、删除路径和展示影响</text>
</g>
<!-- logic&#45;&gt;change_plan -->
<g id="edge6" class="edge">
<title>logic&#45;&gt;change_plan</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3581.67,-1665.42C3720.94,-1624.18 3896.45,-1566.96 4047.28,-1501.6 4283.17,-1399.38 4541.03,-1249.88 4698.99,-1153.6"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4700.22,-1155.92 4705.26,-1149.77 4697.49,-1151.44 4700.22,-1155.92"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4397.28,-1400.2 4397.28,-1423 4601.65,-1423 4601.65,-1400.2 4397.28,-1400.2"/>
<text xml:space="preserve" text-anchor="start" x="4400.28" y="-1406" font-family="Arial" font-size="14.00" fill="#c9c9c9">构建具备实际读取基准的零件大纲意图</text>
</g>
<!-- logic&#45;&gt;entities -->
<g id="edge10" class="edge">
<title>logic&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3206.93,-1644.62C3053.11,-1537.78 2801.04,-1367.07 2697.28,-1321.6 2599.09,-1278.57 2529.35,-1346.31 2463.65,-1261.6 2457.44,-1253.59 2456.73,-1246.2 2463.65,-1238.8 2481.69,-1219.5 2560.13,-1245.2 2582.28,-1230.8 2718.97,-1141.93 2781.38,-952.17 2807.82,-835.36"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2810.32,-836.18 2809.38,-828.29 2805.2,-835.05 2810.32,-836.18"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2463.65,-1238.8 2463.65,-1261.6 2758.28,-1261.6 2758.28,-1238.8 2463.65,-1238.8"/>
<text xml:space="preserve" text-anchor="start" x="2466.65" y="-1244.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">Host 主动重读实体；WorkspaceServices 读取状态</text>
</g>
<!-- logic&#45;&gt;files -->
<g id="edge11" class="edge">
<title>logic&#45;&gt;files</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3085.07,-1701.7C2643.03,-1640.04 1746.4,-1489.65 1540.28,-1261.6 1425.46,-1134.57 1390.65,-1043.75 1456.28,-885.6 1522.42,-726.22 1671.43,-592.74 1784.66,-508.89"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1786.17,-511.04 1790.66,-504.48 1783.06,-506.81 1786.17,-511.04"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1511.77,-1047 1511.77,-1069.8 1794.71,-1069.8 1794.71,-1047 1511.77,-1047"/>
<text xml:space="preserve" text-anchor="start" x="1514.77" y="-1052.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">Host 装配并单一消费文件变化；工程业务 IO 归实体</text>
</g>
<!-- logic&#45;&gt;semantic -->
<g id="edge12" class="edge">
<title>logic&#45;&gt;semantic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3581.56,-1728.97C4172.71,-1715.76 5624.79,-1666.67 5763.28,-1501.6 5869.35,-1375.16 5677.36,-1000.64 5643.28,-968.4 5345.33,-686.56 4114.39,-507.43 3583.64,-441.9"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3584.33,-439.34 3576.56,-441.03 3583.68,-444.55 3584.33,-439.34"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5765.08,-1047 5765.08,-1069.8 5947.68,-1069.8 5947.68,-1047 5765.08,-1047"/>
<text xml:space="preserve" text-anchor="start" x="5768.08" y="-1052.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">将显式 SDK 输入交给同一工作区</text>
</g>
<!-- ts&#45;&gt;canvas -->
<g id="edge29" class="edge">
<title>ts&#45;&gt;canvas</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1000.28,-968.47C1000.28,-927.27 1000.28,-878.16 1000.28,-835.77"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1002.9,-835.96 1000.28,-828.46 997.65,-835.96 1002.9,-835.96"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1000.28,-885.6 1000.28,-908.4 1131.54,-908.4 1131.54,-885.6 1000.28,-885.6"/>
<text xml:space="preserve" text-anchor="start" x="1003.28" y="-891.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">内部 Canvas 双向转换</text>
</g>
<!-- ts&#45;&gt;entities -->
<g id="edge30" class="edge">
<title>ts&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1260.11,-985.38C1288.05,-979.01 1316.17,-973.18 1343.28,-968.4 1618.96,-919.76 1693.35,-949.36 1970.28,-908.4 2161.55,-880.11 2374.76,-837.29 2540.42,-801.48"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2540.53,-804.14 2547.3,-799.99 2539.42,-799.01 2540.53,-804.14"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2111.15,-885.6 2111.15,-908.4 2502.23,-908.4 2502.23,-885.6 2111.15,-885.6"/>
<text xml:space="preserve" text-anchor="start" x="2114.15" y="-891.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">转换读取原版零件及基准，具名视图保留源身份，反向结果由原版实体交付</text>
</g>
<!-- html&#45;&gt;canvas -->
<g id="edge31" class="edge">
<title>html&#45;&gt;canvas</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M542.76,-968.47C627.58,-925.48 729.37,-873.89 815.39,-830.3"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="816.52,-832.67 822.03,-826.94 814.15,-827.99 816.52,-832.67"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="702.76,-885.6 702.76,-908.4 848.79,-908.4 848.79,-885.6 702.76,-885.6"/>
<text xml:space="preserve" text-anchor="start" x="705.76" y="-891.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">共享片段服务的工作区装配</text>
</g>
<!-- html&#45;&gt;entities -->
<g id="edge32" class="edge">
<title>html&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M629.74,-979.94C648.44,-975.65 667.09,-971.74 685.28,-968.4 1031.15,-904.88 1912.3,-868.9 2261.28,-825.6 2352.21,-814.32 2451.01,-799.58 2540.14,-785.35"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2540.42,-787.97 2547.41,-784.19 2539.59,-782.78 2540.42,-787.97"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1508.96,-885.6 1508.96,-908.4 1651.89,-908.4 1651.89,-885.6 1508.96,-885.6"/>
<text xml:space="preserve" text-anchor="start" x="1511.96" y="-891.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">独立 Canvas 与视图实体</text>
</g>
<!-- canvas&#45;&gt;entities -->
<g id="edge33" class="edge">
<title>canvas&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1217.18,-786.56C1384.1,-823.06 1621.11,-869 1831.77,-888.17 2071.89,-910.01 2342.22,-863.84 2540.2,-816.7"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2540.54,-819.32 2547.22,-815.02 2539.32,-814.21 2540.54,-819.32"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1831.77,-885.6 1831.77,-908.4 1942.79,-908.4 1942.79,-885.6 1831.77,-885.6"/>
<text xml:space="preserve" text-anchor="start" x="1834.77" y="-891.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">实体输入与资源依赖</text>
</g>
<!-- diagnostics&#45;&gt;entities -->
<g id="edge13" class="edge">
<title>diagnostics&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2468.29,-968.53C2501.16,-949.05 2535.53,-928.3 2567.28,-908.4 2606.28,-883.96 2648.02,-856.67 2686.31,-831.17"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2687.64,-833.44 2692.42,-827.09 2684.73,-829.07 2687.64,-833.44"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2602.87,-885.6 2602.87,-908.4 2725.56,-908.4 2725.56,-885.6 2602.87,-885.6"/>
<text xml:space="preserve" text-anchor="start" x="2605.87" y="-891.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">诊断主动读取实体快照</text>
</g>
<!-- diagnostics&#45;&gt;semantic -->
<g id="edge14" class="edge">
<title>diagnostics&#45;&gt;semantic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2101.41,-982.37C2066.8,-957.33 2047.13,-925.38 2064.28,-885.6 2136.07,-719.12 2197.66,-684.43 2360.92,-605.6 2649.38,-466.32 2762.7,-577.12 3074.28,-502.8 3080.45,-501.33 3086.69,-499.77 3092.96,-498.15"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3093.34,-500.76 3099.92,-496.31 3092,-495.68 3093.34,-500.76"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2360.92,-724.2 2360.92,-747 2495.28,-747 2495.28,-724.2 2360.92,-724.2"/>
<text xml:space="preserve" text-anchor="start" x="2363.92" y="-730" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取已装配的零件上下文</text>
</g>
<!-- diagnostics&#45;&gt;analysis -->
<g id="edge15" class="edge">
<title>diagnostics&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2101.66,-1021.34C1888.85,-984.23 1590.47,-929.03 1573.28,-908.4 1406.63,-708.46 1394.58,-518.42 1566.28,-322.8 1662.14,-213.58 2566.76,-140.07 3045.03,-108.5"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3044.86,-111.15 3052.18,-108.03 3044.52,-105.91 3044.86,-111.15"/>
</g>
<!-- editing&#45;&gt;ts -->
<g id="edge18" class="edge">
<title>editing&#45;&gt;ts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3059.99,-1376.32C2926.76,-1359.67 2764.17,-1339.46 2618.28,-1321.6 2541.85,-1312.24 2007.1,-1243.93 1930.28,-1238.8 1897.74,-1236.63 1374.97,-1238.51 1343.28,-1230.8 1277.12,-1214.71 1209.08,-1184.12 1151.21,-1153.18"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1152.53,-1150.91 1144.68,-1149.66 1150.03,-1155.53 1152.53,-1150.91"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2131.44,-1238.8 2131.44,-1261.6 2340.46,-1261.6 2340.46,-1238.8 2131.44,-1238.8"/>
<text xml:space="preserve" text-anchor="start" x="2134.44" y="-1244.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">核对当前视图并复用 fromTs 反向转换</text>
</g>
<!-- editing&#45;&gt;html -->
<g id="edge19" class="edge">
<title>editing&#45;&gt;html</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3060.06,-1371.59C2927.02,-1353.87 2764.57,-1334.12 2618.28,-1321.6 2189.82,-1284.92 1099.65,-1345.77 685.28,-1230.8 624.44,-1213.92 562.27,-1183.81 509.22,-1153.48"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="510.54,-1151.21 502.73,-1149.73 507.92,-1155.76 510.54,-1151.21"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="828.53,-1238.8 828.53,-1261.6 1106.81,-1261.6 1106.81,-1238.8 828.53,-1238.8"/>
<text xml:space="preserve" text-anchor="start" x="831.53" y="-1244.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">复核独立 Canvas 视图并反向转换编辑后的 HTML</text>
</g>
<!-- editing&#45;&gt;view_service -->
<g id="edge16" class="edge">
<title>editing&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3407.25,-1321.64C3431.58,-1294.1 3459.43,-1264.3 3486.78,-1238.8 3517.85,-1209.83 3553.3,-1180.66 3586.96,-1154.51"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3588.3,-1156.79 3592.62,-1150.13 3585.09,-1152.64 3588.3,-1156.79"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3486.78,-1238.8 3486.78,-1261.6 3743.28,-1261.6 3743.28,-1238.8 3486.78,-1238.8"/>
<text xml:space="preserve" text-anchor="start" x="3489.78" y="-1244.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">只读取具名视图；提交后的派生刷新由Host驱动</text>
</g>
<!-- editing&#45;&gt;change_plan -->
<g id="edge17" class="edge">
<title>editing&#45;&gt;change_plan</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3606.54,-1338.42C3634.38,-1332.23 3662.32,-1326.48 3689.28,-1321.6 3921.68,-1279.53 3986.36,-1311.16 4217.28,-1261.6 4345.6,-1234.06 4484.87,-1190.99 4599.93,-1151.67"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4600.47,-1154.26 4606.71,-1149.34 4598.77,-1149.29 4600.47,-1154.26"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4305.04,-1238.8 4305.04,-1261.6 4416.06,-1261.6 4416.06,-1238.8 4305.04,-1238.8"/>
<text xml:space="preserve" text-anchor="start" x="4308.04" y="-1244.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">统一变更计划与候选</text>
</g>
<!-- editing&#45;&gt;entities -->
<g id="edge20" class="edge">
<title>editing&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3266.75,-1321.63C3238.02,-1289.92 3201.71,-1257.46 3161.28,-1238.8 3141.1,-1229.49 3079.49,-1243.96 3061.58,-1230.8 2928.26,-1132.84 2998.72,-1032.32 2922.28,-885.6 2913.41,-868.58 2903.13,-851.04 2892.65,-834.24"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2894.99,-833.03 2888.77,-828.09 2890.55,-835.83 2894.99,-833.03"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3061.58,-1047 3061.58,-1069.8 3219.28,-1069.8 3219.28,-1047 3061.58,-1047"/>
<text xml:space="preserve" text-anchor="start" x="3064.58" y="-1052.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">编辑候选经唯一实体入口提交</text>
</g>
<!-- editing&#45;&gt;semantic -->
<g id="edge21" class="edge">
<title>editing&#45;&gt;semantic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3322.78,-1321.94C3311.64,-1217.61 3296.4,-1039.11 3302.25,-885.6 3307.17,-756.5 3319.64,-607.96 3328.53,-512.59"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3331.12,-513.11 3329.21,-505.39 3325.89,-512.62 3331.12,-513.11"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3302.25,-885.6 3302.25,-908.4 3448.28,-908.4 3448.28,-885.6 3302.25,-885.6"/>
<text xml:space="preserve" text-anchor="start" x="3305.25" y="-891.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">验证候选零件的转换上下文</text>
</g>
<!-- editing&#45;&gt;analysis -->
<g id="edge22" class="edge">
<title>editing&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3606.46,-1344.24C3791.4,-1298.53 4005.31,-1243.78 4023.28,-1230.8 4096.85,-1177.66 4134.28,-1150.16 4134.28,-1059.4 4134.28,-1059.4 4134.28,-1059.4 4134.28,-411.8 4134.28,-299.58 3858.67,-208.35 3631.81,-152.27"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3632.57,-149.75 3624.66,-150.51 3631.32,-154.85 3632.57,-149.75"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4134.28,-724.2 4134.28,-747 4315.31,-747 4315.31,-724.2 4134.28,-724.2"/>
<text xml:space="preserve" text-anchor="start" x="4137.28" y="-730" font-family="Arial" font-size="14.00" fill="#c9c9c9">核对原始与候选的符号和调用诊断</text>
</g>
<!-- preview&#45;&gt;entities -->
<g id="edge23" class="edge">
<title>preview&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5495.21,-1321.67C5520.44,-1221.87 5541.52,-1061.76 5453.28,-968.4 5433.29,-947.25 3787.24,-813.47 3110.72,-759.32"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3111.04,-756.71 3103.36,-758.73 3110.62,-761.94 3111.04,-756.71"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5517.16,-1047 5517.16,-1069.8 5616.52,-1069.8 5616.52,-1047 5517.16,-1047"/>
<text xml:space="preserve" text-anchor="start" x="5520.16" y="-1052.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">预览只读实体资源</text>
</g>
<!-- view_service&#45;&gt;ts -->
<g id="edge24" class="edge">
<title>view_service&#45;&gt;ts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3468.28,-1145.22C3373.93,-1173.75 3264.84,-1201.77 3163.28,-1215.9 2962.99,-1243.77 1540.83,-1259.09 1343.28,-1215.9 1283.67,-1202.87 1222.05,-1178.48 1167.76,-1152.72"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1169.04,-1150.42 1161.15,-1149.55 1166.77,-1155.16 1169.04,-1150.42"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3002.43,-1238.8 3002.43,-1261.6 3160.13,-1261.6 3160.13,-1238.8 3002.43,-1238.8"/>
<text xml:space="preserve" text-anchor="start" x="3005.43" y="-1244.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">视图唯一驱动转换与缓存释放</text>
</g>
<!-- view_service&#45;&gt;html -->
<g id="edge25" class="edge">
<title>view_service&#45;&gt;html</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3468.28,-1145.22C3373.93,-1173.75 3264.84,-1201.77 3163.28,-1215.9 2890.57,-1253.85 953.37,-1278.65 685.28,-1215.9 629.79,-1202.91 572.89,-1178.75 522.84,-1153.18"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="524.13,-1150.9 516.26,-1149.78 521.72,-1155.56 524.13,-1150.9"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2785.2,-1238.8 2785.2,-1261.6 2997.36,-1261.6 2997.36,-1238.8 2785.2,-1238.8"/>
<text xml:space="preserve" text-anchor="start" x="2788.2" y="-1244.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">从具名 Canvas 实体提供 HTML 视图</text>
</g>
<!-- view_service&#45;&gt;entities -->
<g id="edge26" class="edge">
<title>view_service&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3611.9,-968.59C3571.27,-938.44 3523.15,-907 3475.28,-885.6 3360.77,-834.41 3226.76,-799.86 3110.27,-777.04"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3110.96,-774.5 3103.1,-775.65 3109.96,-779.65 3110.96,-774.5"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3518.6,-885.6 3518.6,-908.4 3757.98,-908.4 3757.98,-885.6 3518.6,-885.6"/>
<text xml:space="preserve" text-anchor="start" x="3521.6" y="-891.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">视图主动读取实体；派生结果经实体入口交付</text>
</g>
<!-- change_plan&#45;&gt;entities -->
<g id="edge27" class="edge">
<title>change_plan&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4302.28,-968.42C4136.27,-941.59 3953.34,-912.21 3785.28,-885.6 3558.51,-849.69 3301.46,-809.84 3110.46,-780.4"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3111.08,-777.84 3103.26,-779.29 3110.28,-783.02 3111.08,-777.84"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3900.73,-885.6 3900.73,-908.4 4207.79,-908.4 4207.79,-885.6 3900.73,-885.6"/>
<text xml:space="preserve" text-anchor="start" x="3903.73" y="-891.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">只引用格式实体和读取基准；不调用实体服务或建立 Tree</text>
</g>
<!-- change_plan&#45;&gt;analysis -->
<g id="edge28" class="edge">
<title>change_plan&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4808.7,-968.62C4725.05,-796.6 4515.9,-419.11 4217.28,-240 4120.34,-181.86 3847.9,-141.56 3631.76,-117.67"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3632.26,-115.08 3624.52,-116.87 3631.69,-120.3 3632.26,-115.08"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4573.21,-562.8 4573.21,-585.6 4684.23,-585.6 4684.23,-562.8 4573.21,-562.8"/>
<text xml:space="preserve" text-anchor="start" x="4576.21" y="-568.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">只读符号表与调用图</text>
</g>
<!-- entities&#45;&gt;files -->
<g id="edge34" class="edge">
<title>entities&#45;&gt;files</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2576.88,-645.67C2455.74,-602.29 2310.11,-550.15 2187.67,-506.31"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2188.57,-503.85 2180.62,-503.79 2186.8,-508.79 2188.57,-503.85"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2404.14,-562.8 2404.14,-585.6 2662.19,-585.6 2662.19,-562.8 2404.14,-562.8"/>
<text xml:space="preserve" text-anchor="start" x="2407.14" y="-568.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">实体层唯一业务 IO；读取与提交分别授权到文件</text>
</g>
<!-- entities&#45;&gt;semantic -->
<g id="edge35" class="edge">
<title>entities&#45;&gt;semantic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2967.5,-645.67C3035.89,-602.9 3117.9,-551.61 3187.38,-508.16"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3188.7,-510.44 3193.66,-504.23 3185.91,-505.99 3188.7,-510.44"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3097.16,-562.8 3097.16,-585.6 3173.17,-585.6 3173.17,-562.8 3097.16,-562.8"/>
<text xml:space="preserve" text-anchor="start" x="3100.16" y="-568.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">快照语义装配</text>
</g>
<!-- entities&#45;&gt;analysis -->
<g id="edge36" class="edge">
<title>entities&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2793.7,-645.97C2767.89,-556.8 2744.92,-419.05 2807.9,-322.8 2862.23,-239.76 2953.57,-186.29 3045.29,-151.94"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3046.04,-154.45 3052.18,-149.4 3044.23,-149.53 3046.04,-154.45"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2807.9,-401.4 2807.9,-424.2 3047.28,-424.2 3047.28,-401.4 2807.9,-401.4"/>
<text xml:space="preserve" text-anchor="start" x="2810.9" y="-407.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">从同次快照与脚本 AST 构造符号表及调用图</text>
</g>
<!-- semantic&#45;&gt;analysis -->
<g id="edge37" class="edge">
<title>semantic&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3338.28,-322.87C3338.28,-281.67 3338.28,-232.56 3338.28,-190.17"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3340.9,-190.36 3338.28,-182.86 3335.65,-190.36 3340.9,-190.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3338.28,-240 3338.28,-262.8 3425.96,-262.8 3425.96,-240 3338.28,-240"/>
<text xml:space="preserve" text-anchor="start" x="3341.28" y="-245.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">符号表与调用图</text>
</g>
</g>
</svg>
`;case`frontend`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1330pt" height="1135pt"
 viewBox="0.00 0.00 1330.00 1135.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1119.85)">
<!-- packaging -->
<g id="node1" class="node">
<title>packaging</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="659.2,-1104.8 83.99,-1104.8 83.99,-924.8 659.2,-924.8 659.2,-1104.8"/>
<text xml:space="preserve" text-anchor="start" x="296.58" y="-1035.8" font-family="Arial" font-size="20.00" fill="#eff6ff">扩展清单与构建入口</text>
<text xml:space="preserve" text-anchor="start" x="164.46" y="-1012.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">声明 VS Code ESM 扩展入口、原生配置默认值与 Webview UI；正式</text>
<text xml:space="preserve" text-anchor="start" x="104.05" y="-994.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">VSIX 在顶层构建区装配包内入口、共享运行依赖、WASM、固定字体、语言资源及同树版本的</text>
<text xml:space="preserve" text-anchor="start" x="176.56" y="-976.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Skill，运行时只按扩展位置读取，不依赖开发仓库；不承载领域业务。</text>
</g>
<!-- tests -->
<g id="node2" class="node">
<title>tests</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1121.94,-1104.8 769.26,-1104.8 769.26,-924.8 1121.94,-924.8 1121.94,-1104.8"/>
<text xml:space="preserve" text-anchor="start" x="853.91" y="-1017.8" font-family="Arial" font-size="20.00" fill="#eff6ff">前端行为与生命周期测试</text>
<text xml:space="preserve" text-anchor="start" x="789.32" y="-994.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">验证前端交互、配置与宿主释放；不建立生产配置副本。</text>
</g>
<!-- plugin -->
<g id="node3" class="node">
<title>plugin</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="986.47,-803.8 488.72,-803.8 488.72,-623.8 986.47,-623.8 986.47,-803.8"/>
<text xml:space="preserve" text-anchor="start" x="616.44" y="-752.8" font-family="Arial" font-size="20.00" fill="#eff6ff">VSCode 宿主与 Effect 组合根</text>
<text xml:space="preserve" text-anchor="start" x="626.74" y="-729.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">绑定原生配置、webview 与同一 Host</text>
<text xml:space="preserve" text-anchor="start" x="568.4" y="-711.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">生命周期；组件经具名入口获取和关闭，调用方以 try/finally</text>
<text xml:space="preserve" text-anchor="start" x="508.78" y="-693.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有资源；请求接受具名输入与 AbortSignal，不接收跨模块业务回调。Canvas</text>
<text xml:space="preserve" text-anchor="start" x="541.3" y="-675.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">预览沿用 Host 的 Views、实体资源与唯一 CPU renderer，只展示</text>
<text xml:space="preserve" text-anchor="start" x="551.73" y="-657.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">PNG 和文本，不独立读取或监听工程文件；领域能力交给 Host。</text>
</g>
<!-- language -->
<g id="node4" class="node">
<title>language</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="395.2,-481 0,-481 0,-301 395.2,-301 395.2,-481"/>
<text xml:space="preserve" text-anchor="start" x="130.92" y="-412" font-family="Arial" font-size="20.00" fill="#eff6ff">标准语言服务接入</text>
<text xml:space="preserve" text-anchor="start" x="32.54" y="-389" font-family="Arial" font-size="15.00" fill="#bfdbfe">VS Code 通过进程内标准 LSP 使用同一 Host。Toolkit</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-371" font-family="Arial" font-size="15.00" fill="#bfdbfe">在编辑器提供的语法呈现和只读语言查询均由 LSP 交付。Host</text>
<text xml:space="preserve" text-anchor="start" x="35.07" y="-353" font-family="Arial" font-size="15.00" fill="#bfdbfe">提供语义及范围，接入层拥有消息连接和客户端生命周期。</text>
</g>
<!-- ui -->
<g id="node5" class="node">
<title>ui</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1224.37,-481 770.82,-481 770.82,-301 1224.37,-301 1224.37,-481"/>
<text xml:space="preserve" text-anchor="start" x="889.24" y="-394" font-family="Arial" font-size="20.00" fill="#eff6ff">单页侧栏、配置区与展开日志</text>
<text xml:space="preserve" text-anchor="start" x="790.88" y="-371" font-family="Arial" font-size="15.00" fill="#bfdbfe">显示侧栏与配置交互，消费宿主合同；不直接使用 VS Code 或文件 IO。</text>
</g>
<!-- host_client -->
<g id="node6" class="node">
<title>host_client</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1217.29,-180 777.91,-180 777.91,0 1217.29,0 1217.29,-180"/>
<text xml:space="preserve" text-anchor="start" x="922.58" y="-111" font-family="Arial" font-size="20.00" fill="#eff6ff">只读合同与配置计划</text>
<text xml:space="preserve" text-anchor="start" x="802.95" y="-88" font-family="Arial" font-size="15.00" fill="#bfdbfe">提供前端通信合同。简易一键配置只支持 Claude Code、Codex 和</text>
<text xml:space="preserve" text-anchor="start" x="797.97" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">Cursor，仅管理各目标的 HTTP MCP 配置和 Skill。Claude Code</text>
<text xml:space="preserve" text-anchor="start" x="802.13" y="-52" font-family="Arial" font-size="15.00" fill="#bfdbfe">和 Codex 借助官方 CLI，Cursor 由结构化文件编辑和原子写交付。</text>
</g>
<!-- tests&#45;&gt;plugin -->
<g id="edge1" class="edge">
<title>tests&#45;&gt;plugin</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M883.76,-924.9C859.09,-889.44 830.61,-848.51 805.38,-812.24"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="807.55,-810.76 801.11,-806.1 803.24,-813.76 807.55,-810.76"/>
</g>
<!-- tests&#45;&gt;language -->
<g id="edge2" class="edge">
<title>tests&#45;&gt;language</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M769.29,-942.97C750.94,-936.48 732.47,-930.29 714.6,-924.8 486.95,-854.93 340.81,-990.23 192.66,-803.8 123.1,-716.26 140.37,-582 164.34,-490.77"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="166.85,-491.54 166.27,-483.61 161.78,-490.17 166.85,-491.54"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="192.66,-702.4 192.66,-725.2 433.6,-725.2 433.6,-702.4 192.66,-702.4"/>
<text xml:space="preserve" text-anchor="start" x="195.66" y="-708.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">通过标准协议验证真实 Host 导航及文档关闭</text>
</g>
<!-- tests&#45;&gt;ui -->
<g id="edge3" class="edge">
<title>tests&#45;&gt;ui</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M996.41,-925.02C1014.46,-888.66 1032.54,-845.42 1041.6,-803.8 1064.57,-698.32 1045.46,-574.91 1025.73,-490.89"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1028.33,-490.47 1024.03,-483.79 1023.22,-491.69 1028.33,-490.47"/>
</g>
<!-- tests&#45;&gt;host_client -->
<g id="edge4" class="edge">
<title>tests&#45;&gt;host_client</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1053.66,-925.17C1072.75,-906.49 1091.36,-885.97 1106.6,-864.8 1215.89,-712.93 1240.28,-663.93 1279.6,-481 1296.41,-402.79 1315.5,-372.49 1279.6,-301 1256.62,-255.23 1218.4,-216.9 1177.42,-186.06"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1179.22,-184.12 1171.62,-181.78 1176.1,-188.35 1179.22,-184.12"/>
</g>
<!-- plugin&#45;&gt;language -->
<g id="edge5" class="edge">
<title>plugin&#45;&gt;language</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M488.76,-642.47C410.81,-617.16 336.94,-588.71 305.56,-563.8 280.54,-543.94 259.7,-516.59 243.21,-489.55"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="245.64,-488.51 239.56,-483.4 241.13,-491.19 245.64,-488.51"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="305.56,-541 305.56,-563.8 521.6,-563.8 521.6,-541 305.56,-541"/>
<text xml:space="preserve" text-anchor="start" x="308.56" y="-546.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">启动标准客户端，关闭时先释放消息连接</text>
</g>
<!-- plugin&#45;&gt;ui -->
<g id="edge6" class="edge">
<title>plugin&#45;&gt;ui</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M809.68,-623.87C843.7,-581.88 884.38,-531.69 919.18,-488.76"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="921.02,-490.66 923.7,-483.18 916.94,-487.36 921.02,-490.66"/>
</g>
<!-- plugin&#45;&gt;host_client -->
<g id="edge7" class="edge">
<title>plugin&#45;&gt;host_client</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M708.51,-624.05C685.37,-536.95 664.52,-402.73 715.6,-301 738.58,-255.23 776.79,-216.9 817.78,-186.06"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="819.1,-188.35 823.58,-181.78 815.98,-184.12 819.1,-188.35"/>
</g>
<!-- ui&#45;&gt;host_client -->
<g id="edge8" class="edge">
<title>ui&#45;&gt;host_client</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M997.6,-301.1C997.6,-266.24 997.6,-226.09 997.6,-190.28"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1000.22,-190.34 997.6,-182.84 994.97,-190.34 1000.22,-190.34"/>
</g>
</g>
</svg>
`;case`pure_functions`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1129pt" height="533pt"
 viewBox="0.00 0.00 1129.00 533.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 517.85)">
<!-- change_plan -->
<g id="node1" class="node">
<title>change_plan</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1098.67,-502.8 0,-502.8 0,-322.8 1098.67,-322.8 1098.67,-502.8"/>
<text xml:space="preserve" text-anchor="start" x="490.99" y="-451.8" font-family="Arial" font-size="20.00" fill="#eff6ff">变更计划纯计算</text>
<text xml:space="preserve" text-anchor="start" x="446.81" y="-428.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">视图编辑、重命名、脚本与 Canvas</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-410.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">导入导出的无状态纯计算计划。单次同步调用消费同次逻辑快照、完整读取基准、原分析及具名格式编辑、重构意图或实体操作请求，输出既有强类型操作集合、诊断和实际依赖基准。Editing</text>
<text xml:space="preserve" text-anchor="start" x="439.72" y="-392.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">调用 Entities 物化内存候选，Entities</text>
<text xml:space="preserve" text-anchor="start" x="426.39" y="-374.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">从候选及未改变依赖准备语义输入，Editing</text>
<text xml:space="preserve" text-anchor="start" x="299.7" y="-356.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">调用既有纯分析校验候选的受影响绑定后交付；候选不替换工作区快照或写工程。Entities</text>
</g>
<!-- canvas -->
<g id="node2" class="node">
<title>canvas</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="730.7,-180 367.98,-180 367.98,0 730.7,0 730.7,-180"/>
<text xml:space="preserve" text-anchor="start" x="479.31" y="-102" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas 四向转换</text>
<text xml:space="preserve" text-anchor="start" x="388.03" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">内联 Base64、内联 Hjson、Canvas 二进制与 HTML</text>
<text xml:space="preserve" text-anchor="start" x="486.82" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">视图之间的无状态转换</text>
</g>
<!-- change_plan&#45;&gt;canvas -->
<g id="edge1" class="edge">
<title>change_plan&#45;&gt;canvas</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M549.34,-322.87C549.34,-281.67 549.34,-232.56 549.34,-190.17"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="551.96,-190.36 549.34,-182.86 546.71,-190.36 551.96,-190.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="549.34,-240 549.34,-262.8 727.27,-262.8 727.27,-240 549.34,-240"/>
<text xml:space="preserve" text-anchor="start" x="552.34" y="-245.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">复用 Canvas 二进制与内联转换</text>
</g>
</g>
</svg>
`;case`canvas`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3412pt" height="2792pt"
 viewBox="0.00 0.00 3412.00 2792.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 2777.45)">
<!-- renderer_tests -->
<g id="node1" class="node">
<title>renderer_tests</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="505.24,-2762.4 0,-2762.4 0,-2582.4 505.24,-2582.4 505.24,-2762.4"/>
<text xml:space="preserve" text-anchor="start" x="182.6" y="-2675.4" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas 渲染测试</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-2652.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">在 Node 中验证 PNG 像素、重复编码、Spine 姿态、缺失资源报告与文档保真。</text>
</g>
<!-- renderer_support -->
<g id="node2" class="node">
<title>renderer_support</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="466.47,-2439.6 38.78,-2439.6 38.78,-2259.6 466.47,-2259.6 466.47,-2439.6"/>
<text xml:space="preserve" text-anchor="start" x="178.72" y="-2361.6" font-family="Arial" font-size="20.00" fill="#eff6ff">CPU 后端测试支持</text>
<text xml:space="preserve" text-anchor="start" x="135.09" y="-2338.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">供两类渲染测试复用唯一官方 CanvasKit</text>
<text xml:space="preserve" text-anchor="start" x="58.83" y="-2320.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">初始化边界；每次返回独立后端，不保存跨测试状态或实现业务渲染。</text>
</g>
<!-- entry -->
<g id="node3" class="node">
<title>entry</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2376.32,-2439.6 1956.93,-2439.6 1956.93,-2259.6 2376.32,-2259.6 2376.32,-2439.6"/>
<text xml:space="preserve" text-anchor="start" x="2116.61" y="-2361.6" font-family="Arial" font-size="20.00" fill="#eff6ff">唯一渲染入口</text>
<text xml:space="preserve" text-anchor="start" x="1976.98" y="-2338.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">CanvasRenderer 接收完整输入，驱动校验、布局、绘制与 PNG</text>
<text xml:space="preserve" text-anchor="start" x="2072.85" y="-2320.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">编码，同一请求独占并释放会话。</text>
</g>
<!-- contracts -->
<g id="node4" class="node">
<title>contracts</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2509.48,-180 1961.77,-180 1961.77,0 2509.48,0 2509.48,-180"/>
<text xml:space="preserve" text-anchor="start" x="2111.69" y="-120" font-family="Arial" font-size="20.00" fill="#eff6ff">CanvasDocument 与渲染合同</text>
<text xml:space="preserve" text-anchor="start" x="2057.67" y="-97" font-family="Arial" font-size="15.00" fill="#bfdbfe">持久化 Fields、节点类型、布局与文本结果、完整输入及 PNG</text>
<text xml:space="preserve" text-anchor="start" x="1981.82" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">输出合同；资源按文档引用标识绑定字节，工程相对路径显式可选以支持未入库候选。PNG</text>
<text xml:space="preserve" text-anchor="start" x="2105.59" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">同次携带节点索引链、名称、类型及 viewport</text>
<text xml:space="preserve" text-anchor="start" x="2085.59" y="-43" font-family="Arial" font-size="15.00" fill="#bfdbfe">四角供树形视图和选中高亮使用，不承担解析或绘制。</text>
</g>
<!-- nodes -->
<g id="node5" class="node">
<title>nodes</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2326.64,-2116.8 2006.6,-2116.8 2006.6,-1936.8 2326.64,-1936.8 2326.64,-2116.8"/>
<text xml:space="preserve" text-anchor="start" x="2116.61" y="-2029.8" font-family="Arial" font-size="20.00" fill="#eff6ff">节点能力调度</text>
<text xml:space="preserve" text-anchor="start" x="2034.52" y="-2006.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">按节点类型固定顺序调用能力；不持有 DOM。</text>
</g>
<!-- layout -->
<g id="node6" class="node">
<title>layout</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2341.77,-1148.4 1401.48,-1148.4 1401.48,-968.4 2341.77,-968.4 2341.77,-1148.4"/>
<text xml:space="preserve" text-anchor="start" x="1813.28" y="-1061.4" font-family="Arial" font-size="20.00" fill="#eff6ff">确定性布局计算</text>
<text xml:space="preserve" text-anchor="start" x="1421.53" y="-1038.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">按校验后的节点专属字段与固定字体度量计算矩形、裁剪与文本行；布局树携带对应节点身份及有效值，供节点绘制和子节点布局使用，结果只存在当前渲染会话。</text>
</g>
<!-- dom_schema -->
<g id="node7" class="node">
<title>dom_schema</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2086.15,-825.6 1585.09,-825.6 1585.09,-645.6 2086.15,-645.6 2086.15,-825.6"/>
<text xml:space="preserve" text-anchor="start" x="1785.61" y="-747.6" font-family="Arial" font-size="20.00" fill="#eff6ff">文档输入校验</text>
<text xml:space="preserve" text-anchor="start" x="1605.15" y="-724.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">严格校验结构化文档，按唯一映射表提取与节点身份和顺序对应的节点专属 Option</text>
<text xml:space="preserve" text-anchor="start" x="1620.57" y="-706.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Schema，供同次布局及绘制消费；保留原文档，不将投影写回持久化字段。</text>
</g>
<!-- state -->
<g id="node8" class="node">
<title>state</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3111.47,-825.6 2633.77,-825.6 2633.77,-645.6 3111.47,-645.6 3111.47,-825.6"/>
<text xml:space="preserve" text-anchor="start" x="2797.61" y="-747.6" font-family="Arial" font-size="20.00" fill="#eff6ff">渲染会话与资源结算</text>
<text xml:space="preserve" text-anchor="start" x="2807.58" y="-724.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">CpuRenderSession</text>
<text xml:space="preserve" text-anchor="start" x="2653.83" y="-706.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">登记资源、收束加载和释放、保留失败原因并输出诊断；显式时间保证确定性。</text>
</g>
<!-- features -->
<g id="node9" class="node">
<title>features</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2629.23,-1794 2134.02,-1794 2134.02,-1614 2629.23,-1614 2629.23,-1794"/>
<text xml:space="preserve" text-anchor="start" x="2331.61" y="-1716" font-family="Arial" font-size="20.00" fill="#eff6ff">节点绘制特性</text>
<text xml:space="preserve" text-anchor="start" x="2204.08" y="-1693" font-family="Arial" font-size="15.00" fill="#bfdbfe">按节点类型与固定能力顺序编排矩形、文本、滚动内容和 Spine</text>
<text xml:space="preserve" text-anchor="start" x="2154.07" y="-1675" font-family="Arial" font-size="15.00" fill="#bfdbfe">网格绘制；图片、九宫格与渐变合成委托 images，共用同次布局和 CPU 会话。</text>
</g>
<!-- images -->
<g id="node10" class="node">
<title>images</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2575.21,-1471.2 2170.03,-1471.2 2170.03,-1291.2 2575.21,-1291.2 2575.21,-1471.2"/>
<text xml:space="preserve" text-anchor="start" x="2339.28" y="-1384.2" font-family="Arial" font-size="20.00" fill="#eff6ff">图片合成</text>
<text xml:space="preserve" text-anchor="start" x="2190.09" y="-1361.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">资源字节解码、九宫格、渐变与颜色乘法；使用 CPU 图形后端。</text>
</g>
<!-- fields -->
<g id="node11" class="node">
<title>fields</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2523.46,-825.6 2195.79,-825.6 2195.79,-645.6 2523.46,-645.6 2523.46,-825.6"/>
<text xml:space="preserve" text-anchor="start" x="2317.95" y="-738.6" font-family="Arial" font-size="20.00" fill="#eff6ff">特性有效值</text>
<text xml:space="preserve" text-anchor="start" x="2215.84" y="-715.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一字段默认值与启用白名单，不修改持久化输入。</text>
</g>
<!-- values -->
<g id="node12" class="node">
<title>values</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1252.39,-502.8 798.85,-502.8 798.85,-322.8 1252.39,-322.8 1252.39,-502.8"/>
<text xml:space="preserve" text-anchor="start" x="983.95" y="-424.8" font-family="Arial" font-size="20.00" fill="#eff6ff">富文本解析</text>
<text xml:space="preserve" text-anchor="start" x="818.91" y="-401.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">只解析原版富文本方言；持久化字段、枚举、颜色与 GUID 使用 Canvas</text>
<text xml:space="preserve" text-anchor="start" x="931.85" y="-383.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">领域合同，不复制转换层解析器。</text>
</g>
<!-- schema -->
<g id="node13" class="node">
<title>schema</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2015.96,-502.8 1653.28,-502.8 1653.28,-322.8 2015.96,-322.8 2015.96,-502.8"/>
<text xml:space="preserve" text-anchor="start" x="1753.48" y="-424.8" font-family="Arial" font-size="20.00" fill="#eff6ff">结构化节点 Schema</text>
<text xml:space="preserve" text-anchor="start" x="1673.34" y="-401.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">声明结构化 Canvas 节点的确定类型字段；HTML/XML</text>
<text xml:space="preserve" text-anchor="start" x="1715.85" y="-383.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">解析归纯转换，本节点不执行解析或绘制。</text>
</g>
<!-- raster -->
<g id="node14" class="node">
<title>raster</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3116.54,-502.8 2764.7,-502.8 2764.7,-322.8 3116.54,-322.8 3116.54,-502.8"/>
<text xml:space="preserve" text-anchor="start" x="2839.49" y="-424.8" font-family="Arial" font-size="20.00" fill="#eff6ff">CPU 光栅化与 PNG 编码</text>
<text xml:space="preserve" text-anchor="start" x="2823.09" y="-401.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">CanvasKit WASM/Skia 软件 surface</text>
<text xml:space="preserve" text-anchor="start" x="2784.76" y="-383.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">承担字体度量、文字、路径、位图与网格，禁用 GPU。</text>
</g>
<!-- renderer_tests&#45;&gt;renderer_support -->
<g id="edge1" class="edge">
<title>renderer_tests&#45;&gt;renderer_support</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M252.62,-2582.47C252.62,-2541.27 252.62,-2492.16 252.62,-2449.77"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="255.25,-2449.96 252.62,-2442.46 250,-2449.96 255.25,-2449.96"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="252.62,-2499.6 252.62,-2522.4 424.32,-2522.4 424.32,-2499.6 252.62,-2499.6"/>
<text xml:space="preserve" text-anchor="start" x="255.62" y="-2505.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">复用官方 CPU 后端初始化边界</text>
</g>
<!-- renderer_tests&#45;&gt;entry -->
<g id="edge2" class="edge">
<title>renderer_tests&#45;&gt;entry</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M504.81,-2629.13C882.61,-2565.81 1589.23,-2447.37 1947.02,-2387.41"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1947.29,-2390.02 1954.25,-2386.19 1946.42,-2384.85 1947.29,-2390.02"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1267.01,-2499.6 1267.01,-2522.4 1435.6,-2522.4 1435.6,-2499.6 1267.01,-2499.6"/>
<text xml:space="preserve" text-anchor="start" x="1270.01" y="-2505.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">验证文档经唯一入口交付 PNG</text>
</g>
<!-- renderer_tests&#45;&gt;contracts -->
<g id="edge3" class="edge">
<title>renderer_tests&#45;&gt;contracts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M462.35,-2582.55C550.34,-2530.05 632.62,-2453.45 632.62,-2350.6 632.62,-2350.6 632.62,-2350.6 632.62,-411.8 632.62,-348.57 686.19,-349.26 743.62,-322.8 953.25,-226.21 1580.49,-152.82 1951.6,-116.42"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1951.73,-119.04 1958.94,-115.7 1951.22,-113.82 1951.73,-119.04"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="632.62,-1369.8 632.62,-1392.6 790.32,-1392.6 790.32,-1369.8 632.62,-1369.8"/>
<text xml:space="preserve" text-anchor="start" x="635.62" y="-1375.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">核对渲染前后的完整请求输入</text>
</g>
<!-- entry&#45;&gt;contracts -->
<g id="edge8" class="edge">
<title>entry&#45;&gt;contracts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2376.21,-2331.32C2699.42,-2298.83 3282.62,-2214.34 3282.62,-2027.8 3282.62,-2027.8 3282.62,-2027.8 3282.62,-411.8 3282.62,-251.71 2829.45,-163.41 2519.39,-121.74"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2520.12,-119.19 2512.34,-120.8 2519.43,-124.39 2520.12,-119.19"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3282.62,-1208.4 3282.62,-1231.2 3381.97,-1231.2 3381.97,-1208.4 3282.62,-1208.4"/>
<text xml:space="preserve" text-anchor="start" x="3285.62" y="-1214.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">唯一入口输入输出</text>
</g>
<!-- entry&#45;&gt;nodes -->
<g id="edge4" class="edge">
<title>entry&#45;&gt;nodes</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2166.62,-2259.67C2166.62,-2218.47 2166.62,-2169.36 2166.62,-2126.97"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2169.25,-2127.16 2166.62,-2119.66 2164,-2127.16 2169.25,-2127.16"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2166.62,-2176.8 2166.62,-2199.6 2219.3,-2199.6 2219.3,-2176.8 2166.62,-2176.8"/>
<text xml:space="preserve" text-anchor="start" x="2169.62" y="-2182.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">能力调度</text>
</g>
<!-- entry&#45;&gt;layout -->
<g id="edge5" class="edge">
<title>entry&#45;&gt;layout</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1957.01,-2275.72C1852.71,-2224.78 1748.62,-2144.66 1748.62,-2027.8 1748.62,-2027.8 1748.62,-2027.8 1748.62,-1380.2 1748.62,-1301.76 1781.08,-1219.26 1812.64,-1157.57"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1814.97,-1158.79 1816.1,-1150.92 1810.31,-1156.37 1814.97,-1158.79"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1748.62,-1692.6 1748.62,-1715.4 1801.3,-1715.4 1801.3,-1692.6 1748.62,-1692.6"/>
<text xml:space="preserve" text-anchor="start" x="1751.62" y="-1698.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">布局阶段</text>
</g>
<!-- entry&#45;&gt;dom_schema -->
<g id="edge6" class="edge">
<title>entry&#45;&gt;dom_schema</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1957.11,-2319.31C1682.57,-2274.94 1235.62,-2179.42 1235.62,-2027.8 1235.62,-2027.8 1235.62,-2027.8 1235.62,-1057.4 1235.62,-892.82 1413.36,-812.36 1575.36,-773.21"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1575.87,-775.78 1582.57,-771.5 1574.66,-770.67 1575.87,-775.78"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1235.62,-1531.2 1235.62,-1554 1288.3,-1554 1288.3,-1531.2 1235.62,-1531.2"/>
<text xml:space="preserve" text-anchor="start" x="1238.62" y="-1537" font-family="Arial" font-size="14.00" fill="#c9c9c9">文档校验</text>
</g>
<!-- entry&#45;&gt;state -->
<g id="edge7" class="edge">
<title>entry&#45;&gt;state</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2376.23,-2316.31C2640.46,-2269.57 3060.62,-2172.5 3060.62,-2027.8 3060.62,-2027.8 3060.62,-2027.8 3060.62,-1057.4 3060.62,-974 3012.74,-893.07 2965.3,-833.36"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2967.57,-831.99 2960.82,-827.8 2963.48,-835.29 2967.57,-831.99"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3060.62,-1531.2 3060.62,-1554 3171.64,-1554 3171.64,-1531.2 3060.62,-1531.2"/>
<text xml:space="preserve" text-anchor="start" x="3063.62" y="-1537" font-family="Arial" font-size="14.00" fill="#c9c9c9">独占会话与资源结算</text>
</g>
<!-- nodes&#45;&gt;layout -->
<g id="edge10" class="edge">
<title>nodes&#45;&gt;layout</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2130.82,-1937.02C2114.06,-1894.13 2094.37,-1841.72 2078.62,-1794 2004.42,-1569.13 1932.94,-1300.23 1896.54,-1158.36"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1899.14,-1157.91 1894.73,-1151.29 1894.05,-1159.21 1899.14,-1157.91"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2002.56,-1531.2 2002.56,-1554 2101.91,-1554 2101.91,-1531.2 2002.56,-1531.2"/>
<text xml:space="preserve" text-anchor="start" x="2005.56" y="-1537" font-family="Arial" font-size="14.00" fill="#c9c9c9">消费确定布局节点</text>
</g>
<!-- nodes&#45;&gt;state -->
<g id="edge11" class="edge">
<title>nodes&#45;&gt;state</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2326.6,-1998.67C2445.68,-1969.51 2601.43,-1910.59 2684.62,-1794 2896.46,-1497.13 2894.34,-1036.61 2881.54,-835.83"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2884.18,-835.93 2881.07,-828.62 2878.94,-836.28 2884.18,-835.93"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2865.06,-1369.8 2865.06,-1392.6 2964.41,-1392.6 2964.41,-1369.8 2865.06,-1369.8"/>
<text xml:space="preserve" text-anchor="start" x="2868.06" y="-1375.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">共享同次绘制会话</text>
</g>
<!-- nodes&#45;&gt;features -->
<g id="edge9" class="edge">
<title>nodes&#45;&gt;features</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2226.23,-1936.87C2254.19,-1895.14 2287.58,-1845.31 2316.24,-1802.56"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2318.41,-1804.04 2320.4,-1796.34 2314.05,-1801.11 2318.41,-1804.04"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2280.57,-1854 2280.57,-1876.8 2508.28,-1876.8 2508.28,-1854 2280.57,-1854"/>
<text xml:space="preserve" text-anchor="start" x="2283.57" y="-1859.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">递归顺序由调度拥有，节点投影由特性拥有</text>
</g>
<!-- layout&#45;&gt;contracts -->
<g id="edge19" class="edge">
<title>layout&#45;&gt;contracts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1672.94,-968.54C1616.29,-932.74 1561.38,-885.48 1529.62,-825.6 1423.95,-626.32 1450.54,-492.94 1598.62,-322.8 1687.95,-220.16 1826.52,-162.95 1951.64,-131.07"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1952.2,-133.64 1958.84,-129.27 1950.92,-128.55 1952.2,-133.64"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1468.96,-562.8 1468.96,-585.6 1568.32,-585.6 1568.32,-562.8 1468.96,-562.8"/>
<text xml:space="preserve" text-anchor="start" x="1471.96" y="-568.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">交付唯一布局结果</text>
</g>
<!-- layout&#45;&gt;dom_schema -->
<g id="edge15" class="edge">
<title>layout&#45;&gt;dom_schema</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1794.5,-968.53C1782.2,-949.79 1771.32,-929.32 1764.59,-908.4 1756.81,-884.23 1760.52,-858.7 1769.39,-834.91"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1771.8,-835.93 1772.19,-828 1766.94,-833.96 1771.8,-835.93"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1764.59,-885.6 1764.59,-908.4 1945.62,-908.4 1945.62,-885.6 1764.59,-885.6"/>
<text xml:space="preserve" text-anchor="start" x="1767.59" y="-891.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">消费同次校验后的节点字段与身份</text>
</g>
<!-- layout&#45;&gt;state -->
<g id="edge18" class="edge">
<title>layout&#45;&gt;state</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2102.07,-968.51C2178.6,-940.37 2264.6,-910.21 2344.26,-885.6 2446.99,-853.86 2475.06,-854.52 2578.62,-825.6 2593.37,-821.48 2608.51,-817.17 2623.76,-812.75"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2624.42,-815.3 2630.89,-810.68 2622.96,-810.25 2624.42,-815.3"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2344.26,-885.6 2344.26,-908.4 2478.62,-908.4 2478.62,-885.6 2344.26,-885.6"/>
<text xml:space="preserve" text-anchor="start" x="2347.26" y="-891.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取同次会话的固定字体</text>
</g>
<!-- layout&#45;&gt;fields -->
<g id="edge16" class="edge">
<title>layout&#45;&gt;fields</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1958.98,-968.55C1989.5,-940.1 2024.98,-909.75 2060.26,-885.6 2099.42,-858.79 2144.1,-833.91 2186.78,-812.46"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2187.89,-814.84 2193.43,-809.14 2185.55,-810.14 2187.89,-814.84"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2060.26,-885.6 2060.26,-908.4 2229.62,-908.4 2229.62,-885.6 2060.26,-885.6"/>
<text xml:space="preserve" text-anchor="start" x="2063.26" y="-891.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">持有节点有效值的唯一布局结果</text>
</g>
<!-- layout&#45;&gt;values -->
<g id="edge17" class="edge">
<title>layout&#45;&gt;values</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1406,-968.46C1328.54,-934.99 1255.8,-888.94 1201.26,-825.6 1122.57,-734.2 1074.74,-602.29 1049.27,-512.57"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1051.86,-512.09 1047.32,-505.58 1046.81,-513.51 1051.86,-512.09"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1201.26,-724.2 1201.26,-747 1335.62,-747 1335.62,-724.2 1201.26,-724.2"/>
<text xml:space="preserve" text-anchor="start" x="1204.26" y="-730" font-family="Arial" font-size="14.00" fill="#c9c9c9">持有解析后的同次文本段</text>
</g>
<!-- dom_schema&#45;&gt;schema -->
<g id="edge20" class="edge">
<title>dom_schema&#45;&gt;schema</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1815.93,-645.96C1812.33,-626.19 1809.12,-605.26 1807.27,-585.6 1805.04,-561.92 1806.77,-536.55 1810.23,-512.78"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1812.77,-513.5 1811.35,-505.68 1807.59,-512.68 1812.77,-513.5"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1807.27,-562.8 1807.27,-585.6 1906.62,-585.6 1906.62,-562.8 1807.27,-562.8"/>
<text xml:space="preserve" text-anchor="start" x="1810.27" y="-568.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">提取节点专属字段</text>
</g>
<!-- state&#45;&gt;contracts -->
<g id="edge25" class="edge">
<title>state&#45;&gt;contracts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2773.18,-645.64C2726.54,-603.16 2670.63,-551.14 2621.94,-502.8 2592.23,-473.3 2430.15,-299.81 2325.59,-187.63"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2327.58,-185.91 2320.54,-182.21 2323.74,-189.49 2327.58,-185.91"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2621.94,-401.4 2621.94,-424.2 2709.62,-424.2 2709.62,-401.4 2621.94,-401.4"/>
<text xml:space="preserve" text-anchor="start" x="2624.94" y="-407.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">会话与资源状态</text>
</g>
<!-- state&#45;&gt;raster -->
<g id="edge24" class="edge">
<title>state&#45;&gt;raster</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2891.47,-645.67C2900.22,-604.38 2910.66,-555.15 2919.66,-512.7"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2922.18,-513.47 2921.16,-505.59 2917.04,-512.38 2922.18,-513.47"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2908.66,-562.8 2908.66,-585.6 3057.81,-585.6 3057.81,-562.8 2908.66,-562.8"/>
<text xml:space="preserve" text-anchor="start" x="2911.66" y="-568.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">会话拥有独占软件 surface</text>
</g>
<!-- features&#45;&gt;images -->
<g id="edge12" class="edge">
<title>features&#45;&gt;images</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2379.13,-1614.07C2377.97,-1572.87 2376.59,-1523.76 2375.4,-1481.37"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2378.03,-1481.48 2375.2,-1474.06 2372.79,-1481.63 2378.03,-1481.48"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2377.39,-1531.2 2377.39,-1554 2558.43,-1554 2558.43,-1531.2 2377.39,-1531.2"/>
<text xml:space="preserve" text-anchor="start" x="2380.39" y="-1537" font-family="Arial" font-size="14.00" fill="#c9c9c9">复用节点投影输入和同次会话合同</text>
</g>
<!-- images&#45;&gt;layout -->
<g id="edge13" class="edge">
<title>images&#45;&gt;layout</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2233.73,-1291.27C2166.94,-1248.5 2086.85,-1197.21 2018.99,-1153.76"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2020.63,-1151.7 2012.9,-1149.86 2017.8,-1156.12 2020.63,-1151.7"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2137.14,-1208.4 2137.14,-1231.2 2236.5,-1231.2 2236.5,-1208.4 2137.14,-1208.4"/>
<text xml:space="preserve" text-anchor="start" x="2140.14" y="-1214.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">消费同一布局结果</text>
</g>
<!-- images&#45;&gt;state -->
<g id="edge14" class="edge">
<title>images&#45;&gt;state</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2424.48,-1291.21C2476.06,-1205.41 2559.57,-1073.46 2644.6,-968.4 2682.71,-921.32 2728.94,-872.98 2769.78,-832.71"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2771.4,-834.79 2774.91,-827.66 2767.72,-831.04 2771.4,-834.79"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2644.6,-1047 2644.6,-1069.8 2755.62,-1069.8 2755.62,-1047 2644.6,-1047"/>
<text xml:space="preserve" text-anchor="start" x="2647.6" y="-1052.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">使用会话拥有的资源</text>
</g>
<!-- fields&#45;&gt;contracts -->
<g id="edge22" class="edge">
<title>fields&#45;&gt;contracts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2342.51,-645.79C2319.51,-526.38 2278.73,-314.73 2254.74,-190.23"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2257.33,-189.78 2253.33,-182.91 2252.17,-190.77 2257.33,-189.78"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2313.98,-401.4 2313.98,-424.2 2425,-424.2 2425,-401.4 2313.98,-401.4"/>
<text xml:space="preserve" text-anchor="start" x="2316.98" y="-407.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">消费节点类型白名单</text>
</g>
<!-- fields&#45;&gt;schema -->
<g id="edge21" class="edge">
<title>fields&#45;&gt;schema</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2196.08,-668.51C2125.82,-638.9 2052.71,-606.11 2021.36,-585.6 1988.37,-564.01 1955.62,-536.52 1926.97,-509.89"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1928.87,-508.07 1921.6,-504.85 1925.28,-511.9 1928.87,-508.07"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2021.36,-562.8 2021.36,-585.6 2152.62,-585.6 2152.62,-562.8 2021.36,-562.8"/>
<text xml:space="preserve" text-anchor="start" x="2024.36" y="-568.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">消费唯一节点 Schema</text>
</g>
<!-- values&#45;&gt;contracts -->
<g id="edge23" class="edge">
<title>values&#45;&gt;contracts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1118.61,-322.88C1156.07,-291.87 1201.4,-259.89 1247.94,-240 1371.26,-187.3 1706.1,-143.89 1951.85,-117.79"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1951.82,-120.43 1959.01,-117.03 1951.27,-115.21 1951.82,-120.43"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1247.94,-240 1247.94,-262.8 1335.62,-262.8 1335.62,-240 1247.94,-240"/>
<text xml:space="preserve" text-anchor="start" x="1250.94" y="-245.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">产生具名文本段</text>
</g>
<!-- schema&#45;&gt;contracts -->
<g id="edge26" class="edge">
<title>schema&#45;&gt;contracts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1945.79,-322.87C1998.92,-280.36 2062.57,-229.44 2116.67,-186.16"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2118,-188.46 2122.22,-181.72 2114.72,-184.36 2118,-188.46"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2047.15,-240 2047.15,-262.8 2123.16,-262.8 2123.16,-240 2047.15,-240"/>
<text xml:space="preserve" text-anchor="start" x="2050.15" y="-245.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">文档节点类型</text>
</g>
<!-- raster&#45;&gt;contracts -->
<g id="edge27" class="edge">
<title>raster&#45;&gt;contracts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2802.16,-322.88C2754.82,-294.42 2700.86,-264.08 2649.62,-240 2607.02,-219.98 2560.95,-200.96 2515.54,-183.63"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2516.63,-181.24 2508.69,-181.03 2514.77,-186.14 2516.63,-181.24"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2690.8,-240 2690.8,-262.8 2793.26,-262.8 2793.26,-240 2690.8,-240"/>
<text xml:space="preserve" text-anchor="start" x="2693.8" y="-245.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">像素与 PNG 结果</text>
</g>
</g>
</svg>
`;case`tooling`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1910pt" height="1410pt"
 viewBox="0.00 0.00 1910.00 1410.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1395.05)">
<!-- tests -->
<g id="node1" class="node">
<title>tests</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1057.42,-1380 685.57,-1380 685.57,-1200 1057.42,-1200 1057.42,-1380"/>
<text xml:space="preserve" text-anchor="start" x="821.49" y="-1293" font-family="Arial" font-size="20.00" fill="#eff6ff">自身回归测试</text>
<text xml:space="preserve" text-anchor="start" x="705.63" y="-1270" font-family="Arial" font-size="15.00" fill="#bfdbfe">验证治理规则与真实 CLI 行为；夹具隔离，不改产品源码。</text>
</g>
<!-- testing -->
<g id="node2" class="node">
<title>testing</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="868.52,-1080 548.48,-1080 548.48,-900 868.52,-900 868.52,-1080"/>
<text xml:space="preserve" text-anchor="start" x="675.16" y="-993" font-family="Arial" font-size="20.00" fill="#eff6ff">测试夹具</text>
<text xml:space="preserve" text-anchor="start" x="575.97" y="-970" font-family="Arial" font-size="15.00" fill="#bfdbfe">提供隔离 Git 行为夹具；不承载正式检视状态。</text>
</g>
<!-- cli -->
<g id="node3" class="node">
<title>cli</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="785.53,-780 279.47,-780 279.47,-600 785.53,-600 785.53,-780"/>
<text xml:space="preserve" text-anchor="start" x="472.48" y="-720" font-family="Arial" font-size="20.00" fill="#eff6ff">CLI 与进程边界</text>
<text xml:space="preserve" text-anchor="start" x="312.02" y="-697" font-family="Arial" font-size="15.00" fill="#bfdbfe">装配项目检查、格式修复、需求图检视和 Node 产物打包。内部 CLI 在 Node</text>
<text xml:space="preserve" text-anchor="start" x="384.52" y="-679" font-family="Arial" font-size="15.00" fill="#bfdbfe">进程内装载 TypeScript，通过 esbuild Node API</text>
<text xml:space="preserve" text-anchor="start" x="299.53" y="-661" font-family="Arial" font-size="15.00" fill="#bfdbfe">打包，后台进程隐藏窗口并交还输出和退出状态。格式算法由 Prettier、LikeC4 和</text>
<text xml:space="preserve" text-anchor="start" x="451.65" y="-643" font-family="Arial" font-size="15.00" fill="#bfdbfe">pre&#45;commit&#45;hooks 执行。</text>
</g>
<!-- coding -->
<g id="node4" class="node">
<title>coding</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1090.01,-480 698.99,-480 698.99,-300 1090.01,-300 1090.01,-480"/>
<text xml:space="preserve" text-anchor="start" x="837.26" y="-393" font-family="Arial" font-size="20.00" fill="#eff6ff">Java 风格规则</text>
<text xml:space="preserve" text-anchor="start" x="719.04" y="-370" font-family="Arial" font-size="15.00" fill="#bfdbfe">通过 TypeScript AST 校验项目编码纪律；不修改受检源码。</text>
</g>
<!-- architecture -->
<g id="node5" class="node">
<title>architecture</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1145.02,-180 643.98,-180 643.98,0 1145.02,0 1145.02,-180"/>
<text xml:space="preserve" text-anchor="start" x="844.49" y="-93" font-family="Arial" font-size="20.00" fill="#eff6ff">架构模型解析</text>
<text xml:space="preserve" text-anchor="start" x="664.03" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">解析聚合 C4，分析文件归属、依赖、源码声明与环境变量边界；不另建架构清单。</text>
</g>
<!-- hooks -->
<g id="node6" class="node">
<title>hooks</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="321,-1380 0,-1380 0,-1200 321,-1200 321,-1380"/>
<text xml:space="preserve" text-anchor="start" x="111.6" y="-1293" font-family="Arial" font-size="20.00" fill="#eff6ff">Git 钩子转发</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-1270" font-family="Arial" font-size="15.00" fill="#bfdbfe">纯转发薄壳：零判定逻辑，全部判定经唯一入口 cli</text>
</g>
<!-- requirement_documents -->
<g id="node7" class="node">
<title>requirement_documents</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1879.45,-1380 1387.55,-1380 1387.55,-1200 1879.45,-1200 1879.45,-1380"/>
<text xml:space="preserve" text-anchor="start" x="1550.15" y="-1293" font-family="Arial" font-size="20.00" fill="#eff6ff">新版需求图与文档环境</text>
<text xml:space="preserve" text-anchor="start" x="1407.6" y="-1270" font-family="Arial" font-size="15.00" fill="#bfdbfe">原文、解读、决策及关系共用 Sphinx&#45;Needs TOML；uv 锁定正式文档环境。</text>
</g>
<!-- test_metrics -->
<g id="node8" class="node">
<title>test_metrics</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1844.43,-1080 1422.56,-1080 1422.56,-900 1844.43,-900 1844.43,-1080"/>
<text xml:space="preserve" text-anchor="start" x="1566.82" y="-993" font-family="Arial" font-size="20.00" fill="#eff6ff">模块测试指标基线</text>
<text xml:space="preserve" text-anchor="start" x="1442.62" y="-970" font-family="Arial" font-size="15.00" fill="#bfdbfe">显式 record 写入的官方覆盖率与变异实测基线，check 只读比较。</text>
</g>
<!-- tests&#45;&gt;testing -->
<g id="edge1" class="edge">
<title>tests&#45;&gt;testing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M823.03,-1200.4C803.83,-1165.28 781.68,-1124.79 762,-1088.82"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="764.41,-1087.75 758.51,-1082.43 759.81,-1090.27 764.41,-1087.75"/>
</g>
<!-- tests&#45;&gt;cli -->
<g id="edge2" class="edge">
<title>tests&#45;&gt;cli</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M685.76,-1232.81C612.46,-1200.51 535.78,-1151.7 493.5,-1080 441.56,-991.94 464.24,-872.83 491.72,-789.7"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="494.2,-790.56 494.12,-782.62 489.22,-788.88 494.2,-790.56"/>
</g>
<!-- tests&#45;&gt;coding -->
<g id="edge3" class="edge">
<title>tests&#45;&gt;coding</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M898.69,-1200.14C908.61,-1163.34 918.6,-1119.99 923.5,-1080 949.1,-871.09 925.86,-624.2 908.79,-490"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="911.42,-489.85 907.86,-482.74 906.21,-490.52 911.42,-489.85"/>
</g>
<!-- tests&#45;&gt;architecture -->
<g id="edge4" class="edge">
<title>tests&#45;&gt;architecture</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M942.22,-1200.2C967.63,-1164.57 994.44,-1122.02 1012.5,-1080 1120.33,-829.05 1115.77,-751.52 1145.5,-480 1154.21,-400.48 1179.44,-372.44 1145.5,-300 1124.72,-255.66 1089.4,-217.45 1051.71,-186.28"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1053.46,-184.33 1045.98,-181.64 1050.16,-188.41 1053.46,-184.33"/>
</g>
<!-- testing&#45;&gt;cli -->
<g id="edge6" class="edge">
<title>testing&#45;&gt;cli</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M656.17,-900.4C635.43,-865.28 611.51,-824.79 590.27,-788.82"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="592.54,-787.51 586.47,-782.38 588.02,-790.18 592.54,-787.51"/>
</g>
<!-- cli&#45;&gt;coding -->
<g id="edge7" class="edge">
<title>cli&#45;&gt;coding</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M640.13,-600.4C683.78,-564.47 734.28,-522.9 778.72,-486.31"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="780.2,-488.49 784.32,-481.7 776.86,-484.44 780.2,-488.49"/>
</g>
<!-- cli&#45;&gt;architecture -->
<g id="edge8" class="edge">
<title>cli&#45;&gt;architecture</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M542.59,-600.13C555.39,-516.97 583.52,-392.1 643.5,-300 671.49,-257.01 711.05,-218.3 750.5,-186.22"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="751.81,-188.53 756.02,-181.79 748.53,-184.44 751.81,-188.53"/>
</g>
<!-- coding&#45;&gt;architecture -->
<g id="edge9" class="edge">
<title>coding&#45;&gt;architecture</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M894.5,-300.4C894.5,-265.73 894.5,-225.81 894.5,-190.19"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="897.12,-190.3 894.5,-182.8 891.87,-190.3 897.12,-190.3"/>
</g>
<!-- hooks&#45;&gt;cli -->
<g id="edge5" class="edge">
<title>hooks&#45;&gt;cli</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M215.79,-1200.12C284.34,-1089.93 400.78,-902.75 471.75,-788.65"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="473.88,-790.21 475.61,-782.45 469.42,-787.43 473.88,-790.21"/>
</g>
<!-- requirement_documents&#45;&gt;test_metrics -->
</g>
</svg>
`;case`repository`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="525pt" height="1110pt"
 viewBox="0.00 0.00 525.00 1110.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1095.05)">
<!-- build -->
<g id="node1" class="node">
<title>build</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="484.38,-1080 10.03,-1080 10.03,-900 484.38,-900 484.38,-1080"/>
<text xml:space="preserve" text-anchor="start" x="177.74" y="-1029" font-family="Arial" font-size="20.00" fill="#eff6ff">pnpm 与依赖锁定</text>
<text xml:space="preserve" text-anchor="start" x="30.08" y="-1006" font-family="Arial" font-size="15.00" fill="#bfdbfe">声明根依赖、锁定、类型与构建入口和 CI；成员配置继承根配置。StrykerJS</text>
<text xml:space="preserve" text-anchor="start" x="109.24" y="-988" font-family="Arial" font-size="15.00" fill="#bfdbfe">core、Vitest runner 与 TypeScript checker</text>
<text xml:space="preserve" text-anchor="start" x="77.58" y="-970" font-family="Arial" font-size="15.00" fill="#bfdbfe">执行变异测试，fast&#45;check 负责属性测试，按需启用 Vitest</text>
<text xml:space="preserve" text-anchor="start" x="123.84" y="-952" font-family="Arial" font-size="15.00" fill="#bfdbfe">coverage&#45;v8 进行覆盖率评估；根 scripts</text>
<text xml:space="preserve" text-anchor="start" x="90.93" y="-934" font-family="Arial" font-size="15.00" fill="#bfdbfe">执行模块指标棘轮，精确版本由根包清单和锁文件持有。</text>
</g>
<!-- instructions -->
<g id="node2" class="node">
<title>instructions</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="453.97,-780 40.44,-780 40.44,-600 453.97,-600 453.97,-780"/>
<text xml:space="preserve" text-anchor="start" x="213.87" y="-693" font-family="Arial" font-size="20.00" fill="#eff6ff">开发指引</text>
<text xml:space="preserve" text-anchor="start" x="60.5" y="-670" font-family="Arial" font-size="15.00" fill="#bfdbfe">提供开发纪律和入口导航；架构事实只引用 C4，不复制模块定义。</text>
</g>
<!-- git -->
<g id="node3" class="node">
<title>git</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="431.04,-480 63.37,-480 63.37,-300 431.04,-300 431.04,-480"/>
<text xml:space="preserve" text-anchor="start" x="213.87" y="-393" font-family="Arial" font-size="20.00" fill="#eff6ff">版本控制</text>
<text xml:space="preserve" text-anchor="start" x="83.43" y="-370" font-family="Arial" font-size="15.00" fill="#bfdbfe">声明忽略、属性与子模块定位；生命周期由原生 Git 管理。</text>
</g>
<!-- editor -->
<g id="node4" class="node">
<title>editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="494.41,-180 0,-180 0,0 494.41,0 494.41,-180"/>
<text xml:space="preserve" text-anchor="start" x="205.53" y="-102" font-family="Arial" font-size="20.00" fill="#eff6ff">编辑器配置</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">声明开发编辑器格式与工作区选项；推荐 VS Code ESLint 扩展以执行仓库现役</text>
<text xml:space="preserve" text-anchor="start" x="141.76" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">ESLint 配置，不作为产品运行配置。</text>
</g>
<!-- build&#45;&gt;instructions -->
<!-- instructions&#45;&gt;git -->
<!-- git&#45;&gt;editor -->
</g>
</svg>
`;case`specifications`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2025pt" height="1110pt"
 viewBox="0.00 0.00 2025.00 1110.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1095.05)">
<!-- tooling -->
<g id="node1" class="node">
<title>tooling</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="434.36,-1080 44.18,-1080 44.18,-900 434.36,-900 434.36,-1080"/>
<text xml:space="preserve" text-anchor="start" x="205.93" y="-993" font-family="Arial" font-size="20.00" fill="#eff6ff">治理契约</text>
<text xml:space="preserve" text-anchor="start" x="64.24" y="-970" font-family="Arial" font-size="15.00" fill="#bfdbfe">约束治理检查与检视行为；模型定义架构，规范定义实现验收。</text>
</g>
<!-- layout -->
<g id="node2" class="node">
<title>layout</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="421.03,-780 57.52,-780 57.52,-600 421.03,-600 421.03,-780"/>
<text xml:space="preserve" text-anchor="start" x="189.26" y="-693" font-family="Arial" font-size="20.00" fill="#eff6ff">文件布局契约</text>
<text xml:space="preserve" text-anchor="start" x="77.57" y="-670" font-family="Arial" font-size="15.00" fill="#bfdbfe">约束文件登记与配置继承的检查行为；具体归属只读 C4。</text>
</g>
<!-- development -->
<g id="node3" class="node">
<title>development</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="478.55,-480 0,-480 0,-300 478.55,-300 478.55,-480"/>
<text xml:space="preserve" text-anchor="start" x="180.93" y="-393" font-family="Arial" font-size="20.00" fill="#eff6ff">开发与协作契约</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-370" font-family="Arial" font-size="15.00" fill="#bfdbfe">约束开发操作、授权与 CI 调度；hooks、审计存储与登记算法引用治理契约。</text>
</g>
<!-- runtime -->
<g id="node4" class="node">
<title>runtime</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="428.12,-180 50.43,-180 50.43,0 428.12,0 428.12,-180"/>
<text xml:space="preserve" text-anchor="start" x="165.37" y="-93" font-family="Arial" font-size="20.00" fill="#eff6ff">Toolkit 运行时合同</text>
<text xml:space="preserve" text-anchor="start" x="70.49" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">约束 Host、协议和服务的运行行为；服务边界以 C4 为准。</text>
</g>
<!-- workspace_files -->
<g id="node5" class="node">
<title>workspace_files</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="982.86,-1080 597.68,-1080 597.68,-900 982.86,-900 982.86,-1080"/>
<text xml:space="preserve" text-anchor="start" x="740.26" y="-993" font-family="Arial" font-size="20.00" fill="#eff6ff">工程文件合同</text>
<text xml:space="preserve" text-anchor="start" x="617.74" y="-970" font-family="Arial" font-size="15.00" fill="#bfdbfe">约束工程文件 IO、监听与路径行为；不拥有运行时工程数据。</text>
</g>
<!-- hjson -->
<g id="node6" class="node">
<title>hjson</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="970.78,-780 609.77,-780 609.77,-600 970.78,-600 970.78,-780"/>
<text xml:space="preserve" text-anchor="start" x="711.92" y="-693" font-family="Arial" font-size="20.00" fill="#eff6ff">Hjson 统一格式合同</text>
<text xml:space="preserve" text-anchor="start" x="629.82" y="-670" font-family="Arial" font-size="15.00" fill="#bfdbfe">约束 Hjson 解析和写出保真；格式合同不定义 IO 归属。</text>
</g>
<!-- entities -->
<g id="node7" class="node">
<title>entities</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="991.61,-480 588.93,-480 588.93,-300 991.61,-300 991.61,-480"/>
<text xml:space="preserve" text-anchor="start" x="698.59" y="-393" font-family="Arial" font-size="20.00" fill="#eff6ff">第二层实体基础设施合同</text>
<text xml:space="preserve" text-anchor="start" x="608.99" y="-370" font-family="Arial" font-size="15.00" fill="#bfdbfe">约束实体更新、身份和提交行为；实体状态由现役实体模块拥有。</text>
</g>
<!-- host_configuration -->
<g id="node8" class="node">
<title>host_configuration</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="950.29,-180 630.25,-180 630.25,0 950.29,0 950.29,-180"/>
<text xml:space="preserve" text-anchor="start" x="714.15" y="-93" font-family="Arial" font-size="20.00" fill="#eff6ff">保留 Host 配置合同</text>
<text xml:space="preserve" text-anchor="start" x="652.75" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">约束配置输入的读取行为；不引入第二配置来源。</text>
</g>
<!-- bescript -->
<g id="node9" class="node">
<title>bescript</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1531.87,-1080 1116.68,-1080 1116.68,-900 1531.87,-900 1531.87,-1080"/>
<text xml:space="preserve" text-anchor="start" x="1249.25" y="-993" font-family="Arial" font-size="20.00" fill="#eff6ff">BEScript 内部格式</text>
<text xml:space="preserve" text-anchor="start" x="1136.74" y="-970" font-family="Arial" font-size="15.00" fill="#bfdbfe">约束文本、AST 和 TS 转换的保真行为；不承担 Host 生命周期。</text>
</g>
<!-- canvas_render -->
<g id="node10" class="node">
<title>canvas_render</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1525.21,-780 1123.34,-780 1123.34,-600 1525.21,-600 1525.21,-780"/>
<text xml:space="preserve" text-anchor="start" x="1254.25" y="-693" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas 渲染规范</text>
<text xml:space="preserve" text-anchor="start" x="1143.39" y="-670" font-family="Arial" font-size="15.00" fill="#bfdbfe">约束 Canvas 显示与字段映射行为；渲染模块关系由 C4 定义。</text>
</g>
<!-- vscode_frontend -->
<g id="node11" class="node">
<title>vscode_frontend</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1506.86,-480 1141.69,-480 1141.69,-300 1506.86,-300 1506.86,-480"/>
<text xml:space="preserve" text-anchor="start" x="1248.13" y="-393" font-family="Arial" font-size="20.00" fill="#eff6ff">VS Code 前端职责</text>
<text xml:space="preserve" text-anchor="start" x="1161.74" y="-370" font-family="Arial" font-size="15.00" fill="#bfdbfe">约束前端交互与配置行为；模块职责与依赖只引用架构图。</text>
</g>
<!-- canvas -->
<g id="node12" class="node">
<title>canvas</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1588.13,-180 1060.42,-180 1060.42,0 1588.13,0 1588.13,-180"/>
<text xml:space="preserve" text-anchor="start" x="1254.25" y="-102" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas 转换合同</text>
<text xml:space="preserve" text-anchor="start" x="1271.76" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">约束四种 Canvas</text>
<text xml:space="preserve" text-anchor="start" x="1080.48" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">表示的纯格式转换，以及工作区六向转换服务的结果隔离、缓存、资源核对与生命周期。</text>
</g>
<!-- preview -->
<g id="node13" class="node">
<title>preview</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1994.61,-1080 1641.94,-1080 1641.94,-900 1994.61,-900 1994.61,-1080"/>
<text xml:space="preserve" text-anchor="start" x="1743.26" y="-993" font-family="Arial" font-size="20.00" fill="#eff6ff">静态预览与发布合同</text>
<text xml:space="preserve" text-anchor="start" x="1661.99" y="-970" font-family="Arial" font-size="15.00" fill="#bfdbfe">约束静态预览产物与发布验证；不成为运行时产品入口。</text>
</g>
<!-- analysis -->
<g id="node14" class="node">
<title>analysis</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1978.29,-780 1658.25,-780 1658.25,-600 1978.29,-600 1978.29,-780"/>
<text xml:space="preserve" text-anchor="start" x="1768.26" y="-693" font-family="Arial" font-size="20.00" fill="#eff6ff">工程分析合同</text>
<text xml:space="preserve" text-anchor="start" x="1680.75" y="-670" font-family="Arial" font-size="15.00" fill="#bfdbfe">约束纯函数符号表、零件方法局部变量和调用图。</text>
</g>
<!-- tooling&#45;&gt;layout -->
<!-- layout&#45;&gt;development -->
<!-- development&#45;&gt;runtime -->
<!-- workspace_files&#45;&gt;hjson -->
<!-- hjson&#45;&gt;entities -->
<!-- entities&#45;&gt;host_configuration -->
<!-- bescript&#45;&gt;canvas_render -->
<!-- canvas_render&#45;&gt;vscode_frontend -->
<!-- vscode_frontend&#45;&gt;canvas -->
<!-- preview&#45;&gt;analysis -->
</g>
</svg>
`;case`documentation`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="535pt" height="210pt"
 viewBox="0.00 0.00 535.00 210.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 195.05)">
<!-- manual -->
<g id="node1" class="node">
<title>manual</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="505.21,-180 0,-180 0,0 505.21,0 505.21,-180"/>
<text xml:space="preserve" text-anchor="start" x="137.58" y="-102" font-family="Arial" font-size="20.00" fill="#eff6ff">MechToolkit 发布与开发指南</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">技能与对外指南作为普通文件随本仓库提交维护；不作为 tools 自举输入。可选本地</text>
<text xml:space="preserve" text-anchor="start" x="156.33" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">reference 资料独立于仓库结构。</text>
</g>
</g>
</svg>
`;default:throw Error(`Unknown viewId: `+e)}};export{e as dotSource,t as svgSource};