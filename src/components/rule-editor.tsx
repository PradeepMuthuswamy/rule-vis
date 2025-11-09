'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Play, LoaderCircle } from 'lucide-react';

interface RuleEditorProps {
  onVisualize: (rules: string) => void;
  isLoading: boolean;
}

const placeholderRules = `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Anyone can read posts, but only admins can write them
    match /posts/{postId} {
      allow read: if true;
      allow write: if get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true;
    }

    // Users can only read and write their own data
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
  }
}`;

export default function RuleEditor({ onVisualize, isLoading }: RuleEditorProps) {
  const [rules, setRules] = useState(placeholderRules);

  return (
    <div className='p-4 border-b'>
        <Textarea
          value={rules}
          onChange={(e) => setRules(e.target.value)}
          placeholder="service cloud.firestore { ... }"
          className="font-code h-60 text-sm leading-6 bg-card-foreground/[.03]"
          aria-label="Firestore Rules Input"
        />
        <Button
          onClick={() => onVisualize(rules)}
          disabled={isLoading}
          className="w-full mt-4"
        >
          {isLoading ? (
            <LoaderCircle className="animate-spin" />
          ) : (
            <Play />
          )}
          <span>{isLoading ? 'Generating...' : 'Visualize'}</span>
        </Button>
    </div>
  );
}
