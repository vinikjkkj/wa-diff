__d(
  "AccessibleLayer",
  ["fbt", "DOM", "Event", "Focus"],
  function (t, n, r, o, a, i, l, s) {
    var e = (function () {
      function e(e) {
        ((this.$1 = e), (this.$2 = null));
      }
      var t = e.prototype;
      return (
        (t.enable = function () {
          ((this.$3 = this.$1.subscribe("aftershow", this.$5.bind(this))),
            (this.$4 = this.$1.subscribe("hide", this.$6.bind(this))));
        }),
        (t.disable = function () {
          (this.$2 && this.$2.remove(),
            this.$3.unsubscribe(),
            (this.$2 = this.$3 = null));
        }),
        (t.$7 = function () {
          var e = this.$1.getCausalElement();
          (e &&
            (e.tabIndex == null
              ? ((e.tabIndex = -1), o("Focus").setWithoutOutline(e))
              : o("Focus").set(e)),
            this.$1.hide());
        }),
        (t.$8 = function () {
          var e = this.$1.getContentRoot();
          if (
            !(
              r("DOM").scry(e, '[role="dialog"]').length <= 0 &&
              (r("DOM").scry(e, '[role="listbox"]').length > 0 ||
                r("DOM").scry(e, '[role="menu"]').length > 0)
            )
          ) {
            var t = r("DOM").scry(e, ".layer_close_elem")[0];
            (t ||
              ((t = r("DOM").create(
                "a",
                {
                  className: "accessible_elem layer_close_elem",
                  href: "#",
                  role: "button",
                },
                [s._(/*BTDS*/ "")],
              )),
              r("DOM").appendContent(e, t)),
              (this.$2 = r("Event").listen(t, "click", this.$7.bind(this))));
          }
        }),
        (t.$5 = function () {
          this.$2 || this.$8();
        }),
        (t.$6 = function () {
          (this.$2 && this.$2.remove(), (this.$2 = null));
        }),
        e
      );
    })();
    l.default = e;
  },
  226,
);
