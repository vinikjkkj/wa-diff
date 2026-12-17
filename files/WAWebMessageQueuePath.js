__d(
  "WAWebMessageQueuePath",
  [
    "WAWebBackendEventBus",
    "WAWebSignalProtocolStore",
    "WAWebWamEnumMessageDecryptPhaseType",
  ],
  function (t, n, r, o, a, i, l) {
    var e = new WeakMap();
    function s(t, n, r) {
      (r === void 0 && (r = d()), e.set(t, { path: n, phase: r }));
    }
    function u(t, n) {
      var r = e.get(t);
      r != null && e.set(n, r);
    }
    function c(t) {
      return e.get(t);
    }
    function d() {
      var e = o("WAWebSignalProtocolStore")
        .getPersistSignalProtocolStore()
        .isPersistingIdentityMetadata();
      return o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd
        ? e
          ? o("WAWebWamEnumMessageDecryptPhaseType").MESSAGE_DECRYPT_PHASE_TYPE
              .PERSIST_AFTER_OFFLINE_END
          : o("WAWebWamEnumMessageDecryptPhaseType").MESSAGE_DECRYPT_PHASE_TYPE
              .MEMORY_AFTER_OFFLINE_END
        : e
          ? o("WAWebWamEnumMessageDecryptPhaseType").MESSAGE_DECRYPT_PHASE_TYPE
              .PERSIST_BEFORE_OFFLINE_END
          : o("WAWebWamEnumMessageDecryptPhaseType").MESSAGE_DECRYPT_PHASE_TYPE
              .MEMORY_BEFORE_OFFLINE_END;
    }
    ((l.setMessageQueuePath = s),
      (l.copyMessageReceiveContext = u),
      (l.getMessageReceiveContext = c));
  },
  98,
);
