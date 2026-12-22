# Contributing to KANORA

Thanks for helping improve KANORA. Keep changes focused, describe the user impact, and include verification results in your pull request.

## Local setup

Follow the [README](README.md) to install the workspace and start the applications. The API needs a running MongoDB instance. The web and mobile clients need a reachable API for connected features.

## Branches

Create a feature branch from the team's integration branch before making changes. Use descriptive names such as `feat/kana-review`, `fix/lesson-navigation` or `docs/setup-guide`. Open a pull request for review and avoid committing directly to `main`.

## Commits

Use a short, descriptive Conventional Commit message, for example `feat(mobile): add kana review`. Common types include `feat`, `fix`, `docs`, `test`, `refactor` and `chore`. Split unrelated work into separate commits.

## Pull requests

1. Describe the problem, the change and any limitations.
2. Link the relevant issue when one exists.
3. Run the checks for the affected workspaces listed in the README.
4. Include screenshots for visual changes and explain how to reproduce them.
5. Respond to review feedback and rerun checks after changes.

For learning content, include references and ask for a Japanese language review when readings or translations need verification. See [content references](docs/CONTENT_REFERENCES.md).
