__d(
  "RelayEverywhereFlux",
  ["FluxContainerSubscriptions", "LoadObject", "gkx", "relay-runtime"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return e && t instanceof r("LoadObject") && t.isLoading();
    }
    function s(e, t) {
      var n = t instanceof r("LoadObject") ? t.getCreatorModuleID() : null;
      return n == null
        ? "RelayEverywhere(" + e + ")"
        : "RelayEverywhere(" + e + ") <- " + n;
    }
    function u(e, t, n) {
      if (!r("gkx")("5518")) return (n(), null);
      var o = t();
      return e !== o ? (n(), o) : e;
    }
    function c(t, n, a, i) {
      i === void 0 && (i = !1);
      var l = null,
        c = null;
      return {
        getSuspenseDisplayName: function () {
          return s(a, c);
        },
        read: function () {
          var r = t(n);
          return ((c = r), e(i, r) ? o("relay-runtime").suspenseSentinel() : r);
        },
        subscribe: function (o) {
          var e = t.getStores(n),
            i = new (r("FluxContainerSubscriptions"))(a);
          return (
            e.length > 0 && i.setStores(e),
            i.addListener(function () {
              l = u(
                l,
                function () {
                  return t(n);
                },
                o,
              );
            }),
            function () {
              return i.reset();
            }
          );
        },
      };
    }
    function d(t, n, a) {
      a === void 0 && (a = !1);
      var i = null,
        l = null;
      return {
        getSuspenseDisplayName: function () {
          return s(n, l);
        },
        read: function () {
          var n = t();
          return ((l = n), e(a, n) ? o("relay-runtime").suspenseSentinel() : n);
        },
        subscribe: function (o) {
          var e = t.getStores(),
            a = new (r("FluxContainerSubscriptions"))(n);
          return (
            e.length > 0 && a.setStores(e),
            a.addListener(function () {
              i = u(
                i,
                function () {
                  return t();
                },
                o,
              );
            }),
            function () {
              return a.reset();
            }
          );
        },
      };
    }
    ((l.subscribe = c), (l.subscribeWithoutContext = d));
  },
  98,
);
