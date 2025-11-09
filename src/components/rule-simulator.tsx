'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  ShieldCheck,
  ShieldX,
  LoaderCircle,
} from 'lucide-react';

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
      <div className='mt-4'>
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
      </div>
  );
}
