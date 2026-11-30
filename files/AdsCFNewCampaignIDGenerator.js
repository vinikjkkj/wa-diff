__d(
  "AdsCFNewCampaignIDGenerator",
  ["AdsCFCampaignUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function () {
        function e() {
          this.__currentNewIDIndex = 0;
        }
        var t = e.prototype;
        return (
          (t.getNextNewID = function (t) {
            var e = o("AdsCFCampaignUtils").getNewIDWithIndex(
              this.__currentNewIDIndex,
              t + "_",
            );
            return ((this.__currentNewIDIndex += 1), e);
          }),
          (t.getNextNewIDs = function (t, n) {
            var e = t,
              r = this,
              o = function* () {
                for (; e--; ) yield r.getNextNewID(n);
              };
            return Array.from(o());
          }),
          e
        );
      })(),
      s = new e();
    l.default = s;
  },
  98,
);
