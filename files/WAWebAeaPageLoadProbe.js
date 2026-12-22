__d(
  "WAWebAeaPageLoadProbe",
  [
    "WAWebAeaAccountCategory",
    "WAWebAeaAdvState",
    "WAWebAeaBusinessAccountType",
    "WAWebAeaConsumerBackfillStatus",
    "WAWebAeaGossipMonitor",
    "WAWebAeaHistorySync",
    "WAWebAeaIdentityChangeBaseline",
    "WAWebAeaKeyResponseMonitor",
    "WAWebAeaKeyResponseRules",
    "WAWebAeaModuleLoadObserver",
    "WAWebAeaOfflineResumeTiming",
    "WAWebAeaSendReconciler",
    "WAWebAeaStallActivity",
    "WAWebAeaThreadStateStore",
    "WAWebRuntimeEnvironmentUtils",
    "WAWebUserPrefsHasLoggedIn",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e = {
      AccountCategory: function () {
        return o("WAWebAeaAccountCategory").getAeaAccountCategory;
      },
      AdvState: function () {
        return o("WAWebAeaAdvState").observeAeaAdvStates;
      },
      BusinessAccountType: function () {
        return o("WAWebAeaBusinessAccountType").observeAeaBusinessAccountTypes;
      },
      ConsumerBackfillStatus: function () {
        return o("WAWebAeaConsumerBackfillStatus")
          .reportAeaConsumerBackfillStatus;
      },
      GossipMonitor: function () {
        return o("WAWebAeaGossipMonitor").monitorAeaMessageGossip;
      },
      HistorySync: function () {
        return o("WAWebAeaHistorySync").applyAeaHistoryChatTypes;
      },
      IdentityChangeBaseline: function () {
        return o("WAWebAeaIdentityChangeBaseline")
          .saveAeaIdentityChangeBaseline;
      },
      KeyResponseMonitor: function () {
        return o("WAWebAeaKeyResponseMonitor").prepareAeaKeyResponse;
      },
      KeyResponseRules: function () {
        return o("WAWebAeaKeyResponseRules").parseAeaEvidenceFromPrekey;
      },
      OfflineResumeTiming: function () {
        return o("WAWebAeaOfflineResumeTiming").startAeaOfflineTimer;
      },
      SendReconciler: function () {
        return o("WAWebAeaSendReconciler").captureAeaSendBaseline;
      },
      StallActivity: function () {
        return o("WAWebAeaStallActivity").startAeaStallActivityCounters;
      },
      ThreadStateStore: function () {
        return o("WAWebAeaThreadStateStore").readAeaThreadState;
      },
    };
    function s() {
      !o("WAWebRuntimeEnvironmentUtils").isWorker() &&
        !r("gkx")("10314") &&
        o("WAWebUserPrefsHasLoggedIn").hasLoggedInLightweight() &&
        o("WAWebAeaModuleLoadObserver").registerAeaPageLoaders(e);
    }
    l.startAeaPageLoadProbe = s;
  },
  98,
);
