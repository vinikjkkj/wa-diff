__d(
  "WAWebContactsAndGroupsIntro",
  [
    "WALogger",
    "WAWebContactsAndGroupsLastSeen",
    "WAWebUserPrefsStore",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = "WAContactsAndGroupsIntroSeen",
      u = !0;
    function c() {
      return !m() || r("WAWebUserPrefsStore").getUser(s) === !0
        ? !1
        : (r("WAWebUserPrefsStore").setUser(s, !0),
          d(
            o(
              "WAWebContactsAndGroupsLastSeen",
            ).getContactsAndGroupsLastSeenBeforeThisVisit() > 0,
            u,
          ));
    }
    function d(e, t) {
      return t || !e;
    }
    function m() {
      try {
        return r("justknobx")._("9174");
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[contacts-and-groups] intro knob unreadable, no intro",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
          !1
        );
      }
    }
    ((l.takeContactsAndGroupsIntroTurn = c),
      (l.shouldShowContactsAndGroupsIntro = d));
  },
  98,
);
