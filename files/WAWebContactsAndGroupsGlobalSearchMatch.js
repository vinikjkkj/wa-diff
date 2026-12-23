__d(
  "WAWebContactsAndGroupsGlobalSearchMatch",
  [
    "WATimeUtils",
    "WAWebChatCollection",
    "WAWebContactCollection",
    "WAWebContactCollectionUtils",
    "WAWebContactSearchGatingUtils",
    "WAWebFrontendChatGetters",
    "WAWebL10NAccentFold",
    "WAWebNoop",
    "WAWebPhoneNumberSearch",
    "WAWebPonyfillsIdleCallback",
    "WAWebUnnamedGroupSearch",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = o("WAWebL10NAccentFold").accentFold(e.trim());
      return n === ""
        ? (t(!1), r("WAWebNoop"))
        : s(function (e) {
            return u(n, e);
          }, t);
    }
    function s(e, t) {
      var n = 0,
        r = o("WATimeUtils").monotonicTime(),
        a = e({
          elapsedMs: function () {
            return n + o("WATimeUtils").monotonicTimeSince(r);
          },
        }),
        i = null,
        l = function (s) {
          r = o("WATimeUtils").monotonicTime();
          for (var e = a.next(); e.done !== !0 && s.timeRemaining() > 0; )
            e = a.next();
          ((n += o("WATimeUtils").monotonicTimeSince(r)),
            e.done === !0
              ? ((i = null), t(e.value))
              : (i = o("WAWebPonyfillsIdleCallback").requestIdleCallback(l)));
        };
      return (
        (i = o("WAWebPonyfillsIdleCallback").requestIdleCallback(l)),
        function () {
          i != null &&
            (o("WAWebPonyfillsIdleCallback").cancelIdleCallback(i), (i = null));
        }
      );
    }
    function* u(e, t) {
      var n = o("WAWebPhoneNumberSearch").numberSearch(e),
        r = new Map();
      for (var a of o("WAWebChatCollection")
        .ChatCollection.getModelsArray()
        .slice()) {
        if (o("WAWebFrontendChatGetters").getShouldAppearInList(a)) {
          if (
            a.contact.searchMatchExact(e, n) != null ||
            o("WAWebUnnamedGroupSearch").searchMatchUnnamedGroupExact(a, e) !=
              null
          )
            return !0;
          d(r, a.contact);
        }
        yield;
      }
      for (var i of o("WAWebContactCollection")
        .ContactCollection.getModelsArray()
        .slice()) {
        if (
          o("WAWebContactCollectionUtils").passesContactFilter(i, {
            showMe: !0,
          })
        ) {
          if (i.searchMatchPrefix(e, n) != null) return !0;
          d(r, i);
        }
        yield;
      }
      return yield* c(Array.from(r.values()), e, t);
    }
    function* c(e, t, n) {
      if (
        !o("WAWebContactSearchGatingUtils").canTermsMeetFuzzySearchThreshold(
          t.split(/\s+/).filter(Boolean),
        )
      )
        return !1;
      var r =
          o("WAWebContactSearchGatingUtils").getFuzzySearchTimeoutThreshold() *
          1e3,
        a = n.elapsedMs(),
        i = function () {
          return n.elapsedMs() - a > r;
        };
      for (var l of e) {
        if (i()) return null;
        if (l.searchMatchFuzzy(t) != null) return !0;
        yield;
      }
      return i() ? null : !1;
    }
    function d(e, t) {
      var n = t.id.toString();
      e.has(n) || e.set(n, t);
    }
    l.findGlobalSearchMatch = e;
  },
  98,
);
