import { Github } from 'lucide-react';
import { Button } from './ui/button';
import { ReactNode } from 'react';

export default function AppHeader({ children }: { children?: ReactNode }) {
  return (
    <header className="flex items-center justify-between px-4 md:px-6 py-3 border-b border-border sticky top-0 bg-background/80 backdrop-blur-sm z-10">
      <div className="flex items-center gap-3">
        {children}
      </div>
      <Button variant="ghost" size="icon" asChild>
        <a
          href="https://github.com/firebase/firebase-studio"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub Repository"
        >
          <Github className="w-5 h-5" />
          <span className="sr-only">GitHub</span>
        </a>
      </Button>
    </header>
  );
}
