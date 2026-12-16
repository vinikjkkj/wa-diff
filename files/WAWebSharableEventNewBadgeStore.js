__d(
  "WAWebSharableEventNewBadgeStore",
  [
    "$InternalEnum",
    "WALogger",
    "WATimeUtils",
    "WAWebSharableEventGatingUtils",
    "WAWebUserPrefsStore",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = n("$InternalEnum")({
        AttachmentTray: "attachmentTray",
        EventsTab: "eventsTab",
        NewChat: "newChat",
      }),
      c = n("$InternalEnum")({
        None: "none",
        BeforeCreation: "beforeCreation",
        AfterCreation: "afterCreation",
      }),
      d = "SharableEventNewBadge",
      m = 3,
      p = 2,
      _ = 1440 * 60,
      f = 30 * _,
      g = 0,
      h = {
        counts: {},
        hasCreatedEvent: !1,
        hasOpenedEventsTab: !1,
        windowStartSec: g,
      },
      y = new Set(),
      C = new Set();
    function b(e) {
      var t, n;
      if (!o("WAWebSharableEventGatingUtils").isEventsV2OnCompanionEnabled())
        return c.None;
      var r = P();
      if (r == null) return c.None;
      var a = o("WATimeUtils").unixTime(),
        i = T(e, r, a);
      if (i == null) return c.None;
      var l = N(
        babelHelpers.extends({}, r, {
          counts: babelHelpers.extends(
            {},
            r.counts,
            ((n = {}),
            (n[i.countKey] = ((t = r.counts[i.countKey]) != null ? t : 0) + 1),
            n),
          ),
          windowStartSec: r.windowStartSec === g ? a : r.windowStartSec,
        }),
      );
      return l ? i.impression : c.None;
    }
    function v() {
      var e = P();
      (e == null ? void 0 : e.hasCreatedEvent) !== !0 &&
        (e != null && N(babelHelpers.extends({}, e, { hasCreatedEvent: !0 })),
        y.forEach(function (e) {
          return e();
        }));
    }
    function S() {
      var e = P();
      (e == null ? void 0 : e.hasOpenedEventsTab) !== !0 &&
        (e != null &&
          N(babelHelpers.extends({}, e, { hasOpenedEventsTab: !0 })),
        C.forEach(function (e) {
          return e();
        }));
    }
    function R() {
      var e, t;
      return (e = (t = P()) == null ? void 0 : t.hasOpenedEventsTab) != null
        ? e
        : !1;
    }
    function L() {
      var e, t;
      return (e = (t = P()) == null ? void 0 : t.hasCreatedEvent) != null
        ? e
        : !1;
    }
    function E(e) {
      return (
        y.add(e),
        function () {
          y.delete(e);
        }
      );
    }
    function k(e) {
      return (
        C.add(e),
        function () {
          C.delete(e);
        }
      );
    }
    function I(e, t) {
      return e === c.None
        ? !1
        : e === c.BeforeCreation
          ? !t
          : e === c.AfterCreation
            ? !0
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function T(e, t, n) {
      var r;
      if ($(t, n)) return null;
      var o = D(e, t);
      return o == null ||
        ((r = t.counts[o.countKey]) != null ? r : 0) >= o.maxCount
        ? null
        : o;
    }
    function D(e, t) {
      var n = t.hasCreatedEvent,
        r = t.hasOpenedEventsTab;
      return e === u.EventsTab && r
        ? null
        : n
          ? e === u.EventsTab
            ? {
                countKey: "eventsTabAfter",
                impression: c.AfterCreation,
                maxCount: p,
              }
            : null
          : { countKey: x(e), impression: c.BeforeCreation, maxCount: m };
    }
    function x(e) {
      return e === u.AttachmentTray
        ? "attachmentTray"
        : e === u.EventsTab
          ? "eventsTab"
          : e === u.NewChat
            ? "newChat"
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function $(e, t) {
      return e.windowStartSec !== g && t - e.windowStartSec >= f;
    }
    function P() {
      var t;
      try {
        t = r("WAWebUserPrefsStore").get(d);
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[sharable_event][new-badge] reading badge state failed",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
          null
        );
      }
      return t == null || typeof t != "object" || Array.isArray(t)
        ? h
        : {
            counts: {
              attachmentTray: M(t.attachmentTray),
              eventsTab: M(t.eventsTab),
              eventsTabAfter: M(t.eventsTabAfter),
              newChat: M(t.newChat),
            },
            hasCreatedEvent: t.hasCreatedEvent === !0,
            hasOpenedEventsTab: t.hasOpenedEventsTab === !0,
            windowStartSec: M(t.windowStartSec),
          };
    }
    function N(e) {
      try {
        return (
          r("WAWebUserPrefsStore").set(
            d,
            babelHelpers.extends({}, e.counts, {
              hasCreatedEvent: e.hasCreatedEvent,
              hasOpenedEventsTab: e.hasOpenedEventsTab,
              windowStartSec: e.windowStartSec,
            }),
          ),
          !0
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[sharable_event][new-badge] saving badge state failed",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          !1
        );
      }
    }
    function M(e) {
      return typeof e == "number" && Number.isFinite(e) && e > 0 ? e : 0;
    }
    ((l.SharableEventNewBadgeEntryPoint = u),
      (l.SharableEventNewBadgeImpression = c),
      (l.recordSharableEventNewBadgeImpression = b),
      (l.recordSharableEventCreatedForNewBadge = v),
      (l.recordSharableEventsTabOpenedForNewBadge = S),
      (l.hasOpenedSharableEventsTabForNewBadge = R),
      (l.hasCreatedSharableEventForNewBadge = L),
      (l.subscribeToSharableEventCreatedForNewBadge = E),
      (l.subscribeToSharableEventsTabOpenedForNewBadge = k),
      (l.isSharableEventNewBadgeShown = I));
  },
  98,
);
