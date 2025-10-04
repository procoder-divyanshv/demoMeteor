export interface IntegrationEndpoints {
  nasa: {
    neoWs: string;
    fireball: string;
  };
}

export interface SystemIntegration {
  endpoints: IntegrationEndpoints;
}
