// Deep Career Track Part 1: Linux & Bash Scripting, Git & GitLab CI/CD, Docker & Containers

export const trackLinuxGitDocker = [
    {
        id: 'linux-bash',
        title: 'Linux & Bash Scripting',
        category: 'career-track',
        trackOrder: 1,
        priority: 'Appears in almost every job',
        icon: '🐧',
        description: 'Go from zero to confident in Linux internals, permissions, processes, networking, CLI log forensics, and production Bash automation.',
        estimatedTime: '10 hours',
        topics: [
            {
                id: 'linux-filesystem-permissions',
                title: '1. Linux Filesystem, Users, Permissions & $PATH',
                level: 'Foundations',
                readTime: '30 min',
                content: `
# Linux Filesystem, Users, Permissions & $PATH

## Why Every Software Engineer Must Master Linux

Whether you become a **Python Automation Engineer, QA/SDET, DevOps Engineer, Backend Developer, or Embedded/Android Engineer**, your code runs on Linux:
- **GitLab CI / GitHub Actions** run your tests inside Linux containers.
- **Docker** containers are lightweight Linux environments.
- **Android** and **embedded automotive head units** run on the Linux kernel.
- **Production cloud servers** (AWS, GCP, Azure) are overwhelmingly Ubuntu/Debian/RHEL Linux.

If you only know how to click folders in Windows/macOS Finder, the moment a CI build fails or an embedded board refuses to boot, you are stuck. After this lesson, you will navigate any Linux server cleanly.

---

## 1. The Single-Tree Filesystem (FHS)

Windows splits storage by drive letters (\`C:\\\`, \`D:\\\`). Linux puts **everything under one single root directory \`/\`**, even USB drives, network shares, and hardware devices.

| Path | What Lives Here | Real Engineering Use |
| :--- | :--- | :--- |
| \`/\` | **Root** of the entire filesystem | Parent of every file and directory |
| \`/home/<user>\` (\`~\`) | Personal home directories | Your git repos, SSH keys (\`~/.ssh\`), \`~/.bashrc\` |
| \`/root\` | Home directory of the \`root\` superuser | Admin configs (separate from \`/home\`) |
| \`/etc\` | System & service configuration files | \`/etc/hosts\`, \`/etc/ssh/sshd_config\`, Nginx/Docker configs |
| \`/var/log\` | System & application log files | First place you look when a service crashes |
| \`/usr/bin\` & \`/usr/local/bin\` | Installed programs & user binaries | \`python3\`, \`git\`, \`pytest\`, \`cmake\` |
| \`/tmp\` | Temporary scratch space | Cleared on reboot; writable by all users |
| \`/dev\` | Hardware devices exposed as files | \`/dev/ttyUSB0\` (serial port!), \`/dev/null\` (black hole) |
| \`/proc\` | Virtual kernel/process info in RAM | \`/proc/cpuinfo\`, \`/proc/meminfo\`, \`/proc/<pid>/\` |

### Essential Navigation Commands
\`\`\`bash
pwd                     # Print working directory (where am I?)
ls -lah                 # List ALL files (-a hidden, -l details, -h human sizes)
cd /var/log             # Absolute path (starts with /)
cd ../src               # Relative path (.. = parent directory, . = current)
cd ~                    # Jump straight to your home directory
cd -                    # Toggle back to the PREVIOUS directory you were in!
mkdir -p app/logs/2026  # Create nested folders without failing if parent missing
cp -r src/ backup/      # Copy directory recursively
mv old.py new.py        # Rename OR move a file
rm -rf build/           # Force-delete directory recursively (NO Recycle Bin—careful!)
ln -s /opt/py312/bin/python3 /usr/local/bin/python  # Create symbolic link (shortcut)
\`\`\`

---

## 2. Users, Groups & \`sudo\`

Linux is a multi-user OS. Every file and every running process belongs to a **User (UID)** and a **Group (GID)**.
- \`whoami\` → Prints your current username.
- \`id\` → Prints your UID, primary GID, and all groups you belong to (e.g., \`docker\`, \`plugdev\` for USB/ADB devices!).
- \`sudo <command>\` → Runs a single command with **root** (administrator) privileges. Never log in permanently as \`root\`—one typo in \`rm -rf\` can wipe the whole OS.

---

## 3. Deep Dive: File Permissions (\`chmod\` & \`chown\`)

Run \`ls -la\` and inspect every single column:

\`\`\`text
-rwxr-xr--  1 asadullah devteam  2048 Dec 18 10:00 deploy.sh
│└┬┘└┬┘└┬┘  │    │        │       │       │            │
│ │  │  │   │    │        │       │       │            └─ Filename
│ │  │  │   │    │        │       │       └─ Last modified time
│ │  │  │   │    │        │       └─ Size in bytes
│ │  │  │   │    │        └─ Group owner
│ │  │  │   │    └─ User owner
│ │  │  │   └─ Hard link count
│ │  │  └─ Others (o): r-- (Read only = 4)
│ │  └─ Group (g): r-x (Read + Execute = 5)
│ └─ Owner (u): rwx (Read + Write + Execute = 7)
└─ File type (- = file, d = directory, l = symlink)
\`\`\`

### The Permission Math (Octal Notation)
Each permission letter is a binary bit:
- **\`r\` (Read) = 4**
- **\`w\` (Write) = 2**
- **\`x\` (Execute) = 1**
- **\`-\` (None) = 0**

Add them per group (Owner, Group, Others):
- \`755\` = \`rwxr-xr-x\` → Standard for **executable scripts & directories** (Owner full, everyone else read+run).
- \`750\` = \`rwxr-x---\` → Internal team script (Others get zero access).
- \`644\` = \`rw-r--r--\` → Standard for **data/code files** (Owner edits, everyone reads).
- \`600\` = \`rw-------\` → **SSH private keys (\`~/.ssh/id_ed25519\`)**! SSH refuses to work if your private key is readable by anyone else!

### What \`r\`, \`w\`, \`x\` Mean on a Directory vs. a File (Classic Trap!)
| Permission | On a Regular File | On a Directory |
| :--- | :--- | :--- |
| **\`r\` (Read)** | Read file contents (\`cat\`) | List filenames inside (\`ls\`) |
| **\`w\` (Write)** | Modify file contents | Create, rename, or **delete** files inside |
| **\`x\` (Execute)** | Run as a program/script | **Enter (\`cd\`)** and access files/inodes inside! |

> **Senior Gotcha #1:** Even if a file is \`644\`, if its *parent directory* has \`w\` permission for you, you can delete that file!
> **Senior Gotcha #2:** If you get \`Permission denied\` when running \`./myscript.sh\`, check \`ls -l myscript.sh\`—you probably forgot \`chmod +x myscript.sh\`.

\`\`\`bash
chmod +x run_tests.sh             # Add execute bit for everyone
chmod u+x,go-w script.sh          # Symbolic: owner +exec, group/others -write
chmod 600 ~/.ssh/id_ed25519       # Lock down SSH private key
sudo chown -R asad:devteam ./app  # Recursively change owner and group
\`\`\`

---

## 4. Environment Variables & How \`$PATH\` Works

When you type \`pytest\` in your terminal, Linux does **NOT** search your whole hard drive. It checks the colon-separated list of folders inside \`$PATH\` from **left to right**, and runs the **first** executable named \`pytest\` it finds.

\`\`\`bash
echo "$PATH"
# /home/asad/.venv/bin:/usr/local/bin:/usr/bin:/bin

which pytest        # Shows exact binary path (e.g., /home/asad/.venv/bin/pytest)
type cd             # Tells you whether a command is a shell builtin, alias, or binary
export ENV="staging" # Exports variable so child processes (Python, Bash) can read it
env                 # Prints all exported environment variables
\`\`\`

> **Why Virtual Environments (\`venv\`) Work:** Running \`source .venv/bin/activate\` simply prepends \`/your/project/.venv/bin\` to the **front** of \`$PATH\`, so \`python\` and \`pytest\` resolve to your isolated project tools before system \`/usr/bin\`!
                `,
                examples: [
                    {
                        title: 'Fixing Common Permission & PATH Issues in Real Life',
                        language: 'bash',
                        code: `# Scenario 1: You cloned a repo and the CI helper script won't execute
./scripts/run_ci.sh
# bash: ./scripts/run_ci.sh: Permission denied

chmod +x scripts/run_ci.sh
./scripts/run_ci.sh   # Works!

# Scenario 2: Wrong Python or pytest is running (global instead of venv)
which python3
# /usr/bin/python3  <-- Oops, venv isn't active!
source .venv/bin/activate
which python3
# /home/asad/project/.venv/bin/python3  <-- Fixed!

# Scenario 3: SSH complains "Permissions 0644 for id_ed25519 are too open"
chmod 600 ~/.ssh/id_ed25519`
                    }
                ],
                flashcards: [
                    {
                        question: 'What do the digits in `chmod 750 deploy.sh` mean?',
                        answer: 'Owner gets 7 (`rwx` = 4+2+1), Group gets 5 (`r-x` = 4+0+1), and Others get 0 (`---`).'
                    },
                    {
                        question: 'Why does SSH reject a private key with permissions `644`, and what should it be?',
                        answer: '`644` allows Group and Others to read the private key. SSH requires `600` (`rw-------`) so only the owner can read/write it.'
                    },
                    {
                        question: 'What does execute (`x`) permission do on a Linux directory?',
                        answer: 'It allows a user to traverse (`cd` into) the directory and access files inside it. Without `x`, even `r` cannot access file contents.'
                    },
                    {
                        question: 'How does activating a Python `venv` change which `python` or `pytest` runs?',
                        answer: 'It prepends the `.venv/bin` directory to the front of `$PATH`, so the shell finds the project’s binaries before system binaries.'
                    }
                ],
                quiz: [
                    {
                        question: 'Which numeric permission gives Owner read+write+execute, Group read+execute, and Others nothing?',
                        options: ['644', '755', '750', '700'],
                        correct: 2,
                        explanation: '4+2+1=7 (Owner), 4+0+1=5 (Group), 0=0 (Others) -> 750.'
                    },
                    {
                        question: 'Which command reveals the exact path of the `python3` executable that the shell will run?',
                        options: ['pwd python3', 'which python3', 'ls $PATH', 'cat /etc/python3'],
                        correct: 1,
                        explanation: '`which` searches `$PATH` in order and prints the exact path of the matching executable.'
                    },
                    {
                        question: 'Where should you look FIRST when debugging why a Linux daemon like Nginx or Docker failed to start?',
                        options: ['/tmp', '/var/log', '/usr/bin', '/dev'],
                        correct: 1,
                        explanation: '`/var/log` stores system and service log files (or `journalctl` for systemd logs).'
                    },
                    {
                        question: 'What is `/dev/null` used for in Linux commands?',
                        options: [
                            'Storing backup files permanently',
                            'A special device file that discards any output written to it',
                            'A configuration folder for network devices',
                            'The root user home directory'
                        ],
                        correct: 1,
                        explanation: 'Redirecting to `/dev/null` (e.g., `cmd >/dev/null 2>&1`) silently discards unwanted output.'
                    }
                ]
            },
            {
                id: 'linux-processes-networking',
                title: '2. Processes, Signals, Systemd & Linux Networking',
                level: 'Job-Ready',
                readTime: '30 min',
                content: `
# Processes, Signals, Systemd & Linux Networking

## 1. Programs vs. Processes vs. Threads

- **Program:** A passive file sitting on disk (e.g., \`/usr/bin/python3\`).
- **Process:** A live, running instance of a program in RAM with its own **PID (Process ID)**, virtual memory space, file descriptors, and environment variables.
- **Parent/Child Processes:** Every process (except PID 1, \`systemd\`/\`init\`) is spawned by a parent (**PPID**). When your terminal runs \`pytest\`, Bash is the parent and \`pytest\` is the child.

---

## 2. Inspecting CPU, Memory, Disk & Running Processes

When a test suite hangs or a build server runs out of disk/RAM, run these diagnostic commands immediately:

\`\`\`bash
ps aux                     # Snapshot of ALL running processes (user, PID, %CPU, %MEM, command)
ps aux | grep python       # Filter for Python processes
pgrep -af uvicorn          # Cleanly find PID + full command line of matching processes
top                        # Live CPU/RAM monitor (press 'q' to quit; 'M' sorts by memory)
htop                       # Enhanced interactive process viewer (if installed)
df -h                      # Disk space usage per mounted filesystem (-h = GB/MB)
du -sh *                   # Size of each folder in current directory (find what ate your disk!)
free -h                    # Free vs used RAM + swap
uptime                     # How long system has been up + 1/5/15-min CPU load averages
\`\`\`

> **Understanding Load Average (\`uptime\`):** On a 4-core CPU, a load average of \`4.0\` means all 4 cores are 100% busy. A load average of \`12.0\` means 8 processes are waiting in queue for CPU/disk!

---

## 3. Signals & Killing Processes Safely (\`SIGTERM\` vs \`SIGKILL\`)

Unix sends **signals** to tell processes to pause, reload config, or stop:

| Signal | Number | Keyboard / Command | Behavior |
| :--- | :--- | :--- | :--- |
| **\`SIGINT\`** | \`2\` | \`Ctrl + C\` | Interrupt from terminal (graceful stop) |
| **\`SIGTERM\`** | \`15\` | \`kill <PID>\` | **Polite termination request** (default). App can catch it, close DB/sockets, flush logs, and exit cleanly. |
| **\`SIGKILL\`** | \`9\` | \`kill -9 <PID>\` | **Kernel force-kill.** Cannot be caught or ignored. Use ONLY if \`SIGTERM\` fails—risks half-written files or orphaned locks! |
| **\`SIGHUP\`** | \`1\` | \`kill -1 <PID>\` | Hangup / often used by servers like Nginx to reload config without dropping connections. |

---

## 4. Background Jobs & \`systemd\` Services

\`\`\`bash
# Run a long command in background & keep it alive after SSH disconnect:
nohup python3 server.py > server.log 2>&1 &

# Managing real background OS services (daemons):
sudo systemctl status docker       # Is Docker running? View recent logs
sudo systemctl restart nginx       # Restart web server after config change
sudo systemctl enable postgresql   # Auto-start Postgres on boot
journalctl -u docker -n 50 --no-pager  # Last 50 systemd log lines for Docker
\`\`\`

---

## 5. Essential Linux Networking & Debugging

Every backend, DevOps, and QA engineer needs these 5 networking commands:

\`\`\`bash
# 1. Check which process is listening on port 8000 / 5432
ss -tulpn | grep 8000
# (or on macOS / lsof): lsof -i :8000

# 2. Test DNS resolution (does api.gitlab.com resolve to an IP?)
dig +short gitlab.com
nslookup gitlab.com

# 3. Test HTTP API endpoints & inspect status codes + headers
curl -i -s -X GET https://httpbin.org/get
curl -X POST http://localhost:8000/api/items \\
  -H "Content-Type: application/json" \\
  -d '{"name": "sensor-1"}'

# 4. SSH into remote Linux servers / test devices & copy files
ssh -i ~/.ssh/id_ed25519 ubuntu@192.168.1.50
scp ./dist/app.tar.gz ubuntu@192.168.1.50:/opt/app/
rsync -avz --progress ./build/ ubuntu@192.168.1.50:/opt/app/  # Only copies changed bytes!
\`\`\`
                `,
                examples: [
                    {
                        title: 'Real-World Incident: Port Already in Use & Disk Full Triage',
                        language: 'bash',
                        code: `# Problem: "OSError: [Errno 98] Address already in use" on port 8080
ss -tulpn | grep 8080
# Output shows PID 14322 (python3) holding :8080
kill -15 14322
sleep 2
# Verify it released the port:
ss -tulpn | grep 8080 || echo "Port 8080 is free!"

# Problem: CI runner fails with "No space left on device"
df -h
du -sh /var/lib/docker/* /tmp/* 2>/dev/null | sort -hr | head -n 5
docker system prune -f`
                    }
                ],
                flashcards: [
                    {
                        question: 'What is the difference between `kill <PID>` (SIGTERM) and `kill -9 <PID>` (SIGKILL)?',
                        answer: '`SIGTERM` (15) asks the process to shut down gracefully so it can flush buffers and close connections; `SIGKILL` (9) immediately terminates it at the kernel level with zero cleanup.'
                    },
                    {
                        question: 'How do you find which process is currently blocking TCP port 8080 on Linux?',
                        answer: 'Run `ss -tulpn | grep 8080` (or `lsof -i :8080`) to inspect listening sockets and their PIDs.'
                    },
                    {
                        question: 'What is the difference between `df -h` and `du -sh *`?',
                        answer: '`df -h` shows free/used disk space across mounted filesystems; `du -sh *` calculates the disk space consumed by each folder/file in the current directory.'
                    },
                    {
                        question: 'Why prefer `rsync` over `scp` when deploying or syncing large folders?',
                        answer: '`rsync` compares checksums/timestamps and transfers only modified diffs (with compression and resume support), making repeated syncs much faster.'
                    }
                ],
                quiz: [
                    {
                        question: 'Which command checks why a `systemd` service like `docker` failed using its service logs?',
                        options: ['cat /etc/docker', 'journalctl -u docker -n 50', 'df -h docker', 'chmod 755 docker'],
                        correct: 1,
                        explanation: '`journalctl -u <service>` prints the systemd journal logs for that exact service.'
                    },
                    {
                        question: 'Which `curl` flag sends an HTTP header such as `Authorization` or `Content-Type`?',
                        options: ['-d', '-H', '-X', '-i'],
                        correct: 1,
                        explanation: '`-H "Header: Value"` passes HTTP headers; `-d` sends request body data, `-X` sets the HTTP method.'
                    },
                    {
                        question: 'On a 4-core machine, what does a 1-minute load average of `8.0` indicate?',
                        options: [
                            'The machine is 8% busy',
                            'The CPU cores are overloaded with processes waiting in the run queue',
                            '8 GB of RAM is free',
                            'The disk has 8 bad sectors'
                        ],
                        correct: 1,
                        explanation: 'Load average ~1.0 per core is full utilization; 8.0 on 4 cores means ~2x capacity demand.'
                    }
                ]
            },
            {
                id: 'linux-cli-power-tools',
                title: '3. Streams, Pipes & CLI Log Forensics (grep, find, awk, sed)',
                level: 'Job-Ready',
                readTime: '30 min',
                content: `
# Streams, Pipes & CLI Log Forensics

## The Unix Superpower: Composing Text Streams

In test automation and DevOps, you routinely deal with **500 MB log files**, CI output, and JSON payloads. Instead of opening VS Code and crashing your editor, senior engineers inspect them in 3 seconds using **pipes (\`|\`)** and small Unix tools.

---

## 1. Standard File Descriptors (\`stdin\`, \`stdout\`, \`stderr\`)

Every Linux process opens 3 streams automatically:
- **\`0\` (\`stdin\`)**: Standard input (keyboard or piped output from previous command)
- **\`1\` (\`stdout\`)**: Standard normal output
- **\`2\` (\`stderr\`)**: Standard error output (kept separate so errors still appear on screen even if \`stdout\` goes to a file!)

\`\`\`bash
pytest > results.txt            # Save stdout ONLY (overwrite file)
pytest >> results.txt           # Append stdout to file
pytest 2> errors.txt            # Save stderr ONLY
pytest > all.log 2>&1           # Redirect stdout to all.log, then point stderr to stdout!
pytest &> all.log               # Bash shorthand for > all.log 2>&1
cmd1 | cmd2                     # Pipe stdout of cmd1 into stdin of cmd2
cmd1 | tee run.log              # Print to screen AND save to run.log at the same time!
\`\`\`

> **Why order matters in \`> all.log 2>&1\`:** Redirections evaluate left-to-right! Writing \`2>&1 > all.log\` points \`stderr\` to the *terminal* first and then redirects \`stdout\` to \`all.log\`—losing your errors! Always write \`> all.log 2>&1\`.

---

## 2. \`grep\` — Pattern Matching at Light Speed

\`\`\`bash
grep -rn "Constructor" src/            # Recursive, show line numbers
grep -i "timeout" app.log              # Case-insensitive search
grep -E "ERROR|FATAL|PANIC" app.log    # Extended regex (OR matching)
grep -v "HEARTBEAT" app.log            # Invert match (hide noisy heartbeat lines)
grep -C 3 "Traceback" pytest.log       # Show 3 lines Before & After each match (Context!)
tail -f /var/log/app.log | grep --line-buffered "ERROR"  # Live tail + filter
\`\`\`

---

## 3. \`find\` & \`xargs\` — Finding & Acting on Files

\`\`\`bash
find . -type f -name "*.py"                 # All .py files under current folder
find /var/log -name "*.log" -mtime +7       # Logs older than 7 days
find . -name "__pycache__" -type d -exec rm -rf {} +  # Clean Python caches

# Count total lines of Python code in src/:
find src/ -name "*.py" | xargs wc -l
\`\`\`

---

## 4. \`awk\`, \`sed\`, \`cut\`, \`sort\`, \`uniq\`, \`jq\`

### \`awk\` — Column & Field Extraction
\`awk\` splits each line by whitespace (or \`-F','\` for CSV) into \`$1, $2, ..., $NF\` (last column):
\`\`\`bash
ps aux | awk '$3 > 50.0 {print $2, $3, $11}'   # Print PID, %CPU, Command where CPU > 50%
awk -F',' '{sum += $3} END {print "Total:", sum}' metrics.csv
\`\`\`

### \`sed\` — Stream Editor (Find & Replace)
\`\`\`bash
sed -i 's/staging.api/prod.api/g' config.env    # Replace globally in-place (Linux)
sed -n '100,150p' huge.log                      # Print ONLY lines 100 to 150!
\`\`\`

### \`sort | uniq -c\` — Frequency Analysis
\`\`\`bash
# Find the Top 5 most common HTTP errors in an Nginx access log:
awk '$9 >= 400 {print $9, $7}' access.log | sort | uniq -c | sort -rn | head -n 5
\`\`\`

### \`jq\` — Parsing JSON on the Command Line
\`\`\`bash
curl -s https://api.github.com/repos/pytest-dev/pytest | jq '{stars: .stargazers_count, lang: .language}'
\`\`\`
                `,
                examples: [
                    {
                        title: 'End-to-End Log Forensics Recipe',
                        language: 'bash',
                        code: `# Suppose a 200MB Android/backend log crashed during overnight soak testing.
# Step 1: See how many errors occurred
grep -c "ERROR" soak_test.log

# Step 2: Group & count unique error messages (top 10)
grep "ERROR" soak_test.log \\
  | sed 's/^[0-9-]* [0-9:,]* //' \\
  | sort \\
  | uniq -c \\
  | sort -nr \\
  | head -n 10

# Step 3: View 5 lines before and after the first crash
grep -m 1 -B 5 -A 10 "FATAL EXCEPTION" soak_test.log`
                    }
                ],
                flashcards: [
                    {
                        question: 'Why does `cmd > run.log 2>&1` work while `cmd 2>&1 > run.log` fails to capture stderr in `run.log`?',
                        answer: 'Redirections evaluate left to right. `> run.log` first points FD 1 to the file, then `2>&1` points FD 2 to the same file. Reversing them points FD 2 to the terminal before FD 1 moves.'
                    },
                    {
                        question: 'How do you print 3 lines of context before and after every match in `grep`?',
                        answer: 'Use `grep -C 3 "pattern" file.log` (`-B` for before only, `-A` for after only).'
                    },
                    {
                        question: 'What does `tee` do in a pipeline like `pytest | tee test.log`?',
                        answer: 'It splits the stream so output is simultaneously displayed on `stdout` (terminal) AND written to `test.log`.'
                    }
                ],
                quiz: [
                    {
                        question: 'Which command displays lines 50 through 80 of a huge log file without loading the whole file into an editor?',
                        options: ["sed -n '50,80p' app.log", 'grep 50-80 app.log', 'awk 50:80 app.log', 'tail -n 50:80 app.log'],
                        correct: 0,
                        explanation: "`sed -n '50,80p'` suppresses default output (`-n`) and prints (`p`) only lines 50–80."
                    },
                    {
                        question: 'Which pipeline accurately counts how many times each unique error status appears in `status.txt`?',
                        options: [
                            'uniq -c status.txt | sort',
                            'sort status.txt | uniq -c | sort -rn',
                            'grep -c status.txt | uniq',
                            'awk status.txt | wc -l'
                        ],
                        correct: 1,
                        explanation: '`uniq` only merges adjacent duplicates, so you must `sort` before `uniq -c`, then `sort -rn` puts highest counts first.'
                    }
                ]
            },
            {
                id: 'bash-scripting-automation',
                title: '4. Production Bash Scripting & Automation Lab',
                level: 'Job-Ready',
                readTime: '35 min',
                content: `
# Production Bash Scripting & Automation

## Why Bash Matters in CI/CD, Docker & Test Automation

Python is great for complex logic, APIs, and data structures. **Bash is the glue** that sets up Linux environments, wraps CLI tools, runs Docker entrypoints, and drives GitLab CI steps.

---

## 1. The Mandatory Safety Header (\`set -euo pipefail\`)

Never write fragile scripts that keep running after an error! Start every Bash script with:

\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
\`\`\`

- **\`#!/usr/bin/env bash\`**: Shebang—tells the Linux kernel which interpreter runs this file when invoked via \`./script.sh\`.
- **\`-e\` (\`errexit\`)**: Stop immediately if any command returns a non-zero exit code.
- **\`-u\` (\`nounset\`)**: Crash immediately if you misspell or forget to set a variable (instead of expanding \`$TARGET_DIR/\` to \`/\`—a famous disaster!).
- **\`-o pipefail\`**: Fail a pipeline (\`cmd1 | cmd2\`) if **any** command inside it fails, not just the last one.

---

## 2. Variables, Quoting & Parameter Expansion

\`\`\`bash
# Rule 1: NO spaces around '='
SERVICE="auth-api"
PORT="\${1:-8080}"              # Use $1 if passed, otherwise default to 8080
REQUIRED_TOKEN="\${2:?Missing API token!}"  # Fail with message if $2 omitted!

# Rule 2: ALWAYS double-quote "$vars" so spaces in filenames don't break commands!
FILE_PATH="my logs/app.log"
cat "$FILE_PATH"
\`\`\`

### Special Positional & Status Variables
| Variable | Meaning |
| :--- | :--- |
| \`$0\` | Script filename |
| \`$1, $2, ...\` | 1st, 2nd CLI arguments |
| \`$@\` | All arguments safely preserved individually when quoted: \`"$@"\` |
| \`$#\` | Total argument count |
| \`$?\` | Exit code of last command (\`0\` = OK, non-zero = Error) |

---

## 3. Conditionals (\`[[ ... ]]\`), Loops & Functions

Always use \`[[ ... ]]\` in Bash (safer than old \`[ ... ]\`), and **always keep spaces inside the brackets**:

\`\`\`bash
# File & directory tests:
if [[ -f "requirements.txt" ]]; then
    echo "Found Python requirements"
elif [[ -d "src" ]]; then
    echo "Found src directory"
else
    echo "Nothing found" >&2
    exit 1
fi

# String & numeric comparisons:
if [[ "$ENV" == "prod" && "$FORCE" == "true" ]]; then ... fi
if (( COUNT > 10 )); then ... fi
\`\`\`

### Clean Functions & Local Variables
\`\`\`bash
require_cmd() {
    local cmd="$1"
    if ! command -v "$cmd" >/dev/null 2>&1; then
        echo "[ERROR] Missing required dependency: $cmd" >&2
        return 1
    fi
}
\`\`\`

---

## 4. \`trap\` Cleanup & Hands-On Lab

In CI/CD and test wrappers, you often create temp directories or start background servers. Use \`trap\` so cleanup runs **even when Ctrl+C or an error happens**:

\`\`\`bash
TMP_DIR=$(mktemp -d)
cleanup() {
    rm -rf "$TMP_DIR"
}
trap cleanup EXIT INT TERM
\`\`\`

### 🛠️ Hands-On Mini-Lab (Try This on Your Terminal!)
Build \`check_health.sh\`:
1. Accept a URL as \`$1\` (default \`https://httpbin.org/status/200\`).
2. Loop up to 5 times checking HTTP status with \`curl -s -o /dev/null -w "%{http_code}"\`.
3. Return \`0\` as soon as status is \`200\`, or exit \`1\` after 5 failed retries (classic Docker/CI readiness probe!).
                `,
                examples: [
                    {
                        title: 'Complete Production Script: Service Readiness Probe + Log Archive',
                        language: 'bash',
                        code: `#!/usr/bin/env bash
set -euo pipefail

URL="\${1:-http://localhost:8080/health}"
MAX_RETRIES="\${2:-5}"
REPORT_DIR="reports"

mkdir -p "$REPORT_DIR"

wait_for_service() {
    local attempt=1
    while (( attempt <= MAX_RETRIES )); do
        local status
        status=$(curl -s -o /dev/null -w "%{http_code}" "$URL" || echo "000")
        if [[ "$status" == "200" ]]; then
            echo "✅ Service healthy at $URL (attempt $attempt)"
            return 0
        fi
        echo "⏳ Waiting for $URL (got HTTP $status, attempt $attempt/$MAX_RETRIES)..."
        sleep 2
        ((attempt++))
    done
    echo "❌ Service failed health check after $MAX_RETRIES attempts" >&2
    return 1
}

wait_for_service
python3 -m pytest -v --junitxml="$REPORT_DIR/junit.xml"`
                    }
                ],
                flashcards: [
                    {
                        question: 'Why is `set -u` critical before running `rm -rf "$BUILD_DIR/"*` in a Bash script?',
                        answer: 'Without `set -u`, if `BUILD_DIR` is accidentally unset or misspelled, `"$BUILD_DIR/"*` expands to `/*` and wipes the system! `set -u` aborts immediately on unset variables.'
                    },
                    {
                        question: 'What does `trap cleanup EXIT` guarantee in Bash?',
                        answer: 'It ensures the `cleanup` function runs whenever the script exits—whether normally, due to `set -e` failure, or interruption.'
                    },
                    {
                        question: 'Why should you always quote `"$file"` in Bash loops and commands?',
                        answer: 'Unquoted variables undergo word splitting and glob expansion, breaking filenames that contain spaces or special characters.'
                    }
                ],
                quiz: [
                    {
                        question: 'What does `PORT="${1:-8080}"` do in Bash?',
                        options: [
                            'Throws an error if $1 is missing',
                            'Sets PORT to $1 if provided and non-empty, otherwise defaults to 8080',
                            'Sets PORT to a random port between 1 and 8080',
                            'Reads PORT from `/etc/ports`'
                        ],
                        correct: 1,
                        explanation: '`${var:-default}` is Bash parameter expansion for safe fallback defaults.'
                    },
                    {
                        question: 'Why must you use `local x="val"` inside Bash functions?',
                        options: [
                            'Bash variables are global by default, so `local` prevents overwriting variables outside the function',
                            'Otherwise strings cannot contain spaces',
                            'It exports the variable to Python',
                            'It makes the variable read-only'
                        ],
                        correct: 0,
                        explanation: 'Without `local`, variables assigned inside a Bash function leak into and mutate the global script scope.'
                    }
                ]
            }
        ]
    },
    {
        id: 'git-cicd-docker',
        title: 'Git, GitLab CI/CD & Docker',
        category: 'career-track',
        trackOrder: 4,
        priority: 'Appears in almost every job',
        icon: '🚀',
        description: 'Master Git internals & merge requests, GitLab CI/CD pipelines, n8n/GitHub Actions, and production Docker containers.',
        estimatedTime: '9 hours',
        topics: [
            {
                id: 'git-professional-workflows',
                title: '1. Git Internals, Branching, Rebasing & Merge Requests',
                level: 'Job-Ready',
                readTime: '30 min',
                content: `
# Git Internals, Branching, Rebasing & Merge Requests

## Mental Model: Git Is a Graph of Snapshots

Stop memorizing random Git commands. Understand how Git stores data:
- **Working Tree:** Your actual editable files on disk.
- **Staging Area (Index):** The box you pack before sealing a snapshot (\`git add\`).
- **Commit:** An immutable snapshot of the whole project + pointer to parent commit(s) + SHA-1 hash.
- **Branch:** Literally just a **41-byte movable pointer** to a commit hash!
- **\`HEAD\`:** A pointer telling Git *"which branch or commit you are currently standing on."*

---

## 1. Professional Feature-Branch & Merge Request (MR) Workflow

In real engineering teams, \`main\` is **protected**—nobody pushes straight to it.

\`\`\`bash
# 1. Start from fresh main
git switch main
git pull origin main

# 2. Create a descriptive branch
git switch -c feat/pytest-gitlab-reporter

# 3. Inspect diffs BEFORE committing (catch debug prints & secrets!)
git status
git diff
git add src/reporter.py tests/test_reporter.py
git commit -m "feat(ci): export pytest summary to GitLab MR comment"

# 4. Push branch & open a Merge Request (GitLab) / Pull Request (GitHub)
git push -u origin feat/pytest-gitlab-reporter
\`\`\`

---

## 2. \`git merge\` vs. \`git rebase\` (Senior Comparison)

Suppose \`main\` moved forward while you worked on \`feat/login\`. You want the latest \`main\` fixes in your branch:

| Approach | Command | What Happens | Pros & Cons |
| :--- | :--- | :--- | :--- |
| **Merge** | \`git merge origin/main\` | Creates a new merge commit tying both histories together | Preserves true timeline; safe on shared branches; slightly noisier graph |
| **Rebase** | \`git rebase origin/main\` | Temporarily lifts your commits, moves branch tip to latest \`main\`, replays your commits one by one | **Clean, linear history**; rewrites commit hashes! |

> **The Golden Rule of Rebase:** **NEVER rebase commits you already pushed to a shared branch that teammates pulled!** Only rebase your own local/feature branch, and push with \`git push --force-with-lease\` (never raw \`--force\`).

---

## 3. Resolving Merge Conflicts Like a Pro

When two branches edit the same lines, Git pauses and writes conflict markers:
\`\`\`text
<<<<<<< HEAD (Your branch)
TIMEOUT = 10
=======
TIMEOUT = 30
>>>>>>> origin/main (Incoming branch)
\`\`\`
1. Open the file, decide the right code (maybe \`TIMEOUT = 30\`).
2. **Delete** \`<<<<<<<\`, \`=======\`, and \`>>>>>>>\`.
3. **Run your test suite (\`pytest\`)** to verify nothing broke!
4. Stage & finish: \`git add <file>\` then \`git commit\` (if merging) or \`git rebase --continue\` (if rebasing).

---

## 4. Lifesaver Recovery Commands (\`stash\`, \`revert\`, \`reset\`, \`reflog\`)

- \`git stash push -m "wip adb parser"\` / \`git stash pop\`: Temporarily shelve uncommitted work to switch branches.
- \`git restore <file>\`: Discard unstaged edits in a file.
- \`git reset --soft HEAD~1\`: Undo the last commit *locally* while keeping your code changes staged.
- \`git revert <sha>\`: Create a **new commit** that cleanly reverses an old commit—the **only safe way** to undo a bad commit already on \`main\`.
- \`git reflog\`: Emergency time machine! Logs every \`HEAD\` movement for ~30 days—even after a bad \`reset --hard\`, you can recover lost commits from \`reflog\`!
                `,
                examples: [
                    {
                        title: 'Squashing 4 Messy WIP Commits Before Opening a Merge Request',
                        language: 'bash',
                        code: `# Interactive rebase on your last 4 local commits
git rebase -i HEAD~4

# In the editor that opens, change 'pick' to 'squash' (or 's') on lines 2-4:
# pick   a1b2c3d feat: initial parser
# squash d4e5f6a wip fix typo
# squash 7g8h9i0 wip fix lint
# squash 1j2k3l4 add missing test

# Save, write one clean commit message, run pytest, and push cleanly:
pytest -v
git push --force-with-lease`
                    }
                ],
                flashcards: [
                    {
                        question: 'What actually is a branch in Git under the hood?',
                        answer: 'A lightweight movable pointer to a specific commit hash (literally a small file holding a 40-char SHA).'
                    },
                    {
                        question: 'When should you use `git revert` instead of `git reset`?',
                        answer: 'Always use `git revert` on shared branches (`main`) because it adds a new inverse commit without rewriting shared commit history.'
                    },
                    {
                        question: 'What is `git reflog` used for?',
                        answer: 'It records every local change to `HEAD` (resets, rebases, checkouts), letting you recover "lost" commits after an accidental `git reset --hard`.'
                    }
                ],
                quiz: [
                    {
                        question: 'Why is `git push --force-with-lease` safer than `git push --force` after rebasing a feature branch?',
                        options: [
                            'It automatically fixes merge conflicts',
                            'It aborts the push if someone else pushed new commits to the remote branch since you last fetched',
                            'It runs pytest remotely',
                            'It merges directly into main'
                        ],
                        correct: 1,
                        explanation: '`--force-with-lease` checks that the remote tip matches what you expect before overwriting, preventing accidental loss of teammates’ work.'
                    },
                    {
                        question: 'Which command temporarily saves dirty uncommitted changes so you can switch branches cleanly?',
                        options: ['git stash', 'git clean -fd', 'git revert HEAD', 'git cherry-pick'],
                        correct: 0,
                        explanation: '`git stash` shelves tracked uncommitted changes onto a stack and restores a clean working directory.'
                    }
                ]
            },
            {
                id: 'gitlab-cicd-automation',
                title: '2. CI/CD Pipelines (GitLab CI, GitHub Actions & n8n)',
                level: 'Job-Ready',
                readTime: '35 min',
                content: `
# CI/CD Pipelines: GitLab CI, GitHub Actions & Workflow Automation

## Why CI/CD Appears in Almost Every Job Description

Before CI/CD, developers integrated code manually once a month ("integration hell"). Today, **every single push and Merge Request** automatically runs inside a clean Linux container to prove:
1. Code style is clean (\`ruff\`, \`flake8\`, \`eslint\`).
2. Every unit & integration test passes (\`pytest\`).
3. Docker images / C++ binaries / APKs build reproducibly.

---

## 1. GitLab CI Architecture (\`.gitlab-ci.yml\`)

GitLab uses two components:
- **GitLab Server:** Reads \`.gitlab-ci.yml\` from your repo root on every commit/MR and schedules jobs.
- **GitLab Runner:** A worker agent (often running Docker on Linux) that picks up jobs, clones the repo, runs your \`script:\`, and reports exit code \`0\` (green ✅) or non-zero (red ❌).

\`\`\`yaml
# .gitlab-ci.yml — Production Python + pytest + Docker Pipeline
stages:
  - quality
  - test
  - package

variables:
  PIP_CACHE_DIR: "$CI_PROJECT_DIR/.cache/pip"

cache:
  key: "\${CI_COMMIT_REF_SLUG}"
  paths:
    - .cache/pip

lint:
  stage: quality
  image: python:3.12-slim
  script:
    - pip install ruff mypy
    - ruff check src tests
    - mypy src

unit_tests:
  stage: test
  image: python:3.12-slim
  script:
    - pip install -r requirements.txt
    - pytest -v --junitxml=reports/junit.xml --cov=src --cov-report=term
  artifacts:
    when: always
    reports:
      junit: reports/junit.xml
    paths:
      - reports/
    expire_in: 14 days

build_docker:
  stage: package
  image: docker:27
  services:
    - docker:27-dind
  rules:
    - if: '$CI_COMMIT_BRANCH == "main"'
  script:
    - docker build -t "$CI_REGISTRY_IMAGE:$CI_COMMIT_SHORT_SHA" .
\`\`\`

### Critical Concepts Interviewers Ask About
1. **\`stages\` vs Parallelism:** Jobs in the **same stage** run in **parallel**; the next stage starts only if **all** jobs in the current stage pass.
2. **\`cache\` vs \`artifacts\`:**
   - \`cache\` = speed optimization across pipeline runs (e.g., \`.cache/pip\`, \`node_modules\`). Not guaranteed!
   - \`artifacts\` = outputs produced by a job (test reports, compiled C++ binaries, APKs) passed to downstream stages and downloadable from GitLab UI.
3. **\`when: always\` on test artifacts:** **Crucial!** Without \`when: always\`, if \`pytest\` fails, GitLab skips uploading \`junit.xml\`—meaning you lose the exact test failure report!
4. **Secrets & Masked Variables:** Store \`GITLAB_TOKEN\`, \`JIRA_API_KEY\`, or SSH keys in **Settings → CI/CD → Variables** (mark *Masked* & *Protected*). Never put secrets in YAML!

---

## 2. GitHub Actions Equivalent

GitHub Actions uses \`.github/workflows/ci.yml\`:
\`\`\`yaml
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: pip install -r requirements.txt && pytest -v
\`\`\`

---

## 3. Workflow Automation (\`n8n\`)

In many teams, **n8n** connects engineering tools via webhooks and REST APIs without writing custom glue servers:
- *Example workflow:* **GitLab Pipeline Failed Webhook** → **HTTP Request** (fetch job trace via GitLab API) → **AI/Regex Filter** (extract traceback) → **Create Jira Bug Ticket** + **Post Slack Alert** with direct link.
                `,
                examples: [
                    {
                        title: 'Running Postgres Service Inside GitLab CI for Integration Tests',
                        language: 'yaml',
                        code: `integration_tests:
  stage: test
  image: python:3.12-slim
  services:
    - name: postgres:16-alpine
      alias: db
  variables:
    POSTGRES_DB: testdb
    POSTGRES_USER: ci
    POSTGRES_PASSWORD: ci_password
    DATABASE_URL: "postgresql://ci:ci_password@db:5432/testdb"
  script:
    - pip install -r requirements.txt
    - pytest -v tests/integration`
                    }
                ],
                flashcards: [
                    {
                        question: 'What is the difference between `cache` and `artifacts` in GitLab CI?',
                        answer: '`cache` reuses downloaded dependencies (like pip/npm caches) across runs for speed; `artifacts` persist build outputs or test reports to pass between stages and inspect in the UI.'
                    },
                    {
                        question: 'Why is `when: always` important on `pytest` JUnit XML artifacts?',
                        answer: 'By default artifacts only upload on job success (`on_success`). `when: always` ensures failure reports and logs are uploaded when tests fail.'
                    },
                    {
                        question: 'What is the role of a GitLab Runner?',
                        answer: 'It is the execution agent (often Docker-based) that polls GitLab for scheduled CI jobs, runs the `script` commands, and streams logs/exit codes back.'
                    }
                ],
                quiz: [
                    {
                        question: 'If Stage `test` contains two jobs (`unit_tests` and `integration_tests`), how do they run in GitLab CI?',
                        options: [
                            'In parallel (simultaneously across available runners)',
                            'Only `unit_tests` runs',
                            'After Stage `deploy`',
                            'Only on Fridays'
                        ],
                        correct: 0,
                        explanation: 'Jobs sharing the same stage execute in parallel; the next stage waits until all jobs in the current stage succeed.'
                    },
                    {
                        question: 'Where should a `JIRA_API_TOKEN` used by a CI pipeline be stored?',
                        options: [
                            'In `.gitlab-ci.yml` under `variables:`',
                            'In GitLab CI/CD Protected & Masked Variables in project settings',
                            'Committed in `.env` in Git',
                            'In `README.md`'
                        ],
                        correct: 1,
                        explanation: 'Never commit secrets into Git or YAML; use CI/CD secret variables with masking enabled.'
                    }
                ]
            },
            {
                id: 'docker-containers-mastery',
                title: '3. Docker Internals, Optimized Dockerfiles & Compose',
                level: 'Job-Ready',
                readTime: '35 min',
                content: `
# Docker Internals, Optimized Dockerfiles & Docker Compose

## 1. Why Containers Beat "Works on My Machine"

A **Virtual Machine (VM)** virtualizes hardware and boots a complete guest OS kernel (slow, gigabytes of RAM).
A **Docker Container** shares the **host Linux kernel**, using two Linux kernel features:
- **Namespaces:** Isolate what a process can *see* (its own PID tree, network interface, filesystem mount).
- **cgroups (Control Groups):** Limit what a process can *use* (max RAM, CPU cores).

Result: **Image = Class Blueprint**, **Container = Running Object Instance**—starts in milliseconds with identical Python, C++ compiler, and system libraries everywhere.

---

## 2. Writing Production Dockerfiles (Layer Caching & Multi-Stage Builds)

Every \`FROM\`, \`RUN\`, \`COPY\` instruction creates a **cached read-only layer**. If a layer doesn't change, Docker reuses it in 0.1 seconds!

\`\`\`dockerfile
# --- Stage 1: Builder (compiles wheels/C++ extensions) ---
FROM python:3.12-slim AS builder
WORKDIR /build
COPY requirements.txt .
RUN pip wheel --no-cache-dir --wheel-dir /wheels -r requirements.txt

# --- Stage 2: Minimal Runtime Image ---
FROM python:3.12-slim
ENV PYTHONUNBUFFERED=1 \\
    PYTHONDONTWRITEBYTECODE=1

# Security: Run as non-root user!
RUN useradd --create-home appuser
WORKDIR /app

COPY --from=builder /wheels /wheels
RUN pip install --no-cache-dir /wheels/* && rm -rf /wheels

COPY --chown=appuser:appuser . .
USER appuser

CMD ["pytest", "-v"]
\`\`\`

### 4 Senior Dockerfile Rules
1. **Always use \`.dockerignore\`** (ignore \`.git\`, \`.venv\`, \`__pycache__\`, \`node_modules\`)—otherwise \`COPY . .\` copies gigabytes and breaks layer caching!
2. **Copy \`requirements.txt\` BEFORE \`COPY . .\`** so editing one Python file doesn't re-download all \`pip\` packages!
3. **Combine \`apt-get update && apt-get install -y ... && rm -rf /var/lib/apt/lists/*\`** in one \`RUN\` layer to keep images small.
4. **Never run production apps as \`root\`** inside containers if avoidable (\`USER appuser\`).

---

## 3. Essential Docker CLI & Debugging

\`\`\`bash
docker build -t qa-runner:1.0 .               # Build image
docker run --rm qa-runner:1.0                 # Run tests & delete container on exit
docker run -it --rm qa-runner:1.0 bash        # Interactive shell inside a fresh container
docker run -d -p 8080:8000 --name api my-api  # Run detached, map host:8080 -> container:8000
docker exec -it api bash                      # Jump inside an ALREADY running container
docker logs -f --tail 100 api                 # Stream live container logs
docker inspect api                            # View IP address, mounts, env vars, exit code
\`\`\`

---

## 4. Volumes & Docker Compose

Containers are **ephemeral**—when a container stops/deletes, files written inside it disappear.
- **Bind Mount (\`-v $(pwd)/reports:/app/reports\`):** Maps a local host folder into the container (perfect for live coding or saving CI test reports).
- **Named Volume (\`-v pgdata:/var/lib/postgresql/data\`):** Docker-managed persistent storage for databases.

**Docker Compose** starts your whole multi-service test stack (API + Postgres + Redis) in one command: \`docker compose up --build --abort-on-container-exit\`.
                `,
                examples: [
                    {
                        title: '.dockerignore + docker-compose.yml for Automated Integration Testing',
                        language: 'yaml',
                        code: `# .dockerignore:
# .git
# .venv
# __pycache__
# reports/

# docker-compose.yml:
services:
  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: secret
      POSTGRES_DB: app_test
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app -d app_test"]
      interval: 3s
      retries: 10

  test-runner:
    build: .
    depends_on:
      postgres:
        condition: service_healthy
    environment:
      DATABASE_URL: postgresql://app:secret@postgres:5432/app_test
    volumes:
      - ./reports:/app/reports
    command: ["pytest", "-v", "--junitxml=/app/reports/integration.xml"]`
                    }
                ],
                flashcards: [
                    {
                        question: 'What two Linux kernel mechanisms power Docker containers?',
                        answer: '**Namespaces** (isolate PIDs, network, filesystems so each container sees its own environment) and **cgroups** (limit CPU, memory, and I/O usage).'
                    },
                    {
                        question: 'Why is a `.dockerignore` file important?',
                        answer: 'It prevents `.git`, `.venv`, caches, and secrets from being sent to the Docker build daemon or copied into the image, speeding up builds and protecting secrets.'
                    },
                    {
                        question: 'What is the difference between `docker run ... bash` and `docker exec -it <name> bash`?',
                        answer: '`docker run` starts a brand-new container from an image; `docker exec` opens a shell inside an already running container.'
                    }
                ],
                quiz: [
                    {
                        question: 'Why do we put `COPY requirements.txt .` and `RUN pip install ...` BEFORE `COPY . .` in a Dockerfile?',
                        options: [
                            'Docker syntax forbids copying `.` first',
                            'So changing source files does not invalidate the cached `pip install` layer',
                            'To make the image larger',
                            'To run as root'
                        ],
                        correct: 1,
                        explanation: 'Docker invalidates all layers after a changed instruction; keeping stable dependencies above fast-changing source code maximizes cache hits.'
                    },
                    {
                        question: 'What is a multi-stage Dockerfile used for?',
                        options: [
                            'Running 2 databases at once',
                            'Compiling dependencies in a heavy builder stage and copying only the slim runtime artifacts into the final image',
                            'Replacing GitLab CI',
                            'Bypassing `.dockerignore`'
                        ],
                        correct: 1,
                        explanation: 'Multi-stage builds keep compilers and build caches out of the final production/test image, cutting image size and attack surface.'
                    }
                ]
            }
        ]
    }
];
