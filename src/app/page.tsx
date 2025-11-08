'use client';

import { useState } from 'react';
import type { SimplifyComplexRulesOutput } from '@/ai/flows/simplify-complex-rules';
import { generateVisualization } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import AppHeader from '@/components/app-header';
import RuleEditor from '@/components/rule-editor';
import GraphVisualizer from '@/components/graph-visualizer';
import RuleSimulator from '@/components/rule-simulator';

export default function Home() {
  const [result, setResult] = useState<SimplifyComplexRulesOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleVisualize = async (rules: string) => {
    if (!rules.trim()) {
      toast({
        title: 'Error',
        description: 'Firestore rules cannot be empty.',
        variant: 'destructive',
      });
      return;
    }
    setIsLoading(true);
    setResult(null);
    try {
      const response = await generateVisualization(rules);
      setResult(response);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Visualization Failed',
        description:
          error instanceof Error
            ? error.message
            : 'An unexpected error occurred.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <AppHeader />
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 p-4 md:p-6 items-start">
        <div className="flex flex-col gap-6">
          <RuleEditor onVisualize={handleVisualize} isLoading={isLoading} />
          <RuleSimulator />
        </div>
        <div className="h-full lg:sticky lg:top-[73px]">
          <GraphVisualizer data={result} isLoading={isLoading} />
        </div>
      </main>
    </div>
  );
}
