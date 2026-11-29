import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { publications, researchAreas } from '@/data/publications';

interface ResearchSectionProps {
  activeTopic: string | null;
  onSelectTopic: (topic: string) => void;
}

const ResearchSection = ({ activeTopic, onSelectTopic }: ResearchSectionProps) => {
  const select = (topic: string) => {
    onSelectTopic(topic);
    document.getElementById('publications')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <Card className="bg-warmSurface/80 border-warmBrown/20">
      <CardHeader>
        <CardTitle className="text-2xl text-warmBrown font-mono">Research</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="-mx-3 space-y-1">
          {researchAreas.map((area) => {
            const count = publications.filter((p) => p.topics.includes(area.id)).length;
            const active = activeTopic === area.id;
            return (
              <li key={area.id}>
                <button
                  type="button"
                  onClick={() => select(area.id)}
                  aria-pressed={active}
                  className={`w-full text-left px-3 py-3 rounded-sm transition-colors ${
                    active ? 'bg-warmBrown/15' : 'hover:bg-warmBrown/10'
                  }`}
                >
                  <span className="flex items-baseline justify-between gap-4 mb-1">
                    <span className="font-semibold text-warmBrown">{area.title}</span>
                    <span className="text-xs text-warmBrown/90 whitespace-nowrap">
                      {count} {count === 1 ? 'paper' : 'papers'} →
                    </span>
                  </span>
                  <span className="block text-sm text-warmBrown-800 leading-relaxed">{area.description}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
};

export default ResearchSection;
