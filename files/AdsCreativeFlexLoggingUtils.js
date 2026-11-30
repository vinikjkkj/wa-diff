__d(
  "AdsCreativeFlexLoggingUtils",
  ["AdsCreativeFlexMediaUtils", "AdsInterfacesLogger"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, o) {
      var a,
        i,
        l =
          o === !0
            ? "da_creative_flex_mvp_entrypoint_impression"
            : "creative_flex_mvp_entrypoint_impression";
      r("AdsInterfacesLogger").logOnce({
        eventName: l,
        data: babelHelpers.extends(
          ((a = {}), (a.adgroup_id = t), (a.event_source = e), a),
          n != null ? ((i = {}), (i.subsequent_data = n), i) : void 0,
        ),
      });
    }
    function s(e, t, n) {
      var a;
      if (n.length === 0) return !1;
      var i = JSON.stringify(
        Object.freeze(o("AdsCreativeFlexMediaUtils").getOrganicMediaCounts(n)),
      );
      return (
        r("AdsInterfacesLogger").log({
          eventName: "creative_flex_mvp_organic_media_available",
          data:
            ((a = {}),
            (a.adgroup_id = t),
            (a.event_source = e),
            (a.subsequent_data = i),
            a),
        }),
        !0
      );
    }
    function u(e, t, n) {
      var o;
      r("AdsInterfacesLogger").log({
        eventName: "creative_flex_mvp_organic_card_impression",
        data:
          ((o = {}),
          (o.adgroup_id = t),
          (o.event_source = e),
          (o.subsequent_data = n),
          o),
      });
    }
    function c(e, t, n, a, i, l) {
      var s,
        u,
        c,
        d = t.keySeq().toArray(),
        m = t.reduce(function (e, t) {
          return e.concat(t);
        }, []),
        p = JSON.stringify(
          Object.freeze(
            babelHelpers.extends(
              {
                target_media_identifiers: d,
                related_media: o(
                  "AdsCreativeFlexMediaUtils",
                ).getRelatedMediaForLogging(m),
              },
              o("AdsCreativeFlexMediaUtils").getRelatedMediaSourceCounts(m),
              {
                deferred_default_on: n,
                pending_wh_count:
                  (s = i == null ? void 0 : i.size) != null ? s : 0,
                pending_wh_ids:
                  (u = i == null ? void 0 : i.keySeq().toArray()) != null
                    ? u
                    : [],
              },
            ),
          ),
        );
      if (
        (r("AdsInterfacesLogger").logOnce({
          eventName: "creative_flex_mvp_default_on",
          data:
            ((c = {}),
            (c.adgroup_id = e),
            (c.subsequent_data = p),
            (c.event_source = a),
            c),
        }),
        l === !0)
      ) {
        var _;
        r("AdsInterfacesLogger").logOnce({
          eventName: "da_creative_flex_default_on_applied",
          data:
            ((_ = {}),
            (_.event_source = a),
            (_.adgroup_id = e),
            (_.subsequent_data = p),
            _),
        });
      }
    }
    function d(e, t, n, a, i) {
      var l,
        s = JSON.stringify(
          Object.freeze({
            mean_p: n,
            threshold: a,
            callsite: i,
            related_media: o(
              "AdsCreativeFlexMediaUtils",
            ).getRelatedMediaForLogging(t),
          }),
        );
      r("AdsInterfacesLogger").log({
        eventName: "creative_flex_debug",
        data:
          ((l = {}),
          (l.adgroup_id = e),
          (l.subsequent_data = s),
          (l.event_source = "default_on_below_ranker_threshold"),
          l),
      });
    }
    var m = 0;
    function p(e, t, n, o, a) {
      var i;
      m += 1;
      var l = n.hasValue()
          ? n.hasError()
            ? "value_with_error"
            : "value_without_error"
          : n.isLoading()
            ? "loading_no_value"
            : n.hasError()
              ? "error_no_value"
              : "empty",
        s = JSON.stringify(
          Object.freeze({
            skip_kind: "default_on",
            lo_state: l,
            no_candidate_fix_gk: o,
            rescue_invoked: a,
            callsite: t,
            skip_seq: m,
          }),
        );
      r("AdsInterfacesLogger").logOnce({
        eventName: "creative_flex_debug",
        data:
          ((i = {}),
          (i.adgroup_id = e),
          (i.subsequent_data = s),
          (i.event_source = "default_on_skipped"),
          i),
      });
    }
    var _ = 0;
    function f(e, t, n, o, a, i) {
      var l;
      _ += 1;
      var s = JSON.stringify(
        Object.freeze({
          rescue_outcome: t,
          callsite: i,
          latency_ms: n,
          target_media_identifier: o,
          rec_count: a,
          rescue_outcome_seq: _,
        }),
      );
      r("AdsInterfacesLogger").logOnce({
        eventName: "creative_flex_debug",
        data:
          ((l = {}),
          (l.adgroup_id = e),
          (l.subsequent_data = s),
          (l.event_source = "default_on_rescue_outcome"),
          l),
      });
    }
    function g(e, t, n, o, a, i, l) {
      var s,
        u = JSON.stringify(
          Object.freeze({
            is_cf_editor_model: t,
            related_media_default_opt_in: n,
            has_exist_selection: o,
            recs_ready: a,
            rec_count: i,
            callsite: l,
            client_ts_ms: Date.now(),
          }),
        );
      r("AdsInterfacesLogger").logOnce({
        eventName: "creative_flex_debug",
        data:
          ((s = {}),
          (s.adgroup_id = e),
          (s.subsequent_data = u),
          (s.event_source = "default_on_routing"),
          s),
      });
    }
    function h(e, t, n, o) {
      var a,
        i = n.code != null ? Number(n.code) : null,
        l = JSON.stringify(
          Object.freeze({
            media_id: t.id,
            media_type: t.type,
            media_source_platform: t.mediaSourcePlatform,
            creation_source: t.creationSource,
            retriever_sources: t.retriever_sources,
            has_organic_media_source: t.organicMediaSource != null,
            error_code: i != null && Number.isFinite(i) ? i : null,
            error_message: n.message,
            error_mid: n.mid,
            callsite: o,
          }),
        );
      r("AdsInterfacesLogger").log({
        eventName: "creative_flex_debug",
        data:
          ((a = {}),
          (a.adgroup_id = e),
          (a.subsequent_data = l),
          (a.event_source = "preview_failure"),
          a),
      });
    }
    ((l.logCreativeFlexEntrypointImpression = e),
      (l.logCreativeFlexOrganicMediaAvailable = s),
      (l.logCreativeFlexOrganicCardImpression = u),
      (l.logCreativeRelaxationDefaultOn = c),
      (l.logDefaultOnBelowRankerThreshold = d),
      (l.logCreativeRelaxationDefaultOnSkipped = p),
      (l.logCreativeFlexRescueOutcome = f),
      (l.logCreativeRelaxationDefaultOnRouting = g),
      (l.logCreativeFlexPreviewFailure = h));
  },
  98,
);
