__d(
  "AdsAdAccountSettingsStore",
  [
    "AdsAdAccountSettingsStoreSetAPlusCFeatureStickyStatusMutation.graphql",
    "AdsAdAccountSettingsStoreSetL1AESourceStickyStatusMutation.graphql",
    "AdsAdAccountSettingsStoreSetMultiMediaStickyStatusMutation.graphql",
    "AdsAdAccountSettingsStoreSetVideoOptimizationStickyStatusMutation.graphql",
    "AdsAdAccountSettingsStoreSource",
    "AdsManagerRelayEnvironment",
    "RelayModern",
    "ReverseInteropStoreBase",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d = {
        aplusc_sticky_config: null,
        last_footer_click_action: null,
        is_genai_adoption_survey_exhausted: null,
        is_publish_step_suppressed: null,
        is_video_gen_survey_exhausted: null,
        l1ae_source_sticky_config: null,
        media_optimization_sticky_config: null,
        multi_media_sticky_config: null,
      },
      m = "AdsAdAccountSettingsStore.DATA_UPDATED.",
      p =
        e !== void 0
          ? e
          : (e = n(
              "AdsAdAccountSettingsStoreSetAPlusCFeatureStickyStatusMutation.graphql",
            )),
      _ =
        s !== void 0
          ? s
          : (s = n(
              "AdsAdAccountSettingsStoreSetVideoOptimizationStickyStatusMutation.graphql",
            )),
      f =
        u !== void 0
          ? u
          : (u = n(
              "AdsAdAccountSettingsStoreSetL1AESourceStickyStatusMutation.graphql",
            )),
      g =
        c !== void 0
          ? c
          : (c = n(
              "AdsAdAccountSettingsStoreSetMultiMediaStickyStatusMutation.graphql",
            )),
      h = (function (e) {
        function t() {
          var t = new (r("AdsAdAccountSettingsStoreSource"))();
          return (
            e.call(this, t, m, {
              nameDataUpdatedDispatch: function (t) {
                return function (n, r) {
                  t(n, r);
                };
              },
            }) || this
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.updateFeatureStickyStatus = function (t, n, a) {
            var e = this;
            o("RelayModern").commitMutation(r("AdsManagerRelayEnvironment"), {
              mutation: p,
              variables: {
                input: { ad_account: t, feature_name: n, status: a },
              },
              onCompleted: function () {
                e.refetchKeys([t]);
              },
            });
          }),
          (n.updateVideoOptimizationStickyStatus = function (t, n, a) {
            var e = this,
              i =
                n === "ai_video_shortening"
                  ? "AI_VIDEO_SHORTENING"
                  : n === "auto_video_truncation"
                    ? "AUTO_VIDEO_TRUNCATION"
                    : (function () {
                        throw Error(
                          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                            n,
                        );
                      })();
            o("RelayModern").commitMutation(r("AdsManagerRelayEnvironment"), {
              mutation: _,
              variables: {
                input: { ad_account: t, optimization: i, status: a },
              },
              onCompleted: function () {
                e.refetchKeys([t]);
              },
            });
          }),
          (n.updateL1AESourceStickyStatus = function (t, n, a, i) {
            var e = this;
            o("RelayModern").commitMutation(r("AdsManagerRelayEnvironment"), {
              mutation: f,
              variables: {
                input: { ad_account: t, container: n, source: a, status: i },
              },
              onCompleted: function () {
                e.refetchKeys([t]);
              },
            });
          }),
          (n.updateMultiMediaStickyStatus = function (t, n, a) {
            var e = this;
            o("RelayModern").commitMutation(r("AdsManagerRelayEnvironment"), {
              mutation: g,
              variables: { input: { ad_account: t, feature: n, status: a } },
              onCompleted: function () {
                e.refetchKeys([t]);
              },
            });
          }),
          (n.get = function (t) {
            return this.getSingleValue(t, d);
          }),
          t
        );
      })(r("ReverseInteropStoreBase"));
    h.__moduleID = i.id;
    var y = new h(),
      C = y;
    l.default = C;
  },
  98,
);
