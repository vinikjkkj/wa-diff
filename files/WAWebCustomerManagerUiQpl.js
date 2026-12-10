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
            h(a, i, l, s || b(e, n, i, l));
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
            C(u, c);
            break e;
          }
          if (
            ((typeof o == "object" && o !== null) || typeof o == "function") &&
            o.kind === "fail_bundle" &&
            "timestamp" in o
          ) {
            var d = o.timestamp;
            y(d);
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
      return v().some(function (e) {
        return (e == null ? void 0 : e.ready) === !0;
      });
    }
    function d(e) {
      return (
        R(e) &&
          o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.open !=
            null &&
          ((o(
            "WAWebCustomerManagerUiQplStore",
          ).customerManagerUiQplState.bundleMounted = !0),
          o(
            "WAWebCustomerManagerUiQplStore",
          ).customerManagerUiQplState.open.attempt.point("bundle_end")),
        function () {
          return C(e);
        }
      );
    }
    function m(e, t, n, r) {
      if (R(e)) {
        var a = c();
        (L(
          o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.open,
          t,
          n,
        ),
          L(
            o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState
              .filter,
            t,
            r,
          ),
          L(
            o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.view,
            t,
            r,
          ),
          a !== c() &&
            o(
              "WAWebCustomerManagerUiQplStore",
            ).notifyCustomerManagerUiQplChanged());
      }
    }
    function p(e, t, n) {
      var r;
      if (R(e)) {
        var a = o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState
          .search;
        if (a != null) {
          var i = c(),
            l =
              ((r = o("WAWebCustomerManagerUiQplStore")
                .customerManagerUiQplState.context) == null
                ? void 0
                : r.searchOptions.query.trim()) === a.query;
          (L(a, t, l ? n : babelHelpers.extends({}, n, { kind: "pending" })),
            i !== c() &&
              o(
                "WAWebCustomerManagerUiQplStore",
              ).notifyCustomerManagerUiQplChanged());
        }
      }
    }
    function _(e, t, n) {
      R(e) &&
        v().forEach(function (e) {
          if ((e == null ? void 0 : e.ready) === !0) {
            var r,
              a =
                (r = o(
                  "WAWebCustomerManagerQplAttempt",
                ).captureCustomerManagerQplTimestamp(!1)) != null
                  ? r
                  : Number.NaN;
            (e.attempt.point("ui_ready", a),
              o(
                "WAWebCustomerManagerUiQplStore",
              ).finishCustomerManagerUiQplRecord(
                e,
                "success",
                void 0,
                a,
                S(e, t, n),
              ));
          }
        });
    }
    function f(e) {
      R(e) &&
        v().forEach(function (e) {
          e != null &&
            e !==
              o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState
                .search &&
            o(
              "WAWebCustomerManagerUiQplStore",
            ).finishCustomerManagerUiQplRecord(e, "blocked");
        });
    }
    function g(e) {
      R(e) &&
        v().forEach(function (e) {
          e != null &&
            !e.attempt.isActive() &&
            o(
              "WAWebCustomerManagerUiQplStore",
            ).forgetCustomerManagerUiQplRecord(e);
        });
    }
    function h(t, n, a, i) {
      ((o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.epoch =
        n),
        C(n, a),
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
    function y(e) {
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
    function C(e, t) {
      R(e) &&
        (o("WAWebCustomerManagerFilterQpl").resetCustomerManagerFilterQpl(),
        v().forEach(function (e) {
          e != null &&
            o(
              "WAWebCustomerManagerUiQplStore",
            ).finishCustomerManagerUiQplRecord(e, "cancelled", void 0, t);
        }));
    }
    function b(e, t, n, r) {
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
    function v() {
      var e;
      return [
        (e = o("WAWebCustomerManagerUiQplStore")).customerManagerUiQplState
          .open,
        e.customerManagerUiQplState.filter,
        e.customerManagerUiQplState.view,
        e.customerManagerUiQplState.search,
      ];
    }
    function S(e, t, n) {
      if (
        e === o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.view
      )
        return { customerCount: t };
      if (
        e ===
          o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState
            .search &&
        n != null
      )
        return { resultCount: n };
    }
    function R(e) {
      return (
        u(),
        e ===
          o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.epoch
      );
    }
    function L(e, t, n) {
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
      (l.prepareCustomerManagerSearchFrame = p),
      (l.completeCustomerManagerUiQplFrame = _),
      (l.blockCustomerManagerUiQplForDialog = f),
      (l.forgetEndedCustomerManagerUiQpl = g));
  },
  98,
);
