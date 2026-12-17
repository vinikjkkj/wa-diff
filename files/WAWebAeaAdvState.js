__d(
  "WAWebAeaAdvState",
  [
    "WALogger",
    "WAWebAeaAccountState",
    "WAWebAeaAccountStateStore",
    "WAWebAeaRollout",
    "WAWebAeaTelemetry",
    "WAWebAeaThreadStateStore",
    "WAWebApiDeviceList",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebLidMigrationUtils",
    "WAWebODS",
    "WAWebUserPrefsMeUser",
    "getErrorSafe",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d;
    function m(e) {
      return e.deletedChangedToHost === !0
        ? o("WAWebAeaAccountState").AeaAccountState.HYBRID_E2EE
        : e.deleted
          ? null
          : o("WAWebAeaAccountState").aeaAccountStateFromAdv(e.advAccountType);
    }
    async function p(e) {
      if (e.isBot()) return null;
      var t = o("WAWebLidMigrationUtils").toUserLidOrThrow(e),
        n = o("WAWebLidMigrationUtils").toPn(t),
        r = await Promise.all(
          (n == null ? [t] : [t, n]).map(function (e) {
            return o("WAWebApiDeviceList").getDeviceRecord(e);
          }),
        ),
        a = r.map(function (e) {
          return e == null ? null : m(e);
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
    async function _(e, t) {
      var n = self.performance.now(),
        r = o("WAWebEventsWaitForOfflineDeliveryEnd").isOfflineDeliveryEnd(),
        a = await f(e),
        i = self.performance.now() - n;
      (R(e.length, t, r, a), L(C, v, i));
    }
    async function f(t) {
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
        a = await T(n);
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
          D(n).map(function (e) {
            var t = e.advState,
              n = e.user;
            return o(
              "WAWebAeaThreadStateStore",
            ).updateAeaThreadStateFromUnsignedSource(n, t);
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
    var g = [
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
      h = [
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
      y = [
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
      C = [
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
      b = [2, 6, 21, 101],
      v = [10, 50, 200, 1e3],
      S = 50;
    function R(e, t, n, o) {
      if (
        (n
          ? r("WAWebODS").incr("web.aea.adv_observe.call.online")
          : r("WAWebODS").incr("web.aea.adv_observe.call.offline"),
        o != null && L(n ? h : y, v, o),
        e !== 0)
      ) {
        L(g, b, e);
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
                o >= S &&
                r("WAWebODS").incr(
                  "web.aea.adv_observe.unchanged_nonempty_before_end_read_ge50ms",
                ))));
      }
    }
    function L(e, t, n) {
      var r = t.findIndex(function (e) {
        return n < e;
      });
      e[r === -1 ? t.length : r]();
    }
    var E = null;
    function k() {
      try {
        var e,
          t,
          n =
            (e = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
              ? void 0
              : e.toString();
        if (n == null) {
          E = null;
          return;
        }
        ((t = E) == null ? void 0 : t.account) !== n &&
          (E = { account: n, isSkipped: r("gkx")("17286") });
      } catch (e) {
        ((E = null),
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] failed to enroll in the ADV conflict reread trial",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("aea-adv-reread-trial-enroll-fail"));
      }
    }
    async function I(e) {
      var t;
      r("WAWebODS").incr("web.aea.trial.adv_reread_would_run");
      var n = E;
      if (
        n == null ||
        n.account !==
          ((t = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
            ? void 0
            : t.toString())
      )
        r("WAWebODS").incr("web.aea.trial.adv_reread_before_enrollment");
      else if (n.isSkipped) {
        r("WAWebODS").incr("web.aea.trial.adv_reread_skipped");
        return;
      }
      await T([{ user: e, advState: await p(e) }]);
    }
    async function T(e) {
      if (e.length === 0) return null;
      var t = self.performance.now(),
        n = await o("WAWebAeaAccountStateStore").readAeaStoredAccounts(
          e.map(function (e) {
            var t = e.user;
            return t;
          }),
        ),
        r = self.performance.now() - t,
        a = 0;
      return (
        e.forEach(function (e, t) {
          var r = e.advState,
            i = e.user,
            l = n[t].accountState;
          r == null ||
            l === o("WAWebAeaAccountState").AeaAccountState.NOT_SET ||
            l === r ||
            (a++,
            o("WALogger").LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] ADV conflict account=",
                  " attested_state=",
                  " adv_state=",
                  "",
                ])),
              i.toLogString(),
              l,
              r,
            ),
            o("WAWebAeaTelemetry").reportAeaAdvConflict(r, l));
        }),
        o("WALogger").LOG(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "[aea] ADV comparison observations=",
              " conflicts=",
              "",
            ])),
          String(e.length),
          String(a),
        ),
        r
      );
    }
    function D(e) {
      var t = new Map();
      return (
        e.forEach(function (e) {
          var n = e.advState,
            r = e.user;
          if (n != null) {
            var a = o("WAWebLidMigrationUtils").toUserLid(r);
            if (a != null) {
              var i = t.get(a.toString());
              (i == null || x(n) > x(i.advState)) &&
                t.set(a.toString(), { user: a, advState: n });
            }
          }
        }),
        Array.from(t.values())
      );
    }
    function x(e) {
      return e === o("WAWebAeaAccountState").AeaAccountState.NON_E2EE
        ? 2
        : e === o("WAWebAeaAccountState").AeaAccountState.HYBRID_E2EE
          ? 1
          : 0;
    }
    ((l.aeaStateFromDeviceListRow = m),
      (l.readAeaAdvState = p),
      (l.observeAeaAdvStates = _),
      (l.enrollAeaAdvConflictRereadTrial = k),
      (l.reportAeaAdvConflictForAccount = I));
  },
  98,
);
