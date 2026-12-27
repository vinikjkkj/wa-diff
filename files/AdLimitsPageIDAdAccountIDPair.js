__d(
  "AdLimitsPageIDAdAccountIDPair",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      function e(e, t) {
        ((this.pageID = e), (this.adAccountID = t));
      }
      e.parse = function (n) {
        if (n == null) return null;
        var t = n.split(":", 2);
        return t.length !== 2 ? null : new e(t[0], t[1]);
      };
      var t = e.prototype;
      return (
        (t.getStringKey = function () {
          return this.pageID + ":" + this.adAccountID;
        }),
        (t.getPageID = function () {
          return this.pageID;
        }),
        (t.getAdAccountID = function () {
          return this.adAccountID;
        }),
        e
      );
    })();
    i.default = e;
  },
  66,
);
