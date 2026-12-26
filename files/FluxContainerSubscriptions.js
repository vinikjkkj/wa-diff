__d(
  "FluxContainerSubscriptions",
  [
    "expectationViolation",
    "getUniformDispatcher",
    "nullthrows",
    "shallowArrayEqual",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = null,
      s = (function () {
        function t(e) {
          ((this.$1 = []), (this.$4 = e != null ? e : this.constructor.name));
        }
        t.setWakeObserver = function (n) {
          e = n;
        };
        var n = t.prototype;
        return (
          (n.setStores = function (n) {
            var t = this;
            if (!(this.$3 && r("shallowArrayEqual")(this.$3, n))) {
              if (((this.$3 = n), this.$7(), this.$8(), n.length === 0)) {
                r("expectationViolation")(
                  "there should be at least 1 store in a flux subscription",
                );
                return;
              }
              var o = !1,
                a = [],
                i = function () {
                  o &&
                    (e == null || e(t.$4),
                    t.$1.forEach(function (e) {
                      return e();
                    }),
                    (o = !1));
                },
                l = r("getUniformDispatcher")(n),
                s = function () {
                  if (l.registerContainer != null)
                    t.$6 = l.registerContainer(function (e) {
                      i();
                    }, t.$4);
                  else {
                    var e = n.map(function (e) {
                      return e.getDispatchToken();
                    });
                    t.$6 = l.register(
                      function (t) {
                        (l.waitFor(e), i());
                      },
                      t.$4,
                      null,
                      t.$4,
                    );
                  }
                  l.explicitlyRegisterStore && l.explicitlyRegisterStore(t);
                };
              ((this.$2 = n.map(function (e) {
                return e.addListener(function () {
                  o = !0;
                });
              })),
                s(),
                (this.$5 = l));
            }
          }),
          (n.addListener = function (t) {
            this.$1.push(t);
          }),
          (n.removeListener = function (t) {
            var e = this.$1.indexOf(t);
            e !== -1 && this.$1.splice(e, 1);
          }),
          (n.getNumListeners = function () {
            return this.$1.length;
          }),
          (n.reset = function () {
            (this.$7(), this.$8(), this.$9(), this.$10());
          }),
          (n.$7 = function () {
            this.$2 &&
              (this.$2.forEach(function (e) {
                return e.remove();
              }),
              (this.$2 = null));
          }),
          (n.$8 = function () {
            (this.$5 && this.$6 != null && this.$5.unregister(this.$6),
              (this.$5 = null),
              (this.$6 = null));
          }),
          (n.$10 = function () {
            this.$3 = null;
          }),
          (n.$9 = function () {
            this.$1 = [];
          }),
          (n.getDispatchToken = function () {
            return r("nullthrows")(this.$6, "dispatchToken must be set");
          }),
          t
        );
      })();
    l.default = s;
  },
  98,
);
