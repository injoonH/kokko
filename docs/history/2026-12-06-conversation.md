# December 6, 2026

The owner asked to start with account deletion. v2.6.0 adds the operator command `kokko erase USER_ID`, which carries out the deletion promised in the privacy policy while keeping games under 탈퇴한 회원. It is deployed on the Pi. [Decision 28](../DECISIONS.md#28-publish-a-privacy-policy) · [Release](https://github.com/injoonH/kokko/releases/tag/v2.6.0)

The owner then made three decisions:

- **Off-host backups:** use Cloudflare R2. v2.7.0 configures PocketBase's S3 backup storage from the environment and discloses R2 in the privacy policy. [Decision 29](../DECISIONS.md#29-back-up-to-cloudflare-r2)
- **Old backups:** all manual archives on the Pi were deleted at the owner's request. After v2.7.0 was deployed and a test backup reached R2, the owner also had the 31 remaining local archives deleted, so backups now live only in the bucket.
- **Headline rating:** the owner did not choose between season LP and Elo. They raised a concern instead: friends play inside separate groups with different skill levels, so the best player of a weak group can outrank the worst player of a strong group on a global board. After the options in [#30](https://github.com/injoonH/kokko/issues/30) were explained, the owner chose C + A: personal progress leads Home and profiles, and ranks count within play networks. [v2.8.0](https://github.com/injoonH/kokko/releases/tag/v2.8.0) implements it. [Decision 30](../DECISIONS.md#30-rank-within-play-networks)

While checking launch readiness, it turned out that all users reached PocketBase from the same proxy address. That made them share per-IP limits such as two logins per three seconds. v2.7.0 adds `KOKKO_TRUSTED_PROXY_HEADER` for the nginx and Cloudflare Tunnel setup on the Pi. It was deployed the same day with the owner's approval: nginx passes the visitor address, and backups go to R2. [Deployment note](https://github.com/injoonH/kokko/issues/16#issuecomment-7455430099)
