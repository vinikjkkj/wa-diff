__d(
  "WAWebBusinessDirectConnectionCollection",
  [
    "Promise",
    "WAWebApiDirectConnectionKeys",
    "WAWebBaseCollection",
    "WAWebBusinessDirectConnectionModel",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (function (t) {
        function r() {
          return t.apply(this, arguments) || this;
        }
        babelHelpers.inheritsLoose(r, t);
        var a = r.prototype;
        return (
          (a.removeCypher = function (r) {
            var t = this.get(r);
            return t
              ? (this.remove(t),
                o("WAWebApiDirectConnectionKeys").removeDirectConnectionKeys(
                  r.toJid(),
                ))
              : (e || (e = n("Promise"))).resolve();
          }),
          r
        );
      })(o("WAWebBaseCollection").BaseCollection);
    s.model = r("WAWebBusinessDirectConnectionModel");
    var u = new s();
    l.default = u;
  },
  98,
);
