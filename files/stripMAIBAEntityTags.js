__d(
  "stripMAIBAEntityTags",
  ["decodeMAIBAEntityText"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e =
        "\\s(?:[^<>\"']|\"[^\"]*\"|'[^']*')*?\\bdisplay=(?:\"([^\"]*)\"|'([^']*)')(?:[^<>\"']|\"[^\"]*\"|'[^']*')*\\/>",
      s = new RegExp("<ad-object" + e, "gi"),
      u = new RegExp("<asset" + e, "gi");
    function c(e, t, n) {
      var o;
      return r("decodeMAIBAEntityText")(
        (o = t != null ? t : n) != null ? o : "",
      );
    }
    function d(e) {
      return e
        ? e
            .replace(s, c)
            .replace(u, c)
            .replace(
              /<ple\s+[^>]*outcome=[\"\']([^\"\']*)[\"\'][^>]*\/>/gi,
              "$1",
            )
            .replace(/<os-cta\s+[^>]*\/>/gi, "")
            .replace(/<r2_6_feature_r1_cross_sell\s*\/?>/gi, "")
            .replace(/<r2_6_feature_r2_2_cross_sell\s*\/?>/gi, "")
            .replace(/<r2_1_feature_repitching\s*\/?>/gi, "")
            .replace(/<r26_r21_objection_handling\s*\/?>/gi, "")
            .replace(/<r2_6_personalized_pitch\s*\/?>/gi, "")
            .replace(/<tool-call\b[^>]*\/>/gi, "")
            .replace(/<\/?ignore-for-memory\b[^>]*>/gi, "")
            .replace(/<\/?suppress-notification\b[^>]*>/gi, "")
            .replace(/<\/?interviewer-optout\b[^>]*>/gi, "")
            .replace(/<\/?collapse-sections\b[^>]*>/gi, "")
            .replace(
              /<scorecard-report\b[^>]*>[\s\S]*?<\/scorecard-report>/gi,
              "",
            )
            .replace(/<a2ui\b[^>]*>[\s\S]*?<\/a2ui>/gi, "")
            .replace(
              /<verification-callout\b[^>]*>[\s\S]*?<\/verification-callout>/gi,
              "",
            )
            .replace(
              /<verification-manual-handoff\b[^>]*>[\s\S]*?<\/verification-manual-handoff>/gi,
              "",
            )
            .replace(
              /<verification-challenge-choices\b[^>]*>[\s\S]*?<\/verification-challenge-choices>/gi,
              "",
            )
            .replace(/<ixt-a2ui\b[^>]*>[\s\S]*?<\/ixt-a2ui>/gi, "")
            .replace(
              /<creative-compass-ideas\b[^>]*>(?:[\s\S]*?<\/creative-compass-ideas>)?/gi,
              "",
            )
            .replace(
              /<creative-compass(?=[\s>])[^>]*>[\s\S]*?<\/creative-compass>/gi,
              "",
            )
            .replace(
              /<workspace(?=[\s/>])[^>]*>(?:[\s\S]*?<\/workspace>)?/gi,
              "",
            )
            .replace(/\*\*(.+?)\*\*/g, "$1")
            .replace(/^#{1,6}\s+/gm, "")
            .replace(/\n{3,}/g, "\n\n")
            .replace(/[ \t]+\n/g, "\n")
            .trim()
        : "";
    }
    l.default = d;
  },
  98,
);
