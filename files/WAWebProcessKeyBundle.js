__d(
  "WAWebProcessKeyBundle",
  [
    "WAJids",
    "WALogger",
    "WAWebAeaModuleLoadObserver",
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
      f,
      g = o("WAWebAeaModuleLoadObserver").lazyAeaModule(
        "KeyResponseMonitor",
        function () {
          return n("cr:510");
        },
      );
    function h(e) {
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
    async function y(e) {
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
    async function C(t, n, r, a) {
      var i = 0,
        l = !1,
        s = [],
        u = h(t),
        p = u.companionBundle,
        _ = u.depletedPrekeyCount,
        f = u.primaryBundle;
      await y([].concat(f, p));
      var C = new Set(),
        S = await v(f, C),
        L = function (s, u) {
          var t = s.aeaEvidence,
            d = babelHelpers.objectWithoutPropertiesLoose(s, e);
          return o("WAWebSignal")
            .Session.createSignalSession(d, n, a)
            .then(async function () {
              (i++, (await R(u, r)) && (l = !0));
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
                  s.wid,
                  String(e),
                )
                .sendLogs("createSignalSession-fail");
            });
        };
      return (
        await Promise.all(
          f.map(async function (e, t) {
            var a = g(),
              i =
                (r == null ? void 0 : r.isMonitoredSend) === !0 &&
                o("WAWebUserUtils").isMeAccount(e.wid);
            if (
              C.has(t) &&
              r != null &&
              r.isMonitoredSend !== !1 &&
              !i &&
              a != null &&
              (await a.isAeaEnforcedForUnevaluatedKeyResponse(e.wid, r))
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
                s.push(e.wid),
                null
              );
            var u = S[t];
            return (a == null ? void 0 : a.shouldRejectAeaKeyResponse(u, r)) ===
              !0
              ? (o("WALogger").LOG(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose([
                      "[aea] rejected key response for ",
                      "",
                    ])),
                  e.wid.toLogString(),
                ),
                (l = !0),
                r != null &&
                  r.isMonitoredSend !== !1 &&
                  !i &&
                  !(await b(e.wid, n)) &&
                  s.push(e.wid),
                null)
              : L(e, u);
          }),
        ),
        await Promise.all(
          p.map(function (e) {
            return L(e, null);
          }),
        ),
        {
          depletedPrekeyCount: _,
          processedPrekeyCount: i,
          hasResolvedAeaPrimary: l,
          aeaSkippedPrimaries: s,
        }
      );
    }
    async function b(e, t) {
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
    async function v(e, t) {
      return Promise.all(
        e.map(async function (e, n) {
          var a = g();
          if (a == null) return null;
          try {
            return await a.prepareAeaKeyResponse(e);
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
              t == null || t.add(n),
              null
            );
          }
        }),
      );
    }
    function S(e) {
      var t, n;
      return (t =
        (n = g()) == null ? void 0 : n.tryCommitInitialE2eeKeyResponse(e)) !=
        null
        ? t
        : Promise.resolve("not_stored");
    }
    async function R(e, t) {
      var n = e && g();
      if (e == null || n == null) return !1;
      try {
        return await n.commitAeaKeyResponse(e, t);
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
    ((l.processKeyBundles = C),
      (l.prepareAeaKeyResponses = v),
      (l.tryCommitInitialE2eeKeyResponse = S),
      (l.commitAeaKeyResponse = R));
  },
  98,
);
