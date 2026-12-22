__d(
  "WAWebOfflineResumePrimarySnapshotRequest",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WATimeUtils",
    "WAWebApiPeerMessageStore",
    "WAWebMsgKey",
    "WAWebOfflineResumePrimarySnapshotGating",
    "WAWebPrimaryDeviceCapabilities",
    "WAWebProtobufsE2E.pb",
    "WAWebRcodRequestLimits",
    "WAWebSendNonMessageDataRequest",
    "WAWebUserPrefsIndexedDBStorage",
    "WAWebUserPrefsKeys",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = 10 * o("WATimeUtils").MINUTE_MILLISECONDS,
      p = null;
    function _(e) {
      return (p != null || (p = f(e)), p);
    }
    async function f(t) {
      try {
        if (
          !o(
            "WAWebOfflineResumePrimarySnapshotGating",
          ).isOfflineResumePrimarySnapshotEnabled() ||
          !(await y())
        )
          return;
        var n = await r("JSResourceForInteraction")("WAWebRcodResumeRecovery")
            .__setRef("WAWebOfflineResumePrimarySnapshotRequest")
            .load(),
          a = n.recoverRcodResumeOnStartup;
        await a(t);
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[offline-resume][rcod] could not load saved reply recovery",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("rcod-recovery-load-failed");
      }
    }
    function g(e, t) {
      return (
        (p = (p != null ? p : Promise.resolve()).then(function () {
          return h(e, t);
        })),
        p
      );
    }
    async function h(e, t) {
      try {
        if (
          o(
            "WAWebOfflineResumePrimarySnapshotGating",
          ).isOfflineResumePrimarySnapshotEnabled() &&
          (await y())
        ) {
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[offline-resume][rcod] not requesting while a saved reply is active",
              ])),
          );
          return;
        }
        var n = o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
          o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.LAST_RCOD_REQUEST,
        );
        if (await C(n)) {
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[offline-resume][rcod] not requesting: the last request is recent or not delivered",
              ])),
          );
          return;
        }
        if (!(await b())) {
          o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[offline-resume][primary-snapshot] primary does not support the request",
              ])),
          );
          return;
        }
        await v(n, e, t);
      } catch (e) {
        o("WALogger")
          .WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[offline-resume][rcod] request failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("rcod-request-failed");
      }
    }
    async function y() {
      var e = await r("JSResourceForInteraction")("WAWebRcodResumeStore")
        .__setRef("WAWebOfflineResumePrimarySnapshotRequest")
        .load();
      return e.hasActiveRcodResume();
    }
    async function C(e) {
      if (e == null) return !1;
      var t = o("WATimeUtils").unixTimeMs() - e.sentTs;
      if (t >= o("WAWebRcodRequestLimits").OFFLINE_RETENTION_MS) return !1;
      var n = t >= 0 && t < m;
      return n || o("WAWebApiPeerMessageStore").hasPeerMessage(e.msgId);
    }
    async function b() {
      var e,
        t = await o(
          "WAWebPrimaryDeviceCapabilities",
        ).getPrimaryDeviceCapabilities();
      return (
        (t == null || (e = t.recentConversationsOnDemand) == null
          ? void 0
          : e.supported) === !0
      );
    }
    async function v(e, t, n) {
      var a = await r("WAWebMsgKey").newId();
      await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
        o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.LAST_RCOD_REQUEST,
        { msgId: a, sentTs: o("WATimeUtils").unixTimeMs() },
      );
      var i = !1;
      try {
        await o("WAWebSendNonMessageDataRequest").sendPeerDataOperationRequest(
          o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
            .RECENT_CONVERSATIONS_ON_DEMAND_REQUEST,
          {
            conversationCount: o("WAWebRcodRequestLimits").CONVERSATION_COUNT,
            messagesPerConversation: o("WAWebRcodRequestLimits")
              .MESSAGES_PER_CONVERSATION,
          },
          {
            msgId: a,
            dispatch: {
              socket: n,
              waitForSessionCheckpoint: !0,
              onBeforeSend: function () {
                var e = t(a);
                return ((i = e != null), e);
              },
              onNotSent: function () {
                i = !1;
              },
            },
            sendBeforeOfflineDeliveryEnd: !0,
          },
        );
      } finally {
        i || (await S(e));
      }
    }
    function S(e) {
      return e == null
        ? o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.remove(
            o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.LAST_RCOD_REQUEST,
          )
        : o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
            o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.LAST_RCOD_REQUEST,
            e,
          );
    }
    ((l.recoverRcodResumeOnFirstLogin = _),
      (l.maybeRequestPrimarySnapshot = g));
  },
  98,
);
