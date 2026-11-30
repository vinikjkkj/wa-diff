__d(
  "AdsReachFrequencyEnvironment",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
        function e() {
          this.$1 = "pe";
        }
        var t = e.prototype;
        return (
          (t.get = function () {
            return this.$1;
          }),
          (t.isAdsInterfaces = function () {
            return this.$1 === "cf" || this.$1 === "pe";
          }),
          (t.isPlanner = function () {
            return this.$1 === "planner";
          }),
          (t.set = function (t) {
            this.$1 = t;
          }),
          e
        );
      })(),
      l = new e();
    i.default = l;
  },
  66,
);
