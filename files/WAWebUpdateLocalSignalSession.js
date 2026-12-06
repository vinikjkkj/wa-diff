__d(
  "WAWebUpdateLocalSignalSession",
  [
    "WALogger",
    "WAWebApiParticipantStore",
    "WAWebBroadcastSenderKeyManager",
    "WAWebChatCollection",
    "WAWebDeleteRetrySessions",
    "WAWebProcessRetryKeyBundle",
    "WAWebSessionScope",
    "WAWebSignal",
    "WAWebUserPrefsStatus",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 2;
    async function d(t, n, a) {
      var i = n.from,
        l = n.keyBundle,
        u = n.offline,
        d = n.originalMsgId,
        f = n.participant,
        g = n.regId,
        h = n.retryCount,
        y = f || i,
        C = a != null ? a : o("WAWebSessionScope").SessionScope.DEFAULT;
      if (
        (o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "updateLocalSignalSession: retryCount: ",
              ", offline: ",
              ", has keyBundle: ",
              "",
            ])),
          h,
          u.toString(),
          (!!l).toString(),
        ),
        t.isGroup())
      ) {
        var b = o("WAWebChatCollection").ChatCollection.get(t);
        b && y && o("WAWebApiParticipantStore").markForgetSenderKey(b.id, [y]);
      }
      (t.isStatus() &&
        y &&
        (await o("WAWebUserPrefsStatus").markForgetStatusSenderKey([y])),
        t.isBroadcastList() &&
          y &&
          o("WAWebBroadcastSenderKeyManager").markForgetBroadcastSenderKey(
            o("WAWebWidFactory").createDeviceWidFromWidOrThrow(y),
            t.toString(),
          ));
      var v = o("WAWebWidFactory").asUserWidOrThrow(y),
        S = await o("WAWebSignal").Session.getRemoteRegId(y, C);
      if (o("WAWebUserUtils").isMeAccount(v) && S !== g)
        throw r("err")(
          "updateLocalSignalSession: detect registration Id change remote: " +
            g +
            ", local: " +
            String(S) +
            " for peer device",
        );
      var R = t.isUser() && !o("WAWebUserUtils").isMeAccount(v),
        L = m(y, h),
        E = await p(y, d, C, L),
        k = E.allowPendingPreKeyReuse,
        I = E.sessionCleared,
        T = await o("WAWebProcessRetryKeyBundle").processKeyBundle({
          allowPendingPreKeyReuse: k,
          allowPqPendingPreKeyReuse: h <= c,
          is1on1: R,
          keyBundle: l,
          offline: u,
          remoteRegId: g,
          requester: y,
          savedRegId: S,
          sessionScope: C,
        });
      if (
        (T ||
          (S != null &&
            S !== g &&
            (o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "updateLocalSignalSession: delete session because reg does not match, saved: ",
                  ", received: ",
                  "",
                ])),
              S,
              g,
            ),
            await o("WAWebDeleteRetrySessions").deleteRetrySessions(y, {
              reason: "registration_mismatch",
            }))),
        h === c)
      )
        return o("WAWebSignal").Session.saveSessionBaseKey(y, d, C);
      if (h > c)
        return _({
          keyProcessed: T,
          originalMsgId: d,
          requester: y,
          reusePendingPreKey: L,
          sessionCleared: I,
          sessionScope: C,
        });
    }
    function m(e, t) {
      return (
        t > c &&
        !e.isBot() &&
        !e.isFbidBot() &&
        !e.isHosted() &&
        o("WAWebProcessRetryKeyBundle").isReusePendingPreKeySessionOnRetryOn()
      );
    }
    async function p(e, t, n, r) {
      if (!r) return { allowPendingPreKeyReuse: !0, sessionCleared: !1 };
      var a = await f(e, t, n, !0);
      if (a) return { allowPendingPreKeyReuse: !1, sessionCleared: !0 };
      var i = await o("WAWebSignal").Session.hasSavedBaseKey(e, t, n);
      return { allowPendingPreKeyReuse: i, sessionCleared: !1 };
    }
    async function _(e) {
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
      await f(r, n, l, !1);
    }
    async function f(e, t, n, r) {
      var a = await (r
        ? o("WAWebSignal").Session.hasSameBaseKey(e, t, n, { useLatest: !0 })
        : o("WAWebSignal").Session.hasSameBaseKey(e, t, n));
      return a
        ? (o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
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
    ((l.RETRY_VALIDATE_OLD_SESSION = c), (l.updateLocalSignalSession = d));
  },
  98,
);
