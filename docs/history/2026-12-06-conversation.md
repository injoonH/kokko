# December 6, 2026

The owner asked to start with account deletion. v2.6.0 adds the operator command `kokko erase USER_ID`, which carries out the deletion promised in the privacy policy while keeping games under 탈퇴한 회원. It is deployed on the Pi. [Decision 28](../DECISIONS.md#28-publish-a-privacy-policy) · [Release](https://github.com/injoonH/kokko/releases/tag/v2.6.0)

The owner then made three decisions:

- **Off-host backups:** use Cloudflare R2. v2.7.0 configures PocketBase's S3 backup storage from the environment and discloses R2 in the privacy policy. [Decision 29](../DECISIONS.md#29-back-up-to-cloudflare-r2)
- **Old backups:** the three manual pre-update archives from December 5–6 were deleted from the Pi. Nine older manual archives from November 18–27 remain, pending the owner's answer.
- **Headline rating:** the owner did not choose between season LP and Elo. They raised a concern instead: friends play inside separate groups with different skill levels, so the best player of a weak group can outrank the worst player of a strong group on a global board. This is still a proposal under discussion in [#30](https://github.com/injoonH/kokko/issues/30). Nothing has changed in the product yet.

While checking launch readiness, it turned out that all users reached PocketBase from the same proxy address. That made them share per-IP limits such as two logins per three seconds. v2.7.0 adds `KOKKO_TRUSTED_PROXY_HEADER` for the nginx and Cloudflare Tunnel setup on the Pi.
