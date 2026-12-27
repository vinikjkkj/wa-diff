__d(
  "RelayRouteLite",
  ["invariant", "createRelayRouteURILite", "forEachObject"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = (function () {
      function e(t, n) {
        var o = this.constructor,
          a = o.path,
          i = o.routeName;
        (o !== e || s(0, 4074),
          i || s(0, 4075, o.name || "<<anonymous>>"),
          this.prepareVariables == null ||
            s(0, 4076, o.name || "<<anonymous>>"),
          Object.defineProperty(this, "name", {
            enumerable: !0,
            value: this.constructor.routeName,
          }));
        var l = this.$1(babelHelpers.extends({}, t));
        Object.defineProperty(this, "params", { enumerable: !0, value: l });
        var u = n;
        Object.defineProperty(this, "uri", {
          enumerable: !0,
          get: function () {
            return (!u && a && (u = r("createRelayRouteURILite")(o, l)), u);
          },
        });
      }
      var t = e.prototype;
      return (
        (t.$1 = function (t) {
          var e = this.constructor,
            n = e.paramDefinitions,
            o = e.prepareParams,
            a = e.routeName,
            i = t;
          return (
            o && (i = o(t)),
            n &&
              r("forEachObject")(n, function (e, t) {
                if (i) {
                  if (Object.prototype.hasOwnProperty.call(i, t)) return;
                  i[t] = void 0;
                }
                !e.required || s(0, 4077, t, a);
              }),
            i || {}
          );
        }),
        e
      );
    })();
    ((e.addTrailingSlashToURI = !1), (e.queries = {}), (l.default = e));
  },
  98,
);
