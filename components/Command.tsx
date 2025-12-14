// components/Command.tsx
export default function Command({ output }: { output: string | string[] }) {
  if (Array.isArray(output)) {
    return (
      <ul className="ml-4 list-disc">
        {output.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    );
  }

  return <p className="ml-4">{output}</p>;
}
