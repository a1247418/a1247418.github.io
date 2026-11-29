import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { serviceGroups } from '@/data/service';

const ServiceSection = () => (
  <Card className="bg-warmSurface/80 border-warmBrown/20 shadow-sm">
    <CardHeader>
      <CardTitle className="text-2xl text-warmBrown font-mono">Talks &amp; Service</CardTitle>
    </CardHeader>
    <CardContent className="space-y-6">
      {serviceGroups.map((group) => (
        <section key={group.title}>
          <h3 className="text-sm font-semibold text-warmBrown/90 border-b border-warmBrown/20 pb-1 mb-3">
            {group.title}
          </h3>
          <ul className="space-y-1.5">
            {group.items.map((item) => (
              <li key={item.name} className="flex justify-between gap-4 text-sm">
                <span className="text-warmBrown-800">{item.name}</span>
                <span className="text-warmBrown/90 whitespace-nowrap">{item.years}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </CardContent>
  </Card>
);

export default ServiceSection;
