__d(
  "WAWebCustomerManagerCustomFieldEditDraft",
  ["WAWebCustomerManagerCustomFieldTypes"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return {
        name: e.name,
        options: e.enumOptionKeys.map(function (t, n) {
          var r;
          return {
            id: n,
            key: t,
            value: (r = e.enumValues[n]) != null ? r : "",
          };
        }),
      };
    }
    function s(e, t, n) {
      var r = p(t.name.trim(), n);
      if (e.type !== "ENUM")
        return {
          name: r,
          noOptions: !1,
          options: new Map(),
          tooManyOptions: !1,
        };
      var a = t.options.filter(function (e) {
        return e.value.trim() !== "";
      }).length;
      return {
        name: r,
        noOptions: a === 0,
        options: _(e, t.options),
        tooManyOptions:
          a >
          o("WAWebCustomerManagerCustomFieldTypes")
            .MAX_CUSTOM_FIELD_ENUM_VALUES,
      };
    }
    function u(e) {
      return (
        e.name != null || e.noOptions || e.tooManyOptions || e.options.size > 0
      );
    }
    function c(e, t) {
      var n = t.name.trim(),
        r = n !== e.name ? [{ name: n, type: "renameField" }] : [];
      if (e.type !== "ENUM") return r;
      var o = C(e, t.options),
        a = b(e, t.options),
        i = v(t.options);
      if (o.length === 0 || o.length < e.enumOptionKeys.length)
        return [].concat(r, o, a, i);
      var l = function (n) {
          var t = o.find(function (t) {
            return y(e, t.key) !== n.label;
          });
          if (t != null)
            return {
              v: [].concat(
                r,
                o.filter(function (e) {
                  return e !== t;
                }),
                [n, t],
                i.filter(function (e) {
                  return e !== n;
                }),
              ),
            };
        },
        s;
      for (var u of i) if (((s = l(u)), s)) return s.v;
      return [].concat(r, o.slice(1));
    }
    function d(e, t, n) {
      return babelHelpers.extends({}, e, {
        options: e.options.map(function (e) {
          return e.id === t ? babelHelpers.extends({}, e, { key: n }) : e;
        }),
      });
    }
    function m(e) {
      return e.some(function (e) {
        return e.type === "removeOption";
      });
    }
    function p(e, t) {
      return e === ""
        ? "empty"
        : e.length >
            o("WAWebCustomerManagerCustomFieldTypes")
              .MAX_CUSTOM_FIELD_NAME_LENGTH
          ? "tooLong"
          : t.includes(e)
            ? "duplicate"
            : null;
    }
    function _(e, t) {
      var n = new Map();
      return (f(e, t, n), h(e, t, n), n);
    }
    function f(e, t, n) {
      var r = [];
      for (var a of t) {
        var i = a.value.trim();
        if (i === "") {
          a.key != null && n.set(a.id, "empty");
          continue;
        }
        if (
          i.length >
          o("WAWebCustomerManagerCustomFieldTypes")
            .MAX_CUSTOM_FIELD_ENUM_VALUE_LENGTH
        ) {
          n.set(a.id, "tooLong");
          continue;
        }
        var l = {
          id: a.id,
          label: i,
          unchanged: a.key != null && i === y(e, a.key),
        };
        for (var s of r)
          g(l, s) && (n.set(s.id, "duplicate"), n.set(a.id, "duplicate"));
        r.push(l);
      }
    }
    function g(e, t) {
      return (
        e.label === t.label ||
        ((!e.unchanged || !t.unchanged) &&
          e.label.toLowerCase() === t.label.toLowerCase())
      );
    }
    function h(e, t, n) {
      var r = new Set(
          t.map(function (e) {
            return e.key;
          }),
        ),
        o = new Map();
      e.enumOptionKeys.forEach(function (t, n) {
        var a = e.enumValues[n];
        r.has(t) && a != null && o.set(a.trim(), t);
      });
      for (var a of t) {
        var i = a.value.trim();
        if (!(a.key != null && i === y(e, a.key))) {
          var l = o.get(i);
          a.key != null &&
            l != null &&
            l !== a.key &&
            !n.has(a.id) &&
            n.set(a.id, "inUse");
        }
      }
    }
    function y(e, t) {
      var n;
      return (n = e.enumValues[e.enumOptionKeys.indexOf(t)]) == null
        ? void 0
        : n.trim();
    }
    function C(e, t) {
      var n = new Set(
        t.map(function (e) {
          return e.key;
        }),
      );
      return e.enumOptionKeys
        .filter(function (e) {
          return !n.has(e);
        })
        .map(function (e) {
          return { key: e, type: "removeOption" };
        });
    }
    function b(e, t) {
      return t.flatMap(function (t) {
        var n = t.key;
        if (n == null) return [];
        var r = t.value.trim();
        return r !== y(e, n)
          ? [{ key: n, label: r, type: "renameOption" }]
          : [];
      });
    }
    function v(e) {
      return e.flatMap(function (e) {
        var t = e.value.trim();
        return e.key == null && t !== ""
          ? [{ draftId: e.id, label: t, type: "addOption" }]
          : [];
      });
    }
    ((l.draftFromDefinition = e),
      (l.validateCustomFieldDraft = s),
      (l.hasCustomFieldDraftErrors = u),
      (l.planCustomFieldEdits = c),
      (l.withSavedOptionKey = d),
      (l.hasRemovedOptions = m));
  },
  98,
);
