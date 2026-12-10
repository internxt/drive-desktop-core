# Coding Guidelines

Shared by linux and windows client, as well as for the core package

- Prioritize code correctness and clarity. Speed and efficiency are secondary priorities unless otherwise specified.
- Do not write organizational or comments that summarize the code. Comments should only be written in order to explain "why" the code is written in some way in the case there is a reason that is tricky / non-obvious.
- Prefer implementing functional components rather than classes or god objects. It is okay to have multiple functions if the are not exported and are only helpers of the main function
- Avoid throwing exceptions over code that we have control of, it is much better to return an error, this way we have the error typed into the function.
- When dealing with code that can throw exceptions, we must handle it right away with a trycatch block and just return an error instead of propagating up the exce ption.
- Follow functional programming principles whenever possible: pure functions, immutable data, composition over shared state.
- Functions that can fail must return the `Result<T, E>` type from `@internxt/drive-desktop-core/build/common/result` (`src/common/result` inside this package). Build results with `Result.ok` / `Result.err`, narrow with `Result.isError`, and compose with `Result.map`, `Result.flatMap`, `Result.mapError` and `Result.fold` instead of nested `if` checks. Do not create feature-specific result wrapper types.
- Pass multi-value function inputs as a typed object
- Keep orchestrators thin: put composable logic in standalone functions, prefer pure immutable transformations, and isolate unavoidable I/O behind small adapters.
- It is always better to comunicate intent via typing the function to avoid ambiguousity
- At runtime data boundaries, validate unknown values with a mapper before relying on their type; avoid unchecked type assertions.

## Feature anatomy

Code is organized by feature under `src/backend/features/<feature>/`.

- Put the implementation in a `services/` directory, one main function per file, with its test beside it (`<name>.test.ts`).
- Every feature has an `index.ts` that is its public API. Export from it only what other modules actually use; everything else stays internal to the feature.
- Other modules import a feature only through its `index.ts`, never from files inside it.
- Feature-specific types go in `<feature>.types.ts` and constants in `constants.ts`.
- Apply this anatomy to new features. Do not restructure existing features to match it unless asked.

## Testing

- Use Vitest. Put unit tests beside the source as `<name>.test.ts`, and name the top-level `describe` after the file.
- Mock project dependencies with `partialSpyOn` (each repository has its own helper; see its `CLAUDE.md` for the path). Reserve `vi.mock` for Node and third-party modules.
- Keep test setup in `beforeEach`, and structure each test with `// Given`, `// When`, `// Then` comments.
- Cover changed behavior with tests before submitting, including the error branch of every `Result`.

## Pull requests

- Keep each PR at or under 400 changed lines (additions + deletions), excluding lockfiles and generated files.
- If a change will exceed 400 lines, propose how to split it into smaller PRs before writing the code. Each PR must build and pass tests on its own.
