__d(
  "LRUMap",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
        function e(e) {
          var t = e.entries,
            n = e.limit;
          ((this.size = 0),
            (this.limit = n),
            (this.oldest = this.newest = void 0),
            (this.$1 = new Map()),
            t != null && (this.assign(t), n < 1 && (this.limit = this.size)));
        }
        var t = e.prototype;
        return (
          (t.assign = function (t) {
            var e = this,
              n = null,
              r = this.limit || Number.MAX_VALUE;
            (this.$1.clear(),
              t.forEach(function (t) {
                var o = new l(t.key, t.value);
                if (
                  (e.$1.set(o.key, o),
                  n == null ? (e.oldest = o) : ((n.next = o), (o.prev = n)),
                  (n = o),
                  r-- == 0)
                ) {
                  var a = new Error(
                    "Tried to init with more entries than the limit",
                  );
                  throw (a.stack, a);
                }
              }),
              (this.newest = n),
              (this.size = this.$1.size));
          }),
          (t.$2 = function (t) {
            t !== this.newest &&
              (t.next &&
                (t === this.oldest && (this.oldest = t.next),
                (t.next.prev = t.prev)),
              t.prev && (t.prev.next = t.next),
              (t.next = void 0),
              (t.prev = this.newest),
              this.newest && (this.newest.next = t),
              (this.newest = t));
          }),
          (t.get = function (t) {
            var e = this.$1.get(t);
            return e ? (this.$2(e), e.value) : null;
          }),
          (t.set = function (t, n) {
            var e = this.$1.get(t);
            return e
              ? ((e.value = n), this.$2(e), this)
              : (this.$1.set(t, (e = new l(t, n))),
                this.newest
                  ? ((this.newest.next = e), (e.prev = this.newest))
                  : (this.oldest = e),
                (this.newest = e),
                ++this.size,
                this.size > this.limit && this.$3(),
                this);
          }),
          (t.$3 = function () {
            var e = this.oldest;
            if (e)
              return (
                this.oldest != null
                  ? ((this.oldest = this.oldest.next),
                    this.oldest != null && (this.oldest.prev = void 0))
                  : ((this.oldest = void 0), (this.newest = void 0)),
                (e.next = e.prev = void 0),
                this.$1.delete(e.key),
                --this.size,
                [e.key, e.value]
              );
          }),
          (t.clear = function () {
            ((this.oldest = this.newest = void 0),
              (this.size = 0),
              this.$1.clear());
          }),
          (t.toJSON = function () {
            for (var e = new Array(this.size), t = 0, n = this.oldest; n; )
              ((e[t++] = { key: n.key, value: n.value }), (n = n.next));
            return e;
          }),
          e
        );
      })(),
      l = function (t, n) {
        ((this.key = t),
          (this.value = n),
          (this.next = void 0),
          (this.prev = void 0));
      };
    i.default = e;
  },
  66,
);
