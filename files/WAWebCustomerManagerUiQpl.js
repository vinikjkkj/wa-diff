__d(
  "WAWebCustomerManagerUiQpl",
  [
    "WAWebCustomerManagerFilterQpl",
    "WAWebCustomerManagerQplAttempt",
    "WAWebCustomerManagerUiQplEntry",
    "WAWebCustomerManagerUiQplGeometry",
    "WAWebCustomerManagerUiQplRecord",
    "WAWebCustomerManagerUiQplStore",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 12e4,
      s = {
        locked: '[data-testid="customer_manager_locked_card"]',
        trial_start: '[data-testid="customer_manager_trial_start_card"]',
      };
    function u() {
      return (
        c(),
        o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.epoch
      );
    }
    function c() {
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
            C(a, i, l, s || S(e, n, i, l));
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
            v(u, c);
            break e;
          }
          if (
            ((typeof o == "object" && o !== null) || typeof o == "function") &&
            o.kind === "fail_bundle" &&
            "timestamp" in o
          ) {
            var d = o.timestamp;
            b(d);
            break e;
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              o,
          );
        }
      });
    }
    function d() {
      return R().some(function (e) {
        return (e == null ? void 0 : e.ready) === !0;
      });
    }
    function m(e) {
      return (
        E(e) &&
          o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.open !=
            null &&
          ((o(
            "WAWebCustomerManagerUiQplStore",
          ).customerManagerUiQplState.bundleMounted = !0),
          o(
            "WAWebCustomerManagerUiQplStore",
          ).customerManagerUiQplState.open.attempt.point("bundle_end")),
        function () {
          return v(e);
        }
      );
    }
    function p(e, t, n, r) {
      if (E(e)) {
        var a = d();
        (k(
          o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.open,
          t,
          n,
        ),
          k(
            o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState
              .filter,
            t,
            r,
          ),
          k(
            o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.view,
            t,
            r,
          ),
          a !== d() &&
            o(
              "WAWebCustomerManagerUiQplStore",
            ).notifyCustomerManagerUiQplChanged());
      }
    }
    function _(e, t, n) {
      var r;
      if (E(e)) {
        var a = o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState
          .search;
        if (a != null) {
          var i = d(),
            l =
              ((r = o("WAWebCustomerManagerUiQplStore")
                .customerManagerUiQplState.context) == null
                ? void 0
                : r.searchOptions.query.trim()) === a.query;
          (k(a, t, l ? n : babelHelpers.extends({}, n, { kind: "pending" })),
            i !== d() &&
              o(
                "WAWebCustomerManagerUiQplStore",
              ).notifyCustomerManagerUiQplChanged());
        }
      }
    }
    function f(e, t, n) {
      E(e) &&
        R().forEach(function (e) {
          if ((e == null ? void 0 : e.ready) === !0 && e.cardScreen == null) {
            var r,
              a =
                (r = o(
                  "WAWebCustomerManagerQplAttempt",
                ).captureCustomerManagerQplTimestamp(!1)) != null
                  ? r
                  : Number.NaN;
            (e.attempt.point("ui_ready", a),
              e ===
                o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState
                  .open &&
                (e.attempt.annotate == null ||
                  e.attempt.annotate({ landingScreen: "list" })),
              o(
                "WAWebCustomerManagerUiQplStore",
              ).finishCustomerManagerUiQplRecord(
                e,
                "success",
                void 0,
                a,
                L(e, t, n),
              ));
          }
        });
    }
    function g(e) {
      if (E(e)) {
        var t = o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState
            .open,
          n = t == null ? void 0 : t.cardScreen;
        (t == null ? void 0 : t.ready) === !0 && n != null && T(n) && I(t, n);
      }
    }
    function h(e, t) {
      (t === void 0 && (t = "dialog"),
        E(e) &&
          R().forEach(function (e) {
            e == null ||
              e ===
                o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState
                  .search ||
              e.cardScreen != null ||
              (e ===
              o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.open
                ? I(e, t)
                : o(
                    "WAWebCustomerManagerUiQplStore",
                  ).finishCustomerManagerUiQplRecord(e, "blocked"));
          }));
    }
    function y(e) {
      E(e) &&
        R().forEach(function (e) {
          e != null &&
            !e.attempt.isActive() &&
            o(
              "WAWebCustomerManagerUiQplStore",
            ).forgetCustomerManagerUiQplRecord(e);
        });
    }
    function C(t, n, a, i) {
      ((o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.epoch =
        n),
        v(n, a),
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
    function b(e) {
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
    function v(e, t) {
      E(e) &&
        (o("WAWebCustomerManagerFilterQpl").resetCustomerManagerFilterQpl(),
        R().forEach(function (e) {
          e != null &&
            o(
              "WAWebCustomerManagerUiQplStore",
            ).finishCustomerManagerUiQplRecord(e, "cancelled", void 0, t);
        }));
    }
    function S(e, t, n, r) {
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
    function R() {
      var e;
      return [
        (e = o("WAWebCustomerManagerUiQplStore")).customerManagerUiQplState
          .open,
        e.customerManagerUiQplState.filter,
        e.customerManagerUiQplState.view,
        e.customerManagerUiQplState.search,
      ];
    }
    function L(e, t, n) {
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
    function E(e) {
      return (
        c(),
        e ===
          o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.epoch
      );
    }
    function k(e, t, n) {
      if (e != null) {
        var r = o(
          "WAWebCustomerManagerUiQplRecord",
        ).prepareCustomerManagerUiQplRecord(e, t, n);
        r === "ended"
          ? o(
              "WAWebCustomerManagerUiQplStore",
            ).forgetCustomerManagerUiQplRecord(e)
          : r === "blocked" &&
              e ===
                o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState
                  .open &&
              n.landingScreen != null
            ? ((e.ready = !0), (e.cardScreen = n.landingScreen))
            : r !== "ready" &&
              r !== "pending" &&
              o(
                "WAWebCustomerManagerUiQplStore",
              ).finishCustomerManagerUiQplRecord(e, r, n.errorCategory);
      }
    }
    function I(e, t) {
      var n,
        r =
          (n = o(
            "WAWebCustomerManagerQplAttempt",
          ).captureCustomerManagerQplTimestamp(!1)) != null
            ? n
            : Number.NaN;
      (e.attempt.point("ui_ready", r),
        e.attempt.annotate == null || e.attempt.annotate({ landingScreen: t }),
        o("WAWebCustomerManagerUiQplStore").finishCustomerManagerUiQplRecord(
          e,
          "success",
          void 0,
          r,
        ));
    }
    function T(e) {
      var t = document.querySelector(s[e]);
      return (
        t != null &&
        o(
          "WAWebCustomerManagerUiQplGeometry",
        ).isCustomerManagerElementDrawReady(t) &&
        o("WAWebCustomerManagerUiQplGeometry").isWithinViewport(
          t.getBoundingClientRect(),
        )
      );
    }
    ((l.customerManagerUiQplEpoch = u),
      (l.applyCustomerManagerUiQplEntryEvents = c),
      (l.hasReadyCustomerManagerUiQpl = d),
      (l.mountCustomerManagerUiQpl = m),
      (l.prepareCustomerManagerUiQplFrame = p),
      (l.prepareCustomerManagerSearchFrame = _),
      (l.completeCustomerManagerUiQplFrame = f),
      (l.completeCustomerManagerUiQplCardFrame = g),
      (l.blockCustomerManagerUiQplForDialog = h),
      (l.forgetEndedCustomerManagerUiQpl = y));
  },
  98,
);
