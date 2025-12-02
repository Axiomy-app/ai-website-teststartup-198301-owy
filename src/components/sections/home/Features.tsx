'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Zap, Shield, BarChart3, Users, Clock, Workflow } from 'lucide-react';

const DEFAULT_FEATURES = {
  sectionTitle: 'Everything You Need to Scale',
  sectionSubtitle: 'Powerful features designed for modern teams who demand efficiency and results',
  features: [
    {
      icon: 'Zap',
      title: 'Lightning Fast Automation',
      description:
        'Deploy intelligent workflows in minutes, not hours. Our AI-powered engine processes thousands of tasks simultaneously.',
      badge: 'Core',
    },
    {
      icon: 'Shield',
      title: 'Enterprise Security',
      description:
        'Bank-grade encryption and compliance with SOC 2, GDPR, and HIPAA standards. Your data stays protected.',
      badge: 'Security',
    },
    {
      icon: 'BarChart3',
      title: 'Advanced Analytics',
      description:
        'Real-time insights and predictive analytics help you optimize performance and identify bottlenecks before they impact your team.',
      badge: 'Analytics',
    },
    {
      icon: 'Users',
      title: 'Team Collaboration',
      description:
        'Seamless integration with Slack, Teams, and 50+ popular tools. Keep everyone aligned and productive.',
      badge: 'Integration',
    },
    {
      icon: 'Clock',
      title: 'Smart Scheduling',
      description:
        'AI-driven task prioritization and resource allocation ensures critical work gets done first, every time.',
      badge: 'AI',
    },
    {
      icon: 'Workflow',
      title: 'Custom Workflows',
      description:
        'Build complex automation chains with our visual editor. No coding required, unlimited possibilities.',
      badge: 'Automation',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

const iconMap = {
  Zap,
  Shield,
  BarChart3,
  Users,
  Clock,
  Workflow,
};

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };

  const getIcon = (iconName: string) => {
    const IconComponent = iconMap[iconName as keyof typeof iconMap];
    return IconComponent ? <IconComponent className="h-8 w-8" /> : <Zap className="h-8 w-8" />;
  };

  return (
    <section id="features" className="bg-background text-foreground py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="sectionTitle">{config.sectionTitle}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="sectionSubtitle">{config.sectionSubtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.features.map((feature, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-colors duration-300 group"
            >
              <CardContent className="p-8">
                {/* Icon and Badge */}
                <div className="flex items-start justify-between mb-6">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                    {getIcon(feature.icon)}
                  </div>
                  <Badge
                    variant="secondary"
                    className="bg-secondary text-secondary-foreground text-xs font-medium"
                  >
                    <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                  </Badge>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">
                    <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`features[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center mt-16 p-8 bg-muted/30 rounded-2xl border border-border">
          <h3 className="text-2xl font-semibold mb-4">Ready to transform your workflow?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Join thousands of teams already using our platform to automate their processes and scale
            efficiently.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="h-4 w-4" />
              <span>14-day free trial</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Users className="h-4 w-4" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>Setup in 5 minutes</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
