export function DisclaimerBanner() {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5 text-xs leading-relaxed text-[var(--fg-secondary)]">
      <p className="font-medium text-[var(--fg-strong)]">Independent Platform Disclaimer</p>
      <p className="mt-1.5">
        XForge is an independent software and community platform. It is not affiliated with, endorsed by, sponsored by,
        or officially associated with any third-party game publisher or developer unless expressly stated. All third-party
        trademarks, product names and intellectual property belong to their respective owners. References to third-party
        games or services are provided for identification, compatibility information, discussion or educational purposes.
      </p>
      <p className="mt-1.5">
        Users are responsible for reviewing and complying with applicable third-party terms of service, community
        guidelines and relevant laws. Certain uses of software tools may result in restrictions, suspension or
        termination of third-party accounts. XForge does not guarantee protection against such enforcement. Nothing in
        this disclaimer excludes liability that cannot lawfully be excluded.
      </p>
    </div>
  );
}
