<!-- diffkite:review-guide:v1 -->

## Diffkite · Review guide

[53 changed files](https://github.com/dev-chat/mocker/pull/202/files) · **10** read closely · **41** skim · **2** lower review priority · `63a805f`

### Read closely · 10

| Risk | File | Lines | Why |
| ---: | :--- | ---: | :--- |
| **100** | [<code>packages/backend/src/shared/utils/session-token.ts</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-ad91b2839b139ef276c02c342044df090ce5904701476aec17e367219d47ff60) added | +68 −0 | Source code · Authentication or signature enforcement · 2 direct callers · 2 test references (0 points) |
| **95** | [<code>packages/backend/src/auth/auth.controller.ts</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-752e0cb18c979d3edc353e2f80f87cbca25d9fe7a9354b848067f33f4f1501b6) added | +129 −0 | Source code · Authentication or signature enforcement · 100+ lines changed · 1 value import · 1 test reference (0 points) |
| **88** | [<code>packages/backend/src/shared/middleware/authMiddleware.ts</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-68d30d5b1213c3298253e095f7945800e4ca9967476d7d7cdaf6c8a501409fe4) added | +41 −0 | Source code · Authentication or signature enforcement · 1 value import · 1 test reference (0 points) |
| **81** | [<code>packages/backend/src/shared/utils/session-token.const.ts</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-91dcb2064daa98b2604997e769fc4138c638feff2b53a5ee6100a3650f37b198) added | +2 −0 | Source code · Constants control token expiration and Bearer header parsing · 2 value imports |
| **75** | [<code>.github/workflows/ci.yml</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-b803fcb7f17ed9235f1e5cb1fcd2f5d3b2838429d4368ae4c57ce4436577f03f) | +45 −8 | CI, deployment or review policy |
| **75** | [<code>packages/frontend/package.json</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-8571ecd91584b00015b23695d3a6a164282636bb47bfbe46dca243bf9b4db773) | +42 −3 | Dependencies or build scripts |

<details>
<summary>Show 4 more in Read closely</summary>

| Risk | File | Lines | Why |
| ---: | :--- | ---: | :--- |
| **75** | [<code>package.json</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-7ae45ad102eab3b6d7e7896acd08c427a9b25b346470d7bc6507b6481575d519) | +18 −3 | Dependencies or build scripts |
| **75** | [<code>packages/backend/package.json</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-e095a6dd10bb40447d8290e79f70c15334e874e757e25a569b9d3449ed4fe27d) | +3 −0 | Dependencies or build scripts |
| **75** | [<code>packages/frontend/.env.example</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-c1504b222d733341e4c742e71165588313f70887b098345e1d5655b9b2ec749d) added | +1 −0 | Credentials or environment settings |
| **75** | [<code>packages/frontend/.env.test</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-8602f945d6a626ebf521eb35e74b07b7c2d21d2c00a7ea7b7be95bef5e20bb06) added | +1 −0 | Credentials or environment settings |

</details>

### Change map

Arrows point to the changed file. Dotted arrows show tests, re-exports or type references. Dashed boxes are unchanged.

```mermaid
flowchart LR
  n0["...ges/backend/src/auth/auth.controller.ts"]:::close
  n1["...ckend/src/shared/utils/session-token.ts"]:::close
  n2["packages/backend/src/index.ts"]:::changed
  n3["...src/shared/middleware/authMiddleware.ts"]:::close
  n4["...src/shared/utils/session-token.const.ts"]:::close
  n5["packages/frontend/src/main.tsx"]:::changed
  n6["packages/frontend/src/App.tsx"]:::changed
  n7["...backend/src/search/search.controller.ts"]:::changed
  n8["...ages/backend/src/search/search.const.ts"]:::changed
  n9["...rc/search/search.persistence.service.ts"]:::changed
  n10["packages/backend/src/auth/auth.const.ts"]:::changed
  n11["...ages/backend/src/search/search.model.ts"]:::changed
  n0 -->|calls| n1
  n2 --> n0
  n2 --> n3
  n3 --> n4
  n5 --> n6
  n7 --> n8
  n7 -->|calls| n9
  n2 --> n7
  n0 --> n10
  n9 -.->|types| n11
  n3 -->|calls| n1
  n1 --> n4
  n9 --> n8
  classDef close fill:#FFE8D5,stroke:#B64113,color:#70290D,stroke-width:2px
  classDef changed fill:#DBEAFE,stroke:#2563EB,color:#15396F
  classDef caller fill:#F1F5F9,stroke:#64748B,color:#334155,stroke-dasharray:4 3
```

_Showing 13 of 24 direct imports · 217 source files scanned · orange marks Read closely._

<details>
<summary>Skim · 41</summary>

| Risk | File | Lines | Why |
| ---: | :--- | ---: | :--- |
| **58** | [<code>packages/frontend/src/App.tsx</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-62eb1cf2b1e65beeab0f50dbb0e0b0002c6e04bf2157ac8605c09dd6df31c909) added | +229 −0 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| **51** | [<code>packages/backend/src/search/search.const.ts</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-1b379ffa2d2190ee2e685ac307b9bdb81f94b3fe0318ce70e23bf38fb394ec6f) added | +3 −0 | Source code · Executable code changed · 2 value imports |
| **50** | [<code>package-lock.json</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-053150b640a7ce75eff69d1a22cae7f0f94ad64ce9a855db544dda0929316519) | +10783 −7502 | Resolved dependency versions |
| **50** | [<code>packages/frontend/src/hooks/useAuth.ts</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-02f91cadfdc3580b1be4278e309cdbc5170b98026cba2279b015555c83683056) added | +47 −0 | Client authentication state · Executable code changed |
| **45** | [<code>packages/backend/src/auth/auth.controller.spec.ts</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-44959969208b88aa42d8689ba365ecb3eeaabeef12c02d1d157f342e20aea764) added | +209 −0 | Tests for sensitive code · Executable code changed · 100+ lines changed |
| **45** | [<code>packages/backend/src/shared/middleware/authMiddleware.spec.ts</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-bf9fceace8be05e0f181b8312f3dea618560a42691d8b05105b2b7f7a27a068a) added | +106 −0 | Tests for sensitive code · 100+ lines changed |
| **45** | [<code>packages/backend/src/search/search.persistence.service.ts</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-2b95023f05f0ca46a32d7dea614b10e2d9ca4e1df19c5ae9c5f4780b8b1fd060) added | +68 −0 | Source code · Executable code changed · 1 direct caller · 1 test reference (0 points) |
| **43** | [<code>packages/backend/src/search/search.controller.ts</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-3f38f0643700ba1a10e53ce8d6fb427d12ce067ac2ff445b1941dd2cd6c9da12) added | +48 −0 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| **43** | [<code>packages/backend/src/auth/auth.const.ts</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-b5151bc44c0c7eb03922039e0d6d705b9420a1c396c0807df387a1326d6ef57b) added | +6 −0 | Source code · Executable code changed · 1 value import |
| **40** | [<code>packages/backend/src/index.ts</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-2ef3cf9bf12d21de5f65f0c473654ec6d62ac76a214fbf53a4afa2d3a92e7bf3) | +36 −0 | Source code · Executable code changed |
| **35** | [<code>packages/frontend/src/App.spec.tsx</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-ebaf2664fae0fbad7bfb95aff3e516ecc149fd3431b12ff461f997a949c4ebc5) added | +164 −0 | Test coverage · Executable code changed · 100+ lines changed |
| **35** | [<code>packages/backend/src/search/search.persistence.service.spec.ts</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-c941195fd83af21f3acddb2acff0c722fecf0fc5616df9aa107b9829ea041de2) added | +118 −0 | Test coverage · Executable code changed · 100+ lines changed |
| **35** | [<code>packages/backend/src/search/search.controller.spec.ts</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-74dce61f683c96934491016ca4dc2b2e5a6979442807f9fb25da93b90507e423) added | +113 −0 | Test coverage · Executable code changed · 100+ lines changed |
| **35** | [<code>packages/frontend/src/components/ui/table.tsx</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-01083c88afdf53617e0655d928c7ae7615eeae6e56033a7f8f2f4e907178ba63) added | +82 −0 | Source code · Executable code changed |
| **35** | [<code>packages/frontend/src/components/ui/card.tsx</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-cc9a149e8992c5f6475c39d021c23e7a32dde2d2d14d645c55c9b7b4f36933a3) added | +69 −0 | Source code · Executable code changed |
| **35** | [<code>packages/frontend/tailwind.config.js</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-679d7cf7ae36e9bff56b314ca410a7c2592c34d1077745a1f7e58723c43fafa6) added | +58 −0 | Source code |
| **35** | [<code>packages/frontend/src/components/ui/button.tsx</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-f172838e22279705c044b7d87066a5f891fb253f00a1cb4e335ea792a2f323f9) added | +52 −0 | Source code · Executable code changed |
| **35** | [<code>packages/frontend/src/components/LoginPage.tsx</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-08dcacdfa850819f379ce840afdccf19e98910cbeef0ce4d74f657eab6bee38a) added | +38 −0 | Source code · Executable code changed |
| **35** | [<code>packages/frontend/src/components/ui/badge.tsx</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-bc5bd4907c77196ae24b9f5783c98068f2cfcbf689110c5546488e783ba36278) added | +36 −0 | Source code · Executable code changed |
| **35** | [<code>packages/frontend/vite.config.ts</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-6034a940bd348a73d0f5ada190d22b20afc27632dbdfa38aa0b2475584c99743) added | +28 −0 | Source code · Executable code changed |
| **35** | [<code>packages/frontend/src/components/ui/separator.tsx</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-3b68a1eb24b263e0ab03ee404f4abc2199b5ff2e0e49cb461e7bc89b87925dd0) added | +26 −0 | Source code · Executable code changed |
| **35** | [<code>packages/frontend/eslint.config.js</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-ebf7e8b8a85c836327bc1e4bc1b3948a1de76cfb433c5717ab48a43a216c17d7) added | +23 −0 | Source code · Executable code changed |
| **35** | [<code>packages/frontend/src/components/ui/input.tsx</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-253d135f10db4986d9eb42782fa6104d23d605533cd7c2a25ad42dd467d985d8) added | +19 −0 | Source code · Executable code changed |
| **35** | [<code>packages/frontend/src/components/ui/label.tsx</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-4b075f5ca776937e6413c7932693c6c6b34b1e928049ac0326ce1860cd17a910) added | +19 −0 | Source code · Executable code changed |
| **35** | [<code>packages/frontend/src/main.tsx</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-b84f774cee1ab7736e8199faad69a3d59dab96adde7c466b81acb0820297662e) added | +10 −0 | Source code · Executable code changed |
| **35** | [<code>packages/frontend/src/app.model.ts</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-b2422fe335e8abaa05c453efd4c44cee400b7cd780d2b3b09fa88a4f4aa73921) added | +9 −0 | Source code |
| **35** | [<code>packages/backend/src/search/search.model.ts</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-cf12a1170415fe7adfdd3ceb3192399dbb92924abd5f7fe82d5e66bed8799773) added | +7 −0 | Source code · 1 type-only import |
| **35** | [<code>packages/frontend/src/config.ts</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-f974ecbf7a1291cc43ed7597e3cebd246fa1e7d18ea2f269d2ce9e3fac8f08c8) added | +7 −0 | Source code · Executable code changed |
| **35** | [<code>packages/backend/src/shared/models/express/RequestWithAuthSession.ts</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-faf859c91964dfdbdf60a670617471d939a6d9d0fcb456a7572630e2b8ce8683) added | +6 −0 | Source code · 2 type-only imports |
| **35** | [<code>packages/backend/src/shared/utils/session-token.model.ts</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-317a148ba96da1b439e19bbd6235e425040cc25d5c58c5e955dae739d39a089a) added | +6 −0 | Source code · 2 type-only imports |
| **35** | [<code>packages/frontend/postcss.config.js</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-0a52ab534e609316e8f77b4a917ece6e878d5e80b293ba25087d6a7b5f24f4a6) added | +6 −0 | Source code |
| **35** | [<code>packages/frontend/src/lib/utils.ts</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-5bf303e704561aa112ef43ade51812064474a68aa8c51917f8e99749a8d5018a) added | +6 −0 | Source code · Executable code changed |
| **35** | [<code>packages/frontend/src/app.const.ts</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-acce003474bb4e27b486990b9b12be9077a6215f26f927c2cbf9ac423ea21848) added | +1 −0 | Source code · Executable code changed |
| **35** | [<code>packages/frontend/src/vite-env.d.ts</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-6ea52ef6f5dde68472a8e72165952dea0f8941bbb0291a91d5804080d2b13374) added | +1 −0 | Source code |
| **33** | [<code>packages/frontend/src/index.css</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-5631a50ab4546c6a622cdae505ab27da75b4998295a21778229eb53750b46ba8) added | +69 −0 | Stylesheet · 1 value import |
| **30** | [<code>packages/backend/src/shared/utils/session-token.spec.ts</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-80fa62b9b92e49bf0611bb9b142fb6ef56d1a7276a35cdbbe0ab01397a8de196) added | +92 −0 | Tests for sensitive code |
| **30** | [<code>packages/frontend/src/components/LoginPage.spec.tsx</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-368daf9f5aa9f3bc6a3d373dae6492f18afd8a2d73299a9fc65555239d5200bf) added | +43 −0 | Tests for sensitive code · Executable code changed |
| **30** | [<code>packages/frontend/tsconfig.json</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-98ad95d8e755eb5d784a2b226fb8b178fe336f931a5cf3c792b32d4838c608d0) added | +27 −0 | Other file type |
| **30** | [<code>packages/frontend/tsconfig.node.json</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-d3a3ff4e4ad41168de7848c6f81ab602a365933c88b6e49627e10c4cafe666b1) added | +19 −0 | Other file type |
| **30** | [<code>packages/frontend/index.html</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-e0906965ea0736c44c27e7b031e71a0bbef6db32d08a06e2c49036f9c15ff24f) added | +13 −0 | Other file type |
| **30** | [<code>.gitignore</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-bc37d034bad564583790a46f19d807abfe519c5671395fd494d8cce506c42947) | +1 −0 | Other file type |

</details>

<details>
<summary>Lower review priority · 2</summary>

| Risk | File | Lines | Why |
| ---: | :--- | ---: | :--- |
| **20** | [<code>packages/frontend/src/test/setup.ts</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-f13061ad92c113cb99c90a416986e40983d33ffd5b251676e0302023231a1046) added | +1 −0 | Test coverage |
| **5** | [<code>README.md</code>](https://github.com/dev-chat/mocker/pull/202/files#diff-b335630551682c19a781afebcf4d07bf978fb1f8ac04c6bf87428ed5106870f5) | +231 −75 | Documentation |

</details>

_Scores guide review order on a 0–100 scale. Even low-scoring changes can introduce bugs._
