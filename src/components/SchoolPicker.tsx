"use client";

import { useId, useRef, useState } from "react";

// Combobox over MLH's verified schools list (searched server side in /api/schools).
export function SchoolPicker({ error }: { error?: string }) {
  const [query, setQuery] = useState("");
  const [options, setOptions] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const listId = useId();
  const errId = useId();
  const pending = useRef<{ timer?: ReturnType<typeof setTimeout>; ctrl?: AbortController }>({});

  function search(value: string) {
    setQuery(value);
    clearTimeout(pending.current.timer);
    pending.current.ctrl?.abort();
    if (value.trim().length < 2) {
      setOptions([]);
      setOpen(false);
      return;
    }
    const ctrl = new AbortController();
    pending.current.ctrl = ctrl;
    pending.current.timer = setTimeout(() => {
      fetch(`/api/schools?q=${encodeURIComponent(value)}`, { signal: ctrl.signal })
        .then((r) => r.json())
        .then((data) => {
          const list = Array.isArray(data) ? (data as string[]) : [];
          setOptions(list);
          setActive(-1);
          setOpen(true);
        })
        .catch(() => {});
    }, 150);
  }

  function choose(name: string) {
    clearTimeout(pending.current.timer);
    pending.current.ctrl?.abort();
    setQuery(name);
    setOpen(false);
  }

  const expanded = open && options.length > 0;

  return (
    <div className="field combo">
      <label htmlFor="school">School</label>
      <input
        id="school"
        name="school"
        role="combobox"
        autoComplete="off"
        placeholder="Start typing, for example Thapar"
        aria-expanded={expanded}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={expanded && active >= 0 ? `${listId}-${active}` : undefined}
        aria-invalid={!!error}
        aria-describedby={error ? errId : undefined}
        value={query}
        required
        onChange={(e) => search(e.target.value)}
        onBlur={() => setTimeout(() => setOpen(false), 120)}
        onKeyDown={(e) => {
          if (!expanded) return;
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setActive((a) => (a + 1) % options.length);
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive((a) => (a <= 0 ? options.length - 1 : a - 1));
          } else if (e.key === "Enter" && active >= 0) {
            e.preventDefault();
            choose(options[active]);
          } else if (e.key === "Escape") {
            setOpen(false);
          }
        }}
      />
      {expanded && (
        <ul id={listId} role="listbox" className="combo-list">
          {options.map((o, i) => (
            <li
              key={o}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              onMouseDown={(e) => {
                e.preventDefault();
                choose(o);
              }}
            >
              {o}
            </li>
          ))}
        </ul>
      )}
      <p className="hint">
        From MLH&apos;s verified schools list. Thapar Institute of Engineering and Technology is listed as &quot;Thapar University&quot;.
      </p>
      {error && (
        <p id={errId} className="error">
          {error}
        </p>
      )}
    </div>
  );
}
