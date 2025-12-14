// components/Prompt.tsx
export default function Prompt({ command }: { command: string }) {
  return (
    <div className="flex gap-2">
      <span className="text-green-500">$</span>
      <span className="text-green-300">{command}</span>
    </div>
  );
}
