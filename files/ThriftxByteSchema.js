__d(
  "ThriftxByteSchema",
  ["ThriftxAbstractSchema", "ThriftxHashCode", "ThriftxType", "err"],
  function (t, n, r, o, a, i, l) {
    var e = -128,
      s = 127,
      u = (function (t) {
        function n() {
          return t.apply(this, arguments) || this;
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.accept = function (t) {
            for (
              var e = arguments.length, n = new Array(e > 1 ? e - 1 : 0), r = 1;
              r < e;
              r++
            )
              n[r - 1] = arguments[r];
            return t.visitByte.apply(t, [this].concat(n));
          }),
          (a.getType = function () {
            return r("ThriftxType").BYTE;
          }),
          (a.getIntrinsicDefault = function () {
            return 0;
          }),
          (a.coerce = function (t) {
            return t;
          }),
          (a.canonicalize = function (n) {
            if (!Number.isFinite(n))
              throw r("err")(
                "Cannot canonicalize " +
                  n +
                  " as byte: value must be a finite number",
              );
            return n === -0 ? 0 : Math.max(e, Math.min(s, Math.trunc(n)));
          }),
          (a.uncanonicalize = function (t) {
            return t;
          }),
          (a.computeHashCode = function (t) {
            return o("ThriftxHashCode").createThriftxHashCode(t);
          }),
          (a.serialize = function (t, n) {
            t.writeByte(n);
          }),
          (a.deserialize = function (t) {
            return t.readByte();
          }),
          n
        );
      })(o("ThriftxAbstractSchema").ThriftxAbstractSchema),
      c = new u();
    l.default = c;
  },
  98,
);
