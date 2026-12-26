__d(
  "AdsErrorCTAClickLoggingUtils",
  ["AdsALCustomEvent", "AdsInterfacesLogger"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 500;
    function s(t) {
      var n,
        r,
        o = Number(t.key);
      return {
        int:
          ((n = {}),
          (n["am_error_card:error_code"] = String(Number.isFinite(o) ? o : 0)),
          n),
        string:
          ((r = {}),
          (r["am_error_card:ad_object_id"] =
            t.objectID != null ? String(t.objectID) : ""),
          (r["am_error_card:error_message"] = String(t.message).slice(0, e)),
          r),
      };
    }
    function u(e) {
      o("AdsALCustomEvent").AdsALCustomEventLogger.logOnce(
        "am_error_card_impression",
        s(e),
      );
    }
    function c(e, t) {
      var n,
        r = s(e);
      o("AdsALCustomEvent").AdsALCustomEventLogger.log(
        "am_error_card_cta_click",
        babelHelpers.extends({}, r, {
          string: babelHelpers.extends(
            {},
            r.string,
            ((n = {}), (n["am_error_card:cta_source"] = t), n),
          ),
        }),
      );
    }
    function d(e, t) {
      var n,
        o = Number(e.key),
        a = Number.isFinite(o) ? o : 0;
      r("AdsInterfacesLogger").log(
        {
          eventName: "am_error_custom_call_to_action_clicked",
          eventCategory: "errors",
          data:
            ((n = {}),
            (n.button_type = [t]),
            (n.error_cell_details = "custom_cta"),
            (n.error_code = a),
            (n.error_type = e.level),
            (n.fragment_id = e.fragmentID),
            (n.message = e.message),
            n),
        },
        r("AdsInterfacesLogger").LOG_TYPE_PRIMARY_APP,
      );
    }
    ((l.logErrorCardImpression = u),
      (l.logErrorCardCTAClick = c),
      (l.logErrorCTAClicked = d));
  },
  98,
);
