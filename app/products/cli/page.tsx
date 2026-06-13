import { ProductPageShell } from "@/components/layouts/product-shell";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Optivian CLI",
  description:
    "Manage projects, deploys, env vars, logs, and shells from your terminal. Auto-completion, scriptable, CI-ready.",
  path: "/products/cli/",
});

export default function CliPage() {
  return (
    <ProductPageShell
      category="Developer Experience"
      name="CLI"
      title="The Optivian CLI."
      accentTitle="Your terminal, the dashboard."
      lead="Everything in the dashboard, scriptable from your shell. Open logs, exec into containers, manage env vars, trigger deploys, hook into your CI — it&rsquo;s all in optivian."
      path="/products/cli/"
      features={[
        {
          title: "Single static binary",
          body: "No Node runtime needed. One binary per platform; install via Homebrew, Scoop, or a curl-pipe-shell that we ship signed.",
        },
        {
          title: "Auto-complete",
          body: "Bash, Zsh, Fish, and PowerShell completions. optivian completion <shell> emits the script for your shell.",
        },
        {
          title: "Scriptable & CI-friendly",
          body: "All commands return non-zero on failure and JSON output via --output json. Drop them into GitHub Actions, GitLab CI, or any other runner.",
        },
        {
          title: "Live logs and shell",
          body: "optivian logs streams stdout/stderr. optivian shell drops you into a running container for debugging — same auth as the dashboard.",
        },
      ]}
      whatYouGet={[
        "Single binary install via Homebrew, Scoop, or curl",
        "Shell completions for bash, zsh, fish, PowerShell",
        "JSON output mode for piping into jq",
        "Live log streaming with optivian logs --follow",
        "Interactive container shell with optivian shell",
        "Env var management (set/get/unset) with redaction",
        "Programmatic deploy with optivian deploy",
        "Project link in any working directory",
      ]}
      codeBlock={{
        lang: "bash",
        title: "Common workflows",
        code: `# Install (macOS)
$ brew install optivian/tap/optivian

# Authenticate with your account
$ optivian login

# Link this directory to a project
$ optivian link --project acme-web

# Manage environment variables
$ optivian env set API_KEY=...
$ optivian env get
$ optivian env unset DEPRECATED_FLAG

# Stream logs from production
$ optivian logs --service web --follow

# Open an interactive shell
$ optivian shell --service web

# Trigger a deploy without git push (rare)
$ optivian deploy --image-from current

# JSON output for scripting
$ optivian projects list --output json | jq '.[] | .name'`,
      }}
      faqs={[
        {
          q: "Where does the CLI store credentials?",
          a: "In your OS keychain (Keychain on macOS, Credential Manager on Windows, libsecret on Linux). Tokens are short-lived; we refresh transparently.",
        },
        {
          q: "Can I use it from CI?",
          a: "Yes. Generate a CI token from the dashboard, set OPTIVIAN_TOKEN in your runner&rsquo;s secrets, and the CLI will use it non-interactively.",
        },
        {
          q: "Is the source open?",
          a: "The CLI is open-source on GitHub; the server-side parts of Optivian are not. Issues and PRs welcome.",
        },
      ]}
      pricingNote="The CLI is free to use on every plan. Project / deploy permissions match your dashboard role."
    />
  );
}
