__d(
  "QueueDataStructure",
  ["PublicLinkedList"],
  function (t, n, r, o, a, i, l) {
    var e = (function () {
      function e() {
        ((this.$1 = new (r("PublicLinkedList").WithData)()), (this.$2 = 0));
      }
      var t = e.prototype;
      return (
        (t.enqueue = function (t) {
          (this.$1.push(t), this.$2++);
        }),
        (t.enqueueList = function (t) {
          var e = this;
          t.forEach(function (t) {
            e.enqueue(t);
          });
        }),
        (t.dequeue = function () {
          if (this.isEmpty()) return null;
          var e = this.$1.shift();
          return (this.$2--, e);
        }),
        (t.peek = function () {
          return this.isEmpty() ? null : this.$1.headNode.data;
        }),
        (t.getLength = function () {
          return this.$2;
        }),
        (t.isEmpty = function () {
          return this.$2 === 0;
        }),
        e
      );
    })();
    l.default = e;
  },
  98,
);
