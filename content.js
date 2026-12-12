// Paper metadata checked against arXiv on 2026-10-24; AURA 2.0, MemInStream and earlier work added from Google Scholar + arXiv/Crossref on 2026-12-11.
// Venue labels follow the owner; submission does not imply acceptance.
window.siteContent = {
  "publications": [
    {
      "id": "aura2",
      "equalContribution": ["Shuhan Li", "Huankang Guan", "Xintong Guo", "Yang Bo", "Yuyang He", "Dunyuan Xu", "Jingyan Chen"],
      "image": "aura2.jpg",
      "imageAlt": "AURA 2.0 streaming interaction framework: video chunks and user questions go in; the model stays silent, responds, or calls tools, with long-horizon interaction memory compressing history.",
      "name": "AURA 2.0",
      "category": "systems",
      "venue": "arXiv 2026",
      "status": "preprint",
      "title": "Beyond Answering: Learning to Speak First and Act in Streaming Video",
      "authors": "Shuhan Li, Huankang Guan, Xintong Guo, Yang Bo, Yuyang He, Dunyuan Xu, Jingyan Chen, Fang Liu, Tsz Kin Wan, Jinpeng Chen, Zhenqi He, Yuxuan Hu, Wenbo Li, Han Gao, Qijun Li, Long Chen, Hongsheng Li, Rui Liu",
      "description": "AURA 2.0 technical report: a streaming VideoLLM that starts conversations on its own, acts through tools on what it sees, and grounds objects in both user inputs and its replies.",
      "detail": "AURA 2.0 adds Model-Initiated Conversation (MIC), Stream-Aware Tool Calling (SATC), and Interactive Visual Grounding (IVG) to AURA, plus Long-Horizon Interaction Memory (LHIM) for extended streams. It is trained in three stages on a dedicated streaming interaction dataset and leads open-source streaming models on public streaming benchmarks.",
      "paper": "https://arxiv.org/abs/2611.17048",
      "code": "https://github.com/aurateam2026/Aura2.0",
      "project": "https://aurateam2026.github.io/Aura-2.0/",
      "model": "https://huggingface.co/aurateam/AURA_2",
      "tags": [
        "Model-initiated conversation",
        "Tool calling"
      ]
    },
    {
      "id": "aura",
      "equalContribution": ["Xudong Lu", "Yang Bo", "Jinpeng Chen", "Shuhan Li", "Xintong Guo", "Huankang Guan"],
      "image": "aura.jpg",
      "imageAlt": "AURA streaming interaction architecture with video chunks, user questions, assistant responses, and audio output.",
      "name": "AURA",
      "category": "systems",
      "venue": "ICLR 2027 submission",
      "status": "submission",
      "title": "AURA: Always-On Understanding and Real-Time Assistance via Video Streams",
      "authors": "Xudong Lu, Yang Bo, Jinpeng Chen, Shuhan Li, Xintong Guo, Huankang Guan, Fang Liu, Dunyuan Xu, Peiwen Sun, Heyang Sun, Rui Liu, Hongsheng Li",
      "description": "An end-to-end streaming visual interaction framework for continuous observation, real-time question answering, and proactive responses.",
      "detail": "AURA combines streaming context management, a coarse-to-fine data engine, a silent-speech balanced training objective, and an inference framework for long-horizon interaction.",
      "paper": "https://arxiv.org/abs/2604.04184",
      "code": "https://github.com/aurateam2026/AURA",
      "project": null,
      "tags": [
        "Streaming VideoLLM",
        "Proactive interaction"
      ],
      "diagram": [
        "VIDEO STREAM",
        "CONTEXT + VideoLLM",
        "OBSERVE / RESPOND"
      ]
    },
    {
      "id": "meminstream",
      "image": "meminstream.jpg",
      "imageAlt": "MemInStream teaser: memory solvability, memory necessity, and evidence-controlled memory evaluation with an evidence interval before the query.",
      "name": "MemInStream",
      "category": "benchmarks",
      "venue": "arXiv 2026",
      "status": "preprint",
      "title": "MemInStream: Memorizing or Merely Recognizing? Rethinking Streaming Video Memory Evaluation",
      "authors": "Zhenqi He, Dunyuan Xu, Yang Bo, Kien T. Pham, Yanghao Wang, Shuhan Li, Xintong Guo, Yuyang He, Fang Liu, Huankang Guan, Jingyan Chen, Rui Liu, Long Chen",
      "description": "A benchmark that measures memory in streaming video understanding, separating forgetting from failures of visual understanding.",
      "detail": "An evidence-controlled protocol ties each question to annotated evidence intervals and keeps only questions answerable from that evidence but not from recent frames, post-evidence frames, or text alone. It covers Episodic Retrieval, State Tracking & Updating, Multi-Evidence Integration, and Contextual Memory.",
      "paper": "https://arxiv.org/abs/2611.15640",
      "code": "https://github.com/HKUST-LongGroup/MemInStream",
      "project": "https://hkust-longgroup.github.io/MemInStream/",
      "tags": [
        "Streaming memory",
        "Evidence-controlled evaluation"
      ]
    },
    {
      "id": "fastbench",
      "image": "fastbench.png",
      "imageAlt": "FastBench dataset construction and vision expert verification pipeline.",
      "name": "FastBench",
      "category": "benchmarks",
      "venue": "ICLR 2027 submission",
      "status": "submission",
      "title": "FastBench: Can Streaming VLMs Perceive High-Dynamic Real-World Streams?",
      "authors": "Yuxuan Hu, Weikang Shi, Yang Bo, Xudong Lu, Xintong Guo, Shuhan Li, Yuyang He, Huankang Guan, Peiwen Sun, Yunqiao Yang, Wenbo Li, Rui Liu, Hongsheng Li",
      "description": "Evaluating high-dynamic perception in real-world streams and adaptive temporal sampling under bounded context budgets.",
      "detail": "FastBench contains 306 QA pairs across eight domains and six capabilities, with annotated evidence intervals. Its ProactiveFrame baseline adapts incoming frame rates and uses a dual-tier sliding window.",
      "paper": "https://arxiv.org/abs/2610.12427",
      "code": "https://github.com/Ashone3/FastBench",
      "project": null,
      "tags": [
        "High-dynamic perception",
        "Adaptive sampling"
      ],
      "diagram": [
        "HIGH-FPS INPUT",
        "ADAPTIVE SAMPLING",
        "TEMPORAL EVIDENCE"
      ]
    },
    {
      "id": "xstream",
      "image": "xstream.jpg",
      "imageAlt": "X-Stream multi-angle, multi-view, and multi-device video scenarios.",
      "name": "X-Stream",
      "category": "benchmarks",
      "venue": "ECCV 2026",
      "status": "accepted",
      "title": "X-Stream: Exploring MLLMs as Multiplexers for Multi-Stream Understanding",
      "authors": "Peiwen Sun, Xudong Lu, Huadai Liu, Yang Bo, Dongming Wu, Huankang Guan, Minghong Cai, Jinpeng Chen, Xintong Guo, Shuhan Li, Fang Liu, Rui Liu, Xiangyu Yue",
      "description": "A benchmark for continuous reasoning across concurrent video streams, studying MLLMs through the lens of signal multiplexing.",
      "detail": "X-Stream comprises 4,220 QA pairs across 932 videos and 11 subtasks. Its multi-window, multi-view, and multi-device settings require evidence from multiple streams.",
      "paper": "https://arxiv.org/abs/2606.02482",
      "code": null,
      "project": "https://peiwensun2000.github.io/xstream/",
      "tags": [
        "Multi-stream reasoning",
        "Multiplexing"
      ],
      "diagram": [
        "STREAM A / B / C",
        "MULTIPLEXER",
        "CROSS-STREAM QA"
      ]
    },
    {
      "id": "phostream",
      "image": "phostream.jpg",
      "imageAlt": "PhoStream data distribution across YouTube Vlog, Phone Tutorial, Phone Record, and EgoBlind.",
      "name": "PhoStream",
      "category": "benchmarks",
      "venue": "ICML 2026",
      "status": "accepted",
      "title": "PhoStream: Benchmarking Real-World Streaming for Omnimodal Assistants in Mobile Scenarios",
      "authors": "Xudong Lu, Huankang Guan, Yang Bo, Jinpeng Chen, Xintong Guo, Shuhan Li, Fang Liu, Peiwen Sun, Xueying Li, Wei Zhang, Xue Yang, Rui Liu, Hongsheng Li",
      "description": "A mobile-centric benchmark for audio-visual understanding and response timing across on-screen and off-screen scenarios.",
      "detail": "PhoStream evaluates open-ended responses with an online inference pipeline. It contains 5,572 QA pairs from 578 videos and probes instant, backward, and forward temporal reasoning.",
      "paper": "https://arxiv.org/abs/2601.22575",
      "code": "https://github.com/Lucky-Lance/PhoStream",
      "project": null,
      "tags": [
        "Omnimodal evaluation",
        "Response timing"
      ],
      "diagram": [
        "VIDEO + AUDIO",
        "ONLINE EVALUATION",
        "WHAT / WHEN"
      ]
    }
  ],
  "earlier": [
    {
      "title": "Image Retrieval via Canonical Correlation Analysis and Binary Hypothesis Testing",
      "authors": "Kangdi Shi, Xiaohong Liu, Muhammad Alrabeiah, Xintong Guo, Jie Lin, Huan Liu, Jun Chen",
      "venue": "Information 13(3), 106",
      "year": "2022",
      "paper": "https://doi.org/10.3390/info13030106"
    },
    {
      "title": "Image Retrieval via Canonical Correlation Analysis",
      "authors": "Kangdi Shi, Xiaohong Liu, Muhammad Alrabeiah, Xintong Guo, Jie Lin, Huan Liu, Jun Chen",
      "venue": "16th Canadian Workshop on Information Theory (CWIT)",
      "year": "2019",
      "paper": "https://doi.org/10.1109/CWIT.2019.8929919"
    }
  ]
};