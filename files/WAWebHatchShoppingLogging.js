__d(
  "WAWebHatchShoppingLogging",
  [
    "WAWebHatchLogging",
    "WAWebHatchShoppingActions",
    "WAWebHatchShoppingAttribution",
    "WAWebHatchShoppingData",
    "WAWebThreadJourneyLogger",
    "WAWebWamEnumHatchActionType",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = s.useEffect,
      c = s.useEffectEvent,
      d = s.useRef,
      m = 500,
      p = 404,
      _ = 408,
      f = 410,
      g = new Map(),
      h = null,
      y = new Set();
    function C(e, t, n) {
      var r,
        o = (r = W(t)) != null ? r : W(n);
      if (o != null) return o;
      var a = g.get(e);
      if (a != null) return a;
      var i = self.crypto.randomUUID();
      return (q(g, e, i), i);
    }
    function b(e) {
      o("WAWebHatchShoppingAttribution").rememberShoppingBuyPresentationId(e);
    }
    function v(e) {
      return o("WAWebHatchShoppingAttribution").resolveCheckoutPresentationId(
        e,
      );
    }
    function S(e) {
      var t = B();
      t !== h && ((h = t), (y = new Set()));
      var n = e.messageKey + ":" + e.presentationId;
      if (!y.has(n)) {
        var r = o("WAWebHatchLogging").logHatchShoppingJourney(
          o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
            .SHOPPING_RESULTS_IMPRESSION,
          {
            presentation_id: e.presentationId,
            product_count: e.productCount,
            result_format: e.resultFormat,
          },
        );
        r && ((h = B()), y.add(n));
      }
    }
    function R(e) {
      o("WAWebHatchLogging").logHatchShoppingJourney(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
          .SHOPPING_LIST_IMPRESSION,
        {
          presentation_id: e.presentationId,
          product_count: e.productCount,
          result_format: e.resultFormat,
        },
      );
    }
    function L(e) {
      o("WAWebHatchLogging").logHatchShoppingJourney(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE.SHOPPING_LIST_CLOSED,
        { close_method: e.closeMethod, presentation_id: e.presentationId },
      );
    }
    function E(e, t, n) {
      o("WAWebHatchLogging").logHatchShoppingJourney(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
          .SHOPPING_PDP_IMPRESSION,
        babelHelpers.extends({}, O(e), { ctas_shown: t, list_state: n }),
      );
    }
    function k(e) {
      (b({
        presentationId: e.presentationId,
        museConversationId: e.museConversationId,
      }),
        o("WAWebHatchLogging").logHatchShoppingJourney(
          o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE.SHOPPING_BUY_TAP,
          O(e),
        ));
    }
    function I(e, t) {
      o("WAWebHatchLogging").logHatchShoppingJourney(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
          .SHOPPING_ACTION_RESULT,
        babelHelpers.extends({}, O(e), { request_status: t }),
      );
    }
    function T(e, t) {
      o("WAWebHatchLogging").logHatchShoppingJourney(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE.SHOPPING_WEBSITE_TAP,
        babelHelpers.extends({}, O(e), { website_target: t }),
      );
    }
    function D(e, t) {
      o("WAWebHatchLogging").logHatchShoppingJourney(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE.SHOPPING_PDP_CLOSED,
        babelHelpers.extends({}, O(e), { close_method: t }),
      );
    }
    function x(e) {
      return e === "catalog"
        ? "catalog"
        : e === "browser"
          ? "browser"
          : e === "marketplace"
            ? "marketplace"
            : "unknown";
    }
    function $(e) {
      if ((e == null ? void 0 : e.kind) === "Accepted") return "accepted";
      var t = (e == null ? void 0 : e.kind) === "Uncertain" ? e.call : null;
      return ((t == null ? void 0 : t.kind) === "Failure" &&
        t.reason === "TIMEOUT") ||
        ((t == null ? void 0 : t.kind) === "Rejected" && t.statusCode === _)
        ? "timeout"
        : "failed";
    }
    function P(e, t, n, r) {
      return t
        ? "loading"
        : n != null
          ? "error"
          : (function (t) {
              if (
                ((typeof t == "object" && t !== null) ||
                  typeof t == "function") &&
                t.kind === "Ok"
              )
                return "loaded";
              if (
                ((typeof t == "object" && t !== null) ||
                  typeof t == "function") &&
                t.kind === "Failed" &&
                "call" in t
              ) {
                var n = t.call;
                return n.kind === "Rejected" &&
                  (n.statusCode === p || n.statusCode === f)
                  ? "unavailable"
                  : "error";
              }
              return ((typeof t == "object" && t !== null) ||
                typeof t == "function") &&
                t.kind === "ReadFailed"
                ? "error"
                : ((typeof t == "object" && t !== null) ||
                      typeof t == "function") &&
                    t.kind === "Unavailable"
                  ? !e.unavailable &&
                    e.productType === "browser" &&
                    e.connector == null
                    ? "loaded"
                    : "unavailable"
                  : "loading";
            })(r);
    }
    function N(e) {
      var t = e.primaryAction,
        n = e.showWebsite,
        r = [];
      return (
        t === "buy" && r.push("buy"),
        n && r.push("website"),
        r.length > 0 ? r.join(",") : "none"
      );
    }
    function M(e, t, n, r) {
      var a;
      return n != null
        ? o("WAWebHatchShoppingData").getShoppingVariantUrl(n, r)
        : t == null &&
            ["catalog", "browser"].includes(
              (a = e.productType) != null ? a : "",
            ) &&
            e.provider == null &&
            e.connector == null
          ? e.product.productUrl
          : null;
    }
    function w(e, t, n, r) {
      var a =
        t == null
          ? new Map()
          : o("WAWebHatchShoppingData").getShoppingSelections(t);
      return N(
        o("WAWebHatchShoppingActions").getShoppingPdpActionConfig({
          fence: n,
          intent: { seed: e, details: t, selections: a, widgetId: r },
        }),
      );
    }
    function A(e) {
      var t,
        n = e.museConversationId,
        r = e.openedFrom,
        o = e.position,
        a = e.presentationId,
        i = e.seed,
        l = e.widgetId;
      return {
        openedFrom: r,
        position: o != null ? o : i.index + 1,
        presentationId:
          a != null
            ? a
            : C(i.index + ":" + ((t = i.productId) != null ? t : ""), l),
        productType: x(i.productType),
        museConversationId: n,
      };
    }
    function F(e, t, n, r, o, a, i, l, s, m) {
      var p = d(!1),
        _ = P(s, i, a, l),
        f = _ === "loading" ? "none" : w(s, t, n, m),
        g = c(function () {
          p.current || ((p.current = !0), E(o, f, _));
        });
      u(
        function () {
          i || g();
        },
        [i],
      );
      var h = c(function () {
        var t, n;
        p.current || ((p.current = !0), E(o, "none", "loading"));
        var a =
          (t = (n = r.current) != null ? n : e == null ? void 0 : e.current) !=
          null
            ? t
            : "other";
        (e != null && (e.current = null), D(o, a));
      });
      u(function () {
        return function () {
          return h();
        };
      }, []);
    }
    function O(e) {
      return {
        opened_from: e.openedFrom,
        position: e.position,
        presentation_id: e.presentationId,
        product_type: e.productType,
      };
    }
    function B() {
      var e;
      return (e = o(
        "WAWebThreadJourneyLogger",
      ).ThreadJourneyLogger.getAiSessionId()) != null
        ? e
        : null;
    }
    function W(e) {
      var t = e == null ? void 0 : e.trim();
      return t != null && t !== "" ? t : null;
    }
    function q(e, t, n) {
      if (e.size >= m) {
        var r = e.keys().next();
        r.done !== !0 && e.delete(r.value);
      }
      e.set(t, n);
    }
    ((l.resolveShoppingPresentationId = C),
      (l.rememberShoppingBuyPresentationId = b),
      (l.resolveCheckoutPresentationId = v),
      (l.logShoppingResultsImpression = S),
      (l.logShoppingListImpression = R),
      (l.logShoppingListClosed = L),
      (l.logShoppingPdpImpression = E),
      (l.logShoppingBuyTap = k),
      (l.logShoppingActionResult = I),
      (l.logShoppingWebsiteTap = T),
      (l.logShoppingPdpClosed = D),
      (l.normalizeShoppingProductType = x),
      (l.getShoppingRequestStatus = $),
      (l.getShoppingPdpListState = P),
      (l.getShoppingPdpCtasShown = N),
      (l.getShoppingPdpWebsiteUrl = M),
      (l.getInitialShoppingPdpCtasShown = w),
      (l.createShoppingPdpLogContext = A),
      (l.useShoppingPdpLifecycle = F));
  },
  98,
);
