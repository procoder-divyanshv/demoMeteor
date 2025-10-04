"use client";

import { useEffect, useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { EarthGlobe } from '@/components/earth-globe';
import type { MitigationStrategy, MitigationResult } from '@/domain/mitigationModel';
import type { EducationalContent } from '@/domain/educationalModule';
import { toast } from '@/hooks/use-toast';

export function MeteorDashboard() {
  const [education, setEducation] = useState<EducationalContent>({ historicalEvents: [] });
  const [mitigation, setMitigation] = useState<MitigationResult | null>(null);

  useEffect(() => {
    setEducation({
      historicalEvents: [
        { event: 'Chelyabinsk meteor', date: '2013-02-15', location: 'Russia', referenceUrl: 'https://en.wikipedia.org/wiki/Chelyabinsk_meteor' },
        { event: 'Tunguska event', date: '1908-06-30', location: 'Siberia', referenceUrl: 'https://en.wikipedia.org/wiki/Tunguska_event' },
      ],
    });
  }, []);

  const simulateMitigation = () => {
    const strategy: MitigationStrategy = {
      preventionMethods: [
        { type: 'kinetic', successProbability: 0.55, deploymentTime: 72 },
        { type: 'gravity-tractor', successProbability: 0.35, deploymentTime: 240 },
      ],
      assumedAsteroidDiameterM: 150,
      timeToImpactHours: 24 * 365,
      requiredDeltaV: 3.5,
    };

    const best = strategy.preventionMethods.reduce((a, b) => (a.successProbability > b.successProbability ? a : b));
    const result: MitigationResult = {
      overallSuccessProbability: best.successProbability,
      recommendedMethod: best.type,
      estimatedLeadTimeHours: best.deploymentTime,
      notes: 'Simplified demo model. Replace with proper simulation.',
    };
    setMitigation(result);
  };

  const triggerPublicAlert = () => {
    toast({ title: 'Public Alert', description: 'Test alert issued to public channels.' });
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4 md:p-6 lg:p-8 bg-black/40 border border-white/10 rounded-xl backdrop-blur">
      <Tabs defaultValue="alerts" className="w-full">
        <TabsList className="grid grid-cols-5 mb-4">
          <TabsTrigger value="alerts">Alerts</TabsTrigger>
          <TabsTrigger value="map">Map</TabsTrigger>
          <TabsTrigger value="mitigation">Mitigation</TabsTrigger>
          <TabsTrigger value="comms">Comms</TabsTrigger>
          <TabsTrigger value="education">Education</TabsTrigger>
        </TabsList>

        <TabsContent value="alerts">
          <Card>
            <CardHeader>
              <CardTitle>Real-time Alerts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm text-white/70">Connect SMS/email providers and auto-trigger from impact prediction algorithms.</div>
              <div className="flex gap-2">
                <Button onClick={triggerPublicAlert}>Send test public alert</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="map">
          <Card>
            <CardHeader>
              <CardTitle>Hazard Map</CardTitle>
            </CardHeader>
            <CardContent>
              <EarthGlobe />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="mitigation">
          <Card>
            <CardHeader>
              <CardTitle>Mitigation Modeling</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-sm text-white/70">Select or simulate strategies for deflection/evacuation.</div>
              <Button onClick={simulateMitigation}>Run demo simulation</Button>
              {mitigation && (
                <div className="text-sm text-white/80">
                  <div>Recommended: <span className="font-semibold">{mitigation.recommendedMethod}</span></div>
                  <div>Success probability: {(mitigation.overallSuccessProbability * 100).toFixed(1)}%</div>
                  <div>Estimated lead time: {mitigation.estimatedLeadTimeHours} hours</div>
                  {mitigation.notes && <div className="text-white/60">{mitigation.notes}</div>}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="comms">
          <Card>
            <CardHeader>
              <CardTitle>Communication Hub</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-white/80">
              <div>Integrate with space assets and emergency services.</div>
              <div>Sample satellites: TDRS, Landsat, Sentinel.</div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="education">
          <Card>
            <CardHeader>
              <CardTitle>Historical Data & Learning</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc pl-6 text-sm text-white/80">
                {education.historicalEvents.map((e, i) => (
                  <li key={i}>
                    <span className="font-medium">{e.event}</span> — {e.date} — {e.location}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
