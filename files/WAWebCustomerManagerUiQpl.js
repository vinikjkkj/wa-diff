__d(
  "WAWebCustomerManagerUiQpl",
  [
    "WAWebCustomerManagerFilterQpl",
    "WAWebCustomerManagerQplAttempt",
    "WAWebCustomerManagerUiQplEntry",
    "WAWebCustomerManagerUiQplRecord",
    "WAWebCustomerManagerUiQplStore",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 12e4;
    function s() {
      return (
        u(),
        o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.epoch
      );
    }
    function u() {
      var e = o(
        "WAWebCustomerManagerUiQplEntry",
      ).takeCustomerManagerUiQplEntryEvents();
      e.forEach(function (t, n) {
        var r = t.event;
        e: {
          var o = r;
          if (
            ((typeof o == "object" && o !== null) || typeof o == "function") &&
            o.kind === "begin" &&
            "entryPoint" in o &&
            "epoch" in o &&
            "timestamp" in o &&
            "wasBackgrounded" in o
          ) {
            var a = o.entryPoint,
              i = o.epoch,
              l = o.timestamp,
              s = o.wasBackgrounded;
            g(a, i, l, s || C(e, n, i, l));
            break e;
          }
          if (
            ((typeof o == "object" && o !== null) || typeof o == "function") &&
            o.kind === "cancel" &&
            "epoch" in o &&
            "timestamp" in o
          ) {
            var u = o.epoch,
              c = o.timestamp;
            y(u, c);
            break e;
          }
          if (
            ((typeof o == "object" && o !== null) || typeof o == "function") &&
            o.kind === "fail_bundle" &&
            "timestamp" in o
          ) {
            var d = o.timestamp;
            h(d);
            break e;
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              o,
          );
        }
      });
    }
    function c() {
      var e, t;
      return (
        ((e = o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState
          .open) == null
          ? void 0
          : e.ready) === !0 ||
        ((t = o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState
          .filter) == null
          ? void 0
          : t.ready) === !0
      );
    }
    function d(e) {
      return (
        b(e) &&
          o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.open !=
            null &&
          ((o(
            "WAWebCustomerManagerUiQplStore",
          ).customerManagerUiQplState.bundleMounted = !0),
          o(
            "WAWebCustomerManagerUiQplStore",
          ).customerManagerUiQplState.open.attempt.point("bundle_end")),
        function () {
          return y(e);
        }
      );
    }
    function m(e, t, n, r) {
      if (b(e)) {
        var a = c();
        (v(
          o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.open,
          t,
          n,
        ),
          v(
            o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState
              .filter,
            t,
            r,
          ),
          a !== c() &&
            o(
              "WAWebCustomerManagerUiQplStore",
            ).notifyCustomerManagerUiQplChanged());
      }
    }
    function p(e) {
      b(e) &&
        [
          o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.open,
          o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.filter,
        ].forEach(function (e) {
          if ((e == null ? void 0 : e.ready) === !0) {
            var t,
              n =
                (t = o(
                  "WAWebCustomerManagerQplAttempt",
                ).captureCustomerManagerQplTimestamp(!1)) != null
                  ? t
                  : Number.NaN;
            (e.attempt.point("ui_ready", n),
              o(
                "WAWebCustomerManagerUiQplStore",
              ).finishCustomerManagerUiQplRecord(e, "success", void 0, n));
          }
        });
    }
    function _(e) {
      b(e) &&
        [
          o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.open,
          o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.filter,
        ].forEach(function (e) {
          e != null &&
            o(
              "WAWebCustomerManagerUiQplStore",
            ).finishCustomerManagerUiQplRecord(e, "blocked");
        });
    }
    function f(e) {
      b(e) &&
        [
          o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.open,
          o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.filter,
        ].forEach(function (e) {
          e != null &&
            !e.attempt.isActive() &&
            o(
              "WAWebCustomerManagerUiQplStore",
            ).forgetCustomerManagerUiQplRecord(e);
        });
    }
    function g(t, n, a, i) {
      ((o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.epoch =
        n),
        y(n, a),
        (o(
          "WAWebCustomerManagerUiQplStore",
        ).customerManagerUiQplState.originalEntryPoint = t),
        (o(
          "WAWebCustomerManagerUiQplStore",
        ).customerManagerUiQplState.bundleMounted = !1));
      var l = o(
        "WAWebCustomerManagerQplAttempt",
      ).startCustomerManagerQplAttempt(
        r("qpl")._(450247659, "3453"),
        {
          action: "open",
          entryPoint: t != null ? t : void 0,
          scope: "ui_ready",
          surface: "customer_manager_list",
          wasBackgrounded: i,
        },
        e,
        a,
      );
      (l != null &&
        (l.point("bundle_start", a),
        (o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.open = {
          attempt: l,
          ready: !1,
          view: "list",
        })),
        o(
          "WAWebCustomerManagerUiQplStore",
        ).notifyCustomerManagerUiQplChanged());
    }
    function h(e) {
      var t = o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState
        .open;
      t != null &&
        !o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState
          .bundleMounted &&
        o("WAWebCustomerManagerUiQplStore").finishCustomerManagerUiQplRecord(
          t,
          "failure",
          "request_failed",
          e,
        );
    }
    function y(e, t) {
      b(e) &&
        (o("WAWebCustomerManagerFilterQpl").resetCustomerManagerFilterQpl(),
        [
          o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.open,
          o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.filter,
        ].forEach(function (e) {
          e != null &&
            o(
              "WAWebCustomerManagerUiQplStore",
            ).finishCustomerManagerUiQplRecord(e, "cancelled", void 0, t);
        }));
    }
    function C(e, t, n, r) {
      var a = e.slice(t + 1).find(function (e) {
        var t = e.event;
        return t.kind !== "cancel" || t.epoch === n;
      });
      return a == null
        ? o(
            "WAWebCustomerManagerUiQplEntry",
          ).customerManagerUiQplLastHiddenAt() >= r || document.hidden
        : a.hiddenAt >= r;
    }
    function b(e) {
      return (
        u(),
        e ===
          o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.epoch
      );
    }
    function v(e, t, n) {
      if (e != null) {
        var r = o(
          "WAWebCustomerManagerUiQplRecord",
        ).prepareCustomerManagerUiQplRecord(e, t, n);
        r === "ended"
          ? o(
              "WAWebCustomerManagerUiQplStore",
            ).forgetCustomerManagerUiQplRecord(e)
          : r !== "ready" &&
            r !== "pending" &&
            o(
              "WAWebCustomerManagerUiQplStore",
            ).finishCustomerManagerUiQplRecord(e, r, n.errorCategory);
      }
    }
    ((l.customerManagerUiQplEpoch = s),
      (l.applyCustomerManagerUiQplEntryEvents = u),
      (l.hasReadyCustomerManagerUiQpl = c),
      (l.mountCustomerManagerUiQpl = d),
      (l.prepareCustomerManagerUiQplFrame = m),
      (l.completeCustomerManagerUiQplFrame = p),
      (l.blockCustomerManagerUiQplForDialog = _),
      (l.forgetEndedCustomerManagerUiQpl = f));
  },
  98,
);
