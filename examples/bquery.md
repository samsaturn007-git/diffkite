<!-- diffkite:review-guide:v1 -->

## Diffkite · Review guide

[105 changed files](https://github.com/bQuery/bQuery/pull/69/files) · **9** read closely · **88** skim · **8** lower review priority · `52a01fa`

> **Note**  GitHub’s per-file line counts differ from the PR total. Some changes may be larger than shown.

### Read closely · 9

| Risk | File | Lines | Why |
| ---: | :--- | ---: | :--- |
| **95** | [<code>src/ssr/render.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-1aa410086e778af7ded986bebb254a47258824e90e451979cf89949e3be31447) added | +508 −0 | Source code · Security-related call changed · 500+ lines changed · 1 re-export |
| **78** | [<code>src/store/create-store.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-9688bbb58cce0bdd025cfa77e6527a22ce6ad27e28c5d2180b7d5f9f272466db) | +123 −5 | Source code · Executable code changed · 100+ lines changed · 2 direct callers · 1 re-export |
| **75** | [<code>package.json</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-7ae45ad102eab3b6d7e7896acd08c427a9b25b346470d7bc6507b6481575d519) | +36 −0 | Dependencies or build scripts |
| **70** | [<code>src/motion/reduced-motion.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-714a0dce8d5695b308716aee751e72720ec52b7f5eedb0aa46ee7586ba79ad57) | +52 −3 | Source code · Executable code changed · 6 direct callers · 1 re-export |
| **70** | [<code>src/reactive/computed.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-9dfcd7cbf9db66bcb4410e7a08d4e3fe283c2188c56b9a1d7a2dc2e32fe60bd9) | +35 −0 | Source code · Executable code changed · 5 direct callers · 1 value import · 1 re-export · 2 type-only imports |
| **70** | [<code>src/view/evaluate.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-5447b967ccc6b280920d6b182e824a71c4e65c35ed0757a51663a24b12551693) | +2 −0 | Source code · Executable code changed · 11 direct callers · 1 re-export · 1 test reference (0 points) |

<details>
<summary>Show 3 more in Read closely</summary>

| Risk | File | Lines | Why |
| ---: | :--- | ---: | :--- |
| **68** | [<code>src/testing/testing.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-5ceae3377328aedcbeca3b9357851f0304843412af8a4707c3604506b5cdd9ee) added | +594 −0 | Source code · Executable code changed · 500+ lines changed · 1 re-export |
| **68** | [<code>src/component/component.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-82a7b805e9a6218421c3e50547aeb1016175b1da32ca438870fbde04b2ac578e) | +104 −29 | Source code · Executable code changed · 100+ lines changed · 1 direct caller · 1 re-export |
| **65** | [<code>src/router/match.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-f5ebf9e983fcb20ef73e1dd7483225912ac7ae7a5cb65030432acf7e386df799) | +255 −49 | Source code · Executable code changed · 100+ lines changed · 1 direct caller · 1 test reference (0 points) |

</details>

### Change map

Arrows point to the changed file. Dotted arrows show tests, re-exports or type references. Dashed boxes are unchanged.

```mermaid
flowchart LR
  n0["src/ssr/index.ts"]:::changed
  n1["src/ssr/render.ts"]:::close
  n2["src/store/define-store.ts"]:::caller
  n3["src/store/create-store.ts"]:::close
  n4["src/motion/animate.ts"]:::caller
  n5["src/motion/reduced-motion.ts"]:::close
  n6["src/component/scope.ts"]:::changed
  n7["src/reactive/computed.ts"]:::close
  n8["src/view/directives/bind.ts"]:::caller
  n9["src/view/evaluate.ts"]:::close
  n10["src/testing/index.ts"]:::changed
  n11["src/testing/testing.ts"]:::close
  n0 -.->|re-exports| n1
  n2 -->|calls| n3
  n4 -->|calls| n5
  n6 -->|calls| n7
  n8 -->|calls| n9
  n10 -.->|re-exports| n11
  classDef close fill:#FFE8D5,stroke:#B64113,color:#70290D,stroke-width:2px
  classDef changed fill:#DBEAFE,stroke:#2563EB,color:#15396F
  classDef caller fill:#F1F5F9,stroke:#64748B,color:#334155,stroke-dasharray:4 3
```

_Showing 6 of 232 direct imports · 191 source files scanned · orange marks Read closely._

<details>
<summary>Skim · 88</summary>

| Risk | File | Lines | Why |
| ---: | :--- | ---: | :--- |
| **63** | [<code>src/ssr/serialize.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-86e251dd9c994de7c16e471004b32348ff4ca32e1e0cfc4ca905f258890bd9bd) added | +296 −0 | Source code · Executable code changed · 100+ lines changed · 1 direct caller · 1 re-export |
| **63** | [<code>src/component/scope.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-d89cb0c966e9d2f1da700c8fc44b7ac18bf34ac54b61ad81999955e5131dc3ef) added | +204 −0 | Source code · Executable code changed · 100+ lines changed · 1 state-changing caller · 1 re-export |
| **63** | [<code>src/core/element.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-a34e7193c42aafbfa5841042ffd2254b500370236a4882a2c47f122c351399ce) | +76 −11 | Source code · Executable code changed · 2 direct callers · 1 re-export · 1 test reference (0 points) |
| **60** | [<code>tests/store.test.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-1f6c0a7c35995bb5dbbc05fbebc7cde4e8a5681271607b76b79fc9774608976f) | +927 −6 | Test coverage · Executable code changed · Existing test lines changed · 500+ lines changed |
| **60** | [<code>tests/component.test.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-84bc3400899f86b754255fcf7ff4d1eefee01cf8ad2f0191084480f354067d63) | +733 −8 | Test coverage · Executable code changed · Existing test lines changed · 500+ lines changed |
| **60** | [<code>tests/motion.test.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-316db886736ee84566023666192479689541cb9f3967c53ab201054c7f1856f7) | +542 −1 | Test coverage · Executable code changed · Existing test lines changed · 500+ lines changed |
| **60** | [<code>src/i18n/translate.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-092a3f5f8919e10e11bd1431f8c2fd129cc3a5d2b520e5a5dfe981658e2e8b8d) added | +182 −0 | Source code · Executable code changed · 100+ lines changed · 1 direct caller |
| **58** | [<code>src/store/persisted.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-d626e7f8a24e75559f0e50de179174c72bc47d59a82c98c1626aafc722f9267c) | +193 −19 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| **58** | [<code>src/router/router.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-a85a0f5e1d8548395d0d121ff26322f9c4259241bb6b86adfedc23439893516a) | +197 −6 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| **56** | [<code>src/router/constraints.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-4d20918193e95e6959f1ec8b5a74f7d67415b27bb66801dc31249b110094e3c2) added | +186 −0 | Source code · Executable code changed · 100+ lines changed · 3 read-only consumers · 1 test reference (0 points) |
| **55** | [<code>src/dnd/draggable.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-40ef7ba77fb6b97c090478c0af1edc990f3339596e0596649ceb898f57ed06f7) added | +296 −0 | Source code · Executable code changed · 100+ lines changed · 1 read-only consumer · 1 re-export · 1 test reference (0 points) |
| **53** | [<code>src/devtools/devtools.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-60115bb187b37d2a59edb2bfcb7d1264d686085657c669d4374e350942dca1f8) added | +410 −0 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| **53** | [<code>src/a11y/audit.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-99262412340fea4cd539a10c0d46328cf5974063bdffed0af4d0c6e9a69ada66) added | +314 −0 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| **53** | [<code>src/dnd/sortable.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-a11ae67ecc4eb451d7217d0346b2fcbf49b1db36cde82a45f5ec0c6cb921eabe) added | +307 −0 | Source code · Executable code changed · 100+ lines changed · 1 re-export · 1 test reference (0 points) |
| **53** | [<code>src/forms/create-form.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-be2d57d64a61b0934c6e2df9dfafc7b734efe767d7cdc5a697d86b287d865fc8) added | +279 −0 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| **53** | [<code>src/router/bq-link.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-96d7bb62d4fae107ea13b3776ea0d2569d6d4c917448a403649fe55eaac8f5f6) added | +279 −0 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| **53** | [<code>src/forms/validators.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-415074d320753f972a2932f59d67670646711117b11a5d52580bac03e6621fe5) added | +265 −0 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| **53** | [<code>src/a11y/skip-link.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-f5ae4d7bda537aae2891d94191ba4e236745682509ed28bb68fb6ec70728c6c1) added | +255 −0 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| **53** | [<code>src/a11y/media-preferences.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-c21fdf7bafbc5ab57bdd0f7f24a7eee3fed39a3bd3c0c479acf3052ae1aa8ca5) added | +250 −0 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| **53** | [<code>src/plugin/registry.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-9e45a00cd2f01cec1b8a8b0fd31394db4b334bb73380c71ccdb111723fbda11d) added | +245 −0 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| **53** | [<code>src/dnd/droppable.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-1218f1d1f086e4398421cf5b715394e5e79b5135d0269b3e5ea2902afcffab32) added | +220 −0 | Source code · Executable code changed · 100+ lines changed · 1 re-export · 1 test reference (0 points) |
| **53** | [<code>src/i18n/i18n.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-81061d307e416e4e3ed196be2a730aa92209f2c4ad9624f0121c58abe913be30) added | +185 −0 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| **53** | [<code>src/a11y/trap-focus.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-ae6b249444f287d2a73d2c4576e0f8840a65e5eaa2276e02eeb40c344bb5db71) added | +184 −0 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| **53** | [<code>src/a11y/roving-tab-index.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-d95b0ec16ae7acaf25469813c2a5685a8d5e3bf50a01bcf0c23f4c761178c39c) added | +166 −0 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| **53** | [<code>src/motion/typewriter.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-c8aaa83f7ce6b5b083897951b54b91f8a3f38e05d897013bff06894dd6ef996b) added | +160 −0 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| **53** | [<code>src/media/device-sensors.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-7cfc1a0ce3b05216825a8e7b6d09d6f07c4cb635f403bf93d13f4102845fbdbd) added | +150 −0 | Source code · Executable code changed · 100+ lines changed · 1 re-export · 1 test reference (0 points) |
| **53** | [<code>src/motion/morph.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-7da33ba9d6a75d4fbb0f4b8f54cbd0aa9f5803d3d1c61428beca41cabe15b225) added | +139 −0 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| **53** | [<code>src/a11y/announce.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-216f29c32bd2ad1cc7a848427cc264095802a0e994b8498d42937a13622c42f0) added | +131 −0 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| **53** | [<code>src/media/geolocation.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-b208b50d3bc6acc91a0b33d186ecf7c3e6e79ac07c635e2c1f96eecd84b8061d) added | +115 −0 | Source code · Executable code changed · 100+ lines changed · 1 re-export · 1 test reference (0 points) |
| **53** | [<code>src/media/network.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-32a2a590af44ea5625eafccd2f591910f146b428c8c1d768ed68ca440d4571f3) added | +115 −0 | Source code · Executable code changed · 100+ lines changed · 1 re-export · 1 test reference (0 points) |
| **53** | [<code>src/media/battery.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-6919b4a540bc73a26ce75fcf1ff46814a5539610de0e6bbdbadbf8eb94357c73) added | +112 −0 | Source code · Executable code changed · 100+ lines changed · 1 re-export · 1 test reference (0 points) |
| **53** | [<code>src/motion/parallax.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-13c4c6d31ed6256fc585ee84d95a56c5413c6e8a1a369b1c883a5da48cb1cb6c) added | +112 −0 | Source code · Executable code changed · 100+ lines changed · 1 re-export |
| **53** | [<code>src/media/breakpoints.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-9bc726b7b9045419540ba8f70a750490b20f3ee4ea03735ecdd86f3e1ffd3015) added | +111 −0 | Source code · Executable code changed · 100+ lines changed · 1 re-export · 1 test reference (0 points) |
| **53** | [<code>src/router/utils.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-ed91f695784c5be004f812d436e4248771746aa8c349115ab03dcd1dd9976357) | +43 −3 | Source code · Executable code changed · 1 direct caller · 1 re-export |
| **51** | [<code>src/component/index.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-e967cf1858830a42c109d3279476ffe6eabceab7c00be311fd5224f887249b5f) | +2 −0 | Source code · 1 state-changing caller · 2 re-exports · 3 test references (0 points) |
| **50** | [<code>tests/a11y.test.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-30742c3d65d1647a8c7cf4dd0deb3b54dfd8c6090d36cd546f26c3c0e41d9042) added | +1327 −0 | Test coverage · Executable code changed · 500+ lines changed |
| **50** | [<code>tests/ssr.test.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-4339eb6f9632552c9c0c9b4c7f1fb84a8d3def3f6055e4c743afc8cd89b40df5) added | +986 −0 | Test coverage · Executable code changed · 500+ lines changed |
| **50** | [<code>tests/dnd.test.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-4c031c4b68d7831ae154c4da48f5d3d9b2001f02679539302ca28f1367fd7f99) added | +968 −0 | Test coverage · Executable code changed · 500+ lines changed |
| **50** | [<code>tests/forms.test.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-5a3afbae3908e5b640428eef0f108f684d24ef2ce7ed01421c8a051b75b47ee1) added | +890 −0 | Test coverage · Executable code changed · 500+ lines changed |
| **50** | [<code>tests/media.test.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-bf4b98689ce90ed2c1d76b244ac0433647eaee09756bdf4e8cc94846b2abc2de) added | +870 −0 | Test coverage · Executable code changed · 500+ lines changed |
| **50** | [<code>tests/testing.test.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-eb1d24b5dc5479b348972fd22fce11605b5928a09c5aebb73ef2b5428f7e33c5) added | +669 −0 | Test coverage · Executable code changed · 500+ lines changed |
| **50** | [<code>tests/plugin.test.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-377b64b5673fd4dd606c99e6592852a4f7c7344fc26dcffc1849936130ddc8aa) added | +642 −0 | Test coverage · Executable code changed · 500+ lines changed |
| **50** | [<code>tests/i18n.test.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-f9ec3e39a221d46725a6b3f665aebaaab347ae7411748b193890dd5b3a93e4c7) added | +592 −0 | Test coverage · Executable code changed · 500+ lines changed |
| **50** | [<code>src/dnd/types.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-9e867d9a15926dc24fe3b7d72ad43fa98e98f53b7a91abaa025107f887f07200) added | +293 −0 | Source code · 100+ lines changed · 4 type-only imports |
| **50** | [<code>src/full.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-3061502541780be549a3418b68cb60d2fbe8fc17f84f6ec533ce6bd0ab4eb95b) | +252 −2 | Source code · 100+ lines changed · 4 test references (0 points) |
| **50** | [<code>src/a11y/types.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-d1c0477ac39a094e285fbc564269608235d91e6f8cd44020720804d29dececf9) added | +183 −0 | Source code · 100+ lines changed · 7 type-only imports |
| **50** | [<code>src/media/types.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-226d61e001cdccf1553889d4a081895bf3d36e65fd74fb19ee10d25e95242cd3) added | +177 −0 | Source code · 100+ lines changed · 9 type-only imports |
| **50** | [<code>src/i18n/types.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-8bbf312d1fb4c382d6f32544913c7cb5e609cb5b9d92cacaed9fc74fbf0582c4) added | +172 −0 | Source code · 100+ lines changed · 4 type-only imports |
| **50** | [<code>src/testing/types.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-a976de7c64758ccfd0fc5d3523583508df87c2fa2702e8ddfb4ed68c2c9f3221) added | +170 −0 | Source code · 100+ lines changed · 3 type-only imports · 1 test reference (0 points) |
| **50** | [<code>src/forms/types.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-2eaa2ac755a5d04c172fe10ac10dee2af9e35f6ced2b25dcefa5948ec2afcb76) added | +155 −0 | Source code · 100+ lines changed · 3 type-only imports |
| **50** | [<code>src/store/types.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-9305688c34650b56567a589bef39069a3ad33be9e07be971998877a85d2ceafb) | +149 −2 | Source code · 100+ lines changed · 7 type-only imports |
| **50** | [<code>src/plugin/types.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-a1f88d66236787b0f90416d71625ea13780ef6eb73bc2a3df506845a2dd46d88) added | +137 −0 | Source code · 100+ lines changed · 2 type-only imports |
| **50** | [<code>src/component/types.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-b3a33255f29716431bf1d134b9ce6ddfd5619d300c77e813c7688f54603437ab) | +94 −40 | Source code · 100+ lines changed · 3 type-only imports |
| **50** | [<code>src/devtools/types.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-355a7c1014c041d99c996181965ba540b62031111039cfac420cb53f8e8ec0c0) added | +104 −0 | Source code · 100+ lines changed · 2 type-only imports |
| **50** | [<code>src/view/process.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-77627a82176847b8b34b01a8436d44887d2d0ce912b849b444f553ba2f269ec7) | +7 −0 | Source code · Executable code changed · 1 direct caller · 1 test reference (0 points) |
| **50** | [<code>src/router/query.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-c18001d1c2801d232494da5e0708075a1f119be9bc5a6e79983dde39a907bec4) | +3 −0 | Source code · Executable code changed · 1 direct caller |
| **48** | [<code>src/i18n/formatting.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-3482951020275c886cce44ce9a51263651d938f5aee7bec7980384ed8a8efaf5) added | +67 −0 | Source code · Executable code changed · 1 direct caller · 1 re-export |
| **47** | [<code>src/view/custom-directives.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-dea22f2a6aee6733314e6ce992ac00363bcff46fa8abc8f196a5dd7466f6902e) added | +26 −0 | Source code · Executable code changed · 1 state-changing caller · 1 read-only consumer |
| **43** | [<code>src/store/index.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-6617a8982092b70693d565d280deb361a2c860ca52f2a1d23f537ce5d276023b) | +5 −0 | Source code · 1 read-only consumer · 2 re-exports · 2 test references (0 points) |
| **41** | [<code>src/media/index.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-cbc8f9ddf6986fe18be0294b10f83d3bf0a78cec9cd7907b7c837aeecbd01fa3) added | +76 −0 | Source code · 2 re-exports · 1 test reference (0 points) |
| **41** | [<code>src/ssr/index.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-90513e00f269687067f22633d3806df3e7681d77f942babac21ad1e55626b4db) added | +70 −0 | Source code · 2 re-exports · 1 test reference (0 points) |
| **41** | [<code>src/a11y/index.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-1b5ccf1744e02e9de998b7e55dde0ece2e7d4f480cbe2067d80bea0c984041c0) added | +68 −0 | Source code · 2 re-exports · 1 test reference (0 points) |
| **41** | [<code>src/i18n/index.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-8a518b6807c2692686b085051a2455e70aacd2bb6e1e228c3389fdec04226417) added | +67 −0 | Source code · 2 re-exports · 1 test reference (0 points) |
| **41** | [<code>src/forms/index.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-b6f5bbedcf1b6d4f4f4eb80366b8e250a1d2261c206e834d5c9496b25ff5f7a8) added | +65 −0 | Source code · 2 re-exports · 1 test reference (0 points) |
| **41** | [<code>src/dnd/index.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-71617cadb68d83debfab67409a18ecec2e78335e594191ff1108ba3c77c9ff0e) added | +62 −0 | Source code · 2 re-exports |
| **41** | [<code>src/devtools/index.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-fa2ecff92601bd8b1a4682ce02edc81172c28513848df80d707a3b01dfa5737c) added | +48 −0 | Source code · 2 re-exports · 1 test reference (0 points) |
| **41** | [<code>src/testing/index.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-1aea40d739922c450abd706fcb4a17f15116f28f136d242fcdb351fb1273a21f) added | +42 −0 | Source code · 2 re-exports · 1 test reference (0 points) |
| **41** | [<code>src/plugin/index.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-21682b68ed82193995e01bd3585b2a596634ce8bb436f9cc0c3c9a39af8e2f40) added | +37 −0 | Source code · 2 re-exports · 1 test reference (0 points) |
| **41** | [<code>src/router/index.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-ed3eadd8a0891daf6ad6d6fabe767371981e5626c8ee467e694455fcbbb63710) | +14 −6 | Source code · 2 re-exports · 1 test reference (0 points) |
| **41** | [<code>src/motion/index.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-38c847d3a24b089509927a2ecb050af3c657780189f0db0a9620e3a368606534) | +11 −2 | Source code · 2 re-exports · 1 test reference (0 points) |
| **40** | [<code>vite.config.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-6a3b01ba97829c9566ef2d8dc466ffcffb4bdac08706d3d6319e42e0aa6890dd) | +18 −0 | Source code · Executable code changed |
| **39** | [<code>src/router/path-pattern.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-dba00286191a53d7dc1dd1d26a409ef8cfd95675360631ab4347d74b92171c89) added | +52 −0 | Source code · Executable code changed · 2 read-only consumers |
| **38** | [<code>src/media/media-query.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-6fb5f0e325fb95cf109d21a803bf69addab7734deb8e96a5eca16264b1feeb7b) added | +88 −0 | Source code · Executable code changed · 1 re-export · 1 test reference (0 points) |
| **38** | [<code>src/media/viewport.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-1d3781dbccc75e128add56e387dd9c5462b9e840d29741fd6cf034d15b3ffe86) added | +83 −0 | Source code · Executable code changed · 1 re-export · 1 test reference (0 points) |
| **38** | [<code>src/ssr/hydrate.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-ecda3d81b8b5fa1b283f5251b5a26875a9275543e83c3fdc49f05e45b342376e) added | +78 −0 | Source code · Executable code changed · 1 re-export · 1 type-only import |
| **38** | [<code>src/media/clipboard.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-fa8a17cba57a91c6f4cd236fcc17a5122d7d6de5985472f9e4d5747bf5853934) added | +77 −0 | Source code · Executable code changed · 1 re-export · 1 test reference (0 points) |
| **38** | [<code>src/router/use-route.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-296d7aaaa8f60ef8b382edf0971c794bc244b5087383c462d87ee0335732cb92) added | +66 −0 | Source code · Executable code changed · 1 re-export |
| **35** | [<code>tests/devtools.test.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-fa5706643bbb9ef1722a4548361cac1e68438c9a215c8718174a399699ce24f3) added | +487 −0 | Test coverage · Executable code changed · 100+ lines changed |
| **35** | [<code>src/ssr/types.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-81e8ec176e54a7aad9201e0f280c7791dbf616f9b5af2a3a2b6e55a5ba097822) added | +81 −0 | Source code · 3 type-only imports |
| **35** | [<code>src/index.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-a2a171449d862fe29692ce031981047d7ab755ae7f84c707aef80701b3ea0c80) | +71 −0 | Source code · 4 test references (0 points) |
| **35** | [<code>src/motion/types.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-bd760c2ce07e02b73ae4a338d3f1eb813215733b0e99f1f57163b9452f31a244) | +63 −0 | Source code · 12 type-only imports |
| **35** | [<code>src/router/types.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-fde71c0f0096ad87d64df708f0fc36252de8e881f07398229dcd06b0198d6fc1) | +48 −4 | Source code · 6 type-only imports |
| **35** | [<code>tests/router.test.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-56c92063910ea376ca11a7f6c8f093e3a4a58b7635a6fdb53ec7912c5f5be269) | — | Test coverage · Executable code changed · No line counts reported |
| **35** | [<code>tests/setup.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-8104fb9917c27ddefe41203b6d87b50a2f7d5136d0a8ccc116e8225c81240667) | — | Test coverage · Executable code changed · No line counts reported |
| **35** | [<code>tests/signal.test.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-eaa45a8ee8eee4960e969a696be54ccffc1cf111c601d922ca268b6f01355785) | — | Test coverage · Executable code changed · No line counts reported |
| **30** | [<code>.github/labeler.yml</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-a22c263686553013feaeb0677d26eeb0b8778a756c4311c1fce13384258026aa) | +30 −0 | Other file type |
| **30** | [<code>tests/view.test.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-40c904250da66efa1eb8d2b70c52887ab1577d021cfc85f8653b819922cfe763) | +13 −1 | Test coverage · Executable code changed · Existing test lines changed |
| **30** | [<code>mise.toml</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-3c9056799ce8e353b18de841a8b9c8492d46cb096e063c86fb0ce54cfcd117c2) added | +2 −0 | Other file type |

</details>

<details>
<summary>Lower review priority · 8</summary>

| Risk | File | Lines | Why |
| ---: | :--- | ---: | :--- |
| **20** | [<code>tests/core.test.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-1d69d3f7d438a8a52ef8dababf3b9bb08407334324bd026e72ce6038d8ea4b08) | +22 −0 | Test coverage · Executable code changed |
| **5** | [<code>src/component/html.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-b9adf55038e5b38b8b9c493608c2dcaf4820f8462a2aebabf5209d2b0687d159) | +5 −5 | Formatting only · matching syntax trees · Source code · 1 direct caller · 1 re-export |
| **5** | [<code>docs/definition.md</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-c95cea9ca0e5610b4918915e617829200c80956d658836a26c1ba6bd2d7f85f9) | +4 −4 | Documentation |
| **5** | [<code>docs/guide/getting-started.md</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-d11497d93c4e9a068e9d45153a3b33747c860d802b11d3f7cd9e5286916e0857) | +4 −4 | Documentation |
| **5** | [<code>README.md</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-b335630551682c19a781afebcf4d07bf978fb1f8ac04c6bf87428ed5106870f5) | +4 −4 | Documentation |
| **5** | [<code>src/security/index.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-976e021644d0921e843b674e03a25a17a89063c0c9f19821d8b48b932ef9f820) | +1 −6 | Formatting only · matching syntax trees · Access, security or payment path · 2 direct callers · 2 re-exports |
| **5** | [<code>src/core/shared.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-1432de8b464c091fbfeecbba36c968b8270e9971a4b65c9f29cf6ee2f7b17409) | +1 −3 | Formatting only · matching syntax trees · Source code · 2 direct callers · 1 read-only consumer |
| **5** | [<code>src/storybook/index.ts</code>](https://github.com/bQuery/bQuery/pull/69/files#diff-6da1fa0db838f4d0090e6bdffefed9453336c83b2603eac02f2fb51149306117) | +2 −1 | Formatting only · matching syntax trees · Source code · 1 test reference (0 points) |

</details>

_Scores guide review order on a 0–100 scale. Even low-scoring changes can introduce bugs._
