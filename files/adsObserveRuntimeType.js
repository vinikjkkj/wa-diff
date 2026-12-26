__d(
  "adsObserveRuntimeType",
  ["JSResource", "gkx", "justknobx", "runtimeTypeRecorderLoadTiming"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("JSResource")("runtimeTypeRecorder").__setRef(
        "adsObserveRuntimeType",
      ),
      s = null,
      u = null,
      c = 0;
    function d() {
      return (s != null || (s = e.getModuleIfRequired()), s);
    }
    function m() {
      return o("runtimeTypeRecorderLoadTiming")
        .whenRecorderMayLoad()
        .then(function () {
          return e.load();
        });
    }
    function p(e) {
      var t = d();
      if (t != null) {
        e(t);
        return;
      }
      c >= o("runtimeTypeRecorderLoadTiming").MAX_RECORDS_BEFORE_LOAD ||
        (c++,
        u != null ||
          (u = m().then(
            function (e) {
              return ((s = e), e);
            },
            function (e) {
              throw ((u = null), (c = 0), e);
            },
          )),
        u.then(e).catch(function () {}));
    }
    var _ = new Map([
      [
        "page_post_response",
        function () {
          return r("justknobx")._("3419");
        },
      ],
      [
        "page_post_validation_cast",
        function () {
          return r("justknobx")._("3441");
        },
      ],
      [
        "page_post_ig_media_cast",
        function () {
          return r("justknobx")._("4701");
        },
      ],
      [
        "page_post_selector_cast",
        function () {
          return r("justknobx")._("5909");
        },
      ],
      [
        "ig_media_converter_input",
        function () {
          return r("justknobx")._("3634");
        },
      ],
      [
        "page_post_sponsor_tags",
        function () {
          return r("justknobx")._("6107");
        },
      ],
      [
        "page_post_feed_item",
        function () {
          return r("justknobx")._("6108");
        },
      ],
      [
        "page_post_tofu_row",
        function () {
          return r("justknobx")._("6219");
        },
      ],
      [
        "partnership_ads_content_search_fb_post",
        function () {
          return r("justknobx")._("6376");
        },
      ],
      [
        "page_post_bc_sponsored_post",
        function () {
          return r("justknobx")._("6377");
        },
      ],
      [
        "graph_api_response",
        function () {
          return r("justknobx")._("6735");
        },
      ],
      [
        "leadgen_google_picker_callback_data",
        function () {
          return r("justknobx")._("6736");
        },
      ],
      [
        "campaign_group_tier2_growth_opportunities",
        function () {
          return r("justknobx")._("6737");
        },
      ],
      [
        "page_base_spec_default_optimization_goal_configs",
        function () {
          return r("justknobx")._("6739");
        },
      ],
      [
        "encode_ad_object_relay_ids",
        function () {
          return r("justknobx")._("6740");
        },
      ],
      [
        "events_manager_load_user_signals_key",
        function () {
          return r("justknobx")._("6741");
        },
      ],
      [
        "integrity_smart_widget_data",
        function () {
          return r("justknobx")._("6742");
        },
      ],
      [
        "pre_enforcement_policy_asset_feed_bodies",
        function () {
          return r("justknobx")._("6743");
        },
      ],
      [
        "asset_feed_mutator_asset_feed_spec",
        function () {
          return r("justknobx")._("6744");
        },
      ],
      [
        "leadgen_phone_verification_ad_objects",
        function () {
          return r("justknobx")._("6745");
        },
      ],
      [
        "ads_abstract_slider_values",
        function () {
          return r("justknobx")._("6748");
        },
      ],
      [
        "asset_feed_website_url_validator_link_urls",
        function () {
          return r("justknobx")._("6749");
        },
      ],
      [
        "any_type",
        function () {
          return r("justknobx")._("6750");
        },
      ],
      [
        "enum_value",
        function () {
          return r("justknobx")._("6770");
        },
      ],
      [
        "any_type:targeting_from_api_input",
        function () {
          return r("justknobx")._("6806");
        },
      ],
      [
        "any_type:targeting_from_api_output",
        function () {
          return r("justknobx")._("6807");
        },
      ],
      [
        "any_type:ig_account_relay_override_users",
        function () {
          return r("justknobx")._("6808");
        },
      ],
      [
        "enum_value:url_filter_operator",
        function () {
          return r("justknobx")._("6809");
        },
      ],
    ]);
    function f(e) {
      try {
        var t,
          n = (t = _.get(e)) != null ? t : _.get(e.split(":")[0]);
        if (n == null) return 0;
        var r = n();
        return Number.isFinite(r) ? r : 0;
      } catch (e) {
        return 0;
      }
    }
    function g(e, t, n) {
      h(e, function () {
        return [[t, n]];
      });
    }
    function h(e, t) {
      try {
        var n = b(e);
        if (n === 0) return;
        var r = Array.from(t());
        p(function (t) {
          var o = t.recordRuntimeTypes;
          return o(e, n, r);
        });
      } catch (e) {}
    }
    function y(e, t, n, r) {
      try {
        var o = b(e);
        if (o === 0) return;
        var a =
          (r == null && t.startsWith("?")) || Object.values(n).includes(r);
        p(function (n) {
          var i = n.recordEnumValue;
          return i(e, o, t, a, r);
        });
      } catch (e) {}
    }
    function C(e, t) {
      try {
        var n = b(e);
        if (n === 0) return;
        var r = Array.from(t);
        p(function (t) {
          var o = t.recordIDKinds;
          return o(e, n, r);
        });
      } catch (e) {}
    }
    function b(e) {
      var t;
      if (!r("gkx")("26833")) return 0;
      var n = d();
      if (n != null && n.runtimeTypeRecorderIsFull(e)) return 0;
      var o = f(e),
        a = (t = n == null ? void 0 : n.siteSampleRate(e, o)) != null ? t : o;
      return a <= 0 || Math.random() * a >= 1 ? 0 : a;
    }
    function v() {
      var t;
      (t = e.getModuleIfRequired()) == null ||
        t.resetRuntimeTypeRecorderForTest();
    }
    ((l.adsObserveRuntimeType = g),
      (l.adsObserveRuntimeTypes = h),
      (l.adsObserveEnumValue = y),
      (l.adsObserveIDKinds = C),
      (l.adsResetRuntimeTypeObserverForTest = v));
  },
  98,
);
