var e=e=>{switch(e){case`asset_review_flow`:return`digraph {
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
  "assets" [
    likec4_id = "toolkit.assets";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">资产任务与确认业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">同一 Host Scope<BR/>拥有跨请求任务标识、pending→running→ready/failed/canceled<BR/>状态、有界调度及候选关联；ready 经成功入库或丢弃分别进入<BR/>confirmed/discarded，写入成功或部分写入失败后重读失败进入<BR/>reconciling，实际状态重建后核对身份与候选内容，或显式丢弃候选并保留写入事实。并发执行上限</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "asset_candidates" [
    likec4_id = "toolkit.asset_candidates";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">候选存储与释放</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Host Scope<BR/>独占暂存目录；任务接受前接收上传输入流，排队任务从所属暂存读取，上传结束、取消或关闭时释放，输入不作为生成候选。生成产物流先形成未就绪暂存内容，校验通过后关联实际结果并交付就绪候选。拥有输入及产物身份到具名格式和存储内容的映射，以及产物校验结果；每次<BR/>read 交付新的字节流，Scope 关闭释放全部所属资源。IO<BR/>仅用于工程外暂存，不能调用 ProjectFiles 或实体提交。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "asset_processing" [
    likec4_id = "toolkit.asset_processing";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">产物确定性校验与切片预览</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">任务按已验证工作流输出绑定，将同一校验单元的具名产物及候选存储提供的独立字节流交给本服务；单文件与<BR/>3D 文件组均按明确要求校验，结果保留参与校验的产物身份。九宫格显式切片与尺寸案例转成<BR/>CanvasDocument，经唯一 CPU renderer<BR/>输出预览；不建立另一套九宫格绘制。VLM 意见与确定性校验分开，评阅意见不构成自动确认。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "asset_generation" [
    likec4_id = "toolkit.asset_generation";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工作流绑定与远端生成执行</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">消费注入的配置、凭据、有来源工作流、完整请求和取消信号，输出具名产物；不拥有跨请求任务状态、不读写工程、不启动本地推理或旧引擎子进程。唯一生成通道为<BR/>RunningHub 原生 ComfyUI；执行和模型错误直接暴露，不回退模型。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic" -> "logic_1" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">renderSlice/review：taskId 与 artifactId</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic_1" -> "assets" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">显式跨请求操作，不自动确认</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "assets" -> "asset_candidates" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">读取同一候选</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "assets" -> "asset_processing" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">结构化 slice 与尺寸案例生成 PNG 预览</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "assets" -> "asset_generation" [
    likec4_id = "step-05";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">有来源的工作流返回视觉评阅意见</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "logic_1" [
    likec4_id = "step-06";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">交付具名预览或意见，由调用方明确确认</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
}`;case`asset_generation_flow`:return`digraph {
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
  "assets" [
    likec4_id = "toolkit.assets";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">资产任务与确认业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">同一 Host Scope<BR/>拥有跨请求任务标识、pending→running→ready/failed/canceled<BR/>状态、有界调度及候选关联；ready 经成功入库或丢弃分别进入<BR/>confirmed/discarded，写入成功或部分写入失败后重读失败进入<BR/>reconciling，实际状态重建后核对身份与候选内容，或显式丢弃候选并保留写入事实。并发执行上限</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "asset_candidates" [
    likec4_id = "toolkit.asset_candidates";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">候选存储与释放</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Host Scope<BR/>独占暂存目录；任务接受前接收上传输入流，排队任务从所属暂存读取，上传结束、取消或关闭时释放，输入不作为生成候选。生成产物流先形成未就绪暂存内容，校验通过后关联实际结果并交付就绪候选。拥有输入及产物身份到具名格式和存储内容的映射，以及产物校验结果；每次<BR/>read 交付新的字节流，Scope 关闭释放全部所属资源。IO<BR/>仅用于工程外暂存，不能调用 ProjectFiles 或实体提交。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "asset_generation" [
    likec4_id = "toolkit.asset_generation";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工作流绑定与远端生成执行</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">消费注入的配置、凭据、有来源工作流、完整请求和取消信号，输出具名产物；不拥有跨请求任务状态、不读写工程、不启动本地推理或旧引擎子进程。唯一生成通道为<BR/>RunningHub 原生 ComfyUI；执行和模型错误直接暴露，不回退模型。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "runninghub" [
    likec4_id = "runninghub";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">RunningHub 远端 ComfyUI 执行</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">外部推理与计费边界。仅使用 /proxy 或 /proxy-plus 原生<BR/>ComfyUI：upload/image 上传、prompt 提交、history<BR/>查询、view 下载；不使用代理 WS。模型库 resource/list<BR/>仅用于已允许的只读清单查询，标准模型与 LLM API 生成通道不进入架构。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "asset_processing" [
    likec4_id = "toolkit.asset_processing";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">产物确定性校验与切片预览</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">任务按已验证工作流输出绑定，将同一校验单元的具名产物及候选存储提供的独立字节流交给本服务；单文件与<BR/>3D 文件组均按明确要求校验，结果保留参与校验的产物身份。九宫格显式切片与尺寸案例转成<BR/>CanvasDocument，经唯一 CPU renderer<BR/>输出预览；不建立另一套九宫格绘制。VLM 意见与确定性校验分开，评阅意见不构成自动确认。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic" -> "logic_1" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">提交具名生成请求</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic_1" -> "assets" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">submit：接受前接收具名上传输入</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "assets" -> "asset_candidates" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">暂存输入流；成功后建立 Host Scope 的 pending 任务并返回<BR/>taskId</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "assets" -> "asset_generation" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">工作流绑定与原子远端执行</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "asset_generation" -> "runninghub" [
    likec4_id = "step-05";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">上传、prompt、history、view</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "assets" -> "asset_generation" [
    likec4_id = "step-06";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">具名产物字节流与执行事实</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "assets" -> "asset_candidates" [
    likec4_id = "step-07";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>6</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">单次消费产物流，暂存未就绪内容</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "assets" -> "asset_candidates" [
    likec4_id = "step-08";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>7</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">读取暂存字节供校验</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "assets" -> "asset_processing" [
    likec4_id = "step-09";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>8</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">按工作流输出绑定交付单文件或同组文件及明确要求</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "assets" -> "asset_candidates" [
    likec4_id = "step-10";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>9</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">将带产物身份的成功校验结果关联到同组候选，进入 ready</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic_1" -> "assets" [
    likec4_id = "step-11";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>10</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">status/result：同 taskId 跨请求查询</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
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
  "logic_1" [
    likec4_id = "toolkit.host.logic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Host 组合根与受控入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer<BR/>共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由<BR/>Host 主动分派，工程状态经实体层读取。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "assets" [
    likec4_id = "toolkit.assets";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">资产任务与确认业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">同一 Host Scope<BR/>拥有跨请求任务标识、pending→running→ready/failed/canceled<BR/>状态、有界调度及候选关联；ready 经成功入库或丢弃分别进入<BR/>confirmed/discarded，写入成功或部分写入失败后重读失败进入<BR/>reconciling，实际状态重建后核对身份与候选内容，或显式丢弃候选并保留写入事实。并发执行上限</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "asset_candidates" [
    likec4_id = "toolkit.asset_candidates";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">候选存储与释放</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Host Scope<BR/>独占暂存目录；任务接受前接收上传输入流，排队任务从所属暂存读取，上传结束、取消或关闭时释放，输入不作为生成候选。生成产物流先形成未就绪暂存内容，校验通过后关联实际结果并交付就绪候选。拥有输入及产物身份到具名格式和存储内容的映射，以及产物校验结果；每次<BR/>read 交付新的字节流，Scope 关闭释放全部所属资源。IO<BR/>仅用于工程外暂存，不能调用 ProjectFiles 或实体提交。</FONT></TD></TR></TABLE>>;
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
  "view_service" [
    likec4_id = "toolkit.view_service";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第三层：视图关联与交付</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context<BR/>与基准，经共享转换交付视图。files 在启动时对照已有 TS<BR/>产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory<BR/>按需读取。缓存归转换服务，源数据与派生数据隔离。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic" -> "logic_1" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">confirm：taskId、artifactId、目标<BR/>RelativePath</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic_1" -> "assets" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">固定选定产物与确认信息</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "assets" -> "asset_candidates" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">按校验结果读取所选产物及其关联文件</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "assets" -> "editing" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">importAsset：具名文件与目标准备统一 EntityChange，零写盘</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "editing" -> "entities" [
    likec4_id = "step-05";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">读取目标与引用基准，构造资源及 GUID 操作</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "assets" -> "editing" [
    likec4_id = "step-06";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">取得本次候选的只读预期结果，用于重读失败后的核对</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "editing" -> "entities" [
    likec4_id = "step-07";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>6</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">从同一候选取得文件、目录动作与预期内容</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "assets" -> "editing" [
    likec4_id = "step-08";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>7</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">commit：明确提交候选</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "editing" -> "entities" [
    likec4_id = "step-09";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>8</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">校验基准、提交并实际重读</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "editing" -> "entities" [
    likec4_id = "step-10";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>9</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">交付同次实际重读结果与读取基准</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "assets" -> "asset_candidates" [
    likec4_id = "step-11";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>10</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">提交与重读成功后释放候选</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic_1" -> "assets" [
    likec4_id = "step-12";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>11</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">分别交付写入与重读结果，重读失败时进入 reconciling 并保留候选</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "logic_1" -> "view_service" [
    likec4_id = "step-13";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>12</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">重读成功时使用同次实际变化主动刷新派生视图</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "logic_1" [
    likec4_id = "step-14";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>13</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">交付实际资源身份及阶段错误；刷新失败保留已提交事实</FONT></TD></TR></TABLE>>;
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
  "assets" [
    likec4_id = "toolkit.assets";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">资产任务与确认业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">同一 Host Scope<BR/>拥有跨请求任务标识、pending→running→ready/failed/canceled<BR/>状态、有界调度及候选关联；ready 经成功入库或丢弃分别进入<BR/>confirmed/discarded，写入成功或部分写入失败后重读失败进入<BR/>reconciling，实际状态重建后核对身份与候选内容，或显式丢弃候选并保留写入事实。并发执行上限</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "asset_generation" [
    likec4_id = "toolkit.asset_generation";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工作流绑定与远端生成执行</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">消费注入的配置、凭据、有来源工作流、完整请求和取消信号，输出具名产物；不拥有跨请求任务状态、不读写工程、不启动本地推理或旧引擎子进程。唯一生成通道为<BR/>RunningHub 原生 ComfyUI；执行和模型错误直接暴露，不回退模型。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "asset_candidates" [
    likec4_id = "toolkit.asset_candidates";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">候选存储与释放</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Host Scope<BR/>独占暂存目录；任务接受前接收上传输入流，排队任务从所属暂存读取，上传结束、取消或关闭时释放，输入不作为生成候选。生成产物流先形成未就绪暂存内容，校验通过后关联实际结果并交付就绪候选。拥有输入及产物身份到具名格式和存储内容的映射，以及产物校验结果；每次<BR/>read 交付新的字节流，Scope 关闭释放全部所属资源。IO<BR/>仅用于工程外暂存，不能调用 ProjectFiles 或实体提交。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic" -> "assets" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">显式 cancel、discard 或关闭 Scope</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "assets" -> "asset_generation" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">中断本地执行，报告远端停止事实</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "assets" -> "asset_candidates" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">释放所属未完成或丢弃候选</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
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
  "logic" [
    likec4_id = "toolkit.host.logic";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Host 组合根与受控入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer<BR/>共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由<BR/>Host 主动分派，工程状态经实体层读取。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "assets" [
    likec4_id = "toolkit.assets";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">资产任务与确认业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">同一 Host Scope<BR/>拥有跨请求任务标识、pending→running→ready/failed/canceled<BR/>状态、有界调度及候选关联；ready 经成功入库或丢弃分别进入<BR/>confirmed/discarded，写入成功或部分写入失败后重读失败进入<BR/>reconciling，实际状态重建后核对身份与候选内容，或显式丢弃候选并保留写入事实。并发执行上限</FONT></TD></TR></TABLE>>;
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
  "editing" [
    likec4_id = "toolkit.editing";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">编辑业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">读取视图原文或快速重构意图与完整基准，按输入反向转换或读取结构化语义，以 Change<BR/>Plan 形成统一 EntityChange/Schematics<BR/>候选，校验后经实体提交。提交后实体重读实际文件，由 Host 主动调用 Views。TS<BR/>编辑已接通原文与基准核对、反向转换、候选分析、提交及刷新。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "asset_candidates" [
    likec4_id = "toolkit.asset_candidates";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">候选存储与释放</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Host Scope<BR/>独占暂存目录；任务接受前接收上传输入流，排队任务从所属暂存读取，上传结束、取消或关闭时释放，输入不作为生成候选。生成产物流先形成未就绪暂存内容，校验通过后关联实际结果并交付就绪候选。拥有输入及产物身份到具名格式和存储内容的映射，以及产物校验结果；每次<BR/>read 交付新的字节流，Scope 关闭释放全部所属资源。IO<BR/>仅用于工程外暂存，不能调用 ProjectFiles 或实体提交。</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
  ];
  "logic" -> "assets" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">源事件或 status 触发实体重建；status 返回当前阶段事实</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "entities" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">按需完整重读实体，交付实际变化</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "assets" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">交付已重建的实体状态供任务核对</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "logic" -> "view_service" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">按实际变化刷新派生视图，刷新错误独立交付</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "assets" -> "editing" [
    likec4_id = "step-05";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">交付本次提交的只读预期结果</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "entities" -> "editing" [
    likec4_id = "step-06";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">核对实际文件、目录、身份与预期结果</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "entities" -> "editing" [
    likec4_id = "step-07";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>6</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">交付一致结果或具体冲突</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "assets" -> "editing" [
    likec4_id = "step-08";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>7</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">交付核对结果</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "assets" -> "asset_candidates" [
    likec4_id = "step-09";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>8</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">核对一致后释放候选</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
}`;case`assets_context`:return`digraph {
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
    pi_agent [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Pi 官方运行时</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">外部 Pi v1.0.0，官方提交<BR/>a13d35a742c6ef8462812a28fbe1d8c8b7431c32。拥有会话、扩展事件、MCP<BR/>客户端、工具取消与文本和图片交付；Toolkit 不建立第二 Agent 会话。</FONT></TD></TR></TABLE>>,
        likec4_id=pi_agent,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    pi_agent -> toolkit [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">官方扩展加载、会话事件、MCP 连接与结果交付</FONT></TD></TR></TABLE>>,
        likec4_id=voc1gb,
        minlen=1,
        style=dashed];
    asset_settings [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">运行时配置与凭据来源</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">VS Code 原生 WorkspaceConfiguration 或 Pi 显式<BR/>flags、指定配置文件提供参数与可选明文凭据，不额外加密。入口只选择自己的一个来源，公开参数与凭据分开交付，凭据不进入调用记录或日志；不使用环境变量。</FONT></TD></TR></TABLE>>,
        likec4_id=asset_settings,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    asset_settings -> toolkit [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">入口选择配置与凭据的唯一来源</FONT></TD></TR></TABLE>>,
        likec4_id="1peunn2",
        minlen=1,
        style=dashed];
    toolkit -> frontend [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">通过原生配置适配验证当前值、边界与读取失败</FONT></TD></TR></TABLE>>,
        likec4_id="1t0kw96",
        style=dashed];
    runninghub [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">RunningHub 远端 ComfyUI 执行</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">外部推理与计费边界。仅使用 /proxy 或 /proxy-plus 原生<BR/>ComfyUI：upload/image 上传、prompt 提交、history<BR/>查询、view 下载；不使用代理 WS。模型库 resource/list<BR/>仅用于已允许的只读清单查询，标准模型与 LLM API 生成通道不进入架构。</FONT></TD></TR></TABLE>>,
        likec4_id=runninghub,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    toolkit -> runninghub [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">原生远端执行与只读模型事实查询</FONT></TD></TR></TABLE>>,
        likec4_id="1iv2isc",
        minlen=1,
        style=dashed];
    asset_storage [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">运行时用户候选暂存区</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">玩家机器的工程外暂存资源，区别于开发仓库和 test/data/projects。每个<BR/>Host Scope<BR/>独占；暂存绝对路径仅在存储文件系统边界使用，对内部交付产物标识及字节流。成功入库、丢弃、失败和<BR/>Scope 关闭释放所属资源。</FONT></TD></TR></TABLE>>,
        likec4_id=asset_storage,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    toolkit -> asset_storage [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">工程外流式暂存与 Scope 释放</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">只读配置来源</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">提供统一只读 ConfigSource、ToolkitConfig<BR/>和资产凭据端口；PiConfigSource 在本模块解释官方显式输入，VS Code<BR/>的具体 WorkspaceConfiguration 适配由<BR/>frontend.plugin<BR/>承载。两种入口各自注入唯一来源，默认值由宿主原生声明，凭据按远端执行边界读取。</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">资产任务与确认业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">同一 Host Scope<BR/>拥有跨请求任务标识、pending→running→ready/failed/canceled<BR/>状态、有界调度及候选关联；ready 经成功入库或丢弃分别进入<BR/>confirmed/discarded，写入成功或部分写入失败后重读失败进入<BR/>reconciling，实际状态重建后核对身份与候选内容，或显式丢弃候选并保留写入事实。并发执行上限</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.assets",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    logic_1 -> assets [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">同一 Workspace Layer 装配，Host 分发具名资产命令</FONT></TD></TR></TABLE>>,
        likec4_id="1utryw9",
        style=dashed,
        weight=2];
    asset_candidates [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">候选存储与释放</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Host Scope<BR/>独占暂存目录；任务接受前接收上传输入流，排队任务从所属暂存读取，上传结束、取消或关闭时释放，输入不作为生成候选。生成产物流先形成未就绪暂存内容，校验通过后关联实际结果并交付就绪候选。拥有输入及产物身份到具名格式和存储内容的映射，以及产物校验结果；每次<BR/>read 交付新的字节流，Scope 关闭释放全部所属资源。IO<BR/>仅用于工程外暂存，不能调用 ProjectFiles 或实体提交。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.asset_candidates",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    logic_1 -> asset_candidates [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">共享工作区候选服务</FONT></TD></TR></TABLE>>,
        likec4_id="2826ir",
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">产物确定性校验与切片预览</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">任务按已验证工作流输出绑定，将同一校验单元的具名产物及候选存储提供的独立字节流交给本服务；单文件与<BR/>3D 文件组均按明确要求校验，结果保留参与校验的产物身份。九宫格显式切片与尺寸案例转成<BR/>CanvasDocument，经唯一 CPU renderer<BR/>输出预览；不建立另一套九宫格绘制。VLM 意见与确定性校验分开，评阅意见不构成自动确认。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.asset_processing",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    logic_1 -> asset_processing [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">共享工作区处理服务</FONT></TD></TR></TABLE>>,
        likec4_id="1ugzl9q",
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
    assets -> asset_candidates [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">任务关联候选标识、读取确认内容并释放</FONT></TD></TR></TABLE>>,
        likec4_id="1pn4b5s",
        style=dashed,
        weight=2];
    assets -> editing [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">明确确认准备候选并提交，返回实际资源身份</FONT></TD></TR></TABLE>>,
        likec4_id="1h29ub9",
        style=dashed,
        weight=2];
    assets -> asset_processing [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">产物校验与明确切片预览</FONT></TD></TR></TABLE>>,
        likec4_id="1kzknfx",
        style=dashed,
        weight=2];
    asset_generation [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工作流绑定与远端生成执行</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">消费注入的配置、凭据、有来源工作流、完整请求和取消信号，输出具名产物；不拥有跨请求任务状态、不读写工程、不启动本地推理或旧引擎子进程。唯一生成通道为<BR/>RunningHub 原生 ComfyUI；执行和模型错误直接暴露，不回退模型。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.asset_generation",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    assets -> asset_generation [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">任务绑定原子生成与评阅，不转移调度所有权</FONT></TD></TR></TABLE>>,
        likec4_id="1tcl29s",
        style=dashed,
        weight=2];
    asset_candidates -> asset_processing [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">保存同一产物的确定性校验结果</FONT></TD></TR></TABLE>>,
        likec4_id="1kdctfr",
        style=dashed,
        weight=2];
    asset_candidates -> asset_generation [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">暂存具名产物字节</FONT></TD></TR></TABLE>>,
        likec4_id="1t1ptbe",
        style=dashed,
        weight=2];
    editing -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">编辑候选经唯一实体入口提交</FONT></TD></TR></TABLE>>,
        likec4_id="7fr08b",
        style=dashed,
        weight=2];
    asset_processing -> asset_generation [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">只读原子执行交付的具名字节</FONT></TD></TR></TABLE>>,
        likec4_id=y3q1d3,
        style=dashed,
        weight=2];
    renderer [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Canvas CPU 渲染引擎</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">结构化<BR/>CanvasDocument、viewport、资源字节与调色板、固定字体、显式时间输入，经<BR/>CanvasKit/Skia CPU surface 输出<BR/>PNG、尺寸、资源指纹与诊断。渲染会话拥有临时布局与图形资源；调用方提供完整输入。</FONT></TD></TR></TABLE>>,
        likec4_id=renderer,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    asset_processing -> renderer [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">切片预览复用唯一 CPU PNG 入口</FONT></TD></TR></TABLE>>,
        likec4_id=o5ozyr,
        minlen=1,
        style=dashed];
    asset_generation -> logic_2 [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">只读配置与调用边界凭据</FONT></TD></TR></TABLE>>,
        likec4_id="76m0i1",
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
    subgraph cluster_assets {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>资产任务与确认业务</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.assets",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        scheduler [group="toolkit.assets",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">唯一任务状态与有界调度</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">拥有唯一任务状态、执行 Fiber 及四并发 Semaphore，任务归 Host<BR/>Scope。以 taskId 关联不可变输入和候选标识，串行协调候选消费；同时需要<BR/>Host 编排边界和任务许可时先取得 Host 边界，不持任务许可等待 Host<BR/>边界。result 交付 ready 候选集合，并从候选存储读取图片原内容及 MIME，经<BR/>Host 交给协议层；确认成功或丢弃后终止候选消费。生成、处理与候选 IO</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.assets.scheduler",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        confirmation [group="toolkit.assets",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">明确确认与提交结果</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">确认固定 taskId 与 artifactId，读取校验后的候选字节，调用<BR/>Editing.importAsset 形成统一 EntityChange，然后经<BR/>Editing.commit 校验基准与提交。确认一经任务接受即由 Host Scope<BR/>持有执行及同一任务的候选消费许可；请求取消只结束等待，状态和结果仍经任务查询。实体层从本次候选经<BR/>Editing 交付只读预期结果，任务持有至确认、丢弃或 Host</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.assets.confirmation",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        review [group="toolkit.assets",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">跨请求切片预览与评阅</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">renderSlice/review 固定同一 taskId 与<BR/>artifactId，从候选读取已校验内容，分别调用确定性切片预览与有来源的远端评阅工作流。预览和意见保持具名结果，不替换原始候选，不自动提交或制造另一个任务状态所有者。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.assets.review",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        contracts [group="toolkit.assets",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">具名任务输入与结果</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">submit/status/result/cancel/discard/renderSlice/review/confirm<BR/>各自使用具名输入和结果，以名义类和共同抽象根表达不同命令，以 instanceof<BR/>收窄；不使用语义联合或匿名对象联合。submit<BR/>携带明确能力与参数，renderSlice 携带<BR/>taskId、artifactId、结构化 slice 与尺寸案例，review</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.assets.contracts",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    subgraph cluster_asset_generation {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>工作流绑定与远端生成执行</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.asset_generation",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        entry [group="toolkit.asset_generation",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">生成与评阅执行入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">execute 接收 GenerationRequest 与 signal，返回按<BR/>artifactId/MIME/格式及字节流标识的<BR/>GenerationOutput；review<BR/>接收选定候选和评阅指令，经同一允许工作流执行视觉评阅，输出意见而不自动代替确认。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.asset_generation.entry",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        workflows [group="toolkit.asset_generation",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">能力白名单与模型绑定</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">图像生成/编辑、UI 贴图、视频/序列帧、音乐、音效及图生 3D<BR/>使用明确能力白名单；九宫格切片由 AssetProcessing<BR/>确定性处理，不作为远端生成能力。能力匹配有来源的<BR/>workflowId、节点参数与模型文件清单；模型库收藏与创建时间不超过六个月是使用条件。具体<BR/>graph、checkpoint 与远端节点未验证则报告缺口，不把旧标准模型 API</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.asset_generation.workflows",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        transport [group="toolkit.asset_generation",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">原生 ComfyUI 远端传输</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">原生 HTTP 上传→提交取得 promptId→history<BR/>等待完成→下载具名文件；请求与 promptId<BR/>绑定，取消停止本地等待并明确交付远端停止事实。没有经核实的任务级取消合同时不调用影响其他任务的全局<BR/>interrupt；不伪造服务端取消。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.asset_generation.transport",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    subgraph cluster_asset_processing {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>产物确定性校验与切片预览</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.asset_processing",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        inspection [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">结构化产物校验</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">图片、音频、视频和 3D 文件组质量要求使用具名名义类及共同抽象根，以<BR/>instanceof 收窄；按各自字段实际解码并校验。PNG<BR/>后缀不能证明透明，模型营销不能证明九宫格或可入库格式。失败交付实际诊断并阻止进入<BR/>ready 候选。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.asset_processing.inspection",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        slice [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">九宫格预览装配</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">选定 artifactId、原生 slicedBorderLB/RT 与<BR/>slicedRectLB/RT 四组向量和尺寸案例产生结构化<BR/>CanvasDocument；本次文档内引用绑定未入库候选图片字节，工程路径为<BR/>None，引用标识不作为工程 GUID。绘制交给 CPU renderer，输出具名<BR/>PNG，不改原候选、不写工程。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.asset_processing.slice",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    subgraph cluster_asset_candidates {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>候选存储与释放</B></FONT>>,
            likec4_depth=1,
            likec4_id="toolkit.asset_candidates",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        storage [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Scope 内的字节与产物索引</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">AssetCandidates 拥有候选文件 IO<BR/>和资源寿命；暂存入口消费生成流并返回任务与产物标识，读取入口以这些标识交付独立流供校验，关联入口接收同一产物的校验结果并交付<BR/>AssetCandidate。AssetCandidate 只携带<BR/>artifactId、格式、校验结果，不暴露内部绝对路径。失败的未完成产物释放；已就绪候选在确认成功、丢弃或<BR/>Host 关闭时释放。</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.asset_candidates.storage",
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">资产入库候选准备</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Editing.importAsset<BR/>输入选定的具名产物文件集合、目标工程相对路径及显式确认信息，读取目标目录及引用基准，按实际工程格式调用实体原语准备资源、GUID<BR/>和必要引用操作的统一<BR/>EntityChange。关联文件组以整体准备并提交，实际资源身份来自提交重读。新增资源不用视图<BR/>replace 代替；不直接写盘，commit 后由实体实际重读，Host 主动调用</FONT></TD></TR></TABLE>>,
            likec4_id="toolkit.editing.asset_import",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    scheduler -> contracts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">具名请求、状态与结果</FONT></TD></TR></TABLE>>,
        likec4_id="1u46t24",
        minlen=1,
        style=dashed,
        weight=3];
    confirmation -> contracts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">选定产物、相对目标和确认结果</FONT></TD></TR></TABLE>>,
        likec4_id=ckj1ok,
        minlen=1,
        style=dashed,
        weight=3];
    review -> contracts [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">选定候选、切片案例及评阅输入与输出</FONT></TD></TR></TABLE>>,
        likec4_id=ehtbpt,
        minlen=1,
        style=dashed,
        weight=3];
    contracts -> entry [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">提交输入绑定原子生成合同</FONT></TD></TR></TABLE>>,
        likec4_id="1gzyhf9",
        style=dashed];
    contracts -> inspection [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">质量要求绑定唯一产物校验合同</FONT></TD></TR></TABLE>>,
        likec4_id="13h53n6",
        minlen=1,
        style=dashed];
    contracts -> slice [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">切片结果绑定唯一处理入口</FONT></TD></TR></TABLE>>,
        likec4_id="1evk3jw",
        minlen=1,
        style=dashed];
    contracts -> storage [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">结果复用候选存储合同</FONT></TD></TR></TABLE>>,
        likec4_id=pf0448,
        minlen=1,
        style=dashed];
    contracts -> asset_import [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">确认输入绑定统一入库准备合同</FONT></TD></TR></TABLE>>,
        likec4_id=emolxi,
        minlen=1,
        style=dashed];
    entry -> workflows [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">选择明确能力和工作流</FONT></TD></TR></TABLE>>,
        likec4_id=gdbsgu,
        style=dashed,
        weight=3];
    entry -> transport [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">执行具名输入并读取实际结果</FONT></TD></TR></TABLE>>,
        likec4_id=x13st,
        style=dashed,
        weight=3];
    workflows -> transport [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">绑定后的原生 ComfyUI graph</FONT></TD></TR></TABLE>>,
        likec4_id="1f66hu1",
        style=dashed];
}
`;case`canvas_render`:return`digraph {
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
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">只读配置来源</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">提供统一只读 ConfigSource、ToolkitConfig<BR/>和资产凭据端口；PiConfigSource 在本模块解释官方显式输入，VS Code<BR/>的具体 WorkspaceConfiguration 适配由<BR/>frontend.plugin<BR/>承载。两种入口各自注入唯一来源，默认值由宿主原生声明，凭据按远端执行边界读取。</FONT></TD></TR></TABLE>>;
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
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>PI 官方扩展适配</B></FONT>>,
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
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">诊断业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按受控入口读取实体与同次分析，执行脚本和调用图 Lint 并交付诊断</FONT></TD></TR></TABLE>>;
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">提交与实际重读</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接受 Editing 的唯一 EntityChange<BR/>候选；在实体串行边界核对文件、目录和固定输入的完整读取基准，经 Schematics<BR/>提交实际文件，再重读实际结果更新文件派生快照并交付更新删除标识。写入中途失败仍重读实际文件，保留写入与重读的错误事实；成功交付实际结果供<BR/>Host 刷新。</FONT></TD></TR></TABLE>>,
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
    refresh_1 -> state [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">比较实际重读前后的逻辑实体事实</FONT></TD></TR></TABLE>>,
        likec4_id=fitk5c,
        style=dashed,
        weight=4];
    transaction -> state [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">提交收尾重读实际文件并更新快照或错误结果</FONT></TD></TR></TABLE>>,
        likec4_id="16nlpdl",
        minlen=1,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">诊断业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按受控入口读取实体与同次分析，执行脚本和调用图 Lint 并交付诊断</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">提交与实际重读</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">接受 Editing 的唯一 EntityChange<BR/>候选；在实体串行边界核对文件、目录和固定输入的完整读取基准，经 Schematics<BR/>提交实际文件，再重读实际结果更新文件派生快照并交付更新删除标识。写入中途失败仍重读实际文件，保留写入与重读的错误事实；成功交付实际结果供<BR/>Host 刷新。</FONT></TD></TR></TABLE>>,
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
    refresh -> state [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">比较实际重读前后的逻辑实体事实</FONT></TD></TR></TABLE>>,
        likec4_id=fitk5c,
        minlen=1,
        style=dashed];
    transaction -> state [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">提交收尾重读实际文件并更新快照或错误结果</FONT></TD></TR></TABLE>>,
        likec4_id="16nlpdl",
        minlen=1,
        style=dashed];
    files [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">第一层：文件管理与监听</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">持有唯一工程根并提供原始字节、实际元数据、目录枚举及四类文件变更原语；实体层唯一编排工程业务<BR/>IO。仅有一份工作区 Effect Cache 管理有界字节内容，键为含 revision<BR/>的 FileMetadata；Chokidar 提供实际变化目录批次；Host 在工作区<BR/>Scope 内装配并单一消费监听，文件层不解析实体或驱动上层业务。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.files",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Pi 官方扩展适配</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Pi 进程内加载扩展；会话开始创建 memory Host 与回环 HTTP<BR/>MCP，使用官方 registerMcpServer 消费唯一 MCP<BR/>工具合同。会话结束注销连接并释放 Host；文本、HTML/XML、PNG 和错误由官方<BR/>MCP 客户端交付。</FONT></TD></TR></TABLE>>,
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
    diagnostics [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">诊断业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按受控入口读取实体与同次分析，执行脚本和调用图 Lint 并交付诊断</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.diagnostics",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    language_tests -> diagnostics [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">注入真实诊断 Layer</FONT></TD></TR></TABLE>>,
        likec4_id=d4mr86,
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
    lint_test_support -> lint [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">构造纯检查输入</FONT></TD></TR></TABLE>>,
        likec4_id=qvfddf,
        style=dashed];
    analysis [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">纯符号表与调用图</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">基于实体快照、第一层 LocalAst<BR/>和显式平台语义生成零件方法符号表和调用图；平台输入由同一 SDK 文档提供，不消费第二层<BR/>Context 或转换依据</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.analysis",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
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
    assets [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">资产任务与确认业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">同一 Host Scope<BR/>拥有跨请求任务标识、pending→running→ready/failed/canceled<BR/>状态、有界调度及候选关联；ready 经成功入库或丢弃分别进入<BR/>confirmed/discarded，写入成功或部分写入失败后重读失败进入<BR/>reconciling，实际状态重建后核对身份与候选内容，或显式丢弃候选并保留写入事实。并发执行上限</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.assets",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    host -> assets [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id="1ifs6h",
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
    asset_candidates [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">候选存储与释放</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Host Scope<BR/>独占暂存目录；任务接受前接收上传输入流，排队任务从所属暂存读取，上传结束、取消或关闭时释放，输入不作为生成候选。生成产物流先形成未就绪暂存内容，校验通过后关联实际结果并交付就绪候选。拥有输入及产物身份到具名格式和存储内容的映射，以及产物校验结果；每次<BR/>read 交付新的字节流，Scope 关闭释放全部所属资源。IO<BR/>仅用于工程外暂存，不能调用 ProjectFiles 或实体提交。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.asset_candidates",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    host -> asset_candidates [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id=tl5egz,
        style=dashed];
    editing [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">编辑业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">读取视图原文或快速重构意图与完整基准，按输入反向转换或读取结构化语义，以 Change<BR/>Plan 形成统一 EntityChange/Schematics<BR/>候选，校验后经实体提交。提交后实体重读实际文件，由 Host 主动调用 Views。TS<BR/>编辑已接通原文与基准核对、反向转换、候选分析、提交及刷新。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.editing",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    host -> editing [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">WorkspaceServices.ts 装配编辑；Host.ts 提交业务命令</FONT></TD></TR></TABLE>>,
        likec4_id="1in91na",
        style=dashed];
    host -> diagnostics [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id=bed2am,
        style=dashed];
    asset_processing [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">产物确定性校验与切片预览</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">任务按已验证工作流输出绑定，将同一校验单元的具名产物及候选存储提供的独立字节流交给本服务；单文件与<BR/>3D 文件组均按明确要求校验，结果保留参与校验的产物身份。九宫格显式切片与尺寸案例转成<BR/>CanvasDocument，经唯一 CPU renderer<BR/>输出预览；不建立另一套九宫格绘制。VLM 意见与确定性校验分开，评阅意见不构成自动确认。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.asset_processing",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    host -> asset_processing [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id=msyr8u,
        style=dashed];
    host -> view_service [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id=lw4zwl,
        style=dashed];
    asset_generation [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工作流绑定与远端生成执行</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">消费注入的配置、凭据、有来源工作流、完整请求和取消信号，输出具名产物；不拥有跨请求任务状态、不读写工程、不启动本地推理或旧引擎子进程。唯一生成通道为<BR/>RunningHub 原生 ComfyUI；执行和模型错误直接暴露，不回退模型。</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.asset_generation",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    host -> asset_generation [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">真实产物字节输入</FONT></TD></TR></TABLE>>,
        likec4_id=rkldtv,
        style=dashed];
    host -> conversion [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id=ic57qq,
        style=dashed];
    host -> config [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">生成空壳接收明确公开参数和独立凭据端口</FONT></TD></TR></TABLE>>,
        likec4_id="1wfk4rk",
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
    assets -> asset_candidates [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">任务关联候选标识、读取确认内容并释放</FONT></TD></TR></TABLE>>,
        likec4_id="1pn4b5s",
        style=dashed];
    assets -> editing [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">明确确认准备候选并提交，返回实际资源身份</FONT></TD></TR></TABLE>>,
        likec4_id="1h29ub9",
        style=dashed];
    assets -> asset_processing [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">产物校验与明确切片预览</FONT></TD></TR></TABLE>>,
        likec4_id="1kzknfx",
        style=dashed];
    assets -> asset_generation [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">任务绑定原子生成与评阅，不转移调度所有权</FONT></TD></TR></TABLE>>,
        likec4_id="1tcl29s",
        style=dashed];
    language -> diagnostics [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">共享诊断服务和唯一结果类型</FONT></TD></TR></TABLE>>,
        likec4_id=yzkur0,
        style=dashed];
    language -> view_service [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">读取 TS 派生坐标</FONT></TD></TR></TABLE>>,
        likec4_id=p6203b,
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
    asset_candidates -> asset_processing [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">保存同一产物的确定性校验结果</FONT></TD></TR></TABLE>>,
        likec4_id="1kdctfr",
        style=dashed];
    asset_candidates -> asset_generation [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">暂存具名产物字节</FONT></TD></TR></TABLE>>,
        likec4_id="1t1ptbe",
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
    asset_processing -> asset_generation [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">只读原子执行交付的具名字节</FONT></TD></TR></TABLE>>,
        likec4_id=y3q1d3,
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
    lint -> analysis [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">分析结果</FONT></TD></TR></TABLE>>,
        likec4_id="824rqf",
        style=dashed];
    lint -> script [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id=tardui,
        style=dashed];
    asset_generation -> config [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14"><B>[...]</B></FONT></TD></TR></TABLE>>,
        likec4_id="1lb7iq1",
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">诊断业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">按受控入口读取实体与同次分析，执行脚本和调用图 Lint 并交付诊断</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.diagnostics",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    logic -> diagnostics [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">WorkspaceServices.ts 装配诊断与受控业务入口</FONT></TD></TR></TABLE>>,
        likec4_id="758sf2",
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">资产任务与确认业务</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">同一 Host Scope<BR/>拥有跨请求任务标识、pending→running→ready/failed/canceled<BR/>状态、有界调度及候选关联；ready 经成功入库或丢弃分别进入<BR/>confirmed/discarded，写入成功或部分写入失败后重读失败进入<BR/>reconciling，实际状态重建后核对身份与候选内容，或显式丢弃候选并保留写入事实。并发执行上限</FONT></TD></TR></TABLE>>,
        likec4_id="toolkit.assets",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    logic -> assets [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">同一 Workspace Layer 装配，Host 分发具名资产命令</FONT></TD></TR></TABLE>>,
        likec4_id="1utryw9",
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
    preview -> entities [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">预览只读实体资源</FONT></TD></TR></TABLE>>,
        likec4_id="1sllrx9",
        style=dashed,
        weight=3];
    assets -> editing [arrowhead=normal,
        label=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">明确确认准备候选并提交，返回实际资源身份</FONT></TD></TR></TABLE>>,
        likec4_id="1h29ub9",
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">标准语言服务接入</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">VS Code 通过标准 LSP 进程内连接接入同一 Host；connect 接收同一<BR/>Host<BR/>与标准客户端选项，接入层拥有标准消息连接和客户端生命周期，不接受外部进程启动或业务回调。Host<BR/>拥有查询，接入层不持有工程状态。</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">只读合同与配置计划</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">提供前端通信合同与同一目标的配置、端点和 Skill 范围计划；官方 CLI<BR/>拥有其配置写入，文件目标使用结构化编辑与原子写。新增 CLI<BR/>接入在写入前明确失败；不读取游戏工程实体或管理领域状态。</FONT></TD></TR></TABLE>>,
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
`;case`legacy`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=legacy,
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
    mcp [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">MCP 协议入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">冻结的 C# MCP 宿主入口参考；保留旧协议宿主的启动和调用边界。</FONT></TD></TR></TABLE>>,
        likec4_id="legacy.mcp",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    core [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">核心逻辑</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">组织旧核心参考文件的职责边界；旧文件只作格式与行为证据。</FONT></TD></TR></TABLE>>,
        likec4_id="legacy.core",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    mcp -> core [arrowhead=normal,
        likec4_id=pm7gv,
        minlen=1,
        style=dashed];
    host [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">VSCode Host 入口</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">冻结的 C# VS Code Host 入口参考；保留旧 stdin/stdout<BR/>命令及诊断推送协议的行为证据。</FONT></TD></TR></TABLE>>,
        likec4_id="legacy.host",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    host -> core [arrowhead=normal,
        likec4_id="1xjal5d",
        minlen=1,
        style=dashed];
}
`;case`legacy_core`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=legacy_core,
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
    composition [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">核心服务装配</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">冻结的 C# 核心门面与 ToolkitServices<BR/>服务装配参考；用于核对旧入口和服务组合方式。</FONT></TD></TR></TABLE>>,
        likec4_id="legacy.core.composition",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    analysis [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工程分析</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">冻结的 AST 解析服务、符号引用、调用图与脚本归属索引参考；用于核对游戏脚本分析语义。</FONT></TD></TR></TABLE>>,
        likec4_id="legacy.core.analysis",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    composition -> analysis [style=invis];
    bescript [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">BeScript 语法</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">冻结的 BeScript 词法、语法解析、AST 与文本序列化参考，包含 Canvas<BR/>内联标记的解析行为。</FONT></TD></TR></TABLE>>,
        likec4_id="legacy.core.bescript",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    analysis -> bescript [style=invis];
    canvas [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Canvas 数据</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">冻结的 Canvas 二进制、内联 Hjson 与 HTML<BR/>片段编解码参考；用于核对字段布局、内联参数和转义语义。</FONT></TD></TR></TABLE>>,
        likec4_id="legacy.core.canvas",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    bescript -> canvas [style=invis];
    infra [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">基础设施</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">冻结的日志、进程、配置、文件系统与文本工具参考；保留旧宿主的基础设施行为证据。</FONT></TD></TR></TABLE>>,
        likec4_id="legacy.core.infra",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    lint [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">游戏工程静态检查</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">冻结的 LintEngine 规则清单与 CallTargets<BR/>条件语义参考；用于核对既有静态检查条目的游戏语义。</FONT></TD></TR></TABLE>>,
        likec4_id="legacy.core.lint",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    infra -> lint [style=invis];
    persistence [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工程持久化</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">冻结的 ProjectModel、FileIO<BR/>与实体工具参考；用于核对工程目录、实体识别和文件持久化行为。</FONT></TD></TR></TABLE>>,
        likec4_id="legacy.core.persistence",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    lint -> persistence [style=invis];
    refactor [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">游戏逻辑重构</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">冻结的 Canvas<BR/>转换、文件移动、变量重命名、脚本仓库管理与一致性修复参考；用于核对既有重构输入及变更语义。</FONT></TD></TR></TABLE>>,
        likec4_id="legacy.core.refactor",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    persistence -> refactor [style=invis];
    sdk [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">平台 SDK</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">冻结的平台内置方法、事件、枚举与零件能力定义参考；用于核对结构化 SDK<BR/>文档的字段与平台语义。</FONT></TD></TR></TABLE>>,
        likec4_id="legacy.core.sdk",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    search [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工程检索</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">冻结的 GUID 引用、脚本文本与 UI 文本检索参考；用于核对请求、结果定位和限额语义。</FONT></TD></TR></TABLE>>,
        likec4_id="legacy.core.search",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    sdk -> search [style=invis];
    tsview [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">TS 视图</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">冻结的 DeviceTsView、仓库视图解析转换与写回参考；用于核对 BeScript<BR/>与 TS 视图的映射语义。</FONT></TD></TR></TABLE>>,
        likec4_id="legacy.core.tsview",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    search -> tsview [style=invis];
    worker [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">工作进程命令</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">冻结的工作进程命令入口参考；保留旧视图、Canvas、重构、检索和静态检查的命令边界。</FONT></TD></TR></TABLE>>,
        likec4_id="legacy.core.worker",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    tsview -> worker [style=invis];
    tests [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">核心回归</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">冻结的核心 TS 回归入口参考；与 cases 分别登记入口和历史 C# 回归及夹具。</FONT></TD></TR></TABLE>>,
        likec4_id="legacy.core.tests",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
}
`;default:throw Error(`Unknown viewId: `+e)}},t=e=>{switch(e){case`asset_review_flow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="4335pt" height="790pt"
 viewBox="0.00 0.00 4335.00 790.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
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
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1419.26,-470 922.37,-470 922.37,-290 1419.26,-290 1419.26,-470"/>
<text xml:space="preserve" text-anchor="start" x="1080.8" y="-401" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 组合根与受控入口</text>
<text xml:space="preserve" text-anchor="start" x="992.41" y="-378" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer</text>
<text xml:space="preserve" text-anchor="start" x="942.42" y="-360" font-family="Arial" font-size="15.00" fill="#bfdbfe">共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由</text>
<text xml:space="preserve" text-anchor="start" x="1053.29" y="-342" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 主动分派，工程状态经实体层读取。</text>
</g>
<!-- assets -->
<g id="node3" class="node">
<title>assets</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2329.37,-470 1729.96,-470 1729.96,-290 2329.37,-290 2329.37,-470"/>
<text xml:space="preserve" text-anchor="start" x="1954.65" y="-419" font-family="Arial" font-size="20.00" fill="#eff6ff">资产任务与确认业务</text>
<text xml:space="preserve" text-anchor="start" x="1976.31" y="-396" font-family="Arial" font-size="15.00" fill="#bfdbfe">同一 Host Scope</text>
<text xml:space="preserve" text-anchor="start" x="1832.06" y="-378" font-family="Arial" font-size="15.00" fill="#bfdbfe">拥有跨请求任务标识、pending→running→ready/failed/canceled</text>
<text xml:space="preserve" text-anchor="start" x="1852.54" y="-360" font-family="Arial" font-size="15.00" fill="#bfdbfe">状态、有界调度及候选关联；ready 经成功入库或丢弃分别进入</text>
<text xml:space="preserve" text-anchor="start" x="1843.36" y="-342" font-family="Arial" font-size="15.00" fill="#bfdbfe">confirmed/discarded，写入成功或部分写入失败后重读失败进入</text>
<text xml:space="preserve" text-anchor="start" x="1750.01" y="-324" font-family="Arial" font-size="15.00" fill="#bfdbfe">reconciling，实际状态重建后核对身份与候选内容，或显式丢弃候选并保留写入事实。并发执行上限</text>
</g>
<!-- asset_candidates -->
<g id="node4" class="node">
<title>asset_candidates</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4305.22,-760 2702.3,-760 2702.3,-580 4305.22,-580 4305.22,-760"/>
<text xml:space="preserve" text-anchor="start" x="3445.41" y="-700" font-family="Arial" font-size="20.00" fill="#eff6ff">候选存储与释放</text>
<text xml:space="preserve" text-anchor="start" x="3464.99" y="-677" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host Scope</text>
<text xml:space="preserve" text-anchor="start" x="2722.36" y="-659" font-family="Arial" font-size="15.00" fill="#bfdbfe">独占暂存目录；任务接受前接收上传输入流，排队任务从所属暂存读取，上传结束、取消或关闭时释放，输入不作为生成候选。生成产物流先形成未就绪暂存内容，校验通过后关联实际结果并交付就绪候选。拥有输入及产物身份到具名格式和存储内容的映射，以及产物校验结果；每次</text>
<text xml:space="preserve" text-anchor="start" x="3336.62" y="-641" font-family="Arial" font-size="15.00" fill="#bfdbfe">read 交付新的字节流，Scope 关闭释放全部所属资源。IO</text>
<text xml:space="preserve" text-anchor="start" x="3341.64" y="-623" font-family="Arial" font-size="15.00" fill="#bfdbfe">仅用于工程外暂存，不能调用 ProjectFiles 或实体提交。</text>
</g>
<!-- asset_processing -->
<g id="node5" class="node">
<title>asset_processing</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3830.13,-470 3177.39,-470 3177.39,-290 3830.13,-290 3830.13,-470"/>
<text xml:space="preserve" text-anchor="start" x="3403.74" y="-410" font-family="Arial" font-size="20.00" fill="#eff6ff">产物确定性校验与切片预览</text>
<text xml:space="preserve" text-anchor="start" x="3197.45" y="-387" font-family="Arial" font-size="15.00" fill="#bfdbfe">任务按已验证工作流输出绑定，将同一校验单元的具名产物及候选存储提供的独立字节流交给本服务；单文件与</text>
<text xml:space="preserve" text-anchor="start" x="3242.04" y="-369" font-family="Arial" font-size="15.00" fill="#bfdbfe">3D 文件组均按明确要求校验，结果保留参与校验的产物身份。九宫格显式切片与尺寸案例转成</text>
<text xml:space="preserve" text-anchor="start" x="3370.79" y="-351" font-family="Arial" font-size="15.00" fill="#bfdbfe">CanvasDocument，经唯一 CPU renderer</text>
<text xml:space="preserve" text-anchor="start" x="3236.21" y="-333" font-family="Arial" font-size="15.00" fill="#bfdbfe">输出预览；不建立另一套九宫格绘制。VLM 意见与确定性校验分开，评阅意见不构成自动确认。</text>
</g>
<!-- asset_generation -->
<g id="node6" class="node">
<title>asset_generation</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3986.41,-180 3021.11,-180 3021.11,0 3986.41,0 3986.41,-180"/>
<text xml:space="preserve" text-anchor="start" x="3403.74" y="-102" font-family="Arial" font-size="20.00" fill="#eff6ff">工作流绑定与远端生成执行</text>
<text xml:space="preserve" text-anchor="start" x="3041.17" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">消费注入的配置、凭据、有来源工作流、完整请求和取消信号，输出具名产物；不拥有跨请求任务状态、不读写工程、不启动本地推理或旧引擎子进程。唯一生成通道为</text>
<text xml:space="preserve" text-anchor="start" x="3297.45" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">RunningHub 原生 ComfyUI；执行和模型错误直接暴露，不回退模型。</text>
</g>
<!-- logic&#45;&gt;logic_1 -->
<g id="edge1" class="edge">
<title>logic&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M526.02,-380C647.36,-380 791.07,-380 911.9,-380"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="911.88,-382.63 919.38,-380 911.88,-377.38 911.88,-382.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="589.05,-383 589.05,-415.8 613.05,-415.8 613.05,-383 589.05,-383"/>
<text xml:space="preserve" text-anchor="start" x="597.16" y="-396.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="616.05,-383 616.05,-415.8 859.37,-415.8 859.37,-383 616.05,-383"/>
<text xml:space="preserve" text-anchor="start" x="619.05" y="-393.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">renderSlice/review：taskId 与 artifactId</text>
</g>
<!-- logic&#45;&gt;logic_1 -->
<g id="edge6" class="edge">
<title>logic&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M535.67,-320.48C552.66,-318 569.56,-315.87 586.05,-314.2 708.24,-301.84 740.24,-301.28 862.37,-314.2 882.05,-316.28 902.31,-319.09 922.61,-322.39"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="535.68,-317.83 528.65,-321.53 536.45,-323.02 535.68,-317.83"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="602.69,-317.2 602.69,-350 626.69,-350 626.69,-317.2 602.69,-317.2"/>
<text xml:space="preserve" text-anchor="start" x="610.8" y="-330.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="629.69,-317.2 629.69,-350 845.73,-350 845.73,-317.2 629.69,-317.2"/>
<text xml:space="preserve" text-anchor="start" x="632.69" y="-328" font-family="Arial" font-size="14.00" fill="#c9c9c9">交付具名预览或意见，由调用方明确确认</text>
</g>
<!-- logic_1&#45;&gt;assets -->
<g id="edge2" class="edge">
<title>logic_1&#45;&gt;assets</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1419.08,-380C1512.89,-380 1620.91,-380 1719.72,-380"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1719.65,-382.63 1727.15,-380 1719.65,-377.38 1719.65,-382.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1482.26,-383 1482.26,-415.8 1506.26,-415.8 1506.26,-383 1482.26,-383"/>
<text xml:space="preserve" text-anchor="start" x="1490.37" y="-396.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1509.26,-383 1509.26,-415.8 1666.96,-415.8 1666.96,-383 1509.26,-383"/>
<text xml:space="preserve" text-anchor="start" x="1512.26" y="-393.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">显式跨请求操作，不自动确认</text>
</g>
<!-- assets&#45;&gt;asset_candidates -->
<g id="edge3" class="edge">
<title>assets&#45;&gt;asset_candidates</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2329.04,-446.65C2445.34,-472.05 2579.88,-500.7 2702.3,-525 2792.35,-542.87 2888.29,-561.02 2981.31,-578.14"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2980.63,-580.69 2988.48,-579.46 2981.58,-575.53 2980.63,-580.69"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2464.33,-513.29 2464.33,-546.09 2488.33,-546.09 2488.33,-513.29 2464.33,-513.29"/>
<text xml:space="preserve" text-anchor="start" x="2472.44" y="-526.49" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2491.33,-513.29 2491.33,-546.09 2567.34,-546.09 2567.34,-513.29 2491.33,-513.29"/>
<text xml:space="preserve" text-anchor="start" x="2494.33" y="-524.09" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取同一候选</text>
</g>
<!-- assets&#45;&gt;asset_processing -->
<g id="edge4" class="edge">
<title>assets&#45;&gt;asset_processing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2329.01,-380C2571.94,-380 2914.79,-380 3167.24,-380"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3167.16,-382.63 3174.66,-380 3167.16,-377.38 3167.16,-382.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2392.37,-383 2392.37,-415.8 2416.37,-415.8 2416.37,-383 2392.37,-383"/>
<text xml:space="preserve" text-anchor="start" x="2400.48" y="-396.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2419.37,-383 2419.37,-415.8 2639.3,-415.8 2639.3,-383 2419.37,-383"/>
<text xml:space="preserve" text-anchor="start" x="2422.37" y="-393.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">结构化 slice 与尺寸案例生成 PNG 预览</text>
</g>
<!-- assets&#45;&gt;asset_generation -->
<g id="edge5" class="edge">
<title>assets&#45;&gt;asset_generation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2329.04,-313.35C2445.34,-287.95 2579.88,-259.3 2702.3,-235 2802.01,-215.21 2908.93,-195.09 3011.12,-176.38"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3011.43,-178.99 3018.34,-175.06 3010.49,-173.83 3011.43,-178.99"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2411.82,-299.43 2411.82,-332.23 2435.82,-332.23 2435.82,-299.43 2411.82,-299.43"/>
<text xml:space="preserve" text-anchor="start" x="2419.93" y="-312.63" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2438.82,-299.43 2438.82,-332.23 2619.85,-332.23 2619.85,-299.43 2438.82,-299.43"/>
<text xml:space="preserve" text-anchor="start" x="2441.82" y="-310.23" font-family="Arial" font-size="14.00" fill="#c9c9c9">有来源的工作流返回视觉评阅意见</text>
</g>
</g>
</svg>
`;case`asset_generation_flow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="5170pt" height="1044pt"
 viewBox="0.00 0.00 5170.00 1044.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1029.36)">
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
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1275.3,-642 778.4,-642 778.4,-462 1275.3,-462 1275.3,-642"/>
<text xml:space="preserve" text-anchor="start" x="936.83" y="-573" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 组合根与受控入口</text>
<text xml:space="preserve" text-anchor="start" x="848.45" y="-550" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer</text>
<text xml:space="preserve" text-anchor="start" x="798.46" y="-532" font-family="Arial" font-size="15.00" fill="#bfdbfe">共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由</text>
<text xml:space="preserve" text-anchor="start" x="909.33" y="-514" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 主动分派，工程状态经实体层读取。</text>
</g>
<!-- assets -->
<g id="node3" class="node">
<title>assets</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2243.57,-642 1644.16,-642 1644.16,-462 2243.57,-462 2243.57,-642"/>
<text xml:space="preserve" text-anchor="start" x="1868.85" y="-591" font-family="Arial" font-size="20.00" fill="#eff6ff">资产任务与确认业务</text>
<text xml:space="preserve" text-anchor="start" x="1890.51" y="-568" font-family="Arial" font-size="15.00" fill="#bfdbfe">同一 Host Scope</text>
<text xml:space="preserve" text-anchor="start" x="1746.26" y="-550" font-family="Arial" font-size="15.00" fill="#bfdbfe">拥有跨请求任务标识、pending→running→ready/failed/canceled</text>
<text xml:space="preserve" text-anchor="start" x="1766.74" y="-532" font-family="Arial" font-size="15.00" fill="#bfdbfe">状态、有界调度及候选关联；ready 经成功入库或丢弃分别进入</text>
<text xml:space="preserve" text-anchor="start" x="1757.56" y="-514" font-family="Arial" font-size="15.00" fill="#bfdbfe">confirmed/discarded，写入成功或部分写入失败后重读失败进入</text>
<text xml:space="preserve" text-anchor="start" x="1664.22" y="-496" font-family="Arial" font-size="15.00" fill="#bfdbfe">reconciling，实际状态重建后核对身份与候选内容，或显式丢弃候选并保留写入事实。并发执行上限</text>
</g>
<!-- asset_candidates -->
<g id="node4" class="node">
<title>asset_candidates</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4341.62,-873 2738.7,-873 2738.7,-693 4341.62,-693 4341.62,-873"/>
<text xml:space="preserve" text-anchor="start" x="3481.81" y="-813" font-family="Arial" font-size="20.00" fill="#eff6ff">候选存储与释放</text>
<text xml:space="preserve" text-anchor="start" x="3501.39" y="-790" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host Scope</text>
<text xml:space="preserve" text-anchor="start" x="2758.76" y="-772" font-family="Arial" font-size="15.00" fill="#bfdbfe">独占暂存目录；任务接受前接收上传输入流，排队任务从所属暂存读取，上传结束、取消或关闭时释放，输入不作为生成候选。生成产物流先形成未就绪暂存内容，校验通过后关联实际结果并交付就绪候选。拥有输入及产物身份到具名格式和存储内容的映射，以及产物校验结果；每次</text>
<text xml:space="preserve" text-anchor="start" x="3373.02" y="-754" font-family="Arial" font-size="15.00" fill="#bfdbfe">read 交付新的字节流，Scope 关闭释放全部所属资源。IO</text>
<text xml:space="preserve" text-anchor="start" x="3378.04" y="-736" font-family="Arial" font-size="15.00" fill="#bfdbfe">仅用于工程外暂存，不能调用 ProjectFiles 或实体提交。</text>
</g>
<!-- asset_generation -->
<g id="node5" class="node">
<title>asset_generation</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4022.81,-479 3057.51,-479 3057.51,-299 4022.81,-299 4022.81,-479"/>
<text xml:space="preserve" text-anchor="start" x="3440.14" y="-401" font-family="Arial" font-size="20.00" fill="#eff6ff">工作流绑定与远端生成执行</text>
<text xml:space="preserve" text-anchor="start" x="3077.57" y="-378" font-family="Arial" font-size="15.00" fill="#bfdbfe">消费注入的配置、凭据、有来源工作流、完整请求和取消信号，输出具名产物；不拥有跨请求任务状态、不读写工程、不启动本地推理或旧引擎子进程。唯一生成通道为</text>
<text xml:space="preserve" text-anchor="start" x="3333.85" y="-360" font-family="Arial" font-size="15.00" fill="#bfdbfe">RunningHub 原生 ComfyUI；执行和模型错误直接暴露，不回退模型。</text>
</g>
<!-- runninghub -->
<g id="node6" class="node">
<title>runninghub</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5140.32,-479 4671.78,-479 4671.78,-299 5140.32,-299 5140.32,-479"/>
<text xml:space="preserve" text-anchor="start" x="4769.88" y="-419" font-family="Arial" font-size="20.00" fill="#eff6ff">RunningHub 远端 ComfyUI 执行</text>
<text xml:space="preserve" text-anchor="start" x="4740.59" y="-396" font-family="Arial" font-size="15.00" fill="#bfdbfe">外部推理与计费边界。仅使用 /proxy 或 /proxy&#45;plus 原生</text>
<text xml:space="preserve" text-anchor="start" x="4738.49" y="-378" font-family="Arial" font-size="15.00" fill="#bfdbfe">ComfyUI：upload/image 上传、prompt 提交、history</text>
<text xml:space="preserve" text-anchor="start" x="4738.51" y="-360" font-family="Arial" font-size="15.00" fill="#bfdbfe">查询、view 下载；不使用代理 WS。模型库 resource/list</text>
<text xml:space="preserve" text-anchor="start" x="4691.83" y="-342" font-family="Arial" font-size="15.00" fill="#bfdbfe">仅用于已允许的只读清单查询，标准模型与 LLM API 生成通道不进入架构。</text>
</g>
<!-- asset_processing -->
<g id="node7" class="node">
<title>asset_processing</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3866.52,-180 3213.79,-180 3213.79,0 3866.52,0 3866.52,-180"/>
<text xml:space="preserve" text-anchor="start" x="3440.14" y="-120" font-family="Arial" font-size="20.00" fill="#eff6ff">产物确定性校验与切片预览</text>
<text xml:space="preserve" text-anchor="start" x="3233.85" y="-97" font-family="Arial" font-size="15.00" fill="#bfdbfe">任务按已验证工作流输出绑定，将同一校验单元的具名产物及候选存储提供的独立字节流交给本服务；单文件与</text>
<text xml:space="preserve" text-anchor="start" x="3278.44" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">3D 文件组均按明确要求校验，结果保留参与校验的产物身份。九宫格显式切片与尺寸案例转成</text>
<text xml:space="preserve" text-anchor="start" x="3407.19" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">CanvasDocument，经唯一 CPU renderer</text>
<text xml:space="preserve" text-anchor="start" x="3272.61" y="-43" font-family="Arial" font-size="15.00" fill="#bfdbfe">输出预览；不建立另一套九宫格绘制。VLM 意见与确定性校验分开，评阅意见不构成自动确认。</text>
</g>
<!-- logic&#45;&gt;logic_1 -->
<g id="edge1" class="edge">
<title>logic&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M525.94,-552C604.21,-552 689.95,-552 767.96,-552"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="767.9,-554.63 775.4,-552 767.9,-549.38 767.9,-554.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="589.05,-555 589.05,-587.8 613.05,-587.8 613.05,-555 589.05,-555"/>
<text xml:space="preserve" text-anchor="start" x="597.16" y="-568.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="616.05,-555 616.05,-587.8 715.4,-587.8 715.4,-555 616.05,-555"/>
<text xml:space="preserve" text-anchor="start" x="619.05" y="-565.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">提交具名生成请求</text>
</g>
<!-- logic_1&#45;&gt;assets -->
<g id="edge2" class="edge">
<title>logic_1&#45;&gt;assets</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1275.17,-552C1385.74,-552 1517.24,-552 1634.18,-552"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1633.84,-554.63 1641.34,-552 1633.84,-549.38 1633.84,-554.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1352.6,-555 1352.6,-587.8 1376.6,-587.8 1376.6,-555 1352.6,-555"/>
<text xml:space="preserve" text-anchor="start" x="1360.7" y="-568.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1379.6,-555 1379.6,-587.8 1566.86,-587.8 1566.86,-555 1379.6,-555"/>
<text xml:space="preserve" text-anchor="start" x="1382.6" y="-565.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">submit：接受前接收具名上传输入</text>
</g>
<!-- logic_1&#45;&gt;assets -->
<g id="edge11" class="edge">
<title>logic_1&#45;&gt;assets</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1275.05,-494.39C1295.35,-491.09 1315.62,-488.28 1335.3,-486.2 1445.29,-474.56 1474.01,-476.18 1584.16,-486.2 1600.63,-487.7 1617.48,-489.58 1634.45,-491.74"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1633.67,-494.29 1641.45,-492.65 1634.35,-489.08 1633.67,-494.29"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1338.3,-489.2 1338.3,-522 1369.87,-522 1369.87,-489.2 1338.3,-489.2"/>
<text xml:space="preserve" text-anchor="start" x="1346.3" y="-502.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">10</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1372.87,-489.2 1372.87,-522 1581.16,-522 1581.16,-489.2 1372.87,-489.2"/>
<text xml:space="preserve" text-anchor="start" x="1375.87" y="-500" font-family="Arial" font-size="14.00" fill="#c9c9c9">status/result：同 taskId 跨请求查询</text>
</g>
<!-- assets&#45;&gt;asset_candidates -->
<g id="edge3" class="edge">
<title>assets&#45;&gt;asset_candidates</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2005.27,-641.7C2068.31,-726.48 2175.72,-848.17 2303.57,-900 2621.36,-1028.82 3021.53,-952.27 3278.85,-875.9"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3279.37,-878.48 3285.8,-873.82 3277.86,-873.45 3279.37,-878.48"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2306.57,-971.71 2306.57,-1011.31 2330.57,-1011.31 2330.57,-971.71 2306.57,-971.71"/>
<text xml:space="preserve" text-anchor="start" x="2314.68" y="-988.31" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2333.57,-971.71 2333.57,-1011.31 2675.7,-1011.31 2675.7,-971.71 2333.57,-971.71"/>
<text xml:space="preserve" text-anchor="start" x="2336.57" y="-994.31" font-family="Arial" font-size="14.00" fill="#c9c9c9">暂存输入流；成功后建立 Host Scope 的 pending 任务并返回</text>
<text xml:space="preserve" text-anchor="start" x="2485.96" y="-977.51" font-family="Arial" font-size="14.00" fill="#c9c9c9">taskId</text>
</g>
<!-- assets&#45;&gt;asset_candidates -->
<g id="edge7" class="edge">
<title>assets&#45;&gt;asset_candidates</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2075.7,-641.93C2141.08,-681.74 2223.24,-724.38 2303.57,-746 2438.79,-782.38 2585.34,-802.63 2728.67,-812.59"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2728.3,-815.19 2735.96,-813.08 2728.65,-809.96 2728.3,-815.19"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2387.12,-810.91 2387.12,-843.71 2411.12,-843.71 2411.12,-810.91 2387.12,-810.91"/>
<text xml:space="preserve" text-anchor="start" x="2395.23" y="-824.11" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">6</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2414.12,-810.91 2414.12,-843.71 2595.15,-843.71 2595.15,-810.91 2414.12,-810.91"/>
<text xml:space="preserve" text-anchor="start" x="2417.12" y="-821.71" font-family="Arial" font-size="14.00" fill="#c9c9c9">单次消费产物流，暂存未就绪内容</text>
</g>
<!-- assets&#45;&gt;asset_candidates -->
<g id="edge8" class="edge">
<title>assets&#45;&gt;asset_candidates</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2243.34,-595.25C2430.42,-622.35 2678.75,-658.33 2907.94,-691.54"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2907.35,-694.11 2915.15,-692.59 2908.1,-688.91 2907.35,-694.11"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2422.13,-656.67 2422.13,-689.47 2446.13,-689.47 2446.13,-656.67 2422.13,-656.67"/>
<text xml:space="preserve" text-anchor="start" x="2430.23" y="-669.87" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">7</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2449.13,-656.67 2449.13,-689.47 2560.15,-689.47 2560.15,-656.67 2449.13,-656.67"/>
<text xml:space="preserve" text-anchor="start" x="2452.13" y="-667.47" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取暂存字节供校验</text>
</g>
<!-- assets&#45;&gt;asset_candidates -->
<g id="edge10" class="edge">
<title>assets&#45;&gt;asset_candidates</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2243.34,-543.23C2263.72,-542.82 2283.95,-542.47 2303.57,-542.2 2470.28,-539.92 2513.53,-519.52 2678.7,-542.2 2884.11,-570.4 3109.57,-634.79 3278.17,-689.9"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3277.1,-692.31 3285.04,-692.15 3278.73,-687.32 3277.1,-692.31"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2320.99,-545.2 2320.99,-578 2344.99,-578 2344.99,-545.2 2320.99,-545.2"/>
<text xml:space="preserve" text-anchor="start" x="2329.09" y="-558.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">9</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2347.99,-545.2 2347.99,-578 2661.28,-578 2661.28,-545.2 2347.99,-545.2"/>
<text xml:space="preserve" text-anchor="start" x="2350.99" y="-556" font-family="Arial" font-size="14.00" fill="#c9c9c9">将带产物身份的成功校验结果关联到同组候选，进入 ready</text>
</g>
<!-- assets&#45;&gt;asset_generation -->
<g id="edge4" class="edge">
<title>assets&#45;&gt;asset_generation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2090.15,-462.03C2153.27,-428 2229.59,-393.35 2303.57,-376.2 2544.37,-320.37 2818.71,-317.39 3047.63,-330.99"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3047.14,-333.59 3054.78,-331.43 3047.46,-328.35 3047.14,-333.59"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2404.62,-379.2 2404.62,-412 2428.62,-412 2428.62,-379.2 2404.62,-379.2"/>
<text xml:space="preserve" text-anchor="start" x="2412.73" y="-392.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2431.62,-379.2 2431.62,-412 2577.65,-412 2577.65,-379.2 2431.62,-379.2"/>
<text xml:space="preserve" text-anchor="start" x="2434.62" y="-390" font-family="Arial" font-size="14.00" fill="#c9c9c9">工作流绑定与原子远端执行</text>
</g>
<!-- assets&#45;&gt;asset_generation -->
<g id="edge6" class="edge">
<title>assets&#45;&gt;asset_generation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2029.69,-454.81C2096.3,-386.35 2195.6,-300.36 2303.57,-262.2 2441.57,-213.42 2780.65,-252.03 3068.75,-299.06"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2027.96,-452.82 2024.64,-460.04 2031.74,-456.47 2027.96,-452.82"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2404.62,-265.2 2404.62,-298 2428.62,-298 2428.62,-265.2 2404.62,-265.2"/>
<text xml:space="preserve" text-anchor="start" x="2412.73" y="-278.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2431.62,-265.2 2431.62,-298 2577.65,-298 2577.65,-265.2 2431.62,-265.2"/>
<text xml:space="preserve" text-anchor="start" x="2434.62" y="-276" font-family="Arial" font-size="14.00" fill="#c9c9c9">具名产物字节流与执行事实</text>
</g>
<!-- assets&#45;&gt;asset_processing -->
<g id="edge9" class="edge">
<title>assets&#45;&gt;asset_processing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2000.52,-462.24C2062.22,-371.71 2170.78,-236.66 2303.57,-174.2 2586.04,-41.33 2945.53,-32.09 3203.82,-48.98"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3203.44,-51.59 3211.1,-49.47 3203.79,-46.35 3203.44,-51.59"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2340.44,-177.2 2340.44,-210 2364.44,-210 2364.44,-177.2 2340.44,-177.2"/>
<text xml:space="preserve" text-anchor="start" x="2348.55" y="-190.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">8</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2367.44,-177.2 2367.44,-210 2641.83,-210 2641.83,-177.2 2367.44,-177.2"/>
<text xml:space="preserve" text-anchor="start" x="2370.44" y="-188" font-family="Arial" font-size="14.00" fill="#c9c9c9">按工作流输出绑定交付单文件或同组文件及明确要求</text>
</g>
<!-- asset_generation&#45;&gt;runninghub -->
<g id="edge5" class="edge">
<title>asset_generation&#45;&gt;runninghub</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4022.49,-389C4238.64,-389 4484.3,-389 4661.45,-389"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4661.43,-391.63 4668.93,-389 4661.43,-386.38 4661.43,-391.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4404.62,-392 4404.62,-424.8 4428.62,-424.8 4428.62,-392 4404.62,-392"/>
<text xml:space="preserve" text-anchor="start" x="4412.72" y="-405.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4431.62,-392 4431.62,-424.8 4608.78,-424.8 4608.78,-392 4431.62,-392"/>
<text xml:space="preserve" text-anchor="start" x="4434.62" y="-402.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">上传、prompt、history、view</text>
</g>
</g>
</svg>
`;case`asset_confirmation_flow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="5693pt" height="740pt"
 viewBox="0.00 0.00 5693.00 740.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 725.05)">
<!-- logic -->
<g id="node1" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="526.05,-334 0,-334 0,-154 526.05,-154 526.05,-334"/>
<text xml:space="preserve" text-anchor="start" x="173.02" y="-265" font-family="Arial" font-size="20.00" fill="#eff6ff">工具合同与 HTTP 接入</text>
<text xml:space="preserve" text-anchor="start" x="95.07" y="-242" font-family="Arial" font-size="15.00" fill="#bfdbfe">实现 HTTP 工具合同；请求生命周期受 Host 控制。patch</text>
<text xml:space="preserve" text-anchor="start" x="45.48" y="-224" font-family="Arial" font-size="15.00" fill="#bfdbfe">匹配只在单次请求内消费原视图文本与顺序编辑，输出完整更新文本后经 Host</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-206" font-family="Arial" font-size="15.00" fill="#bfdbfe">准备候选，不读取或写入工程，不拥有分析、缓存或提交。stdio 原型不属于现役架构。</text>
</g>
<!-- logic_1 -->
<g id="node2" class="node">
<title>logic_1</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1481.24,-334 984.35,-334 984.35,-154 1481.24,-154 1481.24,-334"/>
<text xml:space="preserve" text-anchor="start" x="1142.78" y="-265" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 组合根与受控入口</text>
<text xml:space="preserve" text-anchor="start" x="1054.39" y="-242" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer</text>
<text xml:space="preserve" text-anchor="start" x="1004.4" y="-224" font-family="Arial" font-size="15.00" fill="#bfdbfe">共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由</text>
<text xml:space="preserve" text-anchor="start" x="1115.27" y="-206" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 主动分派，工程状态经实体层读取。</text>
</g>
<!-- assets -->
<g id="node3" class="node">
<title>assets</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2601.98,-479 2002.57,-479 2002.57,-299 2601.98,-299 2601.98,-479"/>
<text xml:space="preserve" text-anchor="start" x="2227.26" y="-428" font-family="Arial" font-size="20.00" fill="#eff6ff">资产任务与确认业务</text>
<text xml:space="preserve" text-anchor="start" x="2248.92" y="-405" font-family="Arial" font-size="15.00" fill="#bfdbfe">同一 Host Scope</text>
<text xml:space="preserve" text-anchor="start" x="2104.67" y="-387" font-family="Arial" font-size="15.00" fill="#bfdbfe">拥有跨请求任务标识、pending→running→ready/failed/canceled</text>
<text xml:space="preserve" text-anchor="start" x="2125.15" y="-369" font-family="Arial" font-size="15.00" fill="#bfdbfe">状态、有界调度及候选关联；ready 经成功入库或丢弃分别进入</text>
<text xml:space="preserve" text-anchor="start" x="2115.97" y="-351" font-family="Arial" font-size="15.00" fill="#bfdbfe">confirmed/discarded，写入成功或部分写入失败后重读失败进入</text>
<text xml:space="preserve" text-anchor="start" x="2022.63" y="-333" font-family="Arial" font-size="15.00" fill="#bfdbfe">reconciling，实际状态重建后核对身份与候选内容，或显式丢弃候选并保留写入事实。并发执行上限</text>
</g>
<!-- asset_candidates -->
<g id="node4" class="node">
<title>asset_candidates</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4712.46,-710 3109.54,-710 3109.54,-530 4712.46,-530 4712.46,-710"/>
<text xml:space="preserve" text-anchor="start" x="3852.65" y="-650" font-family="Arial" font-size="20.00" fill="#eff6ff">候选存储与释放</text>
<text xml:space="preserve" text-anchor="start" x="3872.23" y="-627" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host Scope</text>
<text xml:space="preserve" text-anchor="start" x="3129.6" y="-609" font-family="Arial" font-size="15.00" fill="#bfdbfe">独占暂存目录；任务接受前接收上传输入流，排队任务从所属暂存读取，上传结束、取消或关闭时释放，输入不作为生成候选。生成产物流先形成未就绪暂存内容，校验通过后关联实际结果并交付就绪候选。拥有输入及产物身份到具名格式和存储内容的映射，以及产物校验结果；每次</text>
<text xml:space="preserve" text-anchor="start" x="3743.86" y="-591" font-family="Arial" font-size="15.00" fill="#bfdbfe">read 交付新的字节流，Scope 关闭释放全部所属资源。IO</text>
<text xml:space="preserve" text-anchor="start" x="3748.88" y="-573" font-family="Arial" font-size="15.00" fill="#bfdbfe">仅用于工程外暂存，不能调用 ProjectFiles 或实体提交。</text>
</g>
<!-- editing -->
<g id="node5" class="node">
<title>editing</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4184.46,-325 3637.54,-325 3637.54,-145 4184.46,-145 4184.46,-325"/>
<text xml:space="preserve" text-anchor="start" x="3877.66" y="-265" font-family="Arial" font-size="20.00" fill="#eff6ff">编辑业务</text>
<text xml:space="preserve" text-anchor="start" x="3657.6" y="-242" font-family="Arial" font-size="15.00" fill="#bfdbfe">读取视图原文或快速重构意图与完整基准，按输入反向转换或读取结构化语义，以 Change</text>
<text xml:space="preserve" text-anchor="start" x="3780.94" y="-224" font-family="Arial" font-size="15.00" fill="#bfdbfe">Plan 形成统一 EntityChange/Schematics</text>
<text xml:space="preserve" text-anchor="start" x="3672.2" y="-206" font-family="Arial" font-size="15.00" fill="#bfdbfe">候选，校验后经实体提交。提交后实体重读实际文件，由 Host 主动调用 Views。TS</text>
<text xml:space="preserve" text-anchor="start" x="3729.71" y="-188" font-family="Arial" font-size="15.00" fill="#bfdbfe">编辑已接通原文与基准核对、反向转换、候选分析、提交及刷新。</text>
</g>
<!-- entities -->
<g id="node6" class="node">
<title>entities</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5662.87,-325 5112.61,-325 5112.61,-145 5662.87,-145 5662.87,-325"/>
<text xml:space="preserve" text-anchor="start" x="5321.06" y="-274" font-family="Arial" font-size="20.00" fill="#eff6ff">第二层：工程实体</text>
<text xml:space="preserve" text-anchor="start" x="5192.71" y="-251" font-family="Arial" font-size="15.00" fill="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID</text>
<text xml:space="preserve" text-anchor="start" x="5182.7" y="-233" font-family="Arial" font-size="15.00" fill="#bfdbfe">和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity</text>
<text xml:space="preserve" text-anchor="start" x="5132.67" y="-215" font-family="Arial" font-size="15.00" fill="#bfdbfe">是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity</text>
<text xml:space="preserve" text-anchor="start" x="5252.3" y="-197" font-family="Arial" font-size="15.00" fill="#bfdbfe">与 ToolkitEntity 直接继承，TS/HTML 视图经</text>
<text xml:space="preserve" text-anchor="start" x="5346.89" y="-179" font-family="Arial" font-size="15.00" fill="#bfdbfe">ToolkitEntity</text>
</g>
<!-- view_service -->
<g id="node7" class="node">
<title>view_service</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2552.39,-180 2052.17,-180 2052.17,0 2552.39,0 2552.39,-180"/>
<text xml:space="preserve" text-anchor="start" x="2210.59" y="-120" font-family="Arial" font-size="20.00" fill="#eff6ff">第三层：视图关联与交付</text>
<text xml:space="preserve" text-anchor="start" x="2072.22" y="-97" font-family="Arial" font-size="15.00" fill="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context</text>
<text xml:space="preserve" text-anchor="start" x="2137.66" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">与基准，经共享转换交付视图。files 在启动时对照已有 TS</text>
<text xml:space="preserve" text-anchor="start" x="2087.66" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory</text>
<text xml:space="preserve" text-anchor="start" x="2152.25" y="-43" font-family="Arial" font-size="15.00" fill="#bfdbfe">按需读取。缓存归转换服务，源数据与派生数据隔离。</text>
</g>
<!-- logic&#45;&gt;logic_1 -->
<g id="edge1" class="edge">
<title>logic&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M525.92,-244C665.18,-244 835.76,-244 974.34,-244"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="974.16,-246.63 981.66,-244 974.16,-241.38 974.16,-246.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="641.06,-247 641.06,-286.6 665.06,-286.6 665.06,-247 641.06,-247"/>
<text xml:space="preserve" text-anchor="start" x="649.17" y="-263.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="668.06,-247 668.06,-286.6 869.34,-286.6 869.34,-247 668.06,-247"/>
<text xml:space="preserve" text-anchor="start" x="671.06" y="-269.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">confirm：taskId、artifactId、目标</text>
<text xml:space="preserve" text-anchor="start" x="729.01" y="-252.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">RelativePath</text>
</g>
<!-- logic&#45;&gt;logic_1 -->
<g id="edge14" class="edge">
<title>logic&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M535.67,-184.48C552.66,-182 569.56,-179.87 586.05,-178.2 735.64,-163.07 774.83,-162.38 924.35,-178.2 944.03,-180.28 964.29,-183.09 984.59,-186.39"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="535.68,-181.83 528.65,-185.53 536.45,-187.02 535.68,-181.83"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="589.05,-181.2 589.05,-214 620.62,-214 620.62,-181.2 589.05,-181.2"/>
<text xml:space="preserve" text-anchor="start" x="597.05" y="-194.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">13</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="623.62,-181.2 623.62,-214 921.35,-214 921.35,-181.2 623.62,-181.2"/>
<text xml:space="preserve" text-anchor="start" x="626.62" y="-192" font-family="Arial" font-size="14.00" fill="#c9c9c9">交付实际资源身份及阶段错误；刷新失败保留已提交事实</text>
</g>
<!-- logic_1&#45;&gt;assets -->
<g id="edge2" class="edge">
<title>logic_1&#45;&gt;assets</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1481.04,-277.58C1633.36,-298.27 1829.92,-324.97 1992.43,-347.05"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1991.81,-349.61 1999.59,-348.02 1992.51,-344.41 1991.81,-349.61"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1661.23,-340.96 1661.23,-373.76 1685.23,-373.76 1685.23,-340.96 1661.23,-340.96"/>
<text xml:space="preserve" text-anchor="start" x="1669.33" y="-354.16" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1688.23,-340.96 1688.23,-373.76 1822.59,-373.76 1822.59,-340.96 1688.23,-340.96"/>
<text xml:space="preserve" text-anchor="start" x="1691.23" y="-351.76" font-family="Arial" font-size="14.00" fill="#c9c9c9">固定选定产物与确认信息</text>
</g>
<!-- logic_1&#45;&gt;assets -->
<g id="edge12" class="edge">
<title>logic_1&#45;&gt;assets</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1491.12,-205.14C1626.91,-192.28 1795.43,-188.48 1942.57,-221.2 2013.04,-236.87 2086.05,-267.91 2147.66,-299.08"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1491.21,-202.49 1484,-205.83 1491.71,-207.72 1491.21,-202.49"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1544.24,-224.2 1544.24,-257 1575.81,-257 1575.81,-224.2 1544.24,-224.2"/>
<text xml:space="preserve" text-anchor="start" x="1552.24" y="-237.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">11</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1578.81,-224.2 1578.81,-257 1939.57,-257 1939.57,-224.2 1578.81,-224.2"/>
<text xml:space="preserve" text-anchor="start" x="1581.81" y="-235" font-family="Arial" font-size="14.00" fill="#c9c9c9">分别交付写入与重读结果，重读失败时进入 reconciling 并保留候选</text>
</g>
<!-- logic_1&#45;&gt;view_service -->
<g id="edge13" class="edge">
<title>logic_1&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1452.28,-154.05C1481.79,-144.6 1511.98,-136.24 1541.24,-130.2 1705.69,-96.24 1894.16,-86.09 2042.28,-84.48"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2041.92,-87.1 2049.4,-84.41 2041.87,-81.85 2041.92,-87.1"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1599.1,-133.2 1599.1,-166 1630.67,-166 1630.67,-133.2 1599.1,-133.2"/>
<text xml:space="preserve" text-anchor="start" x="1607.1" y="-146.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">12</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1633.67,-133.2 1633.67,-166 1884.72,-166 1884.72,-133.2 1633.67,-133.2"/>
<text xml:space="preserve" text-anchor="start" x="1636.67" y="-144" font-family="Arial" font-size="14.00" fill="#c9c9c9">重读成功时使用同次实际变化主动刷新派生视图</text>
</g>
<!-- assets&#45;&gt;asset_candidates -->
<g id="edge3" class="edge">
<title>assets&#45;&gt;asset_candidates</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2434.11,-478.94C2499.49,-518.75 2581.65,-561.4 2661.98,-583 2801.13,-620.42 2952.16,-640.9 3099.52,-650.72"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3099,-653.31 3106.65,-651.18 3099.34,-648.08 3099,-653.31"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2740.08,-648.45 2740.08,-681.25 2764.08,-681.25 2764.08,-648.45 2740.08,-648.45"/>
<text xml:space="preserve" text-anchor="start" x="2748.18" y="-661.65" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2767.08,-648.45 2767.08,-681.25 2971.45,-681.25 2971.45,-648.45 2767.08,-648.45"/>
<text xml:space="preserve" text-anchor="start" x="2770.08" y="-659.25" font-family="Arial" font-size="14.00" fill="#c9c9c9">按校验结果读取所选产物及其关联文件</text>
</g>
<!-- assets&#45;&gt;asset_candidates -->
<g id="edge11" class="edge">
<title>assets&#45;&gt;asset_candidates</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2601.72,-431.91C2790.52,-459.05 3041.88,-495.19 3273.79,-528.53"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3273.33,-531.12 3281.12,-529.59 3274.07,-525.92 3273.33,-531.12"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2765.46,-493.67 2765.46,-526.47 2797.03,-526.47 2797.03,-493.67 2765.46,-493.67"/>
<text xml:space="preserve" text-anchor="start" x="2773.46" y="-506.87" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">10</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2800.03,-493.67 2800.03,-526.47 2946.06,-526.47 2946.06,-493.67 2800.03,-493.67"/>
<text xml:space="preserve" text-anchor="start" x="2803.03" y="-504.47" font-family="Arial" font-size="14.00" fill="#c9c9c9">提交与重读成功后释放候选</text>
</g>
<!-- assets&#45;&gt;editing -->
<g id="edge4" class="edge">
<title>assets&#45;&gt;editing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2601.72,-360.39C2895.12,-332.27 3339.61,-289.67 3627.41,-262.09"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3627.35,-264.73 3634.57,-261.4 3626.85,-259.5 3627.35,-264.73"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2664.98,-354.78 2664.98,-387.58 2688.98,-387.58 2688.98,-354.78 2664.98,-354.78"/>
<text xml:space="preserve" text-anchor="start" x="2673.09" y="-367.98" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2691.98,-354.78 2691.98,-387.58 3046.54,-387.58 3046.54,-354.78 2691.98,-354.78"/>
<text xml:space="preserve" text-anchor="start" x="2694.98" y="-365.58" font-family="Arial" font-size="14.00" fill="#c9c9c9">importAsset：具名文件与目标准备统一 EntityChange，零写盘</text>
</g>
<!-- assets&#45;&gt;editing -->
<g id="edge6" class="edge">
<title>assets&#45;&gt;editing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2508.01,-299.02C2557.5,-281.1 2610.88,-264.85 2661.98,-255.2 2989,-193.46 3372.79,-198.53 3627.56,-212.46"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3627.04,-215.06 3634.68,-212.86 3627.33,-209.82 3627.04,-215.06"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2699.23,-258.2 2699.23,-291 2723.23,-291 2723.23,-258.2 2699.23,-258.2"/>
<text xml:space="preserve" text-anchor="start" x="2707.34" y="-271.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2726.23,-258.2 2726.23,-291 3012.29,-291 3012.29,-258.2 2726.23,-258.2"/>
<text xml:space="preserve" text-anchor="start" x="2729.23" y="-269" font-family="Arial" font-size="14.00" fill="#c9c9c9">取得本次候选的只读预期结果，用于重读失败后的核对</text>
</g>
<!-- assets&#45;&gt;editing -->
<g id="edge8" class="edge">
<title>assets&#45;&gt;editing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2511.81,-299.01C2543.82,-280.38 2575.11,-259 2601.98,-235 2637.79,-203.03 2619.65,-167.83 2661.98,-145.2 2974.35,21.77 3395.07,-60.38 3659.42,-142.04"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3658.32,-144.45 3666.26,-144.17 3659.88,-139.44 3658.32,-144.45"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2775.87,-148.2 2775.87,-181 2799.87,-181 2799.87,-148.2 2775.87,-148.2"/>
<text xml:space="preserve" text-anchor="start" x="2783.97" y="-161.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">7</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2802.87,-148.2 2802.87,-181 2935.66,-181 2935.66,-148.2 2802.87,-148.2"/>
<text xml:space="preserve" text-anchor="start" x="2805.87" y="-159" font-family="Arial" font-size="14.00" fill="#c9c9c9">commit：明确提交候选</text>
</g>
<!-- editing&#45;&gt;entities -->
<g id="edge5" class="edge">
<title>editing&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4184.45,-304.13C4416.39,-353.16 4757.87,-402.11 5052.61,-352 5085.7,-346.37 5119.88,-337.82 5153.17,-327.85"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5153.7,-330.44 5160.11,-325.74 5152.17,-325.42 5153.7,-330.44"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4775.46,-376.01 4775.46,-408.81 4799.46,-408.81 4799.46,-376.01 4775.46,-376.01"/>
<text xml:space="preserve" text-anchor="start" x="4783.57" y="-389.21" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4802.46,-376.01 4802.46,-408.81 5049.61,-408.81 5049.61,-376.01 4802.46,-376.01"/>
<text xml:space="preserve" text-anchor="start" x="4805.46" y="-386.81" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取目标与引用基准，构造资源及 GUID 操作</text>
</g>
<!-- editing&#45;&gt;entities -->
<g id="edge7" class="edge">
<title>editing&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4184.21,-235C4445.2,-235 4837.6,-235 5102.53,-235"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5102.16,-237.63 5109.66,-235 5102.16,-232.38 5102.16,-237.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4785.18,-238 4785.18,-270.8 4809.18,-270.8 4809.18,-238 4785.18,-238"/>
<text xml:space="preserve" text-anchor="start" x="4793.29" y="-251.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">6</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4812.18,-238 4812.18,-270.8 5039.89,-270.8 5039.89,-238 4812.18,-238"/>
<text xml:space="preserve" text-anchor="start" x="4815.18" y="-248.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">从同一候选取得文件、目录动作与预期内容</text>
</g>
<!-- editing&#45;&gt;entities -->
<g id="edge9" class="edge">
<title>editing&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4184.41,-195.64C4415.79,-167.87 4756.49,-140.32 5052.61,-169.2 5069.09,-170.81 5085.96,-172.85 5102.94,-175.21"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5102.16,-177.75 5109.95,-176.21 5102.9,-172.56 5102.16,-177.75"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4826.02,-172.2 4826.02,-205 4850.02,-205 4850.02,-172.2 4826.02,-172.2"/>
<text xml:space="preserve" text-anchor="start" x="4834.13" y="-185.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">8</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4853.02,-172.2 4853.02,-205 4999.05,-205 4999.05,-172.2 4853.02,-172.2"/>
<text xml:space="preserve" text-anchor="start" x="4856.02" y="-183" font-family="Arial" font-size="14.00" fill="#c9c9c9">校验基准、提交并实际重读</text>
</g>
<!-- editing&#45;&gt;entities -->
<g id="edge10" class="edge">
<title>editing&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4194.39,-148.2C4426.44,-89.11 4762.93,-31.51 5052.61,-91.2 5107.2,-102.45 5163.85,-123.03 5214.67,-145.17"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4194,-145.59 4187.38,-150 4195.3,-150.68 4194,-145.59"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4808.52,-94.2 4808.52,-127 4832.52,-127 4832.52,-94.2 4808.52,-94.2"/>
<text xml:space="preserve" text-anchor="start" x="4816.62" y="-107.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">9</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4835.52,-94.2 4835.52,-127 5016.55,-127 5016.55,-94.2 4835.52,-94.2"/>
<text xml:space="preserve" text-anchor="start" x="4838.52" y="-105" font-family="Arial" font-size="14.00" fill="#c9c9c9">交付同次实际重读结果与读取基准</text>
</g>
</g>
</svg>
`;case`asset_cancel_flow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3429pt" height="500pt"
 viewBox="0.00 0.00 3429.00 500.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 485.05)">
<!-- logic -->
<g id="node1" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="496.89,-325 0,-325 0,-145 496.89,-145 496.89,-325"/>
<text xml:space="preserve" text-anchor="start" x="158.43" y="-256" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 组合根与受控入口</text>
<text xml:space="preserve" text-anchor="start" x="70.04" y="-233" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-215" font-family="Arial" font-size="15.00" fill="#bfdbfe">共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由</text>
<text xml:space="preserve" text-anchor="start" x="130.92" y="-197" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 主动分派，工程状态经实体层读取。</text>
</g>
<!-- assets -->
<g id="node2" class="node">
<title>assets</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1462.28,-325 862.87,-325 862.87,-145 1462.28,-145 1462.28,-325"/>
<text xml:space="preserve" text-anchor="start" x="1087.56" y="-274" font-family="Arial" font-size="20.00" fill="#eff6ff">资产任务与确认业务</text>
<text xml:space="preserve" text-anchor="start" x="1109.22" y="-251" font-family="Arial" font-size="15.00" fill="#bfdbfe">同一 Host Scope</text>
<text xml:space="preserve" text-anchor="start" x="964.97" y="-233" font-family="Arial" font-size="15.00" fill="#bfdbfe">拥有跨请求任务标识、pending→running→ready/failed/canceled</text>
<text xml:space="preserve" text-anchor="start" x="985.45" y="-215" font-family="Arial" font-size="15.00" fill="#bfdbfe">状态、有界调度及候选关联；ready 经成功入库或丢弃分别进入</text>
<text xml:space="preserve" text-anchor="start" x="976.27" y="-197" font-family="Arial" font-size="15.00" fill="#bfdbfe">confirmed/discarded，写入成功或部分写入失败后重读失败进入</text>
<text xml:space="preserve" text-anchor="start" x="882.93" y="-179" font-family="Arial" font-size="15.00" fill="#bfdbfe">reconciling，实际状态重建后核对身份与候选内容，或显式丢弃候选并保留写入事实。并发执行上限</text>
</g>
<!-- asset_generation -->
<g id="node3" class="node">
<title>asset_generation</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3080.42,-470 2115.13,-470 2115.13,-290 3080.42,-290 3080.42,-470"/>
<text xml:space="preserve" text-anchor="start" x="2497.76" y="-392" font-family="Arial" font-size="20.00" fill="#eff6ff">工作流绑定与远端生成执行</text>
<text xml:space="preserve" text-anchor="start" x="2135.19" y="-369" font-family="Arial" font-size="15.00" fill="#bfdbfe">消费注入的配置、凭据、有来源工作流、完整请求和取消信号，输出具名产物；不拥有跨请求任务状态、不读写工程、不启动本地推理或旧引擎子进程。唯一生成通道为</text>
<text xml:space="preserve" text-anchor="start" x="2391.47" y="-351" font-family="Arial" font-size="15.00" fill="#bfdbfe">RunningHub 原生 ComfyUI；执行和模型错误直接暴露，不回退模型。</text>
</g>
<!-- asset_candidates -->
<g id="node4" class="node">
<title>asset_candidates</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3399.24,-180 1796.32,-180 1796.32,0 3399.24,0 3399.24,-180"/>
<text xml:space="preserve" text-anchor="start" x="2539.43" y="-120" font-family="Arial" font-size="20.00" fill="#eff6ff">候选存储与释放</text>
<text xml:space="preserve" text-anchor="start" x="2559.01" y="-97" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host Scope</text>
<text xml:space="preserve" text-anchor="start" x="1816.37" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">独占暂存目录；任务接受前接收上传输入流，排队任务从所属暂存读取，上传结束、取消或关闭时释放，输入不作为生成候选。生成产物流先形成未就绪暂存内容，校验通过后关联实际结果并交付就绪候选。拥有输入及产物身份到具名格式和存储内容的映射，以及产物校验结果；每次</text>
<text xml:space="preserve" text-anchor="start" x="2430.64" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">read 交付新的字节流，Scope 关闭释放全部所属资源。IO</text>
<text xml:space="preserve" text-anchor="start" x="2435.66" y="-43" font-family="Arial" font-size="15.00" fill="#bfdbfe">仅用于工程外暂存，不能调用 ProjectFiles 或实体提交。</text>
</g>
<!-- logic&#45;&gt;assets -->
<g id="edge1" class="edge">
<title>logic&#45;&gt;assets</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M496.88,-235C606.48,-235 736.56,-235 852.46,-235"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="852.39,-237.63 859.89,-235 852.39,-232.38 852.39,-237.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="559.89,-238 559.89,-270.8 583.89,-270.8 583.89,-238 559.89,-238"/>
<text xml:space="preserve" text-anchor="start" x="568" y="-251.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="586.89,-238 586.89,-270.8 799.87,-270.8 799.87,-238 586.89,-238"/>
<text xml:space="preserve" text-anchor="start" x="589.89" y="-248.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">显式 cancel、discard 或关闭 Scope</text>
</g>
<!-- assets&#45;&gt;asset_generation -->
<g id="edge2" class="edge">
<title>assets&#45;&gt;asset_generation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1462.28,-265.22C1648.02,-284.01 1891.35,-308.63 2105.01,-330.25"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2104.74,-332.86 2112.47,-331 2105.27,-327.63 2104.74,-332.86"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1525.28,-293.25 1525.28,-326.05 1549.28,-326.05 1549.28,-293.25 1525.28,-293.25"/>
<text xml:space="preserve" text-anchor="start" x="1533.39" y="-306.45" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1552.28,-293.25 1552.28,-326.05 1733.32,-326.05 1733.32,-293.25 1552.28,-293.25"/>
<text xml:space="preserve" text-anchor="start" x="1555.28" y="-304.05" font-family="Arial" font-size="14.00" fill="#c9c9c9">中断本地执行，报告远端停止事实</text>
</g>
<!-- assets&#45;&gt;asset_candidates -->
<g id="edge3" class="edge">
<title>assets&#45;&gt;asset_candidates</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1462.28,-204.78C1558.74,-195.02 1670.72,-183.69 1786.01,-172.03"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1786.25,-174.64 1793.45,-171.27 1785.72,-169.42 1786.25,-174.64"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1542.79,-199.11 1542.79,-231.91 1566.79,-231.91 1566.79,-199.11 1542.79,-199.11"/>
<text xml:space="preserve" text-anchor="start" x="1550.89" y="-212.31" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1569.79,-199.11 1569.79,-231.91 1715.81,-231.91 1715.81,-199.11 1569.79,-199.11"/>
<text xml:space="preserve" text-anchor="start" x="1572.79" y="-209.91" font-family="Arial" font-size="14.00" fill="#c9c9c9">释放所属未完成或丢弃候选</text>
</g>
</g>
</svg>
`;case`asset_reconciliation_flow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3554pt" height="953pt"
 viewBox="0.00 0.00 3554.00 953.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 938.05)">
<!-- logic -->
<g id="node1" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="496.89,-542 0,-542 0,-362 496.89,-362 496.89,-542"/>
<text xml:space="preserve" text-anchor="start" x="158.43" y="-473" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 组合根与受控入口</text>
<text xml:space="preserve" text-anchor="start" x="70.04" y="-450" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-432" font-family="Arial" font-size="15.00" fill="#bfdbfe">共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由</text>
<text xml:space="preserve" text-anchor="start" x="130.92" y="-414" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 主动分派，工程状态经实体层读取。</text>
</g>
<!-- assets -->
<g id="node2" class="node">
<title>assets</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1563.39,-769 963.98,-769 963.98,-589 1563.39,-589 1563.39,-769"/>
<text xml:space="preserve" text-anchor="start" x="1188.67" y="-718" font-family="Arial" font-size="20.00" fill="#eff6ff">资产任务与确认业务</text>
<text xml:space="preserve" text-anchor="start" x="1210.32" y="-695" font-family="Arial" font-size="15.00" fill="#bfdbfe">同一 Host Scope</text>
<text xml:space="preserve" text-anchor="start" x="1066.07" y="-677" font-family="Arial" font-size="15.00" fill="#bfdbfe">拥有跨请求任务标识、pending→running→ready/failed/canceled</text>
<text xml:space="preserve" text-anchor="start" x="1086.56" y="-659" font-family="Arial" font-size="15.00" fill="#bfdbfe">状态、有界调度及候选关联；ready 经成功入库或丢弃分别进入</text>
<text xml:space="preserve" text-anchor="start" x="1077.38" y="-641" font-family="Arial" font-size="15.00" fill="#bfdbfe">confirmed/discarded，写入成功或部分写入失败后重读失败进入</text>
<text xml:space="preserve" text-anchor="start" x="984.03" y="-623" font-family="Arial" font-size="15.00" fill="#bfdbfe">reconciling，实际状态重建后核对身份与候选内容，或显式丢弃候选并保留写入事实。并发执行上限</text>
</g>
<!-- entities -->
<g id="node3" class="node">
<title>entities</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1538.81,-470 988.55,-470 988.55,-290 1538.81,-290 1538.81,-470"/>
<text xml:space="preserve" text-anchor="start" x="1197" y="-419" font-family="Arial" font-size="20.00" fill="#eff6ff">第二层：工程实体</text>
<text xml:space="preserve" text-anchor="start" x="1068.65" y="-396" font-family="Arial" font-size="15.00" fill="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID</text>
<text xml:space="preserve" text-anchor="start" x="1058.64" y="-378" font-family="Arial" font-size="15.00" fill="#bfdbfe">和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity</text>
<text xml:space="preserve" text-anchor="start" x="1008.61" y="-360" font-family="Arial" font-size="15.00" fill="#bfdbfe">是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity</text>
<text xml:space="preserve" text-anchor="start" x="1128.24" y="-342" font-family="Arial" font-size="15.00" fill="#bfdbfe">与 ToolkitEntity 直接继承，TS/HTML 视图经</text>
<text xml:space="preserve" text-anchor="start" x="1222.83" y="-324" font-family="Arial" font-size="15.00" fill="#bfdbfe">ToolkitEntity</text>
</g>
<!-- view_service -->
<g id="node4" class="node">
<title>view_service</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1513.79,-180 1013.57,-180 1013.57,0 1513.79,0 1513.79,-180"/>
<text xml:space="preserve" text-anchor="start" x="1172" y="-120" font-family="Arial" font-size="20.00" fill="#eff6ff">第三层：视图关联与交付</text>
<text xml:space="preserve" text-anchor="start" x="1033.63" y="-97" font-family="Arial" font-size="15.00" fill="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context</text>
<text xml:space="preserve" text-anchor="start" x="1099.07" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">与基准，经共享转换交付视图。files 在启动时对照已有 TS</text>
<text xml:space="preserve" text-anchor="start" x="1049.06" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory</text>
<text xml:space="preserve" text-anchor="start" x="1113.65" y="-43" font-family="Arial" font-size="15.00" fill="#bfdbfe">按需读取。缓存归转换服务，源数据与派生数据隔离。</text>
</g>
<!-- editing -->
<g id="node5" class="node">
<title>editing</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2995.67,-538 2448.76,-538 2448.76,-358 2995.67,-358 2995.67,-538"/>
<text xml:space="preserve" text-anchor="start" x="2688.88" y="-478" font-family="Arial" font-size="20.00" fill="#eff6ff">编辑业务</text>
<text xml:space="preserve" text-anchor="start" x="2468.82" y="-455" font-family="Arial" font-size="15.00" fill="#bfdbfe">读取视图原文或快速重构意图与完整基准，按输入反向转换或读取结构化语义，以 Change</text>
<text xml:space="preserve" text-anchor="start" x="2592.16" y="-437" font-family="Arial" font-size="15.00" fill="#bfdbfe">Plan 形成统一 EntityChange/Schematics</text>
<text xml:space="preserve" text-anchor="start" x="2483.42" y="-419" font-family="Arial" font-size="15.00" fill="#bfdbfe">候选，校验后经实体提交。提交后实体重读实际文件，由 Host 主动调用 Views。TS</text>
<text xml:space="preserve" text-anchor="start" x="2540.93" y="-401" font-family="Arial" font-size="15.00" fill="#bfdbfe">编辑已接通原文与基准核对、反向转换、候选分析、提交及刷新。</text>
</g>
<!-- asset_candidates -->
<g id="node6" class="node">
<title>asset_candidates</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3523.68,-923 1920.76,-923 1920.76,-743 3523.68,-743 3523.68,-923"/>
<text xml:space="preserve" text-anchor="start" x="2663.87" y="-863" font-family="Arial" font-size="20.00" fill="#eff6ff">候选存储与释放</text>
<text xml:space="preserve" text-anchor="start" x="2683.45" y="-840" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host Scope</text>
<text xml:space="preserve" text-anchor="start" x="1940.82" y="-822" font-family="Arial" font-size="15.00" fill="#bfdbfe">独占暂存目录；任务接受前接收上传输入流，排队任务从所属暂存读取，上传结束、取消或关闭时释放，输入不作为生成候选。生成产物流先形成未就绪暂存内容，校验通过后关联实际结果并交付就绪候选。拥有输入及产物身份到具名格式和存储内容的映射，以及产物校验结果；每次</text>
<text xml:space="preserve" text-anchor="start" x="2555.08" y="-804" font-family="Arial" font-size="15.00" fill="#bfdbfe">read 交付新的字节流，Scope 关闭释放全部所属资源。IO</text>
<text xml:space="preserve" text-anchor="start" x="2560.1" y="-786" font-family="Arial" font-size="15.00" fill="#bfdbfe">仅用于工程外暂存，不能调用 ProjectFiles 或实体提交。</text>
</g>
<!-- logic&#45;&gt;assets -->
<g id="edge1" class="edge">
<title>logic&#45;&gt;assets</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M469.31,-541.98C498.46,-552.05 528.19,-561.39 556.89,-569 685.13,-602.99 829.44,-627.78 954,-645.13"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="953.28,-647.68 961.07,-646.11 954,-642.48 953.28,-647.68"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="559.89,-640.49 559.89,-673.29 583.89,-673.29 583.89,-640.49 559.89,-640.49"/>
<text xml:space="preserve" text-anchor="start" x="568" y="-653.69" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="586.89,-640.49 586.89,-673.29 900.98,-673.29 900.98,-640.49 586.89,-640.49"/>
<text xml:space="preserve" text-anchor="start" x="589.89" y="-651.29" font-family="Arial" font-size="14.00" fill="#c9c9c9">源事件或 status 触发实体重建；status 返回当前阶段事实</text>
</g>
<!-- logic&#45;&gt;assets -->
<g id="edge3" class="edge">
<title>logic&#45;&gt;assets</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M496.81,-449.5C620.93,-453.71 772.45,-467.24 903.98,-503.2 941.43,-513.44 1014.73,-548.35 1085.36,-584.39"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1083.84,-586.56 1091.71,-587.64 1086.23,-581.89 1083.84,-586.56"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="626.42,-506.2 626.42,-539 650.42,-539 650.42,-506.2 626.42,-506.2"/>
<text xml:space="preserve" text-anchor="start" x="634.53" y="-519.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="653.42,-506.2 653.42,-539 834.45,-539 834.45,-506.2 653.42,-506.2"/>
<text xml:space="preserve" text-anchor="start" x="656.42" y="-517" font-family="Arial" font-size="14.00" fill="#c9c9c9">交付已重建的实体状态供任务核对</text>
</g>
<!-- logic&#45;&gt;entities -->
<g id="edge2" class="edge">
<title>logic&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M496.61,-365.33C516.83,-360.47 537.09,-356.3 556.89,-353.2 694.6,-331.62 849.17,-334.49 978.48,-344.35"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="978.22,-346.96 985.91,-344.93 978.63,-341.73 978.22,-346.96"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="626.42,-356.2 626.42,-389 650.42,-389 650.42,-356.2 626.42,-356.2"/>
<text xml:space="preserve" text-anchor="start" x="634.53" y="-369.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="653.42,-356.2 653.42,-389 834.45,-389 834.45,-356.2 653.42,-356.2"/>
<text xml:space="preserve" text-anchor="start" x="656.42" y="-367" font-family="Arial" font-size="14.00" fill="#c9c9c9">按需完整重读实体，交付实际变化</text>
</g>
<!-- logic&#45;&gt;view_service -->
<g id="edge4" class="edge">
<title>logic&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M383.32,-362.23C435.76,-330.05 497.51,-295.71 556.89,-271.2 700.07,-212.1 867.73,-168.09 1003.71,-138.25"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1004.13,-140.84 1010.9,-136.68 1003.01,-135.71 1004.13,-140.84"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="597.25,-274.2 597.25,-307 621.25,-307 621.25,-274.2 597.25,-274.2"/>
<text xml:space="preserve" text-anchor="start" x="605.35" y="-287.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="624.25,-274.2 624.25,-307 863.62,-307 863.62,-274.2 624.25,-274.2"/>
<text xml:space="preserve" text-anchor="start" x="627.25" y="-285" font-family="Arial" font-size="14.00" fill="#c9c9c9">按实际变化刷新派生视图，刷新错误独立交付</text>
</g>
<!-- assets&#45;&gt;editing -->
<g id="edge5" class="edge">
<title>assets&#45;&gt;editing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1562.95,-631.7C1819.51,-591.01 2186.99,-532.73 2438.83,-492.79"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2438.87,-495.44 2445.87,-491.67 2438.05,-490.25 2438.87,-495.44"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1649.73,-620.05 1649.73,-652.85 1673.73,-652.85 1673.73,-620.05 1649.73,-620.05"/>
<text xml:space="preserve" text-anchor="start" x="1657.83" y="-633.25" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1676.73,-620.05 1676.73,-652.85 1834.42,-652.85 1834.42,-620.05 1676.73,-620.05"/>
<text xml:space="preserve" text-anchor="start" x="1679.73" y="-630.85" font-family="Arial" font-size="14.00" fill="#c9c9c9">交付本次提交的只读预期结果</text>
</g>
<!-- assets&#45;&gt;editing -->
<g id="edge8" class="edge">
<title>assets&#45;&gt;editing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1500.8,-583.38C1524.31,-566.63 1545.9,-547.27 1563.39,-525 1633.64,-435.54 1534.02,-346.58 1623.39,-276.2 1898.66,-59.42 2335.93,-236.72 2566.77,-358.03"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1499.56,-581.04 1494.89,-587.47 1502.55,-585.36 1499.56,-581.04"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1690.57,-279.2 1690.57,-312 1714.57,-312 1714.57,-279.2 1690.57,-279.2"/>
<text xml:space="preserve" text-anchor="start" x="1698.67" y="-292.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">7</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1717.57,-279.2 1717.57,-312 1793.58,-312 1793.58,-279.2 1717.57,-279.2"/>
<text xml:space="preserve" text-anchor="start" x="1720.57" y="-290" font-family="Arial" font-size="14.00" fill="#c9c9c9">交付核对结果</text>
</g>
<!-- assets&#45;&gt;asset_candidates -->
<g id="edge9" class="edge">
<title>assets&#45;&gt;asset_candidates</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1563.15,-712.46C1583.54,-714.69 1603.76,-716.89 1623.39,-719 1716.43,-729.02 1813.92,-739.36 1910.78,-749.54"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1910.32,-752.13 1918.05,-750.31 1910.86,-746.91 1910.32,-752.13"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1673.06,-744.39 1673.06,-777.19 1697.06,-777.19 1697.06,-744.39 1673.06,-744.39"/>
<text xml:space="preserve" text-anchor="start" x="1681.17" y="-757.59" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">8</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1700.06,-744.39 1700.06,-777.19 1811.08,-777.19 1811.08,-744.39 1700.06,-744.39"/>
<text xml:space="preserve" text-anchor="start" x="1703.06" y="-755.19" font-family="Arial" font-size="14.00" fill="#c9c9c9">核对一致后释放候选</text>
</g>
<!-- entities&#45;&gt;editing -->
<g id="edge6" class="edge">
<title>entities&#45;&gt;editing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1549.13,-405.96C1574.23,-407.83 1599.26,-409.55 1623.39,-411 1904.53,-427.87 2226.66,-437.59 2448.93,-442.8"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1549.45,-403.35 1541.78,-405.41 1549.06,-408.59 1549.45,-403.35"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1626.39,-425.06 1626.39,-457.86 1650.39,-457.86 1650.39,-425.06 1626.39,-425.06"/>
<text xml:space="preserve" text-anchor="start" x="1634.49" y="-438.26" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1653.39,-425.06 1653.39,-457.86 1857.76,-457.86 1857.76,-425.06 1653.39,-425.06"/>
<text xml:space="preserve" text-anchor="start" x="1656.39" y="-435.86" font-family="Arial" font-size="14.00" fill="#c9c9c9">核对实际文件、目录、身份与预期结果</text>
</g>
<!-- entities&#45;&gt;editing -->
<g id="edge7" class="edge">
<title>entities&#45;&gt;editing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1538.67,-350.67C1567.25,-348.43 1595.89,-346.53 1623.39,-345.2 1901.26,-331.75 2217.45,-366.7 2438.89,-399.43"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2438.23,-401.99 2446.04,-400.5 2439.01,-396.8 2438.23,-401.99"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1661.39,-348.2 1661.39,-381 1685.39,-381 1685.39,-348.2 1661.39,-348.2"/>
<text xml:space="preserve" text-anchor="start" x="1669.5" y="-361.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">6</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1688.39,-348.2 1688.39,-381 1822.75,-381 1822.75,-348.2 1688.39,-348.2"/>
<text xml:space="preserve" text-anchor="start" x="1691.39" y="-359" font-family="Arial" font-size="14.00" fill="#c9c9c9">交付一致结果或具体冲突</text>
</g>
</g>
</svg>
`;case`assets_context`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2178pt" height="856pt"
 viewBox="0.00 0.00 2178.00 856.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 840.65)">
<!-- frontend -->
<g id="node1" class="node">
<title>frontend</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="433.55,-825.6 0,-825.6 0,-645.6 433.55,-645.6 433.55,-825.6"/>
<text xml:space="preserve" text-anchor="start" x="166.77" y="-738.6" font-family="Arial" font-size="20.00" fill="#eff6ff">单一前端扩展</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-715.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">提供 VS Code 配置、侧栏与 Host 接入；领域状态保留在 Toolkit。</text>
</g>
<!-- toolkit -->
<g id="node2" class="node">
<title>toolkit</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="854.38,-502.8 379.18,-502.8 379.18,-322.8 854.38,-322.8 854.38,-502.8"/>
<text xml:space="preserve" text-anchor="start" x="517.3" y="-415.8" font-family="Arial" font-size="20.00" fill="#eff6ff">Toolkit TypeScript 产品</text>
<text xml:space="preserve" text-anchor="start" x="399.23" y="-392.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">拥有工程 Host、实体与业务服务及接入合同；前端与渲染器按声明边界消费。</text>
</g>
<!-- pi_agent -->
<g id="node3" class="node">
<title>pi_agent</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1077.67,-825.6 543.88,-825.6 543.88,-645.6 1077.67,-645.6 1077.67,-825.6"/>
<text xml:space="preserve" text-anchor="start" x="757.43" y="-756.6" font-family="Arial" font-size="20.00" fill="#eff6ff">Pi 官方运行时</text>
<text xml:space="preserve" text-anchor="start" x="735.75" y="-733.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">外部 Pi v1.0.0，官方提交</text>
<text xml:space="preserve" text-anchor="start" x="563.94" y="-715.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">a13d35a742c6ef8462812a28fbe1d8c8b7431c32。拥有会话、扩展事件、MCP</text>
<text xml:space="preserve" text-anchor="start" x="606.56" y="-697.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">客户端、工具取消与文本和图片交付；Toolkit 不建立第二 Agent 会话。</text>
</g>
<!-- asset_settings -->
<g id="node4" class="node">
<title>asset_settings</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2147.51,-825.6 1188.04,-825.6 1188.04,-645.6 2147.51,-645.6 2147.51,-825.6"/>
<text xml:space="preserve" text-anchor="start" x="1584.43" y="-747.6" font-family="Arial" font-size="20.00" fill="#eff6ff">运行时配置与凭据来源</text>
<text xml:space="preserve" text-anchor="start" x="1507.29" y="-724.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">VS Code 原生 WorkspaceConfiguration 或 Pi 显式</text>
<text xml:space="preserve" text-anchor="start" x="1208.1" y="-706.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">flags、指定配置文件提供参数与可选明文凭据，不额外加密。入口只选择自己的一个来源，公开参数与凭据分开交付，凭据不进入调用记录或日志；不使用环境变量。</text>
</g>
<!-- runninghub -->
<g id="node5" class="node">
<title>runninghub</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="522.05,-180 53.51,-180 53.51,0 522.05,0 522.05,-180"/>
<text xml:space="preserve" text-anchor="start" x="151.62" y="-120" font-family="Arial" font-size="20.00" fill="#eff6ff">RunningHub 远端 ComfyUI 执行</text>
<text xml:space="preserve" text-anchor="start" x="122.32" y="-97" font-family="Arial" font-size="15.00" fill="#bfdbfe">外部推理与计费边界。仅使用 /proxy 或 /proxy&#45;plus 原生</text>
<text xml:space="preserve" text-anchor="start" x="120.22" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">ComfyUI：upload/image 上传、prompt 提交、history</text>
<text xml:space="preserve" text-anchor="start" x="120.24" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">查询、view 下载；不使用代理 WS。模型库 resource/list</text>
<text xml:space="preserve" text-anchor="start" x="73.56" y="-43" font-family="Arial" font-size="15.00" fill="#bfdbfe">仅用于已允许的只读清单查询，标准模型与 LLM API 生成通道不进入架构。</text>
</g>
<!-- asset_storage -->
<g id="node6" class="node">
<title>asset_storage</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1259.64,-180 631.91,-180 631.91,0 1259.64,0 1259.64,-180"/>
<text xml:space="preserve" text-anchor="start" x="862.43" y="-120" font-family="Arial" font-size="20.00" fill="#eff6ff">运行时用户候选暂存区</text>
<text xml:space="preserve" text-anchor="start" x="736.55" y="-97" font-family="Arial" font-size="15.00" fill="#bfdbfe">玩家机器的工程外暂存资源，区别于开发仓库和 test/data/projects。每个</text>
<text xml:space="preserve" text-anchor="start" x="907.01" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host Scope</text>
<text xml:space="preserve" text-anchor="start" x="651.97" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">独占；暂存绝对路径仅在存储文件系统边界使用，对内部交付产物标识及字节流。成功入库、丢弃、失败和</text>
<text xml:space="preserve" text-anchor="start" x="866.17" y="-43" font-family="Arial" font-size="15.00" fill="#bfdbfe">Scope 关闭释放所属资源。</text>
</g>
<!-- frontend&#45;&gt;toolkit -->
<g id="edge1" class="edge">
<title>frontend&#45;&gt;toolkit</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M223.16,-645.6C229.12,-616.49 240.03,-585.76 259.78,-562.8 289.51,-528.24 328.56,-501.54 369.91,-480.95"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="371,-483.34 376.6,-477.7 368.71,-478.61 371,-483.34"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="259.78,-562.8 259.78,-585.6 286.78,-585.6 286.78,-562.8 259.78,-562.8"/>
<text xml:space="preserve" text-anchor="start" x="262.78" y="-571" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- toolkit&#45;&gt;frontend -->
<g id="edge4" class="edge">
<title>toolkit&#45;&gt;frontend</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M504.92,-502.72C480.14,-522.47 454.02,-543.32 429.73,-562.8 398.81,-587.59 365.42,-614.47 334.47,-639.44"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="333.19,-637.09 329.01,-643.84 336.49,-641.18 333.19,-637.09"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="429.73,-562.8 429.73,-585.6 680.78,-585.6 680.78,-562.8 429.73,-562.8"/>
<text xml:space="preserve" text-anchor="start" x="432.73" y="-568.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">通过原生配置适配验证当前值、边界与读取失败</text>
</g>
<!-- toolkit&#45;&gt;runninghub -->
<g id="edge5" class="edge">
<title>toolkit&#45;&gt;runninghub</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M525.57,-322.87C482.25,-280.62 430.4,-230.07 386.19,-186.96"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="388.25,-185.3 381.04,-181.94 384.58,-189.06 388.25,-185.3"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="462.14,-240 462.14,-262.8 643.18,-262.8 643.18,-240 462.14,-240"/>
<text xml:space="preserve" text-anchor="start" x="465.14" y="-245.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">原生远端执行与只读模型事实查询</text>
</g>
<!-- toolkit&#45;&gt;asset_storage -->
<g id="edge6" class="edge">
<title>toolkit&#45;&gt;asset_storage</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M707.99,-322.87C751.31,-280.62 803.16,-230.07 847.37,-186.96"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="848.97,-189.06 852.51,-181.94 845.31,-185.3 848.97,-189.06"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="791.14,-240 791.14,-262.8 961.31,-262.8 961.31,-240 791.14,-240"/>
<text xml:space="preserve" text-anchor="start" x="794.14" y="-245.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">工程外流式暂存与 Scope 释放</text>
</g>
<!-- pi_agent&#45;&gt;toolkit -->
<g id="edge2" class="edge">
<title>pi_agent&#45;&gt;toolkit</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M757,-645.67C731.82,-604.03 701.76,-554.32 675.94,-511.63"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="678.19,-510.28 672.06,-505.22 673.7,-513 678.19,-510.28"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="719.59,-562.8 719.59,-585.6 982.3,-585.6 982.3,-562.8 719.59,-562.8"/>
<text xml:space="preserve" text-anchor="start" x="722.59" y="-568.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">官方扩展加载、会话事件、MCP 连接与结果交付</text>
</g>
<!-- asset_settings&#45;&gt;toolkit -->
<g id="edge3" class="edge">
<title>asset_settings&#45;&gt;toolkit</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1376.41,-645.67C1215.46,-596.54 1017.69,-536.17 864.29,-489.35"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="865.09,-486.85 857.15,-487.17 863.55,-491.87 865.09,-486.85"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1173.79,-562.8 1173.79,-585.6 1343.16,-585.6 1343.16,-562.8 1173.79,-562.8"/>
<text xml:space="preserve" text-anchor="start" x="1176.79" y="-568.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">入口选择配置与凭据的唯一来源</text>
</g>
</g>
</svg>
`;case`assets_pipeline`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3457pt" height="2229pt"
 viewBox="0.00 0.00 3457.00 2229.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 2213.65)">
<g id="clust1" class="cluster">
<title>cluster_mcp</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="2082.12,-1925.4 2082.12,-2190.6 2672.12,-2190.6 2672.12,-1925.4 2082.12,-1925.4"/>
<text xml:space="preserve" text-anchor="start" x="2090.12" y="-2177.7" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">MCP 协议接入</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_host</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="2097.12,-1623.2 2097.12,-1888.4 2657.12,-1888.4 2657.12,-1623.2 2097.12,-1623.2"/>
<text xml:space="preserve" text-anchor="start" x="2105.12" y="-1875.5" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">工作区 HOST</text>
</g>
<g id="clust3" class="cluster">
<title>cluster_config</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="620.12,-8 620.12,-273.2 1212.12,-273.2 1212.12,-8 620.12,-8"/>
<text xml:space="preserve" text-anchor="start" x="628.12" y="-260.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">配置来源抽象与实现</text>
</g>
<!-- logic -->
<g id="node1" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2640.14,-2137.4 2114.09,-2137.4 2114.09,-1957.4 2640.14,-1957.4 2640.14,-2137.4"/>
<text xml:space="preserve" text-anchor="start" x="2287.11" y="-2068.4" font-family="Arial" font-size="20.00" fill="#eff6ff">工具合同与 HTTP 接入</text>
<text xml:space="preserve" text-anchor="start" x="2209.16" y="-2045.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">实现 HTTP 工具合同；请求生命周期受 Host 控制。patch</text>
<text xml:space="preserve" text-anchor="start" x="2159.57" y="-2027.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">匹配只在单次请求内消费原视图文本与顺序编辑，输出完整更新文本后经 Host</text>
<text xml:space="preserve" text-anchor="start" x="2134.15" y="-2009.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">准备候选，不读取或写入工程，不拥有分析、缓存或提交。stdio 原型不属于现役架构。</text>
</g>
<!-- logic_1 -->
<g id="node2" class="node">
<title>logic_1</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2625.56,-1835.2 2128.67,-1835.2 2128.67,-1655.2 2625.56,-1655.2 2625.56,-1835.2"/>
<text xml:space="preserve" text-anchor="start" x="2287.1" y="-1766.2" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 组合根与受控入口</text>
<text xml:space="preserve" text-anchor="start" x="2198.71" y="-1743.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer</text>
<text xml:space="preserve" text-anchor="start" x="2148.73" y="-1725.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由</text>
<text xml:space="preserve" text-anchor="start" x="2259.59" y="-1707.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 主动分派，工程状态经实体层读取。</text>
</g>
<!-- logic_2 -->
<g id="node3" class="node">
<title>logic_2</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1179.97,-220 652.26,-220 652.26,-40 1179.97,-40 1179.97,-220"/>
<text xml:space="preserve" text-anchor="start" x="866.11" y="-169" font-family="Arial" font-size="20.00" fill="#eff6ff">只读配置来源</text>
<text xml:space="preserve" text-anchor="start" x="781.06" y="-146" font-family="Arial" font-size="15.00" fill="#bfdbfe">提供统一只读 ConfigSource、ToolkitConfig</text>
<text xml:space="preserve" text-anchor="start" x="700.63" y="-128" font-family="Arial" font-size="15.00" fill="#bfdbfe">和资产凭据端口；PiConfigSource 在本模块解释官方显式输入，VS Code</text>
<text xml:space="preserve" text-anchor="start" x="792.32" y="-110" font-family="Arial" font-size="15.00" fill="#bfdbfe">的具体 WorkspaceConfiguration 适配由</text>
<text xml:space="preserve" text-anchor="start" x="866.5" y="-92" font-family="Arial" font-size="15.00" fill="#bfdbfe">frontend.plugin</text>
<text xml:space="preserve" text-anchor="start" x="672.32" y="-74" font-family="Arial" font-size="15.00" fill="#bfdbfe">承载。两种入口各自注入唯一来源，默认值由宿主原生声明，凭据按远端执行边界读取。</text>
</g>
<!-- assets -->
<g id="node4" class="node">
<title>assets</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2151.82,-1512.4 1552.41,-1512.4 1552.41,-1332.4 2151.82,-1332.4 2151.82,-1512.4"/>
<text xml:space="preserve" text-anchor="start" x="1777.1" y="-1461.4" font-family="Arial" font-size="20.00" fill="#eff6ff">资产任务与确认业务</text>
<text xml:space="preserve" text-anchor="start" x="1798.76" y="-1438.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">同一 Host Scope</text>
<text xml:space="preserve" text-anchor="start" x="1654.51" y="-1420.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">拥有跨请求任务标识、pending→running→ready/failed/canceled</text>
<text xml:space="preserve" text-anchor="start" x="1674.99" y="-1402.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">状态、有界调度及候选关联；ready 经成功入库或丢弃分别进入</text>
<text xml:space="preserve" text-anchor="start" x="1665.81" y="-1384.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">confirmed/discarded，写入成功或部分写入失败后重读失败进入</text>
<text xml:space="preserve" text-anchor="start" x="1572.47" y="-1366.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">reconciling，实际状态重建后核对身份与候选内容，或显式丢弃候选并保留写入事实。并发执行上限</text>
</g>
<!-- asset_candidates -->
<g id="node5" class="node">
<title>asset_candidates</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1717.58,-1189.6 114.66,-1189.6 114.66,-1009.6 1717.58,-1009.6 1717.58,-1189.6"/>
<text xml:space="preserve" text-anchor="start" x="857.77" y="-1129.6" font-family="Arial" font-size="20.00" fill="#eff6ff">候选存储与释放</text>
<text xml:space="preserve" text-anchor="start" x="877.35" y="-1106.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host Scope</text>
<text xml:space="preserve" text-anchor="start" x="134.71" y="-1088.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">独占暂存目录；任务接受前接收上传输入流，排队任务从所属暂存读取，上传结束、取消或关闭时释放，输入不作为生成候选。生成产物流先形成未就绪暂存内容，校验通过后关联实际结果并交付就绪候选。拥有输入及产物身份到具名格式和存储内容的映射，以及产物校验结果；每次</text>
<text xml:space="preserve" text-anchor="start" x="748.98" y="-1070.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">read 交付新的字节流，Scope 关闭释放全部所属资源。IO</text>
<text xml:space="preserve" text-anchor="start" x="754" y="-1052.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">仅用于工程外暂存，不能调用 ProjectFiles 或实体提交。</text>
</g>
<!-- editing -->
<g id="node6" class="node">
<title>editing</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3061.57,-1189.6 2514.66,-1189.6 2514.66,-1009.6 3061.57,-1009.6 3061.57,-1189.6"/>
<text xml:space="preserve" text-anchor="start" x="2754.78" y="-1129.6" font-family="Arial" font-size="20.00" fill="#eff6ff">编辑业务</text>
<text xml:space="preserve" text-anchor="start" x="2534.72" y="-1106.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">读取视图原文或快速重构意图与完整基准，按输入反向转换或读取结构化语义，以 Change</text>
<text xml:space="preserve" text-anchor="start" x="2658.06" y="-1088.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Plan 形成统一 EntityChange/Schematics</text>
<text xml:space="preserve" text-anchor="start" x="2549.32" y="-1070.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">候选，校验后经实体提交。提交后实体重读实际文件，由 Host 主动调用 Views。TS</text>
<text xml:space="preserve" text-anchor="start" x="2606.83" y="-1052.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">编辑已接通原文与基准核对、反向转换、候选分析、提交及刷新。</text>
</g>
<!-- asset_processing -->
<g id="node7" class="node">
<title>asset_processing</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2186.48,-866.8 1533.75,-866.8 1533.75,-686.8 2186.48,-686.8 2186.48,-866.8"/>
<text xml:space="preserve" text-anchor="start" x="1760.1" y="-806.8" font-family="Arial" font-size="20.00" fill="#eff6ff">产物确定性校验与切片预览</text>
<text xml:space="preserve" text-anchor="start" x="1553.81" y="-783.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">任务按已验证工作流输出绑定，将同一校验单元的具名产物及候选存储提供的独立字节流交给本服务；单文件与</text>
<text xml:space="preserve" text-anchor="start" x="1598.4" y="-765.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">3D 文件组均按明确要求校验，结果保留参与校验的产物身份。九宫格显式切片与尺寸案例转成</text>
<text xml:space="preserve" text-anchor="start" x="1727.15" y="-747.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">CanvasDocument，经唯一 CPU renderer</text>
<text xml:space="preserve" text-anchor="start" x="1592.56" y="-729.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">输出预览；不建立另一套九宫格绘制。VLM 意见与确定性校验分开，评阅意见不构成自动确认。</text>
</g>
<!-- entities -->
<g id="node8" class="node">
<title>entities</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3283.25,-866.8 2732.99,-866.8 2732.99,-686.8 3283.25,-686.8 3283.25,-866.8"/>
<text xml:space="preserve" text-anchor="start" x="2941.44" y="-815.8" font-family="Arial" font-size="20.00" fill="#eff6ff">第二层：工程实体</text>
<text xml:space="preserve" text-anchor="start" x="2813.09" y="-792.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID</text>
<text xml:space="preserve" text-anchor="start" x="2803.08" y="-774.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity</text>
<text xml:space="preserve" text-anchor="start" x="2753.04" y="-756.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity</text>
<text xml:space="preserve" text-anchor="start" x="2872.67" y="-738.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">与 ToolkitEntity 直接继承，TS/HTML 视图经</text>
<text xml:space="preserve" text-anchor="start" x="2967.27" y="-720.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">ToolkitEntity</text>
</g>
<!-- asset_generation -->
<g id="node9" class="node">
<title>asset_generation</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1398.76,-544 433.47,-544 433.47,-364 1398.76,-364 1398.76,-544"/>
<text xml:space="preserve" text-anchor="start" x="816.1" y="-466" font-family="Arial" font-size="20.00" fill="#eff6ff">工作流绑定与远端生成执行</text>
<text xml:space="preserve" text-anchor="start" x="453.53" y="-443" font-family="Arial" font-size="15.00" fill="#bfdbfe">消费注入的配置、凭据、有来源工作流、完整请求和取消信号，输出具名产物；不拥有跨请求任务状态、不读写工程、不启动本地推理或旧引擎子进程。唯一生成通道为</text>
<text xml:space="preserve" text-anchor="start" x="709.81" y="-425" font-family="Arial" font-size="15.00" fill="#bfdbfe">RunningHub 原生 ComfyUI；执行和模型错误直接暴露，不回退模型。</text>
</g>
<!-- renderer -->
<g id="node10" class="node">
<title>renderer</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2133.97,-544 1586.26,-544 1586.26,-364 2133.97,-364 2133.97,-544"/>
<text xml:space="preserve" text-anchor="start" x="1766.2" y="-484" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas CPU 渲染引擎</text>
<text xml:space="preserve" text-anchor="start" x="1841.36" y="-461" font-family="Arial" font-size="15.00" fill="#bfdbfe">结构化</text>
<text xml:space="preserve" text-anchor="start" x="1622.55" y="-443" font-family="Arial" font-size="15.00" fill="#bfdbfe">CanvasDocument、viewport、资源字节与调色板、固定字体、显式时间输入，经</text>
<text xml:space="preserve" text-anchor="start" x="1750.08" y="-425" font-family="Arial" font-size="15.00" fill="#bfdbfe">CanvasKit/Skia CPU surface 输出</text>
<text xml:space="preserve" text-anchor="start" x="1606.32" y="-407" font-family="Arial" font-size="15.00" fill="#bfdbfe">PNG、尺寸、资源指纹与诊断。渲染会话拥有临时布局与图形资源；调用方提供完整输入。</text>
</g>
<!-- logic&#45;&gt;logic_1 -->
<g id="edge1" class="edge">
<title>logic&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2377.12,-1957.55C2377.12,-1922.23 2377.12,-1881.44 2377.12,-1845.18"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2379.74,-1845.61 2377.12,-1838.11 2374.49,-1845.61 2379.74,-1845.61"/>
</g>
<!-- logic_1&#45;&gt;assets -->
<g id="edge2" class="edge">
<title>logic_1&#45;&gt;assets</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2128.91,-1672.55C2079.33,-1652.02 2029.5,-1626.48 1987.03,-1595.2 1959.36,-1574.81 1934.38,-1547.33 1913.64,-1520.33"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1915.78,-1518.8 1909.17,-1514.39 1911.58,-1521.96 1915.78,-1518.8"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1987.03,-1572.4 1987.03,-1595.2 2294.12,-1595.2 2294.12,-1572.4 1987.03,-1572.4"/>
<text xml:space="preserve" text-anchor="start" x="1990.03" y="-1578.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">同一 Workspace Layer 装配，Host 分发具名资产命令</text>
</g>
<!-- logic_1&#45;&gt;asset_candidates -->
<g id="edge3" class="edge">
<title>logic_1&#45;&gt;asset_candidates</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2128.83,-1720.12C1921.06,-1692.2 1621.65,-1633.43 1386.1,-1512.4 1231.55,-1432.99 1086.43,-1291.76 999.42,-1197.14"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1001.53,-1195.55 994.53,-1191.79 997.66,-1199.1 1001.53,-1195.55"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1386.1,-1411 1386.1,-1433.8 1497.12,-1433.8 1497.12,-1411 1386.1,-1411"/>
<text xml:space="preserve" text-anchor="start" x="1389.1" y="-1416.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">共享工作区候选服务</text>
</g>
<!-- logic_1&#45;&gt;editing -->
<g id="edge4" class="edge">
<title>logic_1&#45;&gt;editing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2433.83,-1655.39C2510.39,-1535.5 2646.33,-1322.63 2725.71,-1198.33"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2727.87,-1199.82 2729.69,-1192.09 2723.45,-1196.99 2727.87,-1199.82"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2636.84,-1411 2636.84,-1433.8 2961.03,-1433.8 2961.03,-1411 2636.84,-1411"/>
<text xml:space="preserve" text-anchor="start" x="2639.84" y="-1416.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">WorkspaceServices.ts 装配编辑；Host.ts 提交业务命令</text>
</g>
<!-- logic_1&#45;&gt;asset_processing -->
<g id="edge5" class="edge">
<title>logic_1&#45;&gt;asset_processing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2369.53,-1655.46C2357.92,-1552.99 2329.63,-1381.61 2263.12,-1249.6 2188.91,-1102.31 2059.32,-962.45 1967.13,-873.81"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1969.15,-872.1 1961.91,-868.81 1965.52,-875.89 1969.15,-872.1"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2272.24,-1249.6 2272.24,-1272.4 2383.26,-1272.4 2383.26,-1249.6 2272.24,-1249.6"/>
<text xml:space="preserve" text-anchor="start" x="2275.24" y="-1255.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">共享工作区处理服务</text>
</g>
<!-- logic_1&#45;&gt;entities -->
<g id="edge6" class="edge">
<title>logic_1&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2625.31,-1699.39C2747.89,-1666.03 2890.12,-1608.94 2988.12,-1512.4 3152.38,-1350.57 3152.31,-1237.34 3116.12,-1009.6 3108.76,-963.33 3089.12,-915.82 3068.57,-875.95"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3070.97,-874.88 3065.16,-869.46 3066.32,-877.32 3070.97,-874.88"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3132.53,-1249.6 3132.53,-1272.4 3427.16,-1272.4 3427.16,-1249.6 3132.53,-1249.6"/>
<text xml:space="preserve" text-anchor="start" x="3135.53" y="-1255.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">Host 主动重读实体；WorkspaceServices 读取状态</text>
</g>
<!-- assets&#45;&gt;asset_candidates -->
<g id="edge7" class="edge">
<title>assets&#45;&gt;asset_candidates</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1592.63,-1332.47C1465.95,-1289.05 1313.65,-1236.85 1185.65,-1192.98"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1186.51,-1190.5 1178.56,-1190.55 1184.81,-1195.46 1186.51,-1190.5"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1412.18,-1249.6 1412.18,-1272.4 1628.22,-1272.4 1628.22,-1249.6 1412.18,-1249.6"/>
<text xml:space="preserve" text-anchor="start" x="1415.18" y="-1255.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">任务关联候选标识、读取确认内容并释放</text>
</g>
<!-- assets&#45;&gt;editing -->
<g id="edge8" class="edge">
<title>assets&#45;&gt;editing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1909.84,-1332.82C1934.3,-1301.94 1965.36,-1269.96 2000.74,-1249.6 2085.54,-1200.79 2314.87,-1160.63 2504.29,-1134.36"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2504.64,-1136.96 2511.71,-1133.33 2503.92,-1131.76 2504.64,-1136.96"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2000.74,-1249.6 2000.74,-1272.4 2240.12,-1272.4 2240.12,-1249.6 2000.74,-1249.6"/>
<text xml:space="preserve" text-anchor="start" x="2003.74" y="-1255.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">明确确认准备候选并提交，返回实际资源身份</text>
</g>
<!-- assets&#45;&gt;asset_processing -->
<g id="edge9" class="edge">
<title>assets&#45;&gt;asset_processing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1853.22,-1332.59C1854.71,-1213.18 1857.34,-1001.53 1858.88,-877.03"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1861.51,-877.29 1858.97,-869.76 1856.26,-877.23 1861.51,-877.29"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1857.17,-1088.2 1857.17,-1111 1991.53,-1111 1991.53,-1088.2 1857.17,-1088.2"/>
<text xml:space="preserve" text-anchor="start" x="1860.17" y="-1094" font-family="Arial" font-size="14.00" fill="#c9c9c9">产物校验与明确切片预览</text>
</g>
<!-- assets&#45;&gt;asset_generation -->
<g id="edge10" class="edge">
<title>assets&#45;&gt;asset_generation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1552.73,-1337.97C1543.1,-1335.99 1533.55,-1334.13 1524.12,-1332.4 1202.59,-1273.53 279.75,-1431.7 60.12,-1189.6 -173.11,-932.51 327,-679.26 656.75,-547.79"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="657.64,-550.26 663.64,-545.05 655.7,-545.38 657.64,-550.26"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="43.18,-926.8 43.18,-949.6 282.56,-949.6 282.56,-926.8 43.18,-926.8"/>
<text xml:space="preserve" text-anchor="start" x="46.18" y="-932.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">任务绑定原子生成与评阅，不转移调度所有权</text>
</g>
<!-- asset_candidates&#45;&gt;asset_processing -->
<g id="edge11" class="edge">
<title>asset_candidates&#45;&gt;asset_processing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1177.82,-1009.67C1305.71,-966.2 1459.5,-913.94 1588.66,-870.05"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1589.19,-872.64 1595.45,-867.74 1587.5,-867.67 1589.19,-872.64"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1416.42,-926.8 1416.42,-949.6 1585.79,-949.6 1585.79,-926.8 1416.42,-926.8"/>
<text xml:space="preserve" text-anchor="start" x="1419.42" y="-932.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">保存同一产物的确定性校验结果</text>
</g>
<!-- asset_candidates&#45;&gt;asset_generation -->
<g id="edge12" class="edge">
<title>asset_candidates&#45;&gt;asset_generation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M916.12,-1009.79C916.12,-890.38 916.12,-678.73 916.12,-554.23"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="918.74,-554.46 916.12,-546.96 913.49,-554.46 918.74,-554.46"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="916.12,-765.4 916.12,-788.2 1015.47,-788.2 1015.47,-765.4 916.12,-765.4"/>
<text xml:space="preserve" text-anchor="start" x="919.12" y="-771.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">暂存具名产物字节</text>
</g>
<!-- editing&#45;&gt;entities -->
<g id="edge13" class="edge">
<title>editing&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2849.11,-1009.67C2877.78,-967.86 2912.03,-917.91 2941.4,-875.09"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2943.41,-876.8 2945.49,-869.13 2939.08,-873.83 2943.41,-876.8"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2904.71,-926.8 2904.71,-949.6 3062.41,-949.6 3062.41,-926.8 2904.71,-926.8"/>
<text xml:space="preserve" text-anchor="start" x="2907.71" y="-932.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">编辑候选经唯一实体入口提交</text>
</g>
<!-- asset_processing&#45;&gt;asset_generation -->
<g id="edge14" class="edge">
<title>asset_processing&#45;&gt;asset_generation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1598.41,-686.87C1470.52,-643.4 1316.74,-591.14 1187.57,-547.25"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1188.73,-544.87 1180.79,-544.94 1187.04,-549.84 1188.73,-544.87"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1416.42,-604 1416.42,-626.8 1574.12,-626.8 1574.12,-604 1416.42,-604"/>
<text xml:space="preserve" text-anchor="start" x="1419.42" y="-609.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">只读原子执行交付的具名字节</text>
</g>
<!-- asset_processing&#45;&gt;renderer -->
<g id="edge15" class="edge">
<title>asset_processing&#45;&gt;renderer</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1860.12,-686.87C1860.12,-645.67 1860.12,-596.56 1860.12,-554.17"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1862.74,-554.36 1860.12,-546.86 1857.49,-554.36 1862.74,-554.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1860.12,-604 1860.12,-626.8 2054.37,-626.8 2054.37,-604 1860.12,-604"/>
<text xml:space="preserve" text-anchor="start" x="1863.12" y="-609.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">切片预览复用唯一 CPU PNG 入口</text>
</g>
<!-- asset_generation&#45;&gt;logic_2 -->
<g id="edge16" class="edge">
<title>asset_generation&#45;&gt;logic_2</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M916.12,-364.16C916.12,-322.63 916.12,-273.02 916.12,-230.26"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="918.74,-230.36 916.12,-222.86 913.49,-230.36 918.74,-230.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="916.12,-281.2 916.12,-304 1050.48,-304 1050.48,-281.2 916.12,-281.2"/>
<text xml:space="preserve" text-anchor="start" x="919.12" y="-287" font-family="Arial" font-size="14.00" fill="#c9c9c9">只读配置与调用边界凭据</text>
</g>
</g>
</svg>
`;case`assets_components`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="4312pt" height="1628pt"
 viewBox="0.00 0.00 4312.00 1628.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1612.65)">
<g id="clust1" class="cluster">
<title>cluster_assets</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="1176,-985.6 1176,-1589.6 3648,-1589.6 3648,-985.6 1176,-985.6"/>
<text xml:space="preserve" text-anchor="start" x="1184" y="-1576.7" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">资产任务与确认业务</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_asset_generation</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-934.8 1208,-934.8 1208,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-921.9" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">工作流绑定与远端生成执行</text>
</g>
<g id="clust3" class="cluster">
<title>cluster_asset_processing</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="1216,-653.6 1216,-934.8 2418,-934.8 2418,-653.6 1216,-653.6"/>
<text xml:space="preserve" text-anchor="start" x="1224" y="-921.9" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">产物确定性校验与切片预览</text>
</g>
<g id="clust4" class="cluster">
<title>cluster_asset_candidates</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="2456,-661.6 2456,-926.8 3336,-926.8 3336,-661.6 2456,-661.6"/>
<text xml:space="preserve" text-anchor="start" x="2464" y="-913.9" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">候选存储与释放</text>
</g>
<g id="clust5" class="cluster">
<title>cluster_editing</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="3382,-661.6 3382,-926.8 4274,-926.8 4274,-661.6 3382,-661.6"/>
<text xml:space="preserve" text-anchor="start" x="3390" y="-913.9" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">编辑业务</text>
</g>
<!-- scheduler -->
<g id="node1" class="node">
<title>scheduler</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1711.6,-1528.4 1216.4,-1528.4 1216.4,-1348.4 1711.6,-1348.4 1711.6,-1528.4"/>
<text xml:space="preserve" text-anchor="start" x="1372.32" y="-1477.4" font-family="Arial" font-size="20.00" fill="#eff6ff">唯一任务状态与有界调度</text>
<text xml:space="preserve" text-anchor="start" x="1265.61" y="-1454.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">拥有唯一任务状态、执行 Fiber 及四并发 Semaphore，任务归 Host</text>
<text xml:space="preserve" text-anchor="start" x="1243.52" y="-1436.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">Scope。以 taskId 关联不可变输入和候选标识，串行协调候选消费；同时需要</text>
<text xml:space="preserve" text-anchor="start" x="1259.37" y="-1418.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 编排边界和任务许可时先取得 Host 边界，不持任务许可等待 Host</text>
<text xml:space="preserve" text-anchor="start" x="1236.45" y="-1400.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">边界。result 交付 ready 候选集合，并从候选存储读取图片原内容及 MIME，经</text>
<text xml:space="preserve" text-anchor="start" x="1255.21" y="-1382.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 交给协议层；确认成功或丢弃后终止候选消费。生成、处理与候选 IO</text>
</g>
<!-- confirmation -->
<g id="node2" class="node">
<title>confirmation</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2462.11,-1528.4 1821.89,-1528.4 1821.89,-1348.4 2462.11,-1348.4 2462.11,-1528.4"/>
<text xml:space="preserve" text-anchor="start" x="2066.99" y="-1477.4" font-family="Arial" font-size="20.00" fill="#eff6ff">明确确认与提交结果</text>
<text xml:space="preserve" text-anchor="start" x="1968.2" y="-1454.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">确认固定 taskId 与 artifactId，读取校验后的候选字节，调用</text>
<text xml:space="preserve" text-anchor="start" x="1978.18" y="-1436.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">Editing.importAsset 形成统一 EntityChange，然后经</text>
<text xml:space="preserve" text-anchor="start" x="1937.36" y="-1418.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">Editing.commit 校验基准与提交。确认一经任务接受即由 Host Scope</text>
<text xml:space="preserve" text-anchor="start" x="1841.94" y="-1400.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有执行及同一任务的候选消费许可；请求取消只结束等待，状态和结果仍经任务查询。实体层从本次候选经</text>
<text xml:space="preserve" text-anchor="start" x="1974.45" y="-1382.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">Editing 交付只读预期结果，任务持有至确认、丢弃或 Host</text>
</g>
<!-- review -->
<g id="node3" class="node">
<title>review</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3607.66,-1528.4 2572.34,-1528.4 2572.34,-1348.4 3607.66,-1348.4 3607.66,-1528.4"/>
<text xml:space="preserve" text-anchor="start" x="3006.65" y="-1450.4" font-family="Arial" font-size="20.00" fill="#eff6ff">跨请求切片预览与评阅</text>
<text xml:space="preserve" text-anchor="start" x="2970.79" y="-1427.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">renderSlice/review 固定同一 taskId 与</text>
<text xml:space="preserve" text-anchor="start" x="2592.4" y="-1409.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">artifactId，从候选读取已校验内容，分别调用确定性切片预览与有来源的远端评阅工作流。预览和意见保持具名结果，不替换原始候选，不自动提交或制造另一个任务状态所有者。</text>
</g>
<!-- contracts -->
<g id="node4" class="node">
<title>contracts</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2385.87,-1205.6 1898.13,-1205.6 1898.13,-1025.6 2385.87,-1025.6 2385.87,-1205.6"/>
<text xml:space="preserve" text-anchor="start" x="2066.99" y="-1154.6" font-family="Arial" font-size="20.00" fill="#eff6ff">具名任务输入与结果</text>
<text xml:space="preserve" text-anchor="start" x="1936.92" y="-1131.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">submit/status/result/cancel/discard/renderSlice/review/confirm</text>
<text xml:space="preserve" text-anchor="start" x="1918.19" y="-1113.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">各自使用具名输入和结果，以名义类和共同抽象根表达不同命令，以 instanceof</text>
<text xml:space="preserve" text-anchor="start" x="2007.39" y="-1095.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">收窄；不使用语义联合或匿名对象联合。submit</text>
<text xml:space="preserve" text-anchor="start" x="2026.97" y="-1077.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">携带明确能力与参数，renderSlice 携带</text>
<text xml:space="preserve" text-anchor="start" x="1983.62" y="-1059.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">taskId、artifactId、结构化 slice 与尺寸案例，review</text>
</g>
<!-- entry -->
<g id="node5" class="node">
<title>entry</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1112.1,-873.6 571.9,-873.6 571.9,-693.6 1112.1,-693.6 1112.1,-873.6"/>
<text xml:space="preserve" text-anchor="start" x="766.99" y="-813.6" font-family="Arial" font-size="20.00" fill="#eff6ff">生成与评阅执行入口</text>
<text xml:space="preserve" text-anchor="start" x="679" y="-790.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">execute 接收 GenerationRequest 与 signal，返回按</text>
<text xml:space="preserve" text-anchor="start" x="733.23" y="-772.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">artifactId/MIME/格式及字节流标识的</text>
<text xml:space="preserve" text-anchor="start" x="754.45" y="-754.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">GenerationOutput；review</text>
<text xml:space="preserve" text-anchor="start" x="591.95" y="-736.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">接收选定候选和评阅指令，经同一允许工作流执行视觉评阅，输出意见而不自动代替确认。</text>
</g>
<!-- workflows -->
<g id="node6" class="node">
<title>workflows</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="621.78,-550.8 48.22,-550.8 48.22,-370.8 621.78,-370.8 621.78,-550.8"/>
<text xml:space="preserve" text-anchor="start" x="251.65" y="-499.8" font-family="Arial" font-size="20.00" fill="#eff6ff">能力白名单与模型绑定</text>
<text xml:space="preserve" text-anchor="start" x="159.55" y="-476.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">图像生成/编辑、UI 贴图、视频/序列帧、音乐、音效及图生 3D</text>
<text xml:space="preserve" text-anchor="start" x="177.04" y="-458.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">使用明确能力白名单；九宫格切片由 AssetProcessing</text>
<text xml:space="preserve" text-anchor="start" x="184.97" y="-440.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">确定性处理，不作为远端生成能力。能力匹配有来源的</text>
<text xml:space="preserve" text-anchor="start" x="68.28" y="-422.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">workflowId、节点参数与模型文件清单；模型库收藏与创建时间不超过六个月是使用条件。具体</text>
<text xml:space="preserve" text-anchor="start" x="126.18" y="-404.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">graph、checkpoint 与远端节点未验证则报告缺口，不把旧标准模型 API</text>
</g>
<!-- transport -->
<g id="node7" class="node">
<title>transport</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1168.37,-228 515.63,-228 515.63,-48 1168.37,-48 1168.37,-228"/>
<text xml:space="preserve" text-anchor="start" x="747.54" y="-168" font-family="Arial" font-size="20.00" fill="#eff6ff">原生 ComfyUI 远端传输</text>
<text xml:space="preserve" text-anchor="start" x="701.97" y="-145" font-family="Arial" font-size="15.00" fill="#bfdbfe">原生 HTTP 上传→提交取得 promptId→history</text>
<text xml:space="preserve" text-anchor="start" x="716.55" y="-127" font-family="Arial" font-size="15.00" fill="#bfdbfe">等待完成→下载具名文件；请求与 promptId</text>
<text xml:space="preserve" text-anchor="start" x="535.69" y="-109" font-family="Arial" font-size="15.00" fill="#bfdbfe">绑定，取消停止本地等待并明确交付远端停止事实。没有经核实的任务级取消合同时不调用影响其他任务的全局</text>
<text xml:space="preserve" text-anchor="start" x="751.97" y="-91" font-family="Arial" font-size="15.00" fill="#bfdbfe">interrupt；不伪造服务端取消。</text>
</g>
<!-- inspection -->
<g id="node8" class="node">
<title>inspection</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1796.1,-873.6 1255.9,-873.6 1255.9,-693.6 1796.1,-693.6 1796.1,-873.6"/>
<text xml:space="preserve" text-anchor="start" x="1467.66" y="-813.6" font-family="Arial" font-size="20.00" fill="#eff6ff">结构化产物校验</text>
<text xml:space="preserve" text-anchor="start" x="1318.46" y="-790.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">图片、音频、视频和 3D 文件组质量要求使用具名名义类及共同抽象根，以</text>
<text xml:space="preserve" text-anchor="start" x="1373.45" y="-772.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">instanceof 收窄；按各自字段实际解码并校验。PNG</text>
<text xml:space="preserve" text-anchor="start" x="1275.95" y="-754.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">后缀不能证明透明，模型营销不能证明九宫格或可入库格式。失败交付实际诊断并阻止进入</text>
<text xml:space="preserve" text-anchor="start" x="1486.4" y="-736.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">ready 候选。</text>
</g>
<!-- slice -->
<g id="node9" class="node">
<title>slice</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2377.95,-873.6 1906.05,-873.6 1906.05,-693.6 2377.95,-693.6 2377.95,-873.6"/>
<text xml:space="preserve" text-anchor="start" x="2083.66" y="-822.6" font-family="Arial" font-size="20.00" fill="#eff6ff">九宫格预览装配</text>
<text xml:space="preserve" text-anchor="start" x="2006.54" y="-799.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">选定 artifactId、原生 slicedBorderLB/RT 与</text>
<text xml:space="preserve" text-anchor="start" x="1996.55" y="-781.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">slicedRectLB/RT 四组向量和尺寸案例产生结构化</text>
<text xml:space="preserve" text-anchor="start" x="1926.11" y="-763.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">CanvasDocument；本次文档内引用绑定未入库候选图片字节，工程路径为</text>
<text xml:space="preserve" text-anchor="start" x="1929.86" y="-745.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">None，引用标识不作为工程 GUID。绘制交给 CPU renderer，输出具名</text>
<text xml:space="preserve" text-anchor="start" x="2050.73" y="-727.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">PNG，不改原候选、不写工程。</text>
</g>
<!-- storage -->
<g id="node10" class="node">
<title>storage</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3303.63,-873.6 2488.37,-873.6 2488.37,-693.6 3303.63,-693.6 3303.63,-873.6"/>
<text xml:space="preserve" text-anchor="start" x="2789.85" y="-822.6" font-family="Arial" font-size="20.00" fill="#eff6ff">Scope 内的字节与产物索引</text>
<text xml:space="preserve" text-anchor="start" x="2789.71" y="-799.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">AssetCandidates 拥有候选文件 IO</text>
<text xml:space="preserve" text-anchor="start" x="2508.42" y="-781.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">和资源寿命；暂存入口消费生成流并返回任务与产物标识，读取入口以这些标识交付独立流供校验，关联入口接收同一产物的校验结果并交付</text>
<text xml:space="preserve" text-anchor="start" x="2763.01" y="-763.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">AssetCandidate。AssetCandidate 只携带</text>
<text xml:space="preserve" text-anchor="start" x="2592.18" y="-745.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">artifactId、格式、校验结果，不暴露内部绝对路径。失败的未完成产物释放；已就绪候选在确认成功、丢弃或</text>
<text xml:space="preserve" text-anchor="start" x="2840.99" y="-727.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 关闭时释放。</text>
</g>
<!-- asset_import -->
<g id="node11" class="node">
<title>asset_import</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4241.88,-873.6 3414.12,-873.6 3414.12,-693.6 4241.88,-693.6 4241.88,-873.6"/>
<text xml:space="preserve" text-anchor="start" x="3761.32" y="-822.6" font-family="Arial" font-size="20.00" fill="#eff6ff">资产入库候选准备</text>
<text xml:space="preserve" text-anchor="start" x="3763.39" y="-799.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Editing.importAsset</text>
<text xml:space="preserve" text-anchor="start" x="3434.18" y="-781.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">输入选定的具名产物文件集合、目标工程相对路径及显式确认信息，读取目标目录及引用基准，按实际工程格式调用实体原语准备资源、GUID</text>
<text xml:space="preserve" text-anchor="start" x="3765.49" y="-763.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">和必要引用操作的统一</text>
<text xml:space="preserve" text-anchor="start" x="3557.93" y="-745.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">EntityChange。关联文件组以整体准备并提交，实际资源身份来自提交重读。新增资源不用视图</text>
<text xml:space="preserve" text-anchor="start" x="3620.04" y="-727.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">replace 代替；不直接写盘，commit 后由实体实际重读，Host 主动调用</text>
</g>
<!-- scheduler&#45;&gt;contracts -->
<g id="edge1" class="edge">
<title>scheduler&#45;&gt;contracts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1651.96,-1348.47C1742.99,-1305.4 1852.28,-1253.68 1944.53,-1210.04"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1945.58,-1212.44 1951.23,-1206.86 1943.33,-1207.7 1945.58,-1212.44"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1823.33,-1265.6 1823.33,-1288.4 1946.02,-1288.4 1946.02,-1265.6 1823.33,-1265.6"/>
<text xml:space="preserve" text-anchor="start" x="1826.33" y="-1271.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">具名请求、状态与结果</text>
</g>
<!-- confirmation&#45;&gt;contracts -->
<g id="edge2" class="edge">
<title>confirmation&#45;&gt;contracts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2142,-1348.47C2142,-1307.27 2142,-1258.16 2142,-1215.77"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2144.63,-1215.96 2142,-1208.46 2139.38,-1215.96 2144.63,-1215.96"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2142,-1265.6 2142,-1288.4 2311.37,-1288.4 2311.37,-1265.6 2142,-1265.6"/>
<text xml:space="preserve" text-anchor="start" x="2145" y="-1271.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">选定产物、相对目标和确认结果</text>
</g>
<!-- review&#45;&gt;contracts -->
<g id="edge3" class="edge">
<title>review&#45;&gt;contracts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2827.19,-1348.47C2692.47,-1302.88 2529.15,-1247.61 2395.75,-1202.47"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2396.61,-1199.99 2388.66,-1200.07 2394.93,-1204.96 2396.61,-1199.99"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2644.42,-1265.6 2644.42,-1288.4 2848.8,-1288.4 2848.8,-1265.6 2644.42,-1265.6"/>
<text xml:space="preserve" text-anchor="start" x="2647.42" y="-1271.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">选定候选、切片案例及评阅输入与输出</text>
</g>
<!-- contracts&#45;&gt;entry -->
<g id="edge4" class="edge">
<title>contracts&#45;&gt;entry</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1898.52,-1083.88C1703.79,-1055.7 1425.23,-1007.23 1189,-934.8 1138.29,-919.25 1085.03,-898.56 1035.88,-877.52"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1037.13,-875.2 1029.2,-874.64 1035.05,-880.02 1037.13,-875.2"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1290.03,-942.8 1290.03,-965.6 1436.06,-965.6 1436.06,-942.8 1290.03,-942.8"/>
<text xml:space="preserve" text-anchor="start" x="1293.03" y="-948.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">提交输入绑定原子生成合同</text>
</g>
<!-- contracts&#45;&gt;inspection -->
<g id="edge5" class="edge">
<title>contracts&#45;&gt;inspection</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1976.11,-1025.73C1891.02,-980.15 1787.39,-924.63 1701.02,-878.36"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1702.43,-876.14 1694.58,-874.91 1699.96,-880.77 1702.43,-876.14"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1852.47,-942.8 1852.47,-965.6 2021.84,-965.6 2021.84,-942.8 1852.47,-942.8"/>
<text xml:space="preserve" text-anchor="start" x="1855.47" y="-948.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">质量要求绑定唯一产物校验合同</text>
</g>
<!-- contracts&#45;&gt;slice -->
<g id="edge6" class="edge">
<title>contracts&#45;&gt;slice</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2142,-1025.73C2142,-981.9 2142,-928.88 2142,-883.74"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2144.63,-883.87 2142,-876.37 2139.38,-883.87 2144.63,-883.87"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2142,-942.8 2142,-965.6 2288.03,-965.6 2288.03,-942.8 2142,-942.8"/>
<text xml:space="preserve" text-anchor="start" x="2145" y="-948.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">切片结果绑定唯一处理入口</text>
</g>
<!-- contracts&#45;&gt;storage -->
<g id="edge7" class="edge">
<title>contracts&#45;&gt;storage</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2345.05,-1025.73C2449.74,-979.91 2577.34,-924.07 2683.37,-877.66"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2684.32,-880.11 2690.14,-874.7 2682.22,-875.3 2684.32,-880.11"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2519,-942.8 2519,-965.6 2641.69,-965.6 2641.69,-942.8 2519,-942.8"/>
<text xml:space="preserve" text-anchor="start" x="2522" y="-948.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">结果复用候选存储合同</text>
</g>
<!-- contracts&#45;&gt;asset_import -->
<g id="edge8" class="edge">
<title>contracts&#45;&gt;asset_import</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2385.75,-1090.78C2633.81,-1063.72 3028.37,-1012.91 3363,-934.8 3430.52,-919.04 3502.33,-898.03 3568.79,-876.74"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3569.35,-879.32 3575.68,-874.52 3567.74,-874.32 3569.35,-879.32"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3298.22,-942.8 3298.22,-965.6 3467.59,-965.6 3467.59,-942.8 3298.22,-942.8"/>
<text xml:space="preserve" text-anchor="start" x="3301.22" y="-948.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">确认输入绑定统一入库准备合同</text>
</g>
<!-- entry&#45;&gt;workflows -->
<g id="edge9" class="edge">
<title>entry&#45;&gt;workflows</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M701.45,-693.67C633.86,-650.9 552.8,-599.61 484.13,-556.16"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="485.69,-554.04 477.95,-552.25 482.88,-558.48 485.69,-554.04"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="603.7,-610.8 603.7,-633.6 726.39,-633.6 726.39,-610.8 603.7,-610.8"/>
<text xml:space="preserve" text-anchor="start" x="606.7" y="-616.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">选择明确能力和工作流</text>
</g>
<!-- entry&#45;&gt;transport -->
<g id="edge10" class="edge">
<title>entry&#45;&gt;transport</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M842,-693.79C842,-574.38 842,-362.73 842,-238.23"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="844.63,-238.46 842,-230.96 839.38,-238.46 844.63,-238.46"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="842,-449.4 842,-472.2 999.7,-472.2 999.7,-449.4 842,-449.4"/>
<text xml:space="preserve" text-anchor="start" x="845" y="-455.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">执行具名输入并读取实际结果</text>
</g>
<!-- workflows&#45;&gt;transport -->
<g id="edge11" class="edge">
<title>workflows&#45;&gt;transport</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M475.55,-370.87C543.14,-328.1 624.2,-276.81 692.87,-233.36"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="694.12,-235.68 699.05,-229.45 691.31,-231.24 694.12,-235.68"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="603.7,-288 603.7,-310.8 777.75,-310.8 777.75,-288 603.7,-288"/>
<text xml:space="preserve" text-anchor="start" x="606.7" y="-293.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">绑定后的原生 ComfyUI graph</text>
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
<svg width="3087pt" height="1065pt"
 viewBox="0.00 0.00 3087.00 1065.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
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
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2223.24,-1035 1695.53,-1035 1695.53,-855 2223.24,-855 2223.24,-1035"/>
<text xml:space="preserve" text-anchor="start" x="1909.37" y="-984" font-family="Arial" font-size="20.00" fill="#eff6ff">只读配置来源</text>
<text xml:space="preserve" text-anchor="start" x="1824.33" y="-961" font-family="Arial" font-size="15.00" fill="#bfdbfe">提供统一只读 ConfigSource、ToolkitConfig</text>
<text xml:space="preserve" text-anchor="start" x="1743.89" y="-943" font-family="Arial" font-size="15.00" fill="#bfdbfe">和资产凭据端口；PiConfigSource 在本模块解释官方显式输入，VS Code</text>
<text xml:space="preserve" text-anchor="start" x="1835.59" y="-925" font-family="Arial" font-size="15.00" fill="#bfdbfe">的具体 WorkspaceConfiguration 适配由</text>
<text xml:space="preserve" text-anchor="start" x="1909.76" y="-907" font-family="Arial" font-size="15.00" fill="#bfdbfe">frontend.plugin</text>
<text xml:space="preserve" text-anchor="start" x="1715.59" y="-889" font-family="Arial" font-size="15.00" fill="#bfdbfe">承载。两种入口各自注入唯一来源，默认值由宿主原生声明，凭据按远端执行边界读取。</text>
</g>
<!-- logic_2 -->
<g id="node4" class="node">
<title>logic_2</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2207.83,-745 1710.94,-745 1710.94,-565 2207.83,-565 2207.83,-745"/>
<text xml:space="preserve" text-anchor="start" x="1869.36" y="-676" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 组合根与受控入口</text>
<text xml:space="preserve" text-anchor="start" x="1780.98" y="-653" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer</text>
<text xml:space="preserve" text-anchor="start" x="1730.99" y="-635" font-family="Arial" font-size="15.00" fill="#bfdbfe">共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由</text>
<text xml:space="preserve" text-anchor="start" x="1841.86" y="-617" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 主动分派，工程状态经实体层读取。</text>
</g>
<!-- logic_3 -->
<g id="node5" class="node">
<title>logic_3</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3056.87,-180 2530.82,-180 2530.82,0 3056.87,0 3056.87,-180"/>
<text xml:space="preserve" text-anchor="start" x="2703.83" y="-111" font-family="Arial" font-size="20.00" fill="#eff6ff">工具合同与 HTTP 接入</text>
<text xml:space="preserve" text-anchor="start" x="2625.89" y="-88" font-family="Arial" font-size="15.00" fill="#bfdbfe">实现 HTTP 工具合同；请求生命周期受 Host 控制。patch</text>
<text xml:space="preserve" text-anchor="start" x="2576.3" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">匹配只在单次请求内消费原视图文本与顺序编辑，输出完整更新文本后经 Host</text>
<text xml:space="preserve" text-anchor="start" x="2550.87" y="-52" font-family="Arial" font-size="15.00" fill="#bfdbfe">准备候选，不读取或写入工程，不拥有分析、缓存或提交。stdio 原型不属于现役架构。</text>
</g>
<!-- view_service -->
<g id="node6" class="node">
<title>view_service</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3043.95,-1001 2543.73,-1001 2543.73,-821 3043.95,-821 3043.95,-1001"/>
<text xml:space="preserve" text-anchor="start" x="2702.16" y="-941" font-family="Arial" font-size="20.00" fill="#eff6ff">第三层：视图关联与交付</text>
<text xml:space="preserve" text-anchor="start" x="2563.79" y="-918" font-family="Arial" font-size="15.00" fill="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context</text>
<text xml:space="preserve" text-anchor="start" x="2629.23" y="-900" font-family="Arial" font-size="15.00" fill="#bfdbfe">与基准，经共享转换交付视图。files 在启动时对照已有 TS</text>
<text xml:space="preserve" text-anchor="start" x="2579.22" y="-882" font-family="Arial" font-size="15.00" fill="#bfdbfe">产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory</text>
<text xml:space="preserve" text-anchor="start" x="2643.81" y="-864" font-family="Arial" font-size="15.00" fill="#bfdbfe">按需读取。缓存归转换服务，源数据与派生数据隔离。</text>
</g>
<!-- preview -->
<g id="node7" class="node">
<title>preview</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3034.36,-711 2553.33,-711 2553.33,-531 3034.36,-531 3034.36,-711"/>
<text xml:space="preserve" text-anchor="start" x="2723.82" y="-642" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas 预览业务</text>
<text xml:space="preserve" text-anchor="start" x="2573.38" y="-619" font-family="Arial" font-size="15.00" fill="#bfdbfe">接收具名 HTML 视图、viewport、固定字体与显式时间及组合根注入的 CPU</text>
<text xml:space="preserve" text-anchor="start" x="2590.88" y="-601" font-family="Arial" font-size="15.00" fill="#bfdbfe">后端；只读实体资源与调色板，调用唯一 renderer，交付源身份、PNG</text>
<text xml:space="preserve" text-anchor="start" x="2575.05" y="-583" font-family="Arial" font-size="15.00" fill="#bfdbfe">结果和完整读取基准。工作区独立拥有预览缓存，不参与视图刷新或文件写出。</text>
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
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M533.76,-206.7C554.07,-205.41 574.26,-204.16 593.79,-203 1287.52,-161.76 2104.9,-122.11 2520.5,-102.59"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2520.45,-105.22 2527.82,-102.24 2520.21,-99.97 2520.45,-105.22"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1438.5,-160.79 1438.5,-193.59 1462.5,-193.59 1462.5,-160.79 1438.5,-160.79"/>
<text xml:space="preserve" text-anchor="start" x="1446.61" y="-173.99" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1465.5,-160.79 1465.5,-193.59 1599.86,-193.59 1599.86,-160.79 1465.5,-160.79"/>
<text xml:space="preserve" text-anchor="start" x="1468.5" y="-171.59" font-family="Arial" font-size="14.00" fill="#c9c9c9">具名工具请求与取消信号</text>
</g>
<!-- pi_agent&#45;&gt;logic_3 -->
<g id="edge10" class="edge">
<title>pi_agent&#45;&gt;logic_3</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M543.45,-168.97C560.45,-166.11 577.33,-163.42 593.79,-161 951.25,-108.39 1041.94,-98.95 1402.83,-81.2 1506.12,-76.12 1532.11,-80.81 1635.53,-81.2 1942.95,-82.37 2296.29,-85.28 2530.85,-87.44"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="543.36,-166.32 536.41,-170.17 544.24,-171.5 543.36,-166.32"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1405.83,-84.2 1405.83,-117 1429.83,-117 1429.83,-84.2 1405.83,-84.2"/>
<text xml:space="preserve" text-anchor="start" x="1413.93" y="-97.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">9</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1432.83,-84.2 1432.83,-117 1632.53,-117 1632.53,-84.2 1432.83,-84.2"/>
<text xml:space="preserve" text-anchor="start" x="1435.83" y="-95" font-family="Arial" font-size="14.00" fill="#c9c9c9">文本、PNG、结构化结果或实际错误</text>
</g>
<!-- logic&#45;&gt;logic_1 -->
<g id="edge2" class="edge">
<title>logic&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1267.09,-561.9C1310.08,-589.57 1358.06,-619.66 1402.83,-646 1524.73,-717.71 1664.99,-793.15 1774.08,-850.31"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1772.66,-852.53 1780.53,-853.68 1775.1,-847.88 1772.66,-852.53"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1467.67,-776.28 1467.67,-809.08 1491.67,-809.08 1491.67,-776.28 1467.67,-776.28"/>
<text xml:space="preserve" text-anchor="start" x="1475.78" y="-789.48" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1494.67,-776.28 1494.67,-809.08 1570.68,-809.08 1570.68,-776.28 1494.67,-776.28"/>
<text xml:space="preserve" text-anchor="start" x="1497.67" y="-787.08" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取显式配置</text>
</g>
<!-- logic&#45;&gt;logic_2 -->
<g id="edge3" class="edge">
<title>logic&#45;&gt;logic_2</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1342.62,-518.77C1451.8,-542.93 1585.92,-572.6 1701.08,-598.08"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1700.26,-600.58 1708.15,-599.64 1701.39,-595.45 1700.26,-600.58"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1447.45,-582.89 1447.45,-615.69 1471.45,-615.69 1471.45,-582.89 1447.45,-582.89"/>
<text xml:space="preserve" text-anchor="start" x="1455.55" y="-596.09" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1474.45,-582.89 1474.45,-615.69 1590.91,-615.69 1590.91,-582.89 1474.45,-582.89"/>
<text xml:space="preserve" text-anchor="start" x="1477.45" y="-593.69" font-family="Arial" font-size="14.00" fill="#c9c9c9">建立 memory Host</text>
</g>
<!-- logic&#45;&gt;logic_3 -->
<g id="edge4" class="edge">
<title>logic&#45;&gt;logic_3</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1342.66,-446.54C1609.38,-411.28 2080.39,-338.54 2470.82,-223 2507.98,-212 2546.71,-198.18 2583.9,-183.63"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2584.48,-186.22 2590.5,-181.03 2582.56,-181.34 2584.48,-186.22"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1853.02,-394.35 1853.02,-427.15 1877.02,-427.15 1877.02,-394.35 1853.02,-394.35"/>
<text xml:space="preserve" text-anchor="start" x="1861.12" y="-407.55" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1880.02,-394.35 1880.02,-427.15 2065.75,-427.15 2065.75,-394.35 1880.02,-394.35"/>
<text xml:space="preserve" text-anchor="start" x="1883.02" y="-405.15" font-family="Arial" font-size="14.00" fill="#c9c9c9">启动回环 HTTP，取得 endpoint</text>
</g>
<!-- logic_2&#45;&gt;logic_3 -->
<g id="edge7" class="edge">
<title>logic_2&#45;&gt;logic_3</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2106.76,-559.43C2144.79,-534.39 2185.63,-507.31 2223.24,-482 2375.36,-379.61 2548.74,-259.85 2663.85,-179.9"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2105.53,-557.09 2100.71,-563.41 2108.42,-561.48 2105.53,-557.09"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2308.02,-443.02 2308.02,-475.82 2332.02,-475.82 2332.02,-443.02 2308.02,-443.02"/>
<text xml:space="preserve" text-anchor="start" x="2316.12" y="-456.22" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">6</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2335.02,-443.02 2335.02,-475.82 2446.04,-475.82 2446.04,-443.02 2335.02,-443.02"/>
<text xml:space="preserve" text-anchor="start" x="2338.02" y="-453.82" font-family="Arial" font-size="14.00" fill="#c9c9c9">受控读取或预览请求</text>
</g>
<!-- logic_2&#45;&gt;view_service -->
<g id="edge8" class="edge">
<title>logic_2&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2207.61,-731.03C2310.46,-762.66 2429.9,-799.39 2533.95,-831.38"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2533.13,-833.88 2541.07,-833.58 2534.68,-828.86 2533.13,-833.88"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2286.24,-808.93 2286.24,-841.73 2310.24,-841.73 2310.24,-808.93 2286.24,-808.93"/>
<text xml:space="preserve" text-anchor="start" x="2294.34" y="-822.13" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">7</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2313.24,-808.93 2313.24,-841.73 2467.82,-841.73 2467.82,-808.93 2313.24,-808.93"/>
<text xml:space="preserve" text-anchor="start" x="2316.24" y="-819.73" font-family="Arial" font-size="14.00" fill="#c9c9c9">取得 HTML/XML 具名视图</text>
</g>
<!-- logic_2&#45;&gt;preview -->
<g id="edge9" class="edge">
<title>logic_2&#45;&gt;preview</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2207.61,-644.9C2313.6,-640.57 2437.19,-635.53 2543.42,-631.19"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2543.23,-633.82 2550.62,-630.89 2543.01,-628.58 2543.23,-633.82"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2296.74,-644.05 2296.74,-676.85 2320.74,-676.85 2320.74,-644.05 2296.74,-644.05"/>
<text xml:space="preserve" text-anchor="start" x="2304.84" y="-657.25" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">8</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2323.74,-644.05 2323.74,-676.85 2457.32,-676.85 2457.32,-644.05 2323.74,-644.05"/>
<text xml:space="preserve" text-anchor="start" x="2326.74" y="-654.85" font-family="Arial" font-size="14.00" fill="#c9c9c9">视图与完整资源到 PNG</text>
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
<text xml:space="preserve" text-anchor="start" x="16" y="-1551.5" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">PI 官方扩展适配</text>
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
<svg width="2394pt" height="790pt"
 viewBox="0.00 0.00 2394.00 790.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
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
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1216.3,-470 793.6,-470 793.6,-290 1216.3,-290 1216.3,-470"/>
<text xml:space="preserve" text-anchor="start" x="971.61" y="-383" font-family="Arial" font-size="20.00" fill="#eff6ff">诊断业务</text>
<text xml:space="preserve" text-anchor="start" x="813.66" y="-360" font-family="Arial" font-size="15.00" fill="#bfdbfe">按受控入口读取实体与同次分析，执行脚本和调用图 Lint 并交付诊断</text>
</g>
<!-- entities -->
<g id="node3" class="node">
<title>entities</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2274.93,-760 1724.67,-760 1724.67,-580 2274.93,-580 2274.93,-760"/>
<text xml:space="preserve" text-anchor="start" x="1933.12" y="-709" font-family="Arial" font-size="20.00" fill="#eff6ff">第二层：工程实体</text>
<text xml:space="preserve" text-anchor="start" x="1804.77" y="-686" font-family="Arial" font-size="15.00" fill="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID</text>
<text xml:space="preserve" text-anchor="start" x="1794.76" y="-668" font-family="Arial" font-size="15.00" fill="#bfdbfe">和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity</text>
<text xml:space="preserve" text-anchor="start" x="1744.72" y="-650" font-family="Arial" font-size="15.00" fill="#bfdbfe">是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity</text>
<text xml:space="preserve" text-anchor="start" x="1864.35" y="-632" font-family="Arial" font-size="15.00" fill="#bfdbfe">与 ToolkitEntity 直接继承，TS/HTML 视图经</text>
<text xml:space="preserve" text-anchor="start" x="1958.95" y="-614" font-family="Arial" font-size="15.00" fill="#bfdbfe">ToolkitEntity</text>
</g>
<!-- logic_1 -->
<g id="node4" class="node">
<title>logic_1</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2363.67,-470 1635.92,-470 1635.92,-290 2363.67,-290 2363.67,-470"/>
<text xml:space="preserve" text-anchor="start" x="1958.12" y="-401" font-family="Arial" font-size="20.00" fill="#eff6ff">纯分析计算</text>
<text xml:space="preserve" text-anchor="start" x="1906.44" y="-378" font-family="Arial" font-size="15.00" fill="#bfdbfe">消费实体快照、第一层 LocalAst</text>
<text xml:space="preserve" text-anchor="start" x="1655.98" y="-360" font-family="Arial" font-size="15.00" fill="#bfdbfe">及显式平台核心类型、方法签名和回调规则，生成零件级符号表、调用边与未解析诊断；平台数据由实体读取时从宿主提供的</text>
<text xml:space="preserve" text-anchor="start" x="1882.27" y="-342" font-family="Arial" font-size="15.00" fill="#bfdbfe">SDK 文档准备，不读取文件、不持有状态</text>
</g>
<!-- lint -->
<g id="node5" class="node">
<title>lint</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2357.42,-180 1642.18,-180 1642.18,0 2357.42,0 2357.42,-180"/>
<text xml:space="preserve" text-anchor="start" x="1924.78" y="-111" font-family="Arial" font-size="20.00" fill="#eff6ff">脚本静态检查纯计算</text>
<text xml:space="preserve" text-anchor="start" x="1808.49" y="-88" font-family="Arial" font-size="15.00" fill="#bfdbfe">消费同次结构化输入；ScriptLint 按方法绑定检查 LocalAst 与完整</text>
<text xml:space="preserve" text-anchor="start" x="1921.84" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">Context，CallGraphLint</text>
<text xml:space="preserve" text-anchor="start" x="1662.23" y="-52" font-family="Arial" font-size="15.00" fill="#bfdbfe">每次对完整分析执行一次跨方法检查，共用具名诊断合同。规则不读取工程、不重新解析或构建调用图、不持有诊断状态。</text>
</g>
<!-- logic&#45;&gt;diagnostics -->
<g id="edge1" class="edge">
<title>logic&#45;&gt;diagnostics</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M496.76,-380C589.24,-380 693.58,-380 783.48,-380"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="783.28,-382.63 790.78,-380 783.28,-377.38 783.28,-382.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="559.89,-383 559.89,-415.8 583.89,-415.8 583.89,-383 559.89,-383"/>
<text xml:space="preserve" text-anchor="start" x="568" y="-396.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="586.89,-383 586.89,-415.8 730.6,-415.8 730.6,-383 586.89,-383"/>
<text xml:space="preserve" text-anchor="start" x="589.89" y="-393.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">inspect：明确基准与请求</text>
</g>
<!-- diagnostics&#45;&gt;entities -->
<g id="edge2" class="edge">
<title>diagnostics&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1216.21,-441.41C1361.29,-483.79 1555.9,-540.63 1714.75,-587.03"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1713.84,-589.5 1721.77,-589.08 1715.31,-584.46 1713.84,-589.5"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1362.94,-545.36 1362.94,-578.16 1386.94,-578.16 1386.94,-545.36 1362.94,-545.36"/>
<text xml:space="preserve" text-anchor="start" x="1371.05" y="-558.56" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1389.94,-545.36 1389.94,-578.16 1489.29,-578.16 1489.29,-545.36 1389.94,-545.36"/>
<text xml:space="preserve" text-anchor="start" x="1392.94" y="-556.16" font-family="Arial" font-size="14.00" fill="#c9c9c9">主动读取确定快照</text>
</g>
<!-- diagnostics&#45;&gt;logic_1 -->
<g id="edge3" class="edge">
<title>diagnostics&#45;&gt;logic_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1216.21,-380C1335.17,-380 1487.43,-380 1625.97,-380"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1625.82,-382.63 1633.32,-380 1625.82,-377.38 1625.82,-382.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1298.76,-383 1298.76,-415.8 1322.76,-415.8 1322.76,-383 1298.76,-383"/>
<text xml:space="preserve" text-anchor="start" x="1306.87" y="-396.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1325.76,-383 1325.76,-415.8 1553.47,-415.8 1553.47,-383 1325.76,-383"/>
<text xml:space="preserve" text-anchor="start" x="1328.76" y="-393.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">复用同次实体读取已计算的符号与调用关系</text>
</g>
<!-- diagnostics&#45;&gt;lint -->
<g id="edge4" class="edge">
<title>diagnostics&#45;&gt;lint</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1216.21,-318.59C1351.12,-279.18 1528.86,-227.26 1680.85,-182.87"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1681.45,-185.43 1687.91,-180.81 1679.98,-180.39 1681.45,-185.43"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1279.3,-297.31 1279.3,-336.91 1303.3,-336.91 1303.3,-297.31 1279.3,-297.31"/>
<text xml:space="preserve" text-anchor="start" x="1287.41" y="-313.91" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1306.3,-297.31 1306.3,-336.91 1572.92,-336.91 1572.92,-297.31 1306.3,-297.31"/>
<text xml:space="preserve" text-anchor="start" x="1309.3" y="-319.91" font-family="Arial" font-size="14.00" fill="#c9c9c9">按绑定执行 ScriptLint，再对同一完整图执行一次</text>
<text xml:space="preserve" text-anchor="start" x="1355.97" y="-303.11" font-family="Arial" font-size="14.00" fill="#c9c9c9">CallGraphLint；交付具名诊断</text>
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
<svg width="5244pt" height="1378pt"
 viewBox="0.00 0.00 5244.00 1378.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1363.05)">
<g id="clust1" class="cluster">
<title>cluster_host</title>
<polygon fill="#1a468d" stroke="#1c3979" points="8,-318.8 8,-1340 1858,-1340 1858,-318.8 8,-318.8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-1327.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">工作区 HOST</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_logic</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="40,-350.8 40,-1286.8 1826,-1286.8 1826,-350.8 40,-350.8"/>
<text xml:space="preserve" text-anchor="start" x="48" y="-1273.9" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">HOST 组合根与受控入口</text>
</g>
<g id="clust3" class="cluster">
<title>cluster_entities</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="1866,-8 1866,-632 4602,-632 4602,-8 1866,-8"/>
<text xml:space="preserve" text-anchor="start" x="1874" y="-619.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">第二层：工程实体</text>
</g>
<g id="clust4" class="cluster">
<title>cluster_view_service</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="4640,-358.8 4640,-624 5206,-624 5206,-358.8 4640,-358.8"/>
<text xml:space="preserve" text-anchor="start" x="4648" y="-611.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">第三层：视图关联与交付</text>
</g>
<!-- lifecycle -->
<g id="node1" class="node">
<title>lifecycle</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1314.04,-1225.6 917.96,-1225.6 917.96,-1045.6 1314.04,-1045.6 1314.04,-1225.6"/>
<text xml:space="preserve" text-anchor="start" x="1040.99" y="-1147.6" font-family="Arial" font-size="20.00" fill="#eff6ff">唯一工作区生命周期</text>
<text xml:space="preserve" text-anchor="start" x="938.01" y="-1124.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host.open 建立工作区 Scope 和唯一配置输入；Host.close</text>
<text xml:space="preserve" text-anchor="start" x="1003.48" y="-1106.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">取消调用并释放实体、监听和转换缓存。</text>
</g>
<!-- refresh -->
<g id="node2" class="node">
<title>refresh</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1786.18,-902.8 445.82,-902.8 445.82,-722.8 1786.18,-722.8 1786.18,-902.8"/>
<text xml:space="preserve" text-anchor="start" x="1032.65" y="-851.8" font-family="Arial" font-size="20.00" fill="#eff6ff">唯一文件变化主动调度</text>
<text xml:space="preserve" text-anchor="start" x="878.03" y="-828.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">在唯一工作区 Scope 消费监听批次，主动调用实体分类与源重读，再把实际结果交给</text>
<text xml:space="preserve" text-anchor="start" x="974.3" y="-810.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Views；按 Views 返回的影响调用具名 Preview</text>
<text xml:space="preserve" text-anchor="start" x="911.37" y="-792.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">请求刷新已打开展示。源与派生分类归 Entities，影响计算、files 发布及</text>
<text xml:space="preserve" text-anchor="start" x="924.7" y="-774.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">memory 按需交付归 Views，绘制归 Preview/Renderer。Host</text>
<text xml:space="preserve" text-anchor="start" x="465.87" y="-756.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">在同一工作区串行编排监听批次、编辑提交、资产确认及业务读取触发的实体重建与派生交付，防止较旧结果覆盖较新结果；展示登记与首次内容读取也在此边界衔接，避免漏掉源变化。已处于该边界的调用不重复获取，实体许可释放后</text>
</g>
<!-- composition -->
<g id="node3" class="node">
<title>composition</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1337.78,-570.8 894.22,-570.8 894.22,-390.8 1337.78,-390.8 1337.78,-570.8"/>
<text xml:space="preserve" text-anchor="start" x="1074.33" y="-501.8" font-family="Arial" font-size="20.00" fill="#eff6ff">服务组合根</text>
<text xml:space="preserve" text-anchor="start" x="965.96" y="-478.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">装配唯一 files 与 watcher，等待监听 ready 后创建</text>
<text xml:space="preserve" text-anchor="start" x="914.27" y="-460.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">entities，再装配 conversion、views 与业务；所有业务入口通过同一</text>
<text xml:space="preserve" text-anchor="start" x="950.55" y="-442.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host。组合根拥有服务生命周期，不执行转换或编辑算法。</text>
</g>
<!-- script_sources -->
<g id="node4" class="node">
<title>script_sources</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2423.86,-570.8 1906.14,-570.8 1906.14,-390.8 2423.86,-390.8 2423.86,-570.8"/>
<text xml:space="preserve" text-anchor="start" x="2098.32" y="-492.8" font-family="Arial" font-size="20.00" fill="#eff6ff">脚本来源批量读取</text>
<text xml:space="preserve" text-anchor="start" x="1926.2" y="-469.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">在同一实体许可和逻辑快照下读取选定的内联与仓库来源；复用 BeScript 解析器交付</text>
<text xml:space="preserve" text-anchor="start" x="1992.05" y="-451.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">AST 及原字节。交付前统一复核正文、清单和伴生身份修订。</text>
</g>
<!-- assembly -->
<g id="node5" class="node">
<title>assembly</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2646.12,-228 1905.88,-228 1905.88,-48 2646.12,-48 2646.12,-228"/>
<text xml:space="preserve" text-anchor="start" x="2184.32" y="-150" font-family="Arial" font-size="20.00" fill="#eff6ff">逻辑来源与单次归属装配</text>
<text xml:space="preserve" text-anchor="start" x="2090.1" y="-127" font-family="Arial" font-size="15.00" fill="#bfdbfe">LogicalEntitySources 按格式声明读取来源；EntityAssembly</text>
<text xml:space="preserve" text-anchor="start" x="1925.93" y="-109" font-family="Arial" font-size="15.00" fill="#bfdbfe">私有拥有同次实体、诊断和归属集合，通过实体目录声明登记父级并生成最终快照，查询仅交付只读集合，不跨快照保留状态。</text>
</g>
<!-- refresh_1 -->
<g id="node6" class="node">
<title>refresh_1</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3561.9,-570.8 2534.1,-570.8 2534.1,-390.8 3561.9,-390.8 3561.9,-570.8"/>
<text xml:space="preserve" text-anchor="start" x="2972.99" y="-519.8" font-family="Arial" font-size="20.00" fill="#eff6ff">显式重读与基准交付</text>
<text xml:space="preserve" text-anchor="start" x="3017.99" y="-496.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">接受 Host</text>
<text xml:space="preserve" text-anchor="start" x="2554.15" y="-478.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">传入的精确路径批次，在与提交共享的单次串行许可内分类源与派生路径、重读源目录并取得同次语义基准，一并交付派生路径及实际更新删除标识；派生目录事件保留目录范围供</text>
<text xml:space="preserve" text-anchor="start" x="2953.4" y="-460.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Views 计算受影响产物。重读 IO</text>
<text xml:space="preserve" text-anchor="start" x="2741.69" y="-442.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">失败后由后续源事件或业务读取触发共享的完整重建，以最后成功发布的逻辑快照与重建结果计算实际变化并交</text>
<text xml:space="preserve" text-anchor="start" x="3032.58" y="-424.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host</text>
</g>
<!-- transaction -->
<g id="node7" class="node">
<title>transaction</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4562.14,-570.8 3671.86,-570.8 3671.86,-390.8 4562.14,-390.8 4562.14,-570.8"/>
<text xml:space="preserve" text-anchor="start" x="4058.66" y="-510.8" font-family="Arial" font-size="20.00" fill="#eff6ff">提交与实际重读</text>
<text xml:space="preserve" text-anchor="start" x="4011.53" y="-487.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">接受 Editing 的唯一 EntityChange</text>
<text xml:space="preserve" text-anchor="start" x="3882.36" y="-469.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">候选；在实体串行边界核对文件、目录和固定输入的完整读取基准，经 Schematics</text>
<text xml:space="preserve" text-anchor="start" x="3691.92" y="-451.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">提交实际文件，再重读实际结果更新文件派生快照并交付更新删除标识。写入中途失败仍重读实际文件，保留写入与重读的错误事实；成功交付实际结果供</text>
<text xml:space="preserve" text-anchor="start" x="4080.74" y="-433.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 刷新。</text>
</g>
<!-- state -->
<g id="node8" class="node">
<title>state</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3330.61,-228 2765.39,-228 2765.39,-48 3330.61,-48 3330.61,-228"/>
<text xml:space="preserve" text-anchor="start" x="2981.32" y="-159" font-family="Arial" font-size="20.00" fill="#eff6ff">文件派生实体快照</text>
<text xml:space="preserve" text-anchor="start" x="2798.79" y="-136" font-family="Arial" font-size="15.00" fill="#bfdbfe">工程文件是唯一权威；MST 持有文件派生快照和不可变逻辑快照，提供快照替换、读取及</text>
<text xml:space="preserve" text-anchor="start" x="3029.25" y="-118" font-family="Arial" font-size="15.00" fill="#bfdbfe">GUID</text>
<text xml:space="preserve" text-anchor="start" x="2785.45" y="-100" font-family="Arial" font-size="15.00" fill="#bfdbfe">身份查询。重读、语义装配、完整基准读取与派生文件发布由实体服务编排，不进入状态容器。</text>
</g>
<!-- refresh_2 -->
<g id="node9" class="node">
<title>refresh_2</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5174.35,-570.8 4671.65,-570.8 4671.65,-390.8 5174.35,-390.8 5174.35,-570.8"/>
<text xml:space="preserve" text-anchor="start" x="4872.99" y="-519.8" font-family="Arial" font-size="20.00" fill="#eff6ff">唯一派生刷新</text>
<text xml:space="preserve" text-anchor="start" x="4691.7" y="-496.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 提供同次实体基准、源更新删除、派生路径及各展示登记的实际依赖。Views</text>
<text xml:space="preserve" text-anchor="start" x="4698.78" y="-478.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">调用共享转换并返回派生视图、删除路径和受影响的展示登记。files 的 Canvas</text>
<text xml:space="preserve" text-anchor="start" x="4713.34" y="-460.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">HTML 发布前交付具名视图给 Host，Host 以固定 1080×2160、时间 0</text>
<text xml:space="preserve" text-anchor="start" x="4739.21" y="-442.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">和组合根字体及后端调用 Preview，再将同次 PNG 交回 Views</text>
<text xml:space="preserve" text-anchor="start" x="4735.87" y="-424.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">嵌入展示壳并经实体发布或纠偏。Views 维护成功发布的 Canvas</text>
</g>
<!-- files -->
<g id="node10" class="node">
<title>files</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="930.61,-228 315.39,-228 315.39,-48 930.61,-48 930.61,-228"/>
<text xml:space="preserve" text-anchor="start" x="531.32" y="-168" font-family="Arial" font-size="20.00" fill="#eff6ff">第一层：文件管理与监听</text>
<text xml:space="preserve" text-anchor="start" x="335.44" y="-145" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有唯一工程根并提供原始字节、实际元数据、目录枚举及四类文件变更原语；实体层唯一编排工程业务</text>
<text xml:space="preserve" text-anchor="start" x="415.03" y="-127" font-family="Arial" font-size="15.00" fill="#bfdbfe">IO。仅有一份工作区 Effect Cache 管理有界字节内容，键为含 revision</text>
<text xml:space="preserve" text-anchor="start" x="421.69" y="-109" font-family="Arial" font-size="15.00" fill="#bfdbfe">的 FileMetadata；Chokidar 提供实际变化目录批次；Host 在工作区</text>
<text xml:space="preserve" text-anchor="start" x="430.87" y="-91" font-family="Arial" font-size="15.00" fill="#bfdbfe">Scope 内装配并单一消费监听，文件层不解析实体或驱动上层业务。</text>
</g>
<!-- invocations -->
<g id="node11" class="node">
<title>invocations</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1595.19,-228 1040.81,-228 1040.81,-48 1595.19,-48 1595.19,-228"/>
<text xml:space="preserve" text-anchor="start" x="1259.66" y="-159" font-family="Arial" font-size="20.00" fill="#eff6ff">调用记录与取消</text>
<text xml:space="preserve" text-anchor="start" x="1120.86" y="-136" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 单侧提交具名开始和结束事件；本服务仅拥有同一工作区 Scope</text>
<text xml:space="preserve" text-anchor="start" x="1060.86" y="-118" font-family="Arial" font-size="15.00" fill="#bfdbfe">的调用标识、时间、结果状态与诊断记录，主动交付只读记录。业务执行及取消归 Host 原生</text>
<text xml:space="preserve" text-anchor="start" x="1096.7" y="-100" font-family="Arial" font-size="15.00" fill="#bfdbfe">Scope，记录不接收回调或完整请求响应，不建立第二执行器；关闭释放记录。</text>
</g>
<!-- lifecycle&#45;&gt;refresh -->
<g id="edge1" class="edge">
<title>lifecycle&#45;&gt;refresh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1116,-1045.67C1116,-1004.47 1116,-955.36 1116,-912.97"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1118.63,-913.16 1116,-905.66 1113.38,-913.16 1118.63,-913.16"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1116,-962.8 1116,-985.6 1321.17,-985.6 1321.17,-962.8 1116,-962.8"/>
<text xml:space="preserve" text-anchor="start" x="1119" y="-968.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">启动工作区 Scope 内的单一监听消费</text>
</g>
<!-- lifecycle&#45;&gt;composition -->
<g id="edge2" class="edge">
<title>lifecycle&#45;&gt;composition</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M918.15,-1109.92C687.23,-1076.57 326.45,-1008.8 244.97,-902.8 60.43,-662.72 567.84,-551.99 884.1,-507.49"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="884.27,-510.12 891.34,-506.48 883.55,-504.92 884.27,-510.12"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="244.97,-801.4 244.97,-824.2 391,-824.2 391,-801.4 244.97,-801.4"/>
<text xml:space="preserve" text-anchor="start" x="247.97" y="-807.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">建立与释放同一工作区服务</text>
</g>
<!-- refresh&#45;&gt;composition -->
<g id="edge4" class="edge">
<title>refresh&#45;&gt;composition</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1116,-722.93C1116,-679.1 1116,-626.08 1116,-580.94"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1118.63,-581.07 1116,-573.57 1113.38,-581.07 1118.63,-581.07"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1116,-640 1116,-662.8 1250.36,-662.8 1250.36,-640 1116,-640"/>
<text xml:space="preserve" text-anchor="start" x="1119" y="-645.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取同一工作区共享实例</text>
</g>
<!-- refresh&#45;&gt;refresh_1 -->
<g id="edge5" class="edge">
<title>refresh&#45;&gt;refresh_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1786.03,-740.6C2007.61,-712.49 2254.78,-676.2 2479,-632 2561,-615.84 2648.69,-594.67 2730.06,-573.34"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2730.44,-575.96 2737.02,-571.51 2729.1,-570.88 2730.44,-575.96"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2406.33,-640 2406.33,-662.8 2657.38,-662.8 2657.38,-640 2406.33,-640"/>
<text xml:space="preserve" text-anchor="start" x="2409.33" y="-645.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">交付精确变化路径，接收源重读及派生分类结果</text>
</g>
<!-- refresh&#45;&gt;refresh_2 -->
<g id="edge6" class="edge">
<title>refresh&#45;&gt;refresh_2</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1786.09,-810.78C2652.44,-803.71 4111.37,-770.66 4629,-632 4676.68,-619.23 4725.56,-598.05 4769.42,-575.57"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4770.57,-577.93 4776.02,-572.15 4768.15,-573.27 4770.57,-577.93"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4581.33,-640 4581.33,-662.8 4931.96,-662.8 4931.96,-640 4581.33,-640"/>
<text xml:space="preserve" text-anchor="start" x="4584.33" y="-645.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">把同次实体重读和展示依赖交给 Views，消费派生视图及预览影响</text>
</g>
<!-- composition&#45;&gt;files -->
<g id="edge7" class="edge">
<title>composition&#45;&gt;files</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M929.39,-350.8C873.23,-311.98 812.66,-270.11 760.31,-233.92"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="761.88,-231.81 754.21,-229.7 758.89,-236.13 761.88,-231.81"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="557.45,-289.28 557.45,-312.08 840.4,-312.08 840.4,-289.28 557.45,-289.28"/>
<text xml:space="preserve" text-anchor="start" x="560.45" y="-295.08" font-family="Arial" font-size="14.00" fill="#c9c9c9">Host 装配并单一消费文件变化；工程业务 IO 归实体</text>
</g>
<!-- composition&#45;&gt;invocations -->
<g id="edge8" class="edge">
<title>composition&#45;&gt;invocations</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1192.46,-350.8C1214.87,-312.99 1239,-272.29 1260.05,-236.77"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1262.26,-238.19 1263.82,-230.4 1257.74,-235.52 1262.26,-238.19"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1001.2,-289.3 1001.2,-312.1 1228.91,-312.1 1228.91,-289.3 1001.2,-289.3"/>
<text xml:space="preserve" text-anchor="start" x="1004.2" y="-295.1" font-family="Arial" font-size="14.00" fill="#c9c9c9">外部请求登记结果与取消；状态刷新只读取</text>
</g>
<!-- script_sources&#45;&gt;assembly -->
<!-- refresh_1&#45;&gt;state -->
<g id="edge9" class="edge">
<title>refresh_1&#45;&gt;state</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3048,-391.15C3048,-344.29 3048,-286.63 3048,-238.28"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3050.63,-238.33 3048,-230.83 3045.38,-238.33 3050.63,-238.33"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3048,-288 3048,-310.8 3229.03,-310.8 3229.03,-288 3048,-288"/>
<text xml:space="preserve" text-anchor="start" x="3051" y="-293.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">比较实际重读前后的逻辑实体事实</text>
</g>
<!-- transaction&#45;&gt;state -->
<g id="edge10" class="edge">
<title>transaction&#45;&gt;state</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3841.68,-390.85C3768.67,-367.34 3689.87,-342.05 3617,-318.8 3527.1,-290.12 3429.14,-259.09 3340.24,-231.01"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3341.11,-228.53 3333.16,-228.78 3339.53,-233.54 3341.11,-228.53"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3586.4,-288 3586.4,-310.8 3825.78,-310.8 3825.78,-288 3586.4,-288"/>
<text xml:space="preserve" text-anchor="start" x="3589.4" y="-293.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">提交收尾重读实际文件并更新快照或错误结果</text>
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
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2837.67,-1844.4 1782.33,-1844.4 1782.33,-1664.4 2837.67,-1664.4 2837.67,-1844.4"/>
<text xml:space="preserve" text-anchor="start" x="2259.99" y="-1775.4" font-family="Arial" font-size="20.00" fill="#eff6ff">语言查询业务</text>
<text xml:space="preserve" text-anchor="start" x="1822.4" y="-1752.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">输入工程相对文档标识、文本版本、完整基准与取消信号，按查询种类接收位置或文档范围；读取同次实体、分析和诊断，交付定义、引用、悬停、诊断、文档链接、符号及语义</text>
<text xml:space="preserve" text-anchor="start" x="1802.38" y="-1734.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">token。文档来源与方法绑定分别确定；共享源码查询保留全部实际引用作用域，零件视图使用对应绑定。结果携带文档版本和实际依赖，源定位与生成视图坐标按真实映射交付；LSP</text>
<text xml:space="preserve" text-anchor="start" x="2097.46" y="-1716.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">接入层只转换标准消息。实体层拥有工程状态，查询结果不产生第二状态树。</text>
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
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2521.35,-1189.6 2098.65,-1189.6 2098.65,-1009.6 2521.35,-1009.6 2521.35,-1189.6"/>
<text xml:space="preserve" text-anchor="start" x="2276.66" y="-1102.6" font-family="Arial" font-size="20.00" fill="#eff6ff">诊断业务</text>
<text xml:space="preserve" text-anchor="start" x="2118.71" y="-1079.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">按受控入口读取实体与同次分析，执行脚本和调用图 Lint 并交付诊断</text>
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
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2837.4,-1722.05C3207.29,-1685.05 3636,-1604.98 3636,-1432.6 3636,-1432.6 3636,-1432.6 3636,-453 3636,-307.61 3262.81,-221.08 2961.83,-174.93"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2962.4,-172.36 2954.59,-173.83 2961.61,-177.55 2962.4,-172.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3636,-926.8 3636,-949.6 3805.37,-949.6 3805.37,-926.8 3636,-926.8"/>
<text xml:space="preserve" text-anchor="start" x="3639" y="-932.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取同次分析的绑定与调用关系</text>
</g>
<!-- language&#45;&gt;view_service -->
<g id="edge1" class="edge">
<title>language&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1900.69,-1664.46C1848.29,-1647.41 1796.26,-1627.5 1748.32,-1604.4 1706.21,-1584.11 1664.03,-1555.75 1627.43,-1527.9"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1629.17,-1525.93 1621.63,-1523.44 1625.98,-1530.09 1629.17,-1525.93"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1748.32,-1581.6 1748.32,-1604.4 1850,-1604.4 1850,-1581.6 1748.32,-1581.6"/>
<text xml:space="preserve" text-anchor="start" x="1751.32" y="-1587.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取 TS 派生坐标</text>
</g>
<!-- language&#45;&gt;diagnostics -->
<g id="edge2" class="edge">
<title>language&#45;&gt;diagnostics</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2310,-1664.68C2310,-1543.38 2310,-1326.41 2310,-1199.84"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2312.63,-1199.91 2310,-1192.41 2307.38,-1199.91 2312.63,-1199.91"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2310,-1420.2 2310,-1443 2467.7,-1443 2467.7,-1420.2 2310,-1420.2"/>
<text xml:space="preserve" text-anchor="start" x="2313" y="-1426" font-family="Arial" font-size="14.00" fill="#c9c9c9">共享诊断服务和唯一结果类型</text>
</g>
<!-- language&#45;&gt;lint -->
<g id="edge3" class="edge">
<title>language&#45;&gt;lint</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2383.86,-1664.42C2506.6,-1516.42 2760.13,-1210.17 2973,-949.6 2992.82,-925.34 3014.14,-899.07 3033.99,-874.55"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3035.79,-876.49 3038.47,-869.01 3031.71,-873.19 3035.79,-876.49"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2714.43,-1258.8 2714.43,-1281.6 2837.12,-1281.6 2837.12,-1258.8 2714.43,-1258.8"/>
<text xml:space="preserve" text-anchor="start" x="2717.43" y="-1264.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">保留纯检查诊断及来源</text>
</g>
<!-- language&#45;&gt;entities -->
<g id="edge4" class="edge">
<title>language&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2260.73,-1664.43C2178.91,-1520.15 2005.84,-1229.18 1823,-1009.6 1783.23,-961.84 1734.45,-913.66 1691.05,-873.69"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1692.83,-871.76 1685.53,-868.63 1689.28,-875.63 1692.83,-871.76"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2024.18,-1258.8 2024.18,-1281.6 2181.87,-1281.6 2181.87,-1258.8 2024.18,-1258.8"/>
<text xml:space="preserve" text-anchor="start" x="2027.18" y="-1264.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">共享实体服务与完整读取基准</text>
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
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2360.94,-1009.77C2383.45,-967.54 2408.69,-915.69 2426,-866.8 2504.3,-645.7 2552.39,-373.32 2574.18,-229.98"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2576.73,-230.69 2575.25,-222.88 2571.54,-229.91 2576.73,-230.69"/>
</g>
<!-- diagnostics&#45;&gt;lint -->
<g id="edge9" class="edge">
<title>diagnostics&#45;&gt;lint</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2521.24,-1014.1C2631.61,-969.96 2766.9,-915.84 2880.15,-870.54"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2880.85,-873.09 2886.84,-867.86 2878.9,-868.21 2880.85,-873.09"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2735.05,-926.8 2735.05,-949.6 2945.66,-949.6 2945.66,-926.8 2735.05,-926.8"/>
<text xml:space="preserve" text-anchor="start" x="2738.05" y="-932.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">调用纯检查，诊断状态归 Diagnostics</text>
</g>
<!-- diagnostics&#45;&gt;entities -->
<g id="edge10" class="edge">
<title>diagnostics&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2155.19,-1009.68C2103.46,-981.54 2044.97,-951.39 1990,-926.8 1945.94,-907.09 1898.4,-887.96 1851.86,-870.34"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1853.03,-867.98 1845.08,-867.79 1851.18,-872.89 1853.03,-867.98"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2034.77,-926.8 2034.77,-949.6 2157.46,-949.6 2157.46,-926.8 2034.77,-926.8"/>
<text xml:space="preserve" text-anchor="start" x="2037.77" y="-932.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">诊断主动读取实体快照</text>
</g>
<!-- diagnostics&#45;&gt;semantic -->
<g id="edge11" class="edge">
<title>diagnostics&#45;&gt;semantic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2292.89,-1009.79C2269.88,-890.38 2229.11,-678.73 2205.12,-554.23"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2207.7,-553.78 2203.71,-546.91 2202.55,-554.77 2207.7,-553.78"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2264.36,-765.4 2264.36,-788.2 2398.72,-788.2 2398.72,-765.4 2264.36,-765.4"/>
<text xml:space="preserve" text-anchor="start" x="2267.36" y="-771.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取已装配的零件上下文</text>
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
<svg width="5307pt" height="912pt"
 viewBox="0.00 0.00 5307.00 912.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 897.25)">
<g id="clust1" class="cluster">
<title>cluster_entities</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-261 8,-874.2 2744,-874.2 2744,-261 8,-261"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-861.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">第二层：工程实体</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_conversion</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="2752,-261 2752,-542.2 3988,-542.2 3988,-261 2752,-261"/>
<text xml:space="preserve" text-anchor="start" x="2760" y="-529.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">仅缓存状态的转换服务</text>
</g>
<g id="clust3" class="cluster">
<title>cluster_analysis</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="4025,-269 4025,-534.2 4817,-534.2 4817,-269 4025,-269"/>
<text xml:space="preserve" text-anchor="start" x="4033" y="-521.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">纯符号表与调用图</text>
</g>
<!-- script_sources -->
<g id="node1" class="node">
<title>script_sources</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="565.86,-813 48.14,-813 48.14,-633 565.86,-633 565.86,-813"/>
<text xml:space="preserve" text-anchor="start" x="240.32" y="-735" font-family="Arial" font-size="20.00" fill="#eff6ff">脚本来源批量读取</text>
<text xml:space="preserve" text-anchor="start" x="68.2" y="-712" font-family="Arial" font-size="15.00" fill="#bfdbfe">在同一实体许可和逻辑快照下读取选定的内联与仓库来源；复用 BeScript 解析器交付</text>
<text xml:space="preserve" text-anchor="start" x="134.05" y="-694" font-family="Arial" font-size="15.00" fill="#bfdbfe">AST 及原字节。交付前统一复核正文、清单和伴生身份修订。</text>
</g>
<!-- assembly -->
<g id="node2" class="node">
<title>assembly</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="788.12,-481 47.88,-481 47.88,-301 788.12,-301 788.12,-481"/>
<text xml:space="preserve" text-anchor="start" x="326.32" y="-403" font-family="Arial" font-size="20.00" fill="#eff6ff">逻辑来源与单次归属装配</text>
<text xml:space="preserve" text-anchor="start" x="232.1" y="-380" font-family="Arial" font-size="15.00" fill="#bfdbfe">LogicalEntitySources 按格式声明读取来源；EntityAssembly</text>
<text xml:space="preserve" text-anchor="start" x="67.93" y="-362" font-family="Arial" font-size="15.00" fill="#bfdbfe">私有拥有同次实体、诊断和归属集合，通过实体目录声明登记父级并生成最终快照，查询仅交付只读集合，不跨快照保留状态。</text>
</g>
<!-- refresh -->
<g id="node3" class="node">
<title>refresh</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1703.9,-813 676.1,-813 676.1,-633 1703.9,-633 1703.9,-813"/>
<text xml:space="preserve" text-anchor="start" x="1114.99" y="-762" font-family="Arial" font-size="20.00" fill="#eff6ff">显式重读与基准交付</text>
<text xml:space="preserve" text-anchor="start" x="1159.99" y="-739" font-family="Arial" font-size="15.00" fill="#bfdbfe">接受 Host</text>
<text xml:space="preserve" text-anchor="start" x="696.15" y="-721" font-family="Arial" font-size="15.00" fill="#bfdbfe">传入的精确路径批次，在与提交共享的单次串行许可内分类源与派生路径、重读源目录并取得同次语义基准，一并交付派生路径及实际更新删除标识；派生目录事件保留目录范围供</text>
<text xml:space="preserve" text-anchor="start" x="1095.4" y="-703" font-family="Arial" font-size="15.00" fill="#bfdbfe">Views 计算受影响产物。重读 IO</text>
<text xml:space="preserve" text-anchor="start" x="883.69" y="-685" font-family="Arial" font-size="15.00" fill="#bfdbfe">失败后由后续源事件或业务读取触发共享的完整重建，以最后成功发布的逻辑快照与重建结果计算实际变化并交</text>
<text xml:space="preserve" text-anchor="start" x="1174.58" y="-667" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host</text>
</g>
<!-- transaction -->
<g id="node4" class="node">
<title>transaction</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2704.14,-813 1813.86,-813 1813.86,-633 2704.14,-633 2704.14,-813"/>
<text xml:space="preserve" text-anchor="start" x="2200.66" y="-753" font-family="Arial" font-size="20.00" fill="#eff6ff">提交与实际重读</text>
<text xml:space="preserve" text-anchor="start" x="2153.53" y="-730" font-family="Arial" font-size="15.00" fill="#bfdbfe">接受 Editing 的唯一 EntityChange</text>
<text xml:space="preserve" text-anchor="start" x="2024.36" y="-712" font-family="Arial" font-size="15.00" fill="#bfdbfe">候选；在实体串行边界核对文件、目录和固定输入的完整读取基准，经 Schematics</text>
<text xml:space="preserve" text-anchor="start" x="1833.92" y="-694" font-family="Arial" font-size="15.00" fill="#bfdbfe">提交实际文件，再重读实际结果更新文件派生快照并交付更新删除标识。写入中途失败仍重读实际文件，保留写入与重读的错误事实；成功交付实际结果供</text>
<text xml:space="preserve" text-anchor="start" x="2222.74" y="-676" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 刷新。</text>
</g>
<!-- state -->
<g id="node5" class="node">
<title>state</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2006.61,-481 1441.39,-481 1441.39,-301 2006.61,-301 2006.61,-481"/>
<text xml:space="preserve" text-anchor="start" x="1657.32" y="-412" font-family="Arial" font-size="20.00" fill="#eff6ff">文件派生实体快照</text>
<text xml:space="preserve" text-anchor="start" x="1474.79" y="-389" font-family="Arial" font-size="15.00" fill="#bfdbfe">工程文件是唯一权威；MST 持有文件派生快照和不可变逻辑快照，提供快照替换、读取及</text>
<text xml:space="preserve" text-anchor="start" x="1705.25" y="-371" font-family="Arial" font-size="15.00" fill="#bfdbfe">GUID</text>
<text xml:space="preserve" text-anchor="start" x="1461.45" y="-353" font-family="Arial" font-size="15.00" fill="#bfdbfe">身份查询。重读、语义装配、完整基准读取与派生文件发布由实体服务编排，不进入状态容器。</text>
</g>
<!-- ts -->
<g id="node6" class="node">
<title>ts</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3312.11,-481 2791.89,-481 2791.89,-301 3312.11,-301 3312.11,-481"/>
<text xml:space="preserve" text-anchor="start" x="2958.65" y="-421" font-family="Arial" font-size="20.00" fill="#eff6ff">零件与 TS 视图双向转换</text>
<text xml:space="preserve" text-anchor="start" x="2897.8" y="-398" font-family="Arial" font-size="15.00" fill="#bfdbfe">内部零件实体与 TS 视图双向转换，消费完整 Context</text>
<text xml:space="preserve" text-anchor="start" x="2811.95" y="-380" font-family="Arial" font-size="15.00" fill="#bfdbfe">和显式语义依据，以同次打印状态交付正文、位置映射与独立索引声明。共享 Canvas</text>
<text xml:space="preserve" text-anchor="start" x="2866.12" y="-362" font-family="Arial" font-size="15.00" fill="#bfdbfe">服务完成内联双向转换。工作区 Scope 按零件路径持有官方 AST</text>
<text xml:space="preserve" text-anchor="start" x="2920.72" y="-344" font-family="Arial" font-size="15.00" fill="#bfdbfe">与片段状态，视图层统一驱动更新、删除与释放</text>
</g>
<!-- html -->
<g id="node7" class="node">
<title>html</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3947.61,-481 3422.39,-481 3422.39,-301 3947.61,-301 3947.61,-481"/>
<text xml:space="preserve" text-anchor="start" x="3537.74" y="-430" font-family="Arial" font-size="20.00" fill="#eff6ff">独立 Canvas 与 HTML 视图双向转换</text>
<text xml:space="preserve" text-anchor="start" x="3502.85" y="-407" font-family="Arial" font-size="15.00" fill="#bfdbfe">工作区 Layer 取得共享 CanvasConversion，无状态组合独立</text>
<text xml:space="preserve" text-anchor="start" x="3442.45" y="-389" font-family="Arial" font-size="15.00" fill="#bfdbfe">Canvas 实体与视图相对路径，复用既有片段转换及固定文档壳交付完整 HTML/XML</text>
<text xml:space="preserve" text-anchor="start" x="3489.96" y="-371" font-family="Arial" font-size="15.00" fill="#bfdbfe">视图；反向读取当前文本并保持原实体身份、来源及完整基准。Views</text>
<text xml:space="preserve" text-anchor="start" x="3466.2" y="-353" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一调度交付与持久化；缓存、资源读取和 Scope 由共享服务拥有，PNG 由</text>
<text xml:space="preserve" text-anchor="start" x="3591.63" y="-335" font-family="Arial" font-size="15.00" fill="#bfdbfe">Preview/Renderer 独立交付。</text>
</g>
<!-- logic -->
<g id="node8" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4784.87,-481 4057.13,-481 4057.13,-301 4784.87,-301 4784.87,-481"/>
<text xml:space="preserve" text-anchor="start" x="4379.33" y="-412" font-family="Arial" font-size="20.00" fill="#eff6ff">纯分析计算</text>
<text xml:space="preserve" text-anchor="start" x="4327.64" y="-389" font-family="Arial" font-size="15.00" fill="#bfdbfe">消费实体快照、第一层 LocalAst</text>
<text xml:space="preserve" text-anchor="start" x="4077.18" y="-371" font-family="Arial" font-size="15.00" fill="#bfdbfe">及显式平台核心类型、方法签名和回调规则，生成零件级符号表、调用边与未解析诊断；平台数据由实体读取时从宿主提供的</text>
<text xml:space="preserve" text-anchor="start" x="4303.48" y="-353" font-family="Arial" font-size="15.00" fill="#bfdbfe">SDK 文档准备，不读取文件、不持有状态</text>
</g>
<!-- editing -->
<g id="node9" class="node">
<title>editing</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3958.46,-813 3411.54,-813 3411.54,-633 3958.46,-633 3958.46,-813"/>
<text xml:space="preserve" text-anchor="start" x="3651.66" y="-753" font-family="Arial" font-size="20.00" fill="#eff6ff">编辑业务</text>
<text xml:space="preserve" text-anchor="start" x="3431.6" y="-730" font-family="Arial" font-size="15.00" fill="#bfdbfe">读取视图原文或快速重构意图与完整基准，按输入反向转换或读取结构化语义，以 Change</text>
<text xml:space="preserve" text-anchor="start" x="3554.94" y="-712" font-family="Arial" font-size="15.00" fill="#bfdbfe">Plan 形成统一 EntityChange/Schematics</text>
<text xml:space="preserve" text-anchor="start" x="3446.2" y="-694" font-family="Arial" font-size="15.00" fill="#bfdbfe">候选，校验后经实体提交。提交后实体重读实际文件，由 Host 主动调用 Views。TS</text>
<text xml:space="preserve" text-anchor="start" x="3503.71" y="-676" font-family="Arial" font-size="15.00" fill="#bfdbfe">编辑已接通原文与基准核对、反向转换、候选分析、提交及刷新。</text>
</g>
<!-- change_plan -->
<g id="node10" class="node">
<title>change_plan</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5277.34,-813 4178.66,-813 4178.66,-633 5277.34,-633 5277.34,-813"/>
<text xml:space="preserve" text-anchor="start" x="4669.66" y="-762" font-family="Arial" font-size="20.00" fill="#eff6ff">变更计划纯计算</text>
<text xml:space="preserve" text-anchor="start" x="4625.47" y="-739" font-family="Arial" font-size="15.00" fill="#bfdbfe">视图编辑、重命名、脚本与 Canvas</text>
<text xml:space="preserve" text-anchor="start" x="4198.72" y="-721" font-family="Arial" font-size="15.00" fill="#bfdbfe">导入导出的无状态纯计算计划。单次同步调用消费同次逻辑快照、完整读取基准、原分析及具名格式编辑、重构意图或实体操作请求，输出既有强类型操作集合、诊断和实际依赖基准。Editing</text>
<text xml:space="preserve" text-anchor="start" x="4618.38" y="-703" font-family="Arial" font-size="15.00" fill="#bfdbfe">调用 Entities 物化内存候选，Entities</text>
<text xml:space="preserve" text-anchor="start" x="4605.05" y="-685" font-family="Arial" font-size="15.00" fill="#bfdbfe">从候选及未改变依赖准备语义输入，Editing</text>
<text xml:space="preserve" text-anchor="start" x="4478.36" y="-667" font-family="Arial" font-size="15.00" fill="#bfdbfe">调用既有纯分析校验候选的受影响绑定后交付；候选不替换工作区快照或写工程。Entities</text>
</g>
<!-- refresh_1 -->
<g id="node11" class="node">
<title>refresh_1</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="669.35,-180 166.65,-180 166.65,0 669.35,0 669.35,-180"/>
<text xml:space="preserve" text-anchor="start" x="367.99" y="-129" font-family="Arial" font-size="20.00" fill="#eff6ff">唯一派生刷新</text>
<text xml:space="preserve" text-anchor="start" x="186.7" y="-106" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 提供同次实体基准、源更新删除、派生路径及各展示登记的实际依赖。Views</text>
<text xml:space="preserve" text-anchor="start" x="193.78" y="-88" font-family="Arial" font-size="15.00" fill="#bfdbfe">调用共享转换并返回派生视图、删除路径和受影响的展示登记。files 的 Canvas</text>
<text xml:space="preserve" text-anchor="start" x="208.34" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">HTML 发布前交付具名视图给 Host，Host 以固定 1080×2160、时间 0</text>
<text xml:space="preserve" text-anchor="start" x="234.21" y="-52" font-family="Arial" font-size="15.00" fill="#bfdbfe">和组合根字体及后端调用 Preview，再将同次 PNG 交回 Views</text>
<text xml:space="preserve" text-anchor="start" x="230.87" y="-34" font-family="Arial" font-size="15.00" fill="#bfdbfe">嵌入展示壳并经实体发布或纠偏。Views 维护成功发布的 Canvas</text>
</g>
<!-- files -->
<g id="node12" class="node">
<title>files</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2031.61,-180 1416.39,-180 1416.39,0 2031.61,0 2031.61,-180"/>
<text xml:space="preserve" text-anchor="start" x="1632.32" y="-120" font-family="Arial" font-size="20.00" fill="#eff6ff">第一层：文件管理与监听</text>
<text xml:space="preserve" text-anchor="start" x="1436.44" y="-97" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有唯一工程根并提供原始字节、实际元数据、目录枚举及四类文件变更原语；实体层唯一编排工程业务</text>
<text xml:space="preserve" text-anchor="start" x="1516.03" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">IO。仅有一份工作区 Effect Cache 管理有界字节内容，键为含 revision</text>
<text xml:space="preserve" text-anchor="start" x="1522.69" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">的 FileMetadata；Chokidar 提供实际变化目录批次；Host 在工作区</text>
<text xml:space="preserve" text-anchor="start" x="1531.87" y="-43" font-family="Arial" font-size="15.00" fill="#bfdbfe">Scope 内装配并单一消费监听，文件层不解析实体或驱动上层业务。</text>
</g>
<!-- script_sources&#45;&gt;assembly -->
<!-- assembly&#45;&gt;refresh_1 -->
<!-- refresh&#45;&gt;state -->
<g id="edge8" class="edge">
<title>refresh&#45;&gt;state</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1333.8,-633.13C1407.42,-587.64 1497.05,-532.25 1571.82,-486.04"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1572.83,-488.51 1577.83,-482.33 1570.07,-484.04 1572.83,-488.51"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1457,-550.2 1457,-573 1638.03,-573 1638.03,-550.2 1457,-550.2"/>
<text xml:space="preserve" text-anchor="start" x="1460" y="-556" font-family="Arial" font-size="14.00" fill="#c9c9c9">比较实际重读前后的逻辑实体事实</text>
</g>
<!-- transaction&#45;&gt;state -->
<g id="edge9" class="edge">
<title>transaction&#45;&gt;state</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2114.93,-633.13C2041.17,-587.64 1951.38,-532.25 1876.46,-486.04"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1878.2,-484.03 1870.44,-482.33 1875.45,-488.5 1878.2,-484.03"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2007.54,-550.2 2007.54,-573 2246.92,-573 2246.92,-550.2 2007.54,-550.2"/>
<text xml:space="preserve" text-anchor="start" x="2010.54" y="-556" font-family="Arial" font-size="14.00" fill="#c9c9c9">提交收尾重读实际文件并更新快照或错误结果</text>
</g>
<!-- state&#45;&gt;files -->
<g id="edge10" class="edge">
<title>state&#45;&gt;files</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1724,-261C1724,-237.31 1724,-212.93 1724,-190.28"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1726.63,-190.34 1724,-182.84 1721.38,-190.34 1726.63,-190.34"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1465.95,-220.25 1465.95,-243.05 1724,-243.05 1724,-220.25 1465.95,-220.25"/>
<text xml:space="preserve" text-anchor="start" x="1468.95" y="-226.05" font-family="Arial" font-size="14.00" fill="#c9c9c9">实体层唯一业务 IO；读取与提交分别授权到文件</text>
</g>
<!-- editing&#45;&gt;ts -->
<g id="edge2" class="edge">
<title>editing&#45;&gt;ts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3514.53,-633.13C3427,-587.5 3320.38,-531.92 3231.58,-485.62"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3233.04,-483.42 3225.18,-482.28 3230.62,-488.08 3233.04,-483.42"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3387.48,-550.2 3387.48,-573 3596.51,-573 3596.51,-550.2 3387.48,-550.2"/>
<text xml:space="preserve" text-anchor="start" x="3390.48" y="-556" font-family="Arial" font-size="14.00" fill="#c9c9c9">核对当前视图并复用 fromTs 反向转换</text>
</g>
<!-- editing&#45;&gt;html -->
<g id="edge3" class="edge">
<title>editing&#45;&gt;html</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3685,-633.13C3685,-589.3 3685,-536.28 3685,-491.14"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3687.63,-491.27 3685,-483.77 3682.38,-491.27 3687.63,-491.27"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3685,-550.2 3685,-573 3963.28,-573 3963.28,-550.2 3685,-550.2"/>
<text xml:space="preserve" text-anchor="start" x="3688" y="-556" font-family="Arial" font-size="14.00" fill="#c9c9c9">复核独立 Canvas 视图并反向转换编辑后的 HTML</text>
</g>
<!-- editing&#45;&gt;logic -->
<g id="edge4" class="edge">
<title>editing&#45;&gt;logic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3883.2,-633.13C3985.39,-587.31 4109.95,-531.47 4213.45,-485.06"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4214.23,-487.59 4220,-482.12 4212.08,-482.8 4214.23,-487.59"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4053,-550.2 4053,-573 4234.03,-573 4234.03,-550.2 4053,-550.2"/>
<text xml:space="preserve" text-anchor="start" x="4056" y="-556" font-family="Arial" font-size="14.00" fill="#c9c9c9">核对原始与候选的符号和调用诊断</text>
</g>
<!-- editing&#45;&gt;change_plan -->
<g id="edge1" class="edge">
<title>editing&#45;&gt;change_plan</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3958.35,-723C4023.57,-723 4095.53,-723 4168.49,-723"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4168.26,-725.63 4175.76,-723 4168.26,-720.38 4168.26,-725.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4013.05,-726 4013.05,-748.8 4124.07,-748.8 4124.07,-726 4013.05,-726"/>
<text xml:space="preserve" text-anchor="start" x="4016.05" y="-731.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">统一变更计划与候选</text>
</g>
<!-- change_plan&#45;&gt;logic -->
<g id="edge5" class="edge">
<title>change_plan&#45;&gt;logic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4645.33,-633.13C4603.69,-588.38 4553.15,-534.05 4510.59,-488.3"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4512.65,-486.66 4505.62,-482.96 4508.8,-490.24 4512.65,-486.66"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4583.71,-550.2 4583.71,-573 4694.73,-573 4694.73,-550.2 4583.71,-550.2"/>
<text xml:space="preserve" text-anchor="start" x="4586.71" y="-556" font-family="Arial" font-size="14.00" fill="#c9c9c9">只读符号表与调用图</text>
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
<svg width="11565pt" height="3416pt"
 viewBox="0.00 0.00 11565.00 3416.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 3401.25)">
<!-- pi_plugin -->
<g id="node1" class="node">
<title>pi_plugin</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="645.32,-3386.2 120.12,-3386.2 120.12,-3206.2 645.32,-3206.2 645.32,-3386.2"/>
<text xml:space="preserve" text-anchor="start" x="321.04" y="-3326.2" font-family="Arial" font-size="20.00" fill="#eff6ff">Pi 官方扩展适配</text>
<text xml:space="preserve" text-anchor="start" x="197.28" y="-3303.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Pi 进程内加载扩展；会话开始创建 memory Host 与回环 HTTP</text>
<text xml:space="preserve" text-anchor="start" x="225.61" y="-3285.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">MCP，使用官方 registerMcpServer 消费唯一 MCP</text>
<text xml:space="preserve" text-anchor="start" x="140.18" y="-3267.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">工具合同。会话结束注销连接并释放 Host；文本、HTML/XML、PNG 和错误由官方</text>
<text xml:space="preserve" text-anchor="start" x="326.47" y="-3249.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">MCP 客户端交付。</text>
</g>
<!-- host -->
<g id="node2" class="node">
<title>host</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4981.83,-3063.4 4441.62,-3063.4 4441.62,-2883.4 4981.83,-2883.4 4981.83,-3063.4"/>
<text xml:space="preserve" text-anchor="start" x="4663.38" y="-2985.4" font-family="Arial" font-size="20.00" fill="#eff6ff">工作区 Host</text>
<text xml:space="preserve" text-anchor="start" x="4461.67" y="-2962.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">拥有单工作区服务生命周期、共享装配与受控入口；领域事实由实体服务提供。共享文件和</text>
<text xml:space="preserve" text-anchor="start" x="4488.74" y="-2944.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">Canvas 测试资源由 test_support 单独承载，供各现役测试主动持有和释放。</text>
</g>
<!-- mcp -->
<g id="node3" class="node">
<title>mcp</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="973.24,-2740.6 432.21,-2740.6 432.21,-2560.6 973.24,-2560.6 973.24,-2740.6"/>
<text xml:space="preserve" text-anchor="start" x="644.38" y="-2662.6" font-family="Arial" font-size="20.00" fill="#eff6ff">MCP 协议接入</text>
<text xml:space="preserve" text-anchor="start" x="459.34" y="-2639.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">提供协议工具与传输接入；领域操作经 Host，不直接访问工程文件。预览消费 Host 的</text>
<text xml:space="preserve" text-anchor="start" x="452.26" y="-2621.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">PNG，资产结果消费任务交付的已校验原图及实际 MIME，协议边界编码原生图像内容。</text>
</g>
<!-- config -->
<g id="node4" class="node">
<title>config</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="933.81,-1449.4 593.64,-1449.4 593.64,-1269.4 933.81,-1269.4 933.81,-1449.4"/>
<text xml:space="preserve" text-anchor="start" x="688.71" y="-1362.4" font-family="Arial" font-size="20.00" fill="#eff6ff">配置来源抽象与实现</text>
<text xml:space="preserve" text-anchor="start" x="613.69" y="-1339.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">定义只读配置来源合同；默认值由前端原生配置声明。</text>
</g>
<!-- lint_tests -->
<g id="node5" class="node">
<title>lint_tests</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="10422.59,-3386.2 9744.85,-3386.2 9744.85,-3206.2 10422.59,-3206.2 10422.59,-3386.2"/>
<text xml:space="preserve" text-anchor="start" x="10000.37" y="-3308.2" font-family="Arial" font-size="20.00" fill="#eff6ff">脚本静态检查合同测试</text>
<text xml:space="preserve" text-anchor="start" x="9993.28" y="-3285.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">以真实解析、完整零件 Context</text>
<text xml:space="preserve" text-anchor="start" x="9764.91" y="-3267.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">和调用分析验证规则结果、来源定位、多绑定作用域、直接及潜在递归，以独立预期与属性输入验证错误发现能力。</text>
</g>
<!-- lint_test_support -->
<g id="node6" class="node">
<title>lint_test_support</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="10786.58,-2417.8 10258.87,-2417.8 10258.87,-2237.8 10786.58,-2237.8 10786.58,-2417.8"/>
<text xml:space="preserve" text-anchor="start" x="10439.37" y="-2330.8" font-family="Arial" font-size="20.00" fill="#eff6ff">纯检查结构化测试输入</text>
<text xml:space="preserve" text-anchor="start" x="10278.93" y="-2307.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">复用正式解析器和分析器构造共享源码及多零件绑定；只持有测试所需的显式工程模型。</text>
</g>
<!-- lint -->
<g id="node7" class="node">
<title>lint</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="10080.34,-2095 9365.1,-2095 9365.1,-1915 10080.34,-1915 10080.34,-2095"/>
<text xml:space="preserve" text-anchor="start" x="9647.71" y="-2026" font-family="Arial" font-size="20.00" fill="#eff6ff">脚本静态检查纯计算</text>
<text xml:space="preserve" text-anchor="start" x="9531.42" y="-2003" font-family="Arial" font-size="15.00" fill="#bfdbfe">消费同次结构化输入；ScriptLint 按方法绑定检查 LocalAst 与完整</text>
<text xml:space="preserve" text-anchor="start" x="9644.77" y="-1985" font-family="Arial" font-size="15.00" fill="#bfdbfe">Context，CallGraphLint</text>
<text xml:space="preserve" text-anchor="start" x="9385.16" y="-1967" font-family="Arial" font-size="15.00" fill="#bfdbfe">每次对完整分析执行一次跨方法检查，共用具名诊断合同。规则不读取工程、不重新解析或构建调用图、不持有诊断状态。</text>
</g>
<!-- script -->
<g id="node8" class="node">
<title>script</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="9435.41,-1772.2 8926.04,-1772.2 8926.04,-1592.2 9435.41,-1592.2 9435.41,-1772.2"/>
<text xml:space="preserve" text-anchor="start" x="9105.7" y="-1694.2" font-family="Arial" font-size="20.00" fill="#eff6ff">BEScript 纯计算包</text>
<text xml:space="preserve" text-anchor="start" x="8946.1" y="-1671.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">数据合同与三层纯转换设计分开登记；纯转换函数不读取工程或拥有跨请求缓存，TS</text>
<text xml:space="preserve" text-anchor="start" x="9049.45" y="-1653.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">视图转换服务持有缓存状态并传入完整语义依据</text>
</g>
<!-- language_tests -->
<g id="node9" class="node">
<title>language_tests</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="8789.33,-3386.2 8314.12,-3386.2 8314.12,-3206.2 8789.33,-3206.2 8789.33,-3386.2"/>
<text xml:space="preserve" text-anchor="start" x="8485.04" y="-3299.2" font-family="Arial" font-size="20.00" fill="#eff6ff">语言查询合同测试</text>
<text xml:space="preserve" text-anchor="start" x="8334.17" y="-3276.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">真实实体与诊断 Layer 装配，验证缺少 SDK 时的请求保真及源工程零写入。</text>
</g>
<!-- language -->
<g id="node10" class="node">
<title>language</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="7975.39,-2740.6 6920.05,-2740.6 6920.05,-2560.6 7975.39,-2560.6 7975.39,-2740.6"/>
<text xml:space="preserve" text-anchor="start" x="7397.71" y="-2671.6" font-family="Arial" font-size="20.00" fill="#eff6ff">语言查询业务</text>
<text xml:space="preserve" text-anchor="start" x="6960.13" y="-2648.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">输入工程相对文档标识、文本版本、完整基准与取消信号，按查询种类接收位置或文档范围；读取同次实体、分析和诊断，交付定义、引用、悬停、诊断、文档链接、符号及语义</text>
<text xml:space="preserve" text-anchor="start" x="6940.11" y="-2630.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">token。文档来源与方法绑定分别确定；共享源码查询保留全部实际引用作用域，零件视图使用对应绑定。结果携带文档版本和实际依赖，源定位与生成视图坐标按真实映射交付；LSP</text>
<text xml:space="preserve" text-anchor="start" x="7235.18" y="-2612.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">接入层只转换标准消息。实体层拥有工程状态，查询结果不产生第二状态树。</text>
</g>
<!-- diagnostics -->
<g id="node11" class="node">
<title>diagnostics</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="9173.07,-2417.8 8750.37,-2417.8 8750.37,-2237.8 9173.07,-2237.8 9173.07,-2417.8"/>
<text xml:space="preserve" text-anchor="start" x="8928.38" y="-2330.8" font-family="Arial" font-size="20.00" fill="#eff6ff">诊断业务</text>
<text xml:space="preserve" text-anchor="start" x="8770.43" y="-2307.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">按受控入口读取实体与同次分析，执行脚本和调用图 Lint 并交付诊断</text>
</g>
<!-- view_service -->
<g id="node12" class="node">
<title>view_service</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="6562.83,-1772.2 6062.61,-1772.2 6062.61,-1592.2 6562.83,-1592.2 6562.83,-1772.2"/>
<text xml:space="preserve" text-anchor="start" x="6221.04" y="-1712.2" font-family="Arial" font-size="20.00" fill="#eff6ff">第三层：视图关联与交付</text>
<text xml:space="preserve" text-anchor="start" x="6082.67" y="-1689.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context</text>
<text xml:space="preserve" text-anchor="start" x="6148.11" y="-1671.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">与基准，经共享转换交付视图。files 在启动时对照已有 TS</text>
<text xml:space="preserve" text-anchor="start" x="6098.1" y="-1653.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory</text>
<text xml:space="preserve" text-anchor="start" x="6162.69" y="-1635.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">按需读取。缓存归转换服务，源数据与派生数据隔离。</text>
</g>
<!-- conversion -->
<g id="node13" class="node">
<title>conversion</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="8749.08,-1449.4 8196.37,-1449.4 8196.37,-1269.4 8749.08,-1269.4 8749.08,-1449.4"/>
<text xml:space="preserve" text-anchor="start" x="8389.37" y="-1362.4" font-family="Arial" font-size="20.00" fill="#eff6ff">仅缓存状态的转换服务</text>
<text xml:space="preserve" text-anchor="start" x="8216.42" y="-1339.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">组织共享转换缓存与完整语义输入；工程文件是唯一权威，实体层负责文件派生快照和写入。</text>
</g>
<!-- entities -->
<g id="node14" class="node">
<title>entities</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="7195.85,-1126.6 6645.59,-1126.6 6645.59,-946.6 7195.85,-946.6 7195.85,-1126.6"/>
<text xml:space="preserve" text-anchor="start" x="6854.04" y="-1075.6" font-family="Arial" font-size="20.00" fill="#eff6ff">第二层：工程实体</text>
<text xml:space="preserve" text-anchor="start" x="6725.69" y="-1052.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID</text>
<text xml:space="preserve" text-anchor="start" x="6715.68" y="-1034.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity</text>
<text xml:space="preserve" text-anchor="start" x="6665.65" y="-1016.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity</text>
<text xml:space="preserve" text-anchor="start" x="6785.28" y="-998.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">与 ToolkitEntity 直接继承，TS/HTML 视图经</text>
<text xml:space="preserve" text-anchor="start" x="6879.88" y="-980.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">ToolkitEntity</text>
</g>
<!-- files -->
<g id="node15" class="node">
<title>files</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4283.34,-803.8 3668.11,-803.8 3668.11,-623.8 4283.34,-623.8 4283.34,-803.8"/>
<text xml:space="preserve" text-anchor="start" x="3884.04" y="-743.8" font-family="Arial" font-size="20.00" fill="#eff6ff">第一层：文件管理与监听</text>
<text xml:space="preserve" text-anchor="start" x="3688.17" y="-720.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有唯一工程根并提供原始字节、实际元数据、目录枚举及四类文件变更原语；实体层唯一编排工程业务</text>
<text xml:space="preserve" text-anchor="start" x="3767.75" y="-702.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">IO。仅有一份工作区 Effect Cache 管理有界字节内容，键为含 revision</text>
<text xml:space="preserve" text-anchor="start" x="3774.41" y="-684.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">的 FileMetadata；Chokidar 提供实际变化目录批次；Host 在工作区</text>
<text xml:space="preserve" text-anchor="start" x="3783.59" y="-666.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Scope 内装配并单一消费监听，文件层不解析实体或驱动上层业务。</text>
</g>
<!-- project_model -->
<g id="node16" class="node">
<title>project_model</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="7889.07,-180 7456.38,-180 7456.38,0 7889.07,0 7889.07,-180"/>
<text xml:space="preserve" text-anchor="start" x="7606.04" y="-93" font-family="Arial" font-size="20.00" fill="#eff6ff">工程格式纯计算包</text>
<text xml:space="preserve" text-anchor="start" x="7476.43" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">提供工程格式数据合同和纯计算；不持有 IO、Host 或实体运行状态。</text>
</g>
<!-- analysis -->
<g id="node17" class="node">
<title>analysis</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="9512.17,-481 8945.28,-481 8945.28,-301 9512.17,-301 9512.17,-481"/>
<text xml:space="preserve" text-anchor="start" x="9162.04" y="-412" font-family="Arial" font-size="20.00" fill="#eff6ff">纯符号表与调用图</text>
<text xml:space="preserve" text-anchor="start" x="9135.36" y="-389" font-family="Arial" font-size="15.00" fill="#bfdbfe">基于实体快照、第一层 LocalAst</text>
<text xml:space="preserve" text-anchor="start" x="8965.34" y="-371" font-family="Arial" font-size="15.00" fill="#bfdbfe">和显式平台语义生成零件方法符号表和调用图；平台输入由同一 SDK 文档提供，不消费第二层</text>
<text xml:space="preserve" text-anchor="start" x="9169.54" y="-353" font-family="Arial" font-size="15.00" fill="#bfdbfe">Context 或转换依据</text>
</g>
<!-- assets -->
<g id="node18" class="node">
<title>assets</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2720.43,-2740.6 2121.02,-2740.6 2121.02,-2560.6 2720.43,-2560.6 2720.43,-2740.6"/>
<text xml:space="preserve" text-anchor="start" x="2345.71" y="-2689.6" font-family="Arial" font-size="20.00" fill="#eff6ff">资产任务与确认业务</text>
<text xml:space="preserve" text-anchor="start" x="2367.37" y="-2666.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">同一 Host Scope</text>
<text xml:space="preserve" text-anchor="start" x="2223.12" y="-2648.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">拥有跨请求任务标识、pending→running→ready/failed/canceled</text>
<text xml:space="preserve" text-anchor="start" x="2243.6" y="-2630.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">状态、有界调度及候选关联；ready 经成功入库或丢弃分别进入</text>
<text xml:space="preserve" text-anchor="start" x="2234.42" y="-2612.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">confirmed/discarded，写入成功或部分写入失败后重读失败进入</text>
<text xml:space="preserve" text-anchor="start" x="2141.07" y="-2594.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">reconciling，实际状态重建后核对身份与候选内容，或显式丢弃候选并保留写入事实。并发执行上限</text>
</g>
<!-- invocations -->
<g id="node19" class="node">
<title>invocations</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="6365.91,-2740.6 5811.53,-2740.6 5811.53,-2560.6 6365.91,-2560.6 6365.91,-2740.6"/>
<text xml:space="preserve" text-anchor="start" x="6030.38" y="-2671.6" font-family="Arial" font-size="20.00" fill="#eff6ff">调用记录与取消</text>
<text xml:space="preserve" text-anchor="start" x="5891.59" y="-2648.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 单侧提交具名开始和结束事件；本服务仅拥有同一工作区 Scope</text>
<text xml:space="preserve" text-anchor="start" x="5831.59" y="-2630.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">的调用标识、时间、结果状态与诊断记录，主动交付只读记录。业务执行及取消归 Host 原生</text>
<text xml:space="preserve" text-anchor="start" x="5867.42" y="-2612.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Scope，记录不接收回调或完整请求响应，不建立第二执行器；关闭释放记录。</text>
</g>
<!-- preview -->
<g id="node20" class="node">
<title>preview</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5257.24,-2740.6 4776.21,-2740.6 4776.21,-2560.6 5257.24,-2560.6 5257.24,-2740.6"/>
<text xml:space="preserve" text-anchor="start" x="4946.7" y="-2671.6" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas 预览业务</text>
<text xml:space="preserve" text-anchor="start" x="4796.26" y="-2648.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">接收具名 HTML 视图、viewport、固定字体与显式时间及组合根注入的 CPU</text>
<text xml:space="preserve" text-anchor="start" x="4813.76" y="-2630.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">后端；只读实体资源与调色板，调用唯一 renderer，交付源身份、PNG</text>
<text xml:space="preserve" text-anchor="start" x="4797.93" y="-2612.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">结果和完整读取基准。工作区独立拥有预览缓存，不参与视图刷新或文件写出。</text>
</g>
<!-- asset_candidates -->
<g id="node21" class="node">
<title>asset_candidates</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3222.18,-2417.8 1619.26,-2417.8 1619.26,-2237.8 3222.18,-2237.8 3222.18,-2417.8"/>
<text xml:space="preserve" text-anchor="start" x="2362.38" y="-2357.8" font-family="Arial" font-size="20.00" fill="#eff6ff">候选存储与释放</text>
<text xml:space="preserve" text-anchor="start" x="2381.95" y="-2334.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host Scope</text>
<text xml:space="preserve" text-anchor="start" x="1639.32" y="-2316.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">独占暂存目录；任务接受前接收上传输入流，排队任务从所属暂存读取，上传结束、取消或关闭时释放，输入不作为生成候选。生成产物流先形成未就绪暂存内容，校验通过后关联实际结果并交付就绪候选。拥有输入及产物身份到具名格式和存储内容的映射，以及产物校验结果；每次</text>
<text xml:space="preserve" text-anchor="start" x="2253.59" y="-2298.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">read 交付新的字节流，Scope 关闭释放全部所属资源。IO</text>
<text xml:space="preserve" text-anchor="start" x="2258.6" y="-2280.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">仅用于工程外暂存，不能调用 ProjectFiles 或实体提交。</text>
</g>
<!-- editing -->
<g id="node22" class="node">
<title>editing</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5337.18,-2095 4790.27,-2095 4790.27,-1915 5337.18,-1915 5337.18,-2095"/>
<text xml:space="preserve" text-anchor="start" x="5030.38" y="-2035" font-family="Arial" font-size="20.00" fill="#eff6ff">编辑业务</text>
<text xml:space="preserve" text-anchor="start" x="4810.32" y="-2012" font-family="Arial" font-size="15.00" fill="#bfdbfe">读取视图原文或快速重构意图与完整基准，按输入反向转换或读取结构化语义，以 Change</text>
<text xml:space="preserve" text-anchor="start" x="4933.66" y="-1994" font-family="Arial" font-size="15.00" fill="#bfdbfe">Plan 形成统一 EntityChange/Schematics</text>
<text xml:space="preserve" text-anchor="start" x="4824.92" y="-1976" font-family="Arial" font-size="15.00" fill="#bfdbfe">候选，校验后经实体提交。提交后实体重读实际文件，由 Host 主动调用 Views。TS</text>
<text xml:space="preserve" text-anchor="start" x="4882.44" y="-1958" font-family="Arial" font-size="15.00" fill="#bfdbfe">编辑已接通原文与基准核对、反向转换、候选分析、提交及刷新。</text>
</g>
<!-- asset_processing -->
<g id="node23" class="node">
<title>asset_processing</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2747.09,-2095 2094.36,-2095 2094.36,-1915 2747.09,-1915 2747.09,-2095"/>
<text xml:space="preserve" text-anchor="start" x="2320.7" y="-2035" font-family="Arial" font-size="20.00" fill="#eff6ff">产物确定性校验与切片预览</text>
<text xml:space="preserve" text-anchor="start" x="2114.41" y="-2012" font-family="Arial" font-size="15.00" fill="#bfdbfe">任务按已验证工作流输出绑定，将同一校验单元的具名产物及候选存储提供的独立字节流交给本服务；单文件与</text>
<text xml:space="preserve" text-anchor="start" x="2159" y="-1994" font-family="Arial" font-size="15.00" fill="#bfdbfe">3D 文件组均按明确要求校验，结果保留参与校验的产物身份。九宫格显式切片与尺寸案例转成</text>
<text xml:space="preserve" text-anchor="start" x="2287.76" y="-1976" font-family="Arial" font-size="15.00" fill="#bfdbfe">CanvasDocument，经唯一 CPU renderer</text>
<text xml:space="preserve" text-anchor="start" x="2153.17" y="-1958" font-family="Arial" font-size="15.00" fill="#bfdbfe">输出预览；不建立另一套九宫格绘制。VLM 意见与确定性校验分开，评阅意见不构成自动确认。</text>
</g>
<!-- asset_generation -->
<g id="node24" class="node">
<title>asset_generation</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2903.37,-1772.2 1938.08,-1772.2 1938.08,-1592.2 2903.37,-1592.2 2903.37,-1772.2"/>
<text xml:space="preserve" text-anchor="start" x="2320.7" y="-1694.2" font-family="Arial" font-size="20.00" fill="#eff6ff">工作流绑定与远端生成执行</text>
<text xml:space="preserve" text-anchor="start" x="1958.13" y="-1671.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">消费注入的配置、凭据、有来源工作流、完整请求和取消信号，输出具名产物；不拥有跨请求任务状态、不读写工程、不启动本地推理或旧引擎子进程。唯一生成通道为</text>
<text xml:space="preserve" text-anchor="start" x="2214.41" y="-1653.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">RunningHub 原生 ComfyUI；执行和模型错误直接暴露，不回退模型。</text>
</g>
<!-- semantic -->
<g id="node25" class="node">
<title>semantic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="7908.25,-803.8 7437.2,-803.8 7437.2,-623.8 7908.25,-623.8 7908.25,-803.8"/>
<text xml:space="preserve" text-anchor="start" x="7639.38" y="-752.8" font-family="Arial" font-size="20.00" fill="#eff6ff">语义装配</text>
<text xml:space="preserve" text-anchor="start" x="7457.67" y="-729.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">由实体层单侧调用的无状态纯装配：SdkDocument 按导出的版本化 JSON</text>
<text xml:space="preserve" text-anchor="start" x="7540.61" y="-711.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">校验原始签名、参数及枚举成员显示名、Notes</text>
<text xml:space="preserve" text-anchor="start" x="7571.44" y="-693.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">和零件类型。SemanticAssembly</text>
<text xml:space="preserve" text-anchor="start" x="7457.26" y="-675.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">消费同次工程逻辑快照、符号及调用分析和平台数据，输出完整零件 Context</text>
<text xml:space="preserve" text-anchor="start" x="7565.61" y="-657.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">和转换依据。复用既有身份、Context</text>
</g>
<!-- configuration -->
<g id="node26" class="node">
<title>configuration</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="10952.82,-3386.2 10532.63,-3386.2 10532.63,-3206.2 10952.82,-3206.2 10952.82,-3386.2"/>
<text xml:space="preserve" text-anchor="start" x="10676.04" y="-3299.2" font-family="Arial" font-size="20.00" fill="#eff6ff">产品类型检查配置</text>
<text xml:space="preserve" text-anchor="start" x="10552.68" y="-3276.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">声明产品 TypeScript 检查范围并继承根选项；不提供运行时配置。</text>
</g>
<!-- pi_plugin&#45;&gt;host -->
<g id="edge1" class="edge">
<title>pi_plugin&#45;&gt;host</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M644.98,-3275.77C1411.38,-3218.97 3642.84,-3053.61 4431.56,-2995.16"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4431.61,-2997.79 4438.9,-2994.62 4431.23,-2992.55 4431.61,-2997.79"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2677.02,-3123.4 2677.02,-3146.2 2704.02,-3146.2 2704.02,-3123.4 2677.02,-3123.4"/>
<text xml:space="preserve" text-anchor="start" x="2680.02" y="-3131.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- pi_plugin&#45;&gt;mcp -->
<g id="edge2" class="edge">
<title>pi_plugin&#45;&gt;mcp</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M426.88,-3206.39C486.43,-3086.62 592.12,-2874.06 653.95,-2749.7"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="656.17,-2751.13 657.16,-2743.25 651.47,-2748.79 656.17,-2751.13"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="584.94,-2962 584.94,-2984.8 853.86,-2984.8 853.86,-2962 584.94,-2962"/>
<text xml:space="preserve" text-anchor="start" x="587.94" y="-2967.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">启动回环 HTTP，交由 Pi 官方 MCP 客户端消费</text>
</g>
<!-- pi_plugin&#45;&gt;config -->
<g id="edge3" class="edge">
<title>pi_plugin&#45;&gt;config</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M240.37,-3206.32C112.88,-3114.3 -45.7,-2961.64 12.72,-2800.6 137.77,-2455.87 541.72,-2534.11 541.72,-2167.4 541.72,-2167.4 541.72,-2167.4 541.72,-1681.2 541.72,-1594.98 596.62,-1515.18 651.82,-1456.73"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="653.51,-1458.77 656.8,-1451.54 649.72,-1455.13 653.51,-1458.77"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="535.48,-2316.4 535.48,-2339.2 704.84,-2339.2 704.84,-2316.4 535.48,-2316.4"/>
<text xml:space="preserve" text-anchor="start" x="538.48" y="-2322.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">官方显式参数进入统一只读配置</text>
</g>
<!-- host&#45;&gt;mcp -->
<g id="edge23" class="edge">
<title>host&#45;&gt;mcp</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4441.63,-2970.48C3574.92,-2963.22 911.6,-2932.15 763.65,-2823.4 739.81,-2805.88 725.26,-2778.25 716.39,-2750.22"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="718.96,-2749.67 714.34,-2743.22 713.93,-2751.15 718.96,-2749.67"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="763.65,-2800.6 763.65,-2823.4 1056.72,-2823.4 1056.72,-2800.6 763.65,-2800.6"/>
<text xml:space="preserve" text-anchor="start" x="766.65" y="-2806.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">实际调用 patch 匹配空壳验证明确失败与顺序输入保真</text>
</g>
<!-- host&#45;&gt;config -->
<g id="edge31" class="edge">
<title>host&#45;&gt;config</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4441.68,-2958.51C3861.43,-2927.08 2512.14,-2845.04 2065.72,-2740.6 1671.44,-2648.36 1552.62,-2639.43 1213.72,-2417.8 1085.16,-2333.72 1041.65,-2310.93 965.01,-2177.8 829.99,-1943.24 784.98,-1620.31 770.41,-1459.59"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="773.04,-1459.5 769.76,-1452.26 767.81,-1459.96 773.04,-1459.5"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="965.01,-2155 965.01,-2177.8 1192.72,-2177.8 1192.72,-2155 965.01,-2155"/>
<text xml:space="preserve" text-anchor="start" x="968.01" y="-2160.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">生成空壳接收明确公开参数和独立凭据端口</text>
</g>
<!-- host&#45;&gt;script -->
<g id="edge36" class="edge">
<title>host&#45;&gt;script</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4981.72,-2967.85C5780.57,-2953.49 8085.66,-2905.16 8224.72,-2823.4 8369.81,-2738.1 8346.46,-2650.64 8422.72,-2500.6 8568.28,-2214.24 8460.47,-2048.76 8697.72,-1832.2 8758.09,-1777.1 8838.47,-1742.37 8916.3,-1720.48"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="8916.82,-1723.06 8923.35,-1718.54 8915.43,-1718 8916.82,-1723.06"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="8507.74,-2316.4 8507.74,-2339.2 8665.43,-2339.2 8665.43,-2316.4 8507.74,-2316.4"/>
<text xml:space="preserve" text-anchor="start" x="8510.74" y="-2322.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">独立序列化验证实体反向语义</text>
</g>
<!-- host&#45;&gt;language -->
<g id="edge20" class="edge">
<title>host&#45;&gt;language</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4981.75,-2960.38C5344.43,-2942.04 6008.4,-2900.76 6570.72,-2823.4 6722.85,-2802.47 6888.44,-2772.05 7034.34,-2742.59"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7034.57,-2745.23 7041.4,-2741.17 7033.53,-2740.08 7034.57,-2745.23"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="6715.27,-2800.6 6715.27,-2823.4 6742.27,-2823.4 6742.27,-2800.6 6715.27,-2800.6"/>
<text xml:space="preserve" text-anchor="start" x="6718.27" y="-2808.8" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- host&#45;&gt;diagnostics -->
<g id="edge26" class="edge">
<title>host&#45;&gt;diagnostics</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4981.72,-2966.99C5814.97,-2949.59 8299.75,-2892.18 8458.72,-2823.4 8652.46,-2739.57 8813.34,-2544.41 8897.77,-2425.84"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="8899.78,-2427.55 8901.97,-2419.91 8895.5,-2424.51 8899.78,-2427.55"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="8786.89,-2639.2 8786.89,-2662 8813.89,-2662 8813.89,-2639.2 8786.89,-2639.2"/>
<text xml:space="preserve" text-anchor="start" x="8789.89" y="-2647.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- host&#45;&gt;view_service -->
<g id="edge28" class="edge">
<title>host&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4981.67,-2940.08C5175.54,-2913.47 5417.71,-2872.26 5506.72,-2823.4 5528.25,-2811.58 5793.65,-2519.99 5808.72,-2500.6 5997.82,-2257.33 6176.57,-1939.28 6261.35,-1781.22"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6263.65,-1782.49 6264.88,-1774.63 6259.02,-1780.01 6263.65,-1782.49"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5991.65,-2316.4 5991.65,-2339.2 6018.65,-2339.2 6018.65,-2316.4 5991.65,-2316.4"/>
<text xml:space="preserve" text-anchor="start" x="5994.65" y="-2324.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- host&#45;&gt;conversion -->
<g id="edge30" class="edge">
<title>host&#45;&gt;conversion</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4981.57,-2963.49C5754.35,-2936.66 7927.17,-2851.64 8030.72,-2740.6 8085.29,-2682.09 8069.88,-2630.36 8030.72,-2560.6 7971.09,-2454.35 7856.35,-2524.05 7796.72,-2417.8 7757.57,-2348.04 7765.06,-2311.27 7796.72,-2237.8 7916.02,-1961.04 8115.57,-2018.17 8289.72,-1772.2 8358.93,-1674.44 8410.81,-1546.33 8441.34,-1459.13"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="8443.8,-1460.04 8443.78,-1452.1 8438.84,-1458.32 8443.8,-1460.04"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="7840.61,-2155 7840.61,-2177.8 7867.61,-2177.8 7867.61,-2155 7840.61,-2155"/>
<text xml:space="preserve" text-anchor="start" x="7843.61" y="-2163.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- host&#45;&gt;entities -->
<g id="edge32" class="edge">
<title>host&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4981.67,-2909.78C5093.07,-2873.99 5218,-2819.96 5312.72,-2740.6 5770.04,-2357.48 5609.93,-2036.82 6007.72,-1592.2 6197.77,-1379.78 6488.68,-1222.53 6690.86,-1130.76"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6691.9,-1133.17 6697.66,-1127.69 6689.74,-1128.39 6691.9,-1133.17"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5789.93,-1993.6 5789.93,-2016.4 5816.92,-2016.4 5816.92,-1993.6 5789.93,-1993.6"/>
<text xml:space="preserve" text-anchor="start" x="5792.93" y="-2001.8" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- host&#45;&gt;files -->
<g id="edge33" class="edge">
<title>host&#45;&gt;files</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4674.61,-2883.57C4635.75,-2789.28 4573.93,-2635.55 4526.72,-2500.6 4304.11,-1864.17 4079.84,-1084.26 4003.28,-813.17"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4005.9,-812.77 4001.34,-806.27 4000.85,-814.2 4005.9,-812.77"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4312.97,-1832.2 4312.97,-1855 4339.96,-1855 4339.96,-1832.2 4312.97,-1832.2"/>
<text xml:space="preserve" text-anchor="start" x="4315.97" y="-1840.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- host&#45;&gt;project_model -->
<g id="edge37" class="edge">
<title>host&#45;&gt;project_model</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4441.92,-2961.64C4011.4,-2944.55 3142.42,-2910.37 2405.72,-2883.4 2020.64,-2869.3 1053.52,-2882.39 672.72,-2823.4 537.73,-2802.49 469.72,-2840.66 376.72,-2740.6 121.87,-2466.38 298.18,-2278.76 209.72,-1915 166.79,-1738.44 97.72,-1703.51 97.72,-1521.8 97.72,-1521.8 97.72,-1521.8 97.72,-390 97.72,-201.2 6186.83,-110.6 7446.39,-93.87"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7445.97,-96.51 7453.43,-93.78 7445.9,-91.26 7445.97,-96.51"/>
</g>
<!-- host&#45;&gt;analysis -->
<g id="edge35" class="edge">
<title>host&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4981.67,-2965.84C5798.76,-2945.42 8210.85,-2880.98 8560.72,-2823.4 8688.77,-2802.33 8717.97,-2782.7 8840.72,-2740.6 9017.88,-2679.84 10308.27,-2259.54 10397.72,-2095 10607.24,-1709.63 10655.86,-1391.83 10132.72,-623.8 10095.83,-569.64 10071.56,-565.35 10010.72,-541 9860.13,-480.73 9810.12,-511.08 9650.72,-481 9609.08,-473.14 9565.23,-464.41 9522.18,-455.57"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="9522.98,-453.06 9515.1,-454.12 9521.92,-458.2 9522.98,-453.06"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="10546.14,-1670.8 10546.14,-1693.6 10773.85,-1693.6 10773.85,-1670.8 10546.14,-1670.8"/>
<text xml:space="preserve" text-anchor="start" x="10549.14" y="-1676.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">运行实际符号与调用分析验证零件语义装配</text>
</g>
<!-- host&#45;&gt;assets -->
<g id="edge19" class="edge">
<title>host&#45;&gt;assets</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4441.65,-2968.23C4094.93,-2958.61 3476.19,-2926.98 2957.73,-2823.4 2861.64,-2804.2 2758.59,-2773.75 2668.72,-2743.78"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2669.76,-2741.36 2661.81,-2741.47 2668.09,-2746.34 2669.76,-2741.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2957.73,-2800.6 2957.73,-2823.4 2984.72,-2823.4 2984.72,-2800.6 2957.73,-2800.6"/>
<text xml:space="preserve" text-anchor="start" x="2960.73" y="-2808.8" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- host&#45;&gt;invocations -->
<g id="edge21" class="edge">
<title>host&#45;&gt;invocations</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4981.78,-2954.97C5189.56,-2936.29 5481.93,-2898.49 5728.72,-2823.4 5793.18,-2803.79 5860.65,-2774.27 5919.52,-2745.2"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5920.63,-2747.58 5926.18,-2741.89 5918.3,-2742.88 5920.63,-2747.58"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5790.31,-2800.6 5790.31,-2823.4 5817.31,-2823.4 5817.31,-2800.6 5790.31,-2800.6"/>
<text xml:space="preserve" text-anchor="start" x="5793.31" y="-2808.8" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- host&#45;&gt;preview -->
<g id="edge22" class="edge">
<title>host&#45;&gt;preview</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4796.28,-2883.47C4836.36,-2841.31 4884.31,-2790.87 4925.24,-2747.82"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4926.92,-2749.87 4930.18,-2742.62 4923.11,-2746.25 4926.92,-2749.87"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4873.37,-2800.6 4873.37,-2823.4 4900.36,-2823.4 4900.36,-2800.6 4873.37,-2800.6"/>
<text xml:space="preserve" text-anchor="start" x="4876.37" y="-2808.8" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- host&#45;&gt;asset_candidates -->
<g id="edge24" class="edge">
<title>host&#45;&gt;asset_candidates</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4441.66,-2956.77C4093.91,-2934.4 3509.92,-2888.63 3304.72,-2823.4 3228.5,-2799.17 2814.24,-2559.63 2580.84,-2423.01"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2582.34,-2420.85 2574.54,-2419.32 2579.69,-2425.38 2582.34,-2420.85"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3127.18,-2639.2 3127.18,-2662 3154.17,-2662 3154.17,-2639.2 3127.18,-2639.2"/>
<text xml:space="preserve" text-anchor="start" x="3130.18" y="-2647.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- host&#45;&gt;editing -->
<g id="edge25" class="edge">
<title>host&#45;&gt;editing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4700.42,-2883.57C4692.68,-2798.75 4688.85,-2668.25 4720.72,-2560.6 4773.04,-2383.92 4897.48,-2207.72 4981.18,-2102.81"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4983.1,-2104.61 4985.75,-2097.12 4979.01,-2101.33 4983.1,-2104.61"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4747.72,-2477.8 4747.72,-2500.6 5071.91,-2500.6 5071.91,-2477.8 4747.72,-2477.8"/>
<text xml:space="preserve" text-anchor="start" x="4750.72" y="-2483.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">WorkspaceServices.ts 装配编辑；Host.ts 提交业务命令</text>
</g>
<!-- host&#45;&gt;asset_processing -->
<g id="edge27" class="edge">
<title>host&#45;&gt;asset_processing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4441.74,-2940.09C4315.43,-2918.16 4165.49,-2882.06 4039.72,-2823.4 3846.02,-2733.06 3468.29,-2332.6 3276.72,-2237.8 3251.96,-2225.55 2985.77,-2154.14 2756.72,-2093.77"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2757.72,-2091.32 2749.8,-2091.95 2756.38,-2096.4 2757.72,-2091.32"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3617.98,-2477.8 3617.98,-2500.6 3644.97,-2500.6 3644.97,-2477.8 3617.98,-2477.8"/>
<text xml:space="preserve" text-anchor="start" x="3620.98" y="-2486" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- host&#45;&gt;asset_generation -->
<g id="edge29" class="edge">
<title>host&#45;&gt;asset_generation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4441.71,-2906.16C4392.35,-2885.4 4344.08,-2858.4 4304.72,-2823.4 4086.8,-2629.61 4228.09,-2429.96 4008.72,-2237.8 3700.94,-1968.18 3254.35,-1827.56 2913.1,-1755.5"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2913.88,-1752.98 2906,-1754.01 2912.8,-1758.12 2913.88,-1752.98"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4129.39,-2316.4 4129.39,-2339.2 4228.74,-2339.2 4228.74,-2316.4 4129.39,-2316.4"/>
<text xml:space="preserve" text-anchor="start" x="4132.39" y="-2322.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">真实产物字节输入</text>
</g>
<!-- host&#45;&gt;semantic -->
<g id="edge34" class="edge">
<title>host&#45;&gt;semantic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4981.77,-2970.11C5407.66,-2960.99 6208.77,-2919.75 6420.72,-2740.6 6830.05,-2394.61 6373.45,-1931.03 6788.72,-1592.2 6980.27,-1435.91 7144.48,-1681.23 7341.72,-1532.2 7574.23,-1356.53 7643.97,-990.24 7664.45,-813.88"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7667.04,-814.33 7665.28,-806.58 7661.83,-813.74 7667.04,-814.33"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="6621.32,-1832.2 6621.32,-1855 6648.32,-1855 6648.32,-1832.2 6621.32,-1832.2"/>
<text xml:space="preserve" text-anchor="start" x="6624.32" y="-1840.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- mcp&#45;&gt;host -->
<g id="edge49" class="edge">
<title>mcp&#45;&gt;host</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M687.31,-2740.34C687.21,-2770.67 693.74,-2802.24 715.72,-2823.4 849.33,-2951.99 3544.26,-2969.72 4431.34,-2972.07"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4431.15,-2974.7 4438.66,-2972.09 4431.17,-2969.45 4431.15,-2974.7"/>
</g>
<!-- lint_tests&#45;&gt;lint_test_support -->
<g id="edge4" class="edge">
<title>lint_tests&#45;&gt;lint_test_support</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M10134.97,-3206.53C10145.82,-3186.85 10156.94,-3165.97 10166.72,-3146.2 10292.63,-2891.76 10420.86,-2582.34 10483.45,-2427.32"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="10485.8,-2428.53 10486.17,-2420.59 10480.93,-2426.57 10485.8,-2428.53"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="10324.84,-2800.6 10324.84,-2823.4 10435.86,-2823.4 10435.86,-2800.6 10324.84,-2800.6"/>
<text xml:space="preserve" text-anchor="start" x="10327.84" y="-2806.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">真实结构化测试输入</text>
</g>
<!-- lint_tests&#45;&gt;lint -->
<g id="edge5" class="edge">
<title>lint_tests&#45;&gt;lint</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M10081.93,-3206.29C10075.11,-3018.83 10042.8,-2572.74 9890.72,-2237.8 9869.05,-2190.07 9836.72,-2142.32 9806.19,-2102.68"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="9808.65,-2101.56 9801.97,-2097.25 9804.5,-2104.78 9808.65,-2101.56"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="10033.43,-2639.2 10033.43,-2662 10179.46,-2662 10179.46,-2639.2 10033.43,-2639.2"/>
<text xml:space="preserve" text-anchor="start" x="10036.43" y="-2645" font-family="Arial" font-size="14.00" fill="#c9c9c9">验证方法规则和完整图规则</text>
</g>
<!-- lint_tests&#45;&gt;script -->
<g id="edge6" class="edge">
<title>lint_tests&#45;&gt;script</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M9946.94,-3206.33C9877.53,-3149.58 9807.72,-3068.99 9807.72,-2974.4 9807.72,-2974.4 9807.72,-2974.4 9807.72,-2488.2 9807.72,-2266.24 9620.47,-2278.01 9435.72,-2155 9384.1,-2120.62 9350.39,-2141.84 9309.72,-2095 9233.11,-2006.75 9201.96,-1873.16 9189.32,-1782.24"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="9191.94,-1782.01 9188.35,-1774.92 9186.74,-1782.7 9191.94,-1782.01"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="9807.72,-2477.8 9807.72,-2500.6 9918.74,-2500.6 9918.74,-2477.8 9807.72,-2477.8"/>
<text xml:space="preserve" text-anchor="start" x="9810.72" y="-2483.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">消费共享 AST 类型</text>
</g>
<!-- lint_test_support&#45;&gt;lint -->
<g id="edge15" class="edge">
<title>lint_test_support&#45;&gt;lint</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M10300.94,-2237.87C10192.99,-2194.58 10063.28,-2142.56 9954.08,-2098.78"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="9955.34,-2096.45 9947.4,-2096.1 9953.38,-2101.32 9955.34,-2096.45"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="10146.71,-2155 10146.71,-2177.8 10234.39,-2177.8 10234.39,-2155 10146.71,-2155"/>
<text xml:space="preserve" text-anchor="start" x="10149.71" y="-2160.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">构造纯检查输入</text>
</g>
<!-- lint_test_support&#45;&gt;script -->
<g id="edge17" class="edge">
<title>lint_test_support&#45;&gt;script</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M10463.51,-2238.14C10395.58,-2143.53 10275.4,-1996.33 10135.72,-1915 9922.87,-1791.06 9646.38,-1733.19 9445.72,-1706.29"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="9446.1,-1703.69 9438.32,-1705.31 9445.41,-1708.9 9446.1,-1703.69"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="10343.86,-1993.6 10343.86,-2016.4 10370.85,-2016.4 10370.85,-1993.6 10343.86,-1993.6"/>
<text xml:space="preserve" text-anchor="start" x="10346.86" y="-2001.8" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- lint_test_support&#45;&gt;project_model -->
<g id="edge18" class="edge">
<title>lint_test_support&#45;&gt;project_model</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M10786.41,-2297.78C10961.66,-2262.14 11159.72,-2182.76 11159.72,-2006 11159.72,-2006 11159.72,-2006 11159.72,-390 11159.72,-225.79 8672.53,-125.68 7899.29,-98.52"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7899.49,-95.9 7891.9,-98.27 7899.3,-101.15 7899.49,-95.9"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="11159.72,-1186.6 11159.72,-1209.4 11235.74,-1209.4 11235.74,-1186.6 11159.72,-1186.6"/>
<text xml:space="preserve" text-anchor="start" x="11162.72" y="-1192.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">真实逻辑实体</text>
</g>
<!-- lint_test_support&#45;&gt;analysis -->
<g id="edge16" class="edge">
<title>lint_test_support&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M10674.01,-2238.05C10723.19,-2200.69 10771.96,-2152.43 10798.72,-2095 10969.27,-1729.05 10914.14,-1571.65 10792.72,-1186.6 10688.45,-855.91 10653.91,-716.24 10354.72,-541 10219.24,-461.65 9806.05,-503.91 9650.72,-481 9608.98,-474.84 9565.16,-467.08 9522.21,-458.73"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="9522.73,-456.15 9514.86,-457.29 9521.72,-461.3 9522.73,-456.15"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="10871.18,-1348 10871.18,-1370.8 10982.2,-1370.8 10982.2,-1348 10871.18,-1348"/>
<text xml:space="preserve" text-anchor="start" x="10874.18" y="-1353.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">同次符号和调用分析</text>
</g>
<!-- lint&#45;&gt;script -->
<g id="edge68" class="edge">
<title>lint&#45;&gt;script</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M9572.47,-1915.07C9500.06,-1872.21 9413.21,-1820.8 9339.7,-1777.3"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="9341.2,-1775.13 9333.41,-1773.57 9338.52,-1779.65 9341.2,-1775.13"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="9467.97,-1832.2 9467.97,-1855 9494.97,-1855 9494.97,-1832.2 9467.97,-1832.2"/>
<text xml:space="preserve" text-anchor="start" x="9470.97" y="-1840.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- lint&#45;&gt;analysis -->
<g id="edge67" class="edge">
<title>lint&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M9785.38,-1915.24C9880.33,-1771.79 10049.72,-1476.94 10049.72,-1199 10049.72,-1199 10049.72,-1199 10049.72,-712.8 10049.72,-614.58 9994.31,-592.57 9910.72,-541 9794.73,-469.44 9649.05,-431.99 9522.13,-412.5"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="9522.67,-409.93 9514.86,-411.41 9521.88,-415.12 9522.67,-409.93"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="10049.72,-1186.6 10049.72,-1209.4 10102.4,-1209.4 10102.4,-1186.6 10049.72,-1186.6"/>
<text xml:space="preserve" text-anchor="start" x="10052.72" y="-1192.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">分析结果</text>
</g>
<!-- script&#45;&gt;conversion -->
<g id="edge84" class="edge">
<title>script&#45;&gt;conversion</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8948.49,-1592.35C8901.55,-1573.29 8852.79,-1552.7 8807.72,-1532.2 8755.11,-1508.26 8698.86,-1480.36 8647.78,-1454.09"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="8649.19,-1451.87 8641.32,-1450.76 8646.79,-1456.53 8649.19,-1451.87"/>
</g>
<!-- script&#45;&gt;project_model -->
<g id="edge85" class="edge">
<title>script&#45;&gt;project_model</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M9324.56,-1592.24C9353.84,-1573.07 9384.12,-1552.46 9411.72,-1532.2 9479.57,-1482.4 10540.98,-640 10576.72,-563.8 10581.03,-554.63 10583.01,-548.95 10576.72,-541 10410.2,-330.28 8552.84,-161.75 7898.88,-108.58"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7899.57,-106 7891.89,-108.01 7899.15,-111.23 7899.57,-106"/>
</g>
<!-- language_tests&#45;&gt;host -->
<g id="edge7" class="edge">
<title>language_tests&#45;&gt;host</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8314.47,-3278.73C7942.1,-3252.57 7197.8,-3199.08 6567.03,-3146.2 6008.09,-3099.34 5355.16,-3037.14 4991.99,-3001.88"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4992.33,-2999.28 4984.61,-3001.17 4991.82,-3004.5 4992.33,-2999.28"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="6567.03,-3123.4 6567.03,-3146.2 6689.72,-3146.2 6689.72,-3123.4 6567.03,-3123.4"/>
<text xml:space="preserve" text-anchor="start" x="6570.03" y="-3129.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">独占测试工程生命周期</text>
</g>
<!-- language_tests&#45;&gt;language -->
<g id="edge8" class="edge">
<title>language_tests&#45;&gt;language</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8399.09,-3206.22C8191.4,-3085.14 7821.43,-2869.46 7609.24,-2745.76"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7610.61,-2743.52 7602.81,-2742.01 7607.96,-2748.05 7610.61,-2743.52"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="8145.37,-2962 8145.37,-2984.8 8279.73,-2984.8 8279.73,-2962 8145.37,-2962"/>
<text xml:space="preserve" text-anchor="start" x="8148.37" y="-2967.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">真实装配与四类请求执行</text>
</g>
<!-- language_tests&#45;&gt;diagnostics -->
<g id="edge9" class="edge">
<title>language_tests&#45;&gt;diagnostics</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8789.18,-3266.11C8935.89,-3242.7 9104.51,-3204.06 9149.72,-3146.2 9317.96,-2930.9 9138.56,-2592.07 9030.76,-2426.47"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="9033.01,-2425.11 9026.71,-2420.28 9028.62,-2427.99 9033.01,-2425.11"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="9207.2,-2800.6 9207.2,-2823.4 9322.13,-2823.4 9322.13,-2800.6 9207.2,-2800.6"/>
<text xml:space="preserve" text-anchor="start" x="9210.2" y="-2806.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">注入真实诊断 Layer</text>
</g>
<!-- language_tests&#45;&gt;view_service -->
<g id="edge10" class="edge">
<title>language_tests&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8314.31,-3220.23C8172.61,-3175.26 7989.19,-3116.63 7826.72,-3063.4 7312.92,-2895.07 6753.72,-3030.87 6753.72,-2490.2 6753.72,-2490.2 6753.72,-2490.2 6753.72,-2004 6753.72,-1897.03 6667.83,-1822 6571.86,-1771.55"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6573.1,-1769.23 6565.23,-1768.13 6570.69,-1773.9 6573.1,-1769.23"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="6753.72,-2477.8 6753.72,-2500.6 6868.65,-2500.6 6868.65,-2477.8 6753.72,-2477.8"/>
<text xml:space="preserve" text-anchor="start" x="6756.72" y="-2483.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">装配真实视图 Layer</text>
</g>
<!-- language_tests&#45;&gt;conversion -->
<g id="edge11" class="edge">
<title>language_tests&#45;&gt;conversion</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8789.2,-3234.44C8839.57,-3212.97 8889.11,-3184.3 8927.72,-3146.2 9094.81,-2981.34 9408.82,-2359.01 9292.72,-2155 9266.9,-2109.62 9232.9,-2127.1 9191.72,-2095 8934.53,-1894.52 8678.18,-1605.97 8552.5,-1457.21"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="8554.67,-1455.72 8547.83,-1451.68 8550.66,-1459.1 8554.67,-1455.72"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="9317.88,-2316.4 9317.88,-2339.2 9344.87,-2339.2 9344.87,-2316.4 9317.88,-2316.4"/>
<text xml:space="preserve" text-anchor="start" x="9320.88" y="-2324.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- language_tests&#45;&gt;entities -->
<g id="edge12" class="edge">
<title>language_tests&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8516.58,-3206.44C8455.22,-3059.51 8317.2,-2762 8131.72,-2560.6 8055.76,-2478.12 8009.87,-2489.58 7923.72,-2417.8 7808.09,-2321.46 7778.94,-2295.23 7684.8,-2177.8 7357.84,-1769.96 7365.9,-1604.37 7051.72,-1186.6 7038.62,-1169.17 7023.98,-1151.25 7009.38,-1134.15"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7011.53,-1132.63 7004.65,-1128.65 7007.55,-1136.05 7011.53,-1132.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="7684.8,-2155 7684.8,-2177.8 7799.72,-2177.8 7799.72,-2155 7684.8,-2155"/>
<text xml:space="preserve" text-anchor="start" x="7687.8" y="-2160.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">建立真实实体 Layer</text>
</g>
<!-- language_tests&#45;&gt;files -->
<g id="edge13" class="edge">
<title>language_tests&#45;&gt;files</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8314.16,-3284.02C6958.15,-3219.94 254.57,-2899.47 182.72,-2823.4 -216.7,-2400.53 319.72,-2103.48 319.72,-1521.8 319.72,-1521.8 319.72,-1521.8 319.72,-1035.6 319.72,-868.73 2768.71,-760.12 3657.95,-726.18"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3657.92,-728.81 3665.32,-725.9 3657.72,-723.56 3657.92,-728.81"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="238.68,-1993.6 238.68,-2016.4 338.03,-2016.4 338.03,-1993.6 238.68,-1993.6"/>
<text xml:space="preserve" text-anchor="start" x="241.68" y="-1999.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">建立真实文件边界</text>
</g>
<!-- language_tests&#45;&gt;project_model -->
<g id="edge14" class="edge">
<title>language_tests&#45;&gt;project_model</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8789.26,-3274.97C9479.42,-3215.43 11435.72,-3040.79 11435.72,-2974.4 11435.72,-2974.4 11435.72,-2974.4 11435.72,-390 11435.72,-174.96 11371.28,-298.71 10500.72,-240 9533.83,-174.8 8379.34,-121.67 7899.34,-100.68"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7899.46,-98.05 7891.85,-100.35 7899.23,-103.3 7899.46,-98.05"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="11435.72,-1670.8 11435.72,-1693.6 11535.07,-1693.6 11535.07,-1670.8 11435.72,-1670.8"/>
<text xml:space="preserve" text-anchor="start" x="11438.72" y="-1676.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取实际文件修订</text>
</g>
<!-- language&#45;&gt;lint -->
<g id="edge44" class="edge">
<title>language&#45;&gt;lint</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7581.17,-2560.77C7730.91,-2465.47 7984.2,-2317.16 8223.03,-2237.8 8597.09,-2113.51 9046.15,-2055.32 9354.79,-2028.43"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="9354.99,-2031.05 9362.24,-2027.79 9354.54,-2025.82 9354.99,-2031.05"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="8223.03,-2316.4 8223.03,-2339.2 8345.72,-2339.2 8345.72,-2316.4 8223.03,-2316.4"/>
<text xml:space="preserve" text-anchor="start" x="8226.03" y="-2322.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">保留纯检查诊断及来源</text>
</g>
<!-- language&#45;&gt;diagnostics -->
<g id="edge42" class="edge">
<title>language&#45;&gt;diagnostics</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7975.05,-2562.04C8190.89,-2522.93 8442.39,-2473.15 8667.72,-2417.8 8691.39,-2411.99 8715.98,-2405.41 8740.41,-2398.53"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="8741.08,-2401.07 8747.58,-2396.5 8739.65,-2396.02 8741.08,-2401.07"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="8402.49,-2477.8 8402.49,-2500.6 8560.18,-2500.6 8560.18,-2477.8 8402.49,-2477.8"/>
<text xml:space="preserve" text-anchor="start" x="8405.49" y="-2483.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">共享诊断服务和唯一结果类型</text>
</g>
<!-- language&#45;&gt;view_service -->
<g id="edge43" class="edge">
<title>language&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7194.86,-2560.77C7165.69,-2543.75 7138.08,-2523.82 7114.72,-2500.6 6883.25,-2270.54 7059.25,-2043.71 6810.72,-1832.2 6733.54,-1766.51 6687.9,-1800.99 6590.72,-1772.2 6584.66,-1770.4 6578.54,-1768.57 6572.36,-1766.71"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6573.46,-1764.3 6565.52,-1764.65 6571.94,-1769.33 6573.46,-1764.3"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="6971.33,-2155 6971.33,-2177.8 7073.02,-2177.8 7073.02,-2155 6971.33,-2155"/>
<text xml:space="preserve" text-anchor="start" x="6974.33" y="-2160.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取 TS 派生坐标</text>
</g>
<!-- language&#45;&gt;entities -->
<g id="edge45" class="edge">
<title>language&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7326.75,-2560.67C7262.94,-2502.82 7197.72,-2421.12 7197.72,-2328.8 7197.72,-2328.8 7197.72,-2328.8 7179.03,-1842.6 7179.03,-1729.81 7174.45,-1698.84 7137.72,-1592.2 7114.17,-1523.82 7088.73,-1515.64 7059.72,-1449.4 7014.09,-1345.18 6973.99,-1220.87 6948.74,-1136.3"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6951.32,-1135.78 6946.67,-1129.34 6946.29,-1137.28 6951.32,-1135.78"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="7197.72,-1832.2 7197.72,-1855 7355.42,-1855 7355.42,-1832.2 7197.72,-1832.2"/>
<text xml:space="preserve" text-anchor="start" x="7200.72" y="-1838" font-family="Arial" font-size="14.00" fill="#c9c9c9">共享实体服务与完整读取基准</text>
</g>
<!-- language&#45;&gt;project_model -->
<g id="edge47" class="edge">
<title>language&#45;&gt;project_model</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M6920.36,-2598.68C6760.04,-2584.6 6583.28,-2570.5 6420.72,-2560.6 6326.12,-2554.84 4786.78,-2563.32 4715.72,-2500.6 4441.87,-2258.9 4412.34,-1195.29 4565.72,-863.8 4719.53,-531.39 4837.68,-459.82 5167.72,-301 5370.22,-203.55 6868.49,-126.97 7446.33,-100.76"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7446.05,-103.4 7453.43,-100.44 7445.82,-98.16 7446.05,-103.4"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4481.85,-1348 4481.85,-1370.8 4616.21,-1370.8 4616.21,-1348 4481.85,-1348"/>
<text xml:space="preserve" text-anchor="start" x="4484.85" y="-1353.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">定位工程文档的来源实体</text>
</g>
<!-- language&#45;&gt;analysis -->
<g id="edge46" class="edge">
<title>language&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7499.73,-2560.73C7590.69,-2403.89 7782.63,-2066.69 7925.72,-1772.2 8032.02,-1553.44 7977.52,-1448.82 8141.72,-1269.4 8436.22,-947.61 8696.96,-1111.93 9005.72,-803.8 9095.4,-714.31 9158.52,-581.19 9194.2,-490.71"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="9196.61,-491.76 9196.89,-483.82 9191.72,-489.85 9196.61,-491.76"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="8010.76,-1509.4 8010.76,-1532.2 8180.13,-1532.2 8180.13,-1509.4 8010.76,-1509.4"/>
<text xml:space="preserve" text-anchor="start" x="8013.76" y="-1515.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取同次分析的绑定与调用关系</text>
</g>
<!-- diagnostics&#45;&gt;lint -->
<g id="edge58" class="edge">
<title>diagnostics&#45;&gt;lint</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M9172.69,-2237.87C9275.17,-2194.66 9398.28,-2142.77 9502.01,-2099.04"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="9502.99,-2101.48 9508.88,-2096.14 9500.95,-2096.64 9502.99,-2101.48"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="9365.04,-2155 9365.04,-2177.8 9575.65,-2177.8 9575.65,-2155 9365.04,-2155"/>
<text xml:space="preserve" text-anchor="start" x="9368.04" y="-2160.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">调用纯检查，诊断状态归 Diagnostics</text>
</g>
<!-- diagnostics&#45;&gt;entities -->
<g id="edge59" class="edge">
<title>diagnostics&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8750.6,-2259.45C8722.87,-2251.62 8694.71,-2244.17 8667.72,-2237.8 8513.69,-2201.47 8462.01,-2240.56 8316.72,-2177.8 7715.32,-1917.99 7753.5,-1574.72 7225.72,-1186.6 7198.5,-1166.58 7168.17,-1148.05 7137.49,-1131.36"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7138.91,-1129.14 7131.07,-1127.9 7136.43,-1133.76 7138.91,-1129.14"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="7776.4,-1670.8 7776.4,-1693.6 7899.09,-1693.6 7899.09,-1670.8 7776.4,-1670.8"/>
<text xml:space="preserve" text-anchor="start" x="7779.4" y="-1676.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">诊断主动读取实体快照</text>
</g>
<!-- diagnostics&#45;&gt;project_model -->
<g id="edge62" class="edge">
<title>diagnostics&#45;&gt;project_model</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M9172.79,-2259.89C9205.96,-2251.26 9240.08,-2243.48 9272.72,-2237.8 9372.99,-2220.37 10107.27,-2241.4 10186.72,-2177.8 10260.64,-2118.63 10712.12,-621.16 10661.72,-541 10530.74,-332.66 10400.15,-365.74 10162.72,-301 9739.27,-185.53 8429.6,-121.4 7899.21,-99.59"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7899.38,-96.97 7891.78,-99.29 7899.17,-102.22 7899.38,-96.97"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="10522.1,-1186.6 10522.1,-1209.4 10621.45,-1209.4 10621.45,-1186.6 10522.1,-1186.6"/>
<text xml:space="preserve" text-anchor="start" x="10525.1" y="-1192.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">关联诊断所属零件</text>
</g>
<!-- diagnostics&#45;&gt;analysis -->
<g id="edge61" class="edge">
<title>diagnostics&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M9029.58,-2237.82C9096.89,-2151.72 9204.88,-2019.31 9309.72,-1915 9350.39,-1874.54 9363.55,-1867.55 9408.72,-1832.2 9444.28,-1804.37 9459.23,-1804.56 9490.72,-1772.2 9696.83,-1560.42 9827.72,-1494.52 9827.72,-1199 9827.72,-1199 9827.72,-1199 9827.72,-712.8 9827.72,-559.71 9673.79,-479.39 9521.99,-437.41"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="9522.84,-434.92 9514.92,-435.49 9521.47,-439.98 9522.84,-434.92"/>
</g>
<!-- diagnostics&#45;&gt;semantic -->
<g id="edge60" class="edge">
<title>diagnostics&#45;&gt;semantic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8775.83,-2237.96C8740.57,-2219.25 8704.49,-2198.79 8671.72,-2177.8 8316.5,-1950.24 8287.2,-1808.01 7924.72,-1592.2 7867.13,-1557.91 7823.19,-1588.2 7786.36,-1532.2 7701.96,-1403.87 7803.88,-1339.12 7785.72,-1186.6 7770.12,-1055.54 7731.28,-908.15 7703.5,-813.53"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7706.09,-813.03 7701.45,-806.58 7701.05,-814.52 7706.09,-813.03"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="7786.36,-1509.4 7786.36,-1532.2 7920.72,-1532.2 7920.72,-1509.4 7786.36,-1509.4"/>
<text xml:space="preserve" text-anchor="start" x="7789.36" y="-1515.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取已装配的零件上下文</text>
</g>
<!-- view_service&#45;&gt;conversion -->
<g id="edge64" class="edge">
<title>view_service&#45;&gt;conversion</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M6562.63,-1640.28C6658.05,-1624.87 6767.87,-1607.42 6867.72,-1592.2 7328.74,-1521.95 7865.1,-1445.57 8186.3,-1400.39"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="8186.63,-1403 8193.69,-1399.36 8185.9,-1397.8 8186.63,-1403"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="7397,-1509.4 7397,-1532.2 7424,-1532.2 7424,-1509.4 7397,-1509.4"/>
<text xml:space="preserve" text-anchor="start" x="7400" y="-1517.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- view_service&#45;&gt;entities -->
<g id="edge65" class="edge">
<title>view_service&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M6362.16,-1592.37C6413.85,-1504.29 6500.9,-1368.51 6598.34,-1269.4 6648.34,-1218.55 6710.56,-1170.95 6766.97,-1132.27"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6768.39,-1134.49 6773.11,-1128.09 6765.43,-1130.15 6768.39,-1134.49"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="6598.34,-1348 6598.34,-1370.8 6837.72,-1370.8 6837.72,-1348 6598.34,-1348"/>
<text xml:space="preserve" text-anchor="start" x="6601.34" y="-1353.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">视图主动读取实体；派生结果经实体入口交付</text>
</g>
<!-- view_service&#45;&gt;project_model -->
<g id="edge66" class="edge">
<title>view_service&#45;&gt;project_model</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M6062.75,-1649.01C5800.34,-1611.01 5409.63,-1541.19 5290.72,-1449.4 5072.76,-1281.14 5002.89,-1125.53 5088.44,-863.8 5143.68,-694.81 5174.48,-636.06 5324.72,-541 5678.05,-317.43 6929.56,-167.04 7446.64,-113.12"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7446.64,-115.76 7453.83,-112.37 7446.1,-110.54 7446.64,-115.76"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5088.44,-863.8 5088.44,-886.6 5324.72,-886.6 5324.72,-863.8 5088.44,-863.8"/>
<text xml:space="preserve" text-anchor="start" x="5091.44" y="-869.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">从本次逻辑快照识别独立 Canvas 及其来源</text>
</g>
<!-- conversion&#45;&gt;script -->
<g id="edge71" class="edge">
<title>conversion&#45;&gt;script</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8671.2,-1449.21C8715.19,-1468.97 8761.56,-1489.85 8804.72,-1509.4 8860.77,-1534.78 8921.44,-1562.43 8977.36,-1587.98"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="8975.99,-1590.24 8983.9,-1590.97 8978.17,-1585.46 8975.99,-1590.24"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="8845.56,-1509.4 8845.56,-1532.2 8872.55,-1532.2 8872.55,-1509.4 8845.56,-1509.4"/>
<text xml:space="preserve" text-anchor="start" x="8848.56" y="-1517.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- conversion&#45;&gt;entities -->
<g id="edge70" class="edge">
<title>conversion&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8196.6,-1301.32C7917.4,-1243.61 7487.9,-1154.84 7205.61,-1096.49"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7206.47,-1093.98 7198.59,-1095.04 7205.4,-1099.12 7206.47,-1093.98"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="7743.26,-1186.6 7743.26,-1209.4 7770.25,-1209.4 7770.25,-1186.6 7743.26,-1186.6"/>
<text xml:space="preserve" text-anchor="start" x="7746.26" y="-1194.8" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- conversion&#45;&gt;project_model -->
<g id="edge72" class="edge">
<title>conversion&#45;&gt;project_model</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8416.63,-1269.53C8271.58,-1039.74 7884.96,-427.23 7734.16,-188.33"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7736.52,-187.15 7730.3,-182.21 7732.08,-189.95 7736.52,-187.15"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="8122.02,-702.4 8122.02,-725.2 8149.02,-725.2 8149.02,-702.4 8122.02,-702.4"/>
<text xml:space="preserve" text-anchor="start" x="8125.02" y="-710.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- entities&#45;&gt;script -->
<g id="edge76" class="edge">
<title>entities&#45;&gt;script</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7195.5,-1117.63C7324.13,-1151.78 7480.11,-1188.52 7622.72,-1209.4 7882.73,-1247.47 8565.98,-1157.44 8803.72,-1269.4 8878.15,-1304.45 9019.64,-1474.08 9106.53,-1584.41"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="9104.38,-1585.92 9111.07,-1590.19 9108.5,-1582.67 9104.38,-1585.92"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="8990.49,-1348 8990.49,-1370.8 9017.49,-1370.8 9017.49,-1348 8990.49,-1348"/>
<text xml:space="preserve" text-anchor="start" x="8993.49" y="-1356.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- entities&#45;&gt;files -->
<g id="edge73" class="edge">
<title>entities&#45;&gt;files</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M6645.91,-1031.19C6227.23,-1021.28 5405.44,-989.3 4715.68,-886.6 4575.83,-865.78 4423.35,-832.27 4293.33,-800.35"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4294.07,-797.82 4286.16,-798.58 4292.81,-802.92 4294.07,-797.82"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4715.68,-863.8 4715.68,-886.6 4973.72,-886.6 4973.72,-863.8 4715.68,-863.8"/>
<text xml:space="preserve" text-anchor="start" x="4718.68" y="-869.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">实体层唯一业务 IO；读取与提交分别授权到文件</text>
</g>
<!-- entities&#45;&gt;project_model -->
<g id="edge77" class="edge">
<title>entities&#45;&gt;project_model</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M6991.47,-946.73C7132.78,-769.23 7448.96,-372.07 7595.47,-188.04"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7597.39,-189.84 7600.01,-182.34 7593.28,-186.57 7597.39,-189.84"/>
</g>
<!-- entities&#45;&gt;analysis -->
<g id="edge75" class="edge">
<title>entities&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7195.73,-1010.6C7479.21,-979.99 7931.73,-917.6 8308.72,-803.8 8451.24,-760.78 8810.69,-593.05 9035.78,-485.37"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="9036.7,-487.84 9042.33,-482.24 9034.43,-483.11 9036.7,-487.84"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="8739.06,-702.4 8739.06,-725.2 8978.44,-725.2 8978.44,-702.4 8739.06,-702.4"/>
<text xml:space="preserve" text-anchor="start" x="8742.06" y="-708.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">从同次快照与脚本 AST 构造符号表及调用图</text>
</g>
<!-- entities&#45;&gt;semantic -->
<g id="edge74" class="edge">
<title>entities&#45;&gt;semantic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7129.2,-946.67C7230.47,-903.46 7352.11,-851.57 7454.62,-807.84"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7455.52,-810.31 7461.38,-804.96 7453.46,-805.48 7455.52,-810.31"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="7319.27,-863.8 7319.27,-886.6 7395.28,-886.6 7395.28,-863.8 7319.27,-863.8"/>
<text xml:space="preserve" text-anchor="start" x="7322.27" y="-869.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">快照语义装配</text>
</g>
<!-- files&#45;&gt;project_model -->
<g id="edge78" class="edge">
<title>files&#45;&gt;project_model</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3981.55,-623.85C3992.56,-530.07 4024.29,-384.57 4115.68,-301 4200.41,-223.51 4253.05,-256.22 4366.72,-240 4963.12,-154.92 6800.94,-109.24 7446.05,-95.51"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7445.92,-98.14 7453.37,-95.35 7445.81,-92.89 7445.92,-98.14"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4115.68,-379.6 4115.68,-402.4 4366.72,-402.4 4366.72,-379.6 4115.68,-379.6"/>
<text xml:space="preserve" text-anchor="start" x="4118.68" y="-385.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">文件边界使用统一相对路径校验与文件事实合同</text>
</g>
<!-- analysis&#45;&gt;script -->
<g id="edge82" class="edge">
<title>analysis&#45;&gt;script</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M9298.29,-480.92C9339.49,-542.46 9383.72,-628.21 9383.72,-712.8 9383.72,-1360.4 9383.72,-1360.4 9383.72,-1360.4 9383.72,-1444.92 9332.78,-1525.27 9281.93,-1584.41"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="9280.04,-1582.59 9277.08,-1589.96 9283.99,-1586.04 9280.04,-1582.59"/>
</g>
<!-- analysis&#45;&gt;project_model -->
<g id="edge83" class="edge">
<title>analysis&#45;&gt;project_model</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8945.59,-335.59C8645.09,-277.85 8176.2,-187.75 7899.24,-134.53"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7899.89,-131.98 7892.03,-133.14 7898.9,-137.13 7899.89,-131.98"/>
</g>
<!-- assets&#45;&gt;asset_candidates -->
<g id="edge38" class="edge">
<title>assets&#45;&gt;asset_candidates</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2420.72,-2560.67C2420.72,-2519.47 2420.72,-2470.36 2420.72,-2427.97"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2423.35,-2428.16 2420.72,-2420.66 2418.1,-2428.16 2423.35,-2428.16"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2420.72,-2477.8 2420.72,-2500.6 2636.76,-2500.6 2636.76,-2477.8 2420.72,-2477.8"/>
<text xml:space="preserve" text-anchor="start" x="2423.72" y="-2483.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">任务关联候选标识、读取确认内容并释放</text>
</g>
<!-- assets&#45;&gt;editing -->
<g id="edge39" class="edge">
<title>assets&#45;&gt;editing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2720.34,-2574.55C2745.75,-2569.39 2771.13,-2564.64 2795.72,-2560.6 3080.26,-2513.86 3176.39,-2613.48 3441.72,-2500.6 3606.26,-2430.6 3584.8,-2314.45 3746.34,-2237.8 4078.72,-2080.11 4504.2,-2028.81 4780.29,-2012.63"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4780.09,-2015.27 4787.43,-2012.22 4779.79,-2010.02 4780.09,-2015.27"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3746.34,-2316.4 3746.34,-2339.2 3985.72,-2339.2 3985.72,-2316.4 3746.34,-2316.4"/>
<text xml:space="preserve" text-anchor="start" x="3749.34" y="-2322.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">明确确认准备候选并提交，返回实际资源身份</text>
</g>
<!-- assets&#45;&gt;asset_processing -->
<g id="edge40" class="edge">
<title>assets&#45;&gt;asset_processing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2121.17,-2620.1C1861.91,-2587.64 1515.57,-2525.25 1430.36,-2417.8 1235.41,-2171.94 1726.18,-2071.33 2084.43,-2031.27"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2084.54,-2033.9 2091.71,-2030.47 2083.97,-2028.68 2084.54,-2033.9"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1430.36,-2316.4 1430.36,-2339.2 1564.72,-2339.2 1564.72,-2316.4 1430.36,-2316.4"/>
<text xml:space="preserve" text-anchor="start" x="1433.36" y="-2322.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">产物校验与明确切片预览</text>
</g>
<!-- assets&#45;&gt;asset_generation -->
<g id="edge41" class="edge">
<title>assets&#45;&gt;asset_generation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2121.22,-2631.23C1935.87,-2612.66 1695.58,-2575.38 1493.72,-2500.6 1317.96,-2435.49 1270.23,-2359.01 1222.34,-2177.8 1177.76,-2009.1 1626.77,-1863.32 1987.83,-1774.58"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1988.35,-1777.16 1995.01,-1772.82 1987.1,-1772.06 1988.35,-1777.16"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1222.34,-2155 1222.34,-2177.8 1461.72,-2177.8 1461.72,-2155 1222.34,-2155"/>
<text xml:space="preserve" text-anchor="start" x="1225.34" y="-2160.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">任务绑定原子生成与评阅，不转移调度所有权</text>
</g>
<!-- preview&#45;&gt;entities -->
<g id="edge48" class="edge">
<title>preview&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5085.56,-2560.73C5198.68,-2414.39 5430.53,-2113.13 5622.72,-1855 5708.95,-1739.19 5724.6,-1705.8 5813.72,-1592.2 5959.44,-1406.45 5953.11,-1306.09 6156.72,-1186.6 6237.29,-1139.31 6453.69,-1099.64 6635.69,-1073.15"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6635.93,-1075.77 6642.98,-1072.1 6635.18,-1070.58 6635.93,-1075.77"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5639.07,-1832.2 5639.07,-1855 5738.42,-1855 5738.42,-1832.2 5639.07,-1832.2"/>
<text xml:space="preserve" text-anchor="start" x="5642.07" y="-1838" font-family="Arial" font-size="14.00" fill="#c9c9c9">预览只读实体资源</text>
</g>
<!-- asset_candidates&#45;&gt;asset_processing -->
<g id="edge50" class="edge">
<title>asset_candidates&#45;&gt;asset_processing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2420.72,-2237.87C2420.72,-2196.67 2420.72,-2147.56 2420.72,-2105.17"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2423.35,-2105.36 2420.72,-2097.86 2418.1,-2105.36 2423.35,-2105.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2420.72,-2155 2420.72,-2177.8 2590.09,-2177.8 2590.09,-2155 2420.72,-2155"/>
<text xml:space="preserve" text-anchor="start" x="2423.72" y="-2160.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">保存同一产物的确定性校验结果</text>
</g>
<!-- asset_candidates&#45;&gt;asset_generation -->
<g id="edge51" class="edge">
<title>asset_candidates&#45;&gt;asset_generation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2649.49,-2238.01C2709.71,-2202.94 2767.39,-2156.08 2801.72,-2095 2840.92,-2025.26 2840.92,-1984.74 2801.72,-1915 2769.06,-1856.9 2715.29,-1811.67 2658.29,-1777.21"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2659.89,-1775.1 2652.1,-1773.53 2657.21,-1779.62 2659.89,-1775.1"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2831.12,-1993.6 2831.12,-2016.4 2930.48,-2016.4 2930.48,-1993.6 2831.12,-1993.6"/>
<text xml:space="preserve" text-anchor="start" x="2834.12" y="-1999.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">暂存具名产物字节</text>
</g>
<!-- editing&#45;&gt;view_service -->
<g id="edge52" class="edge">
<title>editing&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5184.54,-1915.14C5231.88,-1884.33 5288.02,-1852.47 5343.23,-1832.2 5574.11,-1747.45 5853.05,-1710.9 6052.34,-1695.14"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6052.37,-1697.77 6059.65,-1694.57 6051.97,-1692.54 6052.37,-1697.77"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5343.23,-1832.2 5343.23,-1855 5599.72,-1855 5599.72,-1832.2 5343.23,-1832.2"/>
<text xml:space="preserve" text-anchor="start" x="5346.23" y="-1838" font-family="Arial" font-size="14.00" fill="#c9c9c9">只读取具名视图；提交后的派生刷新由Host驱动</text>
</g>
<!-- editing&#45;&gt;conversion -->
<g id="edge53" class="edge">
<title>editing&#45;&gt;conversion</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5336.98,-1967.15C5647.84,-1924.32 6170.36,-1849.57 6617.72,-1772.2 7025.69,-1701.64 7121.77,-1650.07 7531.73,-1592.2 7839.16,-1548.81 7935.94,-1638.3 8227.72,-1532.2 8275.91,-1514.68 8323.36,-1485.13 8363.48,-1455.43"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="8364.81,-1457.71 8369.24,-1451.11 8361.66,-1453.51 8364.81,-1457.71"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="7531.73,-1670.8 7531.73,-1693.6 7558.72,-1693.6 7558.72,-1670.8 7531.73,-1670.8"/>
<text xml:space="preserve" text-anchor="start" x="7534.73" y="-1679" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- editing&#45;&gt;entities -->
<g id="edge54" class="edge">
<title>editing&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5159.13,-1915.07C5276.43,-1805.66 5481.5,-1614.16 5656.72,-1449.4 5780.59,-1332.93 5781.9,-1261.11 5934.72,-1186.6 6054.97,-1127.97 6389.37,-1085.83 6635.54,-1061.63"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6635.51,-1064.27 6642.72,-1060.93 6635,-1059.05 6635.51,-1064.27"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5588.79,-1509.4 5588.79,-1532.2 5746.48,-1532.2 5746.48,-1509.4 5588.79,-1509.4"/>
<text xml:space="preserve" text-anchor="start" x="5591.79" y="-1515.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">编辑候选经唯一实体入口提交</text>
</g>
<!-- editing&#45;&gt;project_model -->
<g id="edge57" class="edge">
<title>editing&#45;&gt;project_model</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4911.53,-1915.16C4837.27,-1859.44 4763.72,-1779.85 4763.72,-1683.2 4763.72,-1683.2 4763.72,-1683.2 4763.72,-1197 4763.72,-1080.04 4791.4,-1050.72 4844.69,-946.6 4885.24,-867.38 5022.98,-690.66 5081.72,-623.8 5218.83,-467.75 5230.71,-387.15 5419.72,-301 5776.85,-138.22 6949.03,-101.61 7446.38,-93.38"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7446.07,-96.01 7453.52,-93.27 7445.98,-90.76 7446.07,-96.01"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4844.69,-1025.2 4844.69,-1048 5025.72,-1048 5025.72,-1025.2 4844.69,-1025.2"/>
<text xml:space="preserve" text-anchor="start" x="4847.69" y="-1031" font-family="Arial" font-size="14.00" fill="#c9c9c9">纯变更计划使用当前逻辑实体快照</text>
</g>
<!-- editing&#45;&gt;analysis -->
<g id="edge56" class="edge">
<title>editing&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5064.94,-1915.11C5068.37,-1830.23 5079.59,-1699.71 5114.72,-1592.2 5240.03,-1208.75 5378.65,-1097.6 5752.72,-946.6 6332.56,-712.54 8206.65,-498.28 8935.21,-421.74"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="8935.39,-424.36 8942.58,-420.97 8934.84,-419.14 8935.39,-424.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5334.92,-1186.6 5334.92,-1209.4 5515.96,-1209.4 5515.96,-1186.6 5334.92,-1186.6"/>
<text xml:space="preserve" text-anchor="start" x="5337.92" y="-1192.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">核对原始与候选的符号和调用诊断</text>
</g>
<!-- editing&#45;&gt;semantic -->
<g id="edge55" class="edge">
<title>editing&#45;&gt;semantic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5089.48,-1915.14C5139.19,-1759.8 5263.36,-1439.25 5483.7,-1269.4 5789.76,-1033.47 6922.61,-832.01 7427.34,-751.85"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7427.68,-754.46 7434.68,-750.69 7426.86,-749.27 7427.68,-754.46"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5483.7,-1348 5483.7,-1370.8 5629.72,-1370.8 5629.72,-1348 5483.7,-1348"/>
<text xml:space="preserve" text-anchor="start" x="5486.7" y="-1353.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">验证候选零件的转换上下文</text>
</g>
<!-- asset_processing&#45;&gt;asset_generation -->
<g id="edge63" class="edge">
<title>asset_processing&#45;&gt;asset_generation</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2420.72,-1915.07C2420.72,-1873.87 2420.72,-1824.76 2420.72,-1782.37"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2423.35,-1782.56 2420.72,-1775.06 2418.1,-1782.56 2423.35,-1782.56"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2420.72,-1832.2 2420.72,-1855 2578.42,-1855 2578.42,-1832.2 2420.72,-1832.2"/>
<text xml:space="preserve" text-anchor="start" x="2423.72" y="-1838" font-family="Arial" font-size="14.00" fill="#c9c9c9">只读原子执行交付的具名字节</text>
</g>
<!-- asset_generation&#45;&gt;config -->
<g id="edge69" class="edge">
<title>asset_generation&#45;&gt;config</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1961.08,-1592.21C1624.6,-1527.07 1186.11,-1442.18 944.05,-1395.31"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="944.57,-1392.74 936.71,-1393.89 943.58,-1397.89 944.57,-1392.74"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1641.91,-1509.4 1641.91,-1532.2 1668.9,-1532.2 1668.9,-1509.4 1641.91,-1509.4"/>
<text xml:space="preserve" text-anchor="start" x="1644.91" y="-1517.6" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- semantic&#45;&gt;script -->
<g id="edge80" class="edge">
<title>semantic&#45;&gt;script</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7908.15,-783.61C8256.28,-889.59 8884.55,-1098.43 9044.72,-1269.4 9125.27,-1355.37 9158.16,-1490.09 9171.56,-1581.85"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="9168.96,-1582.2 9172.6,-1589.26 9174.16,-1581.47 9168.96,-1582.2"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="8969.09,-1186.6 8969.09,-1209.4 8996.08,-1209.4 8996.08,-1186.6 8969.09,-1186.6"/>
<text xml:space="preserve" text-anchor="start" x="8972.09" y="-1194.8" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- semantic&#45;&gt;project_model -->
<g id="edge81" class="edge">
<title>semantic&#45;&gt;project_model</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7672.72,-624.04C7672.72,-509.19 7672.72,-309.68 7672.72,-190.03"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7675.35,-190.3 7672.72,-182.8 7670.1,-190.3 7675.35,-190.3"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="7672.72,-379.6 7672.72,-402.4 7772.07,-402.4 7772.07,-379.6 7672.72,-379.6"/>
<text xml:space="preserve" text-anchor="start" x="7675.72" y="-385.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">工程逻辑快照合同</text>
</g>
<!-- semantic&#45;&gt;analysis -->
<g id="edge79" class="edge">
<title>semantic&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7907.91,-650.29C8042.17,-615.71 8213.94,-573.33 8368.04,-541 8556.12,-501.54 8768.9,-464.63 8935.84,-437.42"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="8935.79,-440.09 8942.77,-436.29 8934.95,-434.91 8935.79,-440.09"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="8368.04,-541 8368.04,-563.8 8455.72,-563.8 8455.72,-541 8368.04,-541"/>
<text xml:space="preserve" text-anchor="start" x="8371.04" y="-546.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">符号表与调用图</text>
</g>
</g>
</svg>
`;case`workspace_services`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="5639pt" height="2276pt"
 viewBox="0.00 0.00 5639.00 2276.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 2261.45)">
<g id="clust1" class="cluster">
<title>cluster_host</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="2444,-1952 2444,-2238.4 3004,-2238.4 3004,-1952 2444,-1952"/>
<text xml:space="preserve" text-anchor="start" x="2452" y="-2225.5" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">工作区 HOST</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_conversion</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="570,-605.6 570,-1230.8 1806,-1230.8 1806,-605.6 570,-605.6"/>
<text xml:space="preserve" text-anchor="start" x="578" y="-1217.9" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">仅缓存状态的转换服务</text>
</g>
<!-- logic -->
<g id="node1" class="node">
<title>logic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2972.45,-2164 2475.55,-2164 2475.55,-1984 2972.45,-1984 2972.45,-2164"/>
<text xml:space="preserve" text-anchor="start" x="2633.98" y="-2095" font-family="Arial" font-size="20.00" fill="#eff6ff">Host 组合根与受控入口</text>
<text xml:space="preserve" text-anchor="start" x="2545.6" y="-2072" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一 Effect ManagedRuntime；工作区服务通过原生 Layer</text>
<text xml:space="preserve" text-anchor="start" x="2495.61" y="-2054" font-family="Arial" font-size="15.00" fill="#bfdbfe">共享装配，请求和快照绑定 Host Scope；受控入口接收具名请求与取消信号，由</text>
<text xml:space="preserve" text-anchor="start" x="2606.48" y="-2036" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host 主动分派，工程状态经实体层读取。</text>
</g>
<!-- ts -->
<g id="node2" class="node">
<title>ts</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1766.11,-1148.4 1245.89,-1148.4 1245.89,-968.4 1766.11,-968.4 1766.11,-1148.4"/>
<text xml:space="preserve" text-anchor="start" x="1412.65" y="-1088.4" font-family="Arial" font-size="20.00" fill="#eff6ff">零件与 TS 视图双向转换</text>
<text xml:space="preserve" text-anchor="start" x="1351.8" y="-1065.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">内部零件实体与 TS 视图双向转换，消费完整 Context</text>
<text xml:space="preserve" text-anchor="start" x="1265.95" y="-1047.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">和显式语义依据，以同次打印状态交付正文、位置映射与独立索引声明。共享 Canvas</text>
<text xml:space="preserve" text-anchor="start" x="1320.12" y="-1029.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">服务完成内联双向转换。工作区 Scope 按零件路径持有官方 AST</text>
<text xml:space="preserve" text-anchor="start" x="1374.72" y="-1011.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">与片段状态，视图层统一驱动更新、删除与释放</text>
</g>
<!-- html -->
<g id="node3" class="node">
<title>html</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1135.61,-1148.4 610.39,-1148.4 610.39,-968.4 1135.61,-968.4 1135.61,-1148.4"/>
<text xml:space="preserve" text-anchor="start" x="725.74" y="-1097.4" font-family="Arial" font-size="20.00" fill="#eff6ff">独立 Canvas 与 HTML 视图双向转换</text>
<text xml:space="preserve" text-anchor="start" x="690.85" y="-1074.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">工作区 Layer 取得共享 CanvasConversion，无状态组合独立</text>
<text xml:space="preserve" text-anchor="start" x="630.45" y="-1056.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">Canvas 实体与视图相对路径，复用既有片段转换及固定文档壳交付完整 HTML/XML</text>
<text xml:space="preserve" text-anchor="start" x="677.96" y="-1038.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">视图；反向读取当前文本并保持原实体身份、来源及完整基准。Views</text>
<text xml:space="preserve" text-anchor="start" x="654.2" y="-1020.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">唯一调度交付与持久化；缓存、资源读取和 Scope 由共享服务拥有，PNG 由</text>
<text xml:space="preserve" text-anchor="start" x="779.63" y="-1002.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">Preview/Renderer 独立交付。</text>
</g>
<!-- canvas -->
<g id="node4" class="node">
<title>canvas</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1220.19,-825.6 785.81,-825.6 785.81,-645.6 1220.19,-645.6 1220.19,-825.6"/>
<text xml:space="preserve" text-anchor="start" x="875.19" y="-756.6" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas 与 HTML 片段双向转换</text>
<text xml:space="preserve" text-anchor="start" x="870.87" y="-733.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Canvas 实体、Base64 与 Hjson 和 HTML</text>
<text xml:space="preserve" text-anchor="start" x="805.86" y="-715.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">片段六向互转；资源读取经实体层，唯一原生 Effect Cache 归工作区</text>
<text xml:space="preserve" text-anchor="start" x="881.71" y="-697.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Scope，按方向、输入和实际资源指纹失效</text>
</g>
<!-- diagnostics -->
<g id="node5" class="node">
<title>diagnostics</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5160.35,-1148.4 4737.65,-1148.4 4737.65,-968.4 5160.35,-968.4 5160.35,-1148.4"/>
<text xml:space="preserve" text-anchor="start" x="4915.66" y="-1061.4" font-family="Arial" font-size="20.00" fill="#eff6ff">诊断业务</text>
<text xml:space="preserve" text-anchor="start" x="4757.71" y="-1038.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">按受控入口读取实体与同次分析，执行脚本和调用图 Lint 并交付诊断</text>
</g>
<!-- preview -->
<g id="node6" class="node">
<title>preview</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1794.51,-1841.2 1313.49,-1841.2 1313.49,-1661.2 1794.51,-1661.2 1794.51,-1841.2"/>
<text xml:space="preserve" text-anchor="start" x="1483.98" y="-1772.2" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas 预览业务</text>
<text xml:space="preserve" text-anchor="start" x="1333.54" y="-1749.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">接收具名 HTML 视图、viewport、固定字体与显式时间及组合根注入的 CPU</text>
<text xml:space="preserve" text-anchor="start" x="1351.03" y="-1731.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">后端；只读实体资源与调色板，调用唯一 renderer，交付源身份、PNG</text>
<text xml:space="preserve" text-anchor="start" x="1335.21" y="-1713.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">结果和完整读取基准。工作区独立拥有预览缓存，不参与视图刷新或文件写出。</text>
</g>
<!-- assets -->
<g id="node7" class="node">
<title>assets</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2503.71,-1841.2 1904.29,-1841.2 1904.29,-1661.2 2503.71,-1661.2 2503.71,-1841.2"/>
<text xml:space="preserve" text-anchor="start" x="2128.99" y="-1790.2" font-family="Arial" font-size="20.00" fill="#eff6ff">资产任务与确认业务</text>
<text xml:space="preserve" text-anchor="start" x="2150.64" y="-1767.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">同一 Host Scope</text>
<text xml:space="preserve" text-anchor="start" x="2006.39" y="-1749.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">拥有跨请求任务标识、pending→running→ready/failed/canceled</text>
<text xml:space="preserve" text-anchor="start" x="2026.87" y="-1731.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">状态、有界调度及候选关联；ready 经成功入库或丢弃分别进入</text>
<text xml:space="preserve" text-anchor="start" x="2017.69" y="-1713.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">confirmed/discarded，写入成功或部分写入失败后重读失败进入</text>
<text xml:space="preserve" text-anchor="start" x="1924.35" y="-1695.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">reconciling，实际状态重建后核对身份与候选内容，或显式丢弃候选并保留写入事实。并发执行上限</text>
</g>
<!-- editing -->
<g id="node8" class="node">
<title>editing</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2691.46,-1501.6 2144.54,-1501.6 2144.54,-1321.6 2691.46,-1321.6 2691.46,-1501.6"/>
<text xml:space="preserve" text-anchor="start" x="2384.66" y="-1441.6" font-family="Arial" font-size="20.00" fill="#eff6ff">编辑业务</text>
<text xml:space="preserve" text-anchor="start" x="2164.6" y="-1418.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">读取视图原文或快速重构意图与完整基准，按输入反向转换或读取结构化语义，以 Change</text>
<text xml:space="preserve" text-anchor="start" x="2287.94" y="-1400.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">Plan 形成统一 EntityChange/Schematics</text>
<text xml:space="preserve" text-anchor="start" x="2179.2" y="-1382.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">候选，校验后经实体提交。提交后实体重读实际文件，由 Host 主动调用 Views。TS</text>
<text xml:space="preserve" text-anchor="start" x="2236.71" y="-1364.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">编辑已接通原文与基准核对、反向转换、候选分析、提交及刷新。</text>
</g>
<!-- view_service -->
<g id="node9" class="node">
<title>view_service</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2976.11,-1148.4 2475.89,-1148.4 2475.89,-968.4 2976.11,-968.4 2976.11,-1148.4"/>
<text xml:space="preserve" text-anchor="start" x="2634.32" y="-1088.4" font-family="Arial" font-size="20.00" fill="#eff6ff">第三层：视图关联与交付</text>
<text xml:space="preserve" text-anchor="start" x="2495.95" y="-1065.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">由 Host 主动驱动的派生视图关联与交付服务。具名 TS 读取从实体取得 Context</text>
<text xml:space="preserve" text-anchor="start" x="2561.38" y="-1047.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">与基准，经共享转换交付视图。files 在启动时对照已有 TS</text>
<text xml:space="preserve" text-anchor="start" x="2511.38" y="-1029.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">产物，按实际源变化与派生路径纠偏，经实体成组交付正文和声明。memory</text>
<text xml:space="preserve" text-anchor="start" x="2575.97" y="-1011.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">按需读取。缓存归转换服务，源数据与派生数据隔离。</text>
</g>
<!-- change_plan -->
<g id="node10" class="node">
<title>change_plan</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4406.34,-1148.4 3307.66,-1148.4 3307.66,-968.4 4406.34,-968.4 4406.34,-1148.4"/>
<text xml:space="preserve" text-anchor="start" x="3798.66" y="-1097.4" font-family="Arial" font-size="20.00" fill="#eff6ff">变更计划纯计算</text>
<text xml:space="preserve" text-anchor="start" x="3754.47" y="-1074.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">视图编辑、重命名、脚本与 Canvas</text>
<text xml:space="preserve" text-anchor="start" x="3327.72" y="-1056.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">导入导出的无状态纯计算计划。单次同步调用消费同次逻辑快照、完整读取基准、原分析及具名格式编辑、重构意图或实体操作请求，输出既有强类型操作集合、诊断和实际依赖基准。Editing</text>
<text xml:space="preserve" text-anchor="start" x="3747.38" y="-1038.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">调用 Entities 物化内存候选，Entities</text>
<text xml:space="preserve" text-anchor="start" x="3734.05" y="-1020.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">从候选及未改变依赖准备语义输入，Editing</text>
<text xml:space="preserve" text-anchor="start" x="3607.36" y="-1002.4" font-family="Arial" font-size="15.00" fill="#bfdbfe">调用既有纯分析校验候选的受影响绑定后交付；候选不替换工作区快照或写工程。Entities</text>
</g>
<!-- entities -->
<g id="node11" class="node">
<title>entities</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2922.13,-825.6 2371.87,-825.6 2371.87,-645.6 2922.13,-645.6 2922.13,-825.6"/>
<text xml:space="preserve" text-anchor="start" x="2580.32" y="-774.6" font-family="Arial" font-size="20.00" fill="#eff6ff">第二层：工程实体</text>
<text xml:space="preserve" text-anchor="start" x="2451.97" y="-751.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">工程文件是唯一权威；本层从文件重读形成 MST 工作区快照、GUID</text>
<text xml:space="preserve" text-anchor="start" x="2441.96" y="-733.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">和声明关联，调用语义装配形成格式实体和完整读取基准。FormatEntity</text>
<text xml:space="preserve" text-anchor="start" x="2391.93" y="-715.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">是全部格式及派生视图实体的共同抽象根；DeviceEntity、ScriptEntity、CanvasEntity</text>
<text xml:space="preserve" text-anchor="start" x="2511.56" y="-697.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">与 ToolkitEntity 直接继承，TS/HTML 视图经</text>
<text xml:space="preserve" text-anchor="start" x="2606.15" y="-679.6" font-family="Arial" font-size="15.00" fill="#bfdbfe">ToolkitEntity</text>
</g>
<!-- files -->
<g id="node12" class="node">
<title>files</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4244.61,-502.8 3629.39,-502.8 3629.39,-322.8 4244.61,-322.8 4244.61,-502.8"/>
<text xml:space="preserve" text-anchor="start" x="3845.32" y="-442.8" font-family="Arial" font-size="20.00" fill="#eff6ff">第一层：文件管理与监听</text>
<text xml:space="preserve" text-anchor="start" x="3649.44" y="-419.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有唯一工程根并提供原始字节、实际元数据、目录枚举及四类文件变更原语；实体层唯一编排工程业务</text>
<text xml:space="preserve" text-anchor="start" x="3729.03" y="-401.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">IO。仅有一份工作区 Effect Cache 管理有界字节内容，键为含 revision</text>
<text xml:space="preserve" text-anchor="start" x="3735.69" y="-383.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">的 FileMetadata；Chokidar 提供实际变化目录批次；Host 在工作区</text>
<text xml:space="preserve" text-anchor="start" x="3744.87" y="-365.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Scope 内装配并单一消费监听，文件层不解析实体或驱动上层业务。</text>
</g>
<!-- semantic -->
<g id="node13" class="node">
<title>semantic</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2516.52,-502.8 2045.48,-502.8 2045.48,-322.8 2516.52,-322.8 2516.52,-502.8"/>
<text xml:space="preserve" text-anchor="start" x="2247.66" y="-451.8" font-family="Arial" font-size="20.00" fill="#eff6ff">语义装配</text>
<text xml:space="preserve" text-anchor="start" x="2065.95" y="-428.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">由实体层单侧调用的无状态纯装配：SdkDocument 按导出的版本化 JSON</text>
<text xml:space="preserve" text-anchor="start" x="2148.89" y="-410.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">校验原始签名、参数及枚举成员显示名、Notes</text>
<text xml:space="preserve" text-anchor="start" x="2179.72" y="-392.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">和零件类型。SemanticAssembly</text>
<text xml:space="preserve" text-anchor="start" x="2065.53" y="-374.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">消费同次工程逻辑快照、符号及调用分析和平台数据，输出完整零件 Context</text>
<text xml:space="preserve" text-anchor="start" x="2173.89" y="-356.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">和转换依据。复用既有身份、Context</text>
</g>
<!-- analysis -->
<g id="node14" class="node">
<title>analysis</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3425.44,-180 2858.56,-180 2858.56,0 3425.44,0 3425.44,-180"/>
<text xml:space="preserve" text-anchor="start" x="3075.32" y="-111" font-family="Arial" font-size="20.00" fill="#eff6ff">纯符号表与调用图</text>
<text xml:space="preserve" text-anchor="start" x="3048.64" y="-88" font-family="Arial" font-size="15.00" fill="#bfdbfe">基于实体快照、第一层 LocalAst</text>
<text xml:space="preserve" text-anchor="start" x="2878.61" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">和显式平台语义生成零件方法符号表和调用图；平台输入由同一 SDK 文档提供，不消费第二层</text>
<text xml:space="preserve" text-anchor="start" x="3082.81" y="-52" font-family="Arial" font-size="15.00" fill="#bfdbfe">Context 或转换依据</text>
</g>
<!-- logic&#45;&gt;ts -->
<g id="edge7" class="edge">
<title>logic&#45;&gt;ts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2475.89,-2067.41C2103.78,-2053.64 1426.71,-2006.01 1258,-1841.2 1066.68,-1654.31 1289.61,-1320.8 1421.91,-1156.43"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1423.94,-1158.09 1426.62,-1150.61 1419.86,-1154.78 1423.94,-1158.09"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1194.66,-1570 1194.66,-1592.8 1471.39,-1592.8 1471.39,-1570 1194.66,-1570"/>
<text xml:space="preserve" text-anchor="start" x="1197.66" y="-1575.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">WorkspaceServices.ts 仅装配；缓存由视图驱动</text>
</g>
<!-- logic&#45;&gt;html -->
<g id="edge8" class="edge">
<title>logic&#45;&gt;html</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2475.67,-2071.86C2192.87,-2064.78 1719.46,-2035.23 1329,-1924 1247.41,-1900.76 1226.63,-1889.68 1157,-1841.2 1030.96,-1753.44 972.99,-1740.53 908.39,-1601.2 842.17,-1458.35 847.3,-1271.25 858.86,-1158.47"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="861.45,-1158.87 859.64,-1151.13 856.23,-1158.31 861.45,-1158.87"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="908.39,-1570 908.39,-1592.8 1161,-1592.8 1161,-1570 908.39,-1570"/>
<text xml:space="preserve" text-anchor="start" x="911.39" y="-1575.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">WorkspaceServices.ts 仅装配 HTML 转换</text>
</g>
<!-- logic&#45;&gt;canvas -->
<g id="edge9" class="edge">
<title>logic&#45;&gt;canvas</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2475.66,-2063.72C1884.73,-2038.32 444,-1955.56 444,-1752.2 444,-1752.2 444,-1752.2 444,-1057.4 444,-896.18 621.08,-814.81 775.91,-774.49"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="776.53,-777.04 783.14,-772.64 775.23,-771.95 776.53,-777.04"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="444,-1400.2 444,-1423 674.05,-1423 674.05,-1400.2 444,-1400.2"/>
<text xml:space="preserve" text-anchor="start" x="447" y="-1406" font-family="Arial" font-size="14.00" fill="#c9c9c9">WorkspaceServices.ts 仅装配共享转换</text>
</g>
<!-- logic&#45;&gt;diagnostics -->
<g id="edge1" class="edge">
<title>logic&#45;&gt;diagnostics</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2972.37,-2068.25C3466.09,-2056.76 4535.18,-2020.9 4670,-1924 4917.16,-1746.36 4950.23,-1345.24 4951.54,-1158.5"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4954.16,-1158.68 4951.57,-1151.17 4948.91,-1158.66 4954.16,-1158.68"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4898,-1570 4898,-1592.8 5174.73,-1592.8 5174.73,-1570 4898,-1570"/>
<text xml:space="preserve" text-anchor="start" x="4901" y="-1575.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">WorkspaceServices.ts 装配诊断与受控业务入口</text>
</g>
<!-- logic&#45;&gt;preview -->
<g id="edge2" class="edge">
<title>logic&#45;&gt;preview</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2475.94,-2037.9C2325.09,-2013.28 2129.64,-1975.52 1960.81,-1924 1891.1,-1902.72 1817.05,-1873.56 1751.51,-1845.29"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1752.61,-1842.91 1744.68,-1842.33 1750.52,-1847.72 1752.61,-1842.91"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1960.81,-1901.2 1960.81,-1924 2285,-1924 2285,-1901.2 1960.81,-1901.2"/>
<text xml:space="preserve" text-anchor="start" x="1963.81" y="-1907" font-family="Arial" font-size="14.00" fill="#c9c9c9">WorkspaceServices.ts 装配预览；Host.ts 提交渲染命令</text>
</g>
<!-- logic&#45;&gt;assets -->
<g id="edge3" class="edge">
<title>logic&#45;&gt;assets</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2475.6,-2002.05C2425.97,-1981.46 2376.16,-1955.72 2333.92,-1924 2306.82,-1903.65 2282.63,-1876.18 2262.68,-1849.18"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2264.92,-1847.81 2258.4,-1843.27 2260.67,-1850.89 2264.92,-1847.81"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2333.92,-1901.2 2333.92,-1924 2641,-1924 2641,-1901.2 2333.92,-1901.2"/>
<text xml:space="preserve" text-anchor="start" x="2336.92" y="-1907" font-family="Arial" font-size="14.00" fill="#c9c9c9">同一 Workspace Layer 装配，Host 分发具名资产命令</text>
</g>
<!-- logic&#45;&gt;editing -->
<g id="edge4" class="edge">
<title>logic&#45;&gt;editing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2715.12,-1984.18C2701.09,-1877.11 2666.35,-1694.94 2584,-1561.6 2572.44,-1542.88 2557.84,-1525.14 2542.11,-1508.85"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2544.09,-1507.12 2536.95,-1503.63 2540.35,-1510.81 2544.09,-1507.12"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2688.49,-1739.8 2688.49,-1762.6 3012.68,-1762.6 3012.68,-1739.8 2688.49,-1739.8"/>
<text xml:space="preserve" text-anchor="start" x="2691.49" y="-1745.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">WorkspaceServices.ts 装配编辑；Host.ts 提交业务命令</text>
</g>
<!-- logic&#45;&gt;view_service -->
<g id="edge5" class="edge">
<title>logic&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2903.34,-1984.23C2957.31,-1947.86 3010.1,-1900.22 3040,-1841.2 3076.16,-1769.84 3057.09,-1739.35 3040,-1661.2 2997.88,-1468.58 2876.69,-1270.68 2797.78,-1156.68"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2800.1,-1155.42 2793.67,-1150.77 2795.79,-1158.42 2800.1,-1155.42"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3024.1,-1561.6 3024.1,-1601.2 3267.37,-1601.2 3267.37,-1561.6 3024.1,-1561.6"/>
<text xml:space="preserve" text-anchor="start" x="3027.1" y="-1584.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">Host 提交同次重读与展示依赖，消费 Views</text>
<text xml:space="preserve" text-anchor="start" x="3027.1" y="-1567.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">返回的派生视图、删除路径和展示影响</text>
</g>
<!-- logic&#45;&gt;change_plan -->
<g id="edge6" class="edge">
<title>logic&#45;&gt;change_plan</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2972.31,-2071.38C3453.23,-2065.65 4474.09,-2039.83 4581,-1924 4711.47,-1782.64 4214.99,-1348.81 3977.23,-1154.85"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3979.05,-1152.94 3971.58,-1150.24 3975.73,-1157.01 3979.05,-1152.94"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4448.53,-1570 4448.53,-1592.8 4652.91,-1592.8 4652.91,-1570 4448.53,-1570"/>
<text xml:space="preserve" text-anchor="start" x="4451.53" y="-1575.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">构建具备实际读取基准的零件大纲意图</text>
</g>
<!-- logic&#45;&gt;entities -->
<g id="edge10" class="edge">
<title>logic&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2972.37,-2021.23C3559.85,-1888.48 4950.02,-1508.05 4461,-968.4 4242.69,-727.49 3325.4,-880.7 3005,-825.6 2981.15,-821.5 2956.53,-816.67 2931.9,-811.41"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2932.57,-808.87 2924.68,-809.86 2931.46,-814 2932.57,-808.87"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4528.13,-1400.2 4528.13,-1423 4822.76,-1423 4822.76,-1400.2 4528.13,-1400.2"/>
<text xml:space="preserve" text-anchor="start" x="4531.13" y="-1406" font-family="Arial" font-size="14.00" fill="#c9c9c9">Host 主动重读实体；WorkspaceServices 读取状态</text>
</g>
<!-- logic&#45;&gt;files -->
<g id="edge11" class="edge">
<title>logic&#45;&gt;files</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2972.31,-2068.16C3622.7,-2052.19 5326,-1987.89 5326,-1752.2 5326,-1752.2 5326,-1752.2 5326,-1057.4 5326,-774.93 5127.46,-739.98 4879,-605.6 4823.59,-575.63 4505.88,-514.3 4254.53,-469.02"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4255.32,-466.49 4247.48,-467.75 4254.39,-471.66 4255.32,-466.49"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5326,-1238.8 5326,-1261.6 5608.94,-1261.6 5608.94,-1238.8 5326,-1238.8"/>
<text xml:space="preserve" text-anchor="start" x="5329" y="-1244.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">Host 装配并单一消费文件变化；工程业务 IO 归实体</text>
</g>
<!-- logic&#45;&gt;semantic -->
<g id="edge12" class="edge">
<title>logic&#45;&gt;semantic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2475.65,-2069.57C1803.67,-2057.01 0,-2000.19 0,-1752.2 0,-1752.2 0,-1752.2 0,-734.6 0,-530.85 1445.6,-448.2 2035.15,-422.96"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2035.08,-425.59 2042.46,-422.65 2034.85,-420.35 2035.08,-425.59"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="0,-1238.8 0,-1261.6 182.59,-1261.6 182.59,-1238.8 0,-1238.8"/>
<text xml:space="preserve" text-anchor="start" x="3" y="-1244.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">将显式 SDK 输入交给同一工作区</text>
</g>
<!-- ts&#45;&gt;canvas -->
<g id="edge30" class="edge">
<title>ts&#45;&gt;canvas</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1245.9,-986.54C1198.23,-966.2 1151.16,-940.53 1111.74,-908.4 1087.05,-888.28 1066.26,-860.99 1049.68,-834.1"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1052.12,-833.06 1046,-827.99 1047.62,-835.77 1052.12,-833.06"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1111.74,-885.6 1111.74,-908.4 1243,-908.4 1243,-885.6 1111.74,-885.6"/>
<text xml:space="preserve" text-anchor="start" x="1114.74" y="-891.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">内部 Canvas 双向转换</text>
</g>
<!-- ts&#45;&gt;entities -->
<g id="edge31" class="edge">
<title>ts&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1543.5,-968.72C1561.03,-937.65 1584.97,-905.55 1615.92,-885.6 1677.82,-845.7 2078.27,-796.27 2361.45,-765.57"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2361.71,-768.19 2368.89,-764.77 2361.15,-762.97 2361.71,-768.19"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1615.92,-885.6 1615.92,-908.4 2007,-908.4 2007,-885.6 1615.92,-885.6"/>
<text xml:space="preserve" text-anchor="start" x="1618.92" y="-891.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">转换读取原版零件及基准，具名视图保留源身份，反向结果由原版实体交付</text>
</g>
<!-- html&#45;&gt;canvas -->
<g id="edge32" class="edge">
<title>html&#45;&gt;canvas</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M844.41,-968.5C840.09,-941.11 840.14,-911.38 850.97,-885.6 858.85,-866.86 870.35,-849.3 883.57,-833.27"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="885.34,-835.23 888.22,-827.82 881.35,-831.82 885.34,-835.23"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="850.97,-885.6 850.97,-908.4 997,-908.4 997,-885.6 850.97,-885.6"/>
<text xml:space="preserve" text-anchor="start" x="853.97" y="-891.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">共享片段服务的工作区装配</text>
</g>
<!-- html&#45;&gt;entities -->
<g id="edge33" class="edge">
<title>html&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1122.34,-968.5C1214.85,-938.34 1321.3,-906.92 1420.07,-885.6 1509.82,-866.23 2028.04,-806.15 2361.65,-768.46"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2361.79,-771.09 2368.95,-767.64 2361.2,-765.87 2361.79,-771.09"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1420.07,-885.6 1420.07,-908.4 1563,-908.4 1563,-885.6 1420.07,-885.6"/>
<text xml:space="preserve" text-anchor="start" x="1423.07" y="-891.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">独立 Canvas 与视图实体</text>
</g>
<!-- canvas&#45;&gt;entities -->
<g id="edge34" class="edge">
<title>canvas&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1220.04,-735.6C1513.32,-735.6 2036.78,-735.6 2361.62,-735.6"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2361.61,-738.23 2369.11,-735.6 2361.61,-732.98 2361.61,-738.23"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1740.52,-738.6 1740.52,-761.4 1851.54,-761.4 1851.54,-738.6 1740.52,-738.6"/>
<text xml:space="preserve" text-anchor="start" x="1743.52" y="-744.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">实体输入与资源依赖</text>
</g>
<!-- diagnostics&#45;&gt;entities -->
<g id="edge13" class="edge">
<title>diagnostics&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4816.16,-968.5C4760.7,-936.17 4694.12,-903.26 4629,-885.6 4280.45,-791.08 3362.59,-876.1 3005,-825.6 2981.17,-822.24 2956.63,-817.94 2932.09,-813.06"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2932.79,-810.53 2924.92,-811.61 2931.75,-815.67 2932.79,-810.53"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4694.45,-885.6 4694.45,-908.4 4817.14,-908.4 4817.14,-885.6 4694.45,-885.6"/>
<text xml:space="preserve" text-anchor="start" x="4697.45" y="-891.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">诊断主动读取实体快照</text>
</g>
<!-- diagnostics&#45;&gt;semantic -->
<g id="edge14" class="edge">
<title>diagnostics&#45;&gt;semantic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4913.08,-968.56C4896.43,-937.84 4873.64,-906.04 4844,-885.6 4444.32,-609.97 3170.32,-591.62 2693,-502.8 2638.99,-492.75 2581.22,-480.94 2526.55,-469.27"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2527.22,-466.73 2519.34,-467.72 2526.12,-471.86 2527.22,-466.73"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4717.87,-724.2 4717.87,-747 4852.23,-747 4852.23,-724.2 4717.87,-724.2"/>
<text xml:space="preserve" text-anchor="start" x="4720.87" y="-730" font-family="Arial" font-size="14.00" fill="#c9c9c9">读取已装配的零件上下文</text>
</g>
<!-- diagnostics&#45;&gt;analysis -->
<g id="edge15" class="edge">
<title>diagnostics&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4957.56,-968.45C4962.28,-870.47 4955.5,-712.64 4879,-605.6 4696.55,-350.3 4571.09,-343.92 4275,-240 4000.62,-143.7 3669.02,-108.83 3435.67,-96.61"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3435.98,-94 3428.36,-96.24 3435.71,-99.24 3435.98,-94"/>
</g>
<!-- preview&#45;&gt;entities -->
<g id="edge16" class="edge">
<title>preview&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1535.33,-1661.23C1510.33,-1530.77 1475.23,-1296.74 1531.65,-1238.8 1543.33,-1226.8 1817.21,-1236.38 1833,-1230.8 2070.98,-1146.64 2065.12,-1011.33 2284,-885.6 2319.14,-865.42 2357.54,-846.57 2395.8,-829.53"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2396.43,-832.12 2402.23,-826.68 2394.31,-827.32 2396.43,-832.12"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1531.65,-1238.8 1531.65,-1261.6 1631,-1261.6 1631,-1238.8 1531.65,-1238.8"/>
<text xml:space="preserve" text-anchor="start" x="1534.65" y="-1244.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">预览只读实体资源</text>
</g>
<!-- assets&#45;&gt;editing -->
<g id="edge17" class="edge">
<title>assets&#45;&gt;editing</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2260.23,-1661.5C2289.66,-1615.06 2325.77,-1558.09 2356.02,-1510.38"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2358.17,-1511.88 2359.97,-1504.14 2353.74,-1509.07 2358.17,-1511.88"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2317.42,-1570 2317.42,-1592.8 2556.8,-1592.8 2556.8,-1570 2317.42,-1570"/>
<text xml:space="preserve" text-anchor="start" x="2320.42" y="-1575.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">明确确认准备候选并提交，返回实际资源身份</text>
</g>
<!-- editing&#45;&gt;ts -->
<g id="edge20" class="edge">
<title>editing&#45;&gt;ts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2144.84,-1326.08C2084.54,-1306.05 2021.27,-1283.98 1962.97,-1261.6 1877.19,-1228.67 1784.16,-1188.38 1704.57,-1152.45"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1706.11,-1150.26 1698.19,-1149.56 1703.94,-1155.04 1706.11,-1150.26"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1962.97,-1238.8 1962.97,-1261.6 2172,-1261.6 2172,-1238.8 1962.97,-1238.8"/>
<text xml:space="preserve" text-anchor="start" x="1965.97" y="-1244.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">核对当前视图并复用 fromTs 反向转换</text>
</g>
<!-- editing&#45;&gt;html -->
<g id="edge21" class="edge">
<title>editing&#45;&gt;html</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2144.74,-1395.71C1824.64,-1375.33 1315.57,-1332.9 1138.72,-1261.6 1077.73,-1237.01 1018.62,-1194.51 971.7,-1154.81"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="973.68,-1153.05 966.27,-1150.17 970.27,-1157.04 973.68,-1153.05"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1138.72,-1238.8 1138.72,-1261.6 1417,-1261.6 1417,-1238.8 1138.72,-1238.8"/>
<text xml:space="preserve" text-anchor="start" x="1141.72" y="-1244.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">复核独立 Canvas 视图并反向转换编辑后的 HTML</text>
</g>
<!-- editing&#45;&gt;view_service -->
<g id="edge18" class="edge">
<title>editing&#45;&gt;view_service</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2495.72,-1321.98C2540.05,-1271.43 2595.65,-1208.03 2641.12,-1156.19"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2643.07,-1157.94 2646.04,-1150.58 2639.12,-1154.48 2643.07,-1157.94"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2562.76,-1238.8 2562.76,-1261.6 2819.26,-1261.6 2819.26,-1238.8 2562.76,-1238.8"/>
<text xml:space="preserve" text-anchor="start" x="2565.76" y="-1244.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">只读取具名视图；提交后的派生刷新由Host驱动</text>
</g>
<!-- editing&#45;&gt;change_plan -->
<g id="edge19" class="edge">
<title>editing&#45;&gt;change_plan</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2691.16,-1369.04C2848.35,-1342.92 3048.99,-1305.81 3225,-1261.6 3347.81,-1230.75 3481.68,-1189.11 3594.47,-1151.64"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3595.11,-1154.19 3601.4,-1149.33 3593.46,-1149.21 3595.11,-1154.19"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3294.59,-1238.8 3294.59,-1261.6 3405.61,-1261.6 3405.61,-1238.8 3294.59,-1238.8"/>
<text xml:space="preserve" text-anchor="start" x="3297.59" y="-1244.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">统一变更计划与候选</text>
</g>
<!-- editing&#45;&gt;entities -->
<g id="edge22" class="edge">
<title>editing&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2407,-1321.67C2398.59,-1290.75 2383.84,-1258.84 2358,-1238.8 2341.31,-1225.86 2277.59,-1246.35 2263.3,-1230.8 2184.39,-1144.93 2206,-1069.97 2263.3,-968.4 2296.09,-910.29 2349.94,-865.11 2407.07,-830.71"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2408.17,-833.11 2413.29,-827.04 2405.5,-828.59 2408.17,-833.11"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2263.3,-1047 2263.3,-1069.8 2421,-1069.8 2421,-1047 2263.3,-1047"/>
<text xml:space="preserve" text-anchor="start" x="2266.3" y="-1052.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">编辑候选经唯一实体入口提交</text>
</g>
<!-- editing&#45;&gt;semantic -->
<g id="edge23" class="edge">
<title>editing&#45;&gt;semantic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2144.68,-1399.43C1655.74,-1377.25 670.33,-1321.81 543,-1230.8 415.03,-1139.33 430.17,-1062.16 396.97,-908.4 368.19,-775.09 343.74,-741.92 543,-605.6 663.56,-523.12 1585.25,-456.25 2035.29,-428.14"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2035.16,-430.77 2042.48,-427.69 2034.83,-425.53 2035.16,-430.77"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="396.97,-885.6 396.97,-908.4 543,-908.4 543,-885.6 396.97,-885.6"/>
<text xml:space="preserve" text-anchor="start" x="399.97" y="-891.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">验证候选零件的转换上下文</text>
</g>
<!-- editing&#45;&gt;analysis -->
<g id="edge24" class="edge">
<title>editing&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2691.46,-1386.96C2896.53,-1352.45 3142,-1267.64 3142,-1059.4 3142,-1059.4 3142,-1059.4 3142,-411.8 3142,-337.54 3142,-253.62 3142,-190.24"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3144.63,-190.38 3142,-182.88 3139.38,-190.38 3144.63,-190.38"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3142,-724.2 3142,-747 3323.03,-747 3323.03,-724.2 3142,-724.2"/>
<text xml:space="preserve" text-anchor="start" x="3145" y="-730" font-family="Arial" font-size="14.00" fill="#c9c9c9">核对原始与候选的符号和调用诊断</text>
</g>
<!-- view_service&#45;&gt;ts -->
<g id="edge25" class="edge">
<title>view_service&#45;&gt;ts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2572.75,-1148.22C2517.93,-1175.6 2454.46,-1202.1 2393,-1215.9 2174.23,-1265.03 1922.31,-1209.74 1742.98,-1151.57"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1743.98,-1149.14 1736.04,-1149.3 1742.35,-1154.13 1743.98,-1149.14"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2199.15,-1238.8 2199.15,-1261.6 2356.85,-1261.6 2356.85,-1238.8 2199.15,-1238.8"/>
<text xml:space="preserve" text-anchor="start" x="2202.15" y="-1244.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">视图唯一驱动转换与缓存释放</text>
</g>
<!-- view_service&#45;&gt;html -->
<g id="edge26" class="edge">
<title>view_service&#45;&gt;html</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2572.75,-1148.22C2517.93,-1175.6 2454.46,-1202.1 2393,-1215.9 2132.38,-1274.43 1451.08,-1276.78 1191,-1215.9 1135.52,-1202.91 1078.61,-1178.75 1028.56,-1153.18"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1029.85,-1150.9 1021.99,-1149.78 1027.44,-1155.56 1029.85,-1150.9"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1657.92,-1238.8 1657.92,-1261.6 1870.08,-1261.6 1870.08,-1238.8 1657.92,-1238.8"/>
<text xml:space="preserve" text-anchor="start" x="1660.92" y="-1244.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">从具名 Canvas 实体提供 HTML 视图</text>
</g>
<!-- view_service&#45;&gt;entities -->
<g id="edge27" class="edge">
<title>view_service&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2704.1,-968.47C2693.93,-927.18 2681.81,-877.95 2671.36,-835.5"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2673.94,-835.02 2669.6,-828.37 2668.84,-836.28 2673.94,-835.02"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2688.87,-885.6 2688.87,-908.4 2928.25,-908.4 2928.25,-885.6 2688.87,-885.6"/>
<text xml:space="preserve" text-anchor="start" x="2691.87" y="-891.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">视图主动读取实体；派生结果经实体入口交付</text>
</g>
<!-- change_plan&#45;&gt;entities -->
<g id="edge28" class="edge">
<title>change_plan&#45;&gt;entities</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3521.55,-968.47C3336.22,-919.33 3108.46,-858.95 2931.84,-812.12"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2932.73,-809.64 2924.81,-810.25 2931.38,-814.71 2932.73,-809.64"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3288.28,-885.6 3288.28,-908.4 3595.34,-908.4 3595.34,-885.6 3288.28,-885.6"/>
<text xml:space="preserve" text-anchor="start" x="3291.28" y="-891.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">只引用格式实体和读取基准；不调用实体服务或建立 Tree</text>
</g>
<!-- change_plan&#45;&gt;analysis -->
<g id="edge29" class="edge">
<title>change_plan&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3980.25,-968.69C4165.11,-825.02 4474.78,-536.03 4300,-322.8 4192.69,-191.88 3742.03,-133.41 3435.6,-108.4"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3435.92,-105.79 3428.23,-107.8 3435.5,-111.02 3435.92,-105.79"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4331.33,-562.8 4331.33,-585.6 4442.35,-585.6 4442.35,-562.8 4331.33,-562.8"/>
<text xml:space="preserve" text-anchor="start" x="4334.33" y="-568.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">只读符号表与调用图</text>
</g>
<!-- entities&#45;&gt;files -->
<g id="edge35" class="edge">
<title>entities&#45;&gt;files</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2878.45,-645.76C2920.24,-631.28 2963.66,-617.24 3005,-605.6 3206.91,-548.76 3437.81,-501.12 3619.27,-467.54"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3619.63,-470.14 3626.53,-466.2 3618.68,-464.98 3619.63,-470.14"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3155.53,-562.8 3155.53,-585.6 3413.58,-585.6 3413.58,-562.8 3155.53,-562.8"/>
<text xml:space="preserve" text-anchor="start" x="3158.53" y="-568.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">实体层唯一业务 IO；读取与提交分别授权到文件</text>
</g>
<!-- entities&#45;&gt;semantic -->
<g id="edge36" class="edge">
<title>entities&#45;&gt;semantic</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2545.53,-645.67C2497.24,-603.33 2439.42,-552.66 2390.17,-509.49"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2391.99,-507.59 2384.62,-504.62 2388.53,-511.54 2391.99,-507.59"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2474.97,-562.8 2474.97,-585.6 2550.99,-585.6 2550.99,-562.8 2474.97,-562.8"/>
<text xml:space="preserve" text-anchor="start" x="2477.97" y="-568.6" font-family="Arial" font-size="14.00" fill="#c9c9c9">快照语义装配</text>
</g>
<!-- entities&#45;&gt;analysis -->
<g id="edge37" class="edge">
<title>entities&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2668.92,-645.66C2694.12,-556.88 2742.27,-420 2819.62,-322.8 2862.08,-269.44 2919.87,-222.71 2974.79,-185.45"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2975.95,-187.83 2980.71,-181.47 2973.02,-183.48 2975.95,-187.83"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2819.62,-401.4 2819.62,-424.2 3059,-424.2 3059,-401.4 2819.62,-401.4"/>
<text xml:space="preserve" text-anchor="start" x="2822.62" y="-407.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">从同次快照与脚本 AST 构造符号表及调用图</text>
</g>
<!-- semantic&#45;&gt;analysis -->
<g id="edge38" class="edge">
<title>semantic&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2410.69,-322.88C2458.09,-293.35 2513.14,-262.33 2566.32,-240 2655.51,-202.54 2756.55,-172.54 2848.8,-149.55"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2849.26,-152.14 2855.91,-147.8 2848,-147.05 2849.26,-152.14"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2566.32,-240 2566.32,-262.8 2654,-262.8 2654,-240 2566.32,-240"/>
<text xml:space="preserve" text-anchor="start" x="2569.32" y="-245.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">符号表与调用图</text>
</g>
</g>
</svg>
`;case`frontend`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1515pt" height="1135pt"
 viewBox="0.00 0.00 1515.00 1135.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1119.85)">
<!-- packaging -->
<g id="node1" class="node">
<title>packaging</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="829.14,-1104.8 253.92,-1104.8 253.92,-924.8 829.14,-924.8 829.14,-1104.8"/>
<text xml:space="preserve" text-anchor="start" x="466.52" y="-1035.8" font-family="Arial" font-size="20.00" fill="#eff6ff">扩展清单与构建入口</text>
<text xml:space="preserve" text-anchor="start" x="334.39" y="-1012.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">声明 VS Code ESM 扩展入口、原生配置默认值与 Webview UI；正式</text>
<text xml:space="preserve" text-anchor="start" x="273.98" y="-994.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">VSIX 在顶层构建区装配包内入口、共享运行依赖、WASM、固定字体、语言资源及同树版本的</text>
<text xml:space="preserve" text-anchor="start" x="346.49" y="-976.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">Skill，运行时只按扩展位置读取，不依赖开发仓库；不承载领域业务。</text>
</g>
<!-- tests -->
<g id="node2" class="node">
<title>tests</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1291.87,-1104.8 939.19,-1104.8 939.19,-924.8 1291.87,-924.8 1291.87,-1104.8"/>
<text xml:space="preserve" text-anchor="start" x="1023.85" y="-1017.8" font-family="Arial" font-size="20.00" fill="#eff6ff">前端行为与生命周期测试</text>
<text xml:space="preserve" text-anchor="start" x="959.25" y="-994.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">验证前端交互、配置与宿主释放；不建立生产配置副本。</text>
</g>
<!-- plugin -->
<g id="node3" class="node">
<title>plugin</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1156.41,-803.8 658.66,-803.8 658.66,-623.8 1156.41,-623.8 1156.41,-803.8"/>
<text xml:space="preserve" text-anchor="start" x="786.37" y="-752.8" font-family="Arial" font-size="20.00" fill="#eff6ff">VSCode 宿主与 Effect 组合根</text>
<text xml:space="preserve" text-anchor="start" x="796.67" y="-729.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">绑定原生配置、webview 与同一 Host</text>
<text xml:space="preserve" text-anchor="start" x="738.33" y="-711.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">生命周期；组件经具名入口获取和关闭，调用方以 try/finally</text>
<text xml:space="preserve" text-anchor="start" x="678.71" y="-693.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">持有资源；请求接受具名输入与 AbortSignal，不接收跨模块业务回调。Canvas</text>
<text xml:space="preserve" text-anchor="start" x="711.23" y="-675.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">预览沿用 Host 的 Views、实体资源与唯一 CPU renderer，只展示</text>
<text xml:space="preserve" text-anchor="start" x="721.66" y="-657.8" font-family="Arial" font-size="15.00" fill="#bfdbfe">PNG 和文本，不独立读取或监听工程文件；领域能力交给 Host。</text>
</g>
<!-- language -->
<g id="node4" class="node">
<title>language</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="621.06,-481 0,-481 0,-301 621.06,-301 621.06,-481"/>
<text xml:space="preserve" text-anchor="start" x="243.85" y="-421" font-family="Arial" font-size="20.00" fill="#eff6ff">标准语言服务接入</text>
<text xml:space="preserve" text-anchor="start" x="101.71" y="-398" font-family="Arial" font-size="15.00" fill="#bfdbfe">VS Code 通过标准 LSP 进程内连接接入同一 Host；connect 接收同一</text>
<text xml:space="preserve" text-anchor="start" x="295.11" y="-380" font-family="Arial" font-size="15.00" fill="#bfdbfe">Host</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-362" font-family="Arial" font-size="15.00" fill="#bfdbfe">与标准客户端选项，接入层拥有标准消息连接和客户端生命周期，不接受外部进程启动或业务回调。Host</text>
<text xml:space="preserve" text-anchor="start" x="210.51" y="-344" font-family="Arial" font-size="15.00" fill="#bfdbfe">拥有查询，接入层不持有工程状态。</text>
</g>
<!-- ui -->
<g id="node5" class="node">
<title>ui</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1408.31,-481 954.76,-481 954.76,-301 1408.31,-301 1408.31,-481"/>
<text xml:space="preserve" text-anchor="start" x="1073.18" y="-394" font-family="Arial" font-size="20.00" fill="#eff6ff">单页侧栏、配置区与展开日志</text>
<text xml:space="preserve" text-anchor="start" x="974.81" y="-371" font-family="Arial" font-size="15.00" fill="#bfdbfe">显示侧栏与配置交互，消费宿主合同；不直接使用 VS Code 或文件 IO。</text>
</g>
<!-- host_client -->
<g id="node6" class="node">
<title>host_client</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1402.04,-180 961.02,-180 961.02,0 1402.04,0 1402.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="1106.52" y="-111" font-family="Arial" font-size="20.00" fill="#eff6ff">只读合同与配置计划</text>
<text xml:space="preserve" text-anchor="start" x="981.07" y="-88" font-family="Arial" font-size="15.00" fill="#bfdbfe">提供前端通信合同与同一目标的配置、端点和 Skill 范围计划；官方 CLI</text>
<text xml:space="preserve" text-anchor="start" x="1005.24" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">拥有其配置写入，文件目标使用结构化编辑与原子写。新增 CLI</text>
<text xml:space="preserve" text-anchor="start" x="1006.5" y="-52" font-family="Arial" font-size="15.00" fill="#bfdbfe">接入在写入前明确失败；不读取游戏工程实体或管理领域状态。</text>
</g>
<!-- tests&#45;&gt;plugin -->
<g id="edge1" class="edge">
<title>tests&#45;&gt;plugin</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1053.69,-924.9C1029.02,-889.44 1000.54,-848.51 975.32,-812.24"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="977.48,-810.76 971.04,-806.1 973.17,-813.76 977.48,-810.76"/>
</g>
<!-- tests&#45;&gt;language -->
<g id="edge2" class="edge">
<title>tests&#45;&gt;language</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M939.22,-942.97C920.87,-936.48 902.4,-930.29 884.53,-924.8 656.89,-854.93 522.17,-980.55 362.59,-803.8 286.61,-719.64 284.36,-583.36 293.92,-490.83"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="296.5,-491.36 294.71,-483.62 291.28,-490.79 296.5,-491.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="362.59,-702.4 362.59,-725.2 603.53,-725.2 603.53,-702.4 362.59,-702.4"/>
<text xml:space="preserve" text-anchor="start" x="365.59" y="-708.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">通过标准协议验证真实 Host 导航及文档关闭</text>
</g>
<!-- tests&#45;&gt;ui -->
<g id="edge3" class="edge">
<title>tests&#45;&gt;ui</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1166.35,-925.02C1184.39,-888.66 1202.47,-845.42 1211.53,-803.8 1234.41,-698.74 1220.18,-575.43 1204.47,-491.31"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1207.05,-490.84 1203.07,-483.97 1201.9,-491.83 1207.05,-490.84"/>
</g>
<!-- tests&#45;&gt;host_client -->
<g id="edge4" class="edge">
<title>tests&#45;&gt;host_client</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1223.09,-924.8C1242.22,-906.15 1260.98,-885.74 1276.53,-864.8 1389.65,-712.46 1420.88,-665.89 1463.53,-481 1481.51,-403.05 1499.43,-372.49 1463.53,-301 1440.55,-255.23 1402.34,-216.9 1361.35,-186.06"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1363.15,-184.12 1355.55,-181.78 1360.03,-188.35 1363.15,-184.12"/>
</g>
<!-- plugin&#45;&gt;language -->
<g id="edge5" class="edge">
<title>plugin&#45;&gt;language</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M658.87,-643.61C601.08,-622.33 541.35,-595.86 489.49,-563.8 456.03,-543.11 423.66,-515.32 395.87,-488.12"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="397.86,-486.4 390.68,-482.98 394.16,-490.13 397.86,-486.4"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="489.49,-541 489.49,-563.8 705.53,-563.8 705.53,-541 489.49,-541"/>
<text xml:space="preserve" text-anchor="start" x="492.49" y="-546.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">启动标准客户端，关闭时先释放消息连接</text>
</g>
<!-- plugin&#45;&gt;ui -->
<g id="edge6" class="edge">
<title>plugin&#45;&gt;ui</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M983.49,-623.87C1019.35,-581.88 1062.22,-531.69 1098.89,-488.76"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1100.82,-490.54 1103.69,-483.13 1096.83,-487.13 1100.82,-490.54"/>
</g>
<!-- plugin&#45;&gt;host_client -->
<g id="edge7" class="edge">
<title>plugin&#45;&gt;host_client</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M882.98,-624C863.95,-536.85 848.51,-402.61 899.53,-301 922.51,-255.23 960.73,-216.9 1001.71,-186.06"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1003.03,-188.35 1007.51,-181.78 999.91,-184.12 1003.03,-188.35"/>
</g>
<!-- ui&#45;&gt;host_client -->
<g id="edge8" class="edge">
<title>ui&#45;&gt;host_client</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1181.53,-301.1C1181.53,-266.24 1181.53,-226.09 1181.53,-190.28"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1184.16,-190.34 1181.53,-182.84 1178.91,-190.34 1184.16,-190.34"/>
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
`;case`legacy`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="956pt" height="510pt"
 viewBox="0.00 0.00 956.00 510.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 495.05)">
<!-- mcp -->
<g id="node1" class="node">
<title>mcp</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="430.19,-480 0,-480 0,-300 430.19,-300 430.19,-480"/>
<text xml:space="preserve" text-anchor="start" x="156.75" y="-393" font-family="Arial" font-size="20.00" fill="#eff6ff">MCP 协议入口</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-370" font-family="Arial" font-size="15.00" fill="#bfdbfe">冻结的 C# MCP 宿主入口参考；保留旧协议宿主的启动和调用边界。</text>
</g>
<!-- core -->
<g id="node2" class="node">
<title>core</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="669.18,-180 279,-180 279,0 669.18,0 669.18,-180"/>
<text xml:space="preserve" text-anchor="start" x="440.75" y="-93" font-family="Arial" font-size="20.00" fill="#eff6ff">核心逻辑</text>
<text xml:space="preserve" text-anchor="start" x="299.06" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">组织旧核心参考文件的职责边界；旧文件只作格式与行为证据。</text>
</g>
<!-- host -->
<g id="node3" class="node">
<title>host</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="925.71,-480 540.47,-480 540.47,-300 925.71,-300 925.71,-480"/>
<text xml:space="preserve" text-anchor="start" x="653.06" y="-402" font-family="Arial" font-size="20.00" fill="#eff6ff">VSCode Host 入口</text>
<text xml:space="preserve" text-anchor="start" x="560.53" y="-379" font-family="Arial" font-size="15.00" fill="#bfdbfe">冻结的 C# VS Code Host 入口参考；保留旧 stdin/stdout</text>
<text xml:space="preserve" text-anchor="start" x="639.32" y="-361" font-family="Arial" font-size="15.00" fill="#bfdbfe">命令及诊断推送协议的行为证据。</text>
</g>
<!-- mcp&#45;&gt;core -->
<g id="edge1" class="edge">
<title>mcp&#45;&gt;core</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M292.1,-300.4C323,-264.84 358.71,-223.76 390.27,-187.45"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="392.01,-189.44 394.95,-182.06 388.05,-186 392.01,-189.44"/>
</g>
<!-- host&#45;&gt;core -->
<g id="edge2" class="edge">
<title>host&#45;&gt;core</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M656.09,-300.4C625.18,-264.84 589.47,-223.76 557.92,-187.45"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="560.14,-186 553.24,-182.06 556.17,-189.44 560.14,-186"/>
</g>
</g>
</svg>
`;case`legacy_core`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 15.0.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2441pt" height="1110pt"
 viewBox="0.00 0.00 2441.00 1110.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1095.05)">
<!-- composition -->
<g id="node1" class="node">
<title>composition</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="442.63,-1080 122.59,-1080 122.59,-900 442.63,-900 442.63,-1080"/>
<text xml:space="preserve" text-anchor="start" x="232.6" y="-1002" font-family="Arial" font-size="20.00" fill="#eff6ff">核心服务装配</text>
<text xml:space="preserve" text-anchor="start" x="165.91" y="-979" font-family="Arial" font-size="15.00" fill="#bfdbfe">冻结的 C# 核心门面与 ToolkitServices</text>
<text xml:space="preserve" text-anchor="start" x="145.08" y="-961" font-family="Arial" font-size="15.00" fill="#bfdbfe">服务装配参考；用于核对旧入口和服务组合方式。</text>
</g>
<!-- analysis -->
<g id="node2" class="node">
<title>analysis</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="565.21,-780 0,-780 0,-600 565.21,-600 565.21,-780"/>
<text xml:space="preserve" text-anchor="start" x="249.27" y="-693" font-family="Arial" font-size="20.00" fill="#eff6ff">工程分析</text>
<text xml:space="preserve" text-anchor="start" x="20.06" y="-670" font-family="Arial" font-size="15.00" fill="#bfdbfe">冻结的 AST 解析服务、符号引用、调用图与脚本归属索引参考；用于核对游戏脚本分析语义。</text>
</g>
<!-- bescript -->
<g id="node3" class="node">
<title>bescript</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="516.89,-480 48.33,-480 48.33,-300 516.89,-300 516.89,-480"/>
<text xml:space="preserve" text-anchor="start" x="225.37" y="-402" font-family="Arial" font-size="20.00" fill="#eff6ff">BeScript 语法</text>
<text xml:space="preserve" text-anchor="start" x="68.38" y="-379" font-family="Arial" font-size="15.00" fill="#bfdbfe">冻结的 BeScript 词法、语法解析、AST 与文本序列化参考，包含 Canvas</text>
<text xml:space="preserve" text-anchor="start" x="220.1" y="-361" font-family="Arial" font-size="15.00" fill="#bfdbfe">内联标记的解析行为。</text>
</g>
<!-- canvas -->
<g id="node4" class="node">
<title>canvas</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="471.45,-180 93.77,-180 93.77,0 471.45,0 471.45,-180"/>
<text xml:space="preserve" text-anchor="start" x="229.25" y="-102" font-family="Arial" font-size="20.00" fill="#eff6ff">Canvas 数据</text>
<text xml:space="preserve" text-anchor="start" x="144.66" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">冻结的 Canvas 二进制、内联 Hjson 与 HTML</text>
<text xml:space="preserve" text-anchor="start" x="113.82" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">片段编解码参考；用于核对字段布局、内联参数和转义语义。</text>
</g>
<!-- infra -->
<g id="node5" class="node">
<title>infra</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1146.46,-1080 618.75,-1080 618.75,-900 1146.46,-900 1146.46,-1080"/>
<text xml:space="preserve" text-anchor="start" x="849.27" y="-993" font-family="Arial" font-size="20.00" fill="#eff6ff">基础设施</text>
<text xml:space="preserve" text-anchor="start" x="638.81" y="-970" font-family="Arial" font-size="15.00" fill="#bfdbfe">冻结的日志、进程、配置、文件系统与文本工具参考；保留旧宿主的基础设施行为证据。</text>
</g>
<!-- lint -->
<g id="node6" class="node">
<title>lint</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1058.94,-780 706.27,-780 706.27,-600 1058.94,-600 1058.94,-780"/>
<text xml:space="preserve" text-anchor="start" x="815.93" y="-702" font-family="Arial" font-size="20.00" fill="#eff6ff">游戏工程静态检查</text>
<text xml:space="preserve" text-anchor="start" x="752.55" y="-679" font-family="Arial" font-size="15.00" fill="#bfdbfe">冻结的 LintEngine 规则清单与 CallTargets</text>
<text xml:space="preserve" text-anchor="start" x="726.33" y="-661" font-family="Arial" font-size="15.00" fill="#bfdbfe">条件语义参考；用于核对既有静态检查条目的游戏语义。</text>
</g>
<!-- persistence -->
<g id="node7" class="node">
<title>persistence</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1090.2,-480 675.01,-480 675.01,-300 1090.2,-300 1090.2,-480"/>
<text xml:space="preserve" text-anchor="start" x="840.93" y="-402" font-family="Arial" font-size="20.00" fill="#eff6ff">工程持久化</text>
<text xml:space="preserve" text-anchor="start" x="791.75" y="-379" font-family="Arial" font-size="15.00" fill="#bfdbfe">冻结的 ProjectModel、FileIO</text>
<text xml:space="preserve" text-anchor="start" x="695.07" y="-361" font-family="Arial" font-size="15.00" fill="#bfdbfe">与实体工具参考；用于核对工程目录、实体识别和文件持久化行为。</text>
</g>
<!-- refactor -->
<g id="node8" class="node">
<title>refactor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1183.97,-180 581.25,-180 581.25,0 1183.97,0 1183.97,-180"/>
<text xml:space="preserve" text-anchor="start" x="832.6" y="-102" font-family="Arial" font-size="20.00" fill="#eff6ff">游戏逻辑重构</text>
<text xml:space="preserve" text-anchor="start" x="836.34" y="-79" font-family="Arial" font-size="15.00" fill="#bfdbfe">冻结的 Canvas</text>
<text xml:space="preserve" text-anchor="start" x="601.3" y="-61" font-family="Arial" font-size="15.00" fill="#bfdbfe">转换、文件移动、变量重命名、脚本仓库管理与一致性修复参考；用于核对既有重构输入及变更语义。</text>
</g>
<!-- sdk -->
<g id="node9" class="node">
<title>sdk</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1808.21,-1080 1333.01,-1080 1333.01,-900 1808.21,-900 1808.21,-1080"/>
<text xml:space="preserve" text-anchor="start" x="1530.6" y="-1002" font-family="Arial" font-size="20.00" fill="#eff6ff">平台 SDK</text>
<text xml:space="preserve" text-anchor="start" x="1353.06" y="-979" font-family="Arial" font-size="15.00" fill="#bfdbfe">冻结的平台内置方法、事件、枚举与零件能力定义参考；用于核对结构化 SDK</text>
<text xml:space="preserve" text-anchor="start" x="1501.84" y="-961" font-family="Arial" font-size="15.00" fill="#bfdbfe">文档的字段与平台语义。</text>
</g>
<!-- search -->
<g id="node10" class="node">
<title>search</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1844.04,-780 1297.17,-780 1297.17,-600 1844.04,-600 1844.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="1537.27" y="-693" font-family="Arial" font-size="20.00" fill="#eff6ff">工程检索</text>
<text xml:space="preserve" text-anchor="start" x="1317.23" y="-670" font-family="Arial" font-size="15.00" fill="#bfdbfe">冻结的 GUID 引用、脚本文本与 UI 文本检索参考；用于核对请求、结果定位和限额语义。</text>
</g>
<!-- tsview -->
<g id="node11" class="node">
<title>tsview</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1808.21,-480 1333,-480 1333,-300 1808.21,-300 1808.21,-480"/>
<text xml:space="preserve" text-anchor="start" x="1538.38" y="-402" font-family="Arial" font-size="20.00" fill="#eff6ff">TS 视图</text>
<text xml:space="preserve" text-anchor="start" x="1353.06" y="-379" font-family="Arial" font-size="15.00" fill="#bfdbfe">冻结的 DeviceTsView、仓库视图解析转换与写回参考；用于核对 BeScript</text>
<text xml:space="preserve" text-anchor="start" x="1500.6" y="-361" font-family="Arial" font-size="15.00" fill="#bfdbfe">与 TS 视图的映射语义。</text>
</g>
<!-- worker -->
<g id="node12" class="node">
<title>worker</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1847.39,-180 1293.83,-180 1293.83,0 1847.39,0 1847.39,-180"/>
<text xml:space="preserve" text-anchor="start" x="1520.6" y="-93" font-family="Arial" font-size="20.00" fill="#eff6ff">工作进程命令</text>
<text xml:space="preserve" text-anchor="start" x="1313.88" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">冻结的工作进程命令入口参考；保留旧视图、Canvas、重构、检索和静态检查的命令边界。</text>
</g>
<!-- tests -->
<g id="node13" class="node">
<title>tests</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2410.96,-1080 1918.25,-1080 1918.25,-900 2410.96,-900 2410.96,-1080"/>
<text xml:space="preserve" text-anchor="start" x="2131.27" y="-993" font-family="Arial" font-size="20.00" fill="#eff6ff">核心回归</text>
<text xml:space="preserve" text-anchor="start" x="1938.31" y="-970" font-family="Arial" font-size="15.00" fill="#bfdbfe">冻结的核心 TS 回归入口参考；与 cases 分别登记入口和历史 C# 回归及夹具。</text>
</g>
<!-- composition&#45;&gt;analysis -->
<!-- analysis&#45;&gt;bescript -->
<!-- bescript&#45;&gt;canvas -->
<!-- infra&#45;&gt;lint -->
<!-- lint&#45;&gt;persistence -->
<!-- persistence&#45;&gt;refactor -->
<!-- sdk&#45;&gt;search -->
<!-- search&#45;&gt;tsview -->
<!-- tsview&#45;&gt;worker -->
</g>
</svg>
`;default:throw Error(`Unknown viewId: `+e)}};export{e as dotSource,t as svgSource};