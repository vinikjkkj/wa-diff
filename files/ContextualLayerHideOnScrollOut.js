__d(
  "ContextualLayerHideOnScrollOut",
  ["Event", "SubscriptionsHandler"],
  function (t, n, r, o, a, i, l) {
    var e = (function () {
      function e(e) {
        this.$1 = e;
      }
      var t = e.prototype;
      return (
        (t.enable = function () {
          var e = this;
          this.$4 == null &&
            ((this.$4 = new (r("SubscriptionsHandler"))()),
            this.$4.addSubscriptions(
              this.$1.subscribe("contextchange", function () {
                return e.$5();
              }),
              this.$1.subscribe("show", function () {
                return e.$6();
              }),
              this.$1.subscribe("hide", function () {
                return e.$7();
              }),
            ));
        }),
        (t.disable = function () {
          (this.$4 != null && (this.$4.release(), (this.$4 = null)), this.$7());
        }),
        (t.$6 = function () {
          var e = this;
          if (this.$2 == null) {
            if (
              ((this.$3 = this.$1.getContextScrollParent()), this.$3 === window)
            )
              return;
            this.$2 = r("Event").listen(this.$3, "scroll", function () {
              return e.$8();
            });
          }
        }),
        (t.$7 = function () {
          this.$2 && (this.$2.remove(), (this.$2 = null), (this.$3 = null));
        }),
        (t.$8 = function () {
          var e = this.$3,
            t = this.$1;
          if (!(e == null || t == null)) {
            var n = t.getContent().getBoundingClientRect(),
              r = e.getBoundingClientRect(),
              o = n.bottom <= r.top || n.top >= r.bottom,
              a = n.right <= r.left || n.left >= r.right;
            (o || a) && t.hide();
          }
        }),
        (t.$5 = function () {
          if (
            (this.detach != null && this.detach(),
            this.attach != null && this.$1.isShown())
          ) {
            var e;
            (e = this.attach) == null || e.call(this);
          }
        }),
        e
      );
    })();
    l.default = e;
  },
  98,
);
