// app/page.tsx
import Terminal from '@/components/Terminal';

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-green-400">
      <Terminal>
        <p>
          Welcome to <span className="text-yellow-400">`Alief Zulvan`</span> Terminal Portfolio! Type <span className="text-yellow-400">`help`</span> to see available commands.
        </p>
      </Terminal>
    </div>
  );
}
