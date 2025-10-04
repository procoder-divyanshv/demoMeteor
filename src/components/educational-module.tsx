'use client';

import { useState } from 'react';
import { HistoricalEvent, Simulation, LearningModule } from '@/types/meteor-madness';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, History, FlaskConical, Play, MapPin, Calendar, Zap, Info } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface EducationalModuleProps {
  historicalEvents: HistoricalEvent[];
  simulations?: Simulation[];
  learningModules?: LearningModule[];
}

export function EducationalModule({ historicalEvents, simulations, learningModules }: EducationalModuleProps) {
  const [activeTab, setActiveTab] = useState('history');
  const [selectedEvent, setSelectedEvent] = useState<HistoricalEvent | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const formatDate = (date: Date) => {
    const d = new Date(date);
    if (d.getFullYear() < 0 || d.getFullYear() > 10000) {
      return `~${Math.abs(d.getFullYear()).toLocaleString()} years ago`;
    }
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const getEnergyBadgeColor = (energy: number) => {
    if (energy >= 1000000) return 'bg-red-500';
    if (energy >= 10) return 'bg-orange-500';
    if (energy >= 1) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <Card className="w-full h-full">
      <CardHeader>
        <CardTitle className="text-2xl flex items-center gap-2">
          <BookOpen className="h-6 w-6" />
          Educational Center
        </CardTitle>
        <CardDescription>
          Learn from history, explore simulations, and understand planetary defense
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="history">
              <History className="h-4 w-4 mr-2" />
              Historical Events
            </TabsTrigger>
            <TabsTrigger value="simulations">
              <FlaskConical className="h-4 w-4 mr-2" />
              Simulations
            </TabsTrigger>
            <TabsTrigger value="learn">
              <BookOpen className="h-4 w-4 mr-2" />
              Learning Modules
            </TabsTrigger>
          </TabsList>

          <TabsContent value="history" className="space-y-4">
            <ScrollArea className="h-[500px] pr-4">
              <div className="space-y-3">
                {historicalEvents
                  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                  .map((event) => (
                    <Card
                      key={event.id}
                      className="cursor-pointer hover:shadow-lg transition-all"
                      onClick={() => {
                        setSelectedEvent(event);
                        setDialogOpen(true);
                      }}
                    >
                      <CardContent className="pt-6">
                        <div className="space-y-3">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h4 className="text-lg font-semibold mb-1">{event.event}</h4>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Calendar className="h-4 w-4" />
                                <span>{formatDate(event.date)}</span>
                              </div>
                            </div>
                            <Badge className={`${getEnergyBadgeColor(event.impactEnergy)} text-white`}>
                              {event.impactEnergy >= 1000000
                                ? `${(event.impactEnergy / 1000000).toFixed(0)}M MT`
                                : event.impactEnergy >= 1
                                ? `${event.impactEnergy.toFixed(1)} MT`
                                : `${(event.impactEnergy * 1000).toFixed(0)} KT`}
                            </Badge>
                          </div>

                          <div className="flex items-center gap-2 text-sm">
                            <MapPin className="h-4 w-4 text-muted-foreground" />
                            <span className="text-muted-foreground">{event.location.name}</span>
                          </div>

                          <p className="text-sm line-clamp-2">{event.description}</p>

                          <div className="grid grid-cols-3 gap-3 pt-2 border-t">
                            <div className="text-center">
                              <p className="text-xs text-muted-foreground mb-1">Diameter</p>
                              <p className="text-sm font-semibold">{event.diameter}m</p>
                            </div>
                            {event.casualties !== undefined && event.casualties > 0 && (
                              <div className="text-center">
                                <p className="text-xs text-muted-foreground mb-1">Casualties</p>
                                <p className="text-sm font-semibold text-red-500">
                                  {event.casualties.toLocaleString()}
                                </p>
                              </div>
                            )}
                            <div className="text-center">
                              <p className="text-xs text-muted-foreground mb-1">Impact</p>
                              <Badge variant="outline" className="text-xs">
                                <Zap className="h-3 w-3 mr-1" />
                                {event.impactEnergy.toFixed(2)} MT
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="simulations" className="space-y-4">
            <ScrollArea className="h-[500px] pr-4">
              {simulations && simulations.length > 0 ? (
                <div className="grid gap-3">
                  {simulations.map((sim) => (
                    <Card key={sim.id} className="hover:shadow-lg transition-shadow">
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h4 className="font-semibold">{sim.title}</h4>
                            <p className="text-sm text-muted-foreground mt-1">{sim.description}</p>
                          </div>
                          <Badge variant="outline" className="capitalize">
                            {sim.difficulty}
                          </Badge>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t">
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{sim.duration} min</span>
                            <span className="capitalize">{sim.type}</span>
                          </div>
                          <Button size="sm">
                            <Play className="h-4 w-4 mr-2" />
                            Start
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="p-8 text-center">
                  <FlaskConical className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">Simulations coming soon...</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Interactive impact and deflection simulations
                  </p>
                </Card>
              )}
            </ScrollArea>
          </TabsContent>

          <TabsContent value="learn" className="space-y-4">
            <ScrollArea className="h-[500px] pr-4">
              {learningModules && learningModules.length > 0 ? (
                <div className="grid gap-3">
                  {learningModules.map((module) => (
                    <Card key={module.id} className="hover:shadow-lg transition-shadow">
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h4 className="font-semibold">{module.title}</h4>
                            <div className="flex items-center gap-2 mt-2">
                              <Badge variant="outline" className="capitalize text-xs">
                                {module.category}
                              </Badge>
                              <Badge variant="outline" className="capitalize text-xs">
                                {module.difficulty}
                              </Badge>
                            </div>
                          </div>
                          <span className="text-sm text-muted-foreground">{module.duration} min</span>
                        </div>

                        <div className="pt-3 border-t">
                          <Button size="sm" className="w-full">
                            Start Learning
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="p-8 text-center">
                  <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">Learning modules coming soon...</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Comprehensive courses on planetary defense
                  </p>
                </Card>
              )}
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </CardContent>

      {/* Event Detail Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          {selectedEvent && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">{selectedEvent.event}</DialogTitle>
                <DialogDescription className="flex items-center gap-2 text-base">
                  <Calendar className="h-4 w-4" />
                  {formatDate(selectedEvent.date)}
                  <span className="mx-2">•</span>
                  <MapPin className="h-4 w-4" />
                  {selectedEvent.location.name}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6">
                {/* Key Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="pt-6 text-center">
                      <p className="text-2xl font-bold">{selectedEvent.diameter}m</p>
                      <p className="text-sm text-muted-foreground">Diameter</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6 text-center">
                      <p className="text-2xl font-bold">{selectedEvent.impactEnergy} MT</p>
                      <p className="text-sm text-muted-foreground">Energy (TNT)</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6 text-center">
                      <p className="text-2xl font-bold">
                        {selectedEvent.casualties !== undefined
                          ? selectedEvent.casualties.toLocaleString()
                          : '0'}
                      </p>
                      <p className="text-sm text-muted-foreground">Casualties</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Description */}
                <div>
                  <h3 className="font-semibold mb-2">Event Description</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {selectedEvent.description}
                  </p>
                </div>

                {/* Damage */}
                {selectedEvent.damage && (
                  <div>
                    <h3 className="font-semibold mb-2">Damage Assessment</h3>
                    <p className="text-sm text-muted-foreground">{selectedEvent.damage}</p>
                  </div>
                )}

                {/* Scientific Importance */}
                <div className="bg-blue-500/10 p-4 rounded-lg border border-blue-500/20">
                  <div className="flex items-start gap-2">
                    <Info className="h-5 w-5 text-blue-500 mt-0.5" />
                    <div>
                      <h3 className="font-semibold mb-1">Scientific Importance</h3>
                      <p className="text-sm text-muted-foreground">{selectedEvent.scientificImportance}</p>
                    </div>
                  </div>
                </div>

                {/* Images */}
                {selectedEvent.images && selectedEvent.images.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-3">Historical Images</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {selectedEvent.images.map((img, idx) => (
                        <img
                          key={idx}
                          src={img}
                          alt={selectedEvent.event}
                          className="rounded-lg w-full h-48 object-cover"
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Card>
  );
}
