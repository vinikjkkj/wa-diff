__d(
  "MjvBuiltins",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = Array;
    function l(t) {
      var n = e;
      return n.isArray(t);
    }
    var s = Math,
      u = Number;
    function c(e) {
      return u.isInteger(e);
    }
    function d(e) {
      return u.isNaN(e);
    }
    function m(e) {
      return s.abs(e);
    }
    function p(e) {
      return s.ceil(e);
    }
    function _(e, t) {
      return s.min(e, t);
    }
    var f = Object.getOwnPropertyDescriptor;
    function g(e, t) {
      return f(e, t) != null;
    }
    var h = Object.prototype;
    function y(e, t, n) {
      return (
        (typeof n == "function" || t === "__proto__") && t in h && !g(e, t)
      );
    }
    var C = {
      arrayIsArray: Array.isArray,
      getOwnPropertyNames: Object.getOwnPropertyNames,
      getPrototypeOf: Object.getPrototypeOf,
      hasOwn: g,
      isArray: l,
      isInheritedValue: y,
      isInteger: c,
      isNaNValue: d,
      mathAbs: m,
      mathCeil: p,
      mathMin: _,
      objectKeys: Object.keys,
      objectPrototype: h,
      stringify: JSON.stringify,
    };
    i.default = C;
  },
  66,
);
