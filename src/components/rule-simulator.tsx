'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  ShieldCheck,
  ShieldX,
  AlertTriangle,
  Terminal,
  LoaderCircle,
} from 'lucide-react';
import VisualRuleBuilder from './visual-rule-builder';

type SimulationResult = 'granted' | 'denied' | null;

export default function RuleSimulator() {
  const [result, setResult] = useState<SimulationResult>(null);
  const [isSimulating, setIsSimulating] = useState(false);

  const handleSimulate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSimulating(true);
    setResult(null);
    // Mock simulation
    setTimeout(() => {
      setResult(Math.random() > 0.5 ? 'granted' : 'denied');
      setIsSimulating(false);
    }, 1000);
  };

  return (
    <Card>
      <CardHeader className="p-0">
        <Tabs defaultValue="simulator" className="w-full">
          <TabsList className="grid w-full grid-cols-3 rounded-none rounded-t-lg">
            <TabsTrigger value="simulator">Simulator</TabsTrigger>
            <TabsTrigger value="visual-builder">Visual Builder</TabsTrigger>
            <TabsTrigger value="errors">Errors</TabsTrigger>
          </TabsList>
          <TabsContent value="simulator" className="p-6 border-t">
            <CardTitle className="font-headline mb-4">
              Rule Simulation
            </CardTitle>
            <form onSubmit={handleSimulate} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="request-type">Request Type</Label>
                <Select defaultValue="read">
                  <SelectTrigger id="request-type">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="read">Read</SelectItem>
                    <SelectItem value="write">Write</SelectItem>
                    <SelectItem value="delete">Delete</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="path">Data Path</Label>
                <Input
                  id="path"
                  placeholder="/users/user123"
                  defaultValue="/posts/abc"
                  className="font-code"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="auth-state">Auth State (UID)</Label>
                <Input
                  id="auth-state"
                  placeholder="Leave empty for unauthenticated"
                  defaultValue="user123"
                  className="font-code"
                />
              </div>
              <Button type="submit" disabled={isSimulating} className="w-full">
                {isSimulating && <LoaderCircle className="animate-spin" />}
                <span>
                  {isSimulating ? 'Simulating...' : 'Run Simulation'}
                </span>
              </Button>
            </form>
            {result && (
              <Alert
                className="mt-6"
                variant={result === 'granted' ? 'default' : 'destructive'}
              >
                {result === 'granted' ? (
                  <ShieldCheck className="h-4 w-4" />
                ) : (
                  <ShieldX className="h-4 w-4" />
                )}
                <AlertTitle>
                  {result === 'granted' ? 'Access Granted' : 'Access Denied'}
                </AlertTitle>
                <AlertDescription>
                  The simulated request was {result}.
                </AlertDescription>
              </Alert>
            )}
          </TabsContent>
          <TabsContent value="visual-builder" className="p-6 border-t">
            <VisualRuleBuilder />
          </TabsContent>
          <TabsContent value="errors" className="p-6 border-t">
            <CardTitle className="font-headline mb-4">
              Error Detection
            </CardTitle>
            <Alert>
              <Terminal className="h-4 w-4" />
              <AlertTitle>All Clear!</AlertTitle>
              <AlertDescription>
                No syntax errors detected in your rules.
              </AlertDescription>
            </Alert>
            <Alert variant="destructive" className="mt-4">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Example Error</AlertTitle>
              <AlertDescription>
                Line 10: Invalid property `request.auth.id`. Did you mean `request.auth.uid`?
              </AlertDescription>
            </Alert>
          </TabsContent>
        </Tabs>
      </CardHeader>
    </Card>
  );
}
