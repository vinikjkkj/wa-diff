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
          var e = this,
            t;
          if (
            !this.$4 ||
            this.$5 ||
            this.$1.some(function (t) {
              return t.image_url !== "" && !e.$3.has(t.id);
            })
          )
            return null;
          this.$5 = !0;
          var n = (t = this.$6()) != null ? t : "none";
          return {
            expectedCount: this.$2,
            failureType: n,
            loadedCount: this.$7(),
            outcome: n === "none" ? "success" : "failed",
          };
        }),
        (t.takeCancelled = function () {
          var e;
          return this.$5
            ? null
            : ((this.$5 = !0),
              {
                expectedCount: this.$4 ? this.$2 : void 0,
                failureType: (e = this.$6()) != null ? e : void 0,
                loadedCount: this.$7(),
                outcome: "cancelled",
              });
        }),
        (t.$7 = function () {
          var e = this;
          return this.$1.filter(function (t) {
            return e.$3.get(t.id) === "loaded";
          }).length;
        }),
        (t.$6 = function () {
          if (this.$4 && this.$2 === 0) return "empty";
          if (
            this.$4 &&
            (this.$1.length < this.$2 ||
              this.$1.some(function (e) {
                return e.image_url === "";
              }))
          )
            return "unresolved";
          var e = Array.from(this.$3.values());
          for (var t of ["http", "decode", "render"])
            if (e.includes(t)) return t;
          return null;
        }),
        e
      );
    })();
    i.default = e;
  },
  66,
);
