__d(
  "AdsULLogger",
  ["adsULUtils", "emptyFunction"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "AdsUnifiedLoggingLogger",
      s = (function () {
        function t(e, t, n, a, i) {
          (a === void 0 && (a = o("adsULUtils").emptyObject()),
            (this.$1 = !0),
            (this.$2 = e),
            (this.$3 = t),
            (this.$4 = n),
            (this.$5 = a),
            (this.$6 = i || r("emptyFunction").thatReturnsTrue),
            (this.$7 = []),
            (this.$8 = []));
        }
        var n = t.prototype;
        return (
          (n.getShortName = function () {
            return this.$2;
          }),
          (n.getLoggerContext = function () {
            return this.$3;
          }),
          (n.getAdapter = function () {
            return this.$4;
          }),
          (n.getDefaultData = function () {
            return this.$5;
          }),
          (n.setDefaultData = function (t) {
            this.$5 = t;
          }),
          (n.updateDefaultData = function (t) {
            this.setDefaultData(babelHelpers.extends({}, this.$5, t));
          }),
          (n.getMutators = function () {
            return this.$7;
          }),
          (n.addMutator = function (t) {
            this.$7.push(t);
          }),
          (n.getListeners = function () {
            return this.$8;
          }),
          (n.addListener = function (t) {
            this.$8.push(t);
          }),
          (n.log = function (n, r, a, i) {
            if (!this.isActive() || !this.$6(n, r, a)) return !1;
            try {
              var t = babelHelpers.extends(
                {},
                this.getDefaultData(),
                o("adsULUtils").normalize(a),
                { creation_source: e },
              );
              for (var l of this.$7) t = l.mutate(n, r, t);
              for (var s of this.$8) s.listen(n, r, t);
              var u = this.__mutate(n, r, t, i);
              return u == null ? !1 : this.$4.write(u, i);
            } catch (e) {
              return !1;
            }
          }),
          (n.__mutate = function (t, n, r, o) {
            return r;
          }),
          (n.logSignal = function (t) {
            return this.log("signals", t, null, void 0);
          }),
          (n.isActive = function () {
            return this.$1;
          }),
          (n.start = function () {
            this.$1 = !0;
          }),
          (n.stop = function () {
            this.$1 = !1;
          }),
          t
        );
      })();
    l.default = s;
  },
  98,
);
