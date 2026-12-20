/* Build-time configuration. The built-in service address lives here; no UI exposes
   an address or key input. apiKey and model stay empty placeholders in this delivery. */
(function () {
  'use strict';
  window.NOVA = window.NOVA || {};

  window.NOVA_CONFIG = {
    service: {
      label: '内置服务',
      baseURL: 'https://apihub.agnes-ai.com/v1',
      apiKey: '',
      model: ''
    },
    requestTimeoutMs: 30000,
    adTimeoutMs: 12000,
    dailyFree: 10,
    bonusPerAd: 5,
    coinsPerAd: 10,
    coinsPerExchange: 10,
    messagesPerExchange: 5,
    maxConcurrency: 4,
    adPosId: 'nova_quota',
    storageKeys: {
      conversations: 'nova.conversations',
      settings: 'nova.settings',
      memory: 'nova.memory',
      quota: 'nova.quota',
      wallet: 'nova.wallet'
    }
  };
})();
