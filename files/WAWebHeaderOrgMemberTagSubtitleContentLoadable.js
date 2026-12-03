__d(
  "WAWebHeaderOrgMemberTagSubtitleContentLoadable",
  [
    "JSResourceForInteraction",
    "WAWebContactGetters",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "WAWebUserSubtitle.react",
    "react",
    "useWAWebContactValues",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.createContext,
      d = u.useContext,
      m = c(null),
      p = r("WAWebLazyLoadedRetriable")(async function () {
        return r("JSResourceForInteraction")(
          "WAWebHeaderOrgMemberTagSubtitleContent.react",
        )
          .__setRef("WAWebHeaderOrgMemberTagSubtitleContentLoadable")
          .load();
      }, "OrgMemberTagSubtitleContent"),
      _ = r("WAWebLoadable")({
        loader: p,
        loading: function () {
          return s.jsx(g, {});
        },
        renderLoadingImmediately: !0,
      });
    function f(e) {
      var t = e.orgMemberLid,
        n = e.presence,
        r = e.userSubtitle;
      return s.jsx(m.Provider, {
        value: r,
        children: s.jsx(_, { orgMemberLid: t, presence: n, userSubtitle: r }),
      });
    }
    f.displayName = f.name + " [from " + i.id + "]";
    function g() {
      var e,
        t = d(m),
        n =
          (e = o("useWAWebContactValues").useOptionalContactValues(
            t == null ? void 0 : t.contactId,
            [o("WAWebContactGetters").getIsBusiness],
          )) != null
            ? e
            : [!1],
        a = n[0];
      return t == null || a
        ? null
        : s.jsx(r("WAWebUserSubtitle.react"), { userSubtitle: t });
    }
    ((g.displayName = g.name + " [from " + i.id + "]"), (l.default = f));
  },
  98,
);
