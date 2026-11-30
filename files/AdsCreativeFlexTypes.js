__d(
  "AdsCreativeFlexTypes",
  ["$InternalEnum"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (e = n("$InternalEnum")).Mirrored([
        "OPT_IN",
        "OPT_IN_AS_DEFAULT_ON",
        "OPT_IN_AS_INFERRED_DA_INTRO_CARD",
        "OPT_OUT",
        "UNDEFINED",
      ]),
      u = e({
        DELETE_ALL: "delete_all",
        DEFAULT_ON: "default_on",
        DEFAULT: "default",
      }),
      c = "l1_5_preview_hub",
      d = e.Mirrored([
        "CROP",
        "ASPECT_RATIOS",
        "TEXT",
        "PLACEMENTS",
        "DESTINATION",
        "TRIM",
        "THUMBNAIL",
        "AUDIENCE",
        "ALT_TEXT",
        "AUDIO_DESCRIPTION",
        "CAPTIONS",
      ]),
      m = e.Mirrored(["GENERAL", "ACCESSIBILITY", "AUDIENCE"]);
    ((l.RelatedMediaSelection = s),
      (l.ActionCategory = u),
      (l.L1_5_PREVIEW_HUB_TRIGGER_SOURCE = c),
      (l.AdsCreativeFlexMultiMediaModalEditorTab = d),
      (l.AdsCreativeFlexMultiMediaModalEditorToolSection = m));
  },
  98,
);
