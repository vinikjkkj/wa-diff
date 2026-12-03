__d(
  "adsObserveRuntimeType",
  ["gkx", "justknobx", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferred")("runtimeTypeRecorder").__setRef(
        "adsObserveRuntimeType",
      ),
      s = new Map([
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
          "multi_media_placement_customizations",
          function () {
            return r("justknobx")._("6746");
          },
        ],
        [
          "video_truncation_placement_customizations",
          function () {
            return r("justknobx")._("6747");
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
    function u(e) {
      try {
        var t,
          n = (t = s.get(e)) != null ? t : s.get(e.split(":")[0]);
        if (n == null) return 0;
        var r = n();
        return Number.isFinite(r) ? r : 0;
      } catch (e) {
        return 0;
      }
    }
    function c(e, t, n) {
      d(e, function () {
        return [[t, n]];
      });
    }
    function d(t, n) {
      try {
        var r = _(t);
        if (r === 0) return;
        var o = Array.from(n());
        e.onReadyImmediately(function (e) {
          var n = e.recordRuntimeTypes;
          return n(t, r, o);
        });
      } catch (e) {}
    }
    function m(t, n, r, o) {
      try {
        var a = _(t);
        if (a === 0) return;
        var i =
          (o == null && n.startsWith("?")) || Object.values(r).includes(o);
        e.onReadyImmediately(function (e) {
          var r = e.recordEnumValue;
          return r(t, a, n, i, o);
        });
      } catch (e) {}
    }
    function p(t, n) {
      try {
        var r = _(t);
        if (r === 0) return;
        var o = Array.from(n);
        e.onReadyImmediately(function (e) {
          var n = e.recordIDKinds;
          return n(t, r, o);
        });
      } catch (e) {}
    }
    function _(t) {
      var n;
      if (!r("gkx")("26833")) return 0;
      var o = e.getModuleIfRequired();
      if (o != null && o.runtimeTypeRecorderIsFull(t)) return 0;
      var a = u(t),
        i = (n = o == null ? void 0 : o.siteSampleRate(t, a)) != null ? n : a;
      return i <= 0 || Math.random() * i >= 1 ? 0 : i;
    }
    function f() {
      var t;
      (t = e.getModuleIfRequired()) == null ||
        t.resetRuntimeTypeRecorderForTest();
    }
    ((l.adsObserveRuntimeType = c),
      (l.adsObserveRuntimeTypes = d),
      (l.adsObserveEnumValue = m),
      (l.adsObserveIDKinds = p),
      (l.adsResetRuntimeTypeObserverForTest = f));
  },
  98,
);
