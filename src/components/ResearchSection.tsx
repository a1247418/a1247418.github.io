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
    <Card className="bg-warmSurface/80 border-warmBrown/20 shadow-sm">
      <CardHeader>
        <CardTitle className="text-2xl text-warmBrown font-mono">Research</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="grid gap-3 sm:grid-cols-2">
          {researchAreas.map((area) => {
            const count = publications.filter((p) => p.topics.includes(area.id)).length;
            const active = activeTopic === area.id;
            return (
              <li key={area.id}>
                <button
                  type="button"
                  onClick={() => select(area.id)}
                  aria-pressed={active}
                  className={`h-full w-full flex flex-col items-start text-left p-4 rounded-md border transition-colors ${
                    active
                      ? 'border-warmBrown bg-warmBrown/10'
                      : 'border-warmBrown/20 hover:border-warmBrown/50 hover:bg-warmBrown/5'
                  }`}
                >
                  <span className="block font-semibold text-warmBrown mb-1">{area.title}</span>
                  <span className="block text-sm text-warmBrown-800 leading-relaxed mb-2">{area.description}</span>
                  <span className="block mt-auto text-xs text-warmBrown/90">
                    {count} {count === 1 ? 'paper' : 'papers'} →
                  </span>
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
