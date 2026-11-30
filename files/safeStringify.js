__d(
  "safeStringify",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      var t = Reflect.apply(Object.prototype.toString, e, []);
      return typeof t == "string" ? t : "[object Unknown]";
    }
    function l(t) {
      if (t != null && typeof t == "object")
        try {
          return typeof t.toString == "function" &&
            t.toString() !== Object.prototype.toString()
            ? "[object toString='" + t.toString() + "']"
            : e(t);
        } catch (e) {
          return "Failed to stringify object";
        }
      return "Value is not an object";
    }
    function s(e) {
      if (e == null || typeof e != "object")
        return "Data is not valid to stringify";
      var t = new Set();
      try {
        var n = JSON.stringify(e, function (e, n) {
          return typeof n == "function"
            ? "[function]"
            : typeof n == "object" && n != null
              ? n.constructor === Array
                ? n
                : n.constructor === Object ||
                    n.constructor === Set ||
                    n.constructor === Map
                  ? t.has(n)
                    ? "[circular reference toString='" + l(n) + "']"
                    : (t.add(n),
                      n instanceof Map || n instanceof Set ? Array.from(n) : n)
                  : l(n)
              : n;
        });
        return n;
      } catch (e) {
        return "Data is not valid to stringify";
      }
    }
    i.default = s;
  },
  66,
);
