__d(
  "VideoAdsCreationSessionStateManager",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
        function e() {
          this.$1 = null;
        }
        var t = e.prototype;
        return (
          (t.init = function () {
            this.$1 = null;
          }),
          (t.startUploadSession = function (t) {
            this.$1 = t;
          }),
          (t.getWaterfallID = function () {
            return this.$1;
          }),
          e
        );
      })(),
      l = new e();
    i.default = l;
  },
  66,
);
