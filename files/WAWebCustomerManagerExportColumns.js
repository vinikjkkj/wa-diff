__d(
  "WAWebCustomerManagerExportColumns",
  [
    "fbt",
    "WAWebContactImportSmartColumnDetection",
    "WAWebContactImportTemplateParsingUtils",
    "WAWebCustomerManagerCustomFieldTypes",
    "WAWebCustomerManagerCustomerProfileDecoders",
    "WAWebCustomerManagerImportTargets",
    "WAWebCustomerManagerImportTemplateUtils",
    "WAWebCustomerManagerSearchValueMatcher",
    "WAWebCustomerProfileBirthday",
    "WAWebLeadStage",
    "err",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e;
    function u(e) {
      return e == null || e <= 0
        ? ""
        : o("WAWebCustomerManagerSearchValueMatcher").formatSearchDateIso(
            new Date(e * 1e3),
            "instant",
          );
    }
    function c(e) {
      return e.birthday == null
        ? ""
        : o("WAWebCustomerProfileBirthday").formatBirthdayToIso(
            e.birthday,
            e.birthdayIso,
          );
    }
    function d(e) {
      var t = o("WAWebLeadStage").getLeadStageFromNumber(e);
      return t == null ? "" : o("WAWebLeadStage").getLeadStageCanonicalName(t);
    }
    function m(e) {
      var t;
      return e == null
        ? ""
        : (t = o(
              "WAWebCustomerManagerCustomerProfileDecoders",
            ).toAcquisitionSourceFilterText(e)) != null
          ? t
          : "";
    }
    var p = [
      {
        id: "fullName",
        header: o("WAWebContactImportTemplateParsingUtils").FBT_NAME,
        getValue: function (t) {
          return t.displayName;
        },
      },
      {
        id: "phone",
        header: o("WAWebContactImportTemplateParsingUtils").FBT_PHONE,
        getValue: function (t) {
          return t.phone;
        },
      },
      {
        id: "username",
        header: (e = o("WAWebCustomerManagerImportTemplateUtils")).FBT_USERNAME,
        getValue: function (t) {
          return t.username;
        },
      },
      {
        id: "email",
        header: e.FBT_EMAIL,
        getValue: function (t) {
          var e;
          return (e = t.email) != null ? e : "";
        },
      },
      {
        id: "leadStage",
        header: e.FBT_LEAD_STAGE,
        getValue: function (t) {
          return d(t.leadStage);
        },
      },
      {
        id: "acquisitionSource",
        header: e.FBT_ACQUISITION_SOURCE,
        getValue: function (t) {
          return m(t.acquisitionSource);
        },
      },
      {
        id: "notes",
        header: e.FBT_NOTES,
        getValue: function (t) {
          var e;
          return (e = t.notes) != null ? e : "";
        },
      },
      { id: "birthday", header: e.FBT_BIRTHDAY, getValue: c },
      {
        id: "lastOrder",
        header: e.FBT_LAST_ORDER,
        getValue: function (t) {
          var e;
          return (e = t.lastOrderDescription) != null ? e : "";
        },
      },
      {
        id: "address",
        header: e.FBT_ADDRESS,
        getValue: function (t) {
          var e;
          return (e = t.address) != null ? e : "";
        },
      },
      {
        id: "altPhoneNumbers",
        header: s._(/*BTDS*/ "").toString(),
        getValue: function (t) {
          var e;
          return (e = t.altPhoneNumbers) != null ? e : "";
        },
      },
      {
        id: "lists",
        header: s._(/*BTDS*/ "").toString(),
        getValue: function (t) {
          return t.lists.join("; ");
        },
      },
      {
        id: "createdAt",
        header: s._(/*BTDS*/ "").toString(),
        getValue: function (t) {
          return u(t.createdAt);
        },
      },
      {
        id: "modifiedAt",
        header: s._(/*BTDS*/ "").toString(),
        getValue: function (t) {
          return u(t.modifiedAt);
        },
      },
      {
        id: "lastMessage",
        header: s._(/*BTDS*/ "").toString(),
        getValue: function (t) {
          return u(t.lastMessage);
        },
      },
    ];
    function _(e) {
      return (
        e === void 0 && (e = p),
        e.map(function (e) {
          return e.header;
        })
      );
    }
    function f(e, t) {
      return (
        t === void 0 && (t = p),
        t.map(function (t) {
          return t.getValue(e);
        })
      );
    }
    function g(e, t) {
      t === void 0 && (t = []);
      var n = new Map();
      for (var r of e)
        for (var o of r.customFieldValues)
          n.has(o.fieldId) || n.set(o.fieldId, C(o.fieldName, o.currency));
      for (var a of t) n.has(a.id) || n.set(a.id, C(a.name, a.currency));
      return h(n).map(function (e) {
        var t = e[0],
          n = e[1];
        return {
          header: n,
          getValue: function (n) {
            var e, r;
            return (e =
              (r = n.customFieldValues.find(function (e) {
                return e.fieldId === t;
              })) == null
                ? void 0
                : r.value) != null
              ? e
              : "";
          },
        };
      });
    }
    function h(e) {
      var t = new Set(
          Array.from(
            e.values(),
            o("WAWebContactImportSmartColumnDetection").normalizeHeader,
          ),
        ),
        n = new Set();
      return Array.from(e)
        .sort(function (e, t) {
          var n = e[0],
            r = t[0];
          return o("WAWebCustomerManagerCustomFieldTypes").compareFieldIds(
            n,
            r,
          );
        })
        .map(function (e) {
          var r = e[0],
            a = e[1],
            i = y(a, n, t);
          return (
            n.add(
              o("WAWebContactImportSmartColumnDetection").normalizeHeader(i),
            ),
            [r, i]
          );
        });
    }
    function y(e, t, n) {
      if (
        !t.has(o("WAWebContactImportSmartColumnDetection").normalizeHeader(e))
      )
        return e;
      for (
        var r = 2,
          a = function (r) {
            return (
              t.has(
                o("WAWebContactImportSmartColumnDetection").normalizeHeader(r),
              ) ||
              n.has(
                o("WAWebContactImportSmartColumnDetection").normalizeHeader(r),
              )
            );
          };
        a(e + " (" + r + ")");
      )
        r++;
      return e + " (" + r + ")";
    }
    function C(e, t) {
      var n = v(e, t);
      return S(n)
        ? s._(/*BTDS*/ "", [s._param("custom field name", n)]).toString()
        : n;
    }
    function b(e, t) {
      return [C(e, t), v(e, t) + " (custom field)"];
    }
    function v(e, t) {
      return t != null ? e + " (" + t + ")" : e;
    }
    function S(e) {
      return (
        L(e) ||
        o("WAWebCustomerManagerImportTargets").MATCH_TARGET_ORDER.some(
          function (t) {
            return o(
              "WAWebContactImportSmartColumnDetection",
            ).matchHeaderToAliases(
              e,
              o("WAWebCustomerManagerImportTargets").getImportTarget(t).aliases,
            );
          },
        )
      );
    }
    var R = [
      "Alternate phone numbers",
      "Lists",
      "Created",
      "Last updated",
      "Last message",
    ];
    function L(e) {
      var t = o("WAWebContactImportSmartColumnDetection").normalizeHeader(e);
      return (
        [].concat(_(), R).some(function (e) {
          return (
            o("WAWebContactImportSmartColumnDetection").normalizeHeader(e) === t
          );
        }) || E(e.trim())
      );
    }
    function E(e) {
      return I.some(function (t) {
        var n;
        return (
          o(
            "WAWebCustomerManagerImportTemplateUtils",
          ).readCustomerManagerImportRawRowColumn(
            ((n = {}), (n[e] = e), n),
            t,
          ) != null
        );
      });
    }
    var k = {
        acquisitionSource: !0,
        address: !0,
        birthday: !0,
        email: !0,
        lastOrder: !0,
        leadStage: !0,
        note: !0,
        username: !0,
      },
      I = Object.keys(k);
    function T(e) {
      var t = p.find(function (t) {
        return t.id === e;
      });
      if (t == null) throw r("err")("Unknown export column id");
      return t;
    }
    function D(e) {
      return e === "select" || e === "actions"
        ? null
        : e === "customer"
          ? "fullName"
          : e === "phone"
            ? "phone"
            : e === "username"
              ? "username"
              : e === "list"
                ? "lists"
                : e === "acquisitionSource"
                  ? "acquisitionSource"
                  : e === "email"
                    ? "email"
                    : e === "address"
                      ? "address"
                      : e === "birthday"
                        ? "birthday"
                        : e === "lastMessage"
                          ? "lastMessage"
                          : e === "lastOrder"
                            ? "lastOrder"
                            : e === "notes"
                              ? "notes"
                              : null;
    }
    function x(e, t) {
      var n = new Set(t),
        r = ["customer"].concat(
          e.filter(function (e) {
            return e !== "customer" && n.has(e);
          }),
        );
      return r.flatMap(function (e) {
        var t = D(e);
        return t != null ? [T(t)] : [];
      });
    }
    function $(e, t, n, r, a) {
      a === void 0 && (a = []);
      var i = P(n, a),
        l = Array.from(
          i.keys(),
          o("WAWebCustomerManagerCustomFieldTypes").customFieldKey,
        ),
        s = new Set(e),
        u = new Set(
          [].concat(
            t,
            l.filter(function (e) {
              return !r(e);
            }),
          ),
        ),
        c = ["customer"].concat(
          []
            .concat(
              e,
              l.filter(function (e) {
                return !s.has(e);
              }),
            )
            .filter(function (e) {
              return e !== "customer" && u.has(e);
            }),
        );
      return c.flatMap(function (e) {
        var t = o("WAWebCustomerManagerCustomFieldTypes").customFieldIdFromKey(
          e,
        );
        if (t != null) {
          var n = i.get(t);
          return n != null ? [n] : [];
        }
        var r = D(e);
        return r != null ? [T(r)] : [];
      });
    }
    function P(e, t) {
      var n = new Map();
      for (var r of e)
        for (var o of r.customFieldValues)
          o.fieldType != null &&
            !n.has(o.fieldId) &&
            n.set(o.fieldId, C(o.fieldName, o.currency));
      for (var a of t) n.has(a.id) || n.set(a.id, C(a.name, a.currency));
      return new Map(
        h(n).map(function (e) {
          var t = e[0],
            n = e[1];
          return [
            t,
            {
              header: n,
              getValue: function (n) {
                var e, r;
                return (e =
                  (r = n.customFieldValues.find(function (e) {
                    return e.fieldId === t;
                  })) == null
                    ? void 0
                    : r.value) != null
                  ? e
                  : "";
              },
            },
          ];
        }),
      );
    }
    ((l.EXPORT_COLUMNS = p),
      (l.getExportHeaders = _),
      (l.getExportRow = f),
      (l.getCustomFieldExportColumns = g),
      (l.getCustomFieldHeader = C),
      (l.getCustomFieldExportHeaders = b),
      (l.collidesWithBuiltInHeader = S),
      (l.isBuiltInColumnHeader = L),
      (l.getExportColumnById = T),
      (l.getVisibleExportColumns = x),
      (l.getVisibleExportColumnsWithCustomFields = $));
  },
  226,
);
