__d(
  "AdsULConsoleListener",
  ["AdsULToggleBase", "adsULUtils", "isTruthy", "sprintf"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "trace",
      s = "table",
      u = "timestamp",
      c = (function (t) {
        function n(e, n) {
          var r;
          return (
            (r = t.call(this, n) || this),
            (r.$AdsULConsoleListener$p_3 = e),
            (r.$AdsULConsoleListener$p_1 = n.shortName),
            (r.$AdsULConsoleListener$p_2 = n.startTime),
            (r.$AdsULConsoleListener$p_4 = o("adsULUtils").listToLookupMap(
              n.modes || [],
            )),
            (r.$AdsULConsoleListener$p_5 = o("adsULUtils").listToLookupMap(
              n.eventBlockList || [],
            )),
            (r.$AdsULConsoleListener$p_7 =
              n.eventContextFn ||
              function (e, t, n) {
                return "";
              }),
            n.categoryAllowList &&
              (r.$AdsULConsoleListener$p_6 = o("adsULUtils").listToLookupMap(
                n.categoryAllowList,
              )),
            r
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.getLoggerContext = function () {
            return this.$AdsULConsoleListener$p_3;
          }),
          (a.getShortName = function () {
            return this.$AdsULConsoleListener$p_1;
          }),
          (a.getStartTime = function () {
            return this.$AdsULConsoleListener$p_2;
          }),
          (a.canUseGroups = function () {
            return !!this.$AdsULConsoleListener$p_3.groupCollapsed;
          }),
          (a.canUseTraceMode = function () {
            return (
              !!this.$AdsULConsoleListener$p_3.trace && this.canUseGroups()
            );
          }),
          (a.isTraceMode = function () {
            return (
              !!this.$AdsULConsoleListener$p_4[e] && this.canUseTraceMode()
            );
          }),
          (a.setTraceMode = function (n) {
            this.$AdsULConsoleListener$p_4[e] = n;
          }),
          (a.canUseTableMode = function () {
            return (
              !!this.$AdsULConsoleListener$p_3.table && this.canUseGroups()
            );
          }),
          (a.isTableMode = function () {
            return (
              !!this.$AdsULConsoleListener$p_4[s] && this.canUseTableMode()
            );
          }),
          (a.setTableMode = function (t) {
            this.$AdsULConsoleListener$p_4[s] = t;
          }),
          (a.canUseTimestampMode = function () {
            return (
              !!this.$AdsULConsoleListener$p_3.timeStamp && this.canUseGroups()
            );
          }),
          (a.isTimestampMode = function () {
            return (
              !!this.$AdsULConsoleListener$p_4[u] && this.canUseTimestampMode()
            );
          }),
          (a.setTimestampMode = function (t) {
            this.$AdsULConsoleListener$p_4[u] = t;
          }),
          (a.isEventBlocklisted = function (t) {
            return !!this.$AdsULConsoleListener$p_5[t];
          }),
          (a.isCategoryAllowlisted = function (t) {
            var e = this.$AdsULConsoleListener$p_6;
            return e != null && r("isTruthy")(t) ? !!e[t] : null;
          }),
          (a.__getEventTitle = function (t, n, a) {
            var e = this.getShortName(),
              i = this.getStartTime(),
              l = o("adsULUtils").timeSinceLoad(i),
              s = l / 1e3,
              u = this.$AdsULConsoleListener$p_7,
              c = u ? u(t, n, a) : o("adsULUtils").emptyObject();
            return r("sprintf")(
              "Log-Event [%s] %s%s (@%ss) %s",
              e,
              r("isTruthy")(t) ? "{" + t + "} " : "",
              n,
              s,
              c,
            );
          }),
          (a.listen = function (t, n, r) {
            if (!(!this.isEnabled() || this.isEventBlocklisted(n))) {
              var e = this.isCategoryAllowlisted(t);
              if (e !== !1) {
                var o = this.getLoggerContext(),
                  a = this.isTraceMode(),
                  i = this.isTableMode(),
                  l = this.isTimestampMode(),
                  s = this.__getEventTitle(t, n, r),
                  u = this.canUseGroups(),
                  c = u ? o.groupCollapsed : o.info,
                  d = [s];
                if ((u || d.push(r), c.apply(o, d), u)) {
                  if ((l && o.timeStamp(s), i)) {
                    var m = Object.keys(r).reduce(function (e, t) {
                      return ((e[t] = { value: r[t] }), e);
                    }, {});
                    o.table(m);
                  } else o.info(r);
                  (a && o.trace(), o.groupEnd());
                }
              }
            }
          }),
          n
        );
      })(r("AdsULToggleBase"));
    l.default = c;
  },
  98,
);
