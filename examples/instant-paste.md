<!-- diffkite:review-guide:v1 -->

## Diffkite · Review guide

[30 changed files](https://github.com/ivakalol/instant-paste/pull/1/files) · **5** read closely · **21** skim · **4** lower review priority · `4adb0ee`

### Read closely · 5

| Risk | File | Lines | Why |
| ---: | :--- | ---: | :--- |
| **90** | [<code>client/src/utils/crypto.ts</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-41fea3a8214a4f179d376f0818400b510c121216ec0ff6aa52b539cdb2ee5535) added | +29 −0 | Access, security or payment path · Executable code changed · 1 direct caller |
| **75** | [<code>client/package.json</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-1846122c2c83a486a3693f7966aa522c34cf489f674185c4da0d9221683fd81f) added | +40 −0 | Dependencies or build scripts |
| **75** | [<code>package.json</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-7ae45ad102eab3b6d7e7896acd08c427a9b25b346470d7bc6507b6481575d519) added | +24 −0 | Dependencies or build scripts |
| **75** | [<code>.npmrc</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-e813096d69c49812e40e00be9ac8fa14d77f0ec1f97ab4c45cb096b3bedd35de) added | +3 −0 | Credentials or environment settings |
| **65** | [<code>client/src/types/index.ts</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-b8a26bfc8c03e44bda2abc04dddccb85126fb772702a2fac2e48f653848c53fb) added | +23 −0 | Source code · 4 value imports |

### Change map

Arrows point to the changed file. Dotted arrows show tests, re-exports or type references. Dashed boxes are unchanged.

```mermaid
flowchart LR
  n0["client/src/App.tsx"]:::changed
  n1["client/src/utils/crypto.ts"]:::close
  n2["client/src/types/index.ts"]:::close
  n3["client/src/App.css"]:::changed
  n4["client/src/utils/useWebSocket.ts"]:::changed
  n5["client/src/components/ClipboardArea.tsx"]:::changed
  n6["client/src/index.tsx"]:::changed
  n7["client/src/components/RoomInfo.tsx"]:::changed
  n8["client/src/utils/clipboard.ts"]:::changed
  n9["client/src/components/RoomSelector.tsx"]:::changed
  n10["client/src/components/Toast.tsx"]:::changed
  n11["client/src/index.css"]:::changed
  n0 -->|calls| n1
  n0 --> n2
  n0 --> n3
  n0 -->|calls| n4
  n0 --> n5
  n6 --> n0
  n0 --> n7
  n5 -->|calls| n8
  n0 --> n9
  n0 --> n10
  n6 --> n11
  n5 --> n2
  n7 -->|calls| n8
  n7 --> n2
  classDef close fill:#FFE8D5,stroke:#B64113,color:#70290D,stroke-width:2px
  classDef changed fill:#DBEAFE,stroke:#2563EB,color:#15396F
  classDef caller fill:#F1F5F9,stroke:#64748B,color:#334155,stroke-dasharray:4 3
```

_Showing 14 of 15 direct imports · 12 source files scanned · orange marks Read closely._

<details>
<summary>Skim · 21</summary>

| Risk | File | Lines | Why |
| ---: | :--- | ---: | :--- |
| **63** | [<code>client/src/App.css</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-32d1dced60f884eceee5905cccdf17256fe157a222e66e7863e8c5c6e9ea9cd4) added | +531 −0 | Stylesheet · 500+ lines changed · 1 value import |
| **60** | [<code>client/src/utils/useWebSocket.ts</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-a96234c686e7c82dfba4a093434b3989da4012b964c446ba75e7c62d3b427625) added | +181 −0 | Source code · Executable code changed · 100+ lines changed · 1 direct caller |
| **58** | [<code>client/src/components/ClipboardArea.tsx</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-18d81b4627feb1e336f21cf868e9abe121d9eb66f2d0e3471ae615ed440d817e) added | +277 −0 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| **58** | [<code>client/src/App.tsx</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-ce931a2269184f4b06d6be36ead81f2ca3e95e44a5c8d600f47da1dfa35b9337) added | +220 −0 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| **58** | [<code>client/src/components/RoomInfo.tsx</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-f19013197b23355797dd0430eea7fd094c0b8d5945c366d315c7f404d5881677) added | +106 −0 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| **55** | [<code>client/src/utils/clipboard.ts</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-5e6a9600244be09c49f927cb9ceb0fbe810587f9f24fe9ae559972e967dc433c) added | +53 −0 | Source code · Executable code changed · 2 direct callers |
| **50** | [<code>client/package-lock.json</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-925cb809ce77c7f7f7f8bbd7594593438fc006dc56bf432a624c47722a784d3d) added | +18747 −0 | Resolved dependency versions |
| **50** | [<code>package-lock.json</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-053150b640a7ce75eff69d1a22cae7f0f94ad64ce9a855db544dda0929316519) added | +881 −0 | Resolved dependency versions |
| **50** | [<code>server.js</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-a4c65ede64197e1a112899a68bf994485b889c4b143198bac4af53425b38406f) added | +304 −0 | Source code · Executable code changed · 100+ lines changed |
| **43** | [<code>client/src/components/RoomSelector.tsx</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-8a27a63ad7ffbfaede4a7a88fe5f7c0d6915bdf454158ccd2f4485f1fa7d6a8f) added | +60 −0 | Source code · Executable code changed · 1 value import |
| **43** | [<code>client/src/components/Toast.tsx</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-60b3775612a201db39165bb81f734dcb2be4f64f61bf5d7d200ce6caa57f86d0) added | +32 −0 | Source code · Executable code changed · 1 value import |
| **35** | [<code>client/public/service-worker.js</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-4eacad0df0dbf6b9baf8c39b2094b59ca4cb265e4512d4052db9a909df6f3776) added | +61 −0 | Source code · Executable code changed |
| **35** | [<code>client/src/index.tsx</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-e1037d6d8abe24e1273b402e4ed0ec490b5d522c0d267c507de7d5fa705f28bf) added | +29 −0 | Source code · Executable code changed |
| **35** | [<code>client/public/favicon.ico</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-dd1dbea3bed55591e9288a4444b0a155fc1b7a6175190ef6a1bd008e7669420d) added | — | Other file type · No line counts reported |
| **35** | [<code>client/public/logo192.png</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-38fbcb623e9b9b3c8420b0f0fba1efec72ef6b55bb7a75f4c00959cef2de7052) added | — | Other file type · No line counts reported |
| **35** | [<code>client/public/logo512.png</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-46d2872a8704e3ade771b124614a686141e87ccdce7a03bebe743dd8ff35aff5) added | — | Other file type · No line counts reported |
| **33** | [<code>client/src/index.css</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-9ba564eb566d9d518337365ff59440cd64b7217d0ddb75f1c2524003735b99ad) added | +17 −0 | Stylesheet · 1 value import |
| **30** | [<code>client/public/manifest.json</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-39cb2a6ab7c4efd5046fe9e6133071793705c07b0353de93027ae750e6448c81) added | +26 −0 | Other file type |
| **30** | [<code>client/tsconfig.json</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-ddbaeb6c44d45c91a5ffc990e6f821910381211d1b4a52d5cf58ee8023e74745) added | +26 −0 | Other file type |
| **30** | [<code>client/public/index.html</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-9ce934ed0937222049cf4f2e62df9e114e60884cda7c5d1d17afb38c55f3141f) added | +20 −0 | Other file type |
| **30** | [<code>.gitignore</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-bc37d034bad564583790a46f19d807abfe519c5671395fd494d8cce506c42947) | +3 −0 | Other file type |

</details>

<details>
<summary>Lower review priority · 4</summary>

| Risk | File | Lines | Why |
| ---: | :--- | ---: | :--- |
| **5** | [<code>README.md</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-b335630551682c19a781afebcf4d07bf978fb1f8ac04c6bf87428ed5106870f5) | +279 −2 | Documentation |
| **5** | [<code>FEATURES.md</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-0e40b74646edbfb06db3f21907c1b733d679d2cd52859d2e5885cb823a73fcaa) added | +159 −0 | Documentation |
| **5** | [<code>CONTRIBUTING.md</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-eca12c0a30e25b4b46522ebf89465a03ba72a03f540796c979137931d8f92055) added | +121 −0 | Documentation |
| **5** | [<code>QUICKSTART.md</code>](https://github.com/ivakalol/instant-paste/pull/1/files#diff-147873af8be465c9803fc2026de7840536a18f4e37045ae94bd10ce4e77810d3) added | +120 −0 | Documentation |

</details>

_Scores guide review order on a 0–100 scale. Even low-scoring changes can introduce bugs._
