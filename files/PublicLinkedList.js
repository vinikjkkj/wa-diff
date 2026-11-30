__d(
  "PublicLinkedList",
  ["vulture"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function () {
        function e() {
          ((this.headNode = null), (this.tailNode = null), (this.length = 0));
        }
        var t = e.prototype;
        return (
          (t.first = function () {
            return this.headNode;
          }),
          (t.shift = function () {
            if (this.headNode == null) return null;
            var e = this.headNode;
            return (
              (this.headNode = e.nextNode),
              this.headNode
                ? (this.headNode.prevNode = null)
                : (this.tailNode = null),
              this.length--,
              e
            );
          }),
          (t.unshift = function (t) {
            return (
              (t.nextNode = this.headNode),
              this.headNode != null && (this.headNode.prevNode = t),
              (this.headNode = t),
              this.tailNode == null && (this.tailNode = t),
              this.length++,
              t
            );
          }),
          (t.insertAfter = function (t, n) {
            return t
              ? ((n.prevNode = t),
                (n.nextNode = t.nextNode),
                t.nextNode ? (t.nextNode.prevNode = n) : (this.tailNode = n),
                (t.nextNode = n),
                this.length++,
                n)
              : this.unshift(n);
          }),
          (t.last = function () {
            return this.tailNode;
          }),
          (t.pop = function () {
            if (this.tailNode == null) return null;
            var e = this.tailNode;
            return (
              (this.tailNode = e.prevNode),
              this.tailNode
                ? (this.tailNode.nextNode = null)
                : (this.headNode = null),
              this.length--,
              e
            );
          }),
          (t.push = function (t) {
            return (
              (t.prevNode = this.tailNode),
              this.tailNode != null && (this.tailNode.nextNode = t),
              (this.tailNode = t),
              this.headNode == null && (this.headNode = t),
              this.length++,
              t
            );
          }),
          (t.insertBefore = function (t, n) {
            return t
              ? ((n.prevNode = t.prevNode),
                (n.nextNode = t),
                t.prevNode ? (t.prevNode.nextNode = n) : (this.headNode = n),
                (t.prevNode = n),
                this.length++,
                n)
              : this.push(n);
          }),
          (t.remove = function (t) {
            (t.prevNode
              ? (t.prevNode.nextNode = t.nextNode)
              : (this.headNode = t.nextNode),
              t.nextNode
                ? (t.nextNode.prevNode = t.prevNode)
                : (this.tailNode = t.prevNode),
              (t.prevNode = t.nextNode = null),
              this.length--);
          }),
          (t.reverse = function () {
            for (var e = (this.tailNode = this.headNode), t, n; e; )
              ((n = e.nextNode),
                (e.prevNode = n),
                (e.nextNode = t),
                (t = e),
                (e = n));
            this.headNode = t;
          }),
          (t.forEach = function (t, n) {
            for (var e = this.headNode; e; e = e.nextNode) t.call(n, e, this);
          }),
          (t.some = function (t, n) {
            for (var e = this.headNode; e; e = e.nextNode)
              if (t.call(n, e, this)) return !0;
            return !1;
          }),
          (t.every = function (t, n) {
            for (var e = this.headNode; e; e = e.nextNode)
              if (!t.call(n, e, this)) return !1;
            return !0;
          }),
          (t.filter = function (t, n) {
            for (
              var e = new this.constructor(), r = this.headNode;
              r;
              r = r.nextNode
            )
              t.call(n, r, this) && e.push(r);
            return e;
          }),
          (t.toArray = function () {
            for (var e = [], t = this.headNode; t; t = t.nextNode) e.push(t);
            return e;
          }),
          (e.fromArray = function (t) {
            for (var e = new this(), n = 0; n < t.length; n++) e.push(t[n]);
            return e;
          }),
          e
        );
      })(),
      s = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.first = function () {
            return this.headNode != null ? this.headNode.data : null;
          }),
          (n.shift = function () {
            var t = e.prototype.shift.call(this);
            return t && t.data;
          }),
          (n.unshift = function (n) {
            var t = new u();
            return ((t.data = n), e.prototype.unshift.call(this, t));
          }),
          (n.insertAfter = function (n, r) {
            var t = new u();
            return ((t.data = r), e.prototype.insertAfter.call(this, n, t));
          }),
          (n.last = function () {
            return this.tailNode != null ? this.tailNode.data : null;
          }),
          (n.pop = function () {
            r("vulture")("wCGTk5mJ31ixaLanP9WNNLJQ4bg=");
            var t = e.prototype.pop.call(this);
            return t && t.data;
          }),
          (n.push = function (n) {
            var t = new u();
            return ((t.data = n), e.prototype.push.call(this, t));
          }),
          (n.insertBefore = function (n, r) {
            var t = new u();
            return ((t.data = r), e.prototype.insertBefore.call(this, n, t));
          }),
          (n.remove = function (n) {
            (e.prototype.remove.call(this, n), (n.data = null));
          }),
          (n.forEach = function (n, r) {
            return e.prototype.forEach.call(this, function (e, t) {
              return n.call(r, e.data, e, t);
            });
          }),
          (n.some = function (n, r) {
            return e.prototype.some.call(this, function (e, t) {
              return n.call(r, e.data, e, t);
            });
          }),
          (n.every = function (n, r) {
            return e.prototype.every.call(this, function (e, t) {
              return n.call(r, e.data, e, t);
            });
          }),
          (n.filter = function (n, r) {
            return e.prototype.filter.call(this, function (e, t) {
              return n.call(r, e.data, e, t);
            });
          }),
          (n.map = function (t, n) {
            for (
              var e = new this.constructor(), r = this.headNode;
              r;
              r = r.nextNode
            )
              e.push(t.call(n, r.data, r, this));
            return e;
          }),
          (n.toArray = function () {
            return e.prototype.toArray.call(this).map(function (e) {
              return e.data;
            });
          }),
          t
        );
      })(e);
    e.WithData = s;
    var u = (function () {
      function e() {
        this.prevNode = this.nextNode = null;
      }
      var t = e.prototype;
      return (
        (t.next = function () {
          return this.nextNode;
        }),
        (t.prev = function () {
          return this.prevNode;
        }),
        e
      );
    })();
    ((e.Node = u), (l.default = e));
  },
  98,
);
