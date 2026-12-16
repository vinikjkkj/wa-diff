__d(
  "WAWebUpdateLocalSignalSession",
  [
    "WAJids",
    "WALogger",
    "WAWebApiParticipantStore",
    "WAWebBroadcastSenderKeyManager",
    "WAWebChatCollection",
    "WAWebDeleteRetrySessions",
    "WAWebIdentityChangeApiWorkerCompatible",
    "WAWebProcessRetryKeyBundle",
    "WAWebSenderKeyRotationGating",
    "WAWebSessionScope",
    "WAWebSignal",
    "WAWebSignalCommonUtils",
    "WAWebSignalProtocolStore",
    "WAWebUserPrefsStatus",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "err",
    "getErrorSafe",
    "isStringNullOrEmpty",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = 2;
    async function p(t, n, a) {
      var i = n.from,
        l = n.keyBundle,
        c = n.offline,
        d = n.originalMsgId,
        p = n.participant,
        h = n.regId,
        C = n.retryCount,
        v = p || i,
        S = a != null ? a : o("WAWebSessionScope").SessionScope.DEFAULT;
      if (
        (o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "updateLocalSignalSession: retryCount: ",
              ", offline: ",
              ", has keyBundle: ",
              "",
            ])),
          C,
          c.toString(),
          (!!l).toString(),
        ),
        t.isGroup())
      ) {
        var R = o("WAWebChatCollection").ChatCollection.get(t);
        R && v && o("WAWebApiParticipantStore").markForgetSenderKey(R.id, [v]);
      }
      (t.isStatus() &&
        v &&
        (await o("WAWebUserPrefsStatus").markForgetStatusSenderKey([v])),
        t.isBroadcastList() &&
          v &&
          o("WAWebBroadcastSenderKeyManager").markForgetBroadcastSenderKey(
            o("WAWebWidFactory").createDeviceWidFromWidOrThrow(v),
            t.toString(),
          ));
      var L = o("WAWebWidFactory").asUserWidOrThrow(v),
        E = await o("WAWebSignal").Session.getRemoteRegId(v, S);
      if (o("WAWebUserUtils").isMeAccount(L) && E !== h)
        throw r("err")(
          "updateLocalSignalSession: detect registration Id change remote: " +
            h +
            ", local: " +
            String(E) +
            " for peer device",
        );
      var k = t.isUser() && !o("WAWebUserUtils").isMeAccount(L),
        I = _(v, C),
        T = await f(v, d, S, I),
        D = T.allowPendingPreKeyReuse,
        x = T.sessionCleared,
        $ = await y(v, c && E !== h),
        P = await o("WAWebProcessRetryKeyBundle").processKeyBundle({
          allowPendingPreKeyReuse: D,
          allowPqPendingPreKeyReuse: C <= m,
          is1on1: k,
          keyBundle: l,
          offline: c,
          remoteRegId: h,
          requester: v,
          savedRegId: E,
          sessionScope: S,
        });
      if (
        !P &&
        (E != null &&
          E !== h &&
          (o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "updateLocalSignalSession: delete session because reg does not match, saved: ",
                ", received: ",
                "",
              ])),
            E,
            h,
          ),
          await o("WAWebDeleteRetrySessions").deleteRetrySessions(v, {
            reason: "registration_mismatch",
          })),
        $ != null)
      )
        try {
          await b(v, $);
        } catch (e) {
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "updateLocalSignalSession: sender key holder update failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("sender-key-holder-update-failed");
        }
      if (C === m) return o("WAWebSignal").Session.saveSessionBaseKey(v, d, S);
      if (C > m)
        return g({
          keyProcessed: P,
          originalMsgId: d,
          requester: v,
          reusePendingPreKey: I,
          sessionCleared: x,
          sessionScope: S,
        });
    }
    function _(e, t) {
      return (
        t > m &&
        !e.isBot() &&
        !e.isFbidBot() &&
        !e.isHosted() &&
        o("WAWebProcessRetryKeyBundle").isReusePendingPreKeySessionOnRetryOn()
      );
    }
    async function f(e, t, n, r) {
      if (!r) return { allowPendingPreKeyReuse: !0, sessionCleared: !1 };
      var a = await h(e, t, n, !0);
      if (a) return { allowPendingPreKeyReuse: !1, sessionCleared: !0 };
      var i = await o("WAWebSignal").Session.hasSavedBaseKey(e, t, n);
      return { allowPendingPreKeyReuse: i, sessionCleared: !1 };
    }
    async function g(e) {
      var t = e.keyProcessed,
        n = e.originalMsgId,
        r = e.requester,
        a = e.reusePendingPreKey,
        i = e.sessionCleared,
        l = e.sessionScope;
      if (a) {
        (t || !i) &&
          (await o("WAWebSignal").Session.saveSessionBaseKey(r, n, l, {
            overwrite: !0,
          }));
        return;
      }
      await h(r, n, l, !1);
    }
    async function h(e, t, n, r) {
      var a = await (r
        ? o("WAWebSignal").Session.hasSameBaseKey(e, t, n, { useLatest: !0 })
        : o("WAWebSignal").Session.hasSameBaseKey(e, t, n));
      return a
        ? (o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "updateLocalSignalSession: delete local session due to same base key",
              ])),
          ),
          await o("WAWebDeleteRetrySessions").deleteRetrySessions(e, {
            reason: "unchanged_base_key",
            sessionScope: n,
          }),
          !0)
        : !1;
    }
    async function y(e, t) {
      var n;
      if (
        !t ||
        ((n = e.device) != null ? n : o("WAJids").DEFAULT_DEVICE_ID) !==
          o("WAJids").DEFAULT_DEVICE_ID ||
        o("WAWebProcessRetryKeyBundle").isKeepIdentityOnRetryResetOn() ||
        !o(
          "WAWebSenderKeyRotationGating",
        ).isSenderKeyIdentityChangeRotationEnabled()
      )
        return null;
      try {
        var a = await C(e);
        return r("isStringNullOrEmpty")(a) ? null : a;
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "updateLocalSignalSession: identity pre-read failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("sender-key-identity-preread-failed"),
          null
        );
      }
    }
    function C(e) {
      return o("WAWebSignalProtocolStore")
        .getSignalProtocolStore()
        .loadIdentityKey(
          o("WAWebSignalCommonUtils").createSignalAddress(e).toString(),
        );
    }
    async function b(e, t) {
      (await C(e)) !== t &&
        (await o(
          "WAWebIdentityChangeApiWorkerCompatible",
        ).clearDeviceRecordForIdentityChange({
          wid: o("WAWebWidFactory").asUserWidOrThrow(e),
          fromRetry: !0,
        }));
    }
    ((l.RETRY_VALIDATE_OLD_SESSION = m), (l.updateLocalSignalSession = p));
  },
  98,
);
