__d(
  "LayerMouseHooks",
  ["Arbiter", "ContextualThing", "Event", "Layer"],
  function (t, n, r, o, a, i, l) {
    var e = new (r("Arbiter"))(),
      s = (function () {
        function t(e) {
          ((this.$1 = e), (this.$2 = []), (this.$3 = !1));
        }
        var n = t.prototype;
        return (
          (n.enable = function () {
            var t = this;
            this.$2 = [
              e.subscribe("mouseenter", this.$4.bind(this)),
              e.subscribe("mouseleave", this.$5.bind(this)),
              this.$1.subscribe("hide", function () {
                t.$3 = !1;
              }),
            ];
          }),
          (n.disable = function () {
            for (; this.$2.length; ) {
              var e;
              (e = this.$2.pop()) == null || e.unsubscribe();
            }
            ((this.$2 = []), (this.$3 = !1));
          }),
          (n.$4 = function (t, n) {
            !this.$3 &&
              this.$6(n) &&
              (this.$1.inform("mouseenter", n), (this.$3 = !0));
          }),
          (n.$5 = function (t, n) {
            this.$3 &&
              (!n || !this.$6(n)) &&
              (this.$1.inform("mouseleave", n), (this.$3 = !1));
          }),
          (n.$6 = function (t) {
            return o("ContextualThing").containsIncludingLayers(
              this.$1.getContentRoot(),
              t,
            );
          }),
          t
        );
      })();
    (r("Layer").subscribe("show", function (t, n) {
      var o = n.getContentRoot(),
        a = [
          r("Event").listen(o, "mouseenter", function () {
            e.inform("mouseenter", o);
          }),
          r("Event").listen(o, "mouseleave", function (t) {
            e.inform("mouseleave", t.getRelatedTarget());
          }),
        ],
        i = n.subscribe("hide", function () {
          for (var e; a.length; ) {
            var t;
            (t = a.pop()) == null || t.remove();
          }
          ((e = i) == null || e.unsubscribe(), (i = null), (a = []));
        });
    }),
      (l.default = s));
  },
  98,
);
