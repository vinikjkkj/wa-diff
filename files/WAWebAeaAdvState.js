__d(
  "WAWebAeaAdvState",
  [
    "WALogger",
    "WAWebAeaAccountState",
    "WAWebAeaAccountStateStore",
    "WAWebAeaAdvCacheGrowth",
    "WAWebAeaRollout",
    "WAWebAeaStallActivity",
    "WAWebAeaTelemetry",
    "WAWebAeaThreadStateStore",
    "WAWebApiDeviceList",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebLidMigrationUtils",
    "WAWebODS",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c;
    function d(e) {
      return e.deletedChangedToHost === !0
        ? o("WAWebAeaAccountState").AeaAccountState.HYBRID_E2EE
        : e.deleted
          ? null
          : o("WAWebAeaAccountState").aeaAccountStateFromAdv(e.advAccountType);
    }
    async function m(e) {
      if (e.isBot()) return null;
      var t = o("WAWebLidMigrationUtils").toUserLidOrThrow(e),
        n = o("WAWebLidMigrationUtils").toPn(t),
        r = await Promise.all(
          (n == null ? [t] : [t, n]).map(function (e) {
            return o("WAWebApiDeviceList").getDeviceRecord(e);
          }),
        ),
        a = r.map(function (e) {
          return e == null ? null : d(e);
        });
      return a.includes(o("WAWebAeaAccountState").AeaAccountState.NON_E2EE)
        ? o("WAWebAeaAccountState").AeaAccountState.NON_E2EE
        : a.includes(o("WAWebAeaAccountState").AeaAccountState.HYBRID_E2EE)
          ? o("WAWebAeaAccountState").AeaAccountState.HYBRID_E2EE
          : r.some(function (e) {
                return e != null && !e.deleted;
              })
            ? o("WAWebAeaAccountState").AeaAccountState.E2EE
            : null;
    }
    async function p(e, t) {
      var n = self.performance.now(),
        r = o("WAWebEventsWaitForOfflineDeliveryEnd").isOfflineDeliveryEnd();
      o("WAWebAeaStallActivity").markAeaStallActivity("adv");
      var a;
      try {
        a = await _(e);
      } finally {
        o("WAWebAeaStallActivity").markAeaStallActivity("adv");
      }
      var i = self.performance.now() - n;
      (S(e.length, t, r, a), R(y, b, i));
    }
    async function _(t) {
      var n = t.map(function (e) {
          var t = e.advAccountType,
            n = e.user;
          return {
            user: n,
            advState: o("WAWebAeaAccountState").aeaAccountStateFromAdv(t),
          };
        }),
        a = null;
      try {
        a = await E(n, o("WAWebAeaAdvCacheGrowth").startAeaAdvCacheGrowth());
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[aea] failed to report ADV observations",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("aea-adv-observations-report-fail");
      }
      if (!o("WAWebAeaRollout").isAeaMonitoringEnabled()) return a;
      try {
        await Promise.all(
          k(n).map(function (e, t) {
            var n = e.advState,
              r = e.user;
            return (
              o("WAWebAeaStallActivity").markAeaFanout("advFanout", t),
              o(
                "WAWebAeaThreadStateStore",
              ).updateAeaThreadStateFromUnsignedSource(r, n)
            );
          }),
        );
      } catch (e) {
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[aea] failed to record ADV thread states",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("aea-adv-thread-state-fail");
      }
      return a;
    }
    var f = [
        function () {
          return r("WAWebODS").incr("web.aea.adv_observe.batch.1");
        },
        function () {
          return r("WAWebODS").incr("web.aea.adv_observe.batch.2_5");
        },
        function () {
          return r("WAWebODS").incr("web.aea.adv_observe.batch.6_20");
        },
        function () {
          return r("WAWebODS").incr("web.aea.adv_observe.batch.21_100");
        },
        function () {
          return r("WAWebODS").incr("web.aea.adv_observe.batch.gt100");
        },
      ],
      g = [
        function () {
          return r("WAWebODS").incr("web.aea.adv_observe.read_ms.lt10.online");
        },
        function () {
          return r("WAWebODS").incr("web.aea.adv_observe.read_ms.10_50.online");
        },
        function () {
          return r("WAWebODS").incr(
            "web.aea.adv_observe.read_ms.50_200.online",
          );
        },
        function () {
          return r("WAWebODS").incr(
            "web.aea.adv_observe.read_ms.200_1000.online",
          );
        },
        function () {
          return r("WAWebODS").incr(
            "web.aea.adv_observe.read_ms.ge1000.online",
          );
        },
      ],
      h = [
        function () {
          return r("WAWebODS").incr("web.aea.adv_observe.read_ms.lt10.offline");
        },
        function () {
          return r("WAWebODS").incr(
            "web.aea.adv_observe.read_ms.10_50.offline",
          );
        },
        function () {
          return r("WAWebODS").incr(
            "web.aea.adv_observe.read_ms.50_200.offline",
          );
        },
        function () {
          return r("WAWebODS").incr(
            "web.aea.adv_observe.read_ms.200_1000.offline",
          );
        },
        function () {
          return r("WAWebODS").incr(
            "web.aea.adv_observe.read_ms.ge1000.offline",
          );
        },
      ],
      y = [
        function () {
          return r("WAWebODS").incr("web.aea.adv_observe.total_ms.lt10");
        },
        function () {
          return r("WAWebODS").incr("web.aea.adv_observe.total_ms.10_50");
        },
        function () {
          return r("WAWebODS").incr("web.aea.adv_observe.total_ms.50_200");
        },
        function () {
          return r("WAWebODS").incr("web.aea.adv_observe.total_ms.200_1000");
        },
        function () {
          return r("WAWebODS").incr("web.aea.adv_observe.total_ms.ge1000");
        },
      ],
      C = [2, 6, 21, 101],
      b = [10, 50, 200, 1e3],
      v = 50;
    function S(e, t, n, o) {
      if (
        (n
          ? r("WAWebODS").incr("web.aea.adv_observe.call.online")
          : r("WAWebODS").incr("web.aea.adv_observe.call.offline"),
        o != null && R(n ? g : h, b, o),
        e !== 0)
      ) {
        R(f, C, e);
        var a = t === !1;
        (a && r("WAWebODS").incr("web.aea.adv_observe.unchanged_only"),
          !n &&
            (r("WAWebODS").incr(
              "web.aea.adv_observe.nonempty_before_delivery_end",
            ),
            a &&
              (r("WAWebODS").incr(
                "web.aea.adv_observe.unchanged_nonempty_before_end",
              ),
              o != null &&
                o >= v &&
                r("WAWebODS").incr(
                  "web.aea.adv_observe.unchanged_nonempty_before_end_read_ge50ms",
                ))));
      }
    }
    function R(e, t, n) {
      var r = t.findIndex(function (e) {
        return n < e;
      });
      e[r === -1 ? t.length : r]();
    }
    async function L(e) {
      await E([{ user: e, advState: await m(e) }]);
    }
    async function E(e, t) {
      if (e.length === 0) return null;
      var n = self.performance.now(),
        r = await o("WAWebAeaAccountStateStore").readAeaStoredAccounts(
          e.map(function (e) {
            var t = e.user;
            return t;
          }),
          t,
        ),
        a = self.performance.now() - n;
      o("WAWebAeaAdvCacheGrowth").countAeaAdvCacheGrowth(t);
      var i = 0;
      return (
        e.forEach(function (e, t) {
          var n = e.advState,
            a = e.user,
            l = r[t].accountState;
          n == null ||
            l === o("WAWebAeaAccountState").AeaAccountState.NOT_SET ||
            l === n ||
            (i++,
            o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] ADV conflict account=",
                  " attested_state=",
                  " adv_state=",
                  "",
                ])),
              a.toLogString(),
              l,
              n,
            ),
            o("WAWebAeaTelemetry").reportAeaAdvConflict(n, l));
        }),
        o("WALogger").LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "[aea] ADV comparison observations=",
              " conflicts=",
              "",
            ])),
          String(e.length),
          String(i),
        ),
        a
      );
    }
    function k(e) {
      var t = new Map();
      return (
        e.forEach(function (e) {
          var n = e.advState,
            r = e.user;
          if (n != null) {
            var a = o("WAWebLidMigrationUtils").toUserLid(r);
            if (a != null) {
              var i = t.get(a.toString());
              (i == null || I(n) > I(i.advState)) &&
                t.set(a.toString(), { user: a, advState: n });
            }
          }
        }),
        Array.from(t.values())
      );
    }
    function I(e) {
      return e === o("WAWebAeaAccountState").AeaAccountState.NON_E2EE
        ? 2
        : e === o("WAWebAeaAccountState").AeaAccountState.HYBRID_E2EE
          ? 1
          : 0;
    }
    ((l.aeaStateFromDeviceListRow = d),
      (l.readAeaAdvState = m),
      (l.observeAeaAdvStates = p),
      (l.reportAeaAdvConflictForAccount = L));
  },
  98,
);
