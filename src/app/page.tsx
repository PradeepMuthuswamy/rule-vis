'use client';

import { useState } from 'react';
import type { SimplifyComplexRulesOutput } from '@/ai/flows/simplify-complex-rules';
import { generateVisualization } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import AppHeader from '@/components/app-header';
import RuleEditor from '@/components/rule-editor';
import GraphVisualizer from '@/components/graph-visualizer';
import RuleSimulator from '@/components/rule-simulator';
import { Sidebar, SidebarContent, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import VisualRuleBuilder from '@/components/visual-rule-builder';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Flame } from 'lucide-react';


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
    <>
      <Sidebar>
        <SidebarContent>
            <div className="flex flex-col h-full">
              <div className="p-4">
                <div className="flex items-center gap-3">
                    <Flame className="w-7 h-7 text-primary" />
                    <h1 className="text-2xl font-headline font-bold text-foreground tracking-tighter">
                    RuleVis
                    </h1>
                </div>
              </div>

                <RuleEditor onVisualize={handleVisualize} isLoading={isLoading} />
                <ScrollArea className='flex-1'>
                    <Tabs defaultValue="simulator" className="w-full p-4">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="simulator">Simulator</TabsTrigger>
                            <TabsTrigger value="visual-builder">Visual Builder</TabsTrigger>
                        </TabsList>
                        <TabsContent value="simulator">
                           <RuleSimulator />
                        </TabsContent>
                        <TabsContent value="visual-builder">
                            <VisualRuleBuilder />
                        </TabsContent>
                    </Tabs>
                </ScrollArea>
            </div>
        </SidebarContent>

      </Sidebar>
      <SidebarInset>
        <AppHeader>
             <SidebarTrigger />
        </AppHeader>
        <main className="flex-1 p-4 md:p-6">
            <GraphVisualizer data={result} isLoading={isLoading} />
        </main>
      </SidebarInset>
    </>
  );
}
