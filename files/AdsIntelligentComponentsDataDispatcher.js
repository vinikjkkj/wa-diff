__d(
  "AdsIntelligentComponentsDataDispatcher",
  [
    "AYMTSequentialDisplayManager",
    "AYMTTipsLoader",
    "AdsApplicationUtils",
    "AdsIntelligentComponentsActions",
    "AdsIntelligentComponentsDataLoader",
    "AdsIntelligentComponentsUtils",
    "Promise",
    "URI",
    "isDevelopersURI",
    "promiseDone",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = r("requireDeferred")(
        "whenAdsIntelligentComponentServerContextReady",
      ).__setRef("AdsIntelligentComponentsDataDispatcher"),
      c = "AYMTIntelligentComponentsChannel",
      d = null,
      m = !1,
      p = null,
      _ = new Map(),
      f = !1;
    function g(e) {
      var t = babelHelpers.extends({}, e);
      return (e.context && (t.context = e.context.toJSON()), JSON.stringify(t));
    }
    function h(e, t) {
      _.set(g(e), { data: t, params: e });
    }
    function y(e, t) {
      (h(e, t), o("AdsIntelligentComponentsActions").dispatchMessages(e, t));
    }
    function C() {
      var e = r("AYMTTipsLoader").getCurrentV3DecisionKind(),
        t = e === "pending" || e === "treatment" || e === "withheld";
      t !== f &&
        ((f = t),
        _.forEach(function (e) {
          k(e.data) &&
            o("AdsIntelligentComponentsActions").dispatchMessages(
              e.params,
              t ? D(e.data) : e.data,
            );
        }));
    }
    var b = !1;
    function v() {
      b ||
        ((b = !0),
        r("promiseDone")((s || (s = n("Promise"))).resolve(), function () {
          ((b = !1), L(), R(), C());
        }));
    }
    function S() {
      m || ((m = !0), r("AYMTTipsLoader").subscribeToV3Decisions(v));
    }
    function R() {
      var e,
        t = p;
      if (t != null) {
        if (d !== t.cycle) {
          p = null;
          return;
        }
        ((e = o(
          "AYMTSequentialDisplayManager",
        ).AYMTSequentialDisplayManager.getCurrentDelivery()) == null
          ? void 0
          : e.deliveryID) !== t.deliveryID &&
          ((p = null),
          o("AdsIntelligentComponentsActions").dispatchMessages(
            t.surface.params,
            t.surface.cards,
          ));
      }
    }
    function L() {
      var e = d;
      e == null ||
        r("AYMTTipsLoader").getV3TreatmentCycleID() === e.cycleID ||
        ((d = null),
        e.surfaces.forEach(function (e) {
          return o("AdsIntelligentComponentsActions").dispatchMessages(
            e.params,
            e.cards,
          );
        }));
    }
    function E(e) {
      var t;
      return (
        ((t = e.metadata) == null ? void 0 : t.ads_guidance_bluetip_data) !=
        null
      );
    }
    function k(e) {
      var t,
        n = (t = e.messages) == null ? void 0 : t.aymt_tips;
      return (
        n != null &&
        Object.keys(n).some(function (e) {
          return E(n[e]);
        })
      );
    }
    function I(e, t) {
      if (e == null) return null;
      var n = {};
      for (var r of Object.keys(e)) t.has(r) && (n[r] = e[r]);
      return n;
    }
    function T(e, t) {
      var n,
        r = e.messages;
      if (t == null || t.length === 0 || r == null) return e;
      var o = new Set(t);
      return babelHelpers.extends({}, e, {
        messages: babelHelpers.extends({}, r, {
          aymt_tips: (n = I(r.aymt_tips, o)) != null ? n : r.aymt_tips,
          help_articles: I(r.help_articles, o),
          SAVED_MESSAGES_PANE: I(r.SAVED_MESSAGES_PANE, o),
        }),
      });
    }
    function D(e) {
      var t = e.messages,
        n = t == null ? void 0 : t.aymt_tips;
      if (t == null || n == null) return e;
      var r = {};
      for (var o of Object.keys(n)) E(n[o]) || (r[o] = n[o]);
      return babelHelpers.extends({}, e, {
        messages: babelHelpers.extends({}, t, { aymt_tips: r }),
      });
    }
    function x(e, t) {
      return (
        o("AdsIntelligentComponentsUtils").convertContext(e.context) ===
        t.icContext
      );
    }
    function $(e, t) {
      var n, r, a, i, l, s;
      if (d !== e) return !1;
      var m = t[0];
      if (m == null) return !0;
      var _ = typeof m.name == "string" ? m.name : "",
        f = e.snapshot.icNUXMessages.get(_),
        g = e.surfaces
          .slice()
          .reverse()
          .find(function (e) {
            var t = e.params.messagesIDs;
            return t == null || t.length === 0 || t.includes(_);
          }),
        h = o(
          "AYMTSequentialDisplayManager",
        ).AYMTSequentialDisplayManager.getCurrentDelivery();
      if (
        f == null ||
        g == null ||
        h == null ||
        h.channelName !== c ||
        h.tipID !== f.tipID ||
        !(
          (n =
            (r = u.getModuleIfRequireable()) == null
              ? void 0
              : r.isNUXRenderable(_, f.message)) != null && n
        )
      )
        return !1;
      var y = g.cards;
      return (
        o("AdsIntelligentComponentsActions").dispatchMessages(
          g.params,
          babelHelpers.extends({}, y, {
            messages: {
              aymt_tips: babelHelpers.extends(
                {},
                (a = y.messages) == null ? void 0 : a.aymt_tips,
                ((i = {}), (i[_] = f.message), i),
              ),
              help_articles:
                (l = y.messages) == null ? void 0 : l.help_articles,
              SAVED_MESSAGES_PANE:
                (s = y.messages) == null ? void 0 : s.SAVED_MESSAGES_PANE,
            },
          }),
        ),
        (p = { cycle: e, deliveryID: h.deliveryID, surface: g }),
        !0
      );
    }
    function P(e, t, n) {
      (t === void 0 && (t = !1),
        n === void 0 && (n = !1),
        r("promiseDone")(
          o("AdsIntelligentComponentsDataLoader").loadMessages(e),
          function (a) {
            if (!n) {
              o("AdsIntelligentComponentsActions").dispatchMessages(e, a);
              return;
            }
            var i = t ? D(a) : a;
            h(e, i);
            var l = r("AYMTTipsLoader").getCurrentV3DecisionKind();
            o("AdsIntelligentComponentsActions").dispatchMessages(
              e,
              l === "pending" || l === "treatment" || l === "withheld"
                ? D(i)
                : i,
            );
          },
          function (t) {
            o("AdsIntelligentComponentsActions").messagesLoadError(e, t);
          },
        ));
    }
    function N(e, t) {
      if (e.kind !== "pending") {
        if (e.kind === "withheld") {
          P(t, !0, !0);
          return;
        }
        var n = e.snapshot;
        if (n == null || !x(t, n)) {
          P(t, e.kind === "treatment", !0);
          return;
        }
        var r = T(n.icResponse, t.messagesIDs);
        if (e.kind === "native") {
          y(t, r);
          return;
        }
        var a = D(r);
        y(t, a);
        var i = d;
        if (i == null || i.cycleID !== e.cycleID) {
          var l = { cycleID: e.cycleID, snapshot: n, surfaces: [] };
          (L(),
            (d = l),
            (i = l),
            o(
              "AYMTSequentialDisplayManager",
            ).AYMTSequentialDisplayManager.registerChannel(
              c,
              e.cycleID,
              function (e) {
                return $(l, e);
              },
            ));
        }
        var s = g(t);
        ((i.surfaces = i.surfaces.filter(function (e) {
          return g(e.params) !== s;
        })),
          i.surfaces.push({ cards: a, params: t }));
      }
    }
    function M(t, n) {
      if (
        !o("AdsApplicationUtils").isFAME() &&
        !r("isDevelopersURI")((e || (e = r("URI"))).getRequestURI())
      ) {
        if (t.placement === "aymt_tips") {
          (S(),
            r("AYMTTipsLoader").governIntelligentComponentsLoad(
              (n == null ? void 0 : n.account_id) == null
                ? null
                : String(n.account_id),
              function (e) {
                return N(e, t);
              },
            ) || P(t, !1, !0));
          return;
        }
        P(t);
      }
    }
    l.loadMessages = M;
  },
  98,
);
