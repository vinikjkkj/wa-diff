__d(
  "AdsPWMFormatChange",
  [
    "AdsAPIAdgroupPaths",
    "AdsAdgroupSemanticFields",
    "ODS",
    "getByPath",
    "gkx",
    "immutable",
  ],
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
      c = function (t, n, o) {
        if (typeof o == "string") {
          var e = u[o];
          return n === !1 ? t.deleteIn(e) : t.setIn(e, n);
        }
        var a = r("AdsAdgroupSemanticFields").pageWelcomeMessage;
        return n === !1 ? a.delete(o, t) : a.set(o, t, n);
      };
    function d(e, t) {
      if (!Array.isArray(t))
        return r("AdsAdgroupSemanticFields").pageWelcomeMessage.get(t, e);
      var n;
      for (var o of t) if (((n = r("getByPath")(e, u[o])), n != null)) break;
      return n;
    }
    function m() {
      try {
        return r("gkx")("28929");
      } catch (e) {
        return !1;
      }
    }
    var p = new Set();
    function _(t) {
      if (!p.has(t)) {
        p.add(t);
        try {
          (e || (e = o("ODS"))).bumpEntityKey(4213, "click_to_message", t);
        } catch (e) {}
      }
    }
    var f = function (t, n, o, a, i, l) {
      if (!m()) return a(o);
      var e = "pwm_helper.FORMAT_CHANGE." + t + "." + n + ".",
        s = o;
      if (s.__ownerID != null) return (_(e + "uncompared"), a(o));
      var u = a(o);
      try {
        var d = c(o, i, l);
        if ((u === o) == (d === o) && r("immutable").is(u, d))
          return (_(e + "consistent"), d);
      } catch (e) {}
      return (_(e + "mismatch"), u);
    };
    function g(e, t, n, r, o) {
      var a = r(n);
      if (m()) {
        var i = "mismatch";
        try {
          d(n, o) === a && (i = "consistent");
        } catch (e) {}
        _("pwm_load.FORMAT_CHANGE." + e + "." + t + "." + i);
      }
      return a;
    }
    ((l.writeFormatChangeChecked = f), (l.readFormatChangeChecked = g));
  },
  98,
);
