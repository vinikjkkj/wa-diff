__d(
  "d3-old/core/ns",
  [],
  function (t, n, r, o, a, i) {
    var e = {
        svg: "http://www.w3.org/2000/svg",
        xhtml: "http://www.w3.org/1999/xhtml",
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace",
        xmlns: "http://www.w3.org/2000/xmlns/",
      },
      l = {
        prefix: e,
        qualify: function (n) {
          var t = n.indexOf(":"),
            r = n;
          return (
            t >= 0 && ((r = n.substring(0, t)), (n = n.substring(t + 1))),
            Object.prototype.hasOwnProperty.call(e, r)
              ? { space: e[r], local: n }
              : n
          );
        },
      };
    a.exports = l;
  },
  null,
);
