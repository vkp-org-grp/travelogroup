'use client';

import { useEffect, useRef } from 'react';

// Client half of the spam check in lib/spamGuard.js: a hidden field that only
// bots fill in, plus the time spent on the form.
export default function useSpamTrap() {
  const input = useRef(null);
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const trap = (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Leave this field empty
        <input ref={input} type="text" name="hp_note" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );

  const spamFields = () => ({ hp: input.current?.value ?? '', elapsed: Date.now() - startedAt.current });

  return [trap, spamFields];
}
