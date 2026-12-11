__d(
  "WAWebSharableEventNewBadgeStore",
  [
    "$InternalEnum",
    "WATimeUtils",
    "WAWebSharableEventGatingUtils",
    "WAWebUserPrefsStore",
  ],
  function (t, n, r, o, a, i, l) {
    var e = n("$InternalEnum")({
        AttachmentTray: "attachmentTray",
        EventsTab: "eventsTab",
        NewChat: "newChat",
      }),
      s = n("$InternalEnum")({
        None: "none",
        BeforeCreation: "beforeCreation",
        AfterCreation: "afterCreation",
      }),
      u = "SharableEventNewBadge",
      c = 3,
      d = 2,
      m = 1440 * 60,
      p = 30 * m,
      _ = 0,
      f = new Set(),
      g = new Set();
    function h(e) {
      var t,
        n,
        r,
        a = T(),
        i = o("WATimeUtils").unixTime(),
        l = E(e, a);
      return I(a, i) ||
        l == null ||
        ((t = a.counts[l.countKey]) != null ? t : 0) >= l.maxCount ||
        !o("WAWebSharableEventGatingUtils").isEventsV2OnCompanionEnabled()
        ? s.None
        : (D(
            babelHelpers.extends({}, a, {
              counts: babelHelpers.extends(
                {},
                a.counts,
                ((r = {}),
                (r[l.countKey] =
                  ((n = a.counts[l.countKey]) != null ? n : 0) + 1),
                r),
              ),
              windowStartSec: a.windowStartSec === _ ? i : a.windowStartSec,
            }),
          ),
          l.impression);
    }
    function y() {
      var e = T();
      e.hasCreatedEvent ||
        (D(babelHelpers.extends({}, e, { hasCreatedEvent: !0 })),
        f.forEach(function (e) {
          return e();
        }));
    }
    function C() {
      var e = T();
      e.hasOpenedEventsTab ||
        (D(babelHelpers.extends({}, e, { hasOpenedEventsTab: !0 })),
        g.forEach(function (e) {
          return e();
        }));
    }
    function b() {
      return T().hasOpenedEventsTab;
    }
    function v() {
      return T().hasCreatedEvent;
    }
    function S(e) {
      return (
        f.add(e),
        function () {
          f.delete(e);
        }
      );
    }
    function R(e) {
      return (
        g.add(e),
        function () {
          g.delete(e);
        }
      );
    }
    function L(e, t) {
      return e === s.None
        ? !1
        : e === s.BeforeCreation
          ? !t
          : e === s.AfterCreation
            ? !0
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function E(t, n) {
      var r = n.hasCreatedEvent,
        o = n.hasOpenedEventsTab;
      return t === e.EventsTab && o
        ? null
        : r
          ? t === e.EventsTab
            ? {
                countKey: "eventsTabAfter",
                impression: s.AfterCreation,
                maxCount: d,
              }
            : null
          : { countKey: k(t), impression: s.BeforeCreation, maxCount: c };
    }
    function k(t) {
      return t === e.AttachmentTray
        ? "attachmentTray"
        : t === e.EventsTab
          ? "eventsTab"
          : t === e.NewChat
            ? "newChat"
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    t,
                );
              })();
    }
    function I(e, t) {
      return e.windowStartSec !== _ && t - e.windowStartSec >= p;
    }
    function T() {
      var e = r("WAWebUserPrefsStore").get(u);
      return e == null || typeof e != "object" || Array.isArray(e)
        ? {
            counts: {},
            hasCreatedEvent: !1,
            hasOpenedEventsTab: !1,
            windowStartSec: _,
          }
        : {
            counts: {
              attachmentTray: x(e.attachmentTray),
              eventsTab: x(e.eventsTab),
              eventsTabAfter: x(e.eventsTabAfter),
              newChat: x(e.newChat),
            },
            hasCreatedEvent: e.hasCreatedEvent === !0,
            hasOpenedEventsTab: e.hasOpenedEventsTab === !0,
            windowStartSec: x(e.windowStartSec),
          };
    }
    function D(e) {
      r("WAWebUserPrefsStore").set(
        u,
        babelHelpers.extends({}, e.counts, {
          hasCreatedEvent: e.hasCreatedEvent,
          hasOpenedEventsTab: e.hasOpenedEventsTab,
          windowStartSec: e.windowStartSec,
        }),
      );
    }
    function x(e) {
      return typeof e == "number" && Number.isFinite(e) && e > 0 ? e : 0;
    }
    ((l.SharableEventNewBadgeEntryPoint = e),
      (l.SharableEventNewBadgeImpression = s),
      (l.recordSharableEventNewBadgeImpression = h),
      (l.recordSharableEventCreatedForNewBadge = y),
      (l.recordSharableEventsTabOpenedForNewBadge = C),
      (l.hasOpenedSharableEventsTabForNewBadge = b),
      (l.hasCreatedSharableEventForNewBadge = v),
      (l.subscribeToSharableEventCreatedForNewBadge = S),
      (l.subscribeToSharableEventsTabOpenedForNewBadge = R),
      (l.isSharableEventNewBadgeShown = L));
  },
  98,
);
