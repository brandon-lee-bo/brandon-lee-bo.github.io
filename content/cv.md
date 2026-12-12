# Bohan Li

Tel: +86 15975558614 · Email: [milbh_brandon@mail.scut.edu.cn](mailto:milbh_brandon@mail.scut.edu.cn) · Website: [brandon-lee-bo.github.io](https://brandon-lee-bo.github.io/) · [Download PDF](/Bohan_Li_CV.pdf)

## Education

**South China University of Technology**, Guangzhou, China  
*Sept. 2023 – July 2027*

B.Eng. in Microelectronics Science and Engineering  
GPA: 3.81/4.00  
Relevant Courses: Digital Electronic Circuits, Analog Electronic Circuits, Signals and Systems, Calculus, C++

**Hong Kong University of Science and Technology**, Hong Kong  
*Aug. 2026 – Dec. 2026*

Exchange Student  
Current coursework: Architecture for AI Systems, Computer Organization & Design, Generative AI.

## Research Interests

Hardware-Software Co-Design for AI, Embodied AI, Diffusion Models.

## Publications and Manuscripts

*† Equal contribution. \* Corresponding author.*

1. **Bohan Li†**, Shengmin Li†, Xinyu Shi, Enyi Yao, Francky Catthoor, Simei Yang\*. FlexVector: A SpMM Vector Accelerator with Flexible VRF for GCNs on Varying-Sparsity Graphs. **IEEE Transactions on Computers**. [https://ieeexplore.ieee.org/document/11733576](https://ieeexplore.ieee.org/document/11733576)
2. **Bohan Li†**, Xiangfeng Sun†, Ceyu Xu, Yuan Xie\*. Not All Reuse Is Worth Keeping: Context-Aware Prefetch Retention for Shared Caches. Unpublished manuscript.
3. Weikai Xu, **Bohan Li**, Yuan Xie\*. SPINE: A 3D-Stacked, Private Near-Memory Architecture for On-Robot Multi-Rate VLA Inference. Submitted to **DAC 2027**.
4. **Bohan Li†**, Wenrui Zhou†, Yuan Xie\*, Ling Pan\*. Inlay: Test-Time Scaling for Chip Macro Placement with One-Step Flows. Manuscript in preparation (targeting **ICML 2027**).

## Research Experience

### FlexVector: GCN Accelerator Design
**South China University of Technology, supervised by Prof. Simei Yang**  
*July 2024 – Apr. 2026*

- Designed a vector-based SpMM accelerator for GCN inference, using fixed and dynamic VRF regions to support irregular graph workloads. Combined inter-tile edge cutting and intra-tile vertex cutting with a hierarchical dataflow to reduce memory traffic.
- Led experiments and manuscript writing and revision. Used RTL and simulation to evaluate power, performance, and area, including the effects of graph preprocessing and storage organization.
- Evaluation on five real-world GCN datasets shows **3.78× speedup** and **40.5% lower energy** than a cache-centric baseline at comparable area and equal buffer capacity.

### Shared-Cache Management: Critical Retention
**Research Intern, HKUST, supervised by Prof. Yuan Xie and Prof. Ceyu Xu**  
*Apr. 2026 – July 2026*

- Worked on Critical Retention, a shared-LLC prefetch-retention policy combining per-fill reuse qualification with off-path epoch-level source-core selection driven by prefetch service and retirement blocking.
- Implemented policies and baselines in ChampSim, ran 4-, 8-, and 16-core experiments, and assessed hardware feasibility through RTL synthesis. Drafted the manuscript and refined its argument with collaborators.
- Improved geometric-mean weighted speedup by **3.20%** over Mockingjay and **1.56%** over CARE across 80 heterogeneous four-core mixes, while preserving original priority for only 9.33% of admitted prefetch fills.

### SPINE: Hardware–Software Co-Design for On-Robot VLA Inference
**Research Intern, FACT Lab, HKUST, with Dr. Weikai Xu and Prof. Yuan Xie**  
*2026*

- Proposed a LoRA-style low-rank visual KV-cache refresh method over frozen DINOv2 tokens to update fast diffusion action policies between slow VLM frames without rerunning the full vision-language backbone.
- Cut per-call refresh compute by **3.4×** and raised LIBERO-Dynamic success by up to **+21.4%** alongside the 3D near-memory design; prepared figures and co-wrote the DAC 2027 paper.

### Inlay: Test-Time Scaling for Chip Macro Placement with One-Step Flows
**Research Intern, HKUST, supervised by Prof. Yuan Xie and Prof. Ling Pan**  
*Sept. 2026 – Present*

- Co-developed *Inlay*, a zero-shot one-step flow framework trained on synthetic netlists that scales test-time compute via GPU-parallel projection, a multi-term verifier, and Strided SGBS search.
- Led algorithm ablations and physical design signoff across Cadence Innovus, Synopsys ICC2, and OpenROAD flows, analyzing verifier hacking and commercial timing-optimization bottlenecks.
- Ranked **#1 overall** on OpenROAD with **20/20 zero failures** across five circuits and consistently outperformed prior generative and search baselines across **170+ Innovus/ICC2** signoff runs.

### HW–SW Co-Design for Real-Time Safe VLA/WAM Systems
**Research Intern, FACT Lab, HKUST, supervised by Prof. Yuan Xie and Dr. Weikai Xu**  
*Oct. 2026 – Present*

- Built a zero-ground-truth dynamic safety benchmark on LIBERO across VLA/WAM policies (π₀.₅, OpenVLA-OFT, FastWAM) and three orthogonal CPU/GPU safety shields, identifying algorithmic failure modes such as OOD drift and deadlocks ([Interactive Benchmark](https://brandon-lee-bo.github.io/VLSA-AEGIS.github.io/benchmark.html)).
- Profiled concurrent VLA–shield execution on **NVIDIA Jetson AGX Thor** using ARM64 PMU and Nsight Systems, uncovering single-SoC GPU contention (**3.4×–5.3×** higher shield p95 latency while CPU cores remain largely idle) and closed-loop safety ranking inversions to guide upcoming HW–SW co-design.

### Frequency-Control Circuits for Microrobots
**Summer Research Intern, Westlake University, supervised by Prof. Wei Wang**  
*July – Aug. 2025*

- Learned analog IC design using Cadence Virtuoso. Designed and simulated a voltage-controlled ring oscillator, frequency dividers, and phase shifters for microrobot locomotion modes.
- Received the program's **Best Poster Award** for presenting the circuit design and its power–area tradeoffs.

## Awards & Honors

- **Best Poster Award**, Westlake University Summer Research Program *(2025)*
- **National First / Third Prize**, College Student Chip and System Design Competition *(2024 / 2025)*
- **National Third / South China First Prize**, College IC Innovation Competition *(2024)*
- **Second-Class Scholarship**, South China University of Technology *(2024, 2025)*

## Technical Skills & Languages

- **Programming & ML:** Python, C++, PyTorch, SystemVerilog, CUDA/Nsight, ARM64 PMU, Git, LaTeX.
- **Architecture & EDA:** ChampSim, CACTI, Innovus, Virtuoso, Synopsys ICC2/DC, OpenROAD, Vivado.
- **Languages:** Mandarin Chinese (native), English (fluent).
