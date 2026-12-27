__d(
  "EventsManagerALAnalyticsSurface",
  [
    "EventsManagerRootLoggingContext",
    "SignalsLoggingBoundary.react",
    "Surface.react",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e.useContext,
      c = s.createContext(null),
      d = s.createContext(null),
      m = s.createContext(null);
    function p() {
      return { component: u(m), module: u(d), page: u(c) };
    }
    function _(e, t, n) {
      var o;
      return (
        e === void 0 && (e = null),
        e !== null && (o = e) != null && o.surface
          ? s.jsx(
              r("Surface.react"),
              babelHelpers.extends({}, e, { children: t }),
            )
          : s.jsx(r("SignalsLoggingBoundary.react"), { scope: n, children: t })
      );
    }
    _.displayName = _.name + " [from " + i.id + "]";
    function f(e, t, n, r, a, i, l) {
      (t === void 0 && (t = null), a === void 0 && (a = ""));
      var s = o(
          "EventsManagerRootLoggingContext",
        ).useEventsManagerLoggingContext(),
        u = s.flowID,
        c = s.selectedDatasourceID,
        d = l != null ? l : c,
        m = {};
      return (
        d != null && (m.selected_datasource_id = d),
        u != null && (m.flow_id = u),
        e
          ? {
              capability: t,
              metadata: babelHelpers.extends({}, n, m),
              surface: a !== "" ? r + ":" + a : r,
              uiEventMetadata: { click: babelHelpers.extends({}, i, m) },
            }
          : null
      );
    }
    function g(e) {
      var t = e.autologOnly,
        n = t === void 0 ? !1 : t,
        r = e.capability,
        a = e.children,
        i = e.clickEventMetadata,
        l = e.component,
        u = e.componentKey,
        c = u === void 0 ? "" : u,
        d = e.shareSelectedDatasourceID,
        p = d === void 0 ? !0 : d,
        g = e.visibleEventMetadata,
        h = o(
          "EventsManagerRootLoggingContext",
        ).useEventsManagerLoggingContext(),
        y = h.setSelectedDatasourceID,
        C = i == null ? void 0 : i.selectedDatasourceID;
      p && C != null && y(C);
      var b = f(n, r, g != null ? g : {}, l, c, i != null ? i : {}, C);
      return s.jsx(m.Provider, { value: l, children: _(b, a, l) });
    }
    g.displayName = g.name + " [from " + i.id + "]";
    function h(e) {
      var t = e.autologOnly,
        n = t === void 0 ? !1 : t,
        r = e.children,
        a = e.clickEventMetadata,
        i = e.module,
        l = e.moduleKey,
        u = l === void 0 ? "" : l,
        c = e.selectedDatasourceID,
        m = o(
          "EventsManagerRootLoggingContext",
        ).useEventsManagerLoggingContext(),
        p = m.setSelectedDatasourceID;
      c != null && p(c);
      var g = f(n, void 0, {}, i, u, a != null ? a : {}, c);
      return s.jsx(d.Provider, { value: i, children: _(g, r, i) });
    }
    function y(e) {
      var t = e.children,
        n = e.page;
      return s.jsx(c.Provider, {
        value: n,
        children: s.jsx(r("SignalsLoggingBoundary.react"), {
          scope: n,
          children: t,
        }),
      });
    }
    ((y.displayName = y.name + " [from " + i.id + "]"),
      (l.useEventsManagerALHierarchy = p),
      (l.EventsManagerALAnalyticsComponent = g),
      (l.EventsManagerALAnalyticsModule = h),
      (l.EventsManagerALAnalyticsPage = y));
  },
  98,
);
