__d(
  "WAWebDevOverrideDiagnostics",
  [
    "MetaConfigMap",
    "WAWebABPropsCache",
    "WAWebABPropsConfigs",
    "WAWebABPropsUrlOverrideParam",
    "WAWebDbRolloutUtil",
    "WAWebJSUsageDebug",
    "WAWebSchemaVersions",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "-version",
      s = /^metaconfig\[(.+)\]$/,
      u = /^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/,
      c = new Set(["0", "1", "false", "true", "False", "True"]);
    function d(e, t) {
      var n = new URLSearchParams(e);
      return []
        .concat(p(n, t), h(n), C(n), [S(n)], L(n), [m(n)])
        .filter(function (e) {
          return e.names.length > 0;
        })
        .map(function (e) {
          var t = e.kind,
            n = e.names;
          return { kind: t, names: Array.from(new Set(n)) };
        });
    }
    function m(e) {
      return {
        kind: "param_repeated",
        names: Array.from(new Set(e.keys())).filter(function (t) {
          return !t.endsWith("[]") && new Set(e.getAll(t)).size > 1;
        }),
      };
    }
    function p(e, t) {
      var n = f(e, "gk_enable"),
        r = f(e, "gk_disable");
      if (n.size === 0 && r.size === 0) return [];
      var o = Array.from(n).filter(function (e) {
          return r.has(e);
        }),
        a = { kind: "gk_conflicting", names: o },
        i = t();
      if (i == null) return [a];
      var l = g(i),
        s,
        u = [],
        c = [];
      for (var d of new Set(Array.from(n).concat(Array.from(r))))
        if (!o.includes(d)) {
          var m = l.get(d);
          m == null
            ? (s != null || (s = _()), s.has(d) || c.push(d))
            : m.has(n.has(d)) || u.push(d);
        }
      return [
        { kind: "gk_not_applied", names: u },
        { kind: "gk_not_found", names: c },
        a,
      ];
    }
    function _() {
      var e = new Set();
      return e;
    }
    function f(e, t) {
      return new Set(
        e
          .getAll(t)
          .concat(e.getAll(t + "[]"))
          .flatMap(function (e) {
            return e.split(",");
          })
          .map(function (e) {
            return e.trim();
          })
          .filter(function (e) {
            return e !== "";
          }),
      );
    }
    function g(e) {
      var t = new Map();
      for (var n of Object.keys(e)) {
        var r,
          o = n.split("/"),
          a = o.length > 1 ? o[1] : n,
          i = (r = t.get(a)) != null ? r : new Set();
        (i.add(e[n].result), t.set(a, i));
      }
      return t;
    }
    function h(e) {
      var t = [],
        n = [];
      for (var r of Object.keys(o("WAWebABPropsConfigs").ABPropConfigs)) {
        var a = o("WAWebABPropsUrlOverrideParam").getABPropUrlOverrideParam(
          e,
          r,
        );
        a != null &&
          (y(a, o("WAWebABPropsConfigs").ABPropConfigs[r][1])
            ? o("WAWebABPropsCache").peekABPropConfigValue(r).source !==
                "url_override" && t.push(r)
            : n.push(r));
      }
      return [
        { kind: "abprop_not_applied", names: t },
        { kind: "abprop_invalid_value", names: n },
      ];
    }
    function y(e, t) {
      return t === "bool"
        ? c.has(e)
        : t === "int"
          ? /^[+-]?\d+$/.test(e.trim()) && Number.isFinite(Number(e))
          : t === "float"
            ? u.test(e.trim()) && Number.isFinite(Number(e))
            : t === "string"
              ? e !== ""
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      t,
                  );
                })();
    }
    function C(e) {
      var t = Array.from(e).flatMap(function (e) {
        var t,
          n = e[0],
          r = e[1],
          o = (t = s.exec(n)) == null ? void 0 : t[1];
        return o == null ? [] : [{ name: o, value: r }];
      });
      if (t.length === 0) return [];
      var n = b();
      if (n == null) return [];
      var r = [],
        o = [];
      for (var a of t) {
        var i = a.name,
          l = a.value;
        n.has(i) ? v(n.get(i), l) || r.push(i) : o.push(i);
      }
      return [
        { kind: "mc_not_applied", names: r },
        { kind: "mc_not_found", names: o },
      ];
    }
    function b() {
      var e = r("MetaConfigMap").getAll_DO_NOT_USE(),
        t = new Map();
      for (var n of Object.keys(e)) {
        var o = n.split(":");
        o.length > 2 && t.set(o.slice(2).join(":"), e[n].value);
      }
      return t.size > 0 ? t : null;
    }
    function v(e, t) {
      return typeof e == "boolean"
        ? (t === "true" || t === "false") && e === (t === "true")
        : typeof e == "number"
          ? u.test(t) && e === Number(t)
          : String(e) === t;
    }
    function S(t) {
      return {
        kind: "db_version_unknown_db",
        names: Array.from(t.keys()).filter(function (t) {
          return (
            t.endsWith(e) &&
            o("WAWebSchemaVersions").DatabaseNames.cast(
              t.slice(0, -e.length),
            ) == null
          );
        }),
      };
    }
    var R = {
      "wa_web/db_rollout_version:model-storage": function () {
        return r("justknobx")._("1617");
      },
      "wa_web/db_rollout_version:fts-storage": function () {
        return r("justknobx")._("1618");
      },
      "wa_web/db_rollout_version:jobs-storage": function () {
        return r("justknobx")._("1619");
      },
      "wa_web/db_rollout_version:lru-media-storage-idb": function () {
        return r("justknobx")._("1620");
      },
      "wa_web/db_rollout_version:offd-storage": function () {
        return r("justknobx")._("1621");
      },
      "wa_web/db_rollout_version:signal-storage": function () {
        return r("justknobx")._("1623");
      },
      "wa_web/db_rollout_version:guest-events-storage": function () {
        return r("justknobx")._("3982");
      },
      "wa_web/db_rollout_version:worker-storage": function () {
        return r("justknobx")._("1624");
      },
      "wa_web/db_rollout_version_1_based:sw": function () {
        return r("justknobx")._("1662");
      },
      "wa_web/db_rollout_version_1_based:wawc": function () {
        return r("justknobx")._("1663");
      },
      "wa_web/db_rollout_version_1_based:wawc_db_enc": function () {
        return r("justknobx")._("1664");
      },
      "wa_web/db_rollout_version:status-storage": function () {
        return r("justknobx")._("3717");
      },
    };
    function L(t) {
      var n = [],
        r = [],
        a = [];
      for (var i of Object.keys(R)) {
        var l = t.getAll("justknobs[" + i + "]").pop();
        if (l != null) {
          var s = i.slice(i.indexOf(":") + 1),
            c = Number(l);
          if (!u.test(l.trim()) || !Number.isSafeInteger(c)) {
            n.push(s);
            continue;
          }
          var d = R[i]();
          d == null ? a.push(s) : d !== c && r.push(s);
        }
      }
      var m = [
          { kind: "db_knob_invalid_value", names: n },
          { kind: "db_knob_not_applied", names: r },
          { kind: "db_knob_ignored_in_dev", names: a },
        ],
        p = o("WAWebSchemaVersions").DatabaseNames.ModelStorage,
        _ = R["wa_web/db_rollout_version:model-storage"](),
        f =
          o("WAWebSchemaVersions").hasSchemaVersions() && !t.has("" + p + e)
            ? o("WAWebSchemaVersions").getSchemaVersions().get(p)
            : null;
      return (
        f != null &&
          _ !== o("WAWebDbRolloutUtil").AnyDbVersion &&
          f > _ &&
          m.push({
            kind: "local_db_ahead_of_knob",
            names: [p + " v" + f + " (knob " + _ + ")"],
          }),
        m
      );
    }
    l.getDevOverrideIssues = d;
  },
  98,
);
