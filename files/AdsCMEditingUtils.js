__d(
  "AdsCMEditingUtils",
  ["invariant", "AdsCMEditorTypes", "AdsEditorSessionTypes"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      if (!e || !e.length) return null;
      var t = {};
      return (
        e.split("|").forEach(function (e) {
          var n = e.split("~");
          t[n[0]] = n[1];
        }),
        !t.level || !t.initial_ids || !t.selected_ids
          ? null
          : {
              editorType: c(t.level),
              initialIDs: t.initial_ids.split(","),
              selectedIDs: t.selected_ids.split(","),
              sessionType: r("AdsEditorSessionTypes").EDIT,
            }
      );
    }
    function u(e) {
      return e.sessionType !== r("AdsEditorSessionTypes").EDIT
        ? ""
        : [
            ["level", d(e.editorType)],
            ["initial_ids", e.initialIDs.join(",")],
            ["selected_ids", e.selectedIDs.join(",")],
          ]
            .map(function (e) {
              return e.join("~");
            })
            .join("|");
    }
    function c(e) {
      switch (e) {
        case "campaign":
          return r("AdsCMEditorTypes").CAMPAIGN_GROUP;
        case "ad_set":
          return r("AdsCMEditorTypes").CAMPAIGN;
        case "ad":
          return r("AdsCMEditorTypes").ADGROUP;
      }
      s(0, 379, e);
    }
    function d(e) {
      switch (e) {
        case r("AdsCMEditorTypes").CAMPAIGN_GROUP:
          return "campaign";
        case r("AdsCMEditorTypes").CAMPAIGN:
          return "ad_set";
        case r("AdsCMEditorTypes").ADGROUP:
          return "ad";
        default:
          s(0, 3881, e);
      }
    }
    ((l.getStateFromURLParam = e), (l.getURLParamFromState = u));
  },
  98,
);
