__d(
  "AdsPWM",
  ["AdsAPIAdgroupPaths", "AdsAdgroupSemanticFields", "ODS", "gkx", "immutable"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = {
        creative: (s = r("AdsAPIAdgroupPaths")).CREATIVE.PAGE_WELCOME_MESSAGE,
        photo: s.CREATIVE.OBJECT_STORY_SPEC.PHOTO_DATA.PAGE_WELCOME_MESSAGE,
        video: s.CREATIVE.OBJECT_STORY_SPEC.VIDEO_DATA.PAGE_WELCOME_MESSAGE,
        link: s.CREATIVE.OBJECT_STORY_SPEC.LINK_DATA.PAGE_WELCOME_MESSAGE,
        template:
          s.CREATIVE.OBJECT_STORY_SPEC.TEMPLATE_DATA.PAGE_WELCOME_MESSAGE,
        assetFeed:
          s.CREATIVE.ASSET_FEED_SPEC.ADDITIONAL_DATA.PAGE_WELCOME_MESSAGE,
      },
      c = function (t, n, o, a) {
        if (typeof a == "string") {
          var e = u[a];
          return o === !1 ? n.deleteIn(e) : n.setIn(e, o);
        }
        var i = r("AdsAdgroupSemanticFields").pageWelcomeMessage;
        return o === !1 ? i.delete(a, n) : i.set(a, n, o);
      };
    function d(e) {
      try {
        return e === "AI_EDIT"
          ? r("gkx")("28919")
          : e === "CTA_CHANGE"
            ? r("gkx")("28920")
            : e === "POST_SELECTION"
              ? r("gkx")("28922")
              : e === "LEAD_GEN_CHANGE"
                ? r("gkx")("28923")
                : e === "PLACEMENT_CHANGE"
                  ? r("gkx")("28924")
                  : e === "DESTINATION_CHANGE"
                    ? r("gkx")("28925")
                    : e === "CREATE_FLOW_DEFAULT"
                      ? r("gkx")("28927")
                      : e === "FORMAT_CHANGE"
                        ? r("gkx")("28929")
                        : e === "TEMPLATE_EDIT"
                          ? r("gkx")("28930")
                          : (function () {
                              throw Error(
                                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                  e,
                              );
                            })();
      } catch (e) {
        return !1;
      }
    }
    var m = new Set();
    function p(t) {
      if (!m.has(t)) {
        m.add(t);
        try {
          (e || (e = o("ODS"))).bumpEntityKey(4213, "click_to_message", t);
        } catch (e) {}
      }
    }
    var _ = function (t, n, o, a, i, l, s) {
      if (!d(i)) return a(o);
      var e = "pwm_helper." + i + "." + t + "." + n + ".",
        u = o;
      if (u.__ownerID != null) return (p(e + "uncompared"), a(o));
      var m = a(o);
      try {
        var _ = c(i, o, l, s);
        if ((m === o) == (_ === o) && r("immutable").is(m, _))
          return (p(e + "consistent"), _);
      } catch (e) {}
      return (p(e + "mismatch"), m);
    };
    ((l.PWM_FIELDS = u),
      (l.writeWelcomeMessage = c),
      (l.writePWMJSONChecked = _));
  },
  98,
);
