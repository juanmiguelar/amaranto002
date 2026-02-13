---
trigger: always_on
---

* Always break code into small, focused functions (max 20-30 lines per function).
* Keep cyclomatic complexity low (≤10 per function): avoid >2 nested if/else levels, use guard clauses, early returns, and helper functions.
* Follow Single Responsibility Principle (SRP): each function does one thing only.
* If a function exceeds complexity 5-7, refactor into sub-functions immediately.
* Include docstrings explaining logic, parameters, and returns.
* Example: Instead of large if-else blocks, create separate functions like validate_input(), process_data(), handle_error().