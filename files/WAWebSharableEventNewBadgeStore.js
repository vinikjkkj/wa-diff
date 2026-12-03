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
      f = new Set();
    function g(e) {
      var t,
        n,
        r,
        a = E(),
        i = o("WATimeUtils").unixTime(),
        l = S(e, a);
      return L(a, i) ||
        l == null ||
        ((t = a.counts[l.countKey]) != null ? t : 0) >= l.maxCount ||
        !o("WAWebSharableEventGatingUtils").isEventsV2OnCompanionEnabled()
        ? s.None
        : (k(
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
    function h() {
      var e = E();
      e.hasCreatedEvent ||
        (k(babelHelpers.extends({}, e, { hasCreatedEvent: !0 })),
        f.forEach(function (e) {
          return e();
        }));
    }
    function y() {
      var e = E();
      e.hasOpenedEventsTab ||
        k(babelHelpers.extends({}, e, { hasOpenedEventsTab: !0 }));
    }
    function C() {
      return E().hasCreatedEvent;
    }
    function b(e) {
      return (
        f.add(e),
        function () {
          f.delete(e);
        }
      );
    }
    function v(e, t) {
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
    function S(t, n) {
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
          : { countKey: R(t), impression: s.BeforeCreation, maxCount: c };
    }
    function R(t) {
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
    function L(e, t) {
      return e.windowStartSec !== _ && t - e.windowStartSec >= p;
    }
    function E() {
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
              attachmentTray: I(e.attachmentTray),
              eventsTab: I(e.eventsTab),
              eventsTabAfter: I(e.eventsTabAfter),
              newChat: I(e.newChat),
            },
            hasCreatedEvent: e.hasCreatedEvent === !0,
            hasOpenedEventsTab: e.hasOpenedEventsTab === !0,
            windowStartSec: I(e.windowStartSec),
          };
    }
    function k(e) {
      r("WAWebUserPrefsStore").set(
        u,
        babelHelpers.extends({}, e.counts, {
          hasCreatedEvent: e.hasCreatedEvent,
          hasOpenedEventsTab: e.hasOpenedEventsTab,
          windowStartSec: e.windowStartSec,
        }),
      );
    }
    function I(e) {
      return typeof e == "number" && Number.isFinite(e) && e > 0 ? e : 0;
    }
    ((l.SharableEventNewBadgeEntryPoint = e),
      (l.SharableEventNewBadgeImpression = s),
      (l.recordSharableEventNewBadgeImpression = g),
      (l.recordSharableEventCreatedForNewBadge = h),
      (l.recordSharableEventsTabOpenedForNewBadge = y),
      (l.hasCreatedSharableEventForNewBadge = C),
      (l.subscribeToSharableEventCreatedForNewBadge = b),
      (l.isSharableEventNewBadgeShown = v));
  },
  98,
);
