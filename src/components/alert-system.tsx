'use client';

import { useState, useEffect } from 'react';
import { AlertSystem } from '@/types/meteor-madness';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Bell, AlertTriangle, Info, CheckCircle, Send, X } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

interface AlertSystemProps {
  alerts: AlertSystem[];
  onDismiss?: (alertId: string) => void;
  onSendAlert?: (alert: AlertSystem) => void;
}

export function AlertSystemPanel({ alerts, onDismiss, onSendAlert }: AlertSystemProps) {
  const [activeAlerts, setActiveAlerts] = useState<AlertSystem[]>([]);
  const [playSound, setPlaySound] = useState(false);

  useEffect(() => {
    // Filter active alerts (not dismissed)
    const active = alerts.filter(alert => {
      // Check if alert is less than 24 hours old
      const alertAge = Date.now() - new Date(alert.timestamp).getTime();
      return alertAge < 24 * 60 * 60 * 1000;
    });
    setActiveAlerts(active);

    // Play sound for critical alerts
    if (active.some(a => a.priority === 'critical') && playSound) {
      // Would play sound here
    }
  }, [alerts, playSound]);

  const getPriorityIcon = (priority: 'critical' | 'warning' | 'info') => {
    switch (priority) {
      case 'critical':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'warning':
        return <Bell className="h-5 w-5 text-yellow-500" />;
      case 'info':
        return <Info className="h-5 w-5 text-blue-500" />;
    }
  };

  const getPriorityColor = (priority: 'critical' | 'warning' | 'info') => {
    switch (priority) {
      case 'critical':
        return 'bg-red-500/10 border-red-500';
      case 'warning':
        return 'bg-yellow-500/10 border-yellow-500';
      case 'info':
        return 'bg-blue-500/10 border-blue-500';
    }
  };

  const getAlertTypeLabel = (type: AlertSystem['alertType']) => {
    return type.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  const criticalCount = activeAlerts.filter(a => a.priority === 'critical').length;
  const warningCount = activeAlerts.filter(a => a.priority === 'warning').length;

  return (
    <Card className="w-full h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-2xl flex items-center gap-2">
              <Bell className="h-6 w-6" />
              Alert System
            </CardTitle>
            <CardDescription>
              Real-time threat monitoring and notifications
            </CardDescription>
          </div>
          <div className="flex gap-2">
            {criticalCount > 0 && (
              <Badge variant="destructive" className="px-3 py-1">
                {criticalCount} Critical
              </Badge>
            )}
            {warningCount > 0 && (
              <Badge variant="outline" className="px-3 py-1 border-yellow-500 text-yellow-500">
                {warningCount} Warning
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[500px] pr-4">
          <div className="space-y-3">
            {activeAlerts.length === 0 ? (
              <Alert className="bg-green-500/10 border-green-500">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <AlertTitle>All Clear</AlertTitle>
                <AlertDescription>
                  No active threats detected. All systems nominal.
                </AlertDescription>
              </Alert>
            ) : (
              activeAlerts.map((alert) => (
                <Alert
                  key={alert.id}
                  className={`${getPriorityColor(alert.priority)} transition-all hover:shadow-lg`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      {getPriorityIcon(alert.priority)}
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2">
                          <AlertTitle className="text-lg">
                            {getAlertTypeLabel(alert.alertType)}
                          </AlertTitle>
                          <Badge variant="outline" className="text-xs">
                            {alert.priority.toUpperCase()}
                          </Badge>
                        </div>
                        <AlertDescription className="text-sm">
                          {alert.message}
                        </AlertDescription>
                        
                        <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                          <span>
                            {new Date(alert.timestamp).toLocaleString()}
                          </span>
                          <span>•</span>
                          <span>
                            {alert.affectedZones.length} zone(s) affected
                          </span>
                          {alert.actionRequired && (
                            <>
                              <span>•</span>
                              <span className="text-red-500 font-semibold">
                                ACTION REQUIRED
                              </span>
                            </>
                          )}
                        </div>

                        {alert.affectedZones.length > 0 && (
                          <div className="mt-2 p-2 bg-background/50 rounded text-xs">
                            <p className="font-semibold mb-1">Affected Zones:</p>
                            {alert.affectedZones.slice(0, 3).map((zone, idx) => (
                              <div key={idx} className="flex justify-between">
                                <span>
                                  {zone.coordinates.lat.toFixed(2)}°, {zone.coordinates.lng.toFixed(2)}°
                                </span>
                                <Badge variant="outline" className="text-xs">
                                  {zone.riskLevel}
                                </Badge>
                              </div>
                            ))}
                            {alert.affectedZones.length > 3 && (
                              <p className="text-muted-foreground mt-1">
                                +{alert.affectedZones.length - 3} more
                              </p>
                            )}
                          </div>
                        )}

                        {alert.smsAlert && (
                          <div className="flex items-center gap-2 text-xs">
                            <Send className="h-3 w-3" />
                            <span>
                              SMS: {alert.smsAlert.deliveryStatus}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      {onSendAlert && alert.actionRequired && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => onSendAlert(alert)}
                          className="h-8 px-2"
                        >
                          <Send className="h-3 w-3" />
                        </Button>
                      )}
                      {onDismiss && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => onDismiss(alert.id)}
                          className="h-8 px-2"
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      )}
                    </div>
                  </div>
                </Alert>
              ))
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
