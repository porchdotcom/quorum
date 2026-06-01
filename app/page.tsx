export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900">Quorum</h1>
          <p className="text-gray-500 mt-2 text-lg">Async team review &amp; consensus for Claude Code</p>
        </div>

        <div className="space-y-6">
          {/* Install */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-4">Install</h2>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-gray-400 mb-1">1. Add the marketplace</p>
                <code className="block bg-gray-900 text-green-400 text-sm rounded-lg px-4 py-3 font-mono">
                  /plugin marketplace add https://gitlab.porch.com/porchdotcom/porch-claude-plugins.git
                </code>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">2. Install the plugin</p>
                <code className="block bg-gray-900 text-green-400 text-sm rounded-lg px-4 py-3 font-mono">
                  /plugin install quorum@porch-plugins
                </code>
              </div>
            </div>
          </div>

          {/* Commands */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-4">Commands</h2>
            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <code className="bg-gray-100 text-gray-800 text-sm font-mono rounded px-2 py-1 whitespace-nowrap">/grill-team</code>
                <p className="text-sm text-gray-600">
                  Generate structured questions from a design doc, ticket, or code snippet and create a shareable poll link. Supports <span className="font-medium">design</span>, <span className="font-medium">poker</span>, and <span className="font-medium">review</span> modes. Share the link with your team via Slack or Teams — they respond on their own time.
                </p>
              </div>
              <div className="border-t border-gray-100" />
              <div className="flex gap-4 items-start">
                <code className="bg-gray-100 text-gray-800 text-sm font-mono rounded px-2 py-1 whitespace-nowrap">/grill-consensus</code>
                <p className="text-sm text-gray-600">
                  Fetch responses from a poll and synthesize a consensus report — majority positions, dissenting views, outlier votes, and recommended next steps. Pass the poll ID or URL.
                </p>
              </div>
            </div>
          </div>

          {/* Workflow */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-4">Workflow</h2>
            <ol className="space-y-2 text-sm text-gray-600">
              <li className="flex gap-3"><span className="text-gray-300 font-mono">1.</span> Run <code className="bg-gray-100 text-gray-800 font-mono px-1 rounded">/grill-team</code> and paste your context</li>
              <li className="flex gap-3"><span className="text-gray-300 font-mono">2.</span> Claude generates questions and posts the poll — you get a shareable link</li>
              <li className="flex gap-3"><span className="text-gray-300 font-mono">3.</span> Share the link with your team; they respond asynchronously</li>
              <li className="flex gap-3"><span className="text-gray-300 font-mono">4.</span> Run <code className="bg-gray-100 text-gray-800 font-mono px-1 rounded">/grill-consensus &lt;pollId&gt;</code> to get the synthesis</li>
            </ol>
          </div>
        </div>

        <p className="text-center text-xs text-gray-300 mt-10">
          Poll links look like{" "}
          <code className="font-mono">/poll/abc123xyz0</code>
        </p>
      </div>
    </div>
  );
}
