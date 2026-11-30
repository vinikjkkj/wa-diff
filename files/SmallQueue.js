__d(
  "SmallQueue",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      function e() {
        this.$1 = [];
      }
      var t = e.prototype;
      return (
        (t.enqueue = function (t) {
          this.$1.push(t);
        }),
        (t.enqueueList = function (t) {
          var e = this;
          t.forEach(function (t) {
            e.enqueue(t);
          });
        }),
        (t.dequeue = function () {
          return this.isEmpty() ? null : this.$1.shift();
        }),
        (t.peek = function () {
          return this.isEmpty() ? null : this.$1[0];
        }),
        (t.getLength = function () {
          return this.$1.length;
        }),
        (t.isEmpty = function () {
          return this.getLength() === 0;
        }),
        (t.remove = function (t) {
          var e = this.$1.indexOf(t);
          e > -1 && this.$1.splice(e, 1);
        }),
        e
      );
    })();
    i.default = e;
  },
  66,
);
