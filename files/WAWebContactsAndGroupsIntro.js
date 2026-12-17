__d(
  "WAWebContactsAndGroupsIntro",
  [
    "WALogger",
    "WAWebContactsAndGroupsLastSeen",
    "WAWebL10N",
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
      c = !1,
      d = new Set(["ur_PK"]);
    function m() {
      if (!f()) return !1;
      var e = o("WAWebUserPrefsNuxPreferences").nuxExistsInNuxSync(
        o("WAWebNux").NuxSyncKey.WEB_CONTACTS_AND_GROUPS_INTRO,
      );
      e || _();
      var t = r("WAWebUserPrefsStore").getUser(u) === !0;
      return (
        r("WAWebUserPrefsStore").setUser(u, !0),
        t || e || d.has(r("WAWebL10N").getLocale())
          ? !1
          : p(
              o(
                "WAWebContactsAndGroupsLastSeen",
              ).getContactsAndGroupsLastSeenBeforeThisVisit() > 0,
              c,
            )
      );
    }
    function p(e, t) {
      return t || !e;
    }
    function _() {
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
    function f() {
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
    ((l.takeContactsAndGroupsIntroTurn = m),
      (l.shouldShowContactsAndGroupsIntro = p));
  },
  98,
);
