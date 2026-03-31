import type { ConversationTopic } from '@/types/conversation.types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Dumbbell, Users, UtensilsCrossed, MessageCircle } from 'lucide-react';

interface TopicSelectorProps {
  selectedTopic: ConversationTopic;
  onTopicChange: (topic: ConversationTopic) => void;
}

const topics: {
  value: ConversationTopic;
  label: string;
  icon: React.ElementType;
}[] = [
  { value: 'general', label: 'General', icon: MessageCircle },
  { value: 'rutinas', label: 'Rutinas', icon: Dumbbell },
  { value: 'clientes', label: 'Clientes', icon: Users },
  { value: 'nutricion', label: 'Nutricion', icon: UtensilsCrossed },
];

export function TopicSelector({
  selectedTopic,
  onTopicChange,
}: Readonly<TopicSelectorProps>) {
  return (
    <div className="flex gap-2 p-3 bg-slate-800/30">
      {topics.map(({ value, label, icon: Icon }) => (
        <Button
          key={value}
          variant="ghost"
          size="sm"
          onClick={() => onTopicChange(value)}
          className={cn(
            'flex-1 text-xs',
            selectedTopic === value
              ? 'bg-orange-500/20 text-orange-300 hover:bg-orange-500/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
          )}
        >
          <Icon className="h-3 w-3 mr-1" />
          {label}
        </Button>
      ))}
    </div>
  );
}
