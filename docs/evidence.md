# What reviewers said

| Source | Problem described |
| --- | --- |
| [Assert discussion](https://news.ycombinator.com/item?id=50957838) | FriendlyMike says “Line by line review of agent output doesn't scale.” Reviewing the plan and running application gives them a target before reading the diff. Another reviewer asks how to make review more rigorous. |
| [Are PRs Pointless Now?](https://news.ycombinator.com/item?id=50953666) | cableshaft reports that subtler logic mistakes get “lost in the noise” of growing changes. joshstrange still checks whether anything looks out of place after automated approval. |
| [Is 2027 end of software engineering?](https://news.ycombinator.com/item?id=51005825) | The poster worries about understanding a codebase after skipping 100 automatically merged PRs. playsombra describes intervening when a model drifts from the task. AnimalMuppet distinguishes easy surface understanding from hard technical understanding. |

The other references describe products. They provide design ideas, with less direct evidence of reviewer experiences.

- [Whiteboard](https://whiteboard.build/) connects diagrams and design decisions to the underlying diff. Diffkite pairs a small import map with direct file links.
- [Bicycle](https://github.com/Bicycle-HQ/bicycle-app) describes starting and tracking agent sessions. Its README offers context about coordinating agents, without measuring PR review outcomes.
- [AI Code Review](https://hemanth1999k.github.io/ai-code-review/) describes both missed issues and invented findings. Diffkite shows the rule behind each priority and makes no defect claims.

These sources do not establish willingness to pay. The ranking is a reading aid. Reviewers still need to check the change against the ticket, run the relevant tests and verify behavior.
