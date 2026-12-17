# Example: Code Examples

> The snippets below are original, illustrative examples; they are not production integrations.

## Python: explicit validation

```python
def normalize_label(value: str) -> str:
    """Return a trimmed label, rejecting values with no visible text."""
    label = value.strip()
    if not label:
        raise ValueError("label must contain visible text")
    return label
```

## TypeScript: explicit result type

```typescript
type ParseResult = { ok: true; value: number } | { ok: false; error: string };

function parseCount(input: string): ParseResult {
  const value = Number(input);
  return Number.isInteger(value) && value >= 0
    ? { ok: true, value }
    : { ok: false, error: "Expected a non-negative whole number" };
}
```

These samples favor clear inputs and explicit failures. They use no external dependencies or credentials.
