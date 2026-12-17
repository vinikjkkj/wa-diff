__d(
  "WAWebGroupRootKeyNeededNow",
  [
    "WALogger",
    "WAWebGroupRootKeyRecovery",
    "WAWebGroupRootKeyRecoveryTelemetry",
    "WAWebGroupRootKeyServerRefresh",
    "WAWebGroupRootKeyStore",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 6e4,
      c = new Map();
    function d(t, n, a, i) {
      a === void 0 && (a = Date.now());
      var l = t.toString() + ":" + String(n),
        s = c.get(l);
      if (s != null && a - s.startedTs < u) return s.promise;
      var d = { promise: Promise.resolve(), startedTs: a };
      return (
        (d.promise = m(t, n)
          .then(function () {
            return i != null && n != null
              ? o(
                  "WAWebGroupRootKeyRecoveryTelemetry",
                ).startRootKeyRecoveryEpisode(t, n, i, a, !0)
              : void 0;
          })
          .then(function () {
            return o("WAWebGroupRootKeyRecovery").maybeRequestMissingRootKey(
              t,
              "needed_now",
              a,
              n,
            );
          })
          .catch(function (t) {
            (c.get(l) === d && c.delete(l),
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[group-root-key] failed to request a needed key",
                    ])),
                )
                .catching(r("getErrorSafe")(t)));
          })),
        c.set(l, d),
        d.promise
      );
    }
    async function m(e, t) {
      try {
        var n,
          a =
            (n = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e)) ==
            null
              ? void 0
              : n.serverKeyId;
        (a == null || (t != null && t > a)) &&
          (await o("WAWebGroupRootKeyServerRefresh").refreshServerGroupKey(e));
      } catch (e) {
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] failed to read the server keys for a needed key",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    l.requestRootKeyNeededNow = d;
  },
  98,
);
