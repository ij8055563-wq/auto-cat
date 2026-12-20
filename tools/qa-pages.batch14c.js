#!/usr/bin/env node
/* =====================================================================
   Batch 14c (2026-12-20): Windows answers twenty-one to thirty — SFC and
   DISM system file repair, the FAT32 4 GB file-size limit, a file in use
   by another program, 0xc000007b and 0xc0000142 application start errors,
   SmartScreen "Windows protected your PC", the User Profile Service
   sign-in failure, printer error 0x0000011b, network folder 0x800704cf
   and a write-protected disk.

   Error codes and routes come from Microsoft Learn and the Windows
   messages themselves; the FAT32 limit (4,294,967,295 bytes) and the
   HRESULT decimals were computed in Node v22.14.0.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 21 */
  {
    slug: "windows-sfc-scannow-dism-restorehealth",
    group: "windows",
    date: "2026-12-20",
    tag: "Windows · repair",
    question: "How do I repair Windows with SFC and DISM (scannow / RestoreHealth)?",
    shortQ: "SFC and DISM: what each repairs and the right order",
    title: "SFC /scannow and DISM /RestoreHealth: Windows Repair Guide | AutoCat",
    desc: "What sfc /scannow and DISM /Online /Cleanup-Image /RestoreHealth each repair, the order to run them in, how to read CBS.log and what their error codes mean.",
    keywords: "sfc scannow, dism restorehealth, sfc /scannow vs dism, dism online cleanup-image restorehealth, windows system file repair, cbs.log sfc details, dism 0x800f081f, sfc could not repair member file, winre repair windows",
    lede: "SFC and DISM are two different repair tools that people mention as one. SFC checks Windows' protected files — the DLLs, drivers and executables in System32 and beyond — and replaces a damaged one from the component store. DISM repairs the component store itself, which is where SFC gets its good copies. Running the store repair first and the file check second is the order that works when both are damaged.",
    short: [
      { b: "SFC checks system files; DISM checks the store.", t: "sfc /scannow compares protected system files against the WinSxS component store and replaces a damaged one. DISM /Online /Cleanup-Image /RestoreHealth repairs the store itself from Windows Update or a source you give it." },
      { b: "Run DISM first, then SFC.", t: "If the component store is damaged, SFC has nothing healthy to copy from. Run DISM /RestoreHealth, wait for the 100%, and then run sfc /scannow." },
      { b: "Both need an administrator terminal, and a reboot to be sure.", t: "Open Terminal (Admin) or Command Prompt as administrator. A repair that says it fixed files takes effect fully after a restart; read CBS.log for which files were repaired." }
    ],
    blocks: [
      {
        h: "The three commands and what they check",
        table: {
          head: ["Command", "What it does", "When to use it"],
          rows: [
            ["<code>DISM /Online /Cleanup-Image /CheckHealth</code>", "a quick report: is the store marked corrupt?", "first, to see if a repair is needed at all"],
            ["<code>DISM /Online /Cleanup-Image /ScanHealth</code>", "a full scan of the component store (several minutes)", "when CheckHealth is inconclusive or errors persist"],
            ["<code>DISM /Online /Cleanup-Image /RestoreHealth</code>", "repairs the store from Windows Update (or /Source)", "before SFC when the store may be damaged"],
            ["<code>sfc /scannow</code>", "verifies every protected system file and replaces damaged ones", "after DISM, or on its own for a single symptom"],
            ["<code>sfc /verifyonly</code>", "checks only, repairs nothing", "to see whether anything is wrong without changing files"],
            ["<code>sfc /scanfile=C:\\Windows\\System32\\drivers\\etc\\hosts</code>", "checks one file", "a targeted repair of one file"]
          ]
        }
      },
      {
        h: "The full sequence in an administrator terminal",
        p: [
          "Right-click Start → Terminal (Admin) (Windows 11) or Command Prompt (Admin) (Windows 10). The prompt must say Administrator; without elevation both tools answer 740 (elevation required). Run these in order and let each reach 100%:"
        ],
        code: {
          lines: [
            "DISM /Online /Cleanup-Image /CheckHealth",
            "DISM /Online /Cleanup-Image /ScanHealth",
            "DISM /Online /Cleanup-Image /RestoreHealth",
            "sfc /scannow",
            "",
            "# expected output of RestoreHealth:",
            "#   The restore operation completed successfully.",
            "#   The operation completed successfully.",
            "",
            "# expected output of sfc /scannow:",
            "#   Verification 100% complete.",
            "#   Windows Resource Protection did not find any integrity violations."
          ]
        }
      },
      {
        h: "What SFC's final line means",
        table: {
          head: ["sfc /scannow says", "Meaning", "Next step"],
          rows: [
            ["Windows Resource Protection did not find any integrity violations", "no damaged protected files", "the symptom is elsewhere — check the event log"],
            ["Windows Resource Protection found corrupt files and successfully repaired them", "damaged files were replaced", "restart and test"],
            ["Windows Resource Protection found corrupt files but was unable to fix some of them", "the store has no good copy, or the file is locked", "run DISM /RestoreHealth first, then SFC again"],
            ["Windows Resource Protection could not perform the requested operation", "the scan was blocked or interrupted", "run from Safe Mode or Windows Recovery Environment"]
          ]
        }
      },
      {
        h: "DISM's errors, and the offline source",
        ul: [
          "<b>0x800f081f — source files could not be found.</b> Windows Update is blocked or offline. Point DISM at the Windows install media: <code>DISM /Online /Cleanup-Image /RestoreHealth /Source:E:\\sources\\install.wim /Index:1 /LimitAccess</code> (E: is the mounted ISO or USB; <code>/Index:1</code> picks the edition inside install.wim).",
          "<b>0x800f0906 — could not download the source files.</b> The same cause with a network path; the /Source option fixes it.",
          "<b>87 — the option is not recognized.</b> Usually a typo or missing spaces; in PowerShell the <code>/</code> options are fine, but run dism.exe rather than an alias.",
          "<b>740 — elevation required.</b> The window is not an administrator terminal.",
          "<b>An old Windows (WinSxS) store gains a little size</b> after RestoreHealth; that is expected and harmless."
        ],
        code: {
          lines: [
            "dism /online /cleanup-image /restorehealth /source:E:\\sources\\install.wim /index:1 /limitaccess",
            "",
            "# the same repair from Windows Recovery Environment, when Windows will not boot:",
            "#   WinRE -> Troubleshoot -> Advanced options -> Command Prompt",
            "dism /image:C:\\ /cleanup-image /restorehealth /source:E:\\sources\\install.wim /index:1",
            "sfc /scannow /offbootdir=C:\\ /offwindir=C:\\Windows"
          ]
        }
      },
      {
        h: "Reading the log for the file it repaired",
        p: [
          "SFC writes its detail to <code>C:\\Windows\\Logs\\CBS\\CBS.log</code>. The summary screen only shows the last line; the log shows which file was replaced and why. Extract the SFC lines to a text file on the desktop with findstr, then look for <code>[SR]</code> entries."
        ],
        code: {
          lines: [
            "findstr /c:\"[SR]\" %windir%\\Logs\\CBS\\CBS.log > \"%userprofile%\\Desktop\\sfcdetails.txt\"",
            "",
            "# or in PowerShell:",
            "Select-String -Path C:\\Windows\\Logs\\CBS\\CBS.log -Pattern '\\[SR\\]' |",
            "  Select-Object -Last 40 > \"$env:USERPROFILE\\Desktop\\sfcdetails.txt\""
          ]
        },
        note: "SFC and DISM repair Windows files only. They do not fix a failing disk, a missing driver from the PC maker, or damage in your own documents. If DISM keeps reporting the store corrupt after RestoreHealth, run chkdsk and check the drive's health before anything else."
      }
    ],
    faq: [
      { q: "What is the difference between SFC and DISM?", a: "sfc /scannow checks Windows' protected system files and replaces damaged ones from the component store (WinSxS). DISM /Online /Cleanup-Image /RestoreHealth repairs the component store itself from Windows Update or an install source. The store has to be healthy for SFC to have good copies." },
      { q: "Should I run SFC or DISM first?", a: "Run DISM /Online /Cleanup-Image /RestoreHealth first, then sfc /scannow. If the store is damaged, SFC cannot repair files from it; DISM restores the store and SFC can then do its job." },
      { q: "What does 'found corrupt files but was unable to fix some of them' mean?", a: "SFC found a damaged protected file but could not replace it — usually because the component store's copy is also damaged or the file is in use. Run DISM RestoreHealth (with a /Source if Windows Update is blocked), then run SFC again in Safe Mode or WinRE." },
      { q: "What does DISM error 0x800f081f mean?", a: "DISM could not find the files to repair the store — Windows Update is blocked, offline, or the store is too damaged. Give it the Windows install media: DISM /Online /Cleanup-Image /RestoreHealth /Source:E:\\sources\\install.wim /Index:1 /LimitAccess." },
      { q: "How long do SFC and DISM take?", a: "DISM ScanHealth and RestoreHealth commonly take 5 to 20 minutes; sfc /scannow takes 5 to 15 minutes. The progress stays at 20% or 100% for a while in DISM — that is normal, not a hang. Do not close the window." }
    ],
    links: [
      { h: "/qa/windows-0x800f0922-update-error.html", t: "0x800f0922 update error", d: "The update failure that often sends people to DISM — and why its real cause is usually a full System Reserved partition." },
      { h: "/qa/windows-0x80070002-file-not-found.html", t: "0x80070002 file not found", d: "When a system file is missing rather than corrupt — the update cache reset and repair sequence." },
      { h: "/qa/windows-0x80070005-access-is-denied.html", t: "0x80070005 Access is denied", d: "Permission failures, takeown/icacls and Controlled Folder Access." },
      { h: "/qa/windows-0xc0000142-dll-initialization-failed.html", t: "0xc0000142 DLL initialization failed", d: "When a DLL fails to initialize at startup, SFC and DISM are the first repair steps." }
    ]
  },

  /* ------------------------------------------------------------------ 22 */
  {
    slug: "the-file-is-too-large-for-the-destination-file-system",
    group: "windows",
    date: "2026-12-20",
    tag: "Windows · files",
    question: "How do I fix 'The file is too large for the destination file system'?",
    shortQ: "The file is too large for the destination file system: FAT32's 4 GB limit",
    title: "The File Is Too Large for the Destination File System: Fix | AutoCat",
    desc: "The file is too large for the destination file system means a FAT32 drive cannot hold a file over 4,294,967,295 bytes. Format as exFAT or NTFS, convert in place, or split the archive.",
    keywords: "the file is too large for the destination file system, fat32 4gb limit, file too large usb drive, format usb exfat, convert fat32 to ntfs, the file is too large for the destination file system fix, exfat vs ntfs usb, split archive 7-zip fat32",
    lede: "A 4 GB video or ISO will not copy to a USB stick and Windows says the file is too large for the destination file system. The stick is fine and the file is fine: the stick is formatted FAT32, whose maximum file size is 4 GiB − 1 byte. Switching the drive to exFAT or NTFS removes the limit; converting in place or splitting the archive are the two options when you cannot erase the drive.",
    short: [
      { b: "FAT32 cannot hold a file over 4,294,967,295 bytes.", t: "That is 4 GiB minus one byte. The size field in a FAT32 directory entry is 32 bits, so one byte more is impossible — the error appears just under 4 GB, not at 4 GB exactly." },
      { b: "Use exFAT or NTFS.", t: "exFAT works on Windows, macOS and most TVs and consoles with no practical 4 GB limit. NTFS is right for a Windows-only internal or external drive. Both support files far larger than 4 GB." },
      { b: "Converting keeps data only one way.", t: "convert X: /fs:ntfs keeps the files on a FAT32 drive (Windows only). There is no in-place conversion to exFAT — formatting erases the drive, so copy the files off first." }
    ],
    blocks: [
      {
        h: "Why the limit is exactly 4 GB",
        p: [
          "FAT32 stores a file's size in a 32-bit field in the directory entry, so the largest value it can hold is 2<sup>32</sup> − 1 = 4,294,967,295 bytes. One byte more is not representable; the file system cannot describe it. Windows reports the copy failure as <b>The file 'name' is too large for the destination file system</b>.",
          "The other file systems on a USB drive have much higher ceilings. exFAT was designed in 2006 for flash media precisely to remove FAT32's file-size and partition-size limits."
        ],
        table: {
          head: ["File system", "Largest single file", "Best for"],
          rows: [
            ["<b>FAT32</b>", "4,294,967,295 bytes (4 GiB − 1)", "small files, old firmware, devices that only read FAT32"],
            ["<b>exFAT</b>", "theoretical 2<sup>64</sup> − 1 bytes; Windows supports volumes to 256 TB and files well beyond 4 GB", "USB sticks and SD cards shared between Windows, macOS and TVs"],
            ["<b>NTFS</b>", "16 EiB (16,777,216 TiB) in the format's spec", "Windows system and external drives, large backups"],
            ["<b>ReFS</b>", "16 EiB", "Windows Server / storage spaces"]
          ]
        }
      },
      {
        h: "Option 1: format the drive as exFAT (the usual answer)",
        p: [
          "Formatting erases everything on the drive, so copy anything important off it first. In File Explorer: right-click the drive → Format → File system: exFAT → Start. Or in PowerShell, one line:"
        ],
        code: {
          lines: [
            "# list drives and their file system first:",
            "Get-Volume | Format-Table DriveLetter, FileSystemLabel, FileSystem, Size",
            "",
            "# format E: as exFAT (THIS ERASES E:)",
            "Format-Volume -DriveLetter E -FileSystem exFAT -NewFileSystemLabel \"USB\"",
            "",
            "# or from diskpart:",
            "diskpart",
            "  list volume",
            "  select volume 4",
            "  format fs=exfat quick label=USB",
            "  exit"
          ]
        }
      },
      {
        h: "Option 2: convert FAT32 to NTFS without erasing",
        p: [
          "Windows can convert an existing FAT32 volume to NTFS in place, keeping the files. It is one-way: there is no conversion back to FAT32 without formatting. Back up the drive anyway — a conversion interrupted by power loss can leave the volume needing repair."
        ],
        code: {
          lines: [
            "convert E: /fs:ntfs",
            "",
            "# answer Y to the prompt, then chkdsk runs automatically.",
            "# afterward:",
            "fsutil fsinfo volumeinfo E:",
            "#   File System Name : NTFS"
          ]
        },
        note: "There is no supported in-place conversion from FAT32 to exFAT. A drive that must stay usable on a Mac or a TV should be formatted as exFAT after copying its files off, not converted."
      },
      {
        h: "Option 3: keep FAT32 and split the file",
        p: [
          "When the drive must stay FAT32 (a console, a car stereo, a firmware-update port), split the large file into parts under 4 GB with 7-Zip's split-to-volumes option and rejoin them on the other side. The result is several .001/.002 files; 7-Zip extracts them as one file. A video can also be re-encoded smaller, but that loses quality — splitting is lossless."
        ],
        code: {
          lines: [
            "# 7-Zip: right-click the file -> 7-Zip -> Add to archive...",
            "#   Archive format: zip",
            "#   Split to volumes, bytes: 3900M   (stay clear of 4096M)",
            "",
            "# or on one line:",
            "7z a -tzip -v3900m movie_fat32.zip movie.mp4",
            "",
            "# on the other side: 7z x movie_fat32.zip.001  -> movie.mp4"
          ]
        }
      },
      {
        h: "Two related things that look like this error",
        ul: [
          "<b>Windows will not format a FAT32 drive larger than 32 GB.</b> That is a formatting-UI limit, not a file-system limit; a 64 GB stick already FAT32-formatted still works. Use exFAT instead of looking for a FAT32 formatter for a new stick.",
          "<b>\"Not enough space\" is a different error.</b> If the drive has less total free space than the file size, the copy fails with not enough space, not with the destination file system message. Check free space in File Explorer or with Get-Volume."
        ],
        warn: "Copy the drive's contents somewhere else before formatting or converting. Format erases every file on the volume, and a conversion interrupted mid-way can leave it unreadable until chkdsk repairs it."
      }
    ],
    faq: [
      { q: "Why does Windows say the file is too large for the destination file system?", a: "The destination drive is formatted FAT32, whose directory entry stores the size in 32 bits — the maximum is 4,294,967,295 bytes (4 GiB minus 1). Any file larger than that cannot be stored on FAT32." },
      { q: "How do I copy a file larger than 4 GB to a USB drive?", a: "Format the USB drive as exFAT or NTFS (copy its contents off first), or convert FAT32 to NTFS in place with convert X: /fs:ntfs. If the drive has to stay FAT32, split the file with 7-Zip volumes under 4 GB." },
      { q: "Is exFAT or NTFS better for a USB drive?", a: "exFAT if the drive is used on Windows, macOS and TVs or consoles — it has no practical 4 GB file limit and macOS can write to it. NTFS if the drive is Windows-only and you want permissions, journaling and very large files." },
      { q: "Can I convert FAT32 to exFAT without formatting?", a: "No supported in-place conversion exists. Back up the files, format the drive as exFAT, and copy them back. Only the FAT32 → NTFS conversion can be done in place with the convert command." },
      { q: "Does the error mean my USB drive is broken?", a: "No. It is the file system's format limit, not a hardware fault. Reformatting to exFAT or NTFS (after backing up) removes it. If formatting itself fails with a write-protection or I/O error, follow the write-protected disk guide." }
    ],
    links: [
      { h: "/errors/efbig-file-too-large.html", t: "EFBIG: file too large", d: "The POSIX/Node error for the same limit — and what a script sees when it writes too much to a FAT32 volume or a pipe." },
      { h: "/errors/enospc-no-space-left-on-device.html", t: "ENOSPC: no space left on device", d: "The other disk-full error, when the drive is full rather than the file system too limited." },
      { h: "/qa/windows-disk-write-protected.html", t: "The disk is write-protected", d: "If the drive refuses to format or copy with a write-protection message instead." },
      { h: "/qa/windows-sfc-scannow-dism-restorehealth.html", t: "SFC and DISM repair", d: "When a Windows system file is damaged instead of a file being too large." }
    ]
  },

  /* ------------------------------------------------------------------ 23 */
  {
    slug: "another-program-is-currently-using-this-file",
    group: "windows",
    date: "2026-12-20",
    tag: "Windows · files",
    question: "How do I fix 'Another program is currently using this file' in Windows?",
    shortQ: "Another program is using this file: find the process holding it",
    title: "Another Program Is Currently Using This File: Fix | AutoCat",
    desc: "The action can't be completed because the file is open in another program. Find the process holding the file with Resource Monitor, restart Explorer, pause OneDrive sync and clear the handle.",
    keywords: "another program is currently using this file, the action can't be completed because the folder or a file in it is open in another program, file in use windows 11, resource monitor associated handles, handle.exe find file lock, onedrive sync file in use, error 0x80070020, sharing violation",
    lede: "Windows refuses to delete, rename or move a file while another process has it open, and the message names no process. The file may be held by Word, by the preview pane, by OneDrive syncing it, by antivirus scanning it, or by an Explorer thumbnail handler. Resource Monitor shows which process has the handle in a couple of clicks — that turns a guessing game into one command.",
    short: [
      { b: "A process holds an open handle to the file.", t: "Windows blocks delete, rename and move while a handle is open. The underlying error, when a script tries it, is 0x80070020 ERROR_SHARING_VIOLATION or 0x80070021 ERROR_LOCK_VIOLATION." },
      { b: "Resource Monitor names the process.", t: "Open resmon.exe → CPU tab → Associated Handles → type the file name → the process holding it appears. Close that program, or end the task if it is stuck." },
      { b: "Common hidden holders: Explorer's preview, OneDrive and antivirus.", t: "Close the preview pane, pause OneDrive/Dropbox sync for the folder, and wait for a scan to finish. Restarting Explorer (explorer.exe) releases the preview and thumbnail handles." }
    ],
    blocks: [
      {
        h: "Which process has it: Resource Monitor in ten seconds",
        p: [
          "Press Windows key + R, type <code>resmon.exe</code> and press Enter. On the <b>CPU</b> tab, expand <b>Associated Handles</b>, type the file name (or part of it) into the <b>Search Handles</b> box, and wait a second. The list shows the process image name and PID holding a handle to that file. Right-click the process → End Process, or better, close the program normally so it can save its work."
        ],
        code: {
          lines: [
            "resmon.exe        -> CPU -> Associated Handles -> Search Handles: report.docx",
            "          explorer.exe (1234)     C:\\Users\\me\\Documents\\report.docx",
            "          WINWORD.EXE (5678)      C:\\Users\\me\\Documents\\report.docx",
            "",
            "# PowerShell: which process has the file open? (close a copy first)",
            "Get-Process | Where-Object { $_.Modules.FileName -eq 'C:\\Path\\file.dll' }",
            "# Sysinternals handle.exe (download from Microsoft) shows every handle:",
            "handle.exe report.docx"
          ]
        }
      },
      {
        h: "The usual hidden holders",
        table: {
          head: ["Holder", "Why it has the file", "Fix"],
          rows: [
            ["explorer.exe preview / thumbnail", "the preview pane or a thumbnail has the file open", "close the preview pane (Alt+P), or restart explorer.exe"],
            ["OneDrive / Dropbox / Google Drive", "the file is being synced or is online-only", "pause sync or set the file to Always keep on this device"],
            ["Antivirus scan", "a real-time scan is reading the file", "wait a few seconds; check the security app's scan history"],
            ["Office apps (WINWORD, EXCEL, POWERPNT)", "the document is open or a previous crash left a lock file", "close it; delete the hidden ~$name.docx lock file"],
            ["Search indexer / backup", "Windows Search or a backup tool is reading it", "wait; or check indexing options / backup status"],
            ["A crashed program", "the process is gone but its handle is not released", "restart Windows Explorer; if it persists, reboot"],
            ["Media player / Photos", "the file is paused or open in a background player", "close the player completely"]
          ]
        }
      },
      {
        h: "The fixes, in order",
        ol: [
          "<b>Close the obvious program.</b> Word, Excel, the media player, the PDF reader — check the taskbar and the system tray (the ^ arrow includes OneDrive and sync tools).",
          "<b>Close the preview pane.</b> In File Explorer press Alt+P to toggle it off; the preview handler holds the selected file open.",
          "<b>Restart Windows Explorer.</b> Task Manager (Ctrl+Shift+Esc) → find Windows Explorer → right-click → Restart. The desktop blinks and the hidden handle is released.",
          "<b>Pause cloud sync.</b> Right-click the OneDrive icon → Pause syncing → 2 hours (or exit OneDrive). Files marked as online-only can also be moved by Windows in a way that conflicts with sync.",
          "<b>Clear the Office lock file.</b> If Word crashed earlier, delete <code>~$filename.docx</code> in the same folder (it is hidden; turn on View → Hidden items).",
          "<b>Reboot if nothing else works.</b> A reboot releases every handle; if the file can be deleted right after a reboot, it was a crashed holder that is now gone — the Resource Monitor check will name it next time.",
          "<b>For a stubborn file, boot into Safe Mode</b> and delete it there, where third-party shell extensions and sync clients are not loaded."
        ]
      },
      {
        h: "What a script or command sees",
        p: [
          "When PowerShell's Copy-Item or Remove-Item, or a program's save, hits a file in use, the error carries the Win32 code in the message. Reading that code tells you it is sharing, not permission or a missing file."
        ],
        code: {
          lines: [
            "PS> Copy-Item .\\report.docx D:\\backup\\",
            "Copy-Item : The process cannot access the file 'D:\\backup\\report.docx'",
            "because it is being used by another process.",
            "",
            "# 0x80070020  ERROR_SHARING_VIOLATION   another process has the file open",
            "# 0x80070021  ERROR_LOCK_VIOLATION      a byte-range lock is held",
            "# 0x80070005  ERROR_ACCESS_DENIED       permission, not sharing (different fix)",
            "",
            "# if only READ is blocked by a folder or file attribute:",
            "Get-ItemProperty .\\report.docx | Select-Object Attributes",
            "attrib -r -s -h report.docx"
          ]
        }
      },
      {
        h: "If it is a folder that will not delete",
        p: [
          "The message then reads <b>The action can't be completed because the folder or a file in it is open in another program</b>. One file inside is the holder — open the folder, sort by type, and use the same Resource Monitor search. If the file is in OneDrive and shows a cloud-only icon, Windows is managing it; stop syncing first. For a truly stuck name, rename the parent folder and reboot before deleting, which avoids chasing the exact holder."
        ],
        note: "Do not use \"force delete\" third-party tools on files in your profile without a reason. They delete the handle by killing processes, which can lose unsaved work in the application that held it."
      }
    ],
    faq: [
      { q: "How do I find which program is using a file in Windows 11?", a: "Open Resource Monitor (resmon.exe) → CPU tab → Associated Handles → type the file name under Search Handles. The list shows the process name and PID holding it. Sysinternals handle.exe does the same from the command line." },
      { q: "Why can't I delete a file even after closing everything?", a: "Something hidden still holds the handle: the Explorer preview pane, a thumbnail handler, OneDrive or another sync client, antivirus scanning, the search indexer, or a crashed process. Restart Windows Explorer, pause sync, and reboot if it persists." },
      { q: "What is error 0x80070020?", a: "ERROR_SHARING_VIOLATION — another process has the file open. It is what Copy-Item, Remove-Item and many installers report when the Windows UI says Another program is currently using this file. 0x80070021 is a byte-range lock (ERROR_LOCK_VIOLATION)." },
      { q: "Why does OneDrive keep a file in use?", a: "OneDrive is syncing or the file is online-only, so a download or upload is in progress. Pause syncing from the OneDrive tray icon, or right-click the file and choose Always keep on this device to make it local first." },
      { q: "Is it safe to end the process that holds the file?", a: "It is safe for the file, but if the holder is Word or Excel with unsaved changes you can lose that work. Close the program normally first; end the task only when the program is frozen, and check whether it has a recovery file afterwards." }
    ],
    links: [
      { h: "/errors/eacces-permission-denied.html", t: "EACCES: permission denied", d: "When the write fails because of permissions rather than a sharing violation." },
      { h: "/qa/windows-0x80070005-access-is-denied.html", t: "0x80070005 Access is denied", d: "The permission error that looks similar in Windows dialogs but needs ACLs or elevation." },
      { h: "/qa/windows-0x80070002-file-not-found.html", t: "0x80070002 file not found", d: "The other file error from Windows: the path or file does not exist." },
      { h: "/qa/windows-disk-write-protected.html", t: "The disk is write-protected", d: "When the file cannot be copied because the volume itself is read-only." }
    ]
  },

  /* ------------------------------------------------------------------ 24 */
  {
    slug: "windows-0xc000007b-application-unable-to-start",
    group: "windows",
    date: "2026-12-20",
    tag: "Windows · startup",
    question: "How do I fix 'The application was unable to start correctly (0xc000007b)'?",
    shortQ: "0xc000007b: invalid image format, usually a 32/64-bit DLL mix",
    title: "0xc000007b: The Application Was Unable to Start Correctly | AutoCat",
    desc: "0xc000007b is STATUS_INVALID_IMAGE_FORMAT — a 32-bit program loading a 64-bit DLL or a damaged one. Reinstall Visual C++ x86 and x64, DirectX and the app; never download DLLs from DLL sites.",
    keywords: "0xc000007b, the application was unable to start correctly 0xc000007b, status_invalid_image_format, 0xc000007b fix windows 11, visual c++ redistributable x86 x64, 0xc000007b directx, dependency walker, msvcp140.dll, 0xc000007b game error",
    lede: "0xc000007b is the NTSTATUS value STATUS_INVALID_IMAGE_FORMAT: Windows tried to load an executable or a DLL for the wrong architecture or found its header corrupted. It is the classic 32-bit game or utility trying to load a 64-bit DLL (or the reverse), a damaged Visual C++ runtime, or a half-installed DirectX. The fix is to reinstall the right redistributables — both x86 and x64 — not to download individual DLL files from the internet.",
    short: [
      { b: "0xc000007b = STATUS_INVALID_IMAGE_FORMAT.", t: "The executable or one of its DLLs is not a valid image for this architecture or is corrupted. Hex 0xC000007B is decimal 3221225595." },
      { b: "It is almost always a runtime redistributable.", t: "Visual C++ 2015–2022 x86 and x64, the DirectX June 2010 runtime, or the .NET runtime that the app was built against. Install both the x86 and the x64 Visual C++ packages." },
      { b: "Do not download DLLs from DLL websites.", t: "Copying a random msvcp140.dll or d3d9.dll into System32 often replaces a correct file with the wrong bitness or malware. Repair the runtime with Microsoft's installer instead." }
    ],
    blocks: [
      {
        h: "Where the code comes from",
        p: [
          "Windows loader errors are NTSTATUS codes shown in hexadecimal when an application fails before it can draw a window. 0xC000007B is <b>STATUS_INVALID_IMAGE_FORMAT</b>: the PE header of an executable or DLL does not match what the loader expects — the machine type (I386 vs AMD64) or the file's integrity is wrong. A 32-bit process cannot load a 64-bit DLL, and a 64-bit process cannot load a 32-bit one."
        ],
        table: {
          head: ["Code", "Name", "Typical cause"],
          rows: [
            ["<code>0xc000007b</code>", "STATUS_INVALID_IMAGE_FORMAT", "wrong-bitness or damaged DLL, missing VC++ runtime, broken DirectX"],
            ["<code>0xc0000142</code>", "STATUS_DLL_INIT_FAILED", "a DLL was found but its DllMain failed — see the 0xc0000142 page"],
            ["<code>0xc0000135</code>", "STATUS_DLL_NOT_FOUND", "a required DLL is missing entirely"],
            ["<code>0xc000012f</code>", "STATUS_INVALID_IMAGE_NOT_MZ", "the file is not a valid executable at all (corrupted download)"],
            ["<code>0xc0000005</code>", "STATUS_ACCESS_VIOLATION", "the app started and then crashed accessing memory"]
          ]
        }
      },
      {
        h: "The fixes, in order",
        ol: [
          "<b>Install the Visual C++ Redistributables, both architectures.</b> Download the latest supported Visual C++ Redistributable (<i>vc_redist.x86.exe</i> and <i>vc_redist.x64.exe</i>) from Microsoft Learn and install both, even on a 64-bit PC — a 32-bit game needs the x86 runtime.",
          "<b>Install DirectX End-User Runtime.</b> Many older games need the DirectX 9 components that ship with the DirectX End-User Runtime Web Installer from Microsoft. Install it, reboot, and retry.",
          "<b>Check the .NET runtime.</b> A .NET Framework or .NET Desktop Runtime app needs the matching major version (for example .NET 6 Desktop Runtime x64). The app's download page names the version.",
          "<b>Verify or reinstall the application.</b> Steam: Library → right-click the game → Properties → Installed Files → Verify integrity of game files. For a standalone app, uninstall and reinstall it from the original download.",
          "<b>Run as administrator and check the path.</b> Install the app into its default folder; unusual paths and missing permissions can leave a DLL half-updated.",
          "<b>Repair Windows system files.</b> If the error appears for many programs, run DISM /Online /Cleanup-Image /RestoreHealth and sfc /scannow to replace damaged system DLLs.",
          "<b>Check the disk.</b> chkdsk C: /f and the drive's SMART status — repeated invalid-image errors across several apps point at a failing drive or a bad memory stick (mdsched.exe)."
        ],
        code: {
          lines: [
            "# find which redistributables are installed now:",
            "Get-ItemProperty HKLM:\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\*,",
            "  HKLM:\\Software\\WOW6432Node\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\* |",
            "  Where-Object DisplayName -match 'Visual C\\+\\+|DirectX|\\.NET' |",
            "  Select-Object DisplayName, DisplayVersion | Sort-Object DisplayName",
            "",
            "# offline repair of system files if the error hits many programs:",
            "DISM /Online /Cleanup-Image /RestoreHealth",
            "sfc /scannow"
          ]
        }
      },
      {
        h: "Checking a DLL's architecture yourself",
        p: [
          "If you want to know which file is the wrong bitness before reinstalling anything, use a dependency viewer rather than a DLL download site. Sysinternals' <code>listdlls</code> lists the DLLs a running process has loaded; the Dependencies tool or Dependency Walker shows for each DLL whether it is x86 or x64. A 32-bit app loading <code>C:\\Windows\\System32\\...</code> should load from <code>SysWOW64</code> — if a 64-bit DLL was copied into the app's own folder, that is the culprit."
        ],
        code: {
          lines: [
            "# list the DLLs a process has loaded (Sysinternals listdlls):",
            "listdlls.exe -v MyGame.exe | more",
            "",
            "# file version and architecture of one DLL:",
            "(Get-Item C:\\Windows\\SysWOW64\\msvcp140.dll).VersionInfo |",
            "  Select-Object FileName, FileVersion, ProductVersion",
            "",
            "# PowerShell: is a PE file 32-bit (x86) or 64-bit (x64)?",
            "$b = [IO.File]::ReadAllBytes('C:\\Path\\app.exe');",
            "$pe = [BitConverter]::ToInt32($b, 0x3C);",
            "[BitConverter]::ToUInt16($b, $pe + 4)   # 0x14c = x86, 0x8664 = x64"
          ]
        }
      },
      {
        h: "Why copying a DLL from the internet is the wrong fix",
        p: [
          "A search for 0xc000007b returns pages offering <code>msvcp140.dll</code>, <code>vcruntime140.dll</code> or <code>mfc140u.dll</code> downloads. Those files come in x86 and x64 versions and in dozens of builds; placing the wrong one in System32, SysWOW64 or the game folder causes exactly the error you are trying to fix, and the sites are a well-known malware distribution channel. A game installed through Steam also has its own copy of the Visual C++ runtime in its <i>_CommonRedist</i> folder — run those installers from there before downloading anything."
        ],
        warn: "If the app still fails with 0xc000007b after installing both Visual C++ runtimes, DirectX and the .NET runtime and verifying the files, check the event log (Event Viewer → Windows Logs → Application) for the faulting module name. That name tells you which DLL to investigate, and whether the cause is the app or Windows itself."
      }
    ],
    faq: [
      { q: "What does 0xc000007b mean?", a: "STATUS_INVALID_IMAGE_FORMAT. Windows tried to load an executable or DLL whose architecture is wrong (32-bit against 64-bit) or whose file is damaged. It usually means a missing or mismatched Visual C++ runtime, DirectX or .NET runtime rather than the app itself." },
      { q: "How do I fix 0xc000007b on Windows 11?", a: "Install both Visual C++ Redistributables (x86 and x64) and the DirectX End-User Runtime, check the app's .NET version, verify or reinstall the app, then run DISM /Online /Cleanup-Image /RestoreHealth and sfc /scannow if many programs fail." },
      { q: "Does 0xc000007b mean I need to reinstall Windows?", a: "No. It is a runtime or DLL problem in one app in the vast majority of cases. Only if many different programs fail after DISM/SFC and chkdsk suggests drive or memory damage does a Windows repair install or hardware check come into it." },
      { q: "Is it safe to download msvcp140.dll from a DLL site?", a: "No. The correct file depends on the app's architecture and the compiler version, and DLL download sites are a malware route. Microsoft's Visual C++ Redistributable installer places the right files for the right architecture; a Steam game has its own installers in _CommonRedist." },
      { q: "Why does a game show 0xc000007b only on my PC?", a: "Because the runtime it needs is missing or the wrong bitness on this machine, or a DLL was replaced there. Reinstall the x86 and x64 Visual C++ packages, the DirectX runtime and verify the game's files in its launcher." }
    ],
    links: [
      { h: "/qa/windows-0xc0000142-dll-initialization-failed.html", t: "0xc0000142 DLL initialization failed", d: "The sibling startup code: the DLL was found but its initialization failed." },
      { h: "/qa/windows-sfc-scannow-dism-restorehealth.html", t: "SFC and DISM repair", d: "How to repair damaged Windows system files when more than one program fails to start." },
      { h: "/qa/chrome-status-access-violation.html", t: "STATUS_ACCESS_VIOLATION", d: "The other NTSTATUS code people see next to this one — a crash after the program started." },
      { h: "/qa/windows-smartscreen-protected-your-pc.html", t: "Windows protected your PC", d: "If the app is blocked by SmartScreen before Windows even tries to load it." }
    ]
  },

  /* ------------------------------------------------------------------ 25 */
  {
    slug: "windows-0xc0000142-dll-initialization-failed",
    group: "windows",
    date: "2026-12-20",
    tag: "Windows · startup",
    question: "How do I fix 'The application was unable to start correctly (0xc0000142)'?",
    shortQ: "0xc0000142: a DLL was found but failed to initialize",
    title: "0xc0000142: DLL Initialization Failed — How to Fix | AutoCat",
    desc: "0xc0000142 is STATUS_DLL_INIT_FAILED: a DLL was loaded but its startup failed. Damaged VC++ runtime, third-party DLL injection, UTF-8 system locale or a broken system file — fixes in order.",
    keywords: "0xc0000142, the application was unable to start correctly 0xc0000142, status_dll_init_failed, 0xc0000142 fix windows 11, 0xc0000142 cmd.exe, 0xc0000142 game fix, beta use unicode utf-8 for worldwide language support, visual c++ redistributable, clean boot",
    lede: "0xc0000142 looks like its neighbour 0xc000007b but happens later: Windows found the DLL and loaded it, then the DLL's initialization routine failed and the process was stopped. The causes are a damaged or mismatched Visual C++ runtime, a third-party DLL injected into the process (antivirus, overlay, accessibility tool), a system file repaired wrongly, or — for older games — the Windows 10/11 UTF-8 system locale beta option. A clean boot and the event log separate them quickly.",
    short: [
      { b: "The DLL loaded, then its init failed.", t: "0xC0000142 is STATUS_DLL_INIT_FAILED (decimal 3221225794). A library the program needs returned an error from its DllMain at startup, and Windows terminated the process." },
      { b: "Usually the Visual C++ runtime or an injected DLL.", t: "Reinstall the x86 and x64 Visual C++ Redistributables, then do a clean boot with third-party services disabled to see if a security or overlay tool is injecting the failing DLL." },
      { b: "For older games: check the UTF-8 beta option.", t: "Settings → Time &amp; language → Language &amp; region → Administrative language settings → Change system locale → turn off Beta: Use Unicode UTF-8 for worldwide language support. Many older Japanese and Korean games fail with 0xc0000142 when it is on." }
    ],
    blocks: [
      {
        h: "What the code means",
        p: [
          "<code>0xC0000142</code> is the NTSTATUS value <b>STATUS_DLL_INIT_FAILED</b>. When a process starts, the Windows loader loads its import libraries and calls each DLL's <code>DllMain(DLL_PROCESS_ATTACH)</code>. If any of them returns <code>FALSE</code> or crashes during that call, Windows aborts the process with this code. The failing component is often not the app itself: a security product's hook DLL, an input-method or accessibility DLL, or an old runtime in the app's folder can fail and take the app down with it."
        ],
        table: {
          head: ["Code", "Name", "What it means in practice"],
          rows: [
            ["<code>0xc0000142</code>", "STATUS_DLL_INIT_FAILED", "a DLL's initialization failed"],
            ["<code>0xc000007b</code>", "STATUS_INVALID_IMAGE_FORMAT", "a DLL is the wrong bitness or damaged"],
            ["<code>0xc0000135</code>", "STATUS_DLL_NOT_FOUND", "a DLL is missing"],
            ["<code>0xc0000005</code>", "STATUS_ACCESS_VIOLATION", "crash after startup"],
            ["<code>0xc000012f</code>", "STATUS_INVALID_IMAGE_NOT_MZ", "a file is not a valid executable"]
          ]
        }
      },
      {
        h: "The fixes, in order",
        ol: [
          "<b>Reinstall the Visual C++ Redistributables.</b> Install both <i>vc_redist.x86.exe</i> and <i>vc_redist.x64.exe</i> from Microsoft Learn (2015–2022), then reboot. A broken or partial runtime is the most common cause for games and tools.",
          "<b>Run the app as administrator once.</b> Some apps fail to initialize a DLL when they cannot write their settings next to the executable.",
          "<b>Clean boot.</b> msconfig.exe → Services → Hide all Microsoft services → Disable all; Task Manager → Startup apps → disable all; reboot and test. If the app starts, re-enable half at a time — antivirus, RGB/overlay software and older accessibility tools are the usual culprits.",
          "<b>Turn off the UTF-8 beta for legacy games.</b> Settings → Time &amp; language → Language &amp; region → Administrative language settings → Change system locale → clear Beta: Use Unicode UTF-8 for worldwide language support → restart. Older East Asian games call ANSI APIs expecting the legacy code page.",
          "<b>Repair system files.</b> DISM /Online /Cleanup-Image /RestoreHealth, then sfc /scannow in an administrator terminal.",
          "<b>Reinstall the app or verify game files.</b> For Steam: Properties → Installed Files → Verify integrity of game files.",
          "<b>Update the graphics driver.</b> Some games fail at DLL init in the display or audio driver's DLL; install the current driver from Intel, AMD or NVIDIA."
        ],
        code: {
          lines: [
            "# boot-time failure? check the Application log for the faulting module:",
            "Get-WinEvent -LogName Application -MaxEvents 50 |",
            "  Where-Object { $_.Id -in 1000,1001,1002 } |",
            "  Format-List TimeCreated, ProviderName, Message",
            "",
            "# clean boot:",
            "msconfig   # Services -> Hide all Microsoft services -> Disable all -> Apply",
            "",
            "# system locale page:",
            "intl.cpl    # Administrative -> Change system locale..."
          ]
        }
      },
      {
        h: "When it is cmd.exe, PowerShell or every app at logon",
        p: [
          "If the error appears for <code>cmd.exe</code> or PowerShell at logon, the failing DLL is usually injected into every console process: an AppInit_DLLs entry, an accessibility or IME DLL, or a security product's injection. Check the registry values <code>HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Windows\\AppInit_DLLs</code> (normally empty in a clean Windows) and <code>LoadAppInit_DLLs</code> (normally 0). Some game anti-cheat and older sandbox tools leave entries there. Removing the entry or uninstalling that software restores the console.",
          "If every app fails right after a Windows update, boot into Windows Recovery Environment and run the offline DISM and SFC commands (see the SFC page) from the Command Prompt under Troubleshoot → Advanced options."
        ],
        warn: "Do not rename or delete files in C:\\Windows\\System32 to make the error go away. Use the official runtime installers, DISM and SFC; a missing system DLL breaks far more than the one app."
      }
    ],
    faq: [
      { q: "What does 0xc0000142 mean?", a: "STATUS_DLL_INIT_FAILED: Windows loaded the program and its DLLs, but one DLL's initialization routine failed, so the process was stopped. The cause is usually a damaged Visual C++ runtime, a third-party DLL injected into the process, or a system file needing repair." },
      { q: "How do I fix 0xc0000142 for a game?", a: "Install both Visual C++ Redistributables (x86 and x64), verify the game files in its launcher, update the graphics driver, and for older Japanese/Korean games turn off Beta: Use Unicode UTF-8 for worldwide language support in the system locale settings." },
      { q: "Why does 0xc0000142 appear for cmd.exe or every program?", a: "A DLL injected into every process is failing at load — often a security product, an older accessibility or input-method tool, or an AppInit_DLLs entry. A clean boot confirms it, and checking HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Windows\\AppInit_DLLs shows stray entries." },
      { q: "Is 0xc0000142 different from 0xc000007b?", a: "Yes. 0xc000007b (STATUS_INVALID_IMAGE_FORMAT) means a DLL is the wrong architecture or corrupted; 0xc0000142 (STATUS_DLL_INIT_FAILED) means the DLL loaded but its startup routine failed. The fixes overlap — runtimes and system repair — but 0xc0000142 points more at injection and locale." },
      { q: "Does the UTF-8 beta option really cause this error?", a: "It is a common cause for older East Asian games and tools that rely on the legacy ANSI code page. Turning off Beta: Use Unicode UTF-8 for worldwide language support and restarting fixes those cases; it has no effect on modern Unicode-aware apps." }
    ],
    links: [
      { h: "/qa/windows-0xc000007b-application-unable-to-start.html", t: "0xc000007b invalid image format", d: "The neighbouring startup code: wrong-bitness DLLs and missing Visual C++ runtimes." },
      { h: "/qa/windows-sfc-scannow-dism-restorehealth.html", t: "SFC and DISM repair", d: "Repair damaged system files with the two built-in tools." },
      { h: "/qa/windows-user-profile-service-failed-sign-in.html", t: "User Profile Service failed the sign-in", d: "Another failure that appears at logon, with a different fix (the ProfileList registry key)." },
      { h: "/qa/windows-smartscreen-protected-your-pc.html", t: "Windows protected your PC", d: "If SmartScreen blocks the app before it can start." }
    ]
  },

  /* ------------------------------------------------------------------ 26 */
  {
    slug: "windows-smartscreen-protected-your-pc",
    group: "windows",
    date: "2026-12-20",
    tag: "Windows · security",
    question: "How do I get past 'Windows protected your PC' SmartScreen?",
    shortQ: "Windows protected your PC: what SmartScreen blocks and when to run anyway",
    title: "Windows Protected Your PC: SmartScreen Meaning and Fix | AutoCat",
    desc: "Windows protected your PC is Microsoft Defender SmartScreen refusing to run an unrecognised app. Check the file's hash and signature, More info → Run anyway only for a trusted download, or unblock it.",
    keywords: "windows protected your pc, smartscreen prevented an unrecognized app from starting, run anyway smartscreen, windows 11 smartscreen block, get-filehash check download, unblock-file zone.identifier, more info run anyway, smart screen false positive",
    lede: "The blue box that says Windows protected your PC is not a virus detection. It is Microsoft Defender SmartScreen saying this particular file — its hash, its publisher signature and how many people have downloaded it — does not have a good reputation yet. An app you built yourself, a fresh release from a small developer, or an older installer all trigger it. The safe response is to verify the file from the publisher's own page, then either allow it knowingly or stop.",
    short: [
      { b: "It is a reputation check, not a virus verdict.", t: "SmartScreen looks at the file's hash, its digital signature and download prevalence. A new, unsigned or rarely downloaded file has no reputation, so it is held until you choose." },
      { b: "Verify the file before running it.", t: "Compare the SHA-256 hash with the one the publisher lists, and check the digital signature: Get-FileHash .\\setup.exe -Algorithm SHA256 and Get-AuthenticodeSignature .\\setup.exe." },
      { b: "Run anyway only for a file you trust.", t: "In the dialog click More info → Run anyway. Never do this for a file from a search ad, a chat, an email attachment or a download site you do not recognise." }
    ],
    blocks: [
      {
        h: "What the dialog shows, and what each button does",
        p: [
          "The SmartScreen box has two buttons at first: <b>Don't run</b> and a link <b>More info</b>. Clicking More info names the program and publisher and reveals <b>Run anyway</b>. For an app that needs administrator rights, Windows repeats the same check in the User Account Control prompt. For files downloaded from the internet, Windows also writes a <b>Mark of the Web</b> — an NTFS alternate data stream called <code>Zone.Identifier</code> with zone 3 — which is how Explorer, Office and SmartScreen know the file came from outside."
        ],
        code: {
          lines: [
            "PS> Get-Item .\\setup.exe -Stream *",
            "Stream        Length",
            "------        ------",
            ":$DATA        4823456",
            "Zone.Identifier    26       <- Mark of the Web (ZoneId=3, Internet)",
            "",
            "PS> Get-Content .\\setup.exe -Stream Zone.Identifier",
            "[ZoneTransfer]",
            "ZoneId=3",
            "",
            "PS> Unblock-File .\\setup.exe      # removes the mark (same as Properties -> Unblock)",
            "",
            "PS> Get-FileHash .\\setup.exe -Algorithm SHA256",
            "Algorithm  Hash                                                                  Path",
            "---------  ----                                                                  ----",
            "SHA256     9F2C...                                                              C:\\Users\\me\\Downloads\\setup.exe"
          ]
        }
      },
      {
        h: "Verify before you allow",
        table: {
          head: ["Check", "Command or place", "What you want to see"],
          rows: [
            ["SHA-256 hash", "<code>Get-FileHash .\\file -Algorithm SHA256</code>", "the same hash the publisher's official page prints"],
            ["digital signature", "<code>Get-AuthenticodeSignature .\\file</code>", "Status Valid, signer the expected company"],
            ["publisher name in the dialog", "More info in the SmartScreen box", "the company you expect, not an unknown publisher"],
            ["source", "the site you downloaded from", "the developer's own domain or a store, not a search ad or mirror"],
            ["file size and date", "Properties → Details", "matches the publisher's listing"]
          ]
        }
      },
      {
        h: "If you trust it: run anyway, or unblock the file",
        ol: [
          "In the SmartScreen dialog, click <b>More info</b>, confirm the program name and publisher, then click <b>Run anyway</b>.",
          "For a file you downloaded yourself and verified, you can clear the Mark of the Web in File Explorer: right-click → Properties → at the bottom tick <b>Unblock</b> → Apply, or run <code>Unblock-File .\\setup.exe</code> in PowerShell.",
          "For a script or archive, unblock the archive before extracting — Windows carries the mark to extracted files only in some cases, so unblocking the .zip first is cleaner.",
          "If the file is an own build or an open-source release you compiled, signing it with a code-signing certificate stops the warning for your users; until then SmartScreen will keep warning until the hash gains reputation."
        ]
      },
      {
        h: "When SmartScreen blocks a legitimate download",
        ul: [
          "<b>It is a false positive on a new release.</b> A freshly published version has no reputation; the publisher can submit the file to Microsoft for review, and the warning fades as downloads accumulate.",
          "<b>The publisher is not signed.</b> Small open-source tools are often unsigned. Verify the hash from the project's GitHub release page and run it; do not use a third-party download site.",
          "<b>SmartScreen is off but the dialog still appears.</b> The browser's own download protection (Chrome Safe Browsing, Edge SmartScreen) may be the source instead. Check the browser's download bar message.",
          "<b>An organisation manages the PC.</b> Group Policy or Intune can set SmartScreen to block without a Run anyway option; a managed device should go through IT rather than around the policy."
        ],
        code: {
          lines: [
            "# signature of a signed installer:",
            "PS> Get-AuthenticodeSignature .\\setup.exe | Format-List Status, SignerCertificate",
            "Status          : Valid",
            "SignerCertificate : CN=Example Corp, O=Example Corp, ...",
            "",
            "# hashes of a download, from the command line:",
            "certutil -hashfile .\\setup.exe SHA256"
          ]
        },
        note: "SmartScreen settings live in Windows Security → App &amp; browser control → Reputation-based protection. Turning the check off for apps and files removes a layer that stops real malware; the better route is to verify each file you allow, one at a time."
      }
    ],
    faq: [
      { q: "Is Windows protected your PC a virus warning?", a: "No. It is SmartScreen's reputation check: the app is unsigned, new, or rarely downloaded, so Windows asks you to confirm. A real malware detection says Windows Defender found a threat and offers Remove/Quarantine instead." },
      { q: "How do I run the app anyway?", a: "Click More info in the SmartScreen dialog, check the program name and publisher, then click Run anyway. Only do that for a file whose hash or signature you verified from the publisher's official page." },
      { q: "What does Unblock-File do?", a: "It removes the Zone.Identifier alternate data stream (the Mark of the Web) that Windows adds to files downloaded from the internet, the same as ticking Unblock in the file's Properties. Explorer and Office then treat the file as local." },
      { q: "Why does SmartScreen keep blocking a file I trust?", a: "A new or unsigned file has no reputation yet. Verify its SHA-256 hash from the official page; the publisher can submit it to Microsoft, or sign future releases with a code-signing certificate. SmartScreen warnings fade as more people download a clean file." },
      { q: "Can I turn SmartScreen off?", a: "The setting is in Windows Security → App & browser control → Reputation-based protection. Turning it off removes protection against new and unknown malware; it is better to keep it on and use Run anyway per verified file, or unblock files you downloaded yourself." }
    ],
    links: [
      { h: "/qa/windows-0xc000007b-application-unable-to-start.html", t: "0xc000007b application unable to start", d: "If the app starts and then fails to load its DLLs — the runtime problem after the security prompt." },
      { h: "/qa/windows-0xc0000142-dll-initialization-failed.html", t: "0xc0000142 DLL initialization failed", d: "The other pre-window startup error, and how to read the event log for the faulting module." },
      { h: "/dev/uuid-hash.html", t: "Hash a file in the browser", d: "SHA-256 of a downloaded file computed locally, without uploading it, to compare with the publisher's hash." },
      { h: "/qa/chrome-download-failed-network-error.html", t: "Download failed - Network error", d: "If the download itself is failing before SmartScreen gets a chance to see it." }
    ]
  },

  /* ------------------------------------------------------------------ 27 */
  {
    slug: "windows-user-profile-service-failed-sign-in",
    group: "windows",
    date: "2026-12-20",
    tag: "Windows · sign-in",
    question: "How do I fix 'The User Profile Service failed the sign-in'?",
    shortQ: "The User Profile Service failed the sign-in: ProfileList and recovery",
    title: "User Profile Service Failed the Sign-In: How to Fix | AutoCat",
    desc: "The User Profile Service failed the sign-in means Windows could not load your profile folder. Fix the ProfileList registry key (.bak, State, ProfileImagePath), or restore a profile.",
    keywords: "the user profile service service failed the sign-in, user profile cannot be loaded, profilelist .bak fix, windows 11 user profile service failed, state value profilelist, profileimagepath regedit, temporary profile windows 10 fix, user profile service event 1508",
    lede: "Windows loads your desktop, files and settings from a profile folder under C:\\Users. When it cannot — because the folder is missing, the registry's pointer to it is wrong, or the profile is locked or damaged — it stops at the sign-in screen with The User Profile Service service failed the sign-in. The registry key that maps your account to the folder has a well-known repair (the ProfileList .bak entry), and the folder itself must be left untouched until it is backed up.",
    short: [
      { b: "Windows could not load your profile folder.", t: "The User Profile Service (ProfSvc) reads HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\ProfileList to find your profile folder. A missing folder, a wrong ProfileImagePath or a leftover .bak key stops the logon." },
      { b: "Sign in as another administrator first.", t: "From a second admin account (or Safe Mode), back up C:\\Users\\&lt;you&gt;, then fix the ProfileList key: a .bak pair usually means the profile was flagged as damaged; rename it back and set State = 0." },
      { b: "Do not delete the folder.", t: "The folder holds your Desktop, Documents and app data. Copy it somewhere safe before changing any registry value or creating a new profile." }
    ],
    blocks: [
      {
        h: "What the ProfileList key stores",
        p: [
          "Under <code>HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\ProfileList</code> each user account has a subkey named by its SID (for example <code>S-1-5-21-...-1001</code>). Inside are a few values: <b>ProfileImagePath</b> — the folder, <code>C:\\Users\\Name</code>; <b>State</b> — flags; and <b>RefCount</b>. When Windows decides a profile is damaged it renames the key to <code>&lt;SID&gt;.bak</code> and creates a fresh one, or leaves the .bak beside a new empty key — and the next sign-in fails or lands in a temporary profile."
        ],
        table: {
          head: ["Value", "Normal", "What a problem looks like"],
          rows: [
            ["<code>ProfileImagePath</code>", "<code>C:\\Users\\YourName</code>", "points at a folder that was renamed or deleted"],
            ["<code>State</code>", "0", "non-zero on the key that was flagged damaged"],
            ["<code>RefCount</code>", "0 or 1", "a leftover count on a .bak key"],
            ["key name", "<code>S-1-5-21-...-1001</code>", "a duplicate <code>...-1001.bak</code> beside it"]
          ]
        }
      },
      {
        h: "The registry fix, step by step",
        ol: [
          "Sign in with another administrator account (create one if needed: sign in as the built-in Administrator from Safe Mode, or use a second admin account).",
          "Open File Explorer and back up <code>C:\\Users\\YourName</code> to a USB drive or another folder — copy, not move.",
          "Run <code>regedit</code> as administrator and go to <code>HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\ProfileList</code>.",
          "Look for a key ending in <code>.bak</code> that matches your SID. If the plain SID key also exists, rename it to <code>&lt;SID&gt;.old</code>; rename the <code>.bak</code> key to the plain SID (delete the <code>.bak</code> part).",
          "In the restored key, set <b>State</b> to <code>0</code> (DWORD) and <b>RefCount</b> to <code>0</code>, and confirm <b>ProfileImagePath</b> is the real folder, <code>C:\\Users\\YourName</code>.",
          "Sign out and sign back in as the affected account. If the folder was missing, the ProfileImagePath tells Windows where to look — restore the folder to that path first."
        ],
        code: {
          lines: [
            "# from an administrator PowerShell, list profile keys and their paths:",
            "Get-ChildItem 'HKLM:\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\ProfileList' |",
            "  ForEach-Object {",
            "    $p = (Get-ItemProperty $_.PSPath).ProfileImagePath",
            "    \"$($_.PSChildName)  ->  $p\"",
            "  }",
            "",
            "# example:",
            "# S-1-5-21-1234567890-...-1001       ->  C:\\Users\\junyeol",
            "# S-1-5-21-1234567890-...-1001.bak   ->  C:\\Users\\junyeol"
          ]
        }
      },
      {
        h: "If there is no .bak key — the folder was moved or lost",
        p: [
          "When ProfileImagePath points at a folder that no longer exists (renamed, moved to another drive, or deleted), the service cannot load it. Restore the folder to the path, or correct ProfileImagePath to where the folder actually is. A profile folder moved to another drive needs the right permissions: the account must own it, which is why the fix below re-grants it.",
          "If the profile was corrupted by a Windows update or crash and there is no usable backup, create a new profile and copy the old folder's contents into it from the second admin account: Desktop, Documents, Downloads, Pictures, and the app data you need from AppData\\Roaming."
        ],
        code: {
          lines: [
            "# give the user's account ownership of a restored profile folder:",
            "icacls \"C:\\Users\\YourName\" /grant \"YourAccount:(OI)(CI)F\" /T",
            "",
            "# start in Safe Mode (hold Shift while clicking Restart) to sign in as an administrator",
            "sysdm.cpl   # System -> Advanced -> User Profiles -> Settings -> Copy To..."
          ]
        }
      },
      {
        h: "What the Event Log says and other fixes",
        ul: [
          "<b>Event ID 1508 / 1511 / 1518 in Application log</b> under User Profile Service: 1508 says Windows could not load the profile; 1511 a temporary profile was assumed; 1518 a roaming profile error. The message names the folder or profile type.",
          "<b>System Restore</b> to a date before the failure, if the PC has a restore point, repairs a registry that was changed by an update or by cleanup software.",
          "<b>SFC and DISM</b> repair the User Profile Service's own files if they are damaged: DISM /Online /Cleanup-Image /RestoreHealth then sfc /scannow, from the second admin account.",
          "<b>A disk error</b> on C: can make the profile folder unreadable; run chkdsk C: /f from WinRE if the error appeared after an unexpected shutdown.",
          "<b>Temporary profile on every sign-in</b> means Windows is creating a throwaway folder each time (Event 1511). The ProfileList repair above (State 0, correct ProfileImagePath) is the fix in most of those cases."
        ]
      }
    ],
    faq: [
      { q: "What does The User Profile Service failed the sign-in mean?", a: "Windows could not load your user profile folder at sign-in, usually because the ProfileList registry key points at a missing or renamed folder, or a leftover .bak key marks the profile as damaged. It is a profile mapping problem, not a wrong password." },
      { q: "How do I fix the ProfileList .bak issue?", a: "Sign in with another administrator account, back up C:\\Users\\YourName, open regedit as administrator and go to HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\ProfileList. Rename the plain SID key to .old, remove the .bak suffix from the .bak key, set State and RefCount to 0, and sign in again." },
      { q: "Will I lose my files?", a: "Not if you copy the profile folder before changing anything. The registry fix does not touch files. If the folder itself is missing, restore it to the ProfileImagePath location. If the profile is unusable and a new one is created, copy Desktop, Documents, Pictures, Downloads and AppData\\Roaming from the old folder." },
      { q: "Why does Windows keep signing me in to a temporary profile?", a: "Event 1511 means Windows created a temporary profile because the real one could not be loaded. Fix the ProfileList key (correct ProfileImagePath, State 0, no .bak pair) and restart; the profile is then loaded again. Changes made during a temporary session are lost when you sign out, so copy them out first." },
      { q: "Can System Restore fix it?", a: "Sometimes — if the failure followed a registry change or an update, restoring to a point before it can bring back the ProfileList key. It does not recover files deleted from C:\\Users, and it can undo installed programs, so use it after the backup." }
    ],
    links: [
      { h: "/qa/windows-0x80070002-file-not-found.html", t: "0x80070002 file not found", d: "The error code that often accompanies a missing profile folder — and how to read it from the event log." },
      { h: "/qa/windows-0x80070005-access-is-denied.html", t: "0x80070005 Access is denied", d: "When the profile folder exists but the account cannot access it." },
      { h: "/qa/windows-sfc-scannow-dism-restorehealth.html", t: "SFC and DISM repair", d: "Repair the User Profile Service files when the registry key itself is fine." },
      { h: "/qa/windows-0xc0000142-dll-initialization-failed.html", t: "0xc0000142 DLL initialization failed", d: "Another logon-time failure — a DLL failing at startup rather than a profile problem." }
    ]
  },

  /* ------------------------------------------------------------------ 28 */
  {
    slug: "windows-printer-error-0x0000011b",
    group: "windows",
    date: "2026-12-20",
    tag: "Windows · printers",
    question: "How do I fix printer error 0x0000011b when adding a network printer?",
    shortQ: "Printer error 0x0000011b: the RPC printing security change",
    title: "Printer Error 0x0000011b: How to Fix Network Printing | AutoCat",
    desc: "0x0000011b appeared when Windows Update changed printer RPC authentication (CVE-2021-1678). Install updates, set RpcAuthnLevelPrivacyEnabled to 0 on the print server, or use a direct IP port.",
    keywords: "0x0000011b, printer error 0x0000011b fix, windows cannot connect to the printer operation failed 0x0000011b, rpcauthnlevelprivacyenabled, kb5005565 printer, network printer windows 11, print spooler restart, cve-2021-1678 printer",
    lede: "0x0000011b is the error Windows shows when adding or printing to a shared network printer and the print spooler's remote procedure call is rejected. It appeared after the September 2021 updates enforced a stricter RPC authentication level (CVE-2021-1678) by default. The fix is either to bring both machines up to date, or — on a home or small-office network without a domain — to set one registry value on the print server, or to connect to the printer by IP instead of through sharing.",
    short: [
      { b: "It is the printer RPC authentication change.", t: "Windows updates from 2021 enabled RpcAuthnLevelPrivacyEnabled=1 by default, requiring a higher RPC authentication level for network printing. Older clients, or shares without domain Kerberos, fail the connection with 0x0000011b." },
      { b: "First: update both computers.", t: "Install all Windows updates on the print server and the PC. Microsoft released later fixes for the 0x0000011b side effects; a fully updated pair often prints again." },
      { b: "Or set the server's registry value to 0.", t: "On the computer sharing the printer: HKLM\\SYSTEM\\CurrentControlSet\\Control\\Print → DWORD RpcAuthnLevelPrivacyEnabled = 0 → restart the Print Spooler. This lowers that CVE's protection — decide knowingly." }
    ],
    blocks: [
      {
        h: "What changed in 2021",
        p: [
          "The January 2021 update for CVE-2021-1678 added a registry value, <code>RpcAuthnLevelPrivacyEnabled</code>, under <code>HKLM\\SYSTEM\\CurrentControlSet\\Control\\Print</code>, to raise the RPC authentication level for network printing. In September 2021 Microsoft enforced the setting by default on updated systems. On a home or workgroup network — where there is no Active Directory Kerberos to authenticate the print connection — connecting to a shared printer then failed with <b>Windows cannot connect to the printer. Operation failed with error 0x0000011b</b>.",
          "Windows 11 22H2 and later changed print RPC further: RPC over TCP is the default and RPC over Named Pipes is off. Microsoft's guidance is to allow RPC over TCP (port 135 and ephemeral ports 49152–65535) between the machines, and to enable Named Pipes only when needed."
        ],
        table: {
          head: ["Setting", "Value", "Effect"],
          rows: [
            ["<code>RpcAuthnLevelPrivacyEnabled</code> on the print server", "1 (default since Sept 2021)", "stricter RPC authentication; workgroup shares may return 0x0000011b"],
            ["the same value", "0", "old behaviour for that CVE; the print share usually connects again"],
            ["Windows 11 RPC over Named Pipes (policy or registry)", "enabled if your clients need it", "Non-default; only for environments where RPC over TCP is not possible"],
            ["Firewall", "TCP 135 and 49152–65535 open on the server", "RPC over TCP can reach the spooler"]
          ]
        }
      },
      {
        h: "The registry fix on the print server (workgroup networks)",
        p: [
          "Run as administrator on the <b>computer that shares the printer</b> (the print server), not only on the PC that fails. Setting the value on the client alone is not enough unless the server is a Windows 11 22H2+ machine using RPC over Named Pipes."
        ],
        code: {
          lines: [
            "reg add \"HKLM\\SYSTEM\\CurrentControlSet\\Control\\Print\" /v RpcAuthnLevelPrivacyEnabled /t REG_DWORD /d 0 /f",
            "",
            "# restart the print spooler so the change is read:",
            "net stop spooler",
            "net start spooler",
            "",
            "# check the value:",
            "reg query \"HKLM\\SYSTEM\\CurrentControlSet\\Control\\Print\" /v RpcAuthnLevelPrivacyEnabled"
          ]
        },
        note: "This turns off the mitigation for CVE-2021-1678 on that machine. It is the usual choice on a trusted home or small-office LAN; in a company network the right answer is to update all clients or move to RPC over TCP, not to disable the protection."
      },
      {
        h: "The other fixes, in order",
        ol: [
          "<b>Update Windows on both machines.</b> Settings → Windows Update → Check for updates on the print server and on the PC, then reboot both.",
          "<b>Restart the Print Spooler and clear the spool folder.</b> net stop spooler, delete C:\\Windows\\System32\\spool\\PRINTERS\\* (queued jobs), net start spooler.",
          "<b>Connect by IP instead of a share.</b> Control Panel → Devices and Printers → Add a printer → Add a local printer → Create a new port: Standard TCP/IP Port → the printer's address. This bypasses SMB sharing and the RPC path entirely and is the most reliable small-office setup.",
          "<b>Check the Windows 11 22H2 RPC settings</b> when a Windows 11 22H2+ print server is sharing: Microsoft's guidance allows RPC over Named Pipes through Group Policy (Computer Configuration → Administrative Templates → Printers → Configure RPC connection settings) or the registry <code>RpcUseNamedPipeProtocol = 1</code>.",
          "<b>Open the firewall ports for RPC over TCP:</b> TCP 135 (RPC Endpoint Mapper) and 49152–65535 on the print server, or configure a fixed RPC port range.",
          "<b>Make sure both machines see the network as Private</b>, and that File and Printer Sharing is enabled in Windows Security → Firewall."
        ],
        code: {
          lines: [
            "# direct IP printer port via PowerShell:",
            "Add-PrinterPort -Name \"Printer-192.168.0.50\" -PrinterHostAddress \"192.168.0.50\"",
            "Add-Printer -Name \"Office Printer\" -DriverName \"Brother HL-L2350DW series\" -PortName \"Printer-192.168.0.50\"",
            "",
            "# list printers and their ports:",
            "Get-Printer | Format-Table Name, DriverName, PortName, Shared"
          ]
        }
      },
      {
        h: "If it is a different error number",
        ul: [
          "<b>0x00000bcb</b> — the spooler or a dependency failed to start; restart the Print Spooler and Print Workflow services.",
          "<b>0x0000011c</b> — the network path cannot be reached; check the server is on and the firewall.",
          "<b>0x80070005</b> — a permission problem, typically credentials for the share; open Credential Manager and remove or update the saved entry for the server.",
          "<b>0x0000007a / 0x00000709</b> — the old \"operation could not be completed\" errors; installing the current printer driver from the manufacturer on both machines usually clears them."
        ]
      }
    ],
    faq: [
      { q: "What is printer error 0x0000011b?", a: "A Windows error when connecting to a shared network printer, caused by the stricter RPC authentication level (RpcAuthnLevelPrivacyEnabled) enforced from September 2021 for CVE-2021-1678. Workgroup networks without domain Kerberos fail the print connection." },
      { q: "How do I fix 0x0000011b on Windows 11?", a: "Update both the print server and the PC first. If it persists on a workgroup network, add DWORD RpcAuthnLevelPrivacyEnabled = 0 under HKLM\\SYSTEM\\CurrentControlSet\\Control\\Print on the print server, restart the Print Spooler, and reconnect. Alternatively add the printer by its IP address." },
      { q: "Is setting RpcAuthnLevelPrivacyEnabled to 0 safe?", a: "It disables that one mitigation for CVE-2021-1678 on the machine. On a trusted home or small-office network the risk is small; on a company network use updates, RPC over TCP or IT policy instead. The value can be set back to 1 at any time." },
      { q: "Where do I set the registry value — on the server or on my PC?", a: "On the computer sharing the printer (the print server). That is the machine enforcing the authentication level. On a Windows 11 22H2+ server you can instead enable RPC over Named Pipes by policy or the RpcUseNamedPipeProtocol value." },
      { q: "Why did the printer stop working after a Windows update?", a: "The update enforced the new RPC authentication. Updating every computer to current often resolves it; otherwise the registry value on the server or a direct IP printer port is the workaround." }
    ],
    links: [
      { h: "/qa/windows-network-folder-0x800704cf.html", t: "0x800704cf: network folder unreachable", d: "The other workgroup networking error: a shared folder that cannot be reached by name." },
      { h: "/qa/another-program-is-currently-using-this-file.html", t: "Another program is using this file", d: "When a print job is stuck because the spool folder or driver file is held open by another process." },
      { h: "/qa/windows-0x80070005-access-is-denied.html", t: "0x80070005 Access is denied", d: "Permission and credential failures when connecting to a shared device." },
      { h: "/qa/windows-disk-write-protected.html", t: "The disk is write-protected", d: "If the printer accepts a USB drive for direct printing and the drive refuses to be written." }
    ]
  },

  /* ------------------------------------------------------------------ 29 */
  {
    slug: "windows-network-folder-0x800704cf",
    group: "windows",
    date: "2026-12-20",
    tag: "Windows · network",
    question: "How do I fix error 0x800704cf when opening a shared network folder?",
    shortQ: "0x800704cf: the network location cannot be reached",
    title: "Error 0x800704cf: Cannot Access Network Folder (Fix) | AutoCat",
    desc: "0x800704cf is ERROR_NETWORK_UNREACHABLE (Win32 1231): Windows cannot reach the network location. Test by IP vs name, check the network profile, start the network services and reset the stack.",
    keywords: "0x800704cf, network location cannot be reached, error 0x800704cf fix, cannot access shared folder windows 11, windows cannot access \\\\server\\share 0x800704cf, network list service, function discovery resource publication, smb netbios, enable netbios over tcp ip",
    lede: "0x800704cf is the HRESULT for Win32 error 1231, ERROR_NETWORK_UNREACHABLE — the network location cannot be reached. Windows could not find a route or could not resolve the name for the shared folder you opened. The quick split is name versus IP: if \\\\192.168.0.10\\share opens and \\\\PC-NAME\\share does not, the problem is name resolution (NetBIOS, services, the network profile), not the network cable.",
    short: [
      { b: "It is Win32 error 1231: network unreachable.", t: "0x800704cf = ERROR_NETWORK_UNREACHABLE (decimal 2147943631). Windows could not resolve or reach the location — the folder may be fine and the name resolution or network profile is wrong." },
      { b: "Open the share by IP address to split the cause.", t: "In File Explorer type \\\\192.168.0.10\\share (the server's IP). If that opens and \\\\SERVERNAME\\share fails, the network path is fine and name discovery is the problem." },
      { b: "Then fix network discovery, services and the profile.", t: "Set the network profile to Private, turn on Network discovery and File and Printer Sharing, start the Function Discovery and Network List services, and reset the network stack if needed." }
    ],
    blocks: [
      {
        h: "Reading the code",
        p: [
          "Like 0x80070005, the low 16 bits carry the Win32 error: <code>0x800704cf</code> → <code>0x04CF</code> = 1231, ERROR_NETWORK_UNREACHABLE (\"The network location cannot be reached\"). Windows shows it as <b>Windows cannot access \\\\server\\share — You can't access this shared folder because your organization's security policies block unauthenticated guest access</b> in some builds, or simply with the error code."
        ],
        table: {
          head: ["Code", "Win32", "Meaning", "Usual cause"],
          rows: [
            ["<code>0x800704cf</code>", "1231", "ERROR_NETWORK_UNREACHABLE", "name resolution, wrong profile, network services stopped, VPN"],
            ["<code>0x80070035</code>", "53", "ERROR_BAD_NETPATH", "the network path was not found — SMB server off, firewall, wrong share name"],
            ["<code>0x80004005</code>", "—", "E_FAIL (unspecified)", "SMB1 disabled, guest access blocked, credentials"],
            ["<code>0x80070005</code>", "5", "ERROR_ACCESS_DENIED", "wrong credentials or share permissions"],
            ["<code>0x80070043</code>", "67", "ERROR_BAD_NET_NAME", "the share name does not exist on that server"]
          ]
        }
      },
      {
        h: "Test by IP and by name",
        p: [
          "Open Command Prompt and run the three checks below. They tell you whether the server is reachable at all, whether the name resolves, and whether SMB port 445 answers."
        ],
        code: {
          lines: [
            "ping 192.168.0.10                 # is the server's IP reachable at all?",
            "ping SERVERNAME                   # does the name resolve to that IP?",
            "nslookup SERVERNAME               # shown by your DNS server?",
            "Test-NetConnection 192.168.0.10 -Port 445   # is the SMB port open?",
            "",
            "# open the share by IP:",
            "\\\\192.168.0.10\\share",
            "",
            "# map it to a drive letter:",
            "net use Z: \\\\192.168.0.10\\share /persistent:yes"
          ]
        }
      },
      {
        h: "The fixes, in order",
        ol: [
          "<b>Set the network profile to Private.</b> Settings → Network &amp; internet → Wi-Fi/Ethernet → the network's properties → Network profile type → Private. On Public, Windows blocks network discovery by default.",
          "<b>Turn on discovery and sharing.</b> Control Panel → Network and Sharing Center → Change advanced sharing settings → Private: turn on Network discovery and File and printer sharing; also under All networks turn off password-protected sharing if the share has no password (home LAN only).",
          "<b>Start the discovery and network services.</b> Run services.msc and set these to Automatic and Start if stopped: Function Discovery Provider Host (fdPHost), Function Discovery Resource Publication (FDResPub), SSDP Discovery (SSDPSRV), UPnP Device Host (upnphost), Network Location Awareness (NLA), Network List Service (netprofm), TCP/IP NetBIOS Helper (lmhosts), Workstation (LanmanWorkstation).",
          "<b>Enable NetBIOS over TCP/IP.</b> Adapter properties → IPv4 → Advanced → WINS → Enable NetBIOS over TCP/IP. Old workgroup names rely on it when DNS does not resolve the short name.",
          "<b>Enter credentials in Credential Manager.</b> Control Panel → Credential Manager → Windows Credentials → add or edit the entry for the server's IP or name. Remove stale entries first.",
          "<b>Reset the network stack.</b> Administrator Command Prompt: netsh winsock reset, netsh int ip reset, ipconfig /flushdns, then restart.",
          "<b>Disconnect VPNs and disable metered connections</b> that route local traffic away, and make sure the PC and the server are on the same subnet (compare ipconfig's subnet mask).",
          "<b>If it is a NAS or another OS:</b> check the SMB protocol version it offers (SMB1 is off by default in Windows 11 — enable the SMB 1.0 client only as a last resort) and its user permissions."
        ]
      },
      {
        h: "The Windows 11 guest-access message",
        p: [
          "Windows 10 1709+ and Windows 11 block unauthenticated SMB guest access by default. A NAS share with guest access enabled on the NAS can show 0x800704cf or 0x80004005 on Windows 11 even though it works on the phone. The proper fix is to create a user account on the NAS and connect with those credentials (Credential Manager), not to turn guest access back on for the whole PC. If the share must stay guest-only on a trusted home network, the policy is Computer Configuration → Administrative Templates → Network → Lanman Workstation → Enable insecure guest logons (or the registry value <code>AllowInsecureGuestAuth = 1</code> under the Workstation service's Parameters key)."
        ]
      },
      {
        h: "Checking SMB from PowerShell",
        p: [
          "Two cmdlets show what the client has open and whether the SMB client is healthy. If Get-SmbConnection works with the IP address and not the name, you have proved the name-resolution split and can go straight to the services and NetBIOS steps."
        ],
        code: {
          lines: [
            "Get-SmbConnection",
            "Get-SmbShare          # on the server: which shares exist",
            "Get-SmbShareAccess -Name share   # who is allowed",
            "",
            "# restart the SMB client and network services:",
            "Restart-Service LanmanWorkstation, FDResPub, fdPHost, netprofm -ErrorAction SilentlyContinue"
          ]
        },
        note: "If ping by IP fails too, the problem is the network itself (cable, Wi-Fi, router isolation, the other PC being off or asleep) rather than Windows sharing. Check the server is powered on and on the same Wi-Fi band or switch."
      }
    ],
    faq: [
      { q: "What is error 0x800704cf?", a: "ERROR_NETWORK_UNREACHABLE (Win32 1231): Windows could not reach the network location you opened. It usually means the name could not be resolved or the network path is blocked by the network profile, stopped discovery services or a VPN — not necessarily a broken cable." },
      { q: "How do I fix 0x800704cf in Windows 11?", a: "Open the share by IP address (\\\\ip\\share) to see whether name resolution is the problem. Set the network profile to Private, turn on Network discovery and File and printer sharing, start Function Discovery, Network List and TCP/IP NetBIOS services, enable NetBIOS over TCP/IP, and reset Winsock if needed." },
      { q: "Why can I reach the share by IP but not by computer name?", a: "Name resolution: the short name is looked up by NetBIOS or DNS, and one of them is off or wrong. Enable NetBIOS over TCP/IP, make sure the Function Discovery and TCP/IP NetBIOS Helper services are running, and check that both PCs use the same DNS (the router)." },
      { q: "Does SMB1 need to be enabled?", a: "Usually no. Windows 11 disables the SMB1 client because it is insecure. A very old NAS or router USB share that only speaks SMB1 may need the SMB 1.0/CIFS client feature or firmware update — but enabling it weakens the PC, so try SMB2/3 settings on the NAS first." },
      { q: "Why do some shares show a guest-access message on Windows 11?", a: "Windows blocks unauthenticated SMB guest access by default. Create a user account on the NAS and connect with those credentials, or on a trusted home LAN enable the insecure guest logons policy for that share." }
    ],
    links: [
      { h: "/qa/chrome-dns-probe-finished-nxdomain.html", t: "DNS_PROBE_FINISHED_NXDOMAIN", d: "The browser-side version of name resolution failure, with nslookup tests." },
      { h: "/qa/windows-printer-error-0x0000011b.html", t: "Printer error 0x0000011b", d: "The other workgroup sharing error — shared printers and the RPC authentication change." },
      { h: "/qa/windows-0x80070005-access-is-denied.html", t: "0x80070005 Access is denied", d: "When the share is reachable but the credentials or permissions are refused." },
      { h: "/cheatsheets/ipv4-subnet-cidr-cheatsheet.html", t: "IPv4 and subnet cheat sheet", d: "Subnet masks and gateways for checking that both computers are on the same LAN." }
    ]
  },

  /* ------------------------------------------------------------------ 30 */
  {
    slug: "windows-disk-write-protected",
    group: "windows",
    date: "2026-12-20",
    tag: "Windows · disks",
    question: "How do I remove write protection from a USB drive or disk on Windows?",
    shortQ: "The disk is write-protected: switch, diskpart, registry and failing media",
    title: "The Disk Is Write-Protected: How to Remove It (Windows) | AutoCat",
    desc: "This disk is write-protected or the disk is read-only: check the physical lock switch, clear the diskpart readonly attribute, remove the StorageDevicePolicies WriteProtect value and test the drive.",
    keywords: "the disk is write-protected, remove write protection usb, diskpart attributes disk clear readonly, storage device policies writeprotect, cannot format write protected usb, set-disk isreadonly false, sd card write protected, usb read only windows 11",
    lede: "A USB stick or SD card that refuses every copy and format with The disk is write-protected is in one of two states: a write-protection setting (a physical switch, the disk's readonly attribute, or a registry policy) is on, or the media itself has failed and switched to read-only to protect what remains. The first kind is reversible in a minute; the second means copy your files off now and replace the drive.",
    short: [
      { b: "Check the physical lock first.", t: "Full-size SD adapters and some USB readers have a tiny lock switch on the side. If it is in Lock, the card is read-only at the hardware level and no Windows setting will change it." },
      { b: "Clear the readonly attribute with diskpart.", t: "diskpart → list disk → select disk N → attributes disk clear readonly. In PowerShell the same is Set-Disk -Number N -IsReadOnly $false. Then retry the copy or format." },
      { b: "Check the registry policy, then suspect the drive.", t: "HKLM\\SYSTEM\\CurrentControlSet\\Control\\StorageDevicePolicies\\WriteProtect should be 0 or absent. If software settings are clear and the drive still refuses, the flash controller has likely failed — back up its contents and replace it." }
    ],
    blocks: [
      {
        h: "The four causes and how to tell them apart",
        table: {
          head: ["Cause", "Test", "Fix"],
          rows: [
            ["SD adapter / reader lock switch", "move the switch on the adapter or card; try another reader", "slide it back to the unlocked position"],
            ["disk readonly attribute in Windows", "<code>diskpart → attributes disk</code> shows <i>Read-only</i>", "attributes disk clear readonly"],
            ["registry policy WriteProtect = 1", "<code>reg query ...\\StorageDevicePolicies</code>", "set the value to 0 or delete it, reboot"],
            ["failing flash memory / USB controller", "works read-only on every PC; chkdsk errors; files show as damaged", "copy the files off now, replace the drive"],
            ["BitLocker / encryption", "the drive asks for a password or shows as locked", "unlock it in BitLocker settings first"],
            ["disk full or file system error", "not enough space, or chkdsk reports errors", "free space or run <code>chkdsk X: /f</code>"]
          ]
        }
      },
      {
        h: "Step 1: diskpart and PowerShell — clear the readonly attribute",
        p: [
          "Open Command Prompt as administrator. Be careful with the disk number: <code>list disk</code> shows every drive in the PC including your system disk. Select the USB drive by its size and removable type."
        ],
        code: {
          lines: [
            "diskpart",
            "  list disk",
            "  select disk 2          # <- the USB drive: check its size and that it is removable",
            "  attributes disk",
            "    Current Read-only State : Yes",
            "  attributes disk clear readonly",
            "  attributes disk",
            "    Current Read-only State : No",
            "  exit",
            "",
            "# PowerShell equivalent:",
            "Get-Disk | Format-Table Number, FriendlyName, Size, BusType, IsReadOnly",
            "Set-Disk -Number 2 -IsReadOnly $false",
            "",
            "# check the volume's own read-only flag too:",
            "Get-Volume -DriveLetter E | Format-List DriveLetter, FileSystem, Size, SizeRemaining",
            "fsutil volume diskfree E:"
          ]
        }
      },
      {
        h: "Step 2: the registry policy",
        p: [
          "Windows has a policy that can make removabledisks read-only. Third-party tools and some IT scripts set it. Check the key and set the value to 0 (or delete the value) and reboot — the setting is read at boot."
        ],
        code: {
          lines: [
            "reg query \"HKLM\\SYSTEM\\CurrentControlSet\\Control\\StorageDevicePolicies\" /v WriteProtect",
            "",
            "# set it to 0 (write allowed):",
            "reg add \"HKLM\\SYSTEM\\CurrentControlSet\\Control\\StorageDevicePolicies\" /v WriteProtect /t REG_DWORD /d 0 /f",
            "",
            "# or delete the value:",
            "reg delete \"HKLM\\SYSTEM\\CurrentControlSet\\Control\\StorageDevicePolicies\" /v WriteProtect /f",
            "",
            "# reboot, then test a copy to the drive."
          ]
        },
        note: "If the StorageDevicePolicies key does not exist, that policy is not the cause. Do not create it. Look at diskpart and the hardware first."
      },
      {
        h: "Step 3: if the drive still refuses — failing media",
        p: [
          "Flash memory has a controller that switches the whole device to read-only when it cannot write reliably any more — worn blocks, bad spare blocks, or a controller error. This is a deliberate data-preservation state, not a Windows setting. Signs: the read-only state returns after you clear it, the same card is read-only on another PC or a camera, chkdsk reports bad sectors, or writes fail at the same point every time.",
          "In that case: copy everything off the drive right now, verify the copies open, then replace it. Do not try to format it as a repair — formatting a dying drive wastes what is left of its life."
        ],
        code: {
          lines: [
            "# check the file system and the drive's health:",
            "chkdsk X: /f",
            "Get-PhysicalDisk | Format-Table FriendlyName, MediaType, HealthStatus, OperationalStatus",
            "",
            "# last chance to copy files off in Windows:",
            "robocopy X:\\ D:\\backup-usb\\ /E /COPY:DAT /R:1 /W:1"
          ]
        }
      },
      {
        h: "When you want to format it anyway",
        p: [
          "If the drive is healthy and the write protection is cleared, formatting restores it to a normal writable drive — remember that formatting erases what is on it, so copy the files off first. The error <b>You cannot format this volume — The disk is write-protected</b> in this situation is the same readonly state: clear it with diskpart, then format."
        ],
        code: {
          lines: [
            "diskpart",
            "  list disk",
            "  select disk 2",
            "  clean                 # removes every partition on that disk",
            "  create partition primary",
            "  format fs=exfat quick label=USB",
            "  assign letter=E",
            "  exit"
          ]
        },
        warn: "diskpart clean and format erase every file on the selected disk, and selecting the wrong disk number destroys your PC's system disk. Run list disk again and confirm the size and type before typing select disk."
      }
    ],
    faq: [
      { q: "Why does Windows say the disk is write-protected?", a: "Either write protection is on — a physical lock switch on an SD adapter or reader, the disk's readonly attribute, or the StorageDevicePolicies WriteProtect registry value — or the flash drive has failed and the controller switched itself to read-only." },
      { q: "How do I remove write protection from a USB drive?", a: "Check the physical switch, then in an administrator Command Prompt run diskpart → list disk → select disk N → attributes disk clear readonly. In PowerShell, Set-Disk -Number N -IsReadOnly $false. If the state returns or the drive is read-only on other PCs, the drive is failing." },
      { q: "What is the StorageDevicePolicies WriteProtect registry value?", a: "A registry DWORD under HKLM\\SYSTEM\\CurrentControlSet\\Control\\StorageDevicePolicies that makes removable disks read-only when set to 1. Set it to 0 or delete it and reboot. If the key does not exist, it is not the cause." },
      { q: "Is a write-protected USB drive broken?", a: "Not necessarily. Clearing the switch and the Windows readonly attribute restores a healthy drive. If the drive keeps returning to read-only, shows chkdsk errors or is read-only on every computer, the flash controller has probably failed to preserve the data — copy the files off and replace it." },
      { q: "Why can't I format a write-protected disk?", a: "Because a format is a write. Clear the write protection first (diskpart attributes disk clear readonly, registry value 0), then format with diskpart clean and format. If the drive is a failing flash device it will remain read-only regardless." }
    ],
    links: [
      { h: "/errors/erofs-read-only-file-system.html", t: "EROFS: read-only file system", d: "The same read-only condition seen by Linux and Node scripts, with the mount and permission checks." },
      { h: "/qa/the-file-is-too-large-for-the-destination-file-system.html", t: "The file is too large for the destination file system", d: "The FAT32 4 GB limit — a different reason a USB drive rejects a file." },
      { h: "/errors/enospc-no-space-left-on-device.html", t: "ENOSPC: no space left on device", d: "When the drive is writable but full rather than write-protected." },
      { h: "/qa/another-program-is-currently-using-this-file.html", t: "Another program is using this file", d: "When a single file will not delete or copy, but the disk itself is writable." }
    ]
  }
];
