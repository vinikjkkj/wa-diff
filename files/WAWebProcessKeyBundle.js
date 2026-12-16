__d(
  "WAWebProcessKeyBundle",
  [
    "WAJids",
    "WALogger",
    "WAWebSignal",
    "WAWebSignalCommonUtils",
    "WAWebSignalProtocolStore",
    "WAWebUserUtils",
    "cr:510",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["aeaEvidence"],
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f;
    function g(e) {
      var t = 0,
        n = [],
        a = [];
      for (var i of e)
        (i.wid.device != null && i.wid.device !== o("WAJids").DEFAULT_DEVICE_ID
          ? a.push(i)
          : n.push(i),
          !i.key && !i.wid.isBot() && t++);
      if (n.length === 0 && a.length === 0)
        throw r("err")("establishE2ESession: no keys in the response");
      return { primaryBundle: n, companionBundle: a, depletedPrekeyCount: t };
    }
    async function h(e) {
      try {
        var t = e.map(function (e) {
          return o("WAWebSignalCommonUtils")
            .createSignalAddress(e.wid)
            .toString();
        });
        (await o("WAWebSignalProtocolStore")
          .getPersistSignalProtocolStore()
          .bulkLoadIdentityKey(t),
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "establishE2ESession: warmed up identity cache: ",
                " records",
              ])),
            t.length,
          ));
      } catch (e) {
        o("WALogger").WARN(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "establishE2ESession: failed to warm up identity cache: ",
              "",
            ])),
          e,
        );
      }
    }
    async function y(t, r, a, i) {
      var l = 0,
        s = !1,
        u = [],
        p = g(t),
        _ = p.companionBundle,
        f = p.depletedPrekeyCount,
        y = p.primaryBundle;
      await h([].concat(y, _));
      var v = new Set(),
        R = await b(y, v),
        L = function (n, u) {
          var t = n.aeaEvidence,
            d = babelHelpers.objectWithoutPropertiesLoose(n, e);
          return o("WAWebSignal")
            .Session.createSignalSession(d, r, i)
            .then(async function () {
              (l++, (await S(u, a)) && (s = !0));
            })
            .catch(function (e) {
              o("WALogger")
                .WARN(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "createSignalSession: failed for device ",
                      " with error ",
                      "",
                    ])),
                  n.wid,
                  String(e),
                )
                .sendLogs("createSignalSession-fail");
            });
        };
      return (
        await Promise.all(
          y.map(async function (e, t) {
            var i =
              (a == null ? void 0 : a.isMonitoredSend) === !0 &&
              o("WAWebUserUtils").isMeAccount(e.wid);
            if (
              v.has(t) &&
              a != null &&
              a.isMonitoredSend !== !1 &&
              !i &&
              n("cr:510") != null &&
              (await n("cr:510").isAeaEnforcedForUnevaluatedKeyResponse(
                e.wid,
                a,
              ))
            )
              return (
                o("WALogger").LOG(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "[aea] no session for ",
                      ": its key response couldn't be evaluated",
                    ])),
                  e.wid.toLogString(),
                ),
                u.push(e.wid),
                null
              );
            var l = R[t];
            return (n("cr:510") == null
              ? void 0
              : n("cr:510").shouldRejectAeaKeyResponse(l, a)) === !0
              ? (o("WALogger").LOG(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose([
                      "[aea] rejected key response for ",
                      "",
                    ])),
                  e.wid.toLogString(),
                ),
                (s = !0),
                a != null &&
                  a.isMonitoredSend !== !1 &&
                  !i &&
                  !(await C(e.wid, r)) &&
                  u.push(e.wid),
                null)
              : L(e, l);
          }),
        ),
        await Promise.all(
          _.map(function (e) {
            return L(e, null);
          }),
        ),
        {
          depletedPrekeyCount: f,
          processedPrekeyCount: l,
          hasResolvedAeaPrimary: s,
          aeaSkippedPrimaries: u,
        }
      );
    }
    async function C(e, t) {
      try {
        var n = await o("WAWebSignal").Session.hasSignalSessions([e], t),
          a = n[0];
        return a === !0;
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] failed to read the session of ",
                  "",
                ])),
              e.toLogString(),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("aea-primary-session-read-fail"),
          !1
        );
      }
    }
    async function b(e, t) {
      return Promise.all(
        e.map(async function (e, a) {
          if (n("cr:510") == null) return null;
          try {
            return await n("cr:510").prepareAeaKeyResponse(e);
          } catch (e) {
            return (
              o("WALogger")
                .WARN(
                  _ ||
                    (_ = babelHelpers.taggedTemplateLiteralLoose([
                      "[aea] failed to evaluate key response",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("aea-key-response-prepare-fail"),
              t == null || t.add(a),
              null
            );
          }
        }),
      );
    }
    function v(e) {
      var t;
      return (t =
        n("cr:510") == null
          ? void 0
          : n("cr:510").tryCommitInitialE2eeKeyResponse(e)) != null
        ? t
        : Promise.resolve("not_stored");
    }
    async function S(e, t) {
      if (e == null || n("cr:510") == null) return !1;
      try {
        return await n("cr:510").commitAeaKeyResponse(e, t);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] failed to store key response result",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("aea-key-response-commit-fail"),
          !1
        );
      }
    }
    ((l.processKeyBundles = y),
      (l.prepareAeaKeyResponses = b),
      (l.tryCommitInitialE2eeKeyResponse = v),
      (l.commitAeaKeyResponse = S));
  },
  98,
);
