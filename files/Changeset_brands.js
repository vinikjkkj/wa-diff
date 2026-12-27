__d(
  "Changeset.brands",
  ["invariant", "ImmutableObject", "forEachObject"],
  function (t, n, r, o, a, i, l, s) {
    var e = (function () {
      function e(e) {
        var t = this;
        ((this.getNewField = function (e) {
          return t.$3(e, "new");
        }),
          (this.getOldField = function (e) {
            return t.$3(e, "old");
          }),
          (this.getOldField = this.getOldField.bind(this)),
          (this.$1 = {}),
          e && (this.$2 = !!e.stripFalsyChanges));
      }
      var t = e.prototype;
      return (
        (t.getNewFields = function () {
          return this.$4(this.getNewField);
        }),
        (t.getOldFields = function () {
          return this.$4(this.getOldField);
        }),
        (t.addField = function (t, n) {
          (n.length === 2 || s(0, 3903),
            !(this.$2 === !0 && !n[1]) &&
              (this.$1[t] = new (r("ImmutableObject"))({
                old: n[0],
                new: n[1],
              })));
        }),
        (t.addFields = function (t) {
          var e = this;
          r("forEachObject")(t, function (t, n) {
            e.addField(n, t);
          });
        }),
        (t.$4 = function (t) {
          var e = this,
            n = {};
          return (
            Object.keys(this.$1).forEach(function (r) {
              n[r] = t.call(e, r);
            }),
            n
          );
        }),
        (t.$3 = function (t, n) {
          return this.$1[t] ? this.$1[t][n] : null;
        }),
        e
      );
    })();
    l.default = e;
  },
  98,
);
