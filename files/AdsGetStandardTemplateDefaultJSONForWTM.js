__d(
  "AdsGetStandardTemplateDefaultJSONForWTM",
  [
    "AdsGetStandardTemplateDefaultJSONWithDestination",
    "AdsMessengerVisualEditorUtils",
    "CTXChatBuilderFeatureGating",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, a, i) {
      return o("CTXChatBuilderFeatureGating").enableWTMNudge(
        "messenger",
        null,
        t,
        !1,
      )
        ? r("AdsGetStandardTemplateDefaultJSONWithDestination")(
            e,
            null,
            t,
            n,
            a,
            "messenger",
            void 0,
            void 0,
            void 0,
            i,
          )
        : o("AdsMessengerVisualEditorUtils").getStandardTemplateDefaultJSON(
            e,
            null,
            n,
            a,
            "messenger",
            t,
            i,
          );
    }
    l.default = e;
  },
  98,
);
