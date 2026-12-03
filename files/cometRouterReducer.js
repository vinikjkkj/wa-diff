__d(
  "cometRouterReducer",
  [
    "CometProductAttribution",
    "CometRouterLogEventUtils",
    "FBLogger",
    "cometRouterLogger",
    "getRootRouteInfo",
    "uuidv4",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return function () {
        return t != null && t.has(e);
      };
    }
    function s(t, n, o, a, i) {
      var l = "pushView-key-" + r("uuidv4")();
      return babelHelpers.extends({}, n, {
        depth: 1,
        key: l,
        mutableState: {
          isPurged: e(l, a),
          purgePushView:
            i != null
              ? function () {
                  return i(l);
                }
              : void 0,
        },
        productAttribution: o,
        route: t,
      });
    }
    function u(e, t, n, r, o, a, i, l) {
      var u = s(t, r, o, a, l),
        c = n.main,
        d = n.pushViewStack,
        m = (d || []).concat(u);
      return (
        i != null &&
          a != null &&
          m.slice(0, Math.max(m.length - i, 0)).forEach(function (e) {
            a.add(e.key);
          }),
        babelHelpers.extends({}, n, { main: c, pushViewStack: m, routeKey: e })
      );
    }
    function c(t, n, o, a, i, l, u) {
      var c = o.pushViewStack != null ? [].concat(o.pushViewStack) : [],
        d = c.length > 0;
      if (d) {
        var m = c[c.length - 1];
        c[c.length - 1] = babelHelpers.extends({}, i, {
          depth: a ? m.depth : m.depth + 1,
          key: m.key,
          mutableState: { isPurged: e(m.key, u) },
          productAttribution: l,
          route: n,
        });
      } else
        (r("FBLogger")("comet_infra").mustfix(
          "replacePushView called without an existing push view",
        ),
          c.push(s(n, i, l, u)));
      return babelHelpers.extends({}, o, { pushViewStack: c, routeKey: t });
    }
    function d(e, t, n, o, a) {
      var i = r("getRootRouteInfo")(n).route;
      if (i.isCometRootContainer !== !0)
        throw r("FBLogger")("comet_infra").mustfixThrow(
          "Tried to load a content view into a non-root",
        );
      var l = t.hostableView;
      if (!l)
        throw r("FBLogger")("comet_infra").mustfixThrow(
          "Tried to load a content route without a contentView",
        );
      return babelHelpers.extends({}, n, {
        hosted: babelHelpers.extends({}, o, {
          mutableState: {},
          productAttribution: a,
          route: t,
        }),
        routeKey: e,
      });
    }
    function m(e, t, n, r) {
      return {
        main: babelHelpers.extends({}, n, {
          mutableState: {},
          productAttribution: r,
          route: t,
        }),
        routeKey: e,
      };
    }
    function p(e, t, n, r, a) {
      var i = o("CometProductAttribution").getRouteInfoForDispatch(t, a),
        l = i.productAttribution,
        s = r != null ? r : {},
        u = s.fromLink,
        c = s.linkContext,
        d = s.navChainContent,
        m = s.trackingNodes,
        p = o("CometProductAttribution").getProductAttributionFromRoute(
          e,
          u,
          i,
          c,
          m,
          n,
          d,
        );
      return (
        (u == null || c == null) &&
          (p = babelHelpers.extends({}, p, { 0: l == null ? void 0 : l[0] })),
        p
      );
    }
    function _(e, t, n, a, i) {
      var l = n.payload,
        s = l.dispatchedFrom,
        _ = l.productAttributionUpdateProps,
        f = l.routeInfoExtras,
        g = l.to,
        h = l.wasHistoryReplaced,
        y = p(g, t, h, _, s);
      switch (
        (r("cometRouterLogger").log({
          action: n,
          eventName: o("CometRouterLogEventUtils").CometRouterLoggingEvent
            .NAVIGATION_ACTION_EXECUTED,
        }),
        n.__type)
      ) {
        case "loadHosted":
          return d(e, g, t, f, y);
        case "replacePushView":
          return c(e, g, t, h, f, y, a);
        case "addPushView":
          return u(e, g, t, f, y, a, n.payload.pushViewStackLimit, i);
        case "loadTab":
          return m(e, g, f, y);
        default:
          throw r("FBLogger")("comet_infra").mustfixThrow(
            "Invalid action passed to cometRouterReducer: %s}",
            n.__type,
          );
      }
    }
    l.default = _;
  },
  98,
);
