# Where Big Tech Placed Its AI Bets in 2024

**Industry research · AI · Competitive analysis**
Tools: Word, SmartArt diagrams · Sources: public deal reports, company announcements, regulator publications

## What this is
This is an industry tracking report on where eight of the largest tech companies put their AI money in 2024. Four are US companies (Apple, Google, Microsoft, NVIDIA) and four are Chinese (Tencent, Alibaba, Huawei, Baidu). I placed each company's investments and acquisitions on the AI stack (infrastructure, models, applications), then summarized the industry trends and how policy, technology and law interact with AI.

## What I did
- Mapped each company's 2024 AI investments and acquisitions by layer of the stack and built one diagram per company.
- Compared the US and Chinese strategies to find patterns in what each group invests in and how.
- Summarized three technology trends, each with named examples of products and tools.
- Mapped the two-way relationships between AI and policy, technology and law.

*Updated December 2026: I re-checked the report's facts. Corrections include restating Apple's Brighter AI deal as reported rather than confirmed, and noting that Apple dropped out of OpenAI's 2024 funding round.*

## Key findings
**US companies invest across the whole stack and buy startups that fit their core products.**
- **Apple** bought small AI companies focused on model compression and on-device AI (DarwinAI, Datakalab). It was also reported to be buying Brighter AI, whose privacy technology anonymizes faces and license plates.
- **Google (GV)** spread its bets along the chain: hardware (Lightmatter photonic chips), developer platforms (Modular) and applications.
- **Microsoft** backed general-purpose model labs (OpenAI, Mistral AI, G42) and AI used for organizing and retrieving data.
- **NVIDIA** made many small investments in model developers (Mistral AI, OpenAI), model-enhancement startups (Sakana AI, Contextual AI) and vertical applications (Scale AI, Cohere).
- Across these four, 2024 money went mainly to **model performance** (optimization and compute) and **assistive AI** (language and vision).

**Chinese companies concentrated their bets.**
- Their bets on foundation models clustered on the same five general-purpose model startups: MiniMax, Moonshot AI, Baichuan, 01.AI and Zhipu AI. Tencent backed Moonshot, Zhipu and Baichuan. Alibaba backed MiniMax, Moonshot, Baichuan and 01.AI.
- Alibaba also backed AI chips (Vastai Technologies). Huawei's Hubble fund backed AI infrastructure (SiliconFlow) and model training. Baidu focused on multimodal models and their applications.
- Few of these companies invested in specialized technology-layer startups.

**Three trends**
1. **Multimodal fusion.** Real applications need image and language understanding to work together. Examples: Alibaba Cloud's EasyTransfer (transfer learning for NLP, open-sourced 2020) and Alibaba International's Ovis1.6 (open-sourced September 2024).
2. **Efficiency.** Faster responses at lower cost, through model compression (e.g., DistilBERT's knowledge distillation) and hardware acceleration (NVIDIA A100 and DGX, Google TPU, IBM TrueNorth).
3. **Privacy and AI regulation.** The EU AI Act entered into force in August 2024. Korea's privacy regulator published a guide on using publicly available personal data for AI in July 2024. China issued a mandatory standard for labeling AI-generated content (GB 45438—2025, in effect September 2025). Together these increase demand for anonymization and privacy-enhancing tools such as Privitar, ARX and homomorphic encryption (IBM HElib).

**Why it matters for AI product work:** In 2024, money followed two things: cheaper, faster models and AI that people and regulators can trust. Product teams that ship on-device, privacy-preserving features are working in the areas the largest companies are paying for.

## Files
- `ai-investment-report-original-chinese.pdf`: the full report in Chinese, with one investment-map diagram per company

## Sources
- WSJ via 9to5Mac, Apple drops out of OpenAI funding round (Sep 2024): https://9to5mac.com/2024/09/27/apple-not-investing-in-openai-after-all-new-report-says/
- MacRumors, Apple acquires Datakalab (Apr 2024): https://www.macrumors.com/2024/04/22/apple-acquires-french-ai-company/
- Fortune/Bloomberg, Apple acquires DarwinAI (Mar 2024): https://fortune.com/2024/03/14/apple-darwinai-acquisition-generative-ai-ios18-iphone-alexander-wong/
- 9to5Mac report on Brighter AI via Computerworld (Feb 2024): https://www.computerworld.com/article/1611816/apple-has-eye-on-building-bigger-genai-data-sets.html
- AIDC-AI, Ovis GitHub: https://github.com/AIDC-AI/Ovis
- Alibaba Cloud, EasyTransfer: https://developer.aliyun.com/article/782127
- Korea PIPC guide on publicly available personal data for AI (Jul 2024): https://www.korea.kr/news/policyNewsView.do?newsId=156641502
- China GB 45438—2025 labeling standard: https://www.cac.gov.cn/2025-03/14/c_1743654685899683.htm
- Informatica acquires Privitar (Jun 2023): https://siliconangle.com/2023/06/14/informatica-acquires-privitar-strengthen-privacy-controls/
