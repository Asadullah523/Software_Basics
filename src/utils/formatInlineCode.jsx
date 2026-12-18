/**
 * Splits a string on inline backtick code spans (`code`) and renders styled <code> pills.
 */
export function renderInlineCode(text) {
  if (!text || typeof text !== 'string') return text;
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code key={idx} className="inline-code-chip">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}
