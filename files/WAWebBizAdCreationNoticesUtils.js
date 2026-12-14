__d(
  "WAWebBizAdCreationNoticesUtils",
  ["objectEntries", "objectValues"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ERROR", "BLOCKING_TIP"],
      s = ["ACTIVE_FEEDBACK", "CONFIRMATION"],
      u = ["INFO", "SABR_TIP", "TIP", "TIP_V2"];
    function c(e) {
      return (function (e) {
        if (e === "ERROR") return 0;
        if (e === "BLOCKING_TIP") return 1;
        if (e === "POLICY_UPDATE") return 2;
        if (e === "ASL_WARNING" || e === "WARNING") return 3;
        if (e === "INFO") return 4;
        if (e === "SABR_TIP" || e === "TIP" || e === "TIP_V2") return 5;
        if (e === "CONFIRMATION") return 6;
        if (e === "ACTIVE_FEEDBACK") return 7;
        if (e === "STOP") return 8;
        {
          var t = e;
          return 1 / 0;
        }
      })(e);
    }
    function d(e) {
      if (e.length === 0) return null;
      for (var t = e[0], n = c(t.severity), r = 1; r < e.length; r++) {
        var o = c(e[r].severity);
        o < n && ((t = e[r]), (n = o));
      }
      return t;
    }
    function m(t) {
      return r("objectValues")(t).some(function (t) {
        return t.some(function (t) {
          return e.includes(t.severity);
        });
      });
    }
    function p(e, t) {
      var n = {},
        o = {};
      return (
        r("objectEntries")(e).forEach(function (e) {
          var r = e[0],
            a = e[1],
            i = [],
            l = [];
          (a.forEach(function (e) {
            e.noticeName != null && t.has(e.noticeName) ? l.push(e) : i.push(e);
          }),
            i.length > 0 && (n[r] = i),
            l.length > 0 && (o[r] = l));
        }),
        { forBanner: n, forInline: o }
      );
    }
    function _(e, t) {
      var n = m(e);
      return n ? !0 : t != null ? m(t) : !1;
    }
    ((l.ERROR_SEVERITIES = e),
      (l.SUCCESS_SEVERITIES = s),
      (l.TIP_SEVERITIES = u),
      (l.getDisplayPriority = c),
      (l.pickHighestPriorityNotice = d),
      (l.partitionNoticesByInlineSet = p),
      (l.hasBlockingErrors = _));
  },
  98,
);
