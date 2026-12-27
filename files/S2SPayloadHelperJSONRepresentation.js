__d(
  "S2SPayloadHelperJSONRepresentation",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "DELIMITER",
      l = 4,
      s = 20;
    function u(t) {
      var n = JSON.stringify(t, null, e);
      if (n == null) return [];
      var r = n.split("\n");
      return d(r);
    }
    function c(t) {
      var n = JSON.stringify(t, null, e);
      if (n == null) return "";
      var r = n.split("\n");
      return m(r);
    }
    var d = function (t) {
        var e = [];
        return (
          t.forEach(function (t, n) {
            var r = (t.match(/DELIMITER/g) || []).length,
              o = t.replace(/DELIMITER/g, ""),
              a = s * r;
            e.push({ JSONString: o, offset: a });
          }),
          e
        );
      },
      m = function (t) {
        var e = [];
        return (
          t.forEach(function (t, n) {
            var r = (t.match(/DELIMITER/g) || []).length,
              o = t.replace(/DELIMITER/g, ""),
              a = " ".repeat(l * r) + o;
            e.push(a);
          }),
          e.join("\n")
        );
      };
    ((i.getJSONRepresentation = u), (i.getCopyableStringRepresentation = c));
  },
  66,
);
