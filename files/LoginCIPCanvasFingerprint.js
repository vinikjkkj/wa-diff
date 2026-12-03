__d(
  "LoginCIPCanvasFingerprint",
  ["CIPCanvasID", "CipEventFalcoEvent"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "fbcom_login";
    async function s() {
      try {
        return await r("CIPCanvasID").genCanvasID(e);
      } catch (t) {
        return (
          r("CipEventFalcoEvent").log(function () {
            return {
              event: "UI_CANVAS_ID_GENERATION_FAILED",
              extra_data: {
                error_message: t instanceof Error ? t.message : "Unknown error",
                surface: e,
              },
              journey_id: null,
            };
          }),
          null
        );
      }
    }
    var u = { genFingerprint: s },
      c = u;
    l.default = c;
  },
  98,
);
