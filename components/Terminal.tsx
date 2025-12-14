// components/Terminal.tsx
'use client';

import { commands } from '@/data/commands';
import { ReactNode, useState, useRef, useEffect } from 'react';

type CommandKey = keyof typeof commands;

type TerminalEntry = { type: 'prompt'; command: CommandKey } | { type: 'output'; output: ReactNode };

export default function Terminal({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<TerminalEntry[]>([]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [autocomplete, setAutocomplete] = useState<string>('');
  const endRef = useRef<HTMLDivElement>(null);

  const availableCommands = Object.keys(commands);

  // Auto-scroll to bottom whenever entries change
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [entries]);

  const handleCommand = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Handle Arrow Up - Previous command
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const newIndex = historyIndex < history.length - 1 ? historyIndex + 1 : historyIndex;
        setHistoryIndex(newIndex);
        setInput(history[newIndex]);
      }
      return;
    }

    // Handle Arrow Down - Next command
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(history[newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput('');
      }
      return;
    }

    // Handle Tab - Autocomplete
    if (e.key === 'Tab' || e.key === 'ArrowRight') {
      e.preventDefault();
      if (autocomplete) {
        setInput(autocomplete);
        setAutocomplete('');
      }
      return;
    }

    // Handle Enter - Execute command
    if (e.key === 'Enter' && input.trim()) {
      const command = input.trim().toLowerCase() as CommandKey;

      if (command === 'clear') {
        setEntries([]);
        setInput('');
        setAutocomplete('');
        return;
      }

      const newEntries: TerminalEntry[] = [...entries, { type: 'prompt', command }];

      // Get command output
      const output = commands[command];
      if (output !== undefined) {
        newEntries.push({ type: 'output', output });
      } else {
        newEntries.push({ type: 'output', output: <div className="text-red-400">{`Command not found: ${command}. Type 'help' for available commands.`}</div> });
      }

      setEntries(newEntries);

      // Add to history
      setHistory([command, ...history]);
      setHistoryIndex(-1);

      setInput('');
      setAutocomplete('');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInput(value);

    // Autocomplete suggestion
    if (value.trim()) {
      const match = availableCommands.find((cmd) => cmd.startsWith(value.toLowerCase()));
      setAutocomplete(match || '');
    } else {
      setAutocomplete('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 border border-green-500 rounded-lg shadow-lg bg-black">
      <div className="bg-green-500 text-black px-3 py-1 rounded-t-lg text-sm font-mono">alief_zulvan@portfolio:~</div>
      <div className="p-4 space-y-3 font-mono text-green-400 min-h-96">
        {children && <div className="text-green-300 mb-4">{children}</div>}

        {entries.map((entry, idx) => (
          <div key={idx}>
            {entry.type === 'prompt' && (
              <div className="flex gap-2">
                <span className="text-green-500">$</span>
                <span className="text-green-300">{entry.command}</span>
              </div>
            )}
            {entry.type === 'output' && <div className="ml-4 text-white whitespace-pre-wrap break-words">{entry.output}</div>}
          </div>
        ))}

        {/* Input Prompt */}
        <div className="flex gap-2 relative">
          <span className="text-green-500">$</span>
          <div className="flex-1 relative">
            {/* Autocomplete hint */}
            {autocomplete && input && autocomplete !== input && (
              <div className="absolute inset-0 text-gray-600 pointer-events-none">
                {input}
                <span className="text-gray-700">{autocomplete.slice(input.length)}</span>
              </div>
            )}
            <input
              type="text"
              value={input}
              onChange={handleInputChange}
              onKeyDown={handleCommand}
              autoFocus
              className="w-full bg-transparent text-green-300 outline-none border-b border-green-500 caret-green-500 relative z-10"
              placeholder="type command... (Tab → to autocomplete, ↑ for history)"
            />
          </div>
        </div>

        {/* Hidden ref for auto-scroll */}
        <div ref={endRef} />
      </div>
    </div>
  );
}
