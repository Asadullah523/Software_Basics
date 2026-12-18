// Deep Career Track Part 3: Agile/Jira/Docs, Design Patterns & SOLID, C++/Build Systems, Concurrency, IPC/RTOS, Android/ADB

export const trackSystemsCareer = [
    {
        id: 'agile-jira-docs',
        title: 'Agile, Jira, Confluence & Technical Docs',
        category: 'career-track',
        trackOrder: 5,
        priority: 'Appears in almost every job',
        icon: '📋',
        description: 'Master Scrum workflows, Jira issue management, Confluence architecture docs, READMEs, and technical English/German collaboration.',
        estimatedTime: '5 hours',
        topics: [
            {
                id: 'agile-scrum-jira-basics',
                title: '1. Agile, Scrum & Jira Mastery in Engineering Teams',
                level: 'Foundations',
                readTime: '25 min',
                content: `
# Agile, Scrum & Jira Mastery in Engineering Teams

## 1. Why Agile Replaced Waterfall in Software Teams

Traditional **Waterfall** tries to plan 12 months upfront, code for 6 months, and test at the end—meaning any misunderstood requirement causes massive rework.
**Agile** delivers working, tested software in short **1–2 week Sprints** so teams get feedback and adjust quickly.

---

## 2. Scrum Ceremonies & Roles (Know These Cold!)

| Element | Purpose |
| :--- | :--- |
| **Product Owner (PO)** | Owns *what* to build next and prioritizes the Product Backlog |
| **Scrum Master** | Removes team blockers and keeps Scrum rituals healthy |
| **Sprint Planning** | Team picks backlog stories for the next sprint & breaks them into tasks |
| **Daily Standup (15 min)** | 1) Done yesterday, 2) Plan today, 3) **Blockers** (never wait 3 days silently!) |
| **Sprint Review (Demo)** | Show working software to stakeholders |
| **Sprint Retrospective** | Reflect honestly on process: *What worked? What broke? What 1 action do we change?* |

---

## 3. Jira Ticket Hierarchy & Workflow

- **Epic:** Multi-sprint goal (*"Automate Android Regression Pipeline"*).
- **Story / Task:** Deliverable slice (*"Add \`adb logcat\` crash parser to pytest"*).
- **Bug:** Broken behavior with clear evidence.
- **Sub-task:** Implementation step inside a Story.

Typical board columns: \`To Do\` → \`In Progress\` → \`In Review (MR Open)\` → \`QA / Verification\` → \`Done\`.

### How to Write a Senior-Grade Jira Bug Ticket
Bad: *"App crashes when testing."*
Good:
1. **Summary:** \`[Android 14] App throws ANR on cold boot when offline\`
2. **Environment:** Device Pixel 7, Android 14 (Build \`#2026.12.18\`), commit \`a4f91c2\`.
3. **Steps to Reproduce:** 1) Turn off Wi-Fi/LTE, 2) Launch app, 3) Wait 6s.
4. **Expected vs. Actual:** Should show offline banner; actually freezes and triggers ANR.
5. **Attachments:** \`adb logcat -d\` snippet showing blocked Main Thread stack trace.
                `,
                examples: [
                    {
                        title: 'Useful Jira Search (JQL) Queries for Engineers',
                        language: 'text',
                        code: `// Find all open High-priority Bugs assigned to you in the current sprint:
assignee = currentUser() AND issuetype = Bug AND priority in (Highest, High) AND status != Done

// Find all unresolved blockers in project AUTO:
project = AUTO AND statusCategory != Done AND priority = Blocker ORDER BY updated DESC`
                    }
                ],
                flashcards: [
                    {
                        question: 'What are the 4 mandatory parts of an actionable Jira Bug report?',
                        answer: '1) Exact environment/build/commit SHA, 2) Numbered Steps to Reproduce, 3) Expected vs. Actual behavior, 4) Attached logs/stack traces/screenshots.'
                    },
                    {
                        question: 'What is the difference between Sprint Review and Sprint Retrospective?',
                        answer: 'Sprint Review demos the built product increment to stakeholders; Retrospective inspects the team’s internal workflow and habits to improve the next sprint.'
                    }
                ],
                quiz: [
                    {
                        question: 'What should you do during a Daily Standup if you have been stuck on a Docker networking bug for 4 hours?',
                        options: [
                            'Say "Everything is fine" and debug for 3 more days alone',
                            'Briefly state the blocker so a senior teammate can pair with you right after standup',
                            'Debug it live for 45 minutes during the standup meeting',
                            'Close the Jira ticket'
                        ],
                        correct: 1,
                        explanation: 'Surfacing blockers early is the core point of the 15-minute standup; deep debugging happens immediately afterward.'
                    }
                ]
            },
            {
                id: 'technical-docs-communication',
                title: '2. Confluence, Architecture Docs, READMEs & Workplace English/German',
                level: 'Job-Ready',
                readTime: '25 min',
                content: `
# Confluence, Architecture Docs, READMEs & Workplace Communication

## 1. Writing a Pro \`README.md\`
Every repository needs a \`README.md\` so a new teammate (or hiring manager!) can understand and run your project in under 2 minutes:
1. **What it does** (1–2 crisp sentences + architecture diagram).
2. **Prerequisites** (Python 3.12, Docker, \`adb\`).
3. **Quick Start / Installation** (exact copy-pasteable commands).
4. **Configuration** (required env vars—NEVER real secrets!).
5. **Running Tests** (\`pytest -v\`).

---

## 2. Confluence & Architecture Decision Records (ADRs)
When a team makes a major engineering choice (e.g., *"Use pytest + Docker instead of Robot Framework"*), document it in Confluence as an **ADR**:
- **Context:** What problem are we solving?
- **Options Considered:** Pros & cons of Option A vs Option B.
- **Decision:** What we chose and why.
- **Consequences:** Trade-offs or migration work needed.

---

## 3. Code Review & Written/Spoken English Tips
- **Review the code, never the person:** Write *"Could we extract this into a helper to avoid duplicating retry logic?"* instead of *"This code is bad."*
- **Written clarity:** Lead with the bottom line first (*"Pipeline failed in \`unit_tests\` due to missing \`GITLAB_TOKEN\` in staging runner"*), then attach the log snippet.
- **German Plus (for DACH jobs):** Even in English-speaking engineering teams, knowing everyday German + tech terms (*Schnittstelle* = interface, *Fehlerbehebung* = bugfix, *Anforderung* = requirement, *Absturz* = crash, *Laufzeit* = runtime, *Prüfstand / Testumgebung* = test bench/environment) makes a huge positive impression!
                `,
                examples: [
                    {
                        title: 'Concise Architecture Decision Record (ADR) Template',
                        language: 'markdown',
                        code: `# ADR-004: Use pytest + JUnit XML for Hardware-in-the-Loop Tests

## Status: Accepted

## Context
Our Bash test scripts fail silently on assertion details and lack fixtures for device setup/teardown.

## Decision
Standardize test automation on \`pytest\` with \`conftest.py\` device fixtures and \`--junitxml\` reporting in GitLab CI.

## Consequences
- All QA/dev engineers need basic pytest fixture training.
- GitLab Merge Requests now show per-test pass/fail diffs directly in the UI.`
                    }
                ],
                flashcards: [
                    {
                        question: 'What is an ADR (Architecture Decision Record) in Confluence or Git repos?',
                        answer: 'A short document capturing the context, alternatives considered, final decision, and trade-offs behind a significant technical choice so future engineers know *why*.'
                    },
                    {
                        question: 'What 5 sections belong in every repository README.md?',
                        answer: 'Project purpose, Prerequisites, Setup/Install commands, Configuration/Env vars, and How to run tests.'
                    }
                ],
                quiz: [
                    {
                        question: 'Why do engineering teams write Architecture Decision Records (ADRs)?',
                        options: [
                            'To replace unit tests',
                            'To record the context and reasoning behind major technical decisions for future teammates',
                            'To store API passwords',
                            'To auto-format Python code'
                        ],
                        correct: 1,
                        explanation: 'ADRs preserve institutional memory—why a tool, database, or architecture was chosen over alternatives.'
                    }
                ]
            }
        ]
    },
    {
        id: 'design-patterns-solid',
        title: 'Software Design Patterns & SOLID',
        category: 'career-track',
        trackOrder: 6,
        priority: 'Strong in 2-3 jobs',
        icon: '🏛️',
        description: 'Master SOLID principles, Dependency Injection, Factory, Strategy, Observer, State Machine, and MVC with real Python implementations.',
        estimatedTime: '6 hours',
        topics: [
            {
                id: 'solid-principles-python',
                title: '1. SOLID Principles & Dependency Injection in Python',
                level: 'Job-Ready',
                readTime: '30 min',
                content: `
# SOLID Principles & Dependency Injection in Python

## Why SOLID Exists
Spaghetti code passes today and turns every tiny change into a 3-day bug hunt next month. **SOLID** is five OOP principles that keep modules decoupled, readable, and trivial to unit test.

---

## 1. S — Single Responsibility Principle (SRP)
*"A class should have one, and only one, reason to change."*
- ❌ **Bad:** \`TestReportManager\` runs shell commands, parses XML, computes pass rates, opens SQLite, AND emails Slack.
- ✅ **Good:** Separate \`CommandRunner\`, \`JUnitParser\`, \`ReportRepository\`, \`SlackNotifier\`.

## 2. O — Open/Closed Principle (OCP)
*"Open for extension, closed for modification."*
Instead of editing a growing \`if fmt == "json": ... elif fmt == "csv": ... elif fmt == "xml": ...\` function forever, define an abstraction (\`Protocol\` or \`ABC\`) and register new exporters cleanly!

## 3. L — Liskov Substitution Principle (LSP)
*"Any subclass must safely honor the contract of its parent class."*
If \`Device.reboot()\` promises to return \`bool\`, a subclass \`MockDevice\` must NOT crash with \`NotImplementedError\` or return \`None\`.

## 4. I — Interface Segregation Principle (ISP)
*"Keep interfaces small and focused."*
Don't force a read-only \`Sensor\` class to implement \`write_firmware()\` and \`format_disk()\`. Split into \`Readable\`, \`Flashable\`, \`Rebootable\`.

## 5. D — Dependency Inversion Principle (DIP) & Dependency Injection (DI)
*"High-level business logic should depend on abstractions, NOT concrete low-level classes."*

\`\`\`python
from typing import Protocol

class AlertChannel(Protocol):
    def send(self, message: str) -> None: ...

class MonitorService:
    # Dependency Injection: caller passes ANY AlertChannel into __init__!
    def __init__(self, channel: AlertChannel):
        self.channel = channel

    def report_crash(self, service: str) -> None:
        self.channel.send(f"CRITICAL: {service} crashed!")
\`\`\`
In production you inject \`SlackChannel()\`; in \`pytest\` you inject \`FakeChannel()\`—zero monkeypatching gymnastics!
                `,
                examples: [
                    {
                        title: 'Before & After Refactoring to SOLID + Dependency Injection',
                        language: 'python',
                        code: `# ❌ BEFORE (Tightly coupled — impossible to unit test without real SMTP server!)
class BadNotifier:
    def notify(self, msg: str):
        import smtplib  # Hardcoded dependency inside method!
        # sends real email...

# ✅ AFTER (Dependency Inversion + Injection)
from typing import Protocol

class Transport(Protocol):
    def deliver(self, msg: str) -> None: ...

class Notifier:
    def __init__(self, transport: Transport):
        self.transport = transport

    def notify(self, msg: str) -> None:
        self.transport.deliver(msg)`
                    }
                ],
                flashcards: [
                    {
                        question: 'How does Dependency Injection inside `__init__` directly improve unit testing?',
                        answer: 'Because the class accepts abstractions (like `http_client` or `db`) as constructor arguments, `pytest` can pass lightweight fake/mock objects without touching real networks or databases.'
                    },
                    {
                        question: 'Explain the Open/Closed Principle (OCP) in plain words.',
                        answer: 'You should be able to add new features (like a new file exporter or payment method) by adding new classes/plugins rather than rewriting tested existing code.'
                    },
                    {
                        question: 'What is `typing.Protocol` in modern Python?',
                        answer: 'Structural subtyping ("static duck typing"): any class implementing the required methods satisfies the `Protocol` interface without needing to inherit from a base class.'
                    }
                ],
                quiz: [
                    {
                        question: 'Which SOLID principle is violated when a `ReadOnlySensor` subclass raises `NotImplementedError` on a parent `write()` method?',
                        options: [
                            'Single Responsibility',
                            'Liskov Substitution Principle (LSP)',
                            'Open/Closed Principle',
                            'Dependency Inversion'
                        ],
                        correct: 1,
                        explanation: 'LSP requires subclasses to remain substitutable for their parent without breaking expected behavior (often fixed via ISP by splitting Read vs Write interfaces).'
                    },
                    {
                        question: 'Passing a `StorageBackend` into `ReportService.__init__(self, backend)` instead of instantiating `S3Client()` inside `__init__` implements:',
                        options: ['Singleton Pattern', 'Dependency Injection / Dependency Inversion', 'Recursion', 'Global mutable state'],
                        correct: 1,
                        explanation: 'Injecting dependencies through `__init__` decouples high-level logic from concrete infrastructure.'
                    }
                ]
            },
            {
                id: 'design-patterns-core',
                title: '2. Essential Design Patterns: Factory, Strategy, Observer, State Machine & MVC',
                level: 'Job-Ready',
                readTime: '35 min',
                content: `
# Essential Design Patterns Deep Dive

Design patterns are **shared engineering vocabulary**. Saying *"Let's model the connection lifecycle as a State Machine"* communicates a complete architecture in one sentence.

---

## 1. Factory Pattern (Creational)
**When to use:** You want to instantiate different subclasses based on config/CLI input without scattering \`if/elif\` logic across the whole codebase.

## 2. Strategy Pattern (Behavioral)
**When to use:** Swap algorithms at runtime (e.g., retry backoff strategy, compression algorithm, sorting/export format) via a shared interface passed into \`__init__\`.

## 3. Observer Pattern (Pub-Sub / Events)
**When to use:** When one event (sensor spike, test completion, button click) must notify an arbitrary number of independent subscribers (Logger, Dashboard UI, AlertBot).

## 4. State Machine Pattern (Critical for Embedded, Protocols & Workflows!)
**When to use:** An entity has strict modes (\`DISCONNECTED → CONNECTING → READY → ERROR\`) and only certain transitions are allowed on specific events. Prevents impossible states like *"running test while disconnected"*.

## 5. MVC (Model – View – Controller)
**When to use:** Separating data/rules (**Model**), output formatting/UI (**View**), and input/request routing (**Controller**).
                `,
                examples: [
                    {
                        title: 'Factory + Observer + State Machine Working Together in Python',
                        language: 'python',
                        code: `from enum import Enum, auto

# --- 1. Factory Pattern ---
class LinuxDriver:
    def connect(self): return "Connected over SSH"

class AndroidDriver:
    def connect(self): return "Connected over ADB"

class DriverFactory:
    _drivers = {"linux": LinuxDriver, "android": AndroidDriver}

    @classmethod
    def create(cls, kind: str):
        driver_cls = cls._drivers.get(kind.lower())
        if not driver_cls:
            raise ValueError(f"Unknown driver: {kind}")
        return driver_cls()

# --- 2. State Machine + Observer ---
class ConnState(Enum):
    IDLE = auto()
    CONNECTED = auto()
    ERROR = auto()

class ConnectionFSM:
    TRANSITIONS = {
        (ConnState.IDLE, "connect_ok"): ConnState.CONNECTED,
        (ConnState.IDLE, "connect_fail"): ConnState.ERROR,
        (ConnState.CONNECTED, "disconnect"): ConnState.IDLE,
        (ConnState.ERROR, "reset"): ConnState.IDLE,
    }

    def __init__(self):
        self.state = ConnState.IDLE
        self._observers = []

    def subscribe(self, fn):
        self._observers.append(fn)

    def dispatch(self, event: str):
        key = (self.state, event)
        if key not in self.TRANSITIONS:
            raise RuntimeError(f"Invalid transition: {self.state.name} + {event}")
        old = self.state
        self.state = self.TRANSITIONS[key]
        for obs in self._observers:
            obs(old.name, self.state.name, event)

fsm = ConnectionFSM()
fsm.subscribe(lambda o, n, e: print(f"[AUDIT] {o} --({e})--> {n}"))
fsm.dispatch("connect_ok")`
                    }
                ],
                flashcards: [
                    {
                        question: 'What is the difference between the Factory Pattern and the Strategy Pattern?',
                        answer: 'Factory focuses on **creating** the right object cleanly; Strategy focuses on **swapping interchangeable behaviors/algorithms** at runtime.'
                    },
                    {
                        question: 'Why are State Machines preferred over nested `if/else` flags in embedded and protocol code?',
                        answer: 'A State Machine explicitly defines every valid `(state, event) -> next_state` transition, making illegal state combinations impossible and easy to test.'
                    },
                    {
                        question: 'Describe the 3 layers of MVC.',
                        answer: 'Model (domain data & business rules), View (UI/output presentation), Controller (handles user/HTTP input, calls Model, selects View).'
                    }
                ],
                quiz: [
                    {
                        question: 'You have an automotive diagnostic tool that behaves differently depending on `IDLE`, `SCANNING`, and `FAULT` states, with strict rules on allowed transitions. Which pattern fits best?',
                        options: ['Singleton', 'State Machine', 'Decorator', 'Adapter'],
                        correct: 1,
                        explanation: 'A State Machine makes states and valid event transitions explicit and prevents invalid state combinations.'
                    },
                    {
                        question: 'In the Observer pattern, how does the Subject communicate with listeners?',
                        options: [
                            'Listeners poll the Subject every 10ms in a while loop',
                            'Listeners register callbacks/objects with the Subject, which notifies all subscribers when an event happens',
                            'It writes to a SQL table',
                            'It restarts the process'
                        ],
                        correct: 1,
                        explanation: 'Observers subscribe to the Subject and are pushed notifications automatically upon state changes.'
                    }
                ]
            }
        ]
    },
    {
        id: 'systems-cpp-android',
        title: 'Systems, C++, Concurrency & Android/ADB',
        category: 'career-track',
        trackOrder: 7,
        priority: 'Strong / Role-specific',
        icon: '⚙️',
        description: 'Dedicated deep-dives into C++ memory & RAII, Make/CMake/Gradle, Threads/Mutexes/Semaphores/GIL, IPC, FreeRTOS/Zephyr/QNX, and Android ADB.',
        estimatedTime: '15 hours',
        topics: [
            {
                id: 'cpp-memory-pointers',
                title: '1. C++ Fundamentals: Stack, Heap, Pointers, References & Smart Pointers',
                level: 'Intermediate',
                readTime: '35 min',
                content: `
# C++ Fundamentals: Stack, Heap, Pointers & Smart Pointers

## Why C++ Appears in Automation, Robotics, Embedded & Android Jobs

Python is interpreted and garbage-collected—great for tooling and tests, too slow or non-deterministic for **device drivers, robotics, automotive ECUs, browsers, and native Android (\`NDK\`) libraries**. Even if you write Python tests, you often build, profile, and debug C++ binaries!

---

## 1. Compilation Model (Python vs. C++)
- **Python:** Source \`.py\` → bytecode → Python VM executes line by line at runtime.
- **C++:** \`.cpp\` + \`.h\` → **Preprocessor** → **Compiler** (\`g++\`/\`clang++\` → \`.o\` object files) → **Linker** (joins object files + libraries → native machine-code binary).

---

## 2. Stack vs. Heap Memory

| Feature | Stack | Heap |
| :--- | :--- | :--- |
| **Allocation** | Automatic when entering function | Dynamic at runtime (\`std::make_unique\`, \`new\`) |
| **Deallocation** | Automatic when leaving scope \`}\` | Manual (\`delete\`) or **Smart Pointer** |
| **Speed** | Instant (CPU stack pointer bump) | Slower (memory allocator) |
| **Max Size** | Small (~1–8 MB; deep recursion → Stack Overflow!) | Large (GBs of RAM) |

---

## 3. Pointers (\`*\`) vs. References (\`&\`) (Top Interview Question!)

\`\`\`cpp
int value = 42;
int* ptr = &value;   // Pointer: holds the memory ADDRESS of \`value\`
int& ref = value;    // Reference: an ALIAS (another name) for \`value\`

*ptr = 99;           // Dereference pointer -> changes \`value\` to 99
ref = 100;           // Changes \`value\` to 100 directly
\`\`\`

| Property | Pointer (\`int*\`) | Reference (\`int&\`) |
| :--- | :--- | :--- |
| Can be \`nullptr\`? | **Yes** (must check before dereferencing!) | **No** |
| Can be reassigned to point elsewhere? | **Yes** | **No** (bound forever at initialization) |
| Supports pointer arithmetic? | Yes | No |

> **Const Reference (\`const std::string& s\`):** The #1 C++ parameter pattern—avoids copying huge strings/vectors AND guarantees the function cannot modify your original variable!

---

## 4. Modern C++ Smart Pointers (Stop Writing Raw \`new\` / \`delete\`!)

Raw \`new\` / \`delete\` causes **memory leaks** (forgetting \`delete\`), **use-after-free**, and **double-free** security vulnerabilities. Modern C++ (C++11+) uses \`<memory>\`:
- **\`std::unique_ptr<T>\`:** **Sole owner.** Zero overhead; automatically frees memory when leaving scope. Cannot be copied (can be \`std::move\`d). Use by default!
- **\`std::shared_ptr<T>\`:** **Reference-counted shared ownership.** Frees memory when the last \`shared_ptr\` dies.
                `,
                examples: [
                    {
                        title: 'Modern C++ Memory Safety With Smart Pointers & Const Refs',
                        language: 'cpp',
                        code: `#include <iostream>
#include <memory>
#include <string>

struct Packet {
    int id;
    std::string payload;
};

void inspect(const Packet& pkt) {  // Zero copy, read-only!
    std::cout << "Packet #" << pkt.id << ": " << pkt.payload << "\\n";
}

int main() {
    auto pkt = std::make_unique<Packet>(Packet{1, "SENSOR_OK"});
    inspect(*pkt);
    return 0;  // \`pkt\` freed automatically here — zero leaks!
}`
                    }
                ],
                flashcards: [
                    {
                        question: 'What are the 3 key differences between a C++ pointer (`T*`) and a reference (`T&`)?',
                        answer: '1) A pointer can be `nullptr`, a reference cannot. 2) A pointer can be reassigned to another address, a reference is permanently bound. 3) A pointer requires `*` to dereference.'
                    },
                    {
                        question: 'Why pass objects as `const T&` in C++ function parameters?',
                        answer: 'It avoids expensive memory copying of large objects (strings, vectors) while preventing the function from modifying the caller’s data.'
                    },
                    {
                        question: 'When should you choose `std::unique_ptr` vs `std::shared_ptr`?',
                        answer: 'Default to `std::unique_ptr` for single clear ownership (zero runtime overhead); use `std::shared_ptr` only when multiple independent owners genuinely share lifetime.'
                    }
                ],
                quiz: [
                    {
                        question: 'What happens if you dereference a `nullptr` pointer in C++?',
                        options: [
                            'It returns 0 safely',
                            'Undefined behavior / Segmentation Fault (program crash)',
                            'C++ automatically allocates memory',
                            'It converts to Python None'
                        ],
                        correct: 1,
                        explanation: 'Dereferencing `nullptr` triggers undefined behavior, typically an immediate SIGSEGV crash.'
                    },
                    {
                        question: 'Which smart pointer enforces exclusive single ownership and automatically frees heap memory on scope exit?',
                        options: ['std::auto_ptr', 'std::unique_ptr', 'void*', 'raw new/delete'],
                        correct: 1,
                        explanation: '`std::unique_ptr` provides deterministic single-owner cleanup with zero overhead.'
                    }
                ]
            },
            {
                id: 'cpp-constructors-raii-oop',
                title: '2. C++ Constructors, Destructors, RAII & Virtual Polymorphism',
                level: 'Intermediate',
                readTime: '35 min',
                content: `
# C++ Constructors, Destructors, RAII & Virtual Polymorphism

## 1. C++ Constructors vs. Python Constructors

| Feature | Python | C++ |
| :--- | :--- | :--- |
| Constructor Name | \`__new__\` + \`__init__\` | **Exact same name as Class** (no return type!) |
| Overloading | Not supported (uses defaults / \`@classmethod\`) | **Supported!** Multiple constructors with different param lists |
| Member Setup | Inside \`__init__\` body | **Member Initializer List** (\`: id_(id)\`) — faster! |
| Destructor | \`__del__\` (unpredictable GC timing) | **\`~ClassName()\`** — runs **deterministically** at \`}\`! |

---

## 2. All C++ Constructor Types (Classic Exam Question!)

1. **Default Constructor:** \`Sensor() = default;\` (takes 0 args).
2. **Parameterized Constructor:** \`explicit Sensor(std::string id) : id_(std::move(id)) {}\` *(Use \`explicit\` on 1-arg constructors to prevent accidental implicit conversions!)*
3. **Copy Constructor:** \`Sensor(const Sensor& other)\` — creates a clone from another \`Sensor\`.
4. **Move Constructor (C++11):** \`Sensor(Sensor&& other) noexcept\` — steals internal buffers from a temporary object instead of copying!

---

## 3. RAII (Resource Acquisition Is Initialization) — C++'s Superpower

In C++, **constructors acquire resources** (open file, lock mutex, allocate socket) and **destructors release them** automatically when the object leaves scope \`}\`. Even if an exception is thrown halfway through a function, the stack unwinds and **every destructor runs**—guaranteeing zero leaked files or stuck mutexes!

\`\`\`cpp
#include <mutex>

void safe_update(std::mutex& mtx, int& counter) {
    std::lock_guard<std::mutex> lock(mtx); // Constructor locks \`mtx\`
    counter += 1;
    // Even if an exception occurs here, ~lock_guard() ALWAYS unlocks \`mtx\`!
}
\`\`\`

---

## 4. Inheritance & \`virtual\` Polymorphism (Another Classic Trap!)

In Python, *all* methods are polymorphic by default. In C++, **methods are statically bound unless marked \`virtual\`!**
- Always mark base-class polymorphic methods \`virtual\`, mark child overrides \`override\`, and **ALWAYS give polymorphic base classes a \`virtual ~Base() = default;\` destructor** (otherwise deleting a \`Child*\` via a \`Base*\` pointer leaks the child's fields!).
                `,
                examples: [
                    {
                        title: 'RAII Class + Polymorphism in Modern C++',
                        language: 'cpp',
                        code: `#include <iostream>
#include <memory>
#include <string>

class Driver {
public:
    virtual ~Driver() = default;         // Crucial virtual destructor!
    virtual void send(const std::string& msg) = 0;  // Pure virtual interface
};

class SerialDriver : public Driver {
    std::string port_;
public:
    explicit SerialDriver(std::string port) : port_(std::move(port)) {
        std::cout << "Opened " << port_ << "\\n";
    }
    ~SerialDriver() override {
        std::cout << "Closed " << port_ << "\\n";
    }
    void send(const std::string& msg) override {
        std::cout << "[" << port_ << "] TX: " << msg << "\\n";
    }
};

int main() {
    std::unique_ptr<Driver> drv = std::make_unique<SerialDriver>("/dev/ttyUSB0");
    drv->send("PING");
} // ~SerialDriver() runs deterministically right here!`
                    }
                ],
                flashcards: [
                    {
                        question: 'What is RAII in C++?',
                        answer: 'Resource Acquisition Is Initialization: tying resource lifetime (locks, files, memory) to an object’s scope—acquiring in the constructor and releasing deterministically in `~Destructor()`.'
                    },
                    {
                        question: 'Why must a C++ base class with `virtual` methods have a `virtual` destructor?',
                        answer: 'If you delete a derived object through a `Base*` (or `unique_ptr<Base>`) without a `virtual` destructor, only `~Base()` runs and `~Derived()` is skipped, causing resource leaks.'
                    },
                    {
                        question: 'Why put `explicit` on single-argument C++ constructors?',
                        answer: 'It prevents the compiler from silently performing unintended implicit type conversions (e.g., turning an `int` or `const char*` into your class automatically).'
                    }
                ],
                quiz: [
                    {
                        question: 'In `std::lock_guard<std::mutex> guard(mtx);`, when is `mtx` unlocked?',
                        options: [
                            'When the garbage collector runs',
                            'Automatically when `guard` goes out of scope and its destructor runs',
                            'Only when you call `guard.unlock()` manually',
                            'At program shutdown'
                        ],
                        correct: 1,
                        explanation: '`std::lock_guard` is pure RAII: its constructor locks the mutex and its destructor unlocks it at scope exit.'
                    },
                    {
                        question: 'Unlike Python, how does C++ handle a class defining 2 constructors with different parameter lists?',
                        options: [
                            'Compile error',
                            'The second overwrites the first',
                            'Constructor overloading is supported—the compiler picks the matching signature',
                            'Both constructors run sequentially'
                        ],
                        correct: 2,
                        explanation: 'C++ supports static function and constructor overloading by parameter types and counts.'
                    }
                ]
            },
            {
                id: 'build-systems-cmake-gradle',
                title: '3. Build Systems: Make, CMake & Gradle',
                level: 'Intermediate',
                readTime: '25 min',
                content: `
# Build Systems: Make, CMake & Gradle

## Why Build Systems Exist
Compiling 1 file with \`g++ main.cpp -o app\` is easy. Compiling **500 C++ files** with external libraries, debug/release flags, and unit tests across Linux, macOS, and CI runners requires a **build system** that tracks file timestamps and rebuilds *only* what changed.

---

## 1. \`Make\` & \`Makefile\`
\`Make\` checks **Target : Prerequisites** and runs the shell recipe (note: recipes MUST be indented with a real **TAB**, not spaces!). Even in Python/Docker projects, teams put shortcuts in a \`Makefile\` (\`make test\`, \`make lint\`, \`make docker\`).

\`\`\`makefile
.PHONY: test lint clean
test:
\tpytest -v --junitxml=reports/junit.xml
lint:
\truff check src tests
clean:
\trm -rf build/ .pytest_cache/
\`\`\`

---

## 2. \`CMake\` (\`CMakeLists.txt\`) — The C++ Industry Standard
\`CMake\` is a **meta-build system**: you describe targets once in \`CMakeLists.txt\`, and CMake generates Makefiles, Ninja files, or Visual Studio solutions:
- \`cmake -B build -DCMAKE_BUILD_TYPE=Release\` (Configure)
- \`cmake --build build -j$(nproc)\` (Parallel compile across all CPU cores!)
- \`ctest --test-dir build --output-on-failure\` (Run C++ tests!)

---

## 3. \`Gradle\` (\`build.gradle.kts\`) — Android, Java & Kotlin
In Android repos, **always run the Gradle Wrapper (\`./gradlew\`)**, never global \`gradle\`, because \`gradlew\` pins the exact project Gradle version:
\`\`\`bash
./gradlew test                 # Run fast local JVM unit tests
./gradlew assembleDebug        # Build debug APK (app/build/outputs/apk/debug/)
./gradlew connectedAndroidTest # Run instrumentation tests on connected ADB device!
\`\`\`
                `,
                examples: [
                    {
                        title: 'Clean Modern CMakeLists.txt With Library, Executable & Unit Test',
                        language: 'cmake',
                        code: `cmake_minimum_required(VERSION 3.20)
project(TelemetryApp VERSION 1.0 LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

add_library(telemetry_core src/parser.cpp)
target_include_directories(telemetry_core PUBLIC include)
target_compile_options(telemetry_core PRIVATE -Wall -Wextra -Werror)

add_executable(telemetry_cli src/main.cpp)
target_link_libraries(telemetry_cli PRIVATE telemetry_core)

enable_testing()
add_executable(test_parser tests/test_parser.cpp)
target_link_libraries(test_parser PRIVATE telemetry_core)
add_test(NAME ParserTests COMMAND test_parser)`
                    }
                ],
                flashcards: [
                    {
                        question: 'What is the difference between `Make` and `CMake`?',
                        answer: '`Make` directly runs recipes in a `Makefile`; `CMake` is a cross-platform build generator that reads `CMakeLists.txt` and outputs Ninja/Makefiles/IDE projects.'
                    },
                    {
                        question: 'Why should Android projects always invoke `./gradlew` instead of `gradle`?',
                        answer: 'The Gradle Wrapper (`./gradlew`) automatically downloads and runs the exact Gradle version pinned by the repository, avoiding "works on my laptop" build breaks.'
                    },
                    {
                        question: 'What does `.PHONY: test` do in a Makefile?',
                        answer: 'It tells `make` that `test` is a task name, not a real file on disk—so `make test` still runs even if a folder/file named `test` exists.'
                    }
                ],
                quiz: [
                    {
                        question: 'Which command builds a CMake project using the `build/` folder in parallel?',
                        options: [
                            'cmake run build/',
                            'cmake --build build -j',
                            'make cmake',
                            './gradlew build'
                        ],
                        correct: 1,
                        explanation: '`cmake --build <dir> -j` invokes the underlying generator (Make/Ninja) across parallel jobs.'
                    },
                    {
                        question: 'Which Gradle command compiles a debug Android APK?',
                        options: ['./gradlew assembleDebug', './gradlew compileApk', 'cmake --apk', 'adb build'],
                        correct: 0,
                        explanation: '`./gradlew assembleDebug` outputs `app-debug.apk`, ready for `adb install`.'
                    }
                ]
            },
            {
                id: 'concurrency-profiling-mastery',
                title: '4. Concurrency (Threads, Mutex, Semaphores, GIL) & Profiling',
                level: 'Job-Ready',
                readTime: '35 min',
                content: `
# Concurrency, Synchronization & Performance Profiling

## 1. Process vs. Thread (Review & Deep Dive)
- **Process:** Isolated virtual memory space, own file descriptors, heavy context switch. One crashed process doesn't corrupt another process's RAM.
- **Thread:** Runs *inside* a process and **shares heap & global memory** with sibling threads (each thread has its own CPU registers & Stack). Fast communication, **high bug risk**!

---

## 2. The 4 Synchronization Primitives You Must Know

1. **Race Condition:** Two threads read/modify shared state simultaneously (\`balance += 10\` is actually 3 CPU ops: *Load → Add → Store*). Outcomes depend on random OS scheduler timing!
2. **Mutex (\`std::mutex\` / \`threading.Lock\`):** Mutual exclusion—**only 1 thread** can hold the lock at a time. That same thread must unlock it.
3. **Semaphore:** A thread-safe counter allowing up to **\`N\` threads** into a resource pool (e.g., max 4 hardware devices or DB connections). A binary semaphore (\`N=1\`) can also signal between producer/consumer threads.
4. **Condition Variable:** Lets a thread sleep at 0% CPU until another thread signals *"data is ready in the queue!"* (way better than \`while (!ready) {}\` busy-waiting!).

### Deadlocks (And the 1 Simple Rule to Prevent Them)
**Deadlock:** Thread 1 holds \`Lock A\` and waits for \`Lock B\`; Thread 2 holds \`Lock B\` and waits for \`Lock A\`. Both freeze forever!
- **Prevention:** Always acquire multiple locks in the **exact same global order** (always \`A\` before \`B\`), keep locked critical sections tiny, or use \`std::scoped_lock(mtxA, mtxB)\` / lock timeouts.

---

## 3. Python Concurrency & The GIL (Global Interpreter Lock)

**Why does Python behave differently from C++ / Java with threads?**
In standard CPython, the **GIL** allows **only one thread to execute Python bytecode at a time** per process (to protect reference-counting memory management).

| Workload Type | Best Python Tool | Why |
| :--- | :--- | :--- |
| **I/O-Bound** (REST APIs, DB queries, \`adb\`, sockets) | **\`threading\`** or **\`asyncio\`** | Threads release the GIL while waiting on network/disk I/O! |
| **CPU-Bound** (video frames, crypto, heavy math) | **\`multiprocessing\`** | Spawns separate OS processes—each with its **own GIL**—scaling across all CPU cores! |

---

## 4. Performance Profiling ("Measure, Don't Guess!")
- **Python CPU hotspots:** \`python3 -m cProfile -s cumtime app.py | head -n 25\`
- **C++ / Linux CPU flamegraphs:** \`perf record -g ./app && perf report\`
- **C++ Memory Leaks & Invalid Reads:** \`valgrind --leak-check=full ./app\` (or compile with AddressSanitizer: \`-fsanitize=address,undefined\`).
                `,
                examples: [
                    {
                        title: 'Python Threading + Lock vs. Multiprocessing Pool',
                        language: 'python',
                        code: `import threading
from concurrent.futures import ProcessPoolExecutor

# 1. Thread-safe state with Mutex (Lock)
class SafeMetrics:
    def __init__(self):
        self._lock = threading.Lock()
        self.errors = 0

    def record_error(self):
        with self._lock:
            self.errors += 1

# 2. Bypassing the GIL for CPU-bound work
def heavy_hash(n: int) -> int:
    return sum(i * i for i in range(n))

if __name__ == "__main__":
    with ProcessPoolExecutor() as pool:
        results = list(pool.map(heavy_hash, [1_000_000, 1_000_000]))
        print(results)`
                    }
                ],
                flashcards: [
                    {
                        question: 'What is the difference between a Mutex and a Semaphore?',
                        answer: 'A Mutex gives exclusive ownership to 1 thread at a time (locked & unlocked by the same owner); a Semaphore is a counter permitting up to N concurrent accesses or cross-thread signaling.'
                    },
                    {
                        question: 'How does Python’s GIL affect `threading` vs `multiprocessing`?',
                        answer: 'Because the GIL serializes Python bytecode execution inside one process, `threading`/`asyncio` speeds up I/O-bound tasks (waiting on network/disk), while `multiprocessing` achieves true multi-core CPU parallelism.'
                    },
                    {
                        question: 'How do you prevent Deadlocks when acquiring two locks?',
                        answer: 'Enforce a strict global lock-acquisition order (every thread locks A before B), use deadlock-avoiding multi-lock guards (`std::scoped_lock`), or use timeouts.'
                    }
                ],
                quiz: [
                    {
                        question: 'You need to query 200 REST API endpoints concurrently in Python. Which approach works well without spawning 200 heavy OS processes?',
                        options: [
                            'Single sequential loop',
                            '`asyncio` (or `ThreadPoolExecutor`) because waiting on HTTP I/O releases the GIL',
                            'Increasing recursion depth',
                            'Writing a Makefile'
                        ],
                        correct: 1,
                        explanation: 'Network requests spend 99% of their time waiting on sockets (I/O-bound), where `asyncio` or threads overlap waits efficiently.'
                    },
                    {
                        question: 'Which Linux/C++ tool detects heap memory leaks and out-of-bounds memory accesses at runtime?',
                        options: ['grep', 'valgrind (or AddressSanitizer)', 'git diff', 'jq'],
                        correct: 1,
                        explanation: '`valgrind` and compiler sanitizers (`-fsanitize=address`) pinpoint memory leaks and invalid memory reads/writes.'
                    }
                ]
            },
            {
                id: 'ipc-embedded-rtos',
                title: '5. IPC (Sockets, Shared Memory, Queues) & Embedded / RTOS (FreeRTOS, Zephyr, QNX)',
                level: 'Intermediate',
                readTime: '35 min',
                content: `
# Inter-Process Communication (IPC) & Embedded / RTOS Basics

## 1. Inter-Process Communication (IPC)

Because processes cannot read each other's virtual memory, the OS provides **IPC channels**:

| IPC Mechanism | How It Works | Speed | Best Use Case |
| :--- | :--- | :--- | :--- |
| **Pipes & Named FIFOs** | Byte stream (\`fd[0]\` read, \`fd[1]\` write) | Fast | Parent-child processes, Linux CLI \`|\` |
| **Unix Domain Sockets** | Socket file (\`/tmp/app.sock\`) skipping TCP network stack | Very Fast | Local daemons (Docker daemon, Wayland, DBs) |
| **TCP / UDP Sockets** | Networked streams/datagrams over IP:Port | Medium | Microservices, remote HIL test benches |
| **Message Queues** | Structured discrete messages (POSIX \`mq\`, ZeroMQ, RabbitMQ) | Fast | Decoupled producer-consumer pipelines |
| **POSIX Shared Memory** | Maps identical physical RAM pages into 2+ processes | **Fastest (Zero-Copy)** | Camera/LiDAR/radar buffers—**MUST pair with Mutex/Semaphore!** |

---

## 2. Embedded & Real-Time Operating Systems (RTOS)

Desktop Linux/Windows optimize for **average fairness**—if the OS decides to flush disk buffers for 40ms, your app waits.
In **braking ECUs, drones, pacemakers, or industrial robots**, waiting 40ms is catastrophic!

An **RTOS** guarantees **determinism**: worst-case response latency is bounded and predictable.

### Key RTOS Concepts (Interview Essentials!)
1. **Preemptive Priority Scheduling:** Every task has a priority. The instant a higher-priority task becomes ready (e.g., from a hardware interrupt), the RTOS pauses the lower-priority task within microseconds!
2. **Interrupt Service Routine (ISR):** Hardware pin/timer fires → CPU jumps to a tiny ISR → ISR pushes an event to a queue/semaphore (never block or \`malloc\` inside an ISR!) → wakes high-priority task.
3. **Priority Inversion (Famous Mars Pathfinder Bug!):** Low-priority Task L holds Mutex M; High-priority Task H needs M and blocks; Medium-priority Task M2 preempts L forever, starving H!
   *Fix:* **Priority Inheritance**—the RTOS temporarily boosts L to H's priority until L releases Mutex M!
4. **Watchdog Timer (WDT):** Hardware countdown timer. Firmware must periodically "kick/pet" it; if software deadlocks, the WDT hardware-resets the chip!

### The 3 RTOS Ecosystems From Your Job List
- **FreeRTOS:** Tiny, ultra-popular C RTOS on microcontrollers (ARM Cortex-M, ESP32, STM32).
- **Zephyr:** Modern Linux-Foundation RTOS with device-tree configs, Bluetooth/networking stacks, and great CMake/West tooling.
- **QNX:** Safety-certified microkernel POSIX RTOS dominating **automotive cockpits, infotainment & ADAS**.
                `,
                examples: [
                    {
                        title: 'FreeRTOS Task & Queue Pattern (Conceptual C Snippet)',
                        language: 'c',
                        code: `// ISR pushes sensor byte to queue safely (non-blocking), Task processes it:
void SensorTask(void *pvParameters) {
    uint32_t reading = 0;
    for (;;) {
        // Blocks at 0% CPU until queue receives data from ISR:
        if (xQueueReceive(sensorQueue, &reading, portMAX_DELAY) == pdPASS) {
            process_reading(reading);
            kick_watchdog();
        }
    }
}`
                    }
                ],
                flashcards: [
                    {
                        question: 'What is Priority Inversion in an RTOS and how is it solved?',
                        answer: 'A high-priority task waits on a mutex held by a low-priority task while medium-priority tasks keep preempting the low-priority one. Solved via **Priority Inheritance** (temporarily boosting the mutex holder’s priority).'
                    },
                    {
                        question: 'Why is Shared Memory the fastest IPC mechanism, and what extra care does it require?',
                        answer: 'Both processes read/write the exact same physical RAM pages (zero kernel copying), so you MUST synchronize access using a cross-process Mutex or Semaphore to avoid race conditions.'
                    },
                    {
                        question: 'Why should an Interrupt Service Routine (ISR) never sleep, block, or do heavy processing?',
                        answer: 'ISRs preempt normal execution and block other interrupts; they should do minimal work (read register, post to a queue/semaphore) and defer heavy work to a task.'
                    }
                ],
                quiz: [
                    {
                        question: 'What problem does a hardware Watchdog Timer (WDT) solve in embedded systems?',
                        options: [
                            'Compressing log files',
                            'Automatically resetting the microcontroller if firmware hangs or deadlocks and stops petting the timer',
                            'Encrypting Wi-Fi packets',
                            'Replacing CMake'
                        ],
                        correct: 1,
                        explanation: 'A Watchdog Timer recovers unattended embedded devices from software hangs by forcing a hardware reset.'
                    },
                    {
                        question: 'Which RTOS is a POSIX-compliant microkernel widely used in automotive ADAS & digital cockpits?',
                        options: ['Windows 11', 'QNX', 'ReactOS', 'MS-DOS'],
                        correct: 1,
                        explanation: 'BlackBerry QNX is a commercial microkernel RTOS heavily used in safety-critical automotive systems.'
                    }
                ]
            },
            {
                id: 'android-adb-java-kotlin',
                title: '6. Android OS, ADB, Logcat Automation & Java/Kotlin Basics',
                level: 'Job-Ready',
                readTime: '35 min',
                content: `
# Android OS, ADB, Logcat Automation & Java/Kotlin Basics

## 1. Android OS Architecture (What Happens Under the Hood)

1. **Linux Kernel:** Hardware drivers, memory, power, security (every installed Android app gets its own **Linux UID sandbox!**), and **Binder IPC**.
2. **HAL (Hardware Abstraction Layer) & Native C/C++:** Audio, camera, Bluetooth, sensors.
3. **ART (Android Runtime):** Executes compiled app bytecode (\`.dex\`).
4. **Java/Kotlin App Components:**
   - **Activity:** One UI screen.
   - **Service:** Background work without UI.
   - **BroadcastReceiver:** Listens for system events (\`BOOT_COMPLETED\`, battery low).
   - **ContentProvider:** Shares structured data cleanly between apps.

---

## 2. Mastering ADB (Android Debug Bridge)

ADB has 3 parts: **Client** (your terminal/Python script) → **ADB Server** (host port \`5037\`) → **\`adbd\` daemon** (on the phone/emulator/automotive head unit).

\`\`\`bash
adb devices -l                         # List connected devices + model/transport IDs
adb -s <serial> shell                  # Target a SPECIFIC device when multiple are plugged in!
adb install -r -d app-debug.apk        # Reinstall (-r) and allow version downgrade (-d)
adb uninstall com.example.sensorapp    # Uninstall package
adb push config.json /data/local/tmp/  # Send file TO Android device
adb pull /sdcard/Logs/ ./device_logs/  # Download files FROM Android device
adb shell pm list packages | grep app  # Check installed packages
adb shell dumpsys battery              # Inspect battery/thermal/service states!
adb bugreport ./bugreport.zip          # Full system dump for Jira bug reports
\`\`\`

---

## 3. \`adb logcat\` Forensics (Catching Crashes & ANRs)

\`\`\`bash
adb logcat -c                                  # Clear ring buffer before running a test
adb logcat -d > test_run.log                   # Dump buffer and EXIT immediately (vital for CI!)
adb logcat -d *:E                              # Show Error (E) and Fatal (F) logs only
adb logcat -d | grep -iE "FATAL EXCEPTION|ANR" # Spot Java/Kotlin crashes & frozen UI threads
\`\`\`
- **Crash (\`FATAL EXCEPTION\`):** Uncaught exception killed the app process.
- **ANR (Application Not Responding):** Main UI thread was blocked for **>5 seconds** (e.g., doing network/disk I/O on the UI thread!).
- **Native Crash / Tombstone (\`/data/tombstones/\`):** C/C++ \`SIGSEGV\` crash in NDK libraries.

---

## 4. Java & Kotlin Basics (Reading Android App & Test Code)

Kotlin is 100% interoperable with Java on ART, adding **null-safety (\`String?\`)** and concise constructors:

\`\`\`kotlin
// Kotlin: primary constructor + init block + data class
class SensorReader(private val port: String, val baudRate: Int = 115200) {
    init {
        require(port.isNotBlank()) { "Port cannot be empty" }
    }
}

data class CrashSummary(val process: String, val count: Int)
\`\`\`

\`\`\`java
// Java: constructor shares the exact class name, no return type
public class SensorReader {
    private final String port;
    public SensorReader(String port) {
        this.port = port;
    }
}
\`\`\`
                `,
                examples: [
                    {
                        title: 'Python + ADB Automated Smoke Test Runner',
                        language: 'python',
                        code: `import subprocess

def run_adb(serial: str, *args: str) -> str:
    cmd = ["adb", "-s", serial, *args]
    res = subprocess.run(cmd, capture_output=True, text=True, timeout=20, check=True)
    return res.stdout

def verify_no_crashes(serial: str, package_name: str) -> list[str]:
    run_adb(serial, "logcat", "-c")
    run_adb(serial, "shell", "monkey", "-p", package_name, "-c", "android.intent.category.LAUNCHER", "1")
    logs = run_adb(serial, "logcat", "-d", "*:E")
    return [line for line in logs.splitlines() if "FATAL EXCEPTION" in line or "ANR in" in line]`
                    }
                ],
                flashcards: [
                    {
                        question: 'What happens if you run `adb logcat` inside a Python `subprocess.run()` script WITHOUT the `-d` flag?',
                        answer: '`adb logcat` streams continuously forever and never exits, causing your Python script (and CI job) to hang until timeout. `-d` dumps the current log buffer and exits.'
                    },
                    {
                        question: 'What causes an ANR (Application Not Responding) in Android?',
                        answer: 'Blocking the Android Main/UI thread for too long (typically >5 seconds), usually by performing slow network, database, or disk operations on the UI thread.'
                    },
                    {
                        question: 'How do you target one specific Android device with ADB when 3 devices are plugged into a test rack?',
                        answer: 'Use `adb -s <device_serial> <command>` (or set the `ANDROID_SERIAL` environment variable).'
                    }
                ],
                quiz: [
                    {
                        question: 'Which `adb` command copies a crash dump FROM an Android phone to your computer?',
                        options: ['adb push', 'adb pull', 'adb copy', 'adb fetch'],
                        correct: 1,
                        explanation: '`adb pull <device_path> <local_path>` downloads files from Android to host; `adb push` uploads to the device.'
                    },
                    {
                        question: 'In Android OS security, how are apps isolated from each other at the kernel level?',
                        options: [
                            'All apps run as root',
                            'Each app is assigned its own unique Linux User ID (UID) and sandbox directory',
                            'Apps share one global memory space',
                            'Android uses Docker containers for every button'
                        ],
                        correct: 1,
                        explanation: 'Android leverages Linux multi-user UID isolation so one app cannot read another app’s private files.'
                    }
                ]
            }
        ]
    }
];
