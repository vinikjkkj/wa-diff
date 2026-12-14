__d(
  "WAWebCustomerManagerExportColumns",
  [
    "fbt",
    "WAWebContactImportTemplateParsingUtils",
    "WAWebCustomerManagerCustomFieldTypes",
    "WAWebCustomerManagerCustomerProfileDecoders",
    "WAWebCustomerManagerImportMappingUtils",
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
        for (var a of r.customFieldValues)
          n.has(a.fieldId) || n.set(a.fieldId, h(a.fieldName, a.currency));
      for (var i of t) n.has(i.id) || n.set(i.id, h(i.name, i.currency));
      return Array.from(n)
        .sort(function (e, t) {
          var n = e[0],
            r = t[0];
          return o("WAWebCustomerManagerCustomFieldTypes").compareFieldIds(
            n,
            r,
          );
        })
        .map(function (e) {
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
    function h(e, t) {
      var n = t != null ? e + " (" + t + ")" : e;
      return y(n)
        ? s._(/*BTDS*/ "", [s._param("custom field name", n)]).toString()
        : n;
    }
    function y(e) {
      return (
        _().includes(e) ||
        Object.values(
          o("WAWebCustomerManagerImportMappingUtils").suggestImportMapping([e]),
        ).some(function (e) {
          return e != null;
        }) ||
        b.some(function (t) {
          var n;
          return (
            o(
              "WAWebCustomerManagerImportTemplateUtils",
            ).readCustomerManagerImportRawRowColumn(
              ((n = {}), (n[e] = e), n),
              t,
            ) != null
          );
        })
      );
    }
    var C = {
        acquisitionSource: !0,
        address: !0,
        birthday: !0,
        email: !0,
        lastOrder: !0,
        leadStage: !0,
        note: !0,
        username: !0,
      },
      b = Object.keys(C);
    function v(e) {
      var t = p.find(function (t) {
        return t.id === e;
      });
      if (t == null) throw r("err")("Unknown export column id");
      return t;
    }
    function S(e) {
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
    function R(e, t) {
      var n = new Set(t),
        r = ["customer"].concat(
          e.filter(function (e) {
            return e !== "customer" && n.has(e);
          }),
        );
      return r.flatMap(function (e) {
        var t = S(e);
        return t != null ? [v(t)] : [];
      });
    }
    function L(e, t, n, r) {
      var a = E(n),
        i = Array.from(
          a.keys(),
          o("WAWebCustomerManagerCustomFieldTypes").customFieldKey,
        ),
        l = new Set(e),
        s = new Set(
          [].concat(
            t,
            i.filter(function (e) {
              return !r(e);
            }),
          ),
        ),
        u = ["customer"].concat(
          []
            .concat(
              e,
              i.filter(function (e) {
                return !l.has(e);
              }),
            )
            .filter(function (e) {
              return e !== "customer" && s.has(e);
            }),
        );
      return u.flatMap(function (e) {
        var t = o("WAWebCustomerManagerCustomFieldTypes").customFieldIdFromKey(
          e,
        );
        if (t != null) {
          var n = a.get(t);
          return n != null ? [n] : [];
        }
        var r = S(e);
        return r != null ? [v(r)] : [];
      });
    }
    function E(e) {
      var t = new Map();
      for (var n of e)
        for (var r of n.customFieldValues)
          r.fieldType != null &&
            !t.has(r.fieldId) &&
            t.set(r.fieldId, h(r.fieldName, r.currency));
      return new Map(
        Array.from(t)
          .sort(function (e, t) {
            var n = e[0],
              r = t[0];
            return o("WAWebCustomerManagerCustomFieldTypes").compareFieldIds(
              n,
              r,
            );
          })
          .map(function (e) {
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
      (l.getExportColumnById = v),
      (l.getVisibleExportColumns = R),
      (l.getVisibleExportColumnsWithCustomFields = L));
  },
  226,
);
