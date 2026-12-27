__d(
  "WAWebCustomerManagerCustomFieldEditDraft",
  [
    "WAWebCustomerManagerCustomFieldTypes",
    "WAWebCustomerManagerCustomerProfileDecoders",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return {
        defaultValue: f(e),
        isRequired: e.requiredDefault != null,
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
      var r = h(t.name.trim(), n),
        a = _(e, t);
      if (e.type !== "ENUM")
        return {
          defaultValue: a,
          name: r,
          noOptions: !1,
          options: new Map(),
          tooManyOptions: !1,
        };
      var i = t.options.filter(function (e) {
        return e.value.trim() !== "";
      }).length;
      return {
        defaultValue: a,
        name: r,
        noOptions: i === 0,
        options: y(e, t.options),
        tooManyOptions:
          i >
          o("WAWebCustomerManagerCustomFieldTypes")
            .MAX_CUSTOM_FIELD_ENUM_VALUES,
      };
    }
    function u(e) {
      return (
        e.defaultValue != null ||
        e.name != null ||
        e.noOptions ||
        e.tooManyOptions ||
        e.options.size > 0
      );
    }
    function c(e, t) {
      var n = t.name.trim(),
        r = p(e, t),
        o = [].concat(
          n !== e.name ? [{ name: n, type: "renameField" }] : [],
          g(r, e.requiredDefault) ? [] : [{ type: "setRequired", value: r }],
        );
      if (e.type !== "ENUM") return o;
      var a = R(e, t.options),
        i = L(e, t.options),
        l = E(t.options);
      if (a.length === 0 || a.length < e.enumOptionKeys.length)
        return [].concat(o, a, i, l);
      var s = function (n) {
          var t = a.find(function (t) {
            return S(e, t.key) !== n.label;
          });
          if (t != null)
            return {
              v: [].concat(
                o,
                a.filter(function (e) {
                  return e !== t;
                }),
                [n, t],
                l.filter(function (e) {
                  return e !== n;
                }),
              ),
            };
        },
        u;
      for (var c of l) if (((u = s(c)), u)) return u.v;
      return [].concat(o, a.slice(1));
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
      if (!t.isRequired) return null;
      if (e.requiredDefault != null && t.defaultValue === "" && f(e) === "")
        return e.requiredDefault;
      var n = [];
      for (var r of t.options) r.key != null && n.push(r.key);
      return o("WAWebCustomerManagerCustomFieldTypes").toServerCustomFieldValue(
        babelHelpers.extends({}, e, { enumOptionKeys: n }),
        t.defaultValue,
      );
    }
    function _(e, t) {
      return !t.isRequired || p(e, t) != null
        ? null
        : t.defaultValue.trim() === ""
          ? "missing"
          : "invalid";
    }
    function f(e) {
      var t,
        n,
        r,
        a,
        i = e.requiredDefault;
      if (i == null) return "";
      if (i.money_amount != null)
        return e.currencyDecimalPlaces != null && i.money_amount >= 0
          ? o(
              "WAWebCustomerManagerCustomerProfileDecoders",
            ).formatAbsoluteMoneyValue(i.money_amount, e.currencyDecimalPlaces)
          : "";
      var l =
        (t =
          (n =
            (r = (a = i.text_value) != null ? a : i.date_value) != null
              ? r
              : i.enum_option_key) != null
            ? n
            : i.numeric_value) != null
          ? t
          : i.boolean_value;
      return l != null ? String(l) : "";
    }
    function g(e, t) {
      return e == null || t == null
        ? e == null && t == null
        : e.boolean_value === t.boolean_value &&
            e.date_value === t.date_value &&
            e.enum_option_key === t.enum_option_key &&
            e.money_amount === t.money_amount &&
            e.numeric_value === t.numeric_value &&
            e.text_value === t.text_value;
    }
    function h(e, t) {
      return e === ""
        ? "empty"
        : o("WAWebCustomerManagerCustomFieldTypes").customFieldCharacterCount(
              e,
            ) >
            o("WAWebCustomerManagerCustomFieldTypes")
              .MAX_CUSTOM_FIELD_NAME_LENGTH
          ? "tooLong"
          : t.includes(e)
            ? "duplicate"
            : null;
    }
    function y(e, t) {
      var n = new Map();
      return (C(e, t, n), v(e, t, n), n);
    }
    function C(e, t, n) {
      var r = [];
      for (var a of t) {
        var i = a.value.trim();
        if (i === "") {
          a.key != null && n.set(a.id, "empty");
          continue;
        }
        if (
          o("WAWebCustomerManagerCustomFieldTypes").customFieldCharacterCount(
            i,
          ) >
          o("WAWebCustomerManagerCustomFieldTypes")
            .MAX_CUSTOM_FIELD_ENUM_VALUE_LENGTH
        ) {
          n.set(a.id, "tooLong");
          continue;
        }
        var l = {
          id: a.id,
          label: i,
          unchanged: a.key != null && i === S(e, a.key),
        };
        for (var s of r)
          b(l, s) && (n.set(s.id, "duplicate"), n.set(a.id, "duplicate"));
        r.push(l);
      }
    }
    function b(e, t) {
      return (
        e.label === t.label ||
        ((!e.unchanged || !t.unchanged) &&
          e.label.toLowerCase() === t.label.toLowerCase())
      );
    }
    function v(e, t, n) {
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
        if (!(a.key != null && i === S(e, a.key))) {
          var l = o.get(i);
          a.key != null &&
            l != null &&
            l !== a.key &&
            !n.has(a.id) &&
            n.set(a.id, "inUse");
        }
      }
    }
    function S(e, t) {
      var n;
      return (n = e.enumValues[e.enumOptionKeys.indexOf(t)]) == null
        ? void 0
        : n.trim();
    }
    function R(e, t) {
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
    function L(e, t) {
      return t.flatMap(function (t) {
        var n = t.key;
        if (n == null) return [];
        var r = t.value.trim();
        return r !== S(e, n)
          ? [{ key: n, label: r, type: "renameOption" }]
          : [];
      });
    }
    function E(e) {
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
