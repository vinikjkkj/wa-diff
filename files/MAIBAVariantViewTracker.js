__d(
  "MAIBAVariantViewTracker",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      function e(e, t) {
        ((this.$3 = new Map()),
          (this.$4 = !1),
          (this.$5 = !1),
          (this.$1 = e),
          (this.$2 = Math.max(e.length, Math.floor(t))));
      }
      var t = e.prototype;
      return (
        (t.ready = function () {
          this.$4 = !0;
        }),
        (t.record = function (t, n, r) {
          this.$1.some(function (e) {
            return e.id === t && e.image_url === n;
          }) && this.$3.set(t, r);
        }),
        (t.finishPending = function () {
          for (var e of this.$1)
            e.image_url !== "" &&
              !this.$3.has(e.id) &&
              this.$3.set(e.id, "render");
        }),
        (t.takeTerminal = function () {
          var e = this;
          if (
            !this.$4 ||
            this.$5 ||
            this.$1.some(function (t) {
              return t.image_url !== "" && !e.$3.has(t.id);
            })
          )
            return null;
          var t = this.$1.filter(function (t) {
              return e.$3.get(t.id) === "loaded";
            }).length,
            n = "none";
          return (
            this.$2 === 0
              ? (n = "empty")
              : this.$1.length < this.$2 ||
                  this.$1.some(function (e) {
                    return e.image_url === "";
                  })
                ? (n = "unresolved")
                : Array.from(this.$3.values()).includes("http")
                  ? (n = "http")
                  : Array.from(this.$3.values()).includes("decode")
                    ? (n = "decode")
                    : Array.from(this.$3.values()).includes("render") &&
                      (n = "render"),
            (this.$5 = !0),
            { expectedCount: this.$2, loadedCount: t, failureType: n }
          );
        }),
        e
      );
    })();
    i.default = e;
  },
  66,
);
