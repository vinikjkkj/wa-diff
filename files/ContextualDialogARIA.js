__d(
  "ContextualDialogARIA",
  ["DOM", "getOrCreateDOMID"],
  function (t, n, r, o, a, i, l) {
    var e = (function () {
      function e(e) {
        this.$1 = e;
      }
      var t = e.prototype;
      return (
        (t.enable = function () {
          this.$2 = this.$1.subscribe("beforeshow", this.$3.bind(this));
        }),
        (t.disable = function () {
          var e;
          ((e = this.$2) == null || e.unsubscribe(), (this.$2 = null));
        }),
        (t.$3 = function () {
          var e = this.$1.getCausalElement();
          if (e) {
            var t = r("DOM").scry(this.$1.getRoot(), ".accessible_elem");
            t.length &&
              e.setAttribute("aria-describedby", r("getOrCreateDOMID")(t[0]));
          }
        }),
        e
      );
    })();
    l.default = e;
  },
  98,
);
