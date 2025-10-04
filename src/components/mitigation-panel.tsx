'use client';

import { useState } from 'react';
import { MitigationStrategy } from '@/types/meteor-madness';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Shield, Zap, Magnet, Sun, Radio, Rocket, DollarSign, Clock, Users, TrendingUp } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

interface MitigationPanelProps {
  strategies: MitigationStrategy[];
  onSelectStrategy?: (strategy: MitigationStrategy) => void;
  selectedStrategyId?: string | null;
}

export function MitigationPanel({ strategies, onSelectStrategy, selectedStrategyId }: MitigationPanelProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const getMethodIcon = (type: MitigationStrategy['preventionMethods']['type']) => {
    switch (type) {
      case 'kinetic':
        return <Rocket className="h-5 w-5" />;
      case 'nuclear':
        return <Zap className="h-5 w-5" />;
      case 'gravity-tractor':
        return <Magnet className="h-5 w-5" />;
      case 'solar-sail':
        return <Sun className="h-5 w-5" />;
      case 'ion-beam':
        return <Radio className="h-5 w-5" />;
    }
  };

  const getMethodColor = (type: MitigationStrategy['preventionMethods']['type']) => {
    switch (type) {
      case 'kinetic':
        return 'text-blue-500 bg-blue-500/10';
      case 'nuclear':
        return 'text-red-500 bg-red-500/10';
      case 'gravity-tractor':
        return 'text-purple-500 bg-purple-500/10';
      case 'solar-sail':
        return 'text-yellow-500 bg-yellow-500/10';
      case 'ion-beam':
        return 'text-cyan-500 bg-cyan-500/10';
    }
  };

  const formatTime = (hours: number) => {
    if (hours < 24) return `${hours} hours`;
    const days = Math.floor(hours / 24);
    if (days < 365) return `${days} days`;
    const years = (days / 365).toFixed(1);
    return `${years} years`;
  };

  return (
    <Card className="w-full h-full">
      <CardHeader>
        <CardTitle className="text-2xl flex items-center gap-2">
          <Shield className="h-6 w-6" />
          Mitigation Strategies
        </CardTitle>
        <CardDescription>
          Impact prevention and planetary defense options
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="details">Detailed Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <ScrollArea className="h-[500px] pr-4">
              <div className="grid gap-4">
                {strategies.map((strategy) => {
                  const isSelected = strategy.id === selectedStrategyId;
                  return (
                    <Card
                      key={strategy.id}
                      className={`cursor-pointer transition-all hover:shadow-lg ${
                        isSelected ? 'ring-2 ring-primary' : ''
                      }`}
                      onClick={() => onSelectStrategy?.(strategy)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${getMethodColor(strategy.preventionMethods.type)}`}>
                              {getMethodIcon(strategy.preventionMethods.type)}
                            </div>
                            <div>
                              <CardTitle className="text-lg">{strategy.name}</CardTitle>
                              <CardDescription className="text-xs mt-1">
                                {strategy.preventionMethods.type.toUpperCase()}
                              </CardDescription>
                            </div>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            TRL {strategy.preventionMethods.technicalReadiness}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <p className="text-sm text-muted-foreground">
                          {strategy.preventionMethods.description}
                        </p>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="flex items-center gap-2">
                              <TrendingUp className="h-4 w-4 text-green-500" />
                              Success Probability
                            </span>
                            <span className="font-semibold">
                              {(strategy.preventionMethods.successProbability * 100).toFixed(0)}%
                            </span>
                          </div>
                          <Progress value={strategy.preventionMethods.successProbability * 100} />
                        </div>

                        <div className="grid grid-cols-3 gap-3 pt-2 border-t">
                          <div className="text-center">
                            <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground mb-1">
                              <Clock className="h-3 w-3" />
                              Time
                            </div>
                            <p className="text-sm font-semibold">
                              {formatTime(strategy.preventionMethods.deploymentTime)}
                            </p>
                          </div>
                          <div className="text-center">
                            <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground mb-1">
                              <DollarSign className="h-3 w-3" />
                              Cost
                            </div>
                            <p className="text-sm font-semibold">
                              ${strategy.preventionMethods.costEstimate}M
                            </p>
                          </div>
                          <div className="text-center">
                            <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground mb-1">
                              <Users className="h-3 w-3" />
                              Team
                            </div>
                            <p className="text-sm font-semibold">
                              {strategy.resourceAllocation.personnel}
                            </p>
                          </div>
                        </div>

                        <div className="pt-2 border-t">
                          <p className="text-xs font-semibold mb-2">Target Asteroid</p>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div>
                              <span className="text-muted-foreground">Name:</span>
                              <span className="ml-1 font-medium">{strategy.targetAsteroid.name}</span>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Diameter:</span>
                              <span className="ml-1 font-medium">{strategy.targetAsteroid.diameter}m</span>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Velocity:</span>
                              <span className="ml-1 font-medium">{strategy.targetAsteroid.velocity} km/s</span>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Time to Impact:</span>
                              <span className="ml-1 font-medium text-red-500">
                                {Math.floor(strategy.targetAsteroid.timeToImpact / 365)} years
                              </span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="details" className="space-y-4">
            {selectedStrategyId ? (
              <DetailedStrategyView 
                strategy={strategies.find(s => s.id === selectedStrategyId)!}
              />
            ) : (
              <Card className="p-8 text-center">
                <Shield className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">
                  Select a mitigation strategy to view detailed analysis
                </p>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

function DetailedStrategyView({ strategy }: { strategy: MitigationStrategy }) {
  return (
    <ScrollArea className="h-[500px] pr-4">
      <div className="space-y-6">
        {/* Timeline */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Mission Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {strategy.resourceAllocation.timeline.map((phase, idx) => (
                <div key={idx} className="relative pl-8 pb-4 border-l-2 border-primary last:border-l-0">
                  <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-primary" />
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">{phase.phase}</h4>
                      <Badge variant="outline">{phase.duration} days</Badge>
                    </div>
                    <div className="text-sm text-muted-foreground space-y-1">
                      {phase.milestones.map((milestone, midx) => (
                        <div key={midx} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground" />
                          {milestone}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Resources */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Resource Allocation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-semibold mb-2">Personnel</p>
              <div className="flex items-center gap-3">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span className="text-2xl font-bold">{strategy.resourceAllocation.personnel}</span>
                <span className="text-muted-foreground">specialists required</span>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-2">Budget</p>
              <div className="flex items-center gap-3">
                <DollarSign className="h-4 w-4 text-muted-foreground" />
                <span className="text-2xl font-bold">${strategy.resourceAllocation.funding}M</span>
                <span className="text-muted-foreground">total funding</span>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-2">Equipment Required</p>
              <div className="flex flex-wrap gap-2">
                {strategy.resourceAllocation.equipment.map((item, idx) => (
                  <Badge key={idx} variant="outline">{item}</Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Evacuation Plan */}
        {strategy.evacuationPlan && strategy.evacuationPlan.affectedPopulation > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Evacuation Plan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Affected Population</p>
                  <p className="text-2xl font-bold">
                    {strategy.evacuationPlan.affectedPopulation.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Estimated Time</p>
                  <p className="text-2xl font-bold">
                    {strategy.evacuationPlan.estimatedTimeNeeded}h
                  </p>
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold mb-2">Transportation Methods</p>
                <div className="space-y-2">
                  {strategy.evacuationPlan.transportationPlan.map((transport, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 bg-muted rounded">
                      <span className="font-medium">{transport.method}</span>
                      <div className="text-sm text-muted-foreground">
                        <span>{transport.capacity.toLocaleString()} capacity</span>
                        <span className="ml-2">• {transport.estimatedTime}h</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </ScrollArea>
  );
}
