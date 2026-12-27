__d(
  "getAssignedPermissionsSummary",
  ["fbt", "intlList"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = (290727579301631).toString(),
      u = (0x91d4c745830f7).toString(),
      c = (461340961883703).toString(),
      d = (0x408c4682cb36a).toString(),
      m = (0x3e1edde05c4f3).toString();
    function p(t) {
      var n = t.assignedTaskIDs,
        o = t.emptyMessage,
        a = t.excludeAccessTypePrefix,
        i = a === void 0 ? !1 : a,
        l = t.fullControlSupported,
        c = t.getAssetPermissionTaskType,
        p = t.getHardImpliedTaskIDs,
        h = t.getTaskLabel,
        y = t.shouldCondenseTasks,
        C = y === void 0 ? !1 : y;
      if (n.length === 0) return o != null ? o : s._(/*BTDS*/ "");
      if (n.includes(u) && !n.includes(e)) return s._(/*BTDS*/ "");
      var b = f({
          assignedTaskIDs: n,
          getHardImpliedTaskIDs: p,
          getTaskLabel: h,
        }),
        v = n.some(function (e) {
          return c(e) === "FULL_CONTROL_TASK";
        }),
        S = v ? "FULL_CONTROL" : "PARTIAL_ACCESS";
      if (n.includes(d) || n.includes(m)) return r("intlList")(b);
      if (i)
        switch (S) {
          case "FULL_CONTROL":
            return _();
          default:
            return r("intlList")(b);
        }
      switch (S) {
        case "FULL_CONTROL":
          return C ? s._(/*BTDS*/ "") : _();
        case "PARTIAL_ACCESS": {
          if (!l)
            return s._(/*BTDS*/ "", [
              s._param("list of permitted asset tasks", r("intlList")(b)),
            ]);
          if (!C)
            return s._(/*BTDS*/ "", [
              s._param("list of permitted asset tasks", r("intlList")(b)),
            ]);
          var R = g(n);
          return R ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
        }
        default:
          return s._(/*BTDS*/ "", [
            s._param("list of permitted asset tasks", r("intlList")(b)),
          ]);
      }
    }
    function _() {
      return s._(/*BTDS*/ "");
    }
    function f(e) {
      var t = e.assignedTaskIDs,
        n = e.getHardImpliedTaskIDs,
        r = e.getTaskLabel,
        o = t,
        a = g(t);
      if (a) {
        var i = new Set(n(c));
        o = o.filter(function (e) {
          return !i.has(e);
        });
      }
      return o.map(r).filter(Boolean);
    }
    function g(e) {
      return e.some(function (e) {
        return e === c;
      });
    }
    l.default = p;
  },
  226,
);
