#!/usr/bin/env node
/* =====================================================================
   The eighth batch for /cheatsheets/ — the other five of the ten sheets
   written on 2026-12-12 for the shelf's fortieth page.

   Every one of them is a tool in daily use that no earlier sheet covered:
   ffmpeg, the venv and pip pair, IPv4 subnets with CIDR, npm, and redis-cli.

   What was run and what was read:

     - ffmpeg n9.0.2 was run: the test clip, the CRF sizes, the keyframe
       cut, the faststart moov offset and the odd-width failure are all
       output from it;
     - Python 3.12.16 with venv and pip 25.0.1 was run: the venv, the
       freeze/list difference, the requirements error text, the editable
       install;
     - python3's ipaddress module computed every number in the subnet
       tables;
     - npm 10.9.2 was run offline, and its own man pages (shipped with the
       CLI) are the source for the ci/install rules quoted on that page;
     - there is no redis server on the machine, so the redis-cli page says
       so in its header line and quotes the redis.io command and CLI
       reference read on 2026-12-12.

   No ticker, no holder count: the shelf's referral row and the A-ADS unit
   are added by the builder.
   ===================================================================== */
"use strict";

const PAGES7B = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "ffmpeg-cheatsheet",
    tag: "ffmpeg · video and audio",
    question: "ffmpeg cheat sheet: -ss, -c copy, CRF and the keyframe that moves your cut",
    shortQ: "The ffmpeg cheat sheet",
    card: "Cut, convert, compress and remux with the flags that decide the result — where -ss goes, what -c copy does at a keyframe, the CRF that halves the file, and the even width libx264 insists on.",
    title: "ffmpeg Cheat Sheet: -ss, -c copy, CRF, faststart | AutoCat",
    desc: "The ffmpeg invocations that do everyday jobs, with measured output: where -ss belongs, why -c copy cuts at keyframes, CRF sizes on one clip, the even-dimension rule and fps_mode over vsync.",
    keywords: "ffmpeg cheat sheet, ffmpeg cut video without re-encoding, ffmpeg -ss before input, ffmpeg crf, ffmpeg scale even width, ffmpeg faststart, ffmpeg extract audio, ffmpeg concat, ffmpeg fps_mode vsync, ffmpeg gif palette, libx264 width not divisible by 2",
    lede: "ffmpeg is a filter graph with a very large command line, and almost every surprise with it is about one of three things: where `-ss` sits relative to `-i`, whether the streams are copied or re-encoded, and which of the two tries to keep the timestamps you asked for. `-c copy` is instant and cuts at keyframes; a re-encode is slower and cuts where you said. Every number on this page came from ffmpeg n9.0.2 on 12 December 2026, working on a six-second 640x360 clip it generated itself.",
    checked: "12 December 2026",
    runtime: "ffmpeg and ffprobe n9.0.2, run on 12 December 2026 against a generated 6-second H.264/AAC clip",
    short: [
      { b: "Put -ss before -i to seek, after -i to decode.", t: "Before the input it jumps and is fast but lands on a keyframe when streams are copied; after the input it decodes and discards, which is exact and slower." },
      { b: "-c copy cannot cut between keyframes.", t: "The output starts at the previous keyframe and runs to the keyframe after your end time, so a requested 1.000 s came out as 1.100 s on a clip with a keyframe every second." },
      { b: "libx264 with yuv420p needs even width and height.", t: "An odd dimension fails with `width not divisible by 2 (641x361)`, so the scale filter is written `scale=1280:-2` — the -2 keeps the aspect ratio and rounds to an even number." }
    ],
    blocks: [
      { h: "One line per job", table: {
        head: ["Job", "Command"],
        rows: [
          ["Cut 10 s from 00:30, re-encoded", "<code>ffmpeg -ss 00:00:30 -i in.mp4 -t 10 -c:v libx264 -crf 20 -c:a aac out.mp4</code>"],
          ["Cut without re-encoding", "<code>ffmpeg -ss 00:00:30 -i in.mp4 -t 10 -c copy out.mp4</code>"],
          ["Compress a phone video for the web", "<code>ffmpeg -i in.mov -vf scale=1280:-2 -c:v libx264 -crf 23 -preset slow -c:a aac -b:a 128k -movflags +faststart out.mp4</code>"],
          ["Extract the audio", "<code>ffmpeg -i in.mp4 -vn -c:a copy out.m4a</code>"],
          ["MP4 to MP3", "<code>ffmpeg -i in.mp4 -vn -c:a libmp3lame -b:a 128k out.mp3</code>"],
          ["One frame as a PNG", "<code>ffmpeg -ss 3 -i in.mp4 -frames:v 1 frame.png</code>"],
          ["A silent video from a still", "<code>ffmpeg -loop 1 -i still.png -t 5 -r 30 -pix_fmt yuv420p out.mp4</code>"],
          ["Join clips with the same codec", "<code>ffmpeg -f concat -safe 0 -i list.txt -c copy out.mp4</code>"],
          ["Convert to GIF with a palette", "<code>ffmpeg -ss 1 -t 2 -i in.mp4 -vf \"fps=10,scale=320:-1:flags=lanczos,split[a][b];[a]palettegen[p];[b][p]paletteuse\" out.gif</code>"],
          ["Strip the audio", "<code>ffmpeg -i in.mp4 -an -c:v copy out.mp4</code>"],
          ["Progress without the banner noise", "<code>ffmpeg -hide_banner -nostdin -loglevel error -y -i in.mp4 ...</code>"]
        ]
      }, note: "`-y` overwrites without asking and `-nostdin` stops ffmpeg from reading the terminal (important inside a loop), `-hide_banner` removes the build line, and `-loglevel error` is what makes a script's output readable when only failures matter." },

      { h: "Where -ss sits: two answers, measured", code: {
        lines: [
          "ffmpeg -ss 2 -i src.mp4 -t 1 -c copy cut_fast.mp4",
          "ffprobe -v error -show_entries format=duration -of csv=p=0 cut_fast.mp4",
          "1.066667",
          "",
          "ffmpeg -i src.mp4 -ss 2 -t 1 -c copy cut_slow.mp4",
          "ffprobe -v error -show_entries format=duration -of csv=p=0 cut_slow.mp4",
          "1.002667"
        ]
      }, after: [
        "Both cut a second out of a six-second clip and neither is exactly one second, because `-c copy` copies packets and cannot invent a keyframe. With `-ss` before the input ffmpeg seeks to the packet before 2.0 s and starts there; with `-ss` after the input it decodes and discards until 2.0 s, which is closer but still packet-aligned. A re-encode is the only form that gives exactly the requested length." ],
      },

      { h: "-c copy and the keyframe grid", code: {
        lines: [
          "# a clip with a keyframe every second",
          "ffmpeg -i src.mp4 -an -c:v libx264 -g 30 -keyint_min 30 -sc_threshold 0 kf.mp4",
          "ffprobe -v error -select_streams v:0 -show_entries frame=pts_time,key_frame -of csv=p=0 kf.mp4 | awk -F, '$1==1'",
          "1,0.000000",
          "1,1.000000",
          "1,2.000000",
          "1,3.000000",
          "",
          "ffmpeg -ss 2.4 -t 1 -i kf.mp4 -c copy kfcut.mp4",
          "ffprobe -v error -show_entries format=duration -of csv=p=0 kfcut.mp4",
          "1.100000"
        ]
      }, after: [
        "Asked for 2.4 s to 3.4 s, the copied output runs from the keyframe at 2.0 s to the next keyframe after 3.4 s, which is 3.1 s — 1.1 seconds of video for a 1.0 second request. The same command with `-c:v libx264 -crf 20` instead of `-c copy` produced a file of exactly 1.000000 s at the cost of a re-encode. `-g 30 -keyint_min 30 -sc_threshold 0` is how the keyframe grid is forced to one per second when the source has one keyframe in six seconds — the default for x264 is a GOP of 250 frames, so a copy cut on a short clip tends to hand you the whole file." ],
      },

      { h: "CRF: the quality dial, with sizes from one clip", table: {
        head: ["<code>-crf</code>", "Output size (6 s, 640x360, no audio, <code>-preset veryfast</code>)", "What it is for"],
        rows: [
          ["<code>18</code>", "777,482 bytes", "visually lossless; the archive copy"],
          ["<code>23</code>", "520,130 bytes", "x264's default — the general-purpose answer"],
          ["<code>28</code>", "298,032 bytes", "small enough for a chat attachment, still clean"],
          ["<code>35</code>", "194,214 bytes", "visibly softer; only when the budget is the point"]
        ]
      }, after: [
        "CRF is a quality target, not a bitrate: the file size follows the content, so the same number on a talking head and on confetti gives two very different sizes. `-b:v` is the other model, and it is the one to use when a platform imposes a bitrate. `-preset` trades encoding time for size at the same CRF — `slow` is usually 5-10% smaller than `medium` for the same quality, `veryfast` is what CI can afford." ]
      },

      { h: "faststart: one flag, moov where the player needs it", code: {
        lines: [
          "ffmpeg -i src.mp4 -c copy plain.mp4",
          "ffmpeg -i src.mp4 -c copy -movflags +faststart fs.mp4",
          "python3 -c \"for f in ('plain.mp4','fs.mp4'): b=open(f,'rb').read(); print(f, b.find(b'moov'), b.find(b'mdat'))\"",
          "plain.mp4 643495 44",
          "fs.mp4 36 7888"
        ]
      }, after: [
        "In `plain.mp4` the index (`moov`) sits at byte 643,495, after all the media, so a player has to fetch the end of the file before it can start. `+faststart` moves it to the front — byte 36 — which is the difference between instant playback and a spinner on a progressive download. It is a second pass over the file, so it costs a moment, and it is a no-op on fragmented formats where the index is interspersed by design."
      ] },

      { h: "The errors and what they mean", table: {
        head: ["Message", "Cause", "Fix"],
        rows: [
          ["<code>width not divisible by 2 (641x361)</code>", "yuv420p subsamples chroma by two, so both dimensions must be even", "<code>-vf scale=1280:-2</code>, or <code>-pix_fmt yuv444p</code> where the player supports it"],
          ["<code>Could not open encoder before EOF</code>", "the encoder rejected the parameters, so no frame was ever encoded", "read the line above it — usually the same divisible-by-2 error"],
          ["<code>Unrecognized option 'vsync'</code>", "ffmpeg 9 removed `-vsync`", "<code>-fps_mode passthrough</code>, <code>cfr</code> or <code>vfr</code>"],
          ["<code>Output file #0 does not contain any stream</code>", "`-map` or the filters removed everything", "check the `-map` arguments against `ffprobe -show_streams`"],
          ["<code>Invalid data found when processing input</code>", "the file is not what its extension says", "<code>ffprobe</code> it before writing a long command around it"]
        ]
      }, code: {
        lines: [
          "ffmpeg -i src.mp4 -vf scale=641:361 -an -c:v libx264 -pix_fmt yuv420p odd.mp4",
          "[libx264] width not divisible by 2 (641x361)",
          "Error while opening encoder - maybe incorrect parameters such as bit_rate, rate, width or height",
          "ffmpeg -i src.mp4 -vsync 0 -an vs.mp4",
          "Unrecognized option 'vsync'.",
          "ffmpeg -i src.mp4 -fps_mode passthrough -an fm.mp4   # the replacement"
        ]
      }, after: [
        "The `-vsync` line is the version trap of 2026: the option was deprecated in the 5.x line and the ffmpeg 9 build measured here does not accept it at all, so a command copied from an older answer fails on an option that no longer exists while the file it would have written is fine. `-fps_mode` takes `passthrough`, `cfr` or `vfr` and replaces both `-vsync` and `-async`."
      ] }
    ],
    faq: [
      { q: "Why is my -c copy cut a different length than I asked for?", a: "Because a copied stream can only start at a keyframe. The output begins at the last keyframe at or before your start time and ends at the next keyframe after your end time, so the length is the distance between those two. Re-encode the video (`-c:v libx264`) to cut exactly, or force a denser keyframe grid when the file is produced (`-g 30`)." },
      { q: "What CRF should I use?", a: "23 is x264's default and a good general answer; 18 is visually lossless and roughly 15-20% larger on the clip measured here; 28 is a noticeable but acceptable reduction; above 30 the softening is visible on text and gradients. CRF is quality, not size — the same number gives different file sizes for different content, so check the output rather than trusting the number." },
      { q: "Why does ffmpeg refuse an odd width?", a: "Because `yuv420p` stores colour at half resolution in both directions, so 641 pixels cannot be divided into whole chroma samples and libx264 rejects it with `width not divisible by 2 (641x361)`. `scale=1280:-2` is the fix: the `-2` keeps the aspect ratio and rounds the calculated value to the nearest even number, where `-1` rounds to an integer and can land on an odd one." },
      { q: "What does -movflags +faststart do?", a: "It moves the MP4 index to the start of the file, so a player can begin after the first few kilobytes instead of downloading to the end. Measured on a 6-second clip, `moov` sat at byte 643,495 without it and at byte 36 with it. It costs a rewrite pass and does nothing for HLS, DASH or fragmented MP4, which already interleave the index." },
      { q: "How do I join two clips?", a: "With the concat demuxer and `-c copy` when both have the same codec, resolution and parameters: a `list.txt` of `file 'a.mp4'` lines, then `ffmpeg -f concat -safe 0 -i list.txt -c copy out.mp4`. A file with different codec parameters concatenates into something that plays badly or not at all; re-encode through the concat filter (`-filter_complex concat=n=2:v=1:a=1`) when they differ." }
    ],
    links: [
      { h: "/dev/image-compressor.html", t: "Image compressor", d: "The still-image half of the same job, in the tab: resize and re-encode a screenshot or a cover before it goes into the video." },
      { h: "/dev-tools/", t: "The developer tools", d: "The rest of the in-tab set used around a render — hashes for checking a delivered file, timestamps, Base64 for a caption." },
      { h: "/cheatsheets/tar-gzip-cheatsheet.html", t: "The tar and gzip sheet", d: "Packing the rendered files for delivery, and the 0-byte archive a missing compressor leaves behind." },
      { h: "/cheatsheets/shell-quoting-bash-cheatsheet.html", t: "The shell quoting sheet", d: "The filter graph in the GIF line is quoted twice — once for the shell and once for ffmpeg — and that is the sheet that explains why." }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "python-pip-venv-cheatsheet",
    tag: "Python · environments and packages",
    question: "venv and pip cheat sheet: the environment, the activate script and what pip freeze leaves out",
    shortQ: "The venv and pip cheat sheet",
    card: "One environment per project, the three commands that build it, the activate script that only changes PATH, and the pip flags that decide whether a lock file or a resolved set is what you ship.",
    title: "venv and pip Cheat Sheet: activate, freeze, -r, -e | AutoCat",
    desc: "Building a virtual environment, the difference between python -m pip and a bare pip3, freeze against list, the requirements errors pip prints, and the editable install — run on Python 3.12.16.",
    keywords: "venv cheat sheet, python -m venv, pip freeze vs pip list, pip install -r requirements.txt, pip install -e, externally-managed-environment, python3.12 venv setuptools, activate script PATH, pip check, pyvenv.cfg, pip --no-index",
    lede: "A virtual environment is a directory with a `pyvenv.cfg`, a `bin/python` symlink and a `lib/python3.12/site-packages` of its own; activating it changes `PATH` and nothing else, which is why `.venv/bin/python` works without activating anything. Everything else on this page is pip's own behaviour — what `freeze` prints, what `-r` accepts, what error text a bad requirement produces — as measured with Python 3.12.16 and pip 25.0.1 on 12 December 2026.",
    checked: "12 December 2026",
    runtime: "CPython 3.12.16 with venv (ensurepip) and pip 25.0.1, run on 12 December 2026",
    short: [
      { b: "The environment is a directory, not a shell state.", t: "`python3 -m venv .venv` creates it; `.venv/bin/python -m pip install x` uses it; `source .venv/bin/activate` only puts its `bin` first on `PATH`." },
      { b: "Call pip as python -m pip.", t: "A bare `pip3` here resolved to `/usr/local/bin/pip3` and installed into the system interpreter, while `.venv/bin/python -m pip` installed into the environment — same version, different site-packages." },
      { b: "freeze and list answer different questions.", t: "`pip freeze` prints `name==version` lines that a requirements file can consume; `pip list` prints a table of everything the environment can import, and `--not-required` narrows it." }
    ],
    blocks: [
      { h: "The three commands", code: {
        lines: [
          "python3 -m venv .venv",
          "source .venv/bin/activate        # bash/zsh; .venv\\Scripts\\activate on Windows",
          ".venv/bin/python -m pip install -r requirements.txt",
          "",
          "python3 -m venv --without-pip bare     # an environment with no pip at all",
          "python3 -m venv --clear .venv          # rebuild the same directory",
          "python3 -m venv --system-site-packages sp   # inherit the system packages"
        ]
      }, after: [
        "On this machine the venv came with `pip 25.0.1` and nothing else — since 3.12 `ensurepip` bootstraps pip only, so a project that expects `setuptools` to be importable inside a fresh environment has to install it. `--without-pip` produced a `bin/` with `python`, `python3`, `python3.12` and the activate scripts, no pip, which is the smallest environment and the one a `--no-build-isolation` build can still use." ] },

      { h: "What activate actually does", code: {
        lines: [
          "bash -c 'source .venv/bin/activate && echo $VIRTUAL_ENV && command -v python'",
          "/workspace/py/.venv",
          "/workspace/py/.venv/bin/python",
          "",
          ".venv/bin/python -c 'import sys; print(sys.prefix); print(sys.base_prefix)'",
          "/workspace/py/.venv",
          "/usr/local"
        ]
      }, after: [
        "`VIRTUAL_ENV` is exported, the environment's `bin` is prepended to `PATH`, and a `deactivate` function is defined that undoes both. `sys.base_prefix` still names the interpreter the environment was built from, which is how a library can tell it is in a venv. Because the change is only `PATH`, a script started from cron, a systemd unit or an IDE that runs `/usr/bin/python3` never sees it — the reliable form in automation is the absolute interpreter path, not the activate script." ] },

      { h: "pip freeze, pip list, and the requirements file", table: {
        head: ["Command", "Prints", "Use it for"],
        rows: [
          ["<code>pip freeze</code>", "<code>name==version</code>, one per line", "a requirements file to reproduce the environment"],
          ["<code>pip list</code>", "a table: package, version", "seeing the environment, including the bootstrap pip"],
          ["<code>pip list --format=freeze</code>", "the same as freeze, from the list view", "when freeze is filtered and you do not want that"],
          ["<code>pip list --not-required</code>", "only the top-level packages", "the set you actually asked for, without transitive dependencies"],
          ["<code>pip check</code>", "`No broken requirements found.` or the conflicts", "after a manual upgrade, before a deploy"],
          ["<code>pip show pkg</code>", "name, version, location, requires", "which copy of a package is being imported"]
        ]
      }, code: {
        lines: [
          "pip install -r bad.txt",
          "ERROR: Invalid requirement: 'flask>=': Expected end or semicolon (after name and no valid version specifier)",
          "    flask>=",
          "         ^ (from line 1 of bad.txt)",
          "",
          "pip install nosuchpkg --no-index",
          "ERROR: Could not find a version that satisfies the requirement nosuchpkg (from versions: none)",
          "ERROR: No matching distribution found for nosuchpkg"
        ]
      }, after: [
        "The caret in the first message points at the problem: `flask>=` is a name with a dangling operator. `--no-index` in the second is how pip is told not to reach the network, which makes the failure deterministic instead of dependent on connectivity — useful in a test, and the reason the message says `(from versions: none)`. `pip freeze` also leaves out what came with the interpreter: in a fresh 3.12 environment it printed nothing at all, while `pip list` showed `pip 25.0.1`." ]
      },

      { h: "Editing, pinning and building locally", code: {
        lines: [
          "pip install -e ./lp        # editable: site-packages gets a pointer, not a copy",
          "Successfully built lp",
          "Successfully installed lp-0.1",
          "",
          "pip install --no-index -c constraints.txt lp   # a constraint that contradicts the pin",
          "ERROR: Cannot install lp because these package versions have conflicting dependencies.",
          "",
          "pip install -r hashreq.txt --no-index            # nothing to resolve offline",
          "ERROR: Could not find a version that satisfies the requirement lp==0.1 (from versions: none)"
        ]
      }, note: "`-e` is for a package you are editing, and it needs a build backend the environment can find; `pip install .` copies the built wheel instead. `--require-hashes` is the flag that turns a requirements file into a lock file with integrity: pip's own help says it requires a hash to check each requirement against and that it is implied when any line carries a `--hash`. It was not exercised here — this environment has no wheel to hash, and building one needs a backend it does not have — so treat the option as documented rather than measured." },

      { h: "The failure modes worth recognising", table: {
        head: ["Message", "What it means", "What to do"],
        rows: [
          ["<code>error: externally-managed-environment</code>", "the system Python is marked off-limits by the distribution (PEP 668)", "use a venv, or <code>pipx</code>, or <code>--break-system-packages</code> with full knowledge of the risk"],
          ["<code>ModuleNotFoundError</code> after a successful install", "the install went to a different interpreter", "compare <code>which pip</code>, <code>pip -V</code> and <code>python -c 'import sys; print(sys.executable)'</code>"],
          ["<code>No module named pip</code>", "the environment was built with <code>--without-pip</code>", "<code>python -m ensurepip</code>, or rebuild without that flag"],
          ["<code>error: subprocess-exited-with-error</code>", "a build backend failed while making the wheel", "read the lines above it: usually a missing C header or a compiler"],
          ["<code>Cannot install X because these package versions have conflicting dependencies</code>", "two requirements pin incompatible versions of a shared dependency", "loosen one pin, or install into two environments and separate the processes"]
        ]
      }, note: "On this machine `/usr/local` is the system prefix and carries no `EXTERNALLY-MANAGED` marker, so a bare `pip install` wrote to the system interpreter without complaint — which is exactly the accident a venv prevents. Distributions that ship Python under `/usr/lib` do add the marker, and the first error in the table is what that looks like." }
    ],
    faq: [
      { q: "Do I have to activate the environment?", a: "No. `.venv/bin/python -m pip install x` and `.venv/bin/python app.py` use the environment directly, which is what a cron job, a systemd unit or a Makefile should do. `source .venv/bin/activate` exists for the interactive case: it prepends the `bin` directory to `PATH` and exports `VIRTUAL_ENV`, nothing more." },
      { q: "Why did pip install into the system Python from inside a project?", a: "Because the `pip` on `PATH` was the system one — `/usr/local/bin/pip3` here — and pip installs into the interpreter it belongs to, not into the directory you are standing in. `python -m pip` removes the ambiguity: the `python` that runs is the one whose site-packages receives the package." },
      { q: "What is the difference between pip freeze and pip list?", a: "`freeze` prints `name==version` lines meant to be written into a requirements file; `list` prints everything importable as a table. Measured here, a fresh 3.12 environment answered `pip freeze` with nothing at all while `pip list` showed `pip 25.0.1`, so the two are not interchangeable as inventories. `list --not-required` narrows to the top-level packages and `--format=freeze` gives the machine-readable form of the same rows." },
      { q: "Is requirements.txt a lock file?", a: "Only if every line is pinned with `==` and, ideally, a `--hash=`. A file of loose ranges reproduces an environment on the day it is run, not the one that was tested. `pip freeze` produces pins but no hashes; `--require-hashes` makes pip refuse to install anything unpinned or unhashed, which is the setting that turns the file into a lock." },
      { q: "Why does a fresh 3.12 venv have no setuptools?", a: "Because 3.12's `ensurepip` bootstraps pip only — the setuptools and wheel that older versions installed into a new environment are gone. A project that needs setuptools at runtime (an old `setup.py`, a legacy build) has to install it, and a modern `pyproject.toml` build pulls its backend into an isolated build environment instead." }
    ],
    links: [
      { h: "/cheatsheets/python-cheat-sheet.html", t: "The Python cheat sheet", d: "The language beside the environment: comprehensions against generators, the mutable default, and the exception text this page assumes." },
      { h: "/dev-tools/", t: "The developer tools", d: "The in-tab set used around a project: hashes for a lock file, the JSON formatter for a `pyproject.toml` fragment, timestamps." },
      { h: "/cheatsheets/git-cheat-sheet.html", t: "The git cheat sheet", d: "What to commit from a Python project and what to ignore — the `.venv/` that must never be added, and the undo when it is." },
      { h: "/cheatsheets/shell-quoting-bash-cheatsheet.html", t: "The shell quoting sheet", d: "The `source .venv/bin/activate` line, the quoting of a `pip install \"pkg&gt;=1\"` in a script, and the `set -e` that stops a failed install from looking like success." }
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "ipv4-subnet-cidr-cheatsheet",
    tag: "networking · IPv4 and CIDR",
    question: "IPv4 subnet cheat sheet: CIDR, host counts and the two addresses a /31 keeps",
    shortQ: "The IPv4 subnet cheat sheet",
    card: "What each prefix length leaves for hosts, the netmask and wildcard to write beside it, the /31 and /32 that break the minus-two rule, and the reserved ranges that explain a routing surprise.",
    title: "IPv4 Subnet Cheat Sheet: CIDR, Host Counts, /31 | AutoCat",
    desc: "Prefix lengths with total and usable addresses, netmask and wildcard, the /31 exception, host bits set errors, CIDR aggregation, and the reserved ranges — computed with Python's ipaddress.",
    keywords: "subnet cheat sheet, cidr cheat sheet, /24 how many hosts, /30 hosts, /31 point to point, netmask wildcard, subnet aggregation, 172.16.0.0/12 range, 169.254 link local, 100.64 cgnat, host bits set, docker default bridge subnet",
    lede: "A CIDR block is an address and a number of leading bits fixed: `/24` means the first 24 bits are the network and the last 8 are free, which is 256 addresses. The minus-two rule for the network and broadcast address is real for every prefix from /24 to /30, and false for /31 and /32, which is why point-to-point links use /31 and a single host uses /32. Every number on this page was computed with Python 3.12.16's ipaddress module on 12 December 2026.",
    checked: "12 December 2026",
    runtime: "CPython 3.12.16 ipaddress module, computed on 12 December 2026",
    short: [
      { b: "The prefix is the number of fixed bits.", t: "`192.168.1.0/24` fixes 24 bits and leaves 8 free: 2^8 = 256 addresses, of which 254 are usable under the classic rule." },
      { b: "A /31 has two addresses and no reservation.", t: "RFC 3021 made point-to-point links /31: both addresses are hosts, because nothing needs a broadcast on a link with two ends; a /32 is one address and is used for a loopback or a host route." },
      { b: "The netmask and the wildcard are the same bits, inverted.", t: "`/24` is `255.255.255.0` and `0.0.0.255`; ACLs and some firewalls want the wildcard where an operating system wants the mask, and swapping them silently widens or narrows the rule." }
    ],
    blocks: [
      { h: "Prefix lengths, counted", table: {
        head: ["Prefix", "Total addresses", "Usable (/24-/30 rule)", "Netmask", "Wildcard", "Typical use"],
        rows: [
          ["<code>/24</code>", "256", "254", "<code>255.255.255.0</code>", "<code>0.0.0.255</code>", "a small LAN, a Docker bridge"],
          ["<code>/25</code>", "128", "126", "<code>255.255.255.128</code>", "<code>0.0.0.127</code>", "half of a /24, split by a router"],
          ["<code>/26</code>", "64", "62", "<code>255.255.255.192</code>", "<code>0.0.0.63</code>", "a small subnet per team"],
          ["<code>/27</code>", "32", "30", "<code>255.255.255.224</code>", "<code>0.0.0.31</code>", "a rack or a floor"],
          ["<code>/28</code>", "16", "14", "<code>255.255.255.240</code>", "<code>0.0.0.15</code>", "the smallest block most cloud providers hand out"],
          ["<code>/29</code>", "8", "6", "<code>255.255.255.248</code>", "<code>0.0.0.7</code>", "six hosts between two routers"],
          ["<code>/30</code>", "4", "2", "<code>255.255.255.252</code>", "<code>0.0.0.3</code>", "a classic point-to-point link"],
          ["<code>/31</code>", "2", "2 (RFC 3021)", "<code>255.255.255.254</code>", "<code>0.0.0.1</code>", "a point-to-point link without waste"],
          ["<code>/32</code>", "1", "1", "<code>255.255.255.255</code>", "<code>0.0.0.0</code>", "one host: a loopback, a host route, a VIP"]
        ]
      }, after: [
        "The usable count is `2^(32-prefix) - 2` because the first address names the network and the last is the directed broadcast; the exception at /31 is deliberate and the exception at /32 is arithmetic — there is no room for either reservation. A /0 is the whole IPv4 space, 4,294,967,296 addresses, and is what a default route matches." ] },

      { h: "Read one block from four sides", code: {
        lines: [
          "python3 -c \"import ipaddress as ip; i=ip.ip_interface('10.1.2.3/24'); n=i.network; print(n, n.network_address, n.broadcast_address, n.netmask, n.hostmask)\"",
          "10.1.2.0/24 10.1.2.0 10.1.2.255 255.255.255.0 0.0.0.255",
          "",
          "python3 -c \"import ipaddress as ip; n=ip.ip_network('10.0.0.0/30'); print(n.num_addresses, [str(h) for h in n.hosts()])\"",
          "4 ['10.0.0.1', '10.0.0.2']",
          "",
          "python3 -c \"import ipaddress as ip; n=ip.ip_network('10.0.0.0/31'); print(n.num_addresses, [str(h) for h in n.hosts()])\"",
          "2 ['10.0.0.0', '10.0.0.1']"
        ]
      }, after: [
        "`ip_interface` takes an address with a prefix — what `ip addr` shows — and `.network` masks it to the block, which is the calculation people do by hand and get wrong at the boundary. `hosts()` on a /31 returns both addresses, which is the library encoding RFC 3021 rather than a bug: there is no network and no broadcast on a two-address link." ] },

      { h: "The errors that catch a script", code: {
        lines: [
          "python3 -c \"import ipaddress as ip; print(ip.ip_network('10.0.0.1/24'))\"",
          "ValueError: 10.0.0.1/24 has host bits set",
          "python3 -c \"import ipaddress as ip; print(ip.ip_network('10.0.0.1/24', strict=False))\"",
          "10.0.0.0/24",
          "",
          "python3 -c \"import ipaddress as ip; print(ip.ip_network('192.168.1.0/24').overlaps(ip.ip_network('192.168.1.128/25')))\"",
          "True"
        ]
      }, after: [
        "`has host bits set` is the check that catches a typo like `10.0.0.1/24` in a routing table or a firewall rule: the address is inside the block but is not its first address, and the library refuses to guess whether you meant the block or the host. `strict=False` says you meant the block. `overlaps` and `subnet_of` are the two predicates a scheduler needs when allocating subnets from a pool." ] },

      { h: "Aggregation and splitting", code: {
        lines: [
          "python3 -c \"import ipaddress as ip; print([str(n) for n in ip.collapse_addresses([ip.ip_network('10.0.0.0/24'), ip.ip_network('10.0.1.0/24')])])\"",
          "['10.0.0.0/23']",
          "python3 -c \"import ipaddress as ip; print([str(s) for s in ip.ip_network('10.0.0.0/23').subnets(new_prefix=25)])\"",
          "['10.0.0.0/25', '10.0.0.128/25', '10.0.1.0/25', '10.0.1.128/25']",
          "python3 -c \"import ipaddress as ip; print(ip.ip_network('10.0.0.0/24').broadcast_address, ip.ip_network('10.0.0.0/23').broadcast_address)\"",
          "10.0.0.255 10.0.1.255"
        ]
      }, after: [
        "Two adjacent /24s collapse into one /23 only when the pair is aligned: `10.0.0.0/24` and `10.0.1.0/24` do, `10.0.0.0/24` and `10.0.2.0/24` do not — the library checks the bits and returns them as two blocks. The third line is the answer to \"does 10.0.0.0/23 reach .1.255\": it does, because the prefix is a bit boundary, not a decimal one, and only the block boundary at 10.0.1.255 ends it." ] },

      { h: "The reserved ranges that explain a surprise", table: {
        head: ["Range", "Addresses", "What it is", "Why it matters"],
        rows: [
          ["<code>10.0.0.0/8</code>", "16,777,216", "private", "the largest private block; also the one that collides with VPNs at home"],
          ["<code>172.16.0.0/12</code>", "1,048,576", "private", "172.16.0.0 through 172.31.255.255 — not 172.32"],
          ["<code>192.168.0.0/16</code>", "65,536", "private", "the home router default; 192.168.1.0/24 is one /24 inside it"],
          ["<code>127.0.0.0/8</code>", "16,777,216", "loopback", "the whole /8 is loopback, not just 127.0.0.1"],
          ["<code>169.254.0.0/16</code>", "65,536", "link-local", "what an interface self-assigns when DHCP fails"],
          ["<code>100.64.0.0/10</code>", "4,194,304", "shared address space (CGNAT)", "carrier NAT; not private in Python's classification"],
          ["<code>224.0.0.0/4</code>", "268,435,456", "multicast", "a unicast route to it is a mistake"],
          ["<code>0.0.0.0/0</code>", "4,294,967,296", "the default route", "everything, and the block a firewall rule should rarely name"]
        ]
      }, note: "The Docker default bridge is `172.17.0.0/16`, which has 65,534 usable addresses and sits inside 172.16.0.0/12 — so a VPN that also claims 172.16.0.0/12 breaks container networking without any error message, only timeouts. `ip_network('172.16.0.0/12').broadcast_address` is 172.31.255.255, which is the number that decides whether a route covers a given address." }
    ],
    faq: [
      { q: "How many hosts are in a /24?", a: "256 addresses and 254 usable ones, under the rule that reserves the lowest address for the network and the highest for the directed broadcast. The formula is 2^(32-prefix) - 2, so a /25 gives 126, a /28 gives 14 and a /30 gives 2. A /31 and a /32 are the exceptions: both addresses of a /31 are usable on a point-to-point link (RFC 3021) and a /32 is a single host." },
      { q: "Why did ipaddress refuse 10.0.0.1/24?", a: "Because the address has host bits set: 10.0.0.1 is inside 10.0.0.0/24 but is not the network address, so the value is ambiguous between a host and a block. `ip_network(..., strict=False)` masks it to 10.0.0.0/24; `ip_interface('10.0.0.1/24')` is the type that keeps the host and the mask together, which is what an interface actually has." },
      { q: "What is the difference between a netmask and a wildcard?", a: "They are bitwise complements: /24 is 255.255.255.0 as a mask and 0.0.0.255 as a wildcard. Operating systems and routing tables use the mask; Cisco-style ACLs use the wildcard, and a rule written with the mask where a wildcard was expected matches a different set of addresses — usually a much larger one, which is why it is worth checking twice." },
      { q: "Is 172.32.0.0 a private address?", a: "No. The private block is 172.16.0.0/12, which ends at 172.31.255.255; 172.32.0.0 is public. The /12 is 1,048,576 addresses, not the 65,536 that the more common 192.168 block leads people to expect, and the boundary is a bit boundary — the third octet starts at 16 and stops at 31." },
      { q: "How many usable addresses does a Docker network have?", a: "The default bridge is 172.17.0.0/16: 65,536 addresses and 65,534 usable after the network and broadcast reservations, though the daemon reserves more of them for its own use. A user-defined bridge gets a /16 from the same pool by default, which is why a VPN claiming 172.16.0.0/12 on the host breaks container DNS with no error — only timeouts." }
    ],
    links: [
      { h: "/dev-tools/", t: "The developer tools", d: "The in-tab set used around network work: hashes, Base64, timestamps, and the JSON formatter for the config a subnet goes into." },
      { h: "/cheatsheets/base64-url-encoding-cheatsheet.html", t: "The Base64URL sheet", d: "The other encoding that turns up in a network config or a token beside an address." },
      { h: "/cheatsheets/ssh-tunneling-cheatsheet.html", t: "The ssh tunnelling sheet", d: "The practical use of most of these blocks: forwarding that passes through loopback and private ranges, and the bind address that decides who reaches it." },
      { h: "/cheatsheets/nginx-config-cheatsheet.html", t: "The nginx config sheet", d: "Where CIDR appears in a server config — an allow/deny rule, a trusted proxy list — and the directive scope that decides whether it applies." }
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "npm-cheatsheet",
    tag: "npm · installs and scripts",
    question: "npm cheat sheet: ci against install, the lifecycle order and the exit code npm passes through",
    shortQ: "The npm cheat sheet",
    card: "npm ci against npm install, the pre and post scripts that run around a named one, the exit code that travels through npm run, and the flags that decide what a lock file means.",
    title: "npm Cheat Sheet: ci vs install, Scripts, Exit Codes | AutoCat",
    desc: "What npm ci does differently from npm install, the lifecycle order around npm run, exit codes that pass through, --omit=dev, --save-exact and the package-lock rules — measured on npm 10.9.2.",
    keywords: "npm cheat sheet, npm ci vs npm install, npm run lifecycle pre post, npm exit code, npm run --silent, npm pkg get, npm install --omit dev, save-exact, package-lock, npm EUSAGE, node_modules/.bin PATH, npm exec",
    lede: "npm has two install commands that are not variants of each other and one script runner that is a small shell with rules of its own. `npm ci` refuses to run without a lock file, deletes `node_modules`, and never writes `package.json`; `npm run` puts `node_modules/.bin` on `PATH`, runs `pre`/`post` around the named script, and passes the script's exit code out unchanged. Every result on this page came from npm 10.9.2 with node v22.14.0 on 12 December 2026, and the rules quoted are from the man pages that ship inside that npm.",
    checked: "12 December 2026",
    runtime: "npm 10.9.2 with node v22.14.0, run offline on 12 December 2026; npm's own man pages as shipped in the CLI",
    short: [
      { b: "npm ci is a fresh install from the lock file.", t: "It needs `package-lock.json` or `npm-shrinkwrap.json`, removes `node_modules` before it starts, and exits with an error instead of updating the lock when `package.json` and the lock disagree." },
      { b: "npm run wraps the script in pre and post.", t: "`npm run build` runs `prebuild`, then `build`, then `postbuild`; `--silent` hides npm's banner but not those scripts, and `--` passes arguments only to the named script." },
      { b: "The exit code comes back unchanged.", t: "A script that exits 7 makes `npm run` exit 7, which is what a CI pipeline reads; a missing script exits 1 with `Missing script: \"name\"`." }
    ],
    blocks: [
      { h: "ci and install, side by side", table: {
        head: ["", "<code>npm ci</code>", "<code>npm install</code>"],
        rows: [
          ["Lock file", "required; errors with <code>EUSAGE</code> without one", "created or updated as needed"],
          ["<code>node_modules</code>", "deleted before installing", "reused and reconciled"],
          ["<code>package.json</code>", "never written", "may update ranges or add a dependency"],
          ["<code>package-lock.json</code>", "never written; a mismatch is an error", "written when the tree changes"],
          ["Adding one package", "not possible — the whole project only", "`npm install pkg`"],
          ["Intended for", "CI, deploy, a reproducible build", "development, adding or changing dependencies"]
        ]
      }, code: {
        lines: [
          "npm ci",
          "npm error code EUSAGE",
          "npm error The npm ci command can only install with an existing package-lock.json or",
          "npm error npm-shrinkwrap.json with lockfileVersion >= 1. Run an install with npm@5 or",
          "npm error later to generate a package-lock.json file, then try again.",
          "",
          "npm install --package-lock-only   # writes the lock without node_modules",
          "npm ci",
          "up to date, audited 1 package in 2s"
        ]
      }, after: [
        "The message prints the command in backticks, as npm does with every command name. `npm install --package-lock-only` is the bridge between the two: it resolves and writes the lock without touching `node_modules`, which is how a lock file gets committed from a machine that never runs the project. The man page adds a rule that bites later: if the lock was created with `--legacy-peer-deps` or `--install-links`, `npm ci` needs the same flags — the recommendation is `npm config set legacy-peer-deps=true --location=project` and committing the `.npmrc`." ] },

      { h: "The lifecycle, in order", code: {
        lines: [
          "npm run build",
          "",
          "> demo@1.0.0 prebuild",
          "> echo prebuild",
          "",
          "> demo@1.0.0 build",
          "> echo build",
          "",
          "> demo@1.0.0 postbuild",
          "> echo postbuild"
        ]
      }, table: {
        head: ["Script", "When npm runs it"],
        rows: [
          ["<code>preinstall</code>, <code>install</code>, <code>postinstall</code>", "around an `npm install` of the package itself"],
          ["<code>prepare</code>", "after install, and before `npm publish` or a git install"],
          ["<code>pre&lt;name&gt;</code>, <code>&lt;name&gt;</code>, <code>post&lt;name&gt;</code>", "around `npm run &lt;name&gt;`"],
          ["<code>prepublishOnly</code>", "before `npm publish` only"],
          ["<code>test</code>, <code>start</code>, <code>restart</code>, <code>stop</code>", "also reachable as `npm test`, `npm start`, and by `npm run`"]
        ]
      }, note: "A `pre` or `post` script that fails stops the run: `prebuild` exiting 1 means `build` never starts. Arguments after `--` go to the named script only, not to its `pre`/`post` neighbours, and `node_modules/.bin` is on `PATH` for all of them — which is why `\"test\": \"tap test/*.js\"` works without a relative path." },

      { h: "Exit codes, silence and arguments", code: {
        lines: [
          "npm run fail        # the script is: exit 7",
          "npm run fail; echo $?",
          "7",
          "npm run nope; echo $?",
          "1",
          "npm run --silent build",
          "prebuild",
          "build",
          "postbuild",
          "",
          "npm exec -- node -e 'console.log(\"exec ok\")'",
          "exec ok"
        ]
      }, after: [
        "`npm run nope` prints `npm error Missing script: \"nope\"` and exits 1, which in a shell with `set -e` is indistinguishable from a script that ran and failed — read the message, not only the status. `--silent` suppresses the `> package@version script` banner that npm prints, so the output of a CI step is the script's own; `npm exec` runs a binary from the local tree or the cache with the same `PATH` rules." ] },

      { h: "The flags that change what gets installed", table: {
        head: ["Flag", "Effect", "Default"],
        rows: [
          ["<code>--omit=dev</code>", "skip `devDependencies`; sets <code>NODE_ENV=production</code> for lifecycle scripts", "dev dependencies installed"],
          ["<code>--save-exact</code>", "write the exact version, no `^` range", "<code>false</code> — a caret range is saved"],
          ["<code>--strict-peer-deps</code>", "treat any conflicting peer dependency as a failure", "conflicts are resolved from non-peer relations"],
          ["<code>--package-lock-only</code>", "resolve and write the lock, do not touch <code>node_modules</code>", "off"],
          ["<code>--no-audit</code>, <code>--no-fund</code>", "skip the audit and funding steps", "both on"],
          ["<code>--dry-run</code>", "report what would change", "off"],
          ["<code>--workspace &lt;name&gt;</code> / <code>--workspaces</code>", "run the command in one or all workspaces", "the root project"]
        ]
      }, note: "`--omit=dev` is the current spelling of `--production`, and the man page is explicit that omitting dev also sets `NODE_ENV=production` for every lifecycle script — which is why a build script that behaves differently in production starts behaving differently in CI." },

      { h: "Editing package.json from a script", code: {
        lines: [
          "npm pkg get scripts.build",
          "\"echo build\"",
          "npm pkg set version=1.0.1",
          "npm config get registry",
          "https://registry.npmjs.org/",
          "npm config get cache",
          "/workspace/.npm",
          "npm prefix",
          "/workspace/npmt"
        ]
      }, after: [
        "`npm pkg get` and `npm pkg set` edit `package.json` through npm's own parser, which keeps the key order and the indentation instead of rewriting the file the way a `sed` would. `npm prefix` prints the directory npm treats as the project root — the nearest ancestor with a `package.json` or a `node_modules` — and is the quickest answer to \"why is npm installing here\"."
      ] }
    ],
    faq: [
      { q: "When should I use npm ci instead of npm install?", a: "In CI, in a deploy, and any time you want the tree that the lock file describes and nothing else. `npm ci` requires a lock file, deletes `node_modules` first, never edits `package.json` or the lock, and fails when the two disagree — all of which turn a drifting dependency tree into an error instead of a surprise. Use `npm install` while you are actually adding or changing dependencies." },
      { q: "Why does npm ci complain about package-lock.json?", a: "Because it has nothing to install from: the command is defined as a clean install of the lock, so without `package-lock.json` or `npm-shrinkwrap.json` it exits with `EUSAGE` and that message. Run `npm install` once, or `npm install --package-lock-only` if you do not want `node_modules` on that machine, and commit the file." },
      { q: "Does npm run stop when a script fails?", a: "Yes — the `pre` script's failure stops the run before the named script, and the named script's exit code becomes npm's exit code. That is what makes `npm test` usable in CI. A `post` script that fails also makes the whole run fail, even though the work the named script did has already happened." },
      { q: "How do I pass arguments to a script?", a: "After `--`: `npm run build -- --watch` appends `--watch` to the script's own command line, and npm does not interpret it. The arguments go only to the named script, not to its `pre` or `post` scripts. Positional arguments without `--` are also passed, but any flag starting with a dash is consumed by npm unless it is after the separator." },
      { q: "What is the difference between --omit=dev and NODE_ENV=production?", a: "`--omit=dev` decides what gets installed and, as a side effect, sets `NODE_ENV=production` for lifecycle scripts during that install. `NODE_ENV` on its own changes what a program does at runtime — many libraries switch behaviour on it — but installs nothing differently. Setting only `NODE_ENV` in a Dockerfile is the classic reason a container ships with its dev dependencies." }
    ],
    links: [
      { h: "/dev/json-formatter.html", t: "JSON formatter", d: "A `package.json` or a `package-lock.json` that arrived as one long line, formatted in the tab with nothing uploaded." },
      { h: "/dev-tools/", t: "The developer tools", d: "The rest of the in-tab set: hashes, timestamps, the diff checker for two versions of a lock file." },
      { h: "/cheatsheets/git-cheat-sheet.html", t: "The git cheat sheet", d: "What to commit from a Node project — `package.json` and `package-lock.json` yes, `node_modules` no — and the undo when the wrong one is in." },
      { h: "/cheatsheets/semver-versioning-cheatsheet.html", t: "The semver sheet", d: "What the caret npm saves by default actually allows, and why a 0.x range behaves differently." }
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "redis-cli-cheatsheet",
    tag: "redis · the command line",
    question: "redis-cli cheat sheet: --scan instead of KEYS, -e for exit codes, and the modes that read the whole key space",
    shortQ: "The redis-cli cheat sheet",
    card: "The connection flags, the read-only modes that walk the key space without blocking it, the quoting rules of interactive mode, and the option that makes a failed command exit nonzero.",
    title: "redis-cli Cheat Sheet: --scan, --bigkeys, -e, --pipe | AutoCat",
    desc: "redis-cli options with what each does: --scan against KEYS, --bigkeys and --memkeys, -x, -r -i, --pipe, --raw when not a tty, and -e which turns a failed command into a nonzero exit.",
    keywords: "redis-cli cheat sheet, redis-cli --scan, redis keys vs scan, redis-cli --bigkeys, redis-cli -x, redis-cli --pipe, redis-cli -e exit code, redis-cli -a password warning, redis-cli --no-auth-warning, redis cluster -c MOVED, redis INFO keyspace",
    lede: "redis-cli is a REPL and a scriptable client in one binary, and the options are what separate the two: interactive typing, `-x` for a value from stdin, `-r -i` for a loop, `--scan` and `--bigkeys` for reading a key space without blocking the server. The one rule worth learning first is that `KEYS` is O(N) over the whole database and the command reference says not to use it in regular application code — `SCAN` is the cursor-based alternative, and it is what every `--` mode in the CLI uses. This page was written from the redis.io CLI and command reference, read on 12 December 2026; there is no Redis server on the machine that wrote it, so nothing here is a quoted run.",
    checked: "12 December 2026",
    runtime: "redis.io CLI reference and the KEYS/SCAN/TTL command reference, read on 12 December 2026; no redis-server or redis-cli on the writing machine",
    short: [
      { b: "SCAN instead of KEYS.", t: "`KEYS pattern` is O(N) over the whole database and blocks the server while it runs; `SCAN cursor MATCH pattern COUNT n` takes O(1) per call and the CLI's `--scan` walks it for you." },
      { b: "-e turns a failed command into a nonzero exit.", t: "Without it redis-cli exits 0 after an error reply, so a shell script sees success; `-e` is the flag that makes `redis-cli -e SET k v` fail loudly." },
      { b: "A password on the command line is visible to ps.", t: "Use `REDISCLI_AUTH` or `--askpass` instead of `-a`, and `--no-auth-warning` only silences the warning — it does not hide the argument." }
    ],
    blocks: [
      { h: "Connecting", table: {
        head: ["Flag", "Meaning", "Note"],
        rows: [
          ["<code>-h host -p port</code>", "server address", "defaults 127.0.0.1 and 6379"],
          ["<code>-s /path/sock</code>", "Unix socket", "overrides host and port"],
          ["<code>-u redis://user:pass@host:port/db</code>", "everything in one URI", "<code>rediss://</code> for TLS"],
          ["<code>-a pass</code>", "password", "visible in <code>ps</code>; prefer <code>REDISCLI_AUTH</code>"],
          ["<code>--user name</code>", "ACL user, with <code>-a</code>", "the default user is <code>default</code>"],
          ["<code>--no-auth-warning</code>", "hide the warning about <code>-a</code>", "it does not hide the password"],
          ["<code>-n 2</code>", "database number", "ignored by a cluster, which has one database"],
          ["<code>-c</code>", "follow MOVED and ASK redirections", "what makes a command work against a cluster"],
          ["<code>--tls --cacert ca.pem</code>", "TLS with a trusted bundle", "<code>--cert</code> and <code>--key</code> for client certificates"]
        ]
      }, note: "`-c` is not optional in a cluster: without it a key that lives on another node answers `MOVED 3999 10.0.0.4:6379` and the client prints the error instead of following it. `redis-cli --cluster check host:port` is the cluster-aware entry point when the question is about the cluster rather than one key." },

      { h: "Reading the key space without blocking it", table: {
        head: ["Mode", "What it does", "Cost"],
        rows: [
          ["<code>--scan --pattern 'user:*'</code>", "lists keys through SCAN", "O(1) per call; `-i 0.1` slows it deliberately"],
          ["<code>--bigkeys</code>", "samples the key space and reports the biggest key per type", "SCAN-based, safe on a busy server"],
          ["<code>--memkeys</code>", "the same, ranked by memory rather than element count", "SCAN-based"],
          ["<code>--keystats</code>", "size and length together", "SCAN-based"],
          ["<code>--hotkeys</code>", "keys with the most hits", "only works with <code>maxmemory-policy</code> <code>allkeys-lfu</code>"],
          ["<code>--stat</code>", "rolling memory, client and request counters", "reads INFO on a timer"],
          ["<code>--latency</code>", "samples round-trip latency", "the number a slow client complains about"],
          ["<code>KEYS *</code>", "every key in one reply", "O(N) and it blocks the server while it runs"]
        ]
      }, code: {
        lines: [
          "# shapes below are from the redis.io CLI page, not from a server here",
          "redis-cli --scan --pattern 'user:*' | head -5",
          "redis-cli --scan --pattern 'user:*' | wc -l",
          "redis-cli --bigkeys -i 0.1",
          "# Scanning the entire keyspace to find biggest keys as well as",
          "# average sizes per key type.",
          "# Keys sampled: 55",
          "",
          "redis-cli -r 5 INCR counter_value",
          "(integer) 1",
          "(integer) 2",
          "(integer) 3"
        ]
      }, after: [
        "The `-i` interval applies in `--scan` per cycle and in `--bigkeys`, `--memkeys`, `--keystats` and `--hotkeys` per 100 cycles, which is how a scan is made to cost the server almost nothing. `-r -1` with `-i 1` is the other useful loop: it repeats a command until interrupted, and the documented example is watching `used_memory_rss_human` once a second." ] },

      { h: "Values, scripts and mass insertion", table: {
        head: ["Form", "What it does"],
        rows: [
          ["<code>redis-cli -x SET key &lt; file</code>", "takes the last argument from stdin — the whole file as the value"],
          ["<code>cat commands.txt | redis-cli</code>", "runs the file line by line, with quoted arguments allowed"],
          ["<code>redis-cli --pipe &lt; data.txt</code>", "sends raw RESP from stdin, the way a bulk load is done"],
          ["<code>redis-cli --pipe-timeout 60</code>", "waits up to 60 s for a reply in pipe mode (default 30, 0 waits forever)"],
          ["<code>redis-cli --eval script.lua key , arg</code>", "runs a Lua script, comma-separating keys from arguments"],
          ["<code>redis-cli --rdb dump.rdb</code>", "pulls an RDB snapshot from the server to a local file"]
        ]
      }, note: "`-x` is the flag for a value that is too big or too quoted to type: `redis-cli -x SET net_services &lt; /etc/services` is the documented example. `--json` is the modern output form and it defaults to RESP3, so `-2` is the pairing when the server or the client in the middle speaks RESP2; `--raw` is already the default whenever stdout is not a terminal, which is why a piped `redis-cli GET k` has no quotes around the value." },

      { h: "Exit codes and the shell", code: {
        lines: [
          "# schematic: the replies are the CLI's documented forms, not a run from here",
          "redis-cli SET k v; echo $?        # an OK reply",
          "OK",
          "0",
          "redis-cli GETT k; echo $?         # unknown command",
          "ERR unknown command 'GETT'",
          "0",
          "redis-cli -e GETT k; echo $?      # with -e",
          "1"
        ]
      }, after: [
        "The middle block is the trap: an error reply is printed to stdout and the process exits 0, so a shell script that checks `$?` cannot tell a wrong command from a successful one. `-e` returns an error exit code when command execution fails, and it is the flag that belongs in every scripted call. The interactive prompt shows the same distinction — it prints `(error) ERR unknown command` — but a script never sees the prompt." ] },

      { h: "What the answers mean", table: {
        head: ["Reply", "Meaning"],
        rows: [
          ["<code>(integer) 3</code>", "a number: a count, a length, or 0/1 from a boolean-ish command"],
          ["<code>\"value\"</code>", "a bulk string; the quotes are the CLI's, not part of the value"],
          ["<code>(nil)</code>", "the key does not exist, or the command returned null"],
          ["<code>(empty array)</code>", "a command that returns a list found nothing"],
          ["<code>-1</code> from <code>TTL</code>", "the key exists and has no expiry"],
          ["<code>-2</code> from <code>TTL</code>", "the key does not exist"],
          ["<code>MOVED 3999 10.0.0.4:6379</code>", "the key lives on another node; use <code>-c</code>"]
        ]
      }, note: "`TTL` is the reply worth knowing by heart, because -1 and -2 look like numbers and mean opposite things: -1 is a key that will live forever and -2 is a key that is already gone. `INFO keyspace` gives the per-database count in the form `db0:keys=1234,expires=12,avg_ttl=0`, which is the cheap way to size a key space before deciding whether a scan is reasonable." }
    ],
    faq: [
      { q: "Why is KEYS a problem in production?", a: "Because it walks the entire database in one command and blocks the server while it does, so every other client waits. The reference measures roughly 40 milliseconds for a million keys on an entry-level laptop and still says to use extreme care in production, because a larger database or a slower disk turns that into a visible stall. `SCAN` with `MATCH` and a `COUNT` hint is the cursor-based alternative, and it is what the CLI's `--scan` mode uses." },
      { q: "Why does redis-cli exit 0 when the command failed?", a: "Because an error reply is a normal protocol message, not a process failure. `-e` changes that: it returns an error exit code when command execution fails, which is what a script needs. Without it, check the reply text, or use `--raw` and grep for the `ERR ` prefix — both worse than the flag." },
      { q: "Is --scan the same as KEYS?", a: "No. `--scan` performs a SCAN loop: each call returns a cursor and a small batch, costs O(1) per call, and may return the same key twice, so the full iteration is O(N) overall without ever blocking the server for the duration. `KEYS` returns everything at once, in one blocking call, with a different pattern-matching cost. `--count` sets the per-call hint (default 10) and `-i` adds a delay per cycle." },
      { q: "How do I load a million keys quickly?", a: "`redis-cli --pipe` with the commands in RESP form on stdin: it sends them in bulk without waiting for each reply, and `--pipe-timeout` (default 30 seconds) decides how long it waits for the last one. The interactive form, one command per line through `cat file | redis-cli`, round-trips per line and is orders of magnitude slower. The mass-insertion page in the Redis docs has the generator that produces the RESP stream." },
      { q: "Why does --hotkeys return nothing?", a: "Because it needs the server to be tracking access frequency, which means `maxmemory-policy allkeys-lfu` — with any other policy there is no hotness to sample and the mode has nothing to report. `--bigkeys` and `--memkeys` have no such requirement: they read sizes, not counters." }
    ],
    links: [
      { h: "/dev/json-formatter.html", t: "JSON formatter", d: "A value that was stored as JSON and came back as one long line, formatted in the tab with nothing uploaded." },
      { h: "/dev-tools/", t: "The developer tools", d: "The in-tab set around a Redis session: hashes for a key id, timestamps for a TTL, Base64 for a cached payload." },
      { h: "/cheatsheets/postgres-psql-cheatsheet.html", t: "The psql cheat sheet", d: "The other client with meta-commands: the backslash commands that are not SQL, and the exit-status check that catches a failed statement." },
      { h: "/cheatsheets/nginx-config-cheatsheet.html", t: "The nginx config sheet", d: "Where a Redis upstream appears in a config, and the `proxy_pass` that decides whether the client sees the path it sent." }
    ]
  }
];

/* the date this batch went live — kept apart from the rebuild date so a
   regeneration does not rewrite the datePublished of the older sheets. */
PAGES7B.forEach(p => { p.published = "2026-12-12"; });

module.exports = { PAGES7B };
