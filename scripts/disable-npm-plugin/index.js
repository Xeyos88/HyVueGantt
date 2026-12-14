// The workflow publishes separately, so a second publisher is a configuration error.
throw new Error(
  "Remove @semantic-release/npm from the release plugins. GitHub Actions already runs npm publish."
)
