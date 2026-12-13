// Renderuje tekst i podświetla fragmenty w [nawiasach kwadratowych]:
// to miejsca do uzupełnienia lub potwierdzenia przez Darka.
export function Txt({ children }: { children: string }) {
  const parts = children.split(/(\[[^\]]+\])/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("[") && part.endsWith("]") ? (
          <mark key={i} className="todo">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}
