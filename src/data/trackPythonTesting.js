// Deep Career Track Part 2: Python Engineering & OOP Mastery + Testing & pytest Automation

export const trackPythonTesting = [
    {
        id: 'python-mastery',
        title: 'Python Engineering & OOP Mastery',
        category: 'career-track',
        trackOrder: 2,
        priority: 'Appears in almost every job',
        icon: '🐍',
        description: 'Zero-to-senior mastery: Python memory & data structures, Constructors (__new__/__init__), full OOP, Decorators, REST APIs, and AI workflows.',
        estimatedTime: '16 hours',
        topics: [
            {
                id: 'python-memory-functions-core',
                title: '1. Python Execution Model, Memory, Functions & Type Hints',
                level: 'Foundations',
                readTime: '30 min',
                content: `
# Python Execution Model, Memory, Functions & Type Hints

## 1. Everything in Python Is an Object (References, Not Boxes!)

In C/C++, a variable \`int x = 10;\` is a box in memory holding \`10\`.
In Python, **variables are name tags (references) attached to objects on the heap**:

\`\`\`python
a = [1, 2, 3]
b = a           # b points to the EXACT SAME list object! (Not a copy!)
b.append(4)
print(a)        # [1, 2, 3, 4]  <-- Surprise if you didn't know!
print(a is b)   # True (same memory address: id(a) == id(b))
\`\`\`

### Mutable vs. Immutable Objects (Huge Interview Topic!)
- **Immutable (cannot change in place):** \`int\`, \`float\`, \`str\`, \`bool\`, \`tuple\`, \`frozenset\`, \`bytes\`.
  Doing \`x = x + 1\` creates a **new** integer object and moves the name tag \`x\`.
- **Mutable (can change in place):** \`list\`, \`dict\`, \`set\`, custom class instances.
  - **\`==\`** compares **values** (*"Do they look equal?"*).
  - **\`is\`** compares **object identity / memory address** (*"Are they the exact same object?"*). Always use \`is None\` / \`is not None\`!

### Shallow Copy vs. Deep Copy
\`\`\`python
import copy
nested = [[1, 2], [3, 4]]
shallow = nested.copy()          # New outer list, STILL shares inner lists!
deep = copy.deepcopy(nested)     # Completely independent clone!
\`\`\`

---

## 2. Functions, Arguments (\`*args\`, \`**kwargs\`) & Scopes (LEGB)

\`\`\`python
def run_check(target: str, retries: int = 3, *args: str, **options: str) -> bool:
    """
    target: positional or keyword argument
    retries: optional default parameter
    *args: captures extra positional arguments as a tuple
    **options: captures extra keyword arguments as a dict
    """
    print(f"Checking {target} (retries={retries}), extra={args}, opts={options}")
    return True

run_check("api", 5, "fast", "strict", env="staging", region="eu")
\`\`\`

### The LEGB Scope Lookup Rule
When Python reads a variable name, it searches strictly in order:
1. **L (Local):** Inside current function.
2. **E (Enclosing):** Inside outer nested function (closures).
3. **G (Global):** Top level of the module file.
4. **B (Built-in):** \`len\`, \`print\`, \`ValueError\`, etc.

*(Tip: Never name a variable \`list\`, \`dict\`, \`id\`, or \`str\`—you shadow Built-ins!)*

---

## 3. Modern Type Hints (\`typing\`)
Type hints don't slow down runtime—they let VS Code, \`mypy\`, and teammates catch \`None\` bugs and wrong types *before* running code:

\`\`\`python
def find_user(users: dict[int, str], user_id: int) -> str | None:
    return users.get(user_id)
\`\`\`
                `,
                examples: [
                    {
                        title: 'Demonstrating Reference Aliasing, == vs is, and Shallow vs Deep Copy',
                        language: 'python',
                        code: `import copy

x = [1, 2]
y = [1, 2]
print("x == y:", x == y)   # True  (same contents)
print("x is y:", x is y)   # False (two different objects in memory!)

matrix = [[10, 20], [30, 40]]
shallow = matrix.copy()
shallow[0][0] = 999
print("Original affected by shallow:", matrix)  # [[999, 20], [30, 40]]

deep = copy.deepcopy(matrix)
deep[0][0] = 1
print("Original untouched by deep:", matrix)    # Still [[999, 20], [30, 40]]`
                    }
                ],
                flashcards: [
                    {
                        question: 'What is the difference between `==` and `is` in Python?',
                        answer: '`==` checks value equality (`__eq__`), whereas `is` checks object identity (`id(a) == id(b)`—whether two variables point to the exact same object in memory).'
                    },
                    {
                        question: 'Why does mutating `shallow = original.copy()` still affect `original` for nested lists?',
                        answer: '`.copy()` performs a shallow copy: it creates a new outer list, but still stores references to the exact same inner list objects. Use `copy.deepcopy()` for nested structures.'
                    },
                    {
                        question: 'What does `*args` vs `**kwargs` accept in a Python function signature?',
                        answer: '`*args` collects extra positional arguments into a `tuple`; `**kwargs` collects extra keyword arguments into a `dict`.'
                    },
                    {
                        question: 'What does Python’s LEGB rule stand for?',
                        answer: 'The variable name lookup order: Local -> Enclosing -> Global -> Built-in.'
                    }
                ],
                quiz: [
                    {
                        question: 'Given `a = [1, 2]; b = a; b.append(3)`, what is `a`?',
                        options: ['[1, 2]', '[1, 2, 3]', 'None', 'Raises TypeError'],
                        correct: 1,
                        explanation: '`b = a` binds `b` to the same mutable list object in memory, so mutating via `b` is visible through `a`.'
                    },
                    {
                        question: 'Which check is Pythonic and always recommended when testing for `None`?',
                        options: ['if val == None:', 'if val is None:', 'if val === None:', 'if not val:'],
                        correct: 1,
                        explanation: '`is None` checks exact singleton identity and cannot be fooled by custom `__eq__` or falsy values like `0` or `""`.'
                    },
                    {
                        question: 'Which Python type is IMMUTABLE?',
                        options: ['list', 'dict', 'set', 'tuple'],
                        correct: 3,
                        explanation: 'Tuples (like `str`, `int`, `frozenset`) cannot be modified in place after creation.'
                    }
                ]
            },
            {
                id: 'python-core-collections',
                title: '2. Collections, Generators, File I/O, Exceptions & Logging',
                level: 'Foundations',
                readTime: '30 min',
                content: `
# Collections, Generators, File I/O, Exceptions & Logging

## 1. Choosing the Right Data Structure (Performance Matters)

| Type | Ordered? | Mutable? | Lookup Speed | Use Case |
| :--- | :--- | :--- | :--- | :--- |
| **\`list\`** | Yes | Yes | \`O(n)\` search, \`O(1)\` index | Ordered sequences, stacks |
| **\`tuple\`** | Yes | **No** | \`O(n)\` search | Fixed records, dict keys, coordinates |
| **\`dict\`** | Yes (3.7+) | Yes | **\`O(1)\` hash** | JSON payloads, configs, caches |
| **\`set\`** | No | Yes | **\`O(1)\` hash** | Unique IDs, fast \`in\` membership |

> **Rule of Thumb:** If you write \`for item in big_list: if item not in seen:\`, make \`seen\` a **\`set()\`**, NOT a list! Checking \`in\` on 100,000 items drops from 100,000 steps to **1 step**.

### \`collections\` Power Tools
- \`defaultdict(list)\`: Auto-initializes missing keys—no \`if key not in d:\` boilerplate.
- \`Counter(items)\`: Instant frequency histogram (\`Counter(errors).most_common(5)\`).
- \`deque(maxlen=100)\`: Ring buffer keeping only the last 100 log lines in \`O(1)\` memory!

---

## 2. Comprehensions & Memory-Efficient Generators (\`yield\`)

\`\`\`python
# List comprehension: builds ALL items in RAM at once
squares_list = [x * x for x in range(10) if x % 2 == 0]

# Generator function: produces ONE item at a time lazily (tiny RAM even for 10GB logs!)
def stream_errors(log_path: str):
    with open(log_path, "r", encoding="utf-8") as f:
        for line in f:
            if "ERROR" in line:
                yield line.strip()
\`\`\`

---

## 3. Modern File Paths (\`pathlib\`), JSON & Structured \`logging\`

Stop concatenating paths with \`"logs/" + name\`—use \`pathlib.Path\`:
\`\`\`python
from pathlib import Path
import json, logging

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")

report_path = Path("reports") / "summary.json"
report_path.parent.mkdir(parents=True, exist_ok=True)
report_path.write_text(json.dumps({"passed": 42, "failed": 0}, indent=2), encoding="utf-8")
\`\`\`

---

## 4. Exception Handling Done Right (\`try / except / else / finally\`)

- **NEVER write bare \`except:\` or \`except Exception: pass\`**—silently swallowing bugs makes debugging impossible!
- Catch the **most specific exception** (\`FileNotFoundError\`, \`ValueError\`, \`requests.Timeout\`).
- Use \`raise ... from err\` to preserve the original traceback!

\`\`\`python
try:
    port = int(raw_port)
except ValueError as err:
    raise ValueError(f"Invalid port config '{raw_port}'") from err
else:
    print("Only runs if NO exception occurred")
finally:
    print("ALWAYS runs (cleanup)")
\`\`\`
                `,
                examples: [
                    {
                        title: 'Streaming a Huge Log File Without Running Out of RAM',
                        language: 'python',
                        code: `from collections import Counter
from pathlib import Path

def count_error_codes(log_file: Path) -> Counter:
    counts: Counter = Counter()
    with log_file.open("r", encoding="utf-8") as fh:
        for line in fh:  # Streams 1 line at a time, NOT file.readlines()!
            if "[ERROR]" in line:
                code = line.strip().split()[-1]
                counts[code] += 1
    return counts`
                    }
                ],
                flashcards: [
                    {
                        question: 'Why should you iterate `for line in f:` instead of `for line in f.readlines():` on a 2GB log file?',
                        answer: '`f.readlines()` loads the entire 2GB file into a list in RAM at once; iterating the file object directly streams one line at a time in constant memory.'
                    },
                    {
                        question: 'What is the difference between a list comprehension `[x for x in ...]` and a generator (`yield` / `(x for x in ...)`)?',
                        answer: 'A list comprehension materializes every element in memory immediately; a generator computes and yields one element lazily on demand.'
                    },
                    {
                        question: 'In `try / except / else / finally`, when does the `else` block run?',
                        answer: 'The `else` block runs ONLY if the `try` block completed with zero exceptions. `finally` runs no matter what.'
                    }
                ],
                quiz: [
                    {
                        question: 'Which standard-library class keeps only the most recent 50 log lines automatically in O(1) time?',
                        options: ['list', 'collections.deque(maxlen=50)', 'tuple', 'set'],
                        correct: 1,
                        explanation: '`deque(maxlen=50)` acts as a bounded ring buffer, automatically dropping the oldest item when full.'
                    },
                    {
                        question: 'Why is `except Exception: pass` considered an anti-pattern?',
                        options: [
                            'It slows Python down by 10x',
                            'It silently hides bugs, making failures impossible to diagnose',
                            'It is a syntax error in Python 3.12',
                            'It deletes local variables'
                        ],
                        correct: 1,
                        explanation: 'Swallowing all exceptions hides root causes and breaks fail-fast automation.'
                    }
                ]
            },
            {
                id: 'python-oop-constructors',
                title: '3. Python OOP & Constructors Deep Dive (__new__, __init__, self, MRO)',
                level: 'Job-Ready',
                readTime: '40 min',
                content: `
# Python OOP & Constructors Deep Dive

*If a teacher or interviewer asks you about **constructors, \`self\`, \`super()\`, inheritance, encapsulation, or dunder methods**, everything you need to answer with complete confidence is right here.*

---

## 1. Class vs. Object (The Mental Model)

- **Class (The Blueprint):** Defines structure (attributes) and behavior (methods). Exists once in memory.
- **Object / Instance (The House):** Built in memory from that blueprint. Two objects have separate memory—changing \`u1.name\` never touches \`u2.name\`.

---

## 2. What Is a Constructor in Python? (\`__new__\` vs. \`__init__\`)

Unlike Java or C++, Python splits object construction into **two special methods**:

| Step | Method | Parameter | Job | Must Return |
| :--- | :--- | :--- | :--- | :--- |
| **1. Birth (Allocation)** | \`__new__(cls, *args, **kwargs)\` | \`cls\` (the Class) | **True Constructor.** Allocates memory and creates the blank object instance. | The newly created instance (\`super().__new__(cls)\`) |
| **2. Setup (Initialization)** | \`__init__(self, *args, **kwargs)\` | \`self\` (that blank instance) | **Initializer.** Runs automatically right after \`__new__\`, sets attributes and validates inputs. | \`None\` (returning anything else raises \`TypeError\`!) |

> **Why would you ever override \`__new__\`?**
> Almost never in daily CRUD code—ONLY when implementing **Singletons**, object pools, or subclassing **immutable** built-in types like \`str\`, \`int\`, or \`tuple\` (because by the time \`__init__\` runs, an immutable object cannot be altered!).

\`\`\`python
class Device:
    def __new__(cls, *args, **kwargs):
        print("1. __new__: Creating blank object in RAM")
        instance = super().__new__(cls)
        return instance

    def __init__(self, serial: str, os_name: str = "Android"):
        print("2. __init__: Validating & initializing state")
        if not serial.strip():
            raise ValueError("serial cannot be empty")
        self.serial = serial
        self.os_name = os_name

d = Device("PIXEL-9")
\`\`\`

---

## 3. Why \`self\` Exists (What Python Does Behind Your Back)

In Java/C++/JS, \`this\` is implicit. In Python, **\`self\` is explicitly listed as the 1st parameter**:
- When you call \`d.reboot()\`, Python secretly converts it to \`Device.reboot(d)\`!
- \`self\` is simply the variable holding \`d\`.
- If you forget \`self\` in \`def reboot():\`, calling \`d.reboot()\` crashes with:
  \`TypeError: Device.reboot() takes 0 positional arguments but 1 was given\`.

---

## 4. Instance Attributes vs. Class Attributes (+ Mutable Default Bug!)

- **Instance Attribute (\`self.serial\`):** Lives inside \`d.__dict__\`—unique to each object.
- **Class Attribute:** Lives on \`Device.__dict__\`—**shared by ALL instances**.

### The #1 Python Constructor Trap (Asked in Interviews Constantly!)
\`\`\`python
# ❌ BUGGY CODE:
class BadSuite:
    shared_logs = []                 # Trap 1: Shared across ALL BadSuite objects!
    def __init__(self, tags=[]):     # Trap 2: Default list created ONCE at def-time!
        self.tags = tags             # Every instance omitting \`tags\` shares ONE list!

# ✅ SENIOR CODE:
class GoodSuite:
    framework = "pytest"             # Immutable constant -> safe as class attribute

    def __init__(self, name: str, tags: list[str] | None = None):
        self.name = name
        self.logs: list[str] = []    # Fresh list per object!
        self.tags = list(tags) if tags is not None else []
\`\`\`

---

## 5. Types of Constructors & Methods in Python

Python **does NOT support Java/C++ constructor overloading** (writing two \`__init__\` methods just overwrites the first). Instead, Python uses:
1. **Default parameters** (\`os_name: str = "Android"\`).
2. **\`@classmethod\` Alternative Constructors (Factory Methods):** Receives \`cls\`, allowing subclasses to work cleanly too!
3. **\`@staticmethod\`:** Utility helper living inside the class namespace (needs neither \`self\` nor \`cls\`).

\`\`\`python
import json

class Config:
    def __init__(self, host: str, port: int = 8080):
        self.host = host
        self.port = port

    @classmethod
    def from_json(cls, raw: str) -> "Config":
        data = json.loads(raw)
        return cls(host=data["host"], port=data["port"])

    @staticmethod
    def is_valid_port(port: int) -> bool:
        return 1 <= port <= 65535
\`\`\`

---

## 6. Inheritance, \`super()\` & MRO (Method Resolution Order)

- If a child class does **not** define \`__init__\`, it inherits the parent's \`__init__\` automatically.
- If the child **defines \`__init__\`**, it **overrides** the parent's! You **must** call \`super().__init__(...)\`, otherwise the parent's attributes are never initialized!
- **Multiple Inheritance & MRO:** Python uses **C3 Linearization** (\`ChildClass.__mro__\`) to walk parent classes cleanly without calling a shared grandparent twice (solving the "Diamond Problem").

---

## 7. Encapsulation (\`_\`, \`__\`, \`@property\`), Destructors & \`@dataclass\`

| Syntax | Meaning | Use Case |
| :--- | :--- | :--- |
| \`self.port\` | Public | Part of public API |
| \`self._port\` | Protected (convention) | Internal detail—don't touch from outside |
| \`self.__port\` | Name mangling (\`_Class__port\`) | Avoid accidental name clash in subclasses |
| \`@property\` | Pythonic Getter/Setter | Validate values cleanly on \`obj.port = 99999\` |

- **Destructor (\`__del__\`):** Runs when Garbage Collector frees the object—timing is unpredictable! **Never** rely on \`__del__\` for closing files/DB sockets. Use **Context Managers (\`with\` via \`__enter__\` & \`__exit__\`)** instead.
- **\`@dataclass\`:** Auto-generates \`__init__\`, \`__repr__\`, and \`__eq__\` for data classes (use \`field(default_factory=list)\` for mutable fields!).
- **Composition over Inheritance:** Instead of deep 5-level inheritance trees (\`Animal → Mammal → Dog\`), prefer **has-a** composition (\`TestRunner\` *has a* \`HttpClient\` passed into \`__init__\`).
                `,
                examples: [
                    {
                        title: 'Complete Senior OOP Example: super(), @property, @classmethod, Context Manager & @dataclass',
                        language: 'python',
                        code: `from dataclasses import dataclass, field

@dataclass
class TestMetric:
    name: str
    duration_ms: float
    tags: list[str] = field(default_factory=list)

class BaseClient:
    def __init__(self, host: str):
        self.host = host

class AdbClient(BaseClient):
    def __init__(self, host: str, port: int = 5555):
        super().__init__(host)  # Must initialize parent state!
        self.port = port        # Calls @port.setter below!

    @property
    def port(self) -> int:
        return self._port

    @port.setter
    def port(self, value: int) -> None:
        if not (1 <= value <= 65535):
            raise ValueError(f"Port {value} out of range 1..65535")
        self._port = value

    @classmethod
    def from_endpoint(cls, endpoint: str) -> "AdbClient":
        host, port_str = endpoint.split(":")
        return cls(host, int(port_str))

    def __repr__(self) -> str:
        return f"AdbClient(host={self.host!r}, port={self.port})"

    def __enter__(self):
        print(f"Connecting to {self.host}:{self.port}...")
        return self

    def __exit__(self, exc_type, exc_val, exc_tb):
        print("Disconnected cleanly.")

with AdbClient.from_endpoint("10.0.0.5:5555") as client:
    print(client)
    print(TestMetric("boot_time", 420.5, ["android"]))`
                    }
                ],
                flashcards: [
                    {
                        question: 'What is the difference between `__new__` and `__init__` in Python?',
                        answer: '`__new__(cls)` is the true constructor that allocates and returns the new instance; `__init__(self)` runs automatically afterward to initialize attributes and returns `None`.'
                    },
                    {
                        question: 'Why does `def __init__(self, items=[]):` cause subtle bugs across instances?',
                        answer: 'Default argument objects in Python are created ONCE when `def` is evaluated—so every instance that omits `items` shares the exact same list object.'
                    },
                    {
                        question: 'How do you implement multiple/alternative constructors in Python?',
                        answer: 'Use default parameter values or `@classmethod` factory methods (e.g., `Config.from_json(raw)` returning `cls(...)`).'
                    },
                    {
                        question: 'What happens if a subclass defines `__init__` and forgets `super().__init__()`?',
                        answer: 'The parent class `__init__` is overridden and never executes, leaving parent attributes missing (`AttributeError`).'
                    },
                    {
                        question: 'Why should you use `with` Context Managers (`__enter__`/`__exit__`) instead of `__del__`?',
                        answer: '`__del__` runs at an unpredictable time during garbage collection (and may be skipped on shutdown), whereas `with` guarantees deterministic cleanup even on exceptions.'
                    },
                    {
                        question: 'What is the difference between `__repr__` and `__str__`?',
                        answer: '`__repr__` is for developers/debugging (unambiguous, ideally `Eval`-able); `__str__` is a readable string for end users (`print(obj)`).'
                    }
                ],
                quiz: [
                    {
                        question: 'Which special method actually allocates and returns a brand-new instance in Python?',
                        options: ['__init__', '__new__', '__call__', '__enter__'],
                        correct: 1,
                        explanation: '`__new__(cls, ...)` allocates and returns the object; `__init__(self, ...)` then initializes it.'
                    },
                    {
                        question: 'What happens if `__init__` explicitly returns a string `"ok"`?',
                        options: ['The object becomes `"ok"`', 'Python ignores it', 'Python raises a TypeError', 'Python prints `"ok"`'],
                        correct: 2,
                        explanation: '`__init__` must return `None`; returning any non-None value raises `TypeError`.'
                    },
                    {
                        question: 'Which decorator lets you validate `device.port = 99999` with clean attribute assignment syntax?',
                        options: ['@staticmethod', '@classmethod', '@property / @port.setter', '@dataclass'],
                        correct: 2,
                        explanation: '`@property` and `@<name>.setter` enforce validation seamlessly when reading/assigning attributes.'
                    },
                    {
                        question: 'In `@dataclass`, how do you safely declare a default empty list per object?',
                        options: ['tags: list = []', 'tags: list = field(default_factory=list)', 'static tags = []', 'tags: list = list'],
                        correct: 1,
                        explanation: '`field(default_factory=list)` creates a new list for every instance instead of sharing one mutable default.'
                    }
                ]
            },
            {
                id: 'python-decorators-packaging',
                title: '4. Closures, Decorators, CLI Tools & Modern Packaging',
                level: 'Job-Ready',
                readTime: '25 min',
                content: `
# Closures, Decorators, CLI Tools & Modern Packaging

## 1. Closures & Decorators (How \`@pytest.fixture\` & \`@app.get\` Work!)

In Python, functions are **first-class objects**—you can pass them into functions and return them!
A **decorator** is simply a function that wraps another function to add cross-cutting behavior (timing, retries, logging, auth) without modifying the original function:

\`\`\`python
import functools, time

def retry(max_attempts: int = 3):
    def decorator(func):
        @functools.wraps(func)  # Preserves original function's __name__ & docstring!
        def wrapper(*args, **kwargs):
            for attempt in range(1, max_attempts + 1):
                try:
                    return func(*args, **kwargs)
                except Exception as err:
                    if attempt == max_attempts:
                        raise
                    print(f"Attempt {attempt} failed ({err}); retrying...")
                    time.sleep(0.5)
        return wrapper
    return decorator

@retry(max_attempts=3)
def fetch_device_status():
    ...
\`\`\`

---

## 2. Building Real CLI Tools with \`argparse\`

Professionals never ask users to edit hardcoded variables inside a script—they expose CLI flags:

\`\`\`python
import argparse

parser = argparse.ArgumentParser(description="Analyze Android logcat crashes")
parser.add_argument("--input", required=True, help="Path to log file")
parser.add_argument("--format", choices=["text", "json"], default="text")
args = parser.parse_args()
\`\`\`
Now your script automatically has \`--help\`, validation, and clean exit codes!

---

## 3. Virtual Environments, \`pyproject.toml\` & Code Quality (\`ruff\`, \`mypy\`)

- **Isolation:** \`python3 -m venv .venv && source .venv/bin/activate\`
- **Pinning dependencies:** \`pip freeze > requirements.txt\` (or modern \`pyproject.toml\`).
- **\`ruff\`:** Ultra-fast linter + formatter catching unused imports, bugs, and style issues in milliseconds.
- **\`mypy\`:** Static type checker verifying your type hints before runtime.
                `,
                examples: [
                    {
                        title: 'Timing Decorator You Can Drop Into Any Project',
                        language: 'python',
                        code: `import functools, time

def measure_time(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        try:
            return func(*args, **kwargs)
        finally:
            elapsed = (time.perf_counter() - start) * 1000
            print(f"[PERF] {func.__name__} took {elapsed:.2f} ms")
    return wrapper`
                    }
                ],
                flashcards: [
                    {
                        question: 'What does `@functools.wraps(func)` do inside a Python decorator?',
                        answer: 'It copies the wrapped function’s metadata (`__name__`, `__doc__`, `__annotations__`) onto the wrapper function so debugging and test discovery keep working properly.'
                    },
                    {
                        question: 'Why use `argparse` instead of reading `sys.argv[1]` directly in automation scripts?',
                        answer: '`argparse` automatically generates `--help`, validates required flags/types/choices, and exits cleanly with status code 2 on bad CLI usage.'
                    }
                ],
                quiz: [
                    {
                        question: 'What happens under the hood when Python sees `@my_decorator` above `def hello():`?',
                        options: [
                            'It deletes `hello`',
                            'It reassigns `hello = my_decorator(hello)`',
                            'It runs `hello()` twice at import time',
                            'It converts `hello` into a class'
                        ],
                        correct: 1,
                        explanation: 'Decorator syntax `@dec` is syntactic sugar for passing the function to `dec` and binding the returned wrapper to the same name.'
                    }
                ]
            },
            {
                id: 'python-automation-apis',
                title: '5. Python Automation, Subprocess & REST APIs (GitLab / Jira)',
                level: 'Job-Ready',
                readTime: '30 min',
                content: `
# Python Automation, Subprocess & REST APIs

## 1. Running CLI Tools Safely From Python (\`subprocess.run\`)

Automation engineers use Python to orchestrate \`git\`, \`adb\`, \`docker\`, and \`cmake\`:
- **NEVER use \`os.system()\`** (no stderr capture, no timeouts, shell-injection risk).
- **NEVER pass \`shell=True\` with untrusted strings.** Pass a list of arguments!

\`\`\`python
import subprocess

proc = subprocess.run(
    ["git", "status", "--short"],
    capture_output=True,
    text=True,
    timeout=10,
    check=True,  # Raises subprocess.CalledProcessError if exit code != 0
)
print(proc.stdout)
\`\`\`

---

## 2. REST APIs Deep Dive (HTTP Methods, Headers, Pagination, Status Codes)

A **REST API** exposes resources over HTTP URLs using JSON:
- **\`GET\`** (read) | **\`POST\`** (create) | **\`PUT\`/\`PATCH\`** (update) | **\`DELETE\`** (remove)

| Status Code | Meaning | How Your Script Should Handle It |
| :--- | :--- | :--- |
| \`200 / 201\` | OK / Created | Parse \`resp.json()\` |
| \`400\` | Bad Request | Fix your payload/query params—do NOT retry |
| \`401 / 403\` | Unauthorized / Forbidden | Token missing, expired, or lacks permissions |
| \`404\` | Not Found | Wrong project ID or URL |
| \`429\` | Rate Limited | Read \`Retry-After\` header and sleep with exponential backoff |
| \`500 / 502 / 503\` | Server Error | Transient server glitch—safe to retry with backoff |

### Production \`requests.Session\` Pattern
Always use \`requests.Session()\` (reuses TCP connections + shares auth headers) and **always set \`timeout=\`** so a hung server never freezes your CI runner!
                `,
                examples: [
                    {
                        title: 'Resilient GitLab REST API Client With Pagination & Rate-Limit Retries',
                        language: 'python',
                        code: `import time
import requests

class GitLabAPI:
    def __init__(self, base_url: str, token: str, timeout: int = 10):
        self.base_url = base_url.rstrip("/")
        self.timeout = timeout
        self.session = requests.Session()
        self.session.headers.update({"PRIVATE-TOKEN": token})

    def get_open_mrs(self, project_id: int) -> list[dict]:
        results: list[dict] = []
        page = 1
        while True:
            resp = self._request_with_retry(
                "GET",
                f"{self.base_url}/api/v4/projects/{project_id}/merge_requests",
                params={"state": "opened", "per_page": 50, "page": page},
            )
            batch = resp.json()
            if not batch:
                break
            results.extend(batch)
            page += 1
        return results

    def _request_with_retry(self, method: str, url: str, retries: int = 3, **kwargs):
        for attempt in range(1, retries + 1):
            resp = self.session.request(method, url, timeout=self.timeout, **kwargs)
            if resp.status_code in (429, 502, 503) and attempt < retries:
                time.sleep(2 ** attempt)
                continue
            resp.raise_for_status()
            return resp
        raise RuntimeError("Unreachable")`
                    }
                ],
                flashcards: [
                    {
                        question: 'Why should you use `requests.Session()` instead of calling `requests.get()` in a loop?',
                        answer: '`Session` reuses underlying TCP/TLS connections (connection pooling) and holds shared headers/auth tokens across requests, making API scripts much faster and cleaner.'
                    },
                    {
                        question: 'Why should you NEVER pass `shell=True` with user input in `subprocess.run()`?',
                        answer: 'Passing a formatted string with `shell=True` allows shell command injection (e.g. `; rm -rf /`). Passing an argument list `["adb", "devices"]` executes directly without a shell.'
                    },
                    {
                        question: 'Which HTTP status codes are safe to retry vs NOT retry?',
                        answer: 'Retry transient `429` (rate limit) and `502/503/504` (gateway/server overload) with backoff; do NOT retry `400/401/403/404` client errors.'
                    }
                ],
                quiz: [
                    {
                        question: 'What does `resp.raise_for_status()` do when a REST API returns HTTP `404` or `500`?',
                        options: [
                            'Retries the request 3 times',
                            'Raises `requests.HTTPError` immediately instead of failing silently later',
                            'Returns an empty dict `{}`',
                            'Refreshes the OAuth token'
                        ],
                        correct: 1,
                        explanation: 'Without `raise_for_status()`, `requests` returns normally on 404/500 and your script crashes mysteriously when parsing error JSON.'
                    },
                    {
                        question: 'Why must `timeout=10` always be set on `requests` and `subprocess.run`?',
                        options: [
                            'Python throws a SyntaxError without it',
                            'Without a timeout, a hung server or stuck process freezes your script or CI pipeline indefinitely',
                            'It compresses JSON payloads',
                            'It enables HTTPS'
                        ],
                        correct: 1,
                        explanation: '`requests` waits forever by default (`timeout=None`), which can hang production jobs and CI runners.'
                    }
                ]
            },
            {
                id: 'ai-coding-mastery',
                title: '6. Using AI Coding Tools Like a Senior Engineer',
                level: 'Job-Ready',
                readTime: '20 min',
                content: `
# Using AI Coding Tools Like a Senior Engineer

## Why Companies Love AI-Fluent Devs—and Reject Copy-Pasters

In modern software jobs, using Copilot, Cursor, Claude, or Gemini is expected. **Why did you blank out in class?** Because when AI writes everything and you don't pause to trace *why* it works, your brain builds zero recall!

---

## 1. The 3 Rules of Using AI Without Losing Your Brain

1. **You Are the Pilot, AI Is the Copilot:** Never commit a single line you couldn't explain to a teacher or interviewer with your laptop closed.
2. **Write the Skeleton First:** Design the class/function signatures yourself (*"What does \`__init__\` take? What are the edge cases?"*) before asking AI to speed up boilerplate.
3. **15 Minutes Daily AI-Free:** Solve 1 small coding or debugging rep per day completely offline—so whiteboard & oral exams feel effortless.

---

## 2. Senior Prompts vs. Beginner Prompts

| Beginner Prompt | Senior Prompt |
| :--- | :--- |
| *"Write a script for GitLab API"* | *"Design a \`GitLabClient\` class with \`requests.Session\`, exponential backoff on 429/503, and type hints. List 4 edge cases I should test in \`pytest\`."* |
| *"Fix this error"* | *"Here is my traceback and why I think it failed. Confirm if my hypothesis is right and show the minimal fix."* |
| *"Explain constructors"* | *"Quiz me with 4 tricky Python \`__init__\`/\`super()\` questions one by one and critique my answers."* |

---

## 3. Common Bugs AI Tools Introduce (Always Audit!)
- **Missing \`timeout=\`** on \`requests.get()\` or \`subprocess.run()\`.
- **Mutable default args** (\`def fn(items=[]):\`) or \`shell=True\` injection risks.
- **Fake unit tests** that mock the very thing they claim to test, always passing even when production code is broken!
- **Hallucinated CLI flags or outdated API methods**—always verify with \`pytest\` and \`--help\`!
                `,
                examples: [
                    {
                        title: 'Spotting a Useless AI-Generated Test vs. a Real Test',
                        language: 'python',
                        code: `# ❌ Bad AI test: mocks the exact function under test -> proves NOTHING!
def test_bad_ai(monkeypatch):
    monkeypatch.setattr("app.is_valid_port", lambda p: True)
    assert is_valid_port(99999) is True

# ✅ Real test: calls actual logic and checks real boundary behavior
def test_real_port_boundaries():
    assert is_valid_port(1) is True
    assert is_valid_port(65535) is True
    assert is_valid_port(0) is False
    assert is_valid_port(65536) is False`
                    }
                ],
                flashcards: [
                    {
                        question: 'What is the #1 rule before merging any AI-generated code?',
                        answer: 'You must understand every line well enough to explain it out loud and verify it with real tests (not tests that mock out the logic under test).'
                    },
                    {
                        question: 'Name 3 classic bugs AI coding assistants often sneak into Python scripts.',
                        answer: 'Missing `timeout=` on HTTP/subprocess calls, `shell=True` command injection, mutable default arguments, and swallowed exceptions (`except: pass`).'
                    }
                ],
                quiz: [
                    {
                        question: 'Why does a daily 15-minute AI-free coding/recall habit matter in today’s era?',
                        options: [
                            'AI tools will soon stop supporting Python',
                            'It builds independent mental models so you pass live interviews, oral checks, and debug outages fast',
                            'Because `pytest` only runs without AI',
                            'It makes Git commits smaller'
                        ],
                        correct: 1,
                        explanation: 'AI accelerates execution, but only strong personal fundamentals let you design, review, debug, and answer questions under pressure.'
                    }
                ]
            }
        ]
    },
    {
        id: 'testing-pytest',
        title: 'Testing & pytest Automation',
        category: 'career-track',
        trackOrder: 3,
        priority: 'Strong in 2-3 jobs',
        icon: '🧪',
        description: 'Master test case design, Testing Pyramid, pytest fixtures, parametrize, mocking, coverage, JUnit CI reports & a full Capstone Lab.',
        estimatedTime: '8 hours',
        topics: [
            {
                id: 'testing-fundamentals-cases',
                title: '1. Testing Fundamentals, Test Design & Jira Test Cases',
                level: 'Foundations',
                readTime: '25 min',
                content: `
# Testing Fundamentals, Test Design & Jira Test Cases

## Why Test Engineers & SDETs Are Always in Demand

Anybody can write code that works on the "happy path". Professionals systematically hunt the **edge cases where software breaks in production**.

---

## 1. The Testing Pyramid & Test Types

| Level | Scope | Speed | Real Deps? | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Unit Tests (70%)** | 1 function or class | Milliseconds | Mocked | Verify logic & edge cases fast |
| **Integration Tests (20%)** | Multiple modules (API + DB, Python + Docker/ADB) | Seconds | Real / Container | Verify contracts & wiring |
| **End-to-End / System (10%)** | Full app flow | Minutes | Full staging | Verify critical user journeys |

- **Smoke Test:** Quick 2-minute check after a build: *"Does the app even start and serve \`/health\`?"*
- **Regression Test:** Automated suite ensuring today's new feature didn't break yesterday's working features.
- **Black-Box vs. White-Box:** Black-box tests from specs/inputs/outputs without reading code; White-box tests internal branches, loops, and error paths.

---

## 2. Systematic Test Case Design Techniques

1. **AAA Pattern:** **Arrange** (setup data/mocks) → **Act** (call function) → **Assert** (verify outcome).
2. **Equivalence Partitioning:** Group inputs that behave identically (e.g., for age \`18–65\`, test one negative \`-5\`, one valid \`30\`, one over \`120\`).
3. **Boundary Value Analysis (BVA):** Bugs hide at **edges**! For valid port \`1..65535\`, ALWAYS test **\`0\`, \`1\`, \`65535\`, \`65536\`**, plus \`None\` and \`"abc"\`.
4. **Flaky Tests (Enemy #1 of CI):** A test that passes sometimes and fails randomly (caused by \`time.sleep(1)\`, unsorted dict/set order, shared global state, or calling live external APIs). Fix root causes—never blindly retry!
                `,
                examples: [
                    {
                        title: 'Manual + Automated Test Case Spec (Jira / Xray Standard)',
                        language: 'markdown',
                        code: `### TC-API-102: Reject Rate-Limited Login Attempts
- **Priority:** High | **Type:** Integration
- **Preconditions:** Test user exists; rate limiter configured to 5 req/min
- **Steps:**
  1. Send 5 invalid \`POST /auth/login\` requests -> expect \`401 Unauthorized\`
  2. Send 6th \`POST /auth/login\` request within 60s
- **Expected Result:**
  - HTTP \`429 Too Many Requests\`
  - \`Retry-After\` header present and > 0
  - Audit log contains \`rate_limit_triggered\``
                    }
                ],
                flashcards: [
                    {
                        question: 'What is Boundary Value Analysis (BVA) and give an example?',
                        answer: 'Testing right on and just outside valid input edges where off-by-one (`<` vs `<=`) bugs hide—e.g. for `1..100`, test `0, 1, 100, 101`.'
                    },
                    {
                        question: 'What causes "flaky tests" in CI pipelines?',
                        answer: 'Non-deterministic dependencies: hard-coded `time.sleep()`, live internet calls, random data without seeds, or tests mutating shared global state.'
                    },
                    {
                        question: 'What is the difference between Smoke Testing and Regression Testing?',
                        answer: 'Smoke testing is a fast sanity check to see if the build boots and basic paths work; Regression testing runs broad automated tests to ensure new edits did not break existing features.'
                    }
                ],
                quiz: [
                    {
                        question: 'A function accepts discount codes from `0%` to `50%` inclusive. Which set best applies Boundary Value Analysis?',
                        options: ['10, 25, 40', '-1, 0, 50, 51', '0, 25', '100, 200'],
                        correct: 1,
                        explanation: 'Testing just below (`-1`), at lower edge (`0`), at upper edge (`50`), and just above (`51`) catches `<` vs `<=` boundary bugs.'
                    },
                    {
                        question: 'What is the recommended solution when a test fails intermittently ("flaky") in CI?',
                        options: [
                            'Delete the test immediately',
                            'Eliminate non-determinism (replace `sleep` with polling/events, isolate shared state, mock network)',
                            'Run it only on your laptop',
                            'Add `try/except: pass`'
                        ],
                        correct: 1,
                        explanation: 'Flaky tests destroy team trust in CI; fix the timing/isolation root cause.'
                    }
                ]
            },
            {
                id: 'pytest-automation-reports',
                title: '2. pytest Deep Dive: Fixtures, Parametrize & Mocking',
                level: 'Job-Ready',
                readTime: '35 min',
                content: `
# pytest Deep Dive: Fixtures, Parametrize & Mocking

## 1. Discovery & Assertion Introspection
\`pytest\` automatically discovers:
- Files named \`test_*.py\` or \`*_test.py\`
- Functions named \`test_*\`
- Classes named \`Test*\` (**must NOT have \`__init__\`!**)

Unlike \`unittest\` (\`self.assertEqual\`), \`pytest\` uses plain Python \`assert\` and prints rich diffs when anything fails!

---

## 2. \`@pytest.fixture\`, Scopes & \`conftest.py\`

Fixtures inject clean preconditions into any test by parameter name!

\`\`\`python
# tests/conftest.py (auto-discovered by pytest—no import needed!)
import pytest

@pytest.fixture(scope="function")  # Fresh per test! (Also: class, module, session)
def sample_log(tmp_path):
    log_file = tmp_path / "app.log"
    log_file.write_text("INFO boot\\nERROR timeout\\n", encoding="utf-8")
    yield log_file       # Test executes here!
    # Teardown runs automatically after test—even if test failed!
\`\`\`

> **Built-in Fixtures You Should Know:** \`tmp_path\` (auto-cleaned \`pathlib.Path\`), \`monkeypatch\` (safe temporary env vars & attribute patching), \`capsys\` (capture \`print()\` stdout/stderr).

---

## 3. Data-Driven Tests with \`@pytest.mark.parametrize\`

\`\`\`python
import pytest

@pytest.mark.parametrize("raw,expected", [
    ("8080", 8080),
    ("1", 1),
    ("65535", 65535),
])
def test_parse_valid_ports(raw, expected):
    assert parse_port(raw) == expected

@pytest.mark.parametrize("bad_input", ["0", "-5", "65536", "abc", ""])
def test_parse_invalid_ports_raises(bad_input):
    with pytest.raises(ValueError):
        parse_port(bad_input)
\`\`\`

---

## 4. Mocking External Systems (\`unittest.mock\` & \`monkeypatch\`)

Never let unit tests hit real GitLab, real Jira, or real phones:
\`\`\`python
from unittest.mock import Mock

def test_alert_on_failure(monkeypatch):
    mock_post = Mock(return_value=Mock(status_code=201))
    monkeypatch.setattr("requests.post", mock_post)

    send_alert("Build failed!")
    mock_post.assert_called_once()
\`\`\`
                `,
                examples: [
                    {
                        title: 'Testing an OOP Service Using Dependency Injection + pytest',
                        language: 'python',
                        code: `import pytest
from unittest.mock import Mock

class PipelineGuard:
    def __init__(self, gitlab_client):
        self.gitlab = gitlab_client

    def can_deploy(self, project_id: int) -> bool:
        pipelines = self.gitlab.get_pipelines(project_id)
        return bool(pipelines) and pipelines[0]["status"] == "success"

@pytest.mark.parametrize("pipelines,expected", [
    ([{"status": "success"}], True),
    ([{"status": "failed"}], False),
    ([], False),
])
def test_can_deploy(pipelines, expected):
    fake_client = Mock()
    fake_client.get_pipelines.return_value = pipelines
    guard = PipelineGuard(fake_client)

    assert guard.can_deploy(42) is expected
    fake_client.get_pipelines.assert_called_once_with(42)`
                    }
                ],
                flashcards: [
                    {
                        question: 'What are the 4 main `pytest` fixture scopes?',
                        answer: '`function` (default—new per test), `class`, `module` (once per `.py` file), and `session` (once per entire `pytest` run—great for Docker DB containers).'
                    },
                    {
                        question: 'What does `tmp_path` provide in a `pytest` test?',
                        answer: 'A built-in fixture providing a unique, temporary `pathlib.Path` directory for that test, cleaned up automatically afterward.'
                    },
                    {
                        question: 'How does `monkeypatch.setenv("API_KEY", "test")` differ from `os.environ["API_KEY"] = "test"`?',
                        answer: '`monkeypatch` automatically restores the original environment variable when the test finishes, preventing test pollution.'
                    }
                ],
                quiz: [
                    {
                        question: 'Which built-in `pytest` fixture captures `print()` output written to `stdout`/`stderr`?',
                        options: ['tmp_path', 'capsys', 'monkeypatch', 'request'],
                        correct: 1,
                        explanation: '`capsys.readouterr()` returns captured `.out` and `.err` strings from a function.'
                    },
                    {
                        question: 'Where should shared fixtures used across multiple test files be placed?',
                        options: ['__init__.py', 'conftest.py', 'setup.py', 'pytest.log'],
                        correct: 1,
                        explanation: '`pytest` automatically loads fixtures from `conftest.py` without requiring explicit imports.'
                    }
                ]
            },
            {
                id: 'pytest-coverage-capstone',
                title: '3. Coverage, CI Reports & Capstone Project Lab',
                level: 'Job-Ready',
                readTime: '30 min',
                content: `
# Coverage, CI Reports & Job-Ready Capstone Project

## 1. Useful \`pytest\` CLI Flags Every Engineer Uses Daily

\`\`\`bash
pytest -v                              # Verbose test names
pytest -k "constructor"                # Run ONLY tests matching keyword
pytest -m "not slow"                   # Skip tests marked @pytest.mark.slow
pytest -x                              # Stop immediately on FIRST failure
pytest --lf                            # Re-run ONLY last-failed tests!
pytest --cov=src --cov-report=term-missing  # Show exact uncovered line numbers!
pytest --junitxml=reports/junit.xml    # Standard XML format read by GitLab CI & Jenkins
\`\`\`

---

## 2. Capstone Portfolio Project (Build This to Prove Your Skills!)

Build **\`ci-sentinel\`** in your own GitLab/GitHub repo using everything from Modules 1–4:

### Architecture Checklist
1. **Python OOP Core (\`src/ci_sentinel/\`):**
   - \`GitLabClient\` class using \`requests.Session\` + timeout + retry backoff.
   - \`@dataclass PipelineSummary\` storing project ID, branch, status, duration.
   - \`CLI\` entrypoint with \`argparse\` (\`--project-id\`, \`--branch\`, \`--format json|table\`).
2. **Bash Wrapper (\`scripts/run_checks.sh\`):**
   - \`set -euo pipefail\`, runs \`ruff check\`, runs \`pytest --cov=src --junitxml=reports/junit.xml\`.
3. **Full \`pytest\` Suite (\`tests/\`):**
   - Unit tests with \`@pytest.mark.parametrize\`, \`conftest.py\` fixtures, mocked HTTP responses (testing 200, 404, 429 retry, timeout).
4. **Docker + GitLab CI (\`Dockerfile\` + \`.gitlab-ci.yml\`):**
   - Clean multi-stage/slim \`Dockerfile\`, \`.dockerignore\`, and \`.gitlab-ci.yml\` running \`lint\` + \`test\` + uploading \`junit.xml\` artifacts (\`when: always\`).
5. **Professional \`README.md\`:** Setup instructions, sample output, and architecture overview.

> **Why this gets interviews:** When an interviewer asks *"Tell me about a project you built"*, you walk them through real OOP classes, real \`pytest\` mocking, a real \`Dockerfile\`, and a green GitLab CI pipeline—not a tutorial clone!
                `,
                examples: [
                    {
                        title: 'Example pytest.ini / pyproject.toml Test Configuration',
                        language: 'toml',
                        code: `[tool.pytest.ini_options]
minversion = "8.0"
testpaths = ["tests"]
addopts = "-ra -q --strict-markers"
markers = [
    "smoke: fast sanity checks for every MR",
    "integration: requires Docker / external services",
]`
                    }
                ],
                flashcards: [
                    {
                        question: 'What do `pytest -x` and `pytest --lf` do?',
                        answer: '`-x` stops on the very first test failure (fast feedback); `--lf` (last-failed) re-runs only the tests that failed in the previous run.'
                    },
                    {
                        question: 'What does `--cov-report=term-missing` tell you?',
                        answer: 'It prints the exact line numbers in your source files that were NOT executed during your `pytest` run.'
                    }
                ],
                quiz: [
                    {
                        question: 'Which `pytest` flag stops the test run immediately on the first failing test?',
                        options: ['--lf', '-v', '-x', '-k'],
                        correct: 2,
                        explanation: '`-x` (`--exitfirst`) stops immediately on the first failure so you don’t wait 5 minutes to debug.'
                    },
                    {
                        question: 'Why does `--strict-markers` in `pyproject.toml` prevent bugs?',
                        options: [
                            'It makes tests run 10x faster',
                            'It fails pytest if you make a typo in a marker name like `@pytest.mark.smok` instead of silently ignoring it',
                            'It deletes unused fixtures',
                            'It enables Docker automatically'
                        ],
                        correct: 1,
                        explanation: 'Without `--strict-markers`, a typo in `@pytest.mark.slw` creates a new unregistered marker and skips nothing!'
                    }
                ]
            }
        ]
    }
];
