'use client';

import { useState } from 'react';
import { CommunicationSystem, SpaceAsset } from '@/types/meteor-madness';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Satellite, Radio, Antenna, Phone, Globe, Activity } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

interface CommunicationHubProps {
  system: CommunicationSystem;
}

export function CommunicationHub({ system }: CommunicationHubProps) {
  const [activeTab, setActiveTab] = useState('space');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
      case 'operational':
        return 'bg-green-500';
      case 'inactive':
      case 'offline':
        return 'bg-red-500';
      case 'maintenance':
      case 'limited':
        return 'bg-yellow-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getOrbitColor = (orbit: SpaceAsset['orbit']) => {
    switch (orbit) {
      case 'LEO':
        return 'text-blue-500 bg-blue-500/10';
      case 'MEO':
        return 'text-cyan-500 bg-cyan-500/10';
      case 'GEO':
        return 'text-purple-500 bg-purple-500/10';
      case 'HEO':
        return 'text-pink-500 bg-pink-500/10';
    }
  };

  const activeAssets = system.spaceAssets.filter(a => a.status === 'active').length;
  const operationalStations = system.groundStations.filter(s => s.status === 'operational').length;

  return (
    <Card className="w-full h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-2xl flex items-center gap-2">
              <Satellite className="h-6 w-6" />
              Communication Hub
            </CardTitle>
            <CardDescription>
              Space assets and ground station network status
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline" className="border-green-500 text-green-500">
              {activeAssets} Active Assets
            </Badge>
            <Badge variant="outline" className="border-blue-500 text-blue-500">
              {operationalStations} Stations
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="space">Space Assets</TabsTrigger>
            <TabsTrigger value="ground">Ground Stations</TabsTrigger>
            <TabsTrigger value="emergency">Emergency</TabsTrigger>
            <TabsTrigger value="broadcast">Broadcast</TabsTrigger>
          </TabsList>

          <TabsContent value="space" className="space-y-4">
            <ScrollArea className="h-[450px] pr-4">
              <div className="grid gap-3">
                {system.spaceAssets.map((asset) => (
                  <Card key={asset.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${getOrbitColor(asset.orbit)}`}>
                            <Satellite className="h-5 w-5" />
                          </div>
                          <div>
                            <h4 className="font-semibold">{asset.name}</h4>
                            <p className="text-sm text-muted-foreground">ID: {asset.id}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${getStatusColor(asset.status)}`} />
                          <span className="text-sm capitalize">{asset.status}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Orbit Type</p>
                          <Badge className={getOrbitColor(asset.orbit)}>
                            {asset.orbit}
                          </Badge>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Altitude</p>
                          <p className="text-sm font-semibold">{asset.altitude.toLocaleString()} km</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Data Rate</p>
                          <p className="text-sm font-semibold">{asset.dataRate} Mbps</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Last Contact</p>
                          <p className="text-sm font-semibold">
                            {new Date(asset.lastContact).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>

                      <div>
                        <p className="text-xs text-muted-foreground mb-2">Capabilities</p>
                        <div className="flex flex-wrap gap-1">
                          {asset.capabilities.map((cap, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {cap}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="mt-3 pt-3 border-t">
                        <p className="text-xs text-muted-foreground mb-1">Coverage Area</p>
                        <p className="text-xs">
                          Lat: {asset.coverage.lat[0]}° to {asset.coverage.lat[1]}° • 
                          Lng: {asset.coverage.lng[0]}° to {asset.coverage.lng[1]}°
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="ground" className="space-y-4">
            <ScrollArea className="h-[450px] pr-4">
              <div className="grid gap-3">
                {system.groundStations.map((station) => (
                  <Card key={station.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-blue-500/10">
                            <Antenna className="h-5 w-5 text-blue-500" />
                          </div>
                          <div>
                            <h4 className="font-semibold">{station.name}</h4>
                            <p className="text-sm text-muted-foreground">
                              {station.location.lat.toFixed(2)}°, {station.location.lng.toFixed(2)}°
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${getStatusColor(station.status)}`} />
                          <span className="text-sm capitalize">{station.status}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Antenna Size</p>
                          <p className="text-sm font-semibold">{station.antennaSize}m</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Elevation</p>
                          <p className="text-sm font-semibold">{station.location.elevation}m</p>
                        </div>
                      </div>

                      <div className="mt-3">
                        <p className="text-xs text-muted-foreground mb-2">Frequency Bands</p>
                        <div className="flex flex-wrap gap-1">
                          {station.frequency.map((freq, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {freq}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="emergency" className="space-y-4">
            <ScrollArea className="h-[450px] pr-4">
              <div className="grid gap-3">
                {system.emergencyServices.map((service) => (
                  <Card key={service.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-3 mb-4">
                        <div className="p-2 rounded-lg bg-red-500/10">
                          <Phone className="h-5 w-5 text-red-500" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold">{service.name}</h4>
                          <p className="text-sm text-muted-foreground capitalize">{service.type}</p>
                        </div>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Phone:</span>
                          <span className="font-mono">{service.contactInfo.phone}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Email:</span>
                          <span className="font-mono text-xs">{service.contactInfo.email}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Radio:</span>
                          <span className="font-mono">{service.contactInfo.radio}</span>
                        </div>
                      </div>

                      <div className="mt-3 pt-3 border-t">
                        <p className="text-xs text-muted-foreground mb-2">Response Capabilities</p>
                        <div className="flex flex-wrap gap-1">
                          {service.responseCapability.map((cap, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {cap}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="broadcast" className="space-y-4">
            <ScrollArea className="h-[450px] pr-4">
              <div className="grid gap-3">
                {system.publicBroadcast.map((channel) => (
                  <Card key={channel.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-purple-500/10">
                            <Radio className="h-5 w-5 text-purple-500" />
                          </div>
                          <div>
                            <h4 className="font-semibold">{channel.name}</h4>
                            <p className="text-sm text-muted-foreground capitalize">{channel.type}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${getStatusColor(channel.status)}`} />
                          <span className="text-sm capitalize">{channel.status}</span>
                        </div>
                      </div>

                      <div>
                        <p className="text-xs text-muted-foreground mb-2">Coverage Areas</p>
                        <div className="flex flex-wrap gap-1">
                          {channel.coverage.map((area, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              <Globe className="h-3 w-3 mr-1" />
                              {area}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
