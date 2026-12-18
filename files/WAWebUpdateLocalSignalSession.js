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
    async function p(t, n, a, i) {
      i === void 0 && (i = !1);
      var l = n.from,
        c = n.keyBundle,
        d = n.offline,
        p = n.originalMsgId,
        h = n.participant,
        C = n.regId,
        v = n.retryCount,
        S = h || l,
        R = a != null ? a : o("WAWebSessionScope").SessionScope.DEFAULT;
      if (
        (o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "updateLocalSignalSession: retryCount: ",
              ", offline: ",
              ", has keyBundle: ",
              "",
            ])),
          v,
          d.toString(),
          (!!c).toString(),
        ),
        t.isGroup() && !i)
      ) {
        var L = o("WAWebChatCollection").ChatCollection.get(t);
        L && S && o("WAWebApiParticipantStore").markForgetSenderKey(L.id, [S]);
      }
      (t.isStatus() &&
        S &&
        (await o("WAWebUserPrefsStatus").markForgetStatusSenderKey([S])),
        t.isBroadcastList() &&
          S &&
          (await o(
            "WAWebBroadcastSenderKeyManager",
          ).forgetBroadcastSenderKeyOnRetry(
            o("WAWebWidFactory").createDeviceWidFromWidOrThrow(S),
            t.toString(),
          )));
      var E = o("WAWebWidFactory").asUserWidOrThrow(S),
        k = await o("WAWebSignal").Session.getRemoteRegId(S, R);
      if (o("WAWebUserUtils").isMeAccount(E) && k !== C)
        throw r("err")(
          "updateLocalSignalSession: detect registration Id change remote: " +
            C +
            ", local: " +
            String(k) +
            " for peer device",
        );
      var I = t.isUser() && !o("WAWebUserUtils").isMeAccount(E),
        T = _(S, v),
        D = await f(S, p, R, T),
        x = D.allowPendingPreKeyReuse,
        $ = D.sessionCleared,
        P = await y(S, d && k !== C),
        N = await o("WAWebProcessRetryKeyBundle").processKeyBundle({
          allowPendingPreKeyReuse: x,
          allowPqPendingPreKeyReuse: v <= m,
          is1on1: I,
          keyBundle: c,
          offline: d,
          remoteRegId: C,
          requester: S,
          savedRegId: k,
          sessionScope: R,
        });
      if (
        !N &&
        (k != null &&
          k !== C &&
          (o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "updateLocalSignalSession: delete session because reg does not match, saved: ",
                ", received: ",
                "",
              ])),
            k,
            C,
          ),
          await o("WAWebDeleteRetrySessions").deleteRetrySessions(S, {
            reason: "registration_mismatch",
          })),
        P != null)
      )
        try {
          await b(S, P);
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
      if (v === m) return o("WAWebSignal").Session.saveSessionBaseKey(S, p, R);
      if (v > m)
        return g({
          keyProcessed: N,
          originalMsgId: p,
          requester: S,
          reusePendingPreKey: T,
          sessionCleared: $,
          sessionScope: R,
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
