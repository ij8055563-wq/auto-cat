#!/usr/bin/env node
/* =====================================================================
   The second batch for /cheatsheets/ — the four sheets a developer
   searches for by name: Git, Docker, SQL and Bash.

   Same shape and the same rules as cheatsheets-pages.data.js: one page
   per subject, three lines at the top, tables and a code block, the
   traps that cost an afternoon, and a link into the free tool in the
   tab. Every example carries the runtime it was read or run in:

     - Git and Bash output was run on 10 December 2026 (git 2.47.3,
       bash 5.2.37, GNU grep 3.11, mawk 1.3.4) in scratch directories
       whose author and dates were fixed;
     - SQL was run on SQLite 3.47.2 through node v22.14.0's built-in
       sqlite driver, and the dialect notes name where PostgreSQL or
       MySQL answer differently;
     - Docker was read from the Docker CLI and Dockerfile reference on
       10 December 2026. No daemon was available on the machine this was
       written on, so the Docker page quotes the reference and says so
       on the page rather than pretending to have run a container.

   No ticker, no holder count, no referral chip, no external link.
   ===================================================================== */
"use strict";

const PAGES2 = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "git-cheat-sheet",
    tag: "Git · branches and undo",
    question: "Git cheat sheet: the commands you type, and the undo for each",
    shortQ: "The Git cheat sheet",
    card: "Twenty commands in daily use, the exact difference between the three reset modes, the reflog line that brings a hard reset back, and why force-with-lease is not the same flag as force.",
    title: "Git Cheat Sheet: Branch, Undo, Reflog, Force-With-Lease | AutoCat",
    desc: "The Git commands you actually type, with the undo for each: switch, merge --no-ff, reset --soft against --mixed and --hard, amend, revert on a shared branch, reflog recovery and force-with-lease.",
    keywords: "git cheat sheet, git reset soft mixed hard, git restore staged, git reflog recover commit, git revert vs reset, git force-with-lease, git switch vs checkout, git undo commit",
    lede: "Git keeps three copies of your work — the working tree, the index and the last commit — and almost every confusing command is about which one it moves. The lines below were run in git 2.47.3 on 10 December 2026 in a scratch repository whose author and dates were fixed, so the short hashes reproduce.",
    short: [
      { b: "Undo by where the work is.", t: "`git restore file` throws the edit away, `git restore --staged file` only unstages it, and `git reset --hard` throws away the edit and the commit. Pick the target, not the command you remember." },
      { b: "The reflog is the undo stack.", t: "`git reset --hard` does not delete a commit, it stops pointing at it; `git reflog` lists the old positions for 90 days and `git reset --hard HEAD@{1}` puts the branch back." },
      { b: "Never force a shared branch.", t: "`git revert` adds a commit that undoes an earlier one and is the only safe undo once others have pulled, while `--force-with-lease` refuses when the remote moved since your last fetch." }
    ],
    blocks: [
      { h: "The loop you type every day", p: [
        "Nine commands cover most of a working day. The right-hand column is the mistake each one invites."
      ], table: {
        head: ["Command", "What it does", "The mistake"],
        rows: [
          ["<code>git status -sb</code>", "one line per file, plus the branch and how far it has drifted", "reading the full status when you only want to know whether the branch is ahead"],
          ["<code>git add -p</code>", "stage hunk by hunk, asking y/n/q at each", "<code>git add .</code> after a debug print, which stages the print too"],
          ["<code>git commit -m</code>", "commit what is in the index, not what is in the editor", "committing before <code>git add</code> and getting nothing"],
          ["<code>git fetch --prune</code>", "update the remote refs and drop branches deleted on the remote", "<code>git pull</code>, which merges before you have looked at what came in"],
          ["<code>git pull --rebase</code>", "replay your local commits on top of the remote", "rebasing a branch other people have already pulled"],
          ["<code>git push -u origin HEAD</code>", "publish this branch and set its upstream", "<code>git push</code> on a branch with no upstream, which fails on the first try"],
          ["<code>git log --oneline --graph --all -20</code>", "the shape of history in twenty lines", "omitting <code>--all</code>, so the branch holding the commit you want is invisible"],
          ["<code>git diff --staged</code>", "what the next commit will contain", "plain <code>git diff</code>, which shows only what is not yet staged"],
          ["<code>git switch -c fix/login</code>", "branch from here and move onto it", "<code>checkout -b</code> in a script written for a git older than 2.23 — still valid, just older vocabulary"]
        ]
      } },

      { h: "Branch, merge, and what the graph shows", p: [
        "Measured in a repository with three commits on `main`, one on `feature`, and a merge of the two. The default merge fast-forwards when the branch has not diverged; `--no-ff` writes the merge commit that keeps the feature visible as one unit."
      ], code: {
        lines: [
          "git switch -c feature          # Switched to a new branch 'feature'",
          "git commit -am \"Add feature\"",
          "git switch main",
          "git merge --no-ff feature",
          "",
          "git log --oneline --graph -3",
          "*   6916f45 Merge branch 'feature'",
          "|\\",
          "| * d6be09b Add feature",
          "|/",
          "* c47a2f6 Revert \"Bump to v3\"",
          "",
          "# a merge that only fast-forwards prints:",
          "Updating f25c885..af23bad",
          "Fast-forward",
          " f.txt | 1 +",
          " 1 file changed, 1 insertion(+)"
        ]
      }, after: [
        "A fast-forward moves the branch pointer and writes no commit, so the branch name drops out of the log; that is why a team that wants features to stay visible merges with `--no-ff`. Either way the files end up identical, and `git merge --abort` is the way out while a conflicted merge is still open."
      ] },

      { h: "Undo, by how far back it reaches", p: [
        "The undo command depends on which copy you want to change, not on how bad the mistake felt. Each row below was run; the right-hand column is what is left afterwards."
      ], table: {
        head: ["You want to", "Command", "What is left afterwards"],
        rows: [
          ["throw away one file's edits", "<code>git restore app.txt</code>", "the file as the index has it"],
          ["unstage a file, keep the edit", "<code>git restore --staged app.txt</code>", "the edit, now unstaged: <code> M app.txt</code>"],
          ["change the last commit", "<code>git commit --amend</code>", "one commit with a new hash: ad7d90b became 612c277"],
          ["undo the last commit, work staged", "<code>git reset --soft HEAD~1</code>", "<code>M  app.txt</code>, ready to commit again"],
          ["undo the last commit, work unstaged", "<code>git reset HEAD~1</code>", "<code>Unstaged changes after reset:</code> then <code> M app.txt</code>"],
          ["undo the last commit and the work", "<code>git reset --hard HEAD</code>", "the file from the previous commit, and a clean status"],
          ["undo a commit others already have", "<code>git revert HEAD</code>", "a new commit <code>Revert \"Bump to v3\"</code>, history intact"],
          ["recover a commit a reset moved away", "<code>git reflog</code>, then <code>git reset --hard HEAD@{1}</code>", "the branch back on the old commit, byte for byte"],
          ["delete untracked files and directories", "<code>git clean -nd</code> first, then <code>git clean -fd</code>", "ignored files untouched unless <code>-x</code> is added"]
        ]
      } },

      { h: "Reset, one line at a time", p: [
        "The three modes move three different pointers. `--soft` moves only the branch, `--mixed` (the default) also resets the index, and `--hard` also rewrites the working tree."
      ], code: {
        lines: [
          "# starting point: three commits, HEAD on \"three\"",
          "git reset --soft HEAD~1",
          "git status -s          # M  f.txt      the change is staged",
          "",
          "git reset HEAD~1       # --mixed is the default",
          "Unstaged changes after reset:",
          "M       f.txt",
          "git status -s          #  M f.txt      in the tree, not in the index",
          "",
          "git reset --hard HEAD",
          "HEAD is now at 19b941a one",
          "git status -s          # (nothing)      the change is gone",
          "cat f.txt              # one"
        ]
      }, warn: "this is the one command in the sheet that destroys uncommitted work without a prompt. The commit survives in the reflog; an edit that was never committed exists nowhere else." },

      { h: "The reflog, which nobody opens", p: [
        "Every ref move is logged locally with the reason it happened. After a hard reset the commit is still reachable through that log, which is why the recovery is one line."
      ], code: {
        lines: [
          "git reflog -3",
          "5fe1470 HEAD@{0}: reset: moving to HEAD~1",
          "e6ec34f HEAD@{1}: commit: Add x.txt",
          "5fe1470 HEAD@{2}: commit (amend): Append line three and typo",
          "",
          "git reset --hard HEAD@{1}      # the commit is back"
        ]
      }, note: "The reflog is local: it is not pushed, not shared, and it expires — 90 days for entries still reachable and 30 for entries that are not, by default. `git fsck --lost-found` is the last resort after that, and it finds objects, not a branch." },

      { h: "Rewriting a commit or a branch", p: [
        "Amending and cherry-picking both write a new commit; neither edits the old one. That is the whole reason a rewritten commit needs a force push and a shared one does not."
      ], code: {
        lines: [
          "git commit --amend --no-edit   # ad7d90b -> 612c277   new hash, same tree",
          "git cherry-pick b007f3c        # on main: 5eb6ce8    a copy, not the object",
          "git rebase -i HEAD~3           # pick, reword, squash, fixup, drop"
        ]
      }, after: [
        "An interactive rebase rewrites every commit after the point it starts, so every hash after it changes and anyone holding the old branch has to reset onto the new one. On your own branch that is routine; on `main` it is the thing `--force-with-lease` exists to make you do deliberately."
      ] },

      { h: "Force, and the lease that is not a formality", p: [
        "A rewritten branch cannot be pushed over the old one until you say so. The plain flag overwrites whatever the remote holds; the leased one refuses when the remote has moved since your last fetch, which is exactly the case where someone else's commit would be lost."
      ], code: {
        lines: [
          "git push origin main",
          " ! [rejected]        main -> main (non-fast-forward)",
          "hint: Updates were rejected because the tip of your current branch is behind",
          "",
          "git push --force-with-lease origin main",
          " + fc5684c...d24ca9c main -> main (forced update)"
        ]
      }, warn: "`--force` sends the branch over whatever is on the remote. If a colleague pushed a minute ago, that commit is unreachable except through their own reflog. `--force-with-lease` fails in that case, and failing costs nothing." },

      { h: "Three things .gitignore does not do", ul: [
        "It does not untrack a file that is already committed. `git ls-files build` still lists `build/x.js` after `build/` goes into the ignore file; only `git rm -r --cached build` takes it out of the index and leaves it on disk.",
        "It does not apply to anyone else until it is committed — a rule that lives in your working tree is a rule only your machine follows.",
        "It does not override the order of its own patterns: the last matching line wins, so `!keep.log` after `*.log` re-includes that one file, and before it does nothing."
      ], after: [
        "The first rule is the one that keeps a `node_modules` in the repository: adding the ignore line does nothing to the tracked copy, and `git status` stays clean while the file is still in every clone."
      ] },

      { h: "Reading history for an answer", code: {
        lines: [
          "git log --oneline -S \"hotfix\" --all    # 5eb6ce8, b007f3c   the pickaxe finds the line",
          "git show HEAD~1:feature.txt           # that file at that commit, no checkout",
          "git blame -L 1,3 app.txt              # who last touched each of three lines",
          "",
          "git diff          # working tree vs index",
          "git diff --staged # index vs HEAD",
          "git diff HEAD     # working tree vs HEAD"
        ]
      }, note: "The three diffs are not variations on one command: each compares a different pair. A file that was edited and staged shows nothing in plain `git diff` and everything in `--staged`, which is why the answer to \"where did my change go\" is usually that it is already staged." },

      { h: "Detached HEAD, in one paragraph", p: [
        "`git switch --detach HEAD~1` puts you on a commit rather than a branch, and `git status -sb` then reads `## HEAD (no branch)`. Commits made there belong to no branch; they survive through the reflog and vanish from view otherwise. `git switch -` returns to the branch you came from, and it is also the fastest way back from a branch you did not mean to leave."
      ] }
    ],
    faq: [
      { q: "What is the difference between git reset --soft, --mixed and --hard?", a: "Each moves a different pointer. --soft moves only the branch, so the change stays staged (M  f.txt). --mixed, the default, also resets the index, so the change is in the working tree but not staged (M f.txt after Unstaged changes after reset:). --hard also rewrites the working tree, so the change is gone (cat f.txt printed the previous content). None of them deletes a commit object; the reflog keeps it for 90 days." },
      { q: "How do I undo a commit that is already pushed?", a: "Use git revert <sha>. It writes a new commit that reverses the change and leaves history intact, so the people who already pulled are unaffected. git reset plus a force push rewrites the shared branch instead and breaks every clone that has the old one. A revert can conflict, and then it is an ordinary merge conflict with git revert --abort as the exit." },
      { q: "Why did my commit hash change after git commit --amend?", a: "A commit id is a hash of its tree, parents, message, author and committer, so changing the message or the date writes a different object: measured here, ad7d90b became 612c277 with the same file content. That is why an amended commit can never be pushed over the old one without a force. Amend freely on the last commit of a branch nobody else has; never on a branch that is already reviewed by hash." },
      { q: "What is the difference between git switch and git checkout?", a: "Since 2.23 they split one overloaded command into two clear ones. git switch changes branches and nothing else: -c creates, - returns to the previous one, --detach goes to a commit. git restore handles files: --staged for the index, --source for another commit. git checkout still does both, which is why a script using it can look like it restores a file when it meant to change branch." },
      { q: "Is git push --force-with-lease enough protection?", a: "It protects against overwriting a commit you have not seen: it compares the remote with your remote-tracking ref from the last fetch, and refuses when they differ — measured here as a plain force succeeding with (forced update) and the leased push refusing after the remote had moved. It does not replace a protected branch, and it is only as fresh as your last git fetch, so fetch before you rewrite." }
    ],
    links: [
      { h: "/dev/diff-checker.html", t: "Diff Checker", d: "Two versions of a file side by side, for when `git diff` says the change is there and the editor disagrees." },
      { h: "/dev/uuid-hash.html", t: "UUID and hash generator", d: "What a commit id is made of: the SHA machinery underneath, and why a one-character edit changes every digit." },
      { h: "/dev-tools/", t: "The developer tools", d: "Eleven client-side tools for the text either side of a commit: JSON, diff, CSV, regex, Base64." },
      { h: "/cheatsheets/shell-quoting-bash-cheatsheet.html", t: "The shell quoting sheet", d: "The other half of a command line that breaks in a script: which quotes expand and which keep the bytes." }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "docker-cheat-sheet",
    tag: "Docker · containers and images",
    question: "Docker cheat sheet: run, exec, logs, prune and the flags that bite",
    shortQ: "The Docker cheat sheet",
    card: "The dozen commands in daily use, what -p 8080:80 exposes that 127.0.0.1:8080:80 does not, the Dockerfile lines that decide whether a container stops, and which prune deletes what.",
    title: "Docker Cheat Sheet: Run, Exec, Logs, Prune and Ports | AutoCat",
    desc: "Every command you type in a day, what -p 8080:80 publishes and what 127.0.0.1:8080:80 keeps private, the Dockerfile lines that change signals and health, and which prune deletes what.",
    keywords: "docker cheat sheet, docker run -p, docker exec vs run, docker logs tail, docker system prune, docker compose down -v, dockerfile entrypoint cmd, docker healthcheck, docker exit code 137",
    lede: "Docker has about a dozen commands in daily use and a few hundred flags. This page is the dozen, the flags that change what a container can reach, and the defaults that decide how it stops. Every line was read from the Docker CLI and Dockerfile reference on 10 December 2026 rather than from a running daemon — the machine this sheet was written on has none — so a version difference between this and your engine is a version difference, not a typo.",
    short: [
      { b: "-d does not keep a container alive.", t: "The container lives as long as its main process; `docker run -d my_image service nginx start` returns in a second and the container is gone, which is why logs and `docker ps -a` are the first two things to look at." },
      { b: "-p without an address publishes everywhere.", t: "`-p 8080:80` binds 0.0.0.0 and [::], so the port is on the café wifi; `-p 127.0.0.1:8080:80` binds loopback only, and `EXPOSE 80` publishes nothing at all." },
      { b: "A stop is SIGTERM, ten seconds, SIGKILL.", t: "The daemon waits ten seconds per container on Linux, so an app that never handles SIGTERM is killed and reports exit 137 — 128 plus 9 — which reads like a crash and is a timeout." }
    ],
    blocks: [
      { h: "The loop: run, look, get in, stop", table: {
        head: ["Command", "What it does", "Watch out for"],
        rows: [
          ["<code>docker run -d --name web -p 8080:80 nginx:alpine</code>", "start in the background and print the container id", "the container stops the moment its main process exits"],
          ["<code>docker ps</code>", "running containers only", "<code>-a</code> for the ones that exited, which is where a crash is"],
          ["<code>docker logs --tail 100 -f web</code>", "follow the last hundred lines", "the log is the process's stdout and stderr and nothing else"],
          ["<code>docker exec -it web sh</code>", "a second shell inside a running container", "it fails on a stopped container; use <code>docker run --rm -it image sh</code>"],
          ["<code>docker stop web</code>", "SIGTERM, ten seconds, then SIGKILL", "the wait is per container, so a stack of stuck services adds up"],
          ["<code>docker rm -f web</code>", "kill and remove", "removing a container also removes its writable layer and its anonymous volumes"],
          ["<code>docker cp web:/etc/nginx/nginx.conf .</code>", "copy out of a container, running or stopped", "the path is the container's, not the host's"],
          ["<code>docker inspect -f '{{.State.ExitCode}}' web</code>", "why it stopped", "137 is a kill, 143 a SIGTERM, 0 a clean exit"]
        ]
      } },

      { h: "Ports: what -p opens, and to whom", p: [
        "The host side of the mapping decides who can connect. With no host address Docker publishes on every interface; naming one narrows it to that address, and `127.0.0.1` is the difference between a database on your laptop and the same database on the café wifi."
      ], table: {
        head: ["Flag", "Host side", "Reachable from"],
        rows: [
          ["<code>-p 8080:80</code>", "0.0.0.0:8080 and [::]:8080", "any interface the host has, including a public one"],
          ["<code>-p 127.0.0.1:8080:80</code>", "127.0.0.1:8080 only", "the host itself, not the LAN and not the internet"],
          ["<code>-P</code>", "a random high port for each exposed port", "the same as a mapping with no address, which is why it is a development flag"],
          ["<code>--network host</code>", "no mapping at all", "the container's port is the host's port; effective on Linux, different on Docker Desktop"],
          ["<code>EXPOSE 80</code>", "nothing", "it records intent, feeds <code>-P</code>, and shows in <code>docker inspect</code>"]
        ]
      }, after: [
        "`docker ps` prints the mapping it made — `0.0.0.0:8080->80/tcp` or `127.0.0.1:8080->80/tcp` — and that column is the fastest way to check what you actually exposed. A container that answers on localhost but not from another machine is usually an app bound to `127.0.0.1` inside the container, which no `-p` flag can fix."
      ] },

      { h: "The Dockerfile lines that change runtime behaviour", table: {
        head: ["Instruction", "What it really does", "The trap"],
        rows: [
          ["<code>FROM node:22-alpine AS build</code>", "names a build stage", "everything before the last stage is discarded unless copied out"],
          ["<code>COPY --from=build /app/dist /app</code>", "takes files from an earlier stage", "the files keep their uid; add <code>--chown</code> when the runtime user differs"],
          ["<code>RUN apt-get update &amp;&amp; apt-get install -y curl</code>", "one layer", "split into two RUNs, the cached update goes stale and the install 404s"],
          ["<code>ENV PORT=8080</code>", "present at runtime and in later layers", "<code>ARG</code> is build-time only and is gone in the container"],
          ["<code>ENTRYPOINT [\"node\", \"server.js\"]</code>", "exec form: node becomes PID 1", "shell form runs <code>sh -c</code>, so the shell is PID 1 and signals never reach node"],
          ["<code>CMD [\"--port\", \"8080\"]</code>", "default arguments, replaced wholesale by <code>docker run image args</code>", "anything on the command line replaces CMD rather than appending to it"],
          ["<code>USER 10001</code>", "this and every later step runs as that uid", "put it after the installs, and make sure the app files are readable by it"],
          ["<code>HEALTHCHECK --interval=30s --timeout=5s CMD wget -q --spider http://localhost/ || exit 1</code>", "a status other services can read", "defaults are 30s interval, 30s timeout, 3 retries and a 0s start period, so a dead app can look healthy for a minute and a half"],
          ["<code>STOPSIGNAL SIGINT</code>", "what <code>docker stop</code> sends instead of SIGTERM", "a shell-form entrypoint still swallows it"],
          ["<code>EXPOSE 80</code>", "documentation plus the <code>-P</code> list", "it does not publish the port"]
        ]
      } },

      { h: "Signals, exit codes and the ten-second stop", p: [
        "PID 1 inside a container is treated specially by Linux: it ignores a signal whose default action would kill it. A process that has not installed a handler for SIGTERM therefore does not stop until the grace period ends and the daemon sends SIGKILL."
      ], code: {
        lines: [
          "docker stop web            # SIGTERM, wait 10s, SIGKILL",
          "docker stop -t 60 web      # wait a minute instead",
          "docker stop -t -1 web      # wait indefinitely, no SIGKILL",
          "",
          "docker ps -a --filter status=exited",
          "docker inspect -f '{{.State.ExitCode}} {{.State.OOMKilled}}' web"
        ]
      }, after: [
        "The arithmetic is worth keeping: 137 is 128 + 9, a SIGKILL, and with `OOMKilled true` it is the memory limit; 143 is 128 + 15, a SIGTERM that was handled or timed out; 127 means the command was not found and 126 that it was found but not executable. `--init` puts a small init as PID 1 that reaps zombies and forwards signals, which is the cheap fix for an application that was never written to be PID 1."
      ] },

      { h: "Build: cache order and a smaller image", p: [
        "Each instruction is a layer, and each layer is cached on the instruction plus the files it copies. That single rule explains both the build that takes two seconds and the one that takes two minutes."
      ], code: {
        lines: [
          "# the cache survives a code change when the dependency files did not change",
          "COPY package.json package-lock.json ./",
          "RUN npm ci --omit=dev",
          "COPY . .",
          "",
          "docker build -t api:1.0 .",
          "docker build --no-cache -t api:1.0 .   # when the cache is the suspect",
          "docker history api:1.0                 # which layer is the 300 MB",
          "",
          "docker save -o api.tar api:1.0         # the image, with its layers and metadata",
          "docker load -i api.tar"
        ]
      }, note: "`.dockerignore` is not a nicety: the build context is every file not excluded, so a `node_modules` or a `.git` directory is uploaded to the daemon on every build. `docker export` is not `docker save` — it flattens a container into one layer and drops the image metadata, including the entrypoint." },

      { h: "Compose: one file, four commands", code: {
        lines: [
          "services:",
          "  web:",
          "    build: .",
          "    ports: [\"127.0.0.1:8080:80\"]",
          "    environment:",
          "      DATABASE_URL: postgres://app:app@db:5432/app",
          "    depends_on:",
          "      db:",
          "        condition: service_healthy",
          "    restart: unless-stopped",
          "  db:",
          "    image: postgres:17-alpine",
          "    volumes: [\"pgdata:/var/lib/postgresql/data\"]",
          "    healthcheck:",
          "      test: [\"CMD-SHELL\", \"pg_isready -U app\"]",
          "      interval: 5s",
          "volumes:",
          "  pgdata:"
        ]
      }, after: [
        "`docker compose up -d --build` builds and starts, and `--wait` returns only when every service is running or healthy; `docker compose logs -f web` follows one service; `docker compose down` removes the containers and the network but keeps the named volume, and `-v` is what deletes `pgdata`. The service name is the hostname on the project network, which is where the `@db:5432` in the URL comes from."
      ], warn: "the short form `depends_on: [db]` waits for the container to start, not for Postgres to accept connections. Only the long form with `condition: service_healthy` waits for the healthcheck, and only if that service has one." },

      { h: "Mounts: bind, volume, tmpfs", table: {
        head: ["Form", "Where the data lives", "Use it for"],
        rows: [
          ["<code>-v ./src:/app/src</code>", "a host path you can see and edit", "source code in development, and config files"],
          ["<code>-v pgdata:/var/lib/postgresql/data</code>", "a named volume Docker manages", "database files that must outlive the container"],
          ["<code>--mount type=bind,source=$PWD/src,target=/app/src,readonly</code>", "the same bind mount, spelled out", "a path that must exist, since the long form fails when it does not"],
          ["<code>--tmpfs /tmp</code>", "memory, discarded with the container", "scratch space and sockets"]
        ]
      }, note: "A bind mount hides whatever the image had at that path: mounting an empty host directory over `/app` removes the application, and an empty named volume is initialised from the image the first time it is used. That difference is why a fresh clone of a project can fail while a rebuilt container of the same image works." },

      { h: "Disk: which prune frees what", table: {
        head: ["Command", "Removes", "Leaves"],
        rows: [
          ["<code>docker system df</code>", "nothing, it reports", "images, containers, volumes and build cache, with a reclaimable column"],
          ["<code>docker image prune</code>", "dangling images only", "every tagged image, used or not"],
          ["<code>docker image prune -a</code>", "every image no container uses", "images a stopped container still references"],
          ["<code>docker container prune</code>", "stopped containers", "their anonymous volumes unless <code>--volumes</code>"],
          ["<code>docker builder prune</code>", "build cache", "images"],
          ["<code>docker system prune -a --volumes</code>", "stopped containers, unused networks, all unused images, build cache, anonymous volumes", "named volumes, so <code>pgdata</code> survives"]
        ]
      }, after: [
        "The last row is the one to read twice: `--volumes` in `docker system prune` prunes anonymous volumes, not the named ones a compose file declares. A named volume goes only with `docker volume rm`, with `docker compose down -v`, or by hand."
      ] }
    ],
    faq: [
      { q: "Why does my container exit immediately with -d?", a: "Because the container lives exactly as long as its main process. docker run -d img service nginx start starts the service and then returns, so PID 1 exits and the container stops with it; the same happens to a script that forks a daemon. Run the server in the foreground instead (nginx -g 'daemon off;'), and use docker ps -a, docker logs and docker inspect -f '{{.State.ExitCode}}' to see what happened." },
      { q: "What is the difference between docker run and docker exec?", a: "docker run creates a new container from an image; docker exec starts an extra process in one that is already running and fails on a stopped one. For a shell in an image without starting anything permanent, docker run --rm -it image sh opens one and deletes the container when you exit. Neither gives you a shell that sees the files of a container that has already been removed — for that, the data has to be on a volume." },
      { q: "Why can't I reach my container on port 8080?", a: "Four causes, in order of frequency: the port was never published (EXPOSE is documentation, not a mapping), it was published to loopback only (-p 127.0.0.1:8080:80), the app inside listens on 127.0.0.1 rather than 0.0.0.0 so nothing outside the container namespace can connect, or the host firewall drops it. docker ps shows the mapping and docker port web prints it on its own." },
      { q: "Is docker system prune -a safe to run?", a: "It deletes every stopped container, every network no container uses, every image no container references and the entire build cache, so the next build starts cold and every deleted image is pulled again. Named volumes survive; anonymous ones only with --volumes. On a shared or CI machine that is a slow rebuild, not a broken system, unless someone was keeping an image only as a rollback target — docker image ls before the prune is the check." },
      { q: "What is the difference between COPY and ADD?", a: "COPY copies files and directories from the build context. ADD also extracts a local tar archive and, with a URL, downloads it — two behaviours that make a build non-reproducible and hide what happened. The Dockerfile reference recommends COPY for everything a build actually needs, and ADD only for the tar case." }
    ],
    links: [
      { h: "/dev/json-formatter.html", t: "JSON Formatter", d: "`docker inspect` prints a JSON array: paste it here to read the state, the exit code and the mounts without counting brackets." },
      { h: "/dev/diff-checker.html", t: "Diff Checker", d: "Two Dockerfiles or two compose files line by line, when the only difference is where a line sits in the cache." },
      { h: "/dev-tools/", t: "The developer tools", d: "Eleven client-side tools for the text a container produces: JSON, CSV, regex, diff, hashes." }
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "sql-cheat-sheet",
    tag: "SQL · queries",
    question: "SQL cheat sheet: joins, NULLs, GROUP BY and window functions",
    shortQ: "The SQL cheat sheet",
    card: "What a LEFT JOIN really returns once a WHERE clause touches the right table, why NOT IN with a NULL returns nothing, the three ranking functions on ties, and the integer division that costs an afternoon.",
    title: "SQL Cheat Sheet: Joins, NULL, GROUP BY, Window Functions | AutoCat",
    desc: "The LEFT JOIN a WHERE clause turns into an inner join, the NULL that makes NOT IN return nothing, the three ranking functions on ties, and the integer division that costs an afternoon.",
    keywords: "sql cheat sheet, left join where clause, sql null not in, row_number rank dense_rank, sql window functions, sql group by having, sql integer division, sql upsert on conflict",
    lede: "SQL is read in a different order than it is written, and most of its surprises come from that one fact: WHERE runs before SELECT, so an alias is not there in most engines, and a filter on the right side of a LEFT JOIN quietly turns it into an inner join. Every result below was run on SQLite 3.47.2 through node v22.14.0 on 10 December 2026, and each dialect note says where PostgreSQL or MySQL answers differently.",
    short: [
      { b: "NULL is not a value.", t: "`= NULL` matches no row, `NOT IN (1, 2, NULL)` matches none either, and `count(*)` counts rows while `count(col)` skips the nulls. Only `IS NULL` and `IS NOT NULL` test for it." },
      { b: "A WHERE on the right table cancels a LEFT JOIN.", t: "`LEFT JOIN orders ON ... WHERE orders.status = 'paid'` kept four rows and dropped the customer with no order; the same condition in the ON clause kept that customer." },
      { b: "Filter rows in WHERE, groups in HAVING.", t: "`HAVING count(*) > 1` runs after grouping, which is why it can count; the same condition in WHERE filters single rows before the group exists." }
    ],
    blocks: [
      { h: "The order a statement is read", table: {
        head: ["Written", "Read", "What it can see"],
        rows: [
          ["<code>FROM</code> / <code>JOIN</code>", "1st", "the tables and their columns"],
          ["<code>WHERE</code>", "2nd", "columns, not SELECT aliases — SQLite is the exception and accepts the alias"],
          ["<code>GROUP BY</code>", "3rd", "columns and expressions; MySQL also accepts a SELECT alias here"],
          ["<code>HAVING</code>", "4th", "aggregates, and aliases in most engines"],
          ["<code>SELECT</code>", "5th", "everything above — this is where an alias comes into existence"],
          ["<code>ORDER BY</code>", "6th", "aliases, aggregates and output columns"],
          ["<code>LIMIT</code> / <code>OFFSET</code>", "7th", "the rows left after the sort"]
        ]
      }, after: [
        "SQLite returns three rows for `SELECT amount AS a FROM orders WHERE a &gt; 100`, because it resolves the alias early; PostgreSQL raises `column \"a\" does not exist`, because the standard evaluates WHERE before the select list. A query that runs in a SQLite console and fails in production is usually that row."
      ] },

      { h: "Joins, and the row count each returns", p: [
        "Measured on four customers and six orders, one order with no customer and one customer with no order at all."
      ], table: {
        head: ["Join", "Rows", "Why"],
        rows: [
          ["<code>customers</code> alone", "4", "the left side as it is"],
          ["<code>INNER JOIN orders</code>", "5", "one row per match; a customer with no order and an order with no customer both drop out"],
          ["<code>LEFT JOIN orders</code>", "6", "every customer at least once; the one with no order gets a row of NULLs"],
          ["<code>LEFT JOIN ... WHERE orders.status = 'paid'</code>", "4", "the WHERE removes the NULL row, so the left join was an inner join after all"],
          ["<code>LEFT JOIN ... ON ... AND orders.status = 'paid'</code>", "5", "the condition stays with the join, so the unmatched customer is kept"],
          ["<code>LEFT JOIN ... WHERE orders.id IS NULL</code>", "1", "the anti-join: customers with no order"],
          ["<code>CROSS JOIN</code>", "24", "4 times 6, every pair; useful for a date spine and little else"]
        ]
      }, after: [
        "The fourth and fifth rows are the same intent with different answers, which is the whole trap. A condition on the right table belongs in `ON` when you want to keep the unmatched left rows, and in `WHERE` only when you have decided to drop them."
      ] },

      { h: "NULL: not a value, not equal to itself", table: {
        head: ["Expression", "Returns", "Note"],
        rows: [
          ["<code>WHERE status = NULL</code>", "0 rows", "nothing is equal to NULL, including NULL"],
          ["<code>WHERE amount IS NULL</code>", "1 row", "the only test that finds it"],
          ["<code>count(*)</code> against <code>count(amount)</code>", "6 and 5", "the star counts rows, the column skips the null"],
          ["<code>sum(amount)</code> over no rows", "NULL", "not 0 — <code>coalesce(sum(amount), 0)</code> is the fix"],
          ["<code>1 + NULL</code>, <code>'a' || NULL</code>, <code>length(NULL)</code>", "NULL each", "one NULL in an expression makes the whole expression NULL"],
          ["<code>id NOT IN (SELECT customer_id FROM orders)</code>", "0 rows", "the subquery contains a NULL, and nothing is not equal to NULL"],
          ["the same, with <code>WHERE customer_id IS NOT NULL</code>", "1 row", "or use <code>NOT EXISTS</code>, which returned the same row"],
          ["<code>amount BETWEEN 80 AND 200</code>", "3 rows", "inclusive on both ends, unlike a half-open range"],
          ["<code>CASE WHEN NULL THEN 'a' ELSE 'b' END</code>", "b", "a NULL condition is not false, it is unknown, so it falls through"]
        ]
      }, note: "The `NOT IN` row has no warning in any engine: the query is valid, it runs, and it returns nothing. The usual cause is a nullable column in the subquery, and the usual fix is `NOT EXISTS` or an explicit `IS NOT NULL` in the subquery." },

      { h: "GROUP BY, HAVING and the bare column", code: {
        lines: [
          "SELECT customer_id, count(*) AS n, sum(amount) AS total",
          "FROM orders",
          "GROUP BY customer_id",
          "HAVING count(*) > 1",
          "-- 1 | 2 | 320",
          "-- 2 | 2 | 80      the NULL amount is ignored by sum, counted by count(*)",
          "",
          "SELECT g, v FROM o GROUP BY g",
          "-- a | 1        SQLite returns one arbitrary row per group",
          "-- b | 2",
          "",
          "SELECT g, max(v) AS mv FROM o GROUP BY g",
          "-- a | 5        the row that had the maximum, if that is what you meant"
        ]
      }, after: [
        "SQLite, and MySQL before 5.7, return an arbitrary row for a column that is neither grouped nor aggregated. The result looks stable and is not defined; PostgreSQL rejects the query outright, and MySQL with `ONLY_FULL_GROUP_BY` does too. If you want the row that held the maximum, say so with a window function or with `max` and a join back on it."
      ] },

      { h: "Window functions: ties, ranks and running totals", code: {
        lines: [
          "WITH t(v) AS (VALUES (10),(10),(8),(6))",
          "SELECT v,",
          "       row_number() OVER (ORDER BY v DESC) rn,",
          "       rank()       OVER (ORDER BY v DESC) rk,",
          "       dense_rank() OVER (ORDER BY v DESC) dr",
          "FROM t;",
          "-- 10 | 1 | 1 | 1",
          "-- 10 | 2 | 1 | 1",
          "--  8 | 3 | 3 | 2",
          "--  6 | 4 | 4 | 3",
          "",
          "SELECT customer_id, id, amount,",
          "       sum(amount) OVER (PARTITION BY customer_id ORDER BY id) AS running",
          "FROM orders WHERE amount IS NOT NULL ORDER BY customer_id, id;",
          "-- 1 | 10 | 120 | 120",
          "-- 1 | 11 | 200 | 320",
          "-- 2 | 12 |  80 |  80",
          "-- 4 | 14 |  50 |  50"
        ]
      }, after: [
        "The tied rows are the point: `row_number` breaks the tie arbitrarily, `rank` leaves a gap after it (1, 1, 3), and `dense_rank` does not (1, 1, 2). A top-three query written with `rank` can return four rows; one written with `row_number` always returns three and may drop a tie."
      ], note: "A window with no `ORDER BY` is a partition-wide aggregate, so `sum(v) OVER (PARTITION BY g)` repeats the group total on every row. With `ORDER BY` the default frame is `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`, which is why the running total adds up and why tied rows share a frame; `ROWS BETWEEN` switches to counting rows instead." },

      { h: "Types, and the tests that are not what they look like", table: {
        head: ["Expression", "SQLite 3.47.2", "Elsewhere"],
        rows: [
          ["<code>5 / 2</code>", "2", "integer division in SQLite, PostgreSQL and MySQL; <code>5.0 / 2</code> is 2.5"],
          ["<code>'10' &lt; 9</code>", "0", "SQLite compared the text as a number; PostgreSQL raises an operator error and MySQL casts one side"],
          ["<code>CAST('12abc' AS INTEGER)</code>", "12", "SQLite takes the numeric prefix; PostgreSQL raises invalid input syntax"],
          ["<code>'Seoul' LIKE 'seoul'</code>", "1", "SQLite and MySQL's default collation ignore ASCII case; PostgreSQL LIKE is case-sensitive and ILIKE is not"],
          ["<code>1 = 1</code>", "1", "SQLite has no boolean type; PostgreSQL returns true and prints t"],
          ["<code>ORDER BY amount</code> with a NULL", "NULL first", "SQLite and MySQL sort NULL first ascending, PostgreSQL last; <code>NULLS FIRST</code> and <code>NULLS LAST</code> say it out loud"],
          ["<code>typeof(1)</code>, <code>typeof(1.0)</code>, <code>typeof('1')</code>", "integer, real, text", "SQLite stores the type per value, not per column"]
        ]
      }, after: [
        "SQLite's affinity is the reason a column declared `INTEGER` can hold text: the declared type decides how a value is converted on the way in, not what it is allowed to be. `CREATE TABLE ... STRICT` (3.37 and later) turns that into an error instead, which is worth doing in a new schema."
      ] },

      { h: "Writing rows: upsert, update, returning", code: {
        lines: [
          "INSERT INTO customers (id, name, city) VALUES (4, 'Dana', 'Incheon')",
          "ON CONFLICT (id) DO UPDATE SET city = excluded.city;",
          "",
          "UPDATE orders SET amount = amount + 10 WHERE id = 13;",
          "-- id 13 has a NULL amount: NULL + 10 is NULL, so the row did not change",
          "",
          "DELETE FROM orders WHERE id = 15 RETURNING id, amount;   -- 15 | 990",
          "",
          "INSERT OR REPLACE INTO o VALUES ('a', 99);",
          "-- no unique index on (g, v), so this is an ordinary insert, not a replace"
        ]
      }, after: [
        "`INSERT OR REPLACE` replaces only when a uniqueness constraint is violated. With no primary key or unique index on the pair it is a plain insert, which is how a table ends up with three rows for the same key. `ON CONFLICT ... DO UPDATE` names the constraint it is about, and `excluded` is the row that was proposed. `RETURNING` is SQLite 3.35 and later, PostgreSQL 8.2 and later, and MariaDB; MySQL has no equivalent."
      ] },

      { h: "Indexes, and reading the plan", code: {
        lines: [
          "CREATE INDEX idx_orders_customer ON orders(customer_id);",
          "",
          "EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 2;",
          "-- SEARCH orders USING INDEX idx_orders_customer (customer_id=?)",
          "",
          "EXPLAIN QUERY PLAN SELECT * FROM orders WHERE status = 'paid';",
          "-- SCAN orders"
        ]
      }, after: [
        "A composite index is usable left to right. `(customer_id, placed_on)` answers a filter on `customer_id` and on `customer_id AND placed_on`, and not on `placed_on` alone. A function wrapped around the column — `WHERE date(placed_on) = '2026-12-10'` — is not sargable in most engines and turns the search into a scan; compare a range instead, `placed_on &gt;= '2026-12-10' AND placed_on &lt; '2026-12-11'`."
      ] }
    ],
    faq: [
      { q: "Why does my LEFT JOIN return fewer rows than the left table has?", a: "Because a condition on the right table ended up in WHERE. Rows that the join filled with NULLs are filtered out by that condition, which makes the result identical to an inner join: measured here, a WHERE on the right side gave four rows and the same condition in the ON clause gave five. Move the condition into ON to keep the unmatched rows, or move it to WHERE deliberately and stop calling it a left join." },
      { q: "Why does NOT IN return nothing?", a: "Because the subquery contains a NULL. x NOT IN (1, 2, NULL) is x <> 1 AND x <> 2 AND x <> NULL, and the last comparison is unknown, so no row qualifies — the query is valid and returns zero rows with no error. Add WHERE customer_id IS NOT NULL inside the subquery, or use NOT EXISTS, which returned the expected row in the same test." },
      { q: "What is the difference between ROW_NUMBER, RANK and DENSE_RANK?", a: "On the values 10, 10, 8, 6 all three number from 1 to 4, 1 to 3 or 1 to 3, but they treat the tie differently: row_number gives 1, 2, 3, 4, rank gives 1, 1, 3, 4 and dense_rank gives 1, 1, 2, 3. Use row_number when you need exactly n rows, rank when ties should share a place and push the next one down, and dense_rank when you are counting distinct positions rather than rows." },
      { q: "Is COUNT(*) slower than COUNT(1)?", a: "No. In SQLite, PostgreSQL and MySQL's InnoDB, count(*) and count(1) are planned the same way; the difference that matters is count(column), which has to test every value for NULL and therefore returns a smaller number — 5 against 6 on a six-row table with one NULL amount. On a large table an index-only scan matters far more than which of the two constant forms you write." },
      { q: "Does SQLite support window functions and upserts?", a: "Yes, and the version matters: window functions arrived in 3.25.0 (2018), ON CONFLICT ... DO UPDATE in 3.24.0, RETURNING in 3.35.0, NULLS FIRST/LAST in 3.30.0 and STRICT tables in 3.37.0. The run behind this page was SQLite 3.47.2 through node's built-in driver, so every query here needs 3.35 or later. A phone or an embedded build can be older than the desktop, which is the usual reason a query works on one machine and not another." }
    ],
    links: [
      { h: "/dev/sql-formatter.html", t: "SQL Formatter", d: "Reindent a query without touching a token, so a long SELECT and its CTEs are readable before you go looking for the bug." },
      { h: "/dev/csv-json-converter.html", t: "CSV to JSON converter", d: "The export a query produces, turned into rows you can read — and the quoting rules that break a naive split on commas." },
      { h: "/dev-tools/", t: "The developer tools", d: "Eleven client-side tools for the payload around a query: JSON, CSV, regex, diff, hashes." }
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "bash-cheat-sheet",
    tag: "Bash · pipelines and permissions",
    question: "Bash cheat sheet: pipes, grep, awk, sort and file permissions",
    shortQ: "The Bash cheat sheet",
    card: "The pipe's exit status, the read loop that keeps its variable, grep's third exit code, awk fields, the sort that reads 10 before 9, and the difference a directory's r and x really make.",
    title: "Bash Cheat Sheet: Pipes, grep, awk, sort, Permissions | AutoCat",
    desc: "What a pipeline returns and what pipefail changes, the read loop that keeps its variable, grep's three exit codes, awk fields, the sort that puts 10 before 9, and directory permissions.",
    keywords: "bash cheat sheet, bash pipefail, while read loop variable, grep exit code 2, awk fields sum, sort -k numeric, cut csv comma, xargs print0, chmod 755 644, umask",
    lede: "A shell script is mostly plumbing, and the failures are mostly plumbing too: a pipeline that reports success, a loop whose counter is gone, a CSV cut in the wrong place, a directory that cannot be entered although it is readable. Every output on this page came from bash 5.2.37, GNU grep and mawk 1.3.4 on 10 December 2026, and where macOS ships something older the note says so.",
    short: [
      { b: "A pipeline reports its last command.", t: "`false | true` exits 0; `set -o pipefail` makes it exit 1, which is the only way a script with `set -e` notices the left side failed." },
      { b: "A pipe runs in a subshell.", t: "A counter incremented inside `cat file | while read` is gone afterwards, because the loop body was a child process; redirect the file in instead and the value survives." },
      { b: "A directory needs x to be entered.", t: "With mode 444 you can list the names and open none of the files; with 000 neither works — which is why `chmod -R 644` on a directory tree breaks every program that walks it." }
    ],
    blocks: [
      { h: "The pipe is a process boundary", code: {
        lines: [
          "false | true; echo $?                 # 0   the status is true's",
          "set -o pipefail",
          "false | true; echo $?                 # 1   the left side failed",
          "",
          "n=0; cat two.txt | while IFS= read -r line; do n=$((n+1)); done; echo $n   # 0",
          "n=0; while IFS= read -r line; do n=$((n+1)); done < two.txt; echo $n      # 2",
          "",
          "diff <(echo one) <(echo two); echo $?   # 1c1 ... one | two, status 1"
        ]
      }, after: [
        "The third line is why `lastpipe` exists: with `shopt -s lastpipe` and job control off, the last command of a pipeline runs in the current shell and the counter survives. Without it, every variable set inside the loop is discarded when the subshell exits — behaviour that reads as a bug and is the design."
      ] },

      { h: "Reading a file line by line", code: {
        lines: [
          "for w in $(cat two.txt); do printf '[%s]' \"$w\"; done       # [a][b][c][d]",
          "while IFS= read -r line; do printf '[%s]' \"$line\"; done < two.txt   # [a b][c d]"
        ]
      }, after: [
        "`$(cat file)` is split on whitespace, so a line with a space becomes two words and a line with a `*` becomes a glob. The `read` loop keeps the line whole: `IFS=` stops leading whitespace being trimmed, `-r` stops a backslash being eaten, and the redirect puts the loop in the current shell. A file whose last line has no newline is still read by `read`, which is why `wc -l` disagrees with a loop: on a three-line file with no trailing newline, `wc -l` printed 2 and `grep -c '^'` printed 3."
      ] },

      { h: "grep: the flags that change the answer", table: {
        head: ["Flag", "Meaning", "The catch"],
        rows: [
          ["<code>grep -c log m.txt</code>", "count matching lines", "2 lines even though there were 3 matches; <code>grep -o log | wc -l</code> gives 3"],
          ["<code>grep -q</code>", "status only, no output", "the right form inside an <code>if</code>"],
          ["<code>grep -v</code>", "invert the match", "a pattern typo inverts silently"],
          ["<code>grep -F</code>", "fixed string, not a regex", "for a literal <code>.</code> or <code>[</code>, where a regex would read a class"],
          ["<code>grep -E</code>", "extended regex", "<code>+</code>, <code>?</code>, <code>|</code> and <code>()</code> without backslashes"],
          ["<code>grep -P</code>", "PCRE lookarounds", "GNU grep only; the BSD grep on macOS has no <code>-P</code>"],
          ["<code>grep -r --include='*.log' PATTERN .</code>", "recurse and filter by name", "without <code>--include</code> it reads binaries too"],
          ["<code>grep -m1</code>", "stop after the first match", "a cheap existence check on a large file"],
          ["<code>grep -A2 -B2</code>", "two lines of context each side", "context is printed but not counted by <code>-c</code>"]
        ]
      }, after: [
        "Exit codes are three-valued: 0 found, 1 nothing found, 2 an error — an unreadable file, a bad regex, a missing argument. `if grep -q ...` treats 2 exactly like 1, so a script that must tell \"no match\" from \"cannot read the file\" has to test for 2 separately."
      ] },

      { h: "awk: fields, patterns and END", code: {
        lines: [
          "awk -F, '{sum += $2} END {print sum}' sales.csv          # 400",
          "awk -F, '{t[$1] += $2} END {for (k in t) print k, t[k]}' sales.csv | sort",
          "# busan 80",
          "# seoul 320",
          "awk -F, 'NR > 1 {print NF, $NF}' sales.csv                # 2 80 / 2 200",
          "",
          "awk 'BEGIN {print gensub(/a/, \"b\", \"g\", \"aaa\")}'\n# awk: line 2: function gensub never defined"
        ]
      }, after: [
        "`-F` sets the separator and `$1` is the first field; `NF` is the field count and `$NF` the last field, which solves the \"unknown number of columns\" case without a loop. The last line is mawk 1.3.4, the awk Debian links to and the one a minimal container has: `gensub`, `asort` and `asorti` are gawk extensions and are simply absent. `printf` is the portable formatter, and `sort` after the loop is needed because awk's array order is unspecified."
      ] },

      { h: "sort, uniq, cut and xargs", table: {
        head: ["Command", "Gives you", "The catch"],
        rows: [
          ["<code>sort -k2 -n nums.txt</code>", "9, 10, 100 by the second field, numerically", "without <code>-n</code> it is lexicographic: 10, 100, 9"],
          ["<code>sort -u</code>", "sorted and de-duplicated", "<code>uniq</code> alone removes only adjacent duplicates: measured, <code>b a b</code> stayed three lines"],
          ["<code>sort file | uniq -c | sort -rn</code>", "counts by frequency", "the second sort is <code>-rn</code> because the count is now the first field"],
          ["<code>cut -d, -f2</code>", "the second comma-separated field", "on <code>1,\"Seoul, KR\"</code> it printed <code>\"Seoul</code>; cut has no idea about quotes"],
          ["<code>find . -name '*.txt' -print0 | xargs -0 cmd</code>", "a null-separated file list", "without it, a path with a space becomes two arguments"],
          ["<code>find . -name '*.log' -mtime +7 -delete</code>", "old logs, deleted", "there is no undo and no prompt; run it with <code>-print</code> first"],
          ["<code>xargs -P4 -n1</code>", "four processes at a time", "output interleaves, and a file-writing command needs unique names"]
        ]
      }, note: "`sort` obeys the locale: `LC_ALL=C sort` is byte order and is the one to use when a script compares against a known checksum or a fixed expected output. `sort -n` also stops at the first non-numeric character, so a value like `12kb` sorts as 12." },

      { h: "Redirection, read left to right", code: {
        lines: [
          "cmd > out.txt 2>&1     # both streams land in out.txt",
          "cmd 2>&1 > out2.txt    # stderr still goes to the terminal",
          "",
          "echo hello | tee copy.txt | wc -c    # 6, and copy.txt holds hello",
          "",
          "cat <<'EOF' > note.txt",
          "$HOME stays literal because the delimiter is quoted",
          "EOF"
        ]
      }, after: [
        "The two redirections differ by order because each is applied as it is read. `> out.txt` points stdout at the file, then `2>&1` points stderr where stdout now points. In the second line stderr is pointed at the terminal first, and stdout is moved afterwards, so the error keeps going to the terminal. `<<'EOF'` quotes the delimiter, which is what makes a here-doc safe in a script that contains a `$`."
      ] },

      { h: "Permissions, as the kernel checks them", table: {
        head: ["Bit", "On a file", "On a directory"],
        rows: [
          ["<code>r</code> (4)", "read the contents", "list the names, so <code>ls</code> works"],
          ["<code>w</code> (2)", "change the contents", "create, rename and delete entries"],
          ["<code>x</code> (1)", "execute it, if it is a program", "traverse it, which is what opening a file by name needs"]
        ]
      }, code: {
        lines: [
          "umask                                                       # 0022",
          "(umask 022; touch f1; mkdir d1; stat -c '%a %n' f1 d1)      # 644 f1 / 755 d1",
          "(umask 077; touch f2; stat -c '%a %n' f2)                   # 600 f2",
          "chmod +x p.sh; stat -c '%a' p.sh                            # 755"
        ]
      }, after: [
        "Measured on a directory owned by the same user: mode 000 made both `ls dperm` and `cat dperm/file` fail with permission denied; mode 444 allowed `ls dperm` and still refused `cat dperm/file`, because listing needs `r` and opening a file needs `x`. That is why 755 is the normal mode for a directory and 644 for a file, and why `chmod -R 644` on a tree takes every program that walks it down with it."
      ], warn: "777 is not a shortcut. It lets every account on the machine rewrite a script that a service or root may later run. A directory several users must write to wants setgid — <code>chmod 2775</code> — so new files inherit the group, not world-write." },

      { h: "The skeleton of a script that fails loudly", code: {
        lines: [
          "#!/usr/bin/env bash",
          "set -euo pipefail",
          "",
          "main() {",
          "  local file=${1:?usage: script FILE}",
          "  [[ -r $file ]] || { echo \"cannot read $file\" >&2; exit 1; }",
          "  while IFS= read -r line; do printf '%s\\n' \"$line\"; done < \"$file\"",
          "}",
          "main \"$@\""
        ]
      }, after: [
        "`-e` exits on a failed command, but not on one that is part of a condition: measured, `set -e; if false; then echo yes; fi; echo still alive` printed `still alive`, and `false || echo handled` printed `handled` and kept going. `-u` turns an unset variable into an error instead of an empty string, `${1:?message}` does the same for an argument, and `-o pipefail` is what lets `-e` see a failure on the left of a pipe."
      ], table: {
        head: ["Expression, with f=/var/log/app.log", "Value", "Note"],
        rows: [
          ["<code>${f##*/}</code>", "app.log", "longest matching prefix removed"],
          ["<code>${f%/*}</code>", "/var/log", "shortest matching suffix removed"],
          ["<code>${f%.log}</code>", "/var/log/app", "the extension, gone"],
          ["<code>${f/log/db}</code>", "/var/db/app.log", "first match replaced; bash and ksh, not POSIX"],
          ["<code>${x:-default}</code>", "default", "when x is unset or empty"],
          ["<code>${x-fallback}</code>", "empty", "only when x is unset"],
          ["<code>arr=(\"a b\" c); printf '%s' \"${arr[@]}\"</code>", "a b c", "quoted <code>[@]</code> keeps one argument per element"]
        ]
      } }
    ],
    faq: [
      { q: "Why is my variable empty after the while loop?", a: "Because the loop ran in a subshell. In cat file | while read ..., the pipeline gives each side its own process, so the counter incremented inside is gone when the loop ends — measured, 0 instead of 2. Redirect the file into the loop (while ... done < file) to keep it in the current shell, or use process substitution (done < <(cat file)), which also keeps the loop in the parent. shopt -s lastpipe fixes it for the last stage of a pipeline only." },
      { q: "What does set -e actually do?", a: "It exits when a command fails, except where the shell is testing the status: a condition of if, while or until, the left side of || or &&, and anything negated with !. It also does not see a failure in the middle of a pipe unless pipefail is set, and a failure inside $(...) depends on the version and context. That is why the skeleton here writes set -euo pipefail and still checks the important commands explicitly." },
      { q: "Why did grep exit with 2?", a: "Because 2 means an error, not a non-match: the file could not be read, the pattern was invalid, or an option was wrong. grep uses 0 for a match, 1 for no match and 2 for a failure, so if grep -q pattern file cannot tell 'the string is absent' from 'the file is missing' — both take the else branch. Test with grep -q ...; rc=$? and compare $rc against 2 when the distinction matters." },
      { q: "Why does sort put 10 before 9?", a: "Because the default is a lexicographic byte comparison, where 1 sorts before 9: measured, sort -k2 gave 10, 100, 9 while sort -k2 -n gave 9, 10, 100. Add -n for numbers, -h for sizes like 1K and 2M, -V for version strings, and LC_ALL=C when you want byte order regardless of the machine's locale." },
      { q: "Why does chmod 644 on a directory break it?", a: "Because a directory needs x to be traversed and 644 has none. Measured: mode 444 let ls list the names and refused cat dperm/file; 000 refused both. Files use 644 (owner writes, everyone reads) and directories 755 (owner writes, everyone enters); an executable script is 755 as well. Setgid, 2775, makes new files in a shared directory inherit its group." }
    ],
    links: [
      { h: "/dev/regex-tester.html", t: "Regex Tester", d: "Write the pattern for `grep -E` or `sed` before the pipeline is long enough to hide which side is wrong." },
      { h: "/dev/diff-checker.html", t: "Diff Checker", d: "Two versions of a script line by line, when the quotes and the pipes look identical and only one runs." },
      { h: "/cheatsheets/shell-quoting-bash-cheatsheet.html", t: "The shell quoting sheet", d: "The other half of the same subject: which quotes expand, which keep bytes, and the one form you can paste back." },
      { h: "/dev-tools/", t: "The developer tools", d: "Eleven client-side tools for the text a pipeline moves: JSON, CSV, regex, diff, Base64." }
    ]
  }
];

module.exports = { PAGES2 };
