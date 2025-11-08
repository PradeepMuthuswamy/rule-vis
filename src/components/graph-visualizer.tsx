'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import type { SimplifyComplexRulesOutput } from '@/ai/flows/simplify-complex-rules';
import {
  FolderKanban,
  FileText,
  Users,
  KeyRound,
  Shield,
  Ban,
  GitGraph,
} from 'lucide-react';

interface GraphVisualizerProps {
  data: SimplifyComplexRulesOutput | null;
  isLoading: boolean;
}

export default function GraphVisualizer({
  data,
  isLoading,
}: GraphVisualizerProps) {
  if (isLoading) {
    return <LoadingState />;
  }

  if (!data) {
    return <EmptyState />;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Interactive Graph</CardTitle>
          <CardDescription>
            A visual representation of your data access paths.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="w-full aspect-video border rounded-lg p-4 bg-card-foreground/[.03] overflow-auto">
            <InteractiveGraphSVG />
          </div>
        </CardContent>
      </Card>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Simplified Rules</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="bg-muted p-4 rounded-lg font-code text-xs overflow-x-auto">
              <code>{data.simplifiedRules}</code>
            </pre>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Explanation</CardTitle>
          </CardHeader>
          <CardContent className="text-sm space-y-2">
            <p className="text-muted-foreground">{data.explanation}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function InteractiveGraphSVG() {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 800 450"
      className="font-code text-sm min-w-[700px]"
    >
      <defs>
        <marker
          id="arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="hsl(var(--border))" />
        </marker>
        <style>
          {`
            .node { cursor: pointer; transition: all 0.2s ease; }
            .node:hover .node-rect { stroke: hsl(var(--primary)); stroke-width: 1.5px; box-shadow: 0 0 10px hsl(var(--primary)); }
            .node:hover .node-text { fill: hsl(var(--primary)); }
            .node-icon { color: hsl(var(--foreground)); }
            .edge-path { stroke: hsl(var(--border)); stroke-width: 1.5px; transition: stroke 0.2s ease; }
            .edge-label { transition: all 0.2s ease; }
            .edge-group:hover .edge-label { fill: hsl(var(--accent)); font-weight: 500; }
            .edge-group:hover .edge-path { stroke: hsl(var(--accent)); }
          `}
        </style>
      </defs>

      {/* Nodes */}
      <g className="node" transform="translate(50, 200)">
        <rect
          width="180"
          height="60"
          rx="8"
          fill="hsl(var(--card))"
          stroke="hsl(var(--border))"
          className="node-rect"
        />
        <FolderKanban x="15" y="18" className="node-icon" />
        <text
          x="45"
          y="35"
          fill="hsl(var(--foreground))"
          className="font-headline node-text"
        >
          databases
        </text>
      </g>
      <g className="node" transform="translate(300, 80)">
        <rect
          width="180"
          height="60"
          rx="8"
          fill="hsl(var(--card))"
          stroke="hsl(var(--border))"
          className="node-rect"
        />
        <Users x="15" y="18" className="node-icon" />
        <text
          x="45"
          y="35"
          fill="hsl(var(--foreground))"
          className="font-headline node-text"
        >
          /users
        </text>
      </g>
      <g className="node" transform="translate(300, 300)">
        <rect
          width="180"
          height="60"
          rx="8"
          fill="hsl(var(--card))"
          stroke="hsl(var(--border))"
          className="node-rect"
        />
        <FileText x="15" y="18" className="node-icon" />
        <text
          x="45"
          y="35"
          fill="hsl(var(--foreground))"
          className="font-headline node-text"
        >
          /posts
        </text>
      </g>
      <g className="node" transform="translate(550, 80)">
        <rect
          width="200"
          height="60"
          rx="8"
          fill="hsl(var(--card))"
          stroke="hsl(var(--border))"
          className="node-rect"
        />
        <FileText x="15" y="18" className="node-icon" />
        <text
          x="45"
          y="35"
          fill="hsl(var(--foreground))"
          className="font-headline node-text"
        >
          /{'userId'}
        </text>
      </g>
      <g className="node" transform="translate(550, 300)">
        <rect
          width="200"
          height="60"
          rx="8"
          fill="hsl(var(--card))"
          stroke="hsl(var(--border))"
          className="node-rect"
        />
        <FileText x="15" y="18" className="node-icon" />
        <text
          x="45"
          y="35"
          fill="hsl(var(--foreground))"
          className="font-headline node-text"
        >
          /{'postId'}
        </text>
      </g>

      {/* Edges */}
      <path
        d="M 230 230 Q 265 140 300 110"
        fill="none"
        className="edge-path"
        markerEnd="url(#arrow)"
      />
      <path
        d="M 230 230 Q 265 290 300 330"
        fill="none"
        className="edge-path"
        markerEnd="url(#arrow)"
      />

      <g className="edge-group">
        <path
          d="M 480 110 L 550 110"
          fill="none"
          className="edge-path"
          markerEnd="url(#arrow)"
        />
        <g transform="translate(485, 70)">
          <Shield x="0" y="0" size="16" color="hsl(var(--chart-2))" />
          <text x="20" y="12" fill="hsl(var(--muted-foreground))" className="edge-label">
            read: auth.uid == userId
          </text>
        </g>
        <g transform="translate(485, 95)">
          <KeyRound x="0" y="0" size="16" color="hsl(var(--chart-4))" />
          <text x="20" y="12" fill="hsl(var(--muted-foreground))" className="edge-label">
            write: auth.uid == userId
          </text>
        </g>
      </g>

      <g className="edge-group">
        <path
          d="M 480 330 L 550 330"
          fill="none"
          className="edge-path"
          markerEnd="url(#arrow)"
        />
        <g transform="translate(485, 290)">
          <Shield x="0" y="0" size="16" color="hsl(var(--chart-2))" />
          <text x="20" y="12" fill="hsl(var(--muted-foreground))" className="edge-label">
            read: true
          </text>
        </g>
        <g transform="translate(485, 315)">
          <Ban x="0" y="0" size="16" color="hsl(var(--destructive))" />
          <text x="20" y="12" fill="hsl(var(--muted-foreground))" className="edge-label">
            write: isAdmin
          </text>
        </g>
      </g>
    </svg>
  );
}

function LoadingState() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <Skeleton className="h-8 w-1/2" />
          <Skeleton className="h-4 w-3/4" />
        </CardHeader>
        <CardContent>
          <Skeleton className="w-full aspect-video" />
        </CardContent>
      </Card>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-1/2" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-32 w-full" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-1/2" />
          </CardHeader>
          <CardContent className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-full" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <Card className="h-full flex items-center justify-center min-h-[50vh] lg:min-h-full">
      <CardContent className="text-center p-10">
        <div className="mx-auto w-fit p-4 rounded-full bg-primary/10 mb-4">
          <GitGraph className="w-12 h-12 text-primary" />
        </div>
        <h3 className="font-headline text-xl font-semibold">
          Visualize Your Rules
        </h3>
        <p className="text-muted-foreground mt-2 max-w-sm">
          Enter your Firestore rules in the editor and click 'Visualize' to see
          them as an interactive graph.
        </p>
      </CardContent>
    </Card>
  );
}
