__d(
  "WAWebOpenOrgAdminFlowAction",
  [
    "fbt",
    "WALogger",
    "WAWebDrawerManager",
    "WAWebDrawerManagerContext",
    "WAWebOrgAdminFlowLoadable",
    "WDSToast.react",
    "react",
    "useWAWebOrgInfoDisplayEnabled",
    "useWAWebViewerAdministersAnyOrg",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = u || (u = o("react")),
      d = u,
      m = d.useEffect,
      p = d.useEffectEvent,
      _ = d.useRef,
      f = o("WAWebDrawerManager").createOwnedDrawerClose("mid");
    function g(t, n) {
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "[org-admin] opened Admin Hub page=",
            "",
          ])),
        n != null ? n : "default",
      );
      var r = null;
      o("WAWebDrawerManager").DrawerManager.openDrawerMid(
        c.jsx(y, {
          getDrawerId: function () {
            return r;
          },
          initialOrganizationID: t,
          initialPage: n,
        }),
        {
          disableRotateFocus: !0,
          onDrawerIdAssigned: function (t) {
            ((r = t), f.onDrawerIdAssigned(t));
          },
          transition: "none",
        },
      );
    }
    function h() {
      f.close();
    }
    function y(e) {
      var t = e.getDrawerId,
        n = e.initialOrganizationID,
        a = e.initialPage,
        i = r("useWAWebOrgInfoDisplayEnabled")(),
        l = r("useWAWebViewerAdministersAnyOrg")(i),
        u = o("WAWebDrawerManagerContext").useMiddleDrawerManagerContext(),
        d = o("WDSToast.react").useWDSToast(),
        f = d.showToast,
        g = _(!1),
        h = p(function () {
          i && f({ message: s._(/*BTDS*/ "") });
        });
      return (
        m(
          function () {
            (!l && g.current && h(), (g.current = l));
          },
          [l],
        ),
        m(
          function () {
            if (!(l || u == null)) {
              var e = t();
              e != null && u.isCurrentDrawer(e) && u.closeDrawer(e);
            }
          },
          [t, l, u],
        ),
        l
          ? c.jsx(r("WAWebOrgAdminFlowLoadable"), {
              initialOrganizationID: n,
              initialPage: a,
            })
          : null
      );
    }
    ((y.displayName = y.name + " [from " + i.id + "]"),
      (l.openOrgAdminFlow = g),
      (l.closeOrgAdminFlow = h));
  },
  226,
);
