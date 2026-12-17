__d(
  "WAWebProcessGroupRootKeyProtocolMsg",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebGroupRootKeyFeatures",
    "WAWebGroupRootKeyIngest",
    "WAWebGroupRootKeyJoinTelemetry",
    "WAWebGroupRootKeyRecovery",
    "WAWebGroupRootKeyRecoveryTelemetry",
    "WAWebGroupRootKeyStore",
    "WAWebGroupRootKeyTelemetry",
    "WAWebParseGroupRootKeyProtocolMsg",
    "WAWebProtobufsE2E.pb",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 6e5;
    async function u(t) {
      var n = await o("WAWebGroupRootKeyFeatures").handleFeatureProtocolMsg(t);
      if (n != null) return n;
      var r = t.author,
        a = t.groupWid,
        i = t.isOffline,
        l = t.msg,
        s = t.receivedAtMs,
        u = t.sentAtMs,
        d =
          l.protocolMessage == null
            ? l.groupRootKeyShare != null
            : l.protocolMessage.type ===
              o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
                .GROUP_ROOT_KEY_SHARE,
        m = o("WAWebParseGroupRootKeyProtocolMsg").parseGroupRootKeyProtocolMsg(
          l,
          d
            ? await o("WAWebGroupRootKeyRecovery").getOutstandingPastKeyIds(a)
            : void 0,
        );
      if (m == null) return "processed";
      if (m.type === "share")
        return m.entries.length === 0
          ? (o("WALogger").WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] dropped a root key share without a valid key",
                ])),
            ),
            o("WAWebGroupRootKeyTelemetry").logInvalidShare(a, r),
            "processed")
          : c(a, r, m.entries, u);
      if (m.type === "request") {
        var p = await o("WAWebGroupRootKeyRecovery").respondToRootKeyRequest({
          groupWid: a,
          isOffline: i,
          keyId: m.keyId,
          receivedAtMs: s,
          requester: r,
          sentAtMs: u,
        });
        return p ? "retry_later" : "processed";
      }
      return "processed";
    }
    async function c(e, t, n, r) {
      var a,
        i = o("WAWebGroupRootKeyTelemetry").startTimer(),
        l = await o("WAWebGroupRootKeyIngest").ingestGroupRootKeys({
          entries: n,
          groupWid: e,
          sender: t,
          sentAtMs: r,
        });
      if (l.retryLater) return "retry_later";
      var s = (a = l.currentKeyId) != null ? a : l.rejectedCurrentKeyId;
      if (s == null && l.missingCurrentEntry !== !0) return "processed";
      var u = l.currentKeyId != null,
        c =
          l.alreadyCurrent || s == null
            ? null
            : d(
                e,
                await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e),
                s,
              );
      return (
        o("WAWebGroupRootKeyTelemetry").logShareReceive({
          failed: l.missingCurrentEntry,
          groupWid: e,
          isDuplicate: l.alreadyCurrent,
          reason: c,
          sender: t,
          startMs: i,
          stored: u,
        }),
        "processed"
      );
    }
    function d(e, t, n) {
      var r = m(e, t, n);
      return r ===
        o("WAWebGroupRootKeyJoinTelemetry").isAwaitingJoinShare(t, Date.now())
        ? null
        : r
          ? "recovery_request"
          : "group_join";
    }
    function m(e, t, n) {
      var r;
      return o("WAWebGroupRootKeyRecoveryTelemetry").hasRootKeyRequestInFlight(
        e,
        n,
      )
        ? !0
        : (t == null ? void 0 : t.lastRecoveryRequestKeyId) === n &&
            o("WATimeUtils").unixTimeMs() -
              ((r = t == null ? void 0 : t.lastRecoveryRequestTs) != null
                ? r
                : 0) <
              s;
    }
    l.processGroupRootKeyProtocolMsg = u;
  },
  98,
);
