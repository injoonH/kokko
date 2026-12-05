# December 5, 2026

Before choosing the next redesign step, the owner asked to let anyone sign up without an invitation code. A new user had reached the 신규 가입을 준비 중이에요 screen.

Invitation-free nickname onboarding has existed behind `KOKKO_PUBLIC_SIGNUP` since v1.10.0, so no code changed. Using the owner's SSH access, the Pi's `compose.yaml` was switched to `true` after saving the previous file and a manual backup, `manual-20261205-062919.zip`. The v2.4.0 container restarted healthy. `/api/kokko/auth` reports `publicSignup: true` with Google and Kakao, and `/_/` stays blocked. [Decision 27](../DECISIONS.md#27-open-signup-before-launch-checks)

Off-host backups, account erasure and load measurement remain open in [#16](https://github.com/injoonH/kokko/issues/16). Step 2 of the mobile redesign ([#30](https://github.com/injoonH/kokko/issues/30)) is the next product candidate.

Google then required a privacy policy link before publishing the OAuth app externally. The owner chose the privacy officer and contact email, and asked that deleted players' games stay with an anonymized nickname. v2.5.0 adds `/privacy.html` and links it from login and onboarding. [Decision 28](../DECISIONS.md#28-publish-a-privacy-policy)

After v2.5.0 was deployed, the owner added `https://kokko.yuwol.dev/privacy.html` to Google's Branding page and published the OAuth app. It is now External and In production, so any Google account can sign up.
