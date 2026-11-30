__d(
  "AdsMediaLibraryTagLogger",
  ["AdsInterfacesLogger", "FBLogger", "err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "media_picker",
      s = 500;
    function u(e) {
      if (e != null && typeof e == "object") {
        var t = e.code;
        if (typeof t == "number") return { errorCode: t, errorType: "graphql" };
        if (e instanceof TypeError)
          return { errorCode: null, errorType: "network" };
      }
      return { errorCode: null, errorType: "unknown" };
    }
    function c(e) {
      return e instanceof Error ? e : r("err")(String(e));
    }
    function d(e) {
      return e == null ? { errorCode: null, errorType: null } : u(e);
    }
    function m(t) {
      var n,
        o = t.action,
        a = t.error,
        i = t.mediaType,
        l = t.recoveredAfterRecheck,
        s = t.stage,
        u = t.tagName,
        c = t.tagNameLength,
        m = t.tagSource;
      r("AdsInterfacesLogger").log({
        eventName:
          o === "create"
            ? "media_library_tag_create"
            : "media_library_tag_delete",
        eventCategory: "user_action",
        data:
          ((n = {}),
          (n.event_source = e),
          (n.media_format = i),
          (n.sub_event = s),
          (n.metadata = JSON.stringify({
            recovered_after_recheck: l != null ? l : null,
            tag_name: u != null ? u : null,
            tag_name_length: c != null ? c : null,
            tag_source: m != null ? m : null,
          })),
          (n.error_code = d(a).errorCode),
          (n.error_type = d(a).errorType),
          n),
      });
    }
    function p(t) {
      var n,
        o = t.error,
        a = t.latencyMs,
        i = t.mediaType,
        l = t.queryLength,
        s = t.source,
        u = t.suggestedTagNames;
      (o != null &&
        r("FBLogger")("creative_formats", "media_library_tag_suggestions")
          .catching(c(o))
          .warn("Media library tag suggestions failed to load"),
        r("AdsInterfacesLogger").log({
          eventName: "media_library_tag_suggestions_loaded",
          eventCategory: "user_action",
          data:
            ((n = {}),
            (n.event_source = e),
            (n.media_format = i),
            (n.source = s),
            (n.sub_event = o == null ? "success" : "failure"),
            (n.metadata = JSON.stringify({
              latency_ms: a,
              query_length: l,
              suggested_tag_names: u,
              suggestion_count: u.length,
            })),
            (n.error_code = d(o).errorCode),
            (n.error_type = d(o).errorType),
            n),
        }));
    }
    function _(t) {
      var n,
        o = t.hasNameFilter,
        a = t.kind,
        i = t.mediaType,
        l = t.position,
        s = t.selectedTagCount,
        u = t.source,
        c = t.suggestionCount,
        d = t.tagName;
      r("AdsInterfacesLogger").log({
        eventName: "media_library_tag_search_option_selected",
        eventCategory: "user_action",
        data:
          ((n = {}),
          (n.event_source = e),
          (n.media_format = i),
          (n.source = u),
          (n.sub_event = a),
          (n.metadata = JSON.stringify({
            has_name_filter: o,
            position: l,
            selected_tag_count: s,
            suggestion_count: c,
            tag_name: d,
          })),
          n),
      });
    }
    function f(t) {
      var n,
        o = t.hasNameFilter,
        a = t.kind,
        i = t.mediaType,
        l = t.selectedTagCount,
        s = t.source,
        u = t.tagName;
      r("AdsInterfacesLogger").log({
        eventName: "media_library_tag_search_token_removed",
        eventCategory: "user_action",
        data:
          ((n = {}),
          (n.event_source = e),
          (n.media_format = i),
          (n.source = s),
          (n.sub_event = a),
          (n.metadata = JSON.stringify({
            has_name_filter: o,
            selected_tag_count: l,
            tag_name: u,
          })),
          n),
      });
    }
    function g(t) {
      var n,
        o = t.error,
        a = t.hasNameFilter,
        i = t.latencyMs,
        l = t.matchedMediaCount,
        u = t.mediaType,
        m = t.tagCount;
      o != null &&
        r("FBLogger")("creative_formats", "media_library_tag_filter")
          .catching(c(o))
          .warn("Media library tag filter failed to load");
      var p = "success";
      (o != null ? (p = "failure") : l === 0 && (p = "empty"),
        r("AdsInterfacesLogger").log({
          eventName: "media_library_tag_filter_loaded",
          eventCategory: "user_action",
          data:
            ((n = {}),
            (n.event_source = e),
            (n.media_format = u),
            (n.sub_event = p),
            (n.metadata = JSON.stringify({
              has_name_filter: a,
              is_capped: l >= s,
              latency_ms: i,
              matched_media_count: l,
              tag_count: m,
            })),
            (n.error_code = d(o).errorCode),
            (n.error_type = d(o).errorType),
            n),
        }));
    }
    ((l.logMediaLibraryTagMutation = m),
      (l.logMediaLibraryTagSuggestionsLoaded = p),
      (l.logMediaLibraryTagSearchOptionSelected = _),
      (l.logMediaLibraryTagSearchTokenRemoved = f),
      (l.logMediaLibraryTagFilterLoaded = g));
  },
  98,
);
