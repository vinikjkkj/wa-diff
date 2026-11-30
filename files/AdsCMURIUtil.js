__d(
  "AdsCMURIUtil",
  [
    "invariant",
    "AdsCMEditingUtils",
    "AdsCMStateConfig",
    "AdsCMURLValuesMap",
    "AdsManagerURIUtils",
    "AssetLibraryUtils.brands",
    "URI",
    "XAdsCMAccountSettingsPageController",
    "XAdsCMAccountsPageController",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = o("AdsManagerURIUtils")
        .getXAdsCMControllerURI("unknown", null, {})
        .getPath(),
      c = {},
      d = {},
      m = function (t) {
        return t;
      },
      p = new (e || (e = r("URI")))(window.location.href);
    ((d[r("AdsCMStateConfig").getKey("ACCOUNT_ID")] = { name: "act" }),
      (d[r("AdsCMStateConfig").getKey("ADGROUP_ID")] = { name: "adgroup_id" }),
      (d[r("AdsCMStateConfig").getKey("CAMPAIGN")] = { name: "ad_set" }),
      (d[r("AdsCMStateConfig").getKey("CAMPAIGN_GROUP")] = {
        name: "campaign",
      }),
      (d[r("AdsCMStateConfig").getKey("CF_LINK_ORIGIN")] = {
        name: "cf_link_origin",
      }),
      (d[r("AdsCMStateConfig").getKey("PAGE")] = { name: "page" }),
      (d[r("AdsCMStateConfig").getKey("PAGE_ID")] = { name: "pid" }),
      (d[r("AdsCMStateConfig").getKey("PREFILLED_ADGROUP_ID")] = {
        name: "prefilled_adgroup_id",
      }),
      (d[r("AdsCMStateConfig").getKey("TAB")] = { name: "tab" }),
      (d[r("AdsCMStateConfig").getKey("SORT")] = { name: "sort" }),
      (d[r("AdsCMStateConfig").getKey("OFFSET")] = { name: "offset" }),
      (d[r("AdsCMStateConfig").getKey("CURRENT_IDS")] = {
        name: "ids",
        transformToQuery: function (t) {
          return t.join(",");
        },
        transformToState: function (t) {
          return t.split(",");
        },
      }),
      (d[r("AdsCMStateConfig").getKey("OFFSET")] = { name: "offset" }),
      (d[r("AdsCMStateConfig").getKey("TRANSACTION_ID")] = { name: "txid" }),
      (d[r("AdsCMStateConfig").getKey("TRANSACTION_TYPE")] = {
        name: "tx_type",
      }),
      (d[r("AdsCMStateConfig").getKey("CONVERSION_PIXEL_ID")] = {
        name: "conversion_pixel_id",
      }),
      (d[r("AdsCMStateConfig").getKey("MODAL")] = {
        name: "modal",
        transformToQuery: function (t) {
          return t.toLowerCase();
        },
        transformToState: function (t) {
          return t.toUpperCase();
        },
      }),
      (d[r("AdsCMStateConfig").getKey("EDITING")] = {
        name: "editing",
        transformToQuery: o("AdsCMEditingUtils").getURLParamFromState,
        transformToState: o("AdsCMEditingUtils").getStateFromURLParam,
      }));
    var _ = [
        o("AdsManagerURIUtils")
          .getXAdsCMControllerURI("unknown", null, {})
          .getPath(),
        r("XAdsCMAccountSettingsPageController")
          .getURIBuilder()
          .getURI()
          .getPath(),
        r("XAdsCMAccountsPageController").getURIBuilder().getURI().getPath(),
        o("AssetLibraryUtils.brands").getAudienceManagerURIPath(),
        o("AssetLibraryUtils.brands").getMediaLibraryURIPath(),
      ],
      f = [
        "artillery_sample",
        "cache",
        "channel",
        "invalidate",
        "tip",
        "validate",
        "buying_type",
        "campaign_performance_nux",
        "ids",
        "destination",
        "__DEV__",
        "dispatcherevents",
        "dt_exclusion_nux",
        "gk_disable",
        "gk_enable",
        "graph_api_debugger",
        "graph_view",
        "js_debug",
        "keck",
        "mh_function_visitor_off",
        "mh_function_visitor_on",
        "mh_p_content_refs",
        "mh_p_function_visitor",
        "mh_p_inline_require",
        "mh_p_min",
        "monkey_patch",
        "no_redirect",
        "prod",
        "qe",
        "react_perf",
        "regulated_categories",
        "rf_prediction_id",
        "showlog",
        "svlog",
        "teak_sample",
        "ux",
        "wirehog_sample",
        "wizard_name",
        "support_state",
        "support_topic",
        "nav_entry_point",
        "nav_source",
      ];
    for (var g in d) {
      var h = d[g];
      ((h.transform = h.transformToQuery || m),
        (c[h.name] = { name: g, transform: h.transformToState || m }));
    }
    function y(e, t) {
      var n = {};
      for (var r in t) {
        var o = t[r],
          a = e[r];
        if (a && o != null) {
          var i;
          n[a.name] = ((i = a.transform) != null ? i : m)(o);
        }
      }
      return n;
    }
    function C(e) {
      return e in r("AdsCMURLValuesMap") ? r("AdsCMURLValuesMap")[e] : e;
    }
    function b(e) {
      p = e;
    }
    function v(e, t) {
      return (
        e.getUnqualifiedURI().toString() === t.getUnqualifiedURI().toString()
      );
    }
    function S(e) {
      return e.getPath().startsWith(u);
    }
    function R(e) {
      for (var t in r("AdsCMURLValuesMap"))
        if (r("AdsCMURLValuesMap")[t] === e) return t;
      return e;
    }
    function L(e, t) {
      for (var n in r("AdsCMURLValuesMap"))
        if (r("AdsCMURLValuesMap")[n] === e)
          if (e === "history")
            switch (t) {
              case "account":
              case "accounts":
                return "account_history_tab";
              case "campaign_groups":
              case "campaign_group":
                return "campaign_group_history_tab";
              case "campaigns":
              case "campaign":
                return "campaign_history_tab";
              case "ad_groups":
              case "ad_group":
                return "adgroup_history_tab";
              default:
                s(0, 5181, t);
            }
          else return n;
      return e;
    }
    function E(t) {
      var n = new (e || (e = r("URI")))(u);
      return (n.setQueryData(k(t)), n);
    }
    function k(e) {
      return y(d, e);
    }
    function I(e) {
      var t = e.getQueryData();
      return y(c, t);
    }
    function T(e) {
      var t = e.getQueryData();
      return t.pid;
    }
    function D(e) {
      var t = e.getPath().split("/");
      if (t[3]) {
        var n = R(t[3]);
        if (t[4]) return L(t[4], n);
      }
      return null;
    }
    function x(e) {
      var t = e.getQueryData(),
        n = e.getPath().split("/");
      return (
        n[3] && ((t.page = R(n[3])), n[4] && (t.tab = L(n[4], t.page))),
        t
      );
    }
    function $(t) {
      var n = babelHelpers.extends({}, t),
        o = u;
      n.page &&
        ((o += C(n.page) + "/"),
        delete n.page,
        n.tab && ((o += C(n.tab) + "/"), delete n.tab));
      var a = new (e || (e = r("URI")))(o);
      return (a.setQueryData(n), a);
    }
    function P() {
      return p;
    }
    function N() {
      return x(p);
    }
    function M() {
      return x(new (e || (e = r("URI")))(window.location.href));
    }
    function w() {
      var e = {},
        t = N(),
        n = M();
      return (
        f.forEach(function (r) {
          (r === "campaign_performance_nux" && n[r] === "0" && (t[r] = "0"),
            t[r] && (e[r] = t[r]));
        }),
        e
      );
    }
    function A(e) {
      return _.includes(e.getPath());
    }
    ((l.BASE_PATH = u),
      (l.setInitialURI = b),
      (l.areSameURIs = v),
      (l.isCMLink = S),
      (l.generateURI = E),
      (l.getStateFromURI = I),
      (l.getPageIDFromURI = T),
      (l.getTabFromURL = D),
      (l.getParamsFromURI = x),
      (l.getURIFromQueryData = $),
      (l.getInitialLoadURI = P),
      (l.getInitialLoadQueryData = N),
      (l.getParamsForCurrentURI = M),
      (l.getCarryForwardURLParams = w),
      (l.uriRequiresPageLoad = A));
  },
  98,
);
