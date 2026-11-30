__d(
  "d3-old/scale/scale",
  [],
  function (t, n, r, o, a, i) {
    var e = {};
    function l(e) {
      var t = e[0],
        n = e[e.length - 1];
      return t < n ? [t, n] : [n, t];
    }
    function s(e) {
      return e.rangeExtent ? e.rangeExtent() : l(e.range());
    }
    ((e._scaleExtent = l), (e._scaleRange = s), (a.exports = e));
  },
  null,
);
