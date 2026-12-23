# Contributing

## Pick an issue

1. Choose an issue from the current sprint that is in **Todo** and is not blocked by an open issue.
2. Assign it to yourself and move it to **In Progress**.
3. Read the whole issue. If something is unclear, ask in a comment before you write code.

Work on one issue at a time.

## Create a branch

Start from the latest `main` and include the issue number:

```bash
git checkout main
git pull
git checkout -b feature/26-register-api
```

Use `feature/` for new work, `fix/` for bugs and `docs/` for documents.

## Commit

Keep commits small. Start with a verb and include the issue number:

```
Add register API (#26)
```

## Open a pull request

1. Push your branch and open a pull request to `main`.
2. Write `Closes #26` in the description so the issue closes when the pull request is merged.
3. Add screenshots if you changed a page.
4. Move the issue to **In Review** and ask one teammate to review it.

## Definition of done

- Every "Done when" item in the issue is met.
- New behaviour has tests, and all checks pass.
- One teammate has approved the pull request.
- The README is updated if the setup steps changed.

## Sizes and priorities

| Label | Meaning |
|---|---|
| `size: S` | Up to half a day |
| `size: M` | Up to one day |
| `P1` | Needed for the sprint goal |
| `P2` | Important, but the sprint goal can be met without it |
| `P3` | Useful if there is time |

If an issue is taking more than one day, stop and split it.

## Keep private information out

This repository is public. Never add these to code, issues, pull requests or screenshots:

- student names, answer papers or marks
- school names, contacts or interview notes
- passwords, API keys or `.env` files
