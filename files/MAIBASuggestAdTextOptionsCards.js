__d(
  "MAIBASuggestAdTextOptionsCards",
  ["MAIBAToolGroupArgsParser", "actionabilityProcessorShared"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "suggest_ad_text_options";
    function s(e) {
      return e != null && typeof e == "object" && !Array.isArray(e) ? e : null;
    }
    function u(e) {
      if (e == null) return null;
      try {
        return s(JSON.parse(e));
      } catch (e) {
        return null;
      }
    }
    function c(e) {
      var t = u(e),
        n =
          typeof (t == null ? void 0 : t.result) == "string" ? u(t.result) : t,
        r = s(n == null ? void 0 : n.card),
        o = r == null ? void 0 : r.surface_id,
        a = r == null ? void 0 : r.a2ui;
      return typeof o == "string" && o !== "" && Array.isArray(a)
        ? { rawJSON: JSON.stringify(a), surfaceID: o }
        : null;
    }
    function d(t) {
      return o("MAIBAToolGroupArgsParser")
        .normalizeMAIBAToolCalls(
          t.map(function (e) {
            return babelHelpers.extends({}, e, { progress_phase: null });
          }),
        )
        .flatMap(function (t) {
          if (
            t.tool_name !== e ||
            o("actionabilityProcessorShared").statusOf(t) !== "COMPLETED"
          )
            return [];
          var n = c(t.tool_result);
          return n == null ? [] : [n];
        });
    }
    ((l.SUGGEST_AD_TEXT_OPTIONS_TOOL_NAME = e),
      (l.getMAIBASuggestAdTextOptionsCards = d));
  },
  98,
);
