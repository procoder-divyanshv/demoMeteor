'use client';

import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Globe, 
  Bell, 
  Shield, 
  Radio, 
  BookOpen, 
  Activity,
  Satellite,
  Target,
  TrendingUp,
  AlertTriangle,
} from 'lucide-react';

// Import components
import { EarthGlobe } from './earth-globe';
import { AlertSystemPanel } from './alert-system';
import { MitigationPanel } from './mitigation-panel';
import { CommunicationHub } from './communication-hub';
import { EducationalModule } from './educational-module';

// Import data
import { mockHazardZones, mockAlerts, mockCommunicationSystem } from '@/lib/mock-data';
import { historicalEventsData } from '@/lib/historical-events-data';
import { mitigationStrategies } from '@/lib/mitigation-data';
import { HazardZone, FireballData } from '@/types/meteor-madness';
import { fetchNEOs, fetchFireballs } from '@/lib/nasa-api';

export function MeteorMadnessDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [hazardZones, setHazardZones] = useState(mockHazardZones);
  const [selectedZone, setSelectedZone] = useState<HazardZone | null>(null);
  const [alerts, setAlerts] = useState(mockAlerts);
  const [selectedStrategyId, setSelectedStrategyId] = useState<string | null>(null);
  const [fireballs, setFireballs] = useState<FireballData[]>([]);
  const [showFireballs, setShowFireballs] = useState(false);
  const [neoCount, setNeoCount] = useState(0);
  const [loading, setLoading] = useState(true);

  // Fetch real NASA data
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        
        // Fetch NEOs
        const neos = await fetchNEOs();
        setNeoCount(neos.length);

        // Fetch Fireballs
        const fireballData = await fetchFireballs();
        setFireballs(fireballData.slice(0, 100)); // Limit to recent 100
        
        setLoading(false);
      } catch (error) {
        console.error('Error loading NASA data:', error);
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleZoneClick = (zone: HazardZone) => {
    setSelectedZone(zone);
    // Could trigger additional actions here
  };

  const handleDismissAlert = (alertId: string) => {
    setAlerts(alerts.filter(a => a.id !== alertId));
  };

  const criticalAlerts = alerts.filter(a => a.priority === 'critical').length;
  const highRiskZones = hazardZones.filter(z => z.riskLevel === 'high').length;

  return (
    <div className="w-full h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Target className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold">Meteor Madness</h1>
                <p className="text-sm text-muted-foreground">
                  NASA Space Apps Challenge - Planetary Defense System
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="flex items-center gap-2 px-3 py-1.5">
                <Activity className="h-4 w-4 text-green-500" />
                <span>System Active</span>
              </Badge>
              {criticalAlerts > 0 && (
                <Badge variant="destructive" className="flex items-center gap-2 px-3 py-1.5">
                  <AlertTriangle className="h-4 w-4" />
                  <span>{criticalAlerts} Critical</span>
                </Badge>
              )}
              <Badge variant="outline" className="flex items-center gap-2 px-3 py-1.5">
                <Satellite className="h-4 w-4" />
                <span>{neoCount} NEOs Tracked</span>
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 h-[calc(100vh-88px)]">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <TabsList className="grid w-full grid-cols-6 mb-4">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="globe" className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              Globe View
            </TabsTrigger>
            <TabsTrigger value="alerts" className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              Alerts
              {criticalAlerts > 0 && (
                <Badge variant="destructive" className="ml-1 px-1.5 py-0 text-xs">
                  {criticalAlerts}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="mitigation" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Mitigation
            </TabsTrigger>
            <TabsTrigger value="communication" className="flex items-center gap-2">
              <Radio className="h-4 w-4" />
              Communication
            </TabsTrigger>
            <TabsTrigger value="education" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Education
            </TabsTrigger>
          </TabsList>

          <div className="flex-1 overflow-hidden">
            <TabsContent value="overview" className="h-full m-0">
              <div className="grid grid-cols-3 gap-4 h-full">
                {/* Left Column - Globe */}
                <Card className="col-span-2 p-4 relative">
                  <div className="absolute top-4 left-4 z-10 space-y-2">
                    <Button
                      size="sm"
                      variant={showFireballs ? "default" : "outline"}
                      onClick={() => setShowFireballs(!showFireballs)}
                    >
                      {showFireballs ? 'Hide' : 'Show'} Recent Fireballs
                    </Button>
                    {selectedZone && (
                      <Card className="p-3 bg-background/95 backdrop-blur">
                        <h3 className="font-semibold text-sm mb-2">Selected Zone</h3>
                        <div className="space-y-1 text-xs">
                          <p><span className="text-muted-foreground">Asteroid:</span> {selectedZone.asteroidData?.name}</p>
                          <p><span className="text-muted-foreground">Risk:</span> {selectedZone.riskLevel.toUpperCase()}</p>
                          <p><span className="text-muted-foreground">Probability:</span> {(selectedZone.impactProbability * 100).toFixed(1)}%</p>
                        </div>
                      </Card>
                    )}
                  </div>
                  <EarthGlobe
                    hazardZones={hazardZones}
                    onZoneClick={handleZoneClick}
                    highlightedZoneId={selectedZone?.id}
                    showFireballs={showFireballs}
                    fireballData={fireballs}
                  />
                </Card>

                {/* Right Column - Stats & Quick Info */}
                <div className="space-y-4 overflow-y-auto">
                  {/* Threat Level */}
                  <Card className="p-4">
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Threat Assessment
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">High Risk Zones</span>
                        <Badge variant="destructive">{highRiskZones}</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Active Alerts</span>
                        <Badge variant="outline">{alerts.length}</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Tracked NEOs</span>
                        <Badge variant="outline">{neoCount}</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Recent Fireballs</span>
                        <Badge variant="outline">{fireballs.length}</Badge>
                      </div>
                    </div>
                  </Card>

                  {/* Recent Alerts */}
                  <Card className="p-4">
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <Bell className="h-5 w-5" />
                      Recent Alerts
                    </h3>
                    <div className="space-y-2">
                      {alerts.slice(0, 3).map(alert => (
                        <div key={alert.id} className="p-2 bg-muted rounded text-sm">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge
                              variant={alert.priority === 'critical' ? 'destructive' : 'outline'}
                              className="text-xs"
                            >
                              {alert.priority}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {new Date(alert.timestamp).toLocaleTimeString()}
                            </span>
                          </div>
                          <p className="text-xs line-clamp-2">{alert.message}</p>
                        </div>
                      ))}
                    </div>
                  </Card>

                  {/* Quick Actions */}
                  <Card className="p-4">
                    <h3 className="text-lg font-semibold mb-3">Quick Actions</h3>
                    <div className="space-y-2">
                      <Button className="w-full" variant="outline" onClick={() => setActiveTab('alerts')}>
                        <Bell className="h-4 w-4 mr-2" />
                        View All Alerts
                      </Button>
                      <Button className="w-full" variant="outline" onClick={() => setActiveTab('mitigation')}>
                        <Shield className="h-4 w-4 mr-2" />
                        Mitigation Strategies
                      </Button>
                      <Button className="w-full" variant="outline" onClick={() => setActiveTab('education')}>
                        <BookOpen className="h-4 w-4 mr-2" />
                        Learn More
                      </Button>
                    </div>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="globe" className="h-full m-0">
              <Card className="h-full p-4 relative">
                <div className="absolute top-4 left-4 z-10">
                  <Button
                    size="sm"
                    variant={showFireballs ? "default" : "outline"}
                    onClick={() => setShowFireballs(!showFireballs)}
                  >
                    {showFireballs ? 'Hide' : 'Show'} Recent Fireballs ({fireballs.length})
                  </Button>
                </div>
                <EarthGlobe
                  hazardZones={hazardZones}
                  onZoneClick={handleZoneClick}
                  highlightedZoneId={selectedZone?.id}
                  showFireballs={showFireballs}
                  fireballData={fireballs}
                />
              </Card>
            </TabsContent>

            <TabsContent value="alerts" className="h-full m-0">
              <AlertSystemPanel
                alerts={alerts}
                onDismiss={handleDismissAlert}
              />
            </TabsContent>

            <TabsContent value="mitigation" className="h-full m-0">
              <MitigationPanel
                strategies={mitigationStrategies}
                selectedStrategyId={selectedStrategyId}
                onSelectStrategy={(strategy) => setSelectedStrategyId(strategy.id)}
              />
            </TabsContent>

            <TabsContent value="communication" className="h-full m-0">
              <CommunicationHub system={mockCommunicationSystem} />
            </TabsContent>

            <TabsContent value="education" className="h-full m-0">
              <EducationalModule historicalEvents={historicalEventsData} />
            </TabsContent>
          </div>
        </Tabs>
      </main>
    </div>
  );
}
