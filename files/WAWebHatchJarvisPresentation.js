__d(
  "WAWebHatchJarvisPresentation",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "1",
      l = "delta.presentation";
    function s(t) {
      return (function (t) {
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.__typename === "XMSGGenAIJarvisPayload" &&
          "envelope_schema_version" in t &&
          "jarvis_envelope" in t
        ) {
          var n = t.envelope_schema_version,
            r = t.jarvis_envelope;
          if (n === e) return c(r);
        }
        return null;
      })(t.passthrough_payload);
    }
    function u(e) {
      var t = e != null ? s(e) : null,
        n = (t == null ? void 0 : t.kind) === "generic_list" ? t.data : null;
      return n != null && typeof n == "object"
        ? [n.title, n.subtitle]
            .map(function (e) {
              return typeof e == "string" ? e.trim() : "";
            })
            .filter(Boolean)
            .join("\n\n")
        : "";
    }
    function c(e) {
      try {
        var t = JSON.parse(e).stream_event_row,
          n = t.payload,
          r = n.data,
          o = n.kind;
        return t.event_name === l && typeof o == "string" && o !== ""
          ? { data: r, kind: o }
          : null;
      } catch (e) {
        return null;
      }
    }
    ((i.SUPPORTED_ENVELOPE_SCHEMA_VERSION = e),
      (i.PRESENTATION_EVENT_NAME = l),
      (i.getHatchJarvisPresentation = s),
      (i.getHatchJarvisListText = u));
  },
  66,
);
