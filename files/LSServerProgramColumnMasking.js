__d(
  "LSServerProgramColumnMasking",
  ["FBLogger", "I64"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = [(e || (e = o("I64"))).of_int32(15), e.of_int32(16)],
      u = e.of_int32(-31),
      c = e.of_int32(-37);
    function d(t) {
      var n = t.threadKey;
      if (
        (e || (e = o("I64"))).isI64(n) &&
        ((e || (e = o("I64"))).equal(n, u) || (e || (e = o("I64"))).equal(n, c))
      )
        return !0;
      var r = t.threadType;
      return (
        (e || (e = o("I64"))).isI64(r) &&
        s.some(function (t) {
          return (e || (e = o("I64"))).equal(r, t);
        })
      );
    }
    var m = {
        edit_message_history: {
          columns: ["messageContent"],
          isProtectedRow: function () {
            return !0;
          },
        },
        threads: { columns: ["snippet"], isProtectedRow: d },
      },
      p = new Set();
    function _(e, t, n, o) {
      var a = [e, n, t, o].join("|");
      if (!p.has(a)) {
        p.add(a);
        var i = r("FBLogger")("wmi", "ls_server_program_masked_column");
        e === "read"
          ? i.mustfix(
              "Server program read %s.%s of an E2EE row (sprocs: %s, masked: %s)",
              n,
              t,
              o,
              "true",
            )
          : i.mustfix(
              "Server program update moved a row out of the E2EE class with %s.%s (sprocs: %s, dropped: %s)",
              n,
              t,
              o,
              "true",
            );
      }
    }
    function f(e, t) {
      var n = m[e];
      if (n == null) return null;
      var r = n.columns,
        o = n.isProtectedRow,
        a = t === "" ? "<top level>" : t;
      return {
        maskRow: function (n) {
          if (!o(n)) return n;
          var t = babelHelpers.extends({}, n),
            i = function (o) {
              if (n[o] === void 0) return 1;
              Object.defineProperty(t, o, {
                configurable: !0,
                enumerable: !0,
                get: function () {
                  _("read", o, e, a);
                },
              });
            };
          for (var l of r) i(l);
          return t;
        },
        restrictUpdate: function (n, i, l) {
          if (!o(n) || o(l)) return l;
          var t = l;
          for (var s of r) {
            var u;
            n[s] === void 0 ||
              s in i ||
              (_("carried", s, e, a),
              (t = babelHelpers.extends(
                {},
                t,
                ((u = {}), (u[s] = void 0), u),
              )));
          }
          return t;
        },
      };
    }
    l.getServerProgramColumnMasking = f;
  },
  98,
);
