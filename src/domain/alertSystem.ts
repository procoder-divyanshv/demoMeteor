export interface AlertMessage {
  priority: 'critical' | 'warning' | 'info';
  recipients: string[];
  message: string;
}

export interface AlertSystem {
  smsAlert: AlertMessage;
  emailAlert?: AlertMessage;
  pushAlert?: AlertMessage;
}

export type TriggeredAlert = AlertMessage & {
  id: string;
  triggeredAt: string;
  channel: 'sms' | 'email' | 'push';
};
