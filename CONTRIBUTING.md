# 🚀 Feature Completion & Release Workflow (Reusable Guide)

This guide applies to any project using a **feature branch → PR → main → tag → release** workflow.

---

## ✅ Steps to finish a feature

1. **Ensure you’re on the feature branch**

```bash
git switch feature/<feature-name>
git pull
```

2. **Rebase onto latest `main`** (to keep history linear)

```bash
git fetch origin
git rebase origin/main
# resolve conflicts if needed
git rebase --continue
```

3. **Push with updated history**

```bash
git push --force-with-lease
```

4. **Open a Pull Request (PR) on GitHub**

* From `feature/<feature-name>` → into `main`.
* Use a clear title (e.g., `feat: add staff add/remove functionality`).
* Fill in PR template (summary, changes, tests, screenshots).

5. **Review & Merge into `main`**

* CI checks must pass.
* Code review/approval required.
* Merge using **Squash and merge** or **Rebase and merge** (never plain merge → avoids merge commits, keeps linear history).

6. **Tag the release**
   After merging into `main`:

```bash
git switch main
git pull
git tag -a vX.Y.Z -m "Release: <feature description>"
git push origin vX.Y.Z
```

* Follow **Semantic Versioning**:

  * `MAJOR` = breaking changes
  * `MINOR` = new features
  * `PATCH` = fixes

7. **Delete the feature branch**

```bash
git branch -d feature/<feature-name>
git push origin --delete feature/<feature-name>
```

---

## 📌 What you’ll have after this

* `main` = always stable, production-ready
* Tags = clear release points (`v1.2.0`, `v1.3.0`, etc.)
* Clean history (linear, no unnecessary merges)
* Old feature branches removed (keeps repo tidy)

---

## 🧾 Example Commit & PR Naming

* Commits: use [Conventional Commits](https://www.conventionalcommits.org/)

  * `feat: add staff add/remove feature`
  * `fix: handle null values in login form`
  * `chore: update dependencies`
* PRs: follow the same style → one PR per feature/fix.

---