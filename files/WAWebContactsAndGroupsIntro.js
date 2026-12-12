__d(
  "WAWebContactsAndGroupsIntro",
  [
    "WALogger",
    "WAWebContactsAndGroupsLastSeen",
    "WAWebNux",
    "WAWebNuxSync",
    "WAWebUserPrefsNuxPreferences",
    "WAWebUserPrefsStore",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = "WAContactsAndGroupsIntroSeen",
      c = !0;
    function d() {
      if (!_()) return !1;
      var e = r("WAWebUserPrefsStore").getUser(u) === !0,
        t = o("WAWebUserPrefsNuxPreferences").nuxExistsInNuxSync(
          o("WAWebNux").NuxSyncKey.WEB_CONTACTS_AND_GROUPS_INTRO,
        );
      return (
        t || p(),
        e || t
          ? (r("WAWebUserPrefsStore").setUser(u, !0), !1)
          : (r("WAWebUserPrefsStore").setUser(u, !0),
            m(
              o(
                "WAWebContactsAndGroupsLastSeen",
              ).getContactsAndGroupsLastSeenBeforeThisVisit() > 0,
              c,
            ))
      );
    }
    function m(e, t) {
      return t || !e;
    }
    function p() {
      r("WAWebNuxSync")
        .acknowledgeNux(o("WAWebNux").NuxSyncKey.WEB_CONTACTS_AND_GROUPS_INTRO)
        .catch(function (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[contacts-and-groups] intro seen not synced",
                ])),
            )
            .catching(r("getErrorSafe")(t));
        });
    }
    function _() {
      try {
        return r("justknobx")._("9174");
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[contacts-and-groups] intro knob unreadable, no intro",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          !1
        );
      }
    }
    ((l.takeContactsAndGroupsIntroTurn = d),
      (l.shouldShowContactsAndGroupsIntro = m));
  },
  98,
);
