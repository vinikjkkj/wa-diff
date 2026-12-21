__d(
  "WAWebVoipAigcGating",
  ["fbt", "WALogger", "WAWebABProps", "WAWebVoipNackHandlers"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = 10,
      c = 20;
    function d(e) {
      var t,
        n,
        r,
        a =
          (t = o("WAWebABProps").getABPropConfigValue("aigc_version")) != null
            ? t
            : 0;
      if (a >= e) return null;
      var i =
        (n = o("WAWebABProps").getABPropConfigValue(
          "ai_group_call_max_version_by_country",
        )) != null
          ? n
          : 0;
      if (i < e) return s._(/*BTDS*/ "");
      var l =
        (r = o("WAWebABProps").getABPropConfigValue(
          "ai_group_call_max_version_by_platform",
        )) != null
          ? r
          : 0;
      return l < e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    d.displayName = d.name + " [from " + i.id + "]";
    function m(t, n) {
      if (!t) return !1;
      var r = n ? c : u,
        a = d(r);
      return a == null
        ? !1
        : (o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[AIGC] blocked isVideo=",
                " required=",
                "",
              ])),
            n,
            r,
          ),
          o("WAWebVoipNackHandlers").showErrorDialog(a),
          !0);
    }
    l.showAigcUnsupportedDialogIfNeeded = m;
  },
  226,
);
