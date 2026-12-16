__d(
  "MAIBAL4AdAccountContext",
  [
    "BSHSharedAdAccountContext",
    "FBLogger",
    "MAIBASurfaceConfig",
    "MAIBASurfaceContext",
    "isMAIBAUnifiedThreadsEnabled",
    "react",
    "useFetchAdAccounts",
    "useMAIBAL4AdAccountContext",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["children"],
      s,
      u = s || (s = o("react")),
      c = s,
      d = c.useContext,
      m = c.useEffect,
      p = c.useMemo,
      _ = c.useRef;
    function f(e) {
      var t,
        n = e.children,
        a = e.currentAdAccountDetails,
        i = e.currentAdAccountID,
        l = e.customAnalyticsBusinessID,
        s = e.isUserLoggedInToAdAccount,
        c = e.l4QueryFetchKey,
        f = e.onAdAccountSelected,
        g = e.shouldFallbackToRandomAccount,
        h = g === void 0 ? !1 : g,
        y = o("MAIBASurfaceContext").useMAIBASurfaceContext(),
        C = y.autoLoggingTool,
        b = o("MAIBASurfaceConfig").isMBSSurfaceTool(C),
        v = C === "Facebook Ad Center",
        S = C === "Business Support",
        R = C === "WhatsApp Manager" || C === "WA Manager Marketing Campaign",
        L = C === "DIRECT_SUPPORT",
        E = C === "Monetization Manager",
        k = d(r("BSHSharedAdAccountContext")),
        I =
          S && (t = k == null ? void 0 : k.currentAdAccountID) != null ? t : i,
        T = S || l != null ? !1 : s,
        D = o("useFetchAdAccounts").useInitialAdAccountSelection(
          I,
          T,
          h,
          b,
          v,
          c,
          l,
        ),
        x = D.adAccount,
        $ = D.adAccountOptions,
        P = D.initialFetchedCount;
      !T &&
        P === 0 &&
        l == null &&
        r("FBLogger")("MAIBA L4 Ad account context").warn(
          "No ad account found",
        );
      var N = a == null ? void 0 : a.currency,
        M = a == null ? void 0 : a.timezoneId,
        w = N != null || M != null,
        A = _(f);
      m(
        function () {
          A.current = f;
        },
        [f],
      );
      var F = o("useFetchAdAccounts").useCommitAccountPayload(),
        O = k == null ? void 0 : k.onAdAccountSelected,
        B = p(
          function () {
            var e,
              t =
                !R &&
                !L &&
                !E &&
                !r("isMAIBAUnifiedThreadsEnabled")() &&
                $ == null &&
                (x == null ? void 0 : x.id) == null &&
                !T &&
                P > 1,
              n =
                !R &&
                !L &&
                !E &&
                (v ||
                  S ||
                  $ != null ||
                  (!T && (x == null ? void 0 : x.id) != null)) &&
                P > 1;
            return {
              adAccountOptions: $,
              onAdAccountSelected: function (n) {
                (F(n), A.current(n.id, t), O == null || O(n.id));
              },
              selectedAdAccount:
                w && x.id === i
                  ? babelHelpers.extends({}, x, {
                      currency: (e = x.currency) != null ? e : N,
                      timezoneID: M,
                    })
                  : x,
              shouldShowL4AccountSelectorPage: t,
              shouldShowL4AccountSwitcher: n,
            };
          },
          [x, $, F, i, T, N, M, w, P, S, L, v, E, R, O],
        );
      return u.jsx(
        o("useMAIBAL4AdAccountContext").MAIBAL4AdAccountContext.Provider,
        { value: B, children: n },
      );
    }
    f.displayName = f.name + " [from " + i.id + "]";
    function g(t) {
      var n = t.children,
        r = babelHelpers.objectWithoutPropertiesLoose(t, e),
        a = d(o("useMAIBAL4AdAccountContext").MAIBAL4AdAccountContext);
      return a != null
        ? u.jsx(
            o("useMAIBAL4AdAccountContext").MAIBAL4AdAccountContext.Provider,
            { value: a, children: n },
          )
        : u.jsx(f, babelHelpers.extends({}, r, { children: n }));
    }
    ((g.displayName = g.name + " [from " + i.id + "]"),
      (l.MAIBAL4AdAccountContextProvider = g),
      (l.useMAIBAL4AdAccountContext = o(
        "useMAIBAL4AdAccountContext",
      ).useMAIBAL4AdAccountContext));
  },
  98,
);
