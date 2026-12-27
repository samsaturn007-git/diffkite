<!-- diffkite:review-guide:v1 -->

## Diffkite · Review guide

[81 changed files](https://github.com/TOPOSV/Fakturace/pull/1/files) · **24** read closely · **51** skim · **6** lower review priority · `9701175`

### Read closely · 24

| Risk | File | Lines | Why |
| ---: | :--- | ---: | :--- |
| **95** | [<code>src/controllers/authController.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-239049ef405e6f3d1effbf8355a36f65b32411a32fee962c4431f782bb321457) added | +114 −0 | Source code · Authentication or signature enforcement · 100+ lines changed · 1 value import |
| **95** | [<code>src/middleware/auth.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-ffadd6d72f4f9b739e0eae864423032b922aa491a4384fd3f422481794779c21) added | +28 −0 | Source code · Authentication or signature enforcement · 10 value imports |
| **88** | [<code>src/routes/clients.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-6881105939a1505164c0ea4c8ac829ec7df0100a96a59b6cd9c83524b7f8d054) added | +25 −0 | Source code · Authentication or signature enforcement · 1 value import |
| **88** | [<code>src/routes/invoices.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-cd5e49ccae7649eec4490fc6ed1b1ca7b44e2768d0623602946b99cee105d56c) added | +23 −0 | Source code · Authentication or signature enforcement · 1 value import |
| **88** | [<code>src/routes/transactions.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-d7e1da2fcfaca57606d226cfc7ee3ca7e4c0c4099ef6463c61b9a750095e5b41) added | +21 −0 | Source code · Authentication or signature enforcement · 1 value import |
| **88** | [<code>src/routes/auth.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-19475fd27a6cd70c2c36adf7955713f3f0ec9884022c5deea06c7d51214426ce) added | +14 −0 | Source code · Authentication or signature enforcement · 1 value import |

<details>
<summary>Show 18 more in Read closely</summary>

| Risk | File | Lines | Why |
| ---: | :--- | ---: | :--- |
| **88** | [<code>src/routes/stats.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-c7ae9bcd14a3b18371fa5f7e27bcad0f40c74b2993481c4146e1108aa9544709) added | +14 −0 | Source code · Authentication or signature enforcement · 1 value import |
| **85** | [<code>src/migrations/001&#95;add&#95;received&#95;invoice&#95;type.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-a8c12f7b86caeff922db0ac0cc88edc53224759dc09a980bbb56e8b91c62e18a) added | +96 −0 | Database schema or SQL · Executable code changed · 1 direct caller |
| **85** | [<code>src/migrations/addLogoStamp.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-a4a3302c183e920978f8cf3dbdbaae6bbc49c2beb13859490a9073d012c1f28c) added | +49 −0 | Database schema or SQL · Executable code changed · 1 state-changing caller |
| **85** | [<code>src/migrations/003&#95;add&#95;theme&#95;column.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-602a4c4c8caa111194b966fa69f52cbff6058ab90d8edcbae067296e7d5acc86) added | +34 −0 | Database schema or SQL · Executable code changed · 1 state-changing caller |
| **85** | [<code>src/migrations/004&#95;add&#95;invoice&#95;numbering&#95;format.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-02bb161efc264c8cac56ccdf2a30b48cf962a40d9c716fc2df07812524abe513) added | +34 −0 | Database schema or SQL · Executable code changed · 1 state-changing caller |
| **85** | [<code>src/migrations/005&#95;add&#95;is&#95;vat&#95;payer&#95;to&#95;clients.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-e92bced47e87ca83aa189787e79fd2d3aed6d24c99f2521900b6e6e28fb7f08d) added | +33 −0 | Database schema or SQL · Executable code changed · 1 state-changing caller |
| **85** | [<code>src/migrations/006&#95;move&#95;is&#95;vat&#95;payer&#95;to&#95;users.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-b81d1137376ca456076a87cae4b2e83b2a6b77d034bedfd922628949d46491f5) added | +33 −0 | Database schema or SQL · Executable code changed · 1 direct caller |
| **85** | [<code>src/migrations/002&#95;add&#95;iban&#95;field.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-94150c393564f3ce323da05b1557e882b5e24cedaf7769915a773495adfa71c8) added | +23 −0 | Database schema or SQL · Executable code changed · 1 state-changing caller |
| **80** | [<code>client/src/services/index.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-22e754e3571f06656a43d65c5a4dea1c0ed0f7dd81a197a996e21d8da458cdbb) added | +126 −0 | Source code · Executable code changed · 100+ lines changed · 6 state-changing callers · 3 read-only consumers |
| **80** | [<code>src/config/database.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-52ee5e9dbeb105074cc72825d9f238dcba19d8fc1c217d44457ccb05dfb0da89) added | +116 −0 | Source code · Executable code changed · 100+ lines changed · 13 direct callers |
| **80** | [<code>client/src/contexts/AuthContext.tsx</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-f77afa8bb978fb99a3e1fb102ab37d034f3e874aa5af5311a20b373aab6928bd) added | +68 −0 | Client authentication state · Executable code changed · 3 state-changing callers · 2 read-only consumers |
| **75** | [<code>client/src/utils/pdfGenerator.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-4b7ad463d9627d0768bce91370b4bf78cd03d7a385b968373b0dfe57229ab159) added | +717 −0 | Source code · Executable code changed · 500+ lines changed · 1 direct caller |
| **75** | [<code>client/package.json</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-1846122c2c83a486a3693f7966aa522c34cf489f674185c4da0d9221683fd81f) added | +47 −0 | Dependencies or build scripts |
| **75** | [<code>package.json</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-7ae45ad102eab3b6d7e7896acd08c427a9b25b346470d7bc6507b6481575d519) added | +36 −0 | Dependencies or build scripts |
| **75** | [<code>.env.example</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-a3046da0d15a27e89f2afe639b25748a7ad4d9290af3e7b1b6c1a5533c8f0a8c) added | +4 −0 | Credentials or environment settings |
| **73** | [<code>client/src/components/Invoices/InvoiceForm.tsx</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-b92ac83a0f38ba472121853b7d5d8f1b4d65173686792b95a62046e5534ebaf6) added | +527 −0 | Source code · Executable code changed · 500+ lines changed · 1 value import |
| **65** | [<code>client/src/services/api.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-ac12ccf4a992280fc6133152846dbaacba4f07ff21901b404635932d3cf94ce9) added | +21 −0 | Source code · Executable code changed · 2 direct callers · 1 state-changing caller · 1 read-only consumer |
| **65** | [<code>src/middleware/rateLimiter.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-ae630c91f4c3605db0bc4e5779ddedbf9c8cc71f32c83f549bcefb5bc30f7463) added | +19 −0 | Source code · Executable code changed · 5 value imports |

</details>

### Change map

Arrows point to the changed file. Dotted arrows show tests, re-exports or type references. Dashed boxes are unchanged.

```mermaid
flowchart LR
  n0["src/routes/auth.ts"]:::close
  n1["src/controllers/authController.ts"]:::close
  n2["src/middleware/auth.ts"]:::close
  n3["src/index.ts"]:::changed
  n4["src/routes/clients.ts"]:::close
  n5["src/routes/invoices.ts"]:::close
  n6["src/routes/transactions.ts"]:::close
  n7["src/routes/stats.ts"]:::close
  n8["...ations/001_add_received_invoice_type.ts"]:::close
  n9["src/migrations/addLogoStamp.ts"]:::close
  n10["src/migrations/003_add_theme_column.ts"]:::close
  n11["...ons/004_add_invoice_numbering_format.ts"]:::close
  n0 --> n1
  n1 --> n2
  n3 --> n4
  n3 --> n5
  n3 --> n6
  n3 --> n0
  n3 --> n7
  n3 -->|calls| n8
  n3 -->|writes| n9
  n3 -->|writes| n10
  n3 -->|writes| n11
  classDef close fill:#FFE8D5,stroke:#B64113,color:#70290D,stroke-width:2px
  classDef changed fill:#DBEAFE,stroke:#2563EB,color:#15396F
  classDef caller fill:#F1F5F9,stroke:#64748B,color:#334155,stroke-dasharray:4 3
```

_Showing 11 of 98 direct imports · 49 source files scanned · orange marks Read closely._

<details>
<summary>Skim · 51</summary>

| Risk | File | Lines | Why |
| ---: | :--- | ---: | :--- |
| **64** | [<code>client/src/components/Clients/ClientForm.css</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-d38544e477a8784ee5efe640a5c7b9daf831355ba353d0a18adddd0b713bc999) added | +180 −0 | Stylesheet · 100+ lines changed · 3 value imports |
| **63** | [<code>client/src/theme.css</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-20e0a7e814e87b6cbf544d224209cf4406952e1c22f2d0b4c068851c2e5bc9a3) added | +573 −0 | Stylesheet · 500+ lines changed · 1 value import |
| **60** | [<code>client/src/fonts/fontLoader.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-8155089a47b7122aea671b8db092124c5c18fb001cf74d59c1c6a8a0cc0a257a) added | +113 −0 | Source code · Executable code changed · 100+ lines changed · 1 direct caller |
| **58** | [<code>client/src/components/Invoices/InvoiceList.tsx</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-cb6cdb9da87ede9e51d704b3d73eb650d803ce15cf5d47e38dd9d749e7f05b03) added | +471 −0 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| **58** | [<code>client/src/components/Settings/Settings.tsx</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-d5adedd105fbfbfa5c23c9703f5c0d1efbe9a4196042a9b1ee172ea29473ec64) added | +432 −0 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| **58** | [<code>client/src/components/Dashboard/Dashboard.tsx</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-21cb9497d29fec123a6f4e952f59de1c0860bcd4674aed3f64350c58be6e8b47) added | +246 −0 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| **58** | [<code>src/controllers/statsController.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-312cd55b8d7935c852f58ad78b0831e539f80b75472511253d658f5a0d43d79c) added | +236 −0 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| **58** | [<code>client/src/components/Clients/ClientForm.tsx</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-47aad44d163787668800f59c327957b22300e92d0ad47114c8ae18227c2904ff) added | +203 −0 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| **58** | [<code>client/src/components/Clients/ClientList.tsx</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-2dac9439e8b36c0169e9e146ebf8dc0f22f53a414a96c4d5eab8f547a722e202) added | +199 −0 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| **58** | [<code>src/controllers/invoiceController.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-5abaa0b42807ae6ec64936fcf2b86f32d9d8a16b02d8e35593c3d0a5bc3057e5) added | +197 −0 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| **58** | [<code>client/src/components/Transactions/TransactionForm.tsx</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-4fd89fe9eff8590b78e2f959e28d7398c159dd88ba6d101100ec3269528cd19b) added | +163 −0 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| **58** | [<code>client/src/components/Auth/Register.tsx</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-51c65282bb97562528c37c56f1a387bcb197b94e783aa1aae028d4e8d56310f3) added | +159 −0 | Source code · Executable code changed · 100+ lines changed · 1 value import |
| **55** | [<code>src/utils/helpers.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-d9b0865f2e8f841410cd4faf3e1e4a1fb7cb0b545f583f6adaad5841d7eaa58d) added | +63 −0 | Source code · Executable code changed · 2 direct callers |
| **50** | [<code>client/package-lock.json</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-925cb809ce77c7f7f7f8bbd7594593438fc006dc56bf432a624c47722a784d3d) added | +18271 −0 | Resolved dependency versions |
| **50** | [<code>package-lock.json</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-053150b640a7ce75eff69d1a22cae7f0f94ad64ce9a855db544dda0929316519) added | +3189 −0 | Resolved dependency versions |
| **48** | [<code>client/src/components/Settings/Settings.css</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-8bd4459daa757418a3a31d7395ea13816c5e020777e3b3a0695ee4dca85ce321) added | +364 −0 | Stylesheet · 100+ lines changed · 1 value import |
| **48** | [<code>client/src/components/Invoices/Invoices.css</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-1b1a1c1c0e7b2c95356fdcabcefbbbef2df89eb9bfad64561235dc96dc9d4fea) added | +333 −0 | Stylesheet · 100+ lines changed · 1 value import |
| **48** | [<code>client/src/components/Dashboard/Dashboard.css</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-047df508983144a28cc55037043743afac17538d0e345ea245a12b181460b433) added | +259 −0 | Stylesheet · 100+ lines changed · 1 value import |
| **48** | [<code>client/src/components/Clients/ClientList.css</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-b1dc7128a02d000d3f1f37a0626ad780d4cdb3cbdf32ef3d006d8cf979eb748e) added | +116 −0 | Stylesheet · 100+ lines changed · 1 value import |
| **48** | [<code>client/src/components/Layout/Layout.css</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-57497ad63c75a0c4e0db3cd03e045a889aea69828cc230d1325d62b4d829e979) added | +102 −0 | Stylesheet · 100+ lines changed · 1 value import |
| **45** | [<code>client/src/contexts/ThemeContext.tsx</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-72439916a804378dbe1108bd2b4d97c99d1a83244eb8f405d25bcf8f93d334d8) added | +56 −0 | Source code · Executable code changed · 1 read-only consumer · 1 value import |
| **45** | [<code>client/src/reportWebVitals.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-d43aad50dd94d777c2a41320f041233ca5c470931e5ccf22ba7d6dee227cd08e) added | +15 −0 | Source code · Executable code changed · 1 direct caller |
| **43** | [<code>src/controllers/clientController.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-de76e109ca9b58bcecc9a0ab4a3c52cd4281cc4277c039dc91be53171b0c7669) added | +99 −0 | Source code · Executable code changed · 1 value import |
| **43** | [<code>src/controllers/transactionController.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-6374c9bdebefcf0e050635353a7499a96850c779f634c4723ee9d3f9f662d95f) added | +88 −0 | Source code · Executable code changed · 1 value import |
| **43** | [<code>client/src/components/Transactions/TransactionList.tsx</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-585d85eeb5e0ebf7cd4a389e94feabb11784564ce4be7dd2cbb8de1bfbbe9857) added | +86 −0 | Source code · Executable code changed · 1 value import |
| **43** | [<code>client/src/components/Statistics/Statistics.tsx</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-2e96772aa5c4daedfc8cbdd2cc3c277346d997f851c002532ec3189ac0bbb248) added | +61 −0 | Source code · Executable code changed · 1 value import |
| **43** | [<code>client/src/components/Auth/Login.tsx</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-14f1b0f15952ee13929540c1f8ef77fccececd8095a753a7347de8b074c35239) added | +58 −0 | Source code · Executable code changed · 1 value import |
| **43** | [<code>client/src/components/Layout/Layout.tsx</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-77e244aa920bf87c136fdd3bfd4e47355a3efe812249abbc5586c73b80fdd80e) added | +52 −0 | Source code · Executable code changed · 1 value import |
| **43** | [<code>client/src/App.tsx</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-ce931a2269184f4b06d6be36ead81f2ca3e95e44a5c8d600f47da1dfa35b9337) added | +48 −0 | Source code · Executable code changed · 1 value import · 1 test reference (0 points) |
| **43** | [<code>client/src/fonts/roboto-normal.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-3cfeb0c0158ce5416be8d606b0c5abb88a6bb1710e468d8f6cbbf2ef70579e60) added | +22 −0 | Source code · Executable code changed · 1 value import |
| **41** | [<code>client/src/components/Auth/Auth.css</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-722c4179c6bf61f3b41a60d745d3eb45b6af4b3cf627cc2024437a03720fbd7b) added | +96 −0 | Stylesheet · 2 value imports |
| **35** | [<code>client/src/types/index.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-b8a26bfc8c03e44bda2abc04dddccb85126fb772702a2fac2e48f653848c53fb) added | +82 −0 | Source code |
| **35** | [<code>src/index.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-a2a171449d862fe29692ce031981047d7ab755ae7f84c707aef80701b3ea0c80) added | +68 −0 | Source code · Executable code changed |
| **35** | [<code>client/src/index.tsx</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-e1037d6d8abe24e1273b402e4ed0ec490b5d522c0d267c507de7d5fa705f28bf) added | +20 −0 | Source code · Executable code changed |
| **35** | [<code>client/src/fonts/roboto-vfs.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-fb86c075f0ecba59ed2802239c015aa43b8945734a9ed0cbd33b897cd105d65f) added | +16 −0 | Source code · Executable code changed |
| **35** | [<code>client/src/setupTests.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-222b4809575578b31d53e05644b0a27786bc4a7537992a1d75e1031211e30e2f) added | +5 −0 | Source code |
| **35** | [<code>client/src/react-app-env.d.ts</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-ace6eb43c6f0274be3c359b096eb6d7a0e40807652587fb66cca5c890c55ef2a) added | +1 −0 | Source code |
| **35** | [<code>client/public/favicon.ico</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-dd1dbea3bed55591e9288a4444b0a155fc1b7a6175190ef6a1bd008e7669420d) added | — | Other file type · No line counts reported |
| **35** | [<code>client/public/logo192.png</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-38fbcb623e9b9b3c8420b0f0fba1efec72ef6b55bb7a75f4c00959cef2de7052) added | — | Other file type · No line counts reported |
| **35** | [<code>client/public/logo512.png</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-46d2872a8704e3ade771b124614a686141e87ccdce7a03bebe743dd8ff35aff5) added | — | Other file type · No line counts reported |
| **33** | [<code>client/src/index.css</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-9ba564eb566d9d518337365ff59440cd64b7217d0ddb75f1c2524003735b99ad) added | +93 −0 | Stylesheet · 1 value import |
| **33** | [<code>client/src/App.css</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-32d1dced60f884eceee5905cccdf17256fe157a222e66e7863e8c5c6e9ea9cd4) added | +53 −0 | Stylesheet · 1 value import |
| **30** | [<code>client/public/index.html</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-9ce934ed0937222049cf4f2e62df9e114e60884cda7c5d1d17afb38c55f3141f) added | +43 −0 | Other file type |
| **30** | [<code>client/tsconfig.json</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-ddbaeb6c44d45c91a5ffc990e6f821910381211d1b4a52d5cf58ee8023e74745) added | +26 −0 | Other file type |
| **30** | [<code>client/public/manifest.json</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-39cb2a6ab7c4efd5046fe9e6133071793705c07b0353de93027ae750e6448c81) added | +25 −0 | Other file type |
| **30** | [<code>client/.gitignore</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-f8fc230f40372bc0cc3003a0913de478a6b6cd220762e6896942c383730974c8) added | +23 −0 | Other file type |
| **30** | [<code>tsconfig.json</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-b55cdbef4907b7045f32cc5360d48d262cca5f94062e353089f189f4460039e0) added | +17 −0 | Other file type |
| **30** | [<code>.gitignore</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-bc37d034bad564583790a46f19d807abfe519c5671395fd494d8cce506c42947) added | +8 −0 | Other file type |
| **30** | [<code>client/public/robots.txt</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-ef6088702908780bd36fa61412909a84a85c278f7af6c032933c9293c5ef6c2e) added | +3 −0 | Other file type |
| **30** | [<code>client/src/fonts/roboto-font.txt</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-2fb220befde70ec055904dc64e5bef547ccc5fd8fda96802d4909cb444a03a3d) added | +3 −0 | Other file type |
| **30** | [<code>client/src/logo.svg</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-5c68749713ba8b9e8dee39071975c37414d71002447a41986cf8e0a0c4a7bc66) added | +1 −0 | Other file type |

</details>

<details>
<summary>Lower review priority · 6</summary>

| Risk | File | Lines | Why |
| ---: | :--- | ---: | :--- |
| **20** | [<code>client/src/App.test.tsx</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-c00b78c742941fae91c73baf63367352eb86dbc1107fb4c4b65718d1cbacdc18) added | +9 −0 | Test coverage · Executable code changed |
| **5** | [<code>README.md</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-b335630551682c19a781afebcf4d07bf978fb1f8ac04c6bf87428ed5106870f5) | +182 −1 | Documentation |
| **5** | [<code>client/CZECH&#95;PDF&#95;SETUP.md</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-ec118b23ced16d69a6c28722de86e86c5e82510dd1155f0a00b824aa88ad9af6) added | +128 −0 | Documentation |
| **5** | [<code>client/README.md</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-c4577d0b3a9c55c4e75639bb45f3dd659e83bc31b7a30943fda6ef84f7cef47a) added | +46 −0 | Documentation |
| **5** | [<code>client/src/fonts/README.md</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-1d833bf6b95c08d3d320d08145c5f8c31f7fb2a4352f582a366965b1fb406bd0) added | +37 −0 | Documentation |
| **5** | [<code>client/public/fonts/README.md</code>](https://github.com/TOPOSV/Fakturace/pull/1/files#diff-885c601814aaddcadae494ca0ea6cb115aedd3a4ea568cdfe66c57c077faa871) added | +15 −0 | Documentation |

</details>

_Scores guide review order on a 0–100 scale. Even low-scoring changes can introduce bugs._
