'use client';

import { CardTitle } from '@/components/ui/card';
import { Button } from './ui/button';
import { GripVertical } from 'lucide-react';

const DraggableItem = ({ label }: { label: string }) => (
  <div
    draggable
    className="flex items-center gap-2 p-2 border rounded-lg bg-card cursor-grab active:cursor-grabbing"
    onDragStart={(e) => {
      e.dataTransfer.setData('text/plain', label);
    }}
  >
    <GripVertical className="h-5 w-5 text-muted-foreground" />
    <span className="font-medium">{label}</span>
  </div>
);

export default function VisualRuleBuilder() {
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const data = e.dataTransfer.getData('text/plain');
    console.log('Dropped:', data);
    // Here you would handle adding the dropped element to the canvas
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  return (
    <div>
      <CardTitle className="font-headline mb-4">Visual Rule Builder</CardTitle>
      <p className="text-sm text-muted-foreground mb-4">
        Drag and drop components to build your security rules.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6">
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold text-muted-foreground px-2">
            Elements
          </h3>
          <DraggableItem label="Collection" />
          <DraggableItem label="Document" />
          <DraggableItem label="Condition" />
          <DraggableItem label="User Auth" />
        </div>
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          className="bg-card-foreground/[.03] border-dashed border-2 rounded-lg min-h-[300px] flex items-center justify-center"
        >
          <p className="text-muted-foreground">Drop here to build your rules</p>
        </div>
      </div>
    </div>
  );
}
