__d(
  "WAWebBizBroadcastProCampaignTableQuery",
  [
    "CometRelay",
    "WAWebBizBroadcastProCampaignTableQuery.graphql",
    "WAWebBizBroadcastProLiveCampaignsContext",
    "WAWebBusinessBroadcastProHomeFlowBoundary",
    "react",
    "useWAWebBizBroadcastProCampaignTablePagination",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["queryRef"],
      s = ["backingWabaRef", "proHomeQueryRef", "queryRef"],
      u,
      c,
      d = c || (c = o("react")),
      m = c,
      p = m.useEffect,
      _ = m.useMemo,
      f = m.useState,
      g = d.createContext(null),
      h =
        u !== void 0
          ? u
          : (u = n("WAWebBizBroadcastProCampaignTableQuery.graphql"));
    function y(e) {
      var t,
        n,
        r = e.children,
        a = e.queryRef,
        i = o("CometRelay").usePreloadedQuery(h, a);
      return r(
        (t = (n = i.viewer) == null ? void 0 : n.backing_waba) != null
          ? t
          : null,
      );
    }
    y.displayName = y.name + " [from " + i.id + "]";
    function C(t) {
      var n,
        r = t.queryRef,
        a = babelHelpers.objectWithoutPropertiesLoose(t, e),
        i = o("CometRelay").usePreloadedQuery(h, r),
        l = (n = i.viewer) == null ? void 0 : n.backing_waba;
      return d.jsx(
        b,
        babelHelpers.extends({}, a, {
          backingWabaRef: l,
          proHomeQueryRef: i,
          queryRef: r,
        }),
      );
    }
    C.displayName = C.name + " [from " + i.id + "]";
    function b(e) {
      var t = e.backingWabaRef,
        n = e.proHomeQueryRef,
        r = e.queryRef,
        a = babelHelpers.objectWithoutPropertiesLoose(e, s),
        i = f(null),
        l = i[0],
        u = i[1],
        c = f([]),
        m = c[0],
        p = c[1],
        h = _(
          function () {
            return { fragmentRef: t, queryRef: r };
          },
          [t, r],
        );
      return d.jsxs(g.Provider, {
        value: h,
        children: [
          t != null
            ? d.jsx(v, { fragmentRef: t, onCampaigns: p, onResolve: u })
            : null,
          d.jsx(
            o("WAWebBizBroadcastProLiveCampaignsContext")
              .ProLiveCampaignsContext.Provider,
            {
              value: m,
              children: d.jsx(
                o("WAWebBusinessBroadcastProHomeFlowBoundary")
                  .WAWebBusinessBroadcastProHomeFlowBoundary,
                babelHelpers.extends({}, a, {
                  isProCampaignListEmpty: l,
                  proHomeQueryRef: n,
                }),
              ),
            },
          ),
        ],
      });
    }
    b.displayName = b.name + " [from " + i.id + "]";
    function v(e) {
      var t = e.fragmentRef,
        n = e.onCampaigns,
        o = e.onResolve,
        a = r("useWAWebBizBroadcastProCampaignTablePagination")(t),
        i = a.campaigns,
        l = a.hasNext,
        s = i.length === 0 && !l;
      return (
        p(
          function () {
            o(s);
          },
          [s, o],
        ),
        p(
          function () {
            n(i);
          },
          [i, n],
        ),
        null
      );
    }
    ((v.displayName = v.name + " [from " + i.id + "]"),
      (l.useWAWebBizBroadcastProCampaignTablePagination = r(
        "useWAWebBizBroadcastProCampaignTablePagination",
      )),
      (l.ProCampaignTablePaginationContext = g),
      (l.proCampaignTableQuery = h),
      (l.WAWebBizBroadcastProCampaignTableQueryReader = y),
      (l.WAWebBizBroadcastProHomeQueryReader = C));
  },
  98,
);
