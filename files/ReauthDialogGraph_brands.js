__d(
  "ReauthDialogGraph.brands",
  [
    "errorCode",
    "AdsInterfacesLogger",
    "AdsManagerInProductAuthenticationContext",
    "AsyncRequest",
    "BusinessGraphApiSecuredActionLaunchHelper",
    "CometErrorOverlay",
    "CometPlaceholder.react",
    "CometRelayEnvironmentProvider",
    "CometTransientDialogProvider.react",
    "DOM",
    "ErrorAPIConverter.brands",
    "GeoPageSpinner.react",
    "JSResource",
    "JSResourceForInteraction",
    "OutsideExceptionKeyCommandListener.react",
    "Promise",
    "QE2Logger",
    "ReactDOM",
    "XAdsBusinessIntegrity2FacAuthenticationController",
    "lazyLoadComponent",
    "qex",
    "react",
    "useCometLazyDialog",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c = u || (u = o("react")),
      d = u,
      m = d.useEffect,
      p = d.useRef,
      _ = d.useState,
      f = r("lazyLoadComponent")(
        r("JSResource")("BusinessReauthenticateV2.brands.react").__setRef(
          "ReauthDialogGraph.brands",
        ),
      ),
      g = r("JSResourceForInteraction")(
        "BusinessReauthenticateV3DialogBridge.react",
      ).__setRef("ReauthDialogGraph.brands"),
      h = [2859009, 2859039, 2136001],
      y = function (a, i) {
        return new (e || (e = n("Promise")))(function (e, t) {
          var n;
          if ((n = r("qex")._("5385")) != null && n)
            o("CometErrorOverlay").injectComponent(function (n) {
              return c.jsx(r("CometRelayEnvironmentProvider"), {
                children: c.jsx(r("OutsideExceptionKeyCommandListener.react"), {
                  children: c.jsx(r("CometTransientDialogProvider.react"), {
                    children: c.jsx(R, {
                      businessID: i,
                      hash: a,
                      onSuccess: function () {
                        (e(), n());
                      },
                      onUserClose: function () {
                        (t(), n());
                      },
                    }),
                  }),
                }),
              });
            });
          else {
            var l = o("ReactDOM").createRoot(r("DOM").create("div"));
            l.render(c.jsx(S, { hash: a, onSuccess: e, onUserClose: t }));
          }
        });
      },
      C = function (t, n) {
        return t().catch(function (e) {
          if (
            h.indexOf(
              o("ErrorAPIConverter.brands").fromAPI(e).error_subcode,
            ) !== -1 &&
            r("BusinessGraphApiSecuredActionLaunchHelper")
              .enable_graph_api_reauth
          ) {
            var a, i, l;
            o("QE2Logger").logExposureForBusiness(
              "hvbm_site_security_graph",
              n,
            );
            var s =
              (e == null || (a = e.error_data) == null ? void 0 : a.hash) !==
              void 0
                ? e == null || (i = e.error_data) == null
                  ? void 0
                  : i.hash
                : e == null ||
                    (l = e.error) == null ||
                    (l = l.error_data) == null
                  ? void 0
                  : l.hash;
            return y(s, n)
              .then(t)
              .catch(function (e) {
                throw e;
              });
          } else throw e;
        });
      },
      b = function (t, n) {
        return t().catch(function (e) {
          var a,
            i = e == null || (a = e.source) == null ? void 0 : a.code;
          if (
            i != null &&
            h.indexOf(i) !== -1 &&
            r("BusinessGraphApiSecuredActionLaunchHelper")
              .enable_graph_api_reauth
          )
            return (
              o("QE2Logger").logExposureForBusiness(
                "hvbm_site_security_graph",
                n,
              ),
              y(void 0, n)
                .then(t)
                .catch(function (e) {
                  throw e;
                })
            );
          throw e;
        });
      };
    function v(e) {
      return e().catch(function (t) {
        var n,
          r = t == null || (n = t.source) == null ? void 0 : n.code;
        if (
          (r != null && h.indexOf(r) !== -1) ||
          h.indexOf(o("ErrorAPIConverter.brands").fromAPI(t).code) !== -1
        )
          return y()
            .then(e)
            .catch(function (e) {
              throw e;
            });
        throw t;
      });
    }
    function S(e) {
      var t = e.hash,
        n = e.onSuccess,
        o = e.onUserClose,
        a = _(null),
        l = a[0],
        s = a[1];
      return (
        m(function () {
          r("AdsInterfacesLogger").log({
            eventName: "bi_graph_api_2fa_auth_modal_open",
          });
          var e = r("XAdsBusinessIntegrity2FacAuthenticationController")
            .getURIBuilder()
            .getURI();
          new (r("AsyncRequest"))()
            .setURI(e)
            .setMethod("GET")
            .setReadOnly(!0)
            .setHandler(function (e) {
              s(e.payload);
            })
            .setErrorHandler(function () {})
            .send();
        }, []),
        l == null
          ? c.jsx(r("GeoPageSpinner.react"), {})
          : c.jsx(r("CometPlaceholder.react"), {
              fallback: c.jsx(r("GeoPageSpinner.react"), {}),
              name: i.id,
              children: c.jsx(
                r("AdsManagerInProductAuthenticationContext").Provider,
                {
                  value: { isInAdsManager: !0, showSuccessModalOnComplete: !1 },
                  children: c.jsx(
                    f,
                    babelHelpers.extends({}, l, {
                      hash: t,
                      isAsync: !1,
                      isGraph: !0,
                      onGraphSuccess: n,
                      onUserClose: o,
                      shouldHideOnSuccess: !0,
                    }),
                  ),
                },
              ),
            })
      );
    }
    S.displayName = S.name + " [from " + i.id + "]";
    function R(e) {
      var t = e.businessID,
        n = e.hash,
        o = e.onSuccess,
        a = e.onUserClose,
        i = r("useCometLazyDialog")(g, function () {
          return c.jsx(r("GeoPageSpinner.react"), {});
        }),
        l = i[0],
        s = p(!0);
      return (
        m(
          function () {
            (s.current && l({ businessID: t, hash: n, onSuccess: o }, a),
              (s.current = !1));
          },
          [l, t, n, o, a],
        ),
        null
      );
    }
    ((R.displayName = R.name + " [from " + i.id + "]"),
      (l.showReauthUI = y),
      (l.requestWithReauthHandling = C),
      (l.requestWithReauthHandlingGraphQl = b),
      (l.requestWithReauthHandlingDevX = v));
  },
  98,
);
