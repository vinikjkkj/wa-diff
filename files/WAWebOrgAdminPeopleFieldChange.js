__d(
  "WAWebOrgAdminPeopleFieldChange",
  [
    "fbt",
    "WAWebOrgAdminMemberTagOptions",
    "WAWebOrgAdminPersonEdit",
    "WAWebOrgAdminRosterUploadMessages",
    "WAWebOrgAdminRosterUploadPlan",
  ],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      var t = [
        {
          field: "member_tag",
          values: o("WAWebOrgAdminPersonEdit").getOrgAdminPersonEditMemberTags(
            e,
          ),
        },
        {
          field: "secondary_member_tag",
          values: Array.from(
            new Set(
              e.roster.flatMap(function (e) {
                var t = e.secondaryMemberTag;
                return t == null || t === "" ? [] : [t];
              }),
            ),
          ),
        },
      ];
      return t
        .filter(function (e) {
          var t = e.values;
          return t.length > 0;
        })
        .map(function (e) {
          var t = e.field,
            n = e.values;
          return {
            field: t,
            values: [].concat(n).sort(function (e, t) {
              return e.localeCompare(t);
            }),
          };
        });
    }
    function u(e, t, n) {
      var r = new Set(
          e.map(function (e) {
            var t = e.lid;
            return t;
          }),
        ),
        o = n.filter(function (e) {
          var t = e.memberLID;
          return t != null && r.has(t);
        }),
        a = new Set(
          o.map(function (e) {
            var t = e.memberLID;
            return t;
          }),
        ),
        i = e.filter(function (e) {
          var t = e.lid;
          return !a.has(t);
        }).length;
      return {
        entries: Array.from(
          new Map(
            [].concat(o, t).map(function (e) {
              return [e.id, e];
            }),
          ).values(),
        ),
        peopleCount: e.length - i + c(t),
        skippedCount: i,
      };
    }
    function c(e) {
      return new Set(
        e.map(function (e) {
          var t = e.id,
            n = e.memberLID;
          return n != null ? n : t;
        }),
      ).size;
    }
    function d(e) {
      var t = e.roster,
        n = e.updates,
        r = new Map(
          t.map(function (e) {
            var t = e.id,
              n = e.memberLID;
            return [t, n != null ? n : t];
          }),
        ),
        o = new Map(
          n.flatMap(function (e, t) {
            var n = e == null ? null : r.get(e.id);
            return n == null ? [] : [[n, t]];
          }),
        );
      return function (e) {
        return {
          done: Array.from(o.values()).filter(function (t) {
            return t < e;
          }).length,
          total: o.size,
          type: "change",
        };
      };
    }
    function m(e, t, n) {
      var r = e.field,
        a = e.values,
        i = new Map(
          t.map(function (e) {
            var t = e.lid,
              n = e.memberTag;
            return [t, r === "member_tag" ? n : null];
          }),
        );
      for (var l of n) {
        var s,
          u = l.memberLID,
          c = u != null && i.has(u) ? u : l;
        i.set(c, (s = p(l, r)) != null ? s : i.get(c));
      }
      var d = new Map();
      for (var m of i.values())
        if (m != null) {
          var _;
          d.set(m, ((_ = d.get(m)) != null ? _ : 0) + 1);
        }
      var f = new Map(
          a.map(function (e) {
            return [
              o("WAWebOrgAdminMemberTagOptions").getCanonicalMemberTagOption(e),
              e,
            ];
          }),
        ),
        g = new Map(
          a.map(function (e) {
            return [e, 0];
          }),
        );
      for (var h of d) {
        var y = h[0],
          C = h[1];
        {
          var b = g.has(y)
            ? y
            : f.get(
                o("WAWebOrgAdminMemberTagOptions").getCanonicalMemberTagOption(
                  y,
                ),
              );
          if (b != null) {
            var v;
            g.set(b, ((v = g.get(b)) != null ? v : 0) + C);
          }
        }
      }
      return g;
    }
    function p(e, t) {
      return t === "member_tag" ? e.memberTag : e.secondaryMemberTag;
    }
    function _(e, t, n) {
      var r = e.memberDirectoryEnabled,
        a = e.memberTagOptions,
        i = e.roster,
        l = i.filter(function (e) {
          var t = e.id;
          return n.has(t);
        }),
        s =
          t === "member_tag" && r
            ? Array.from(new Set(n.values())).flatMap(function (e) {
                return e == null || a.includes(e) ? [] : [e];
              })
            : [];
      return {
        entries: l.map(o("WAWebOrgAdminRosterUploadPlan").toEntryInput),
        inviteEmails: [],
        memberTagOptions: a,
        mode: "append",
        newMemberTagOptions: s,
        removes: [],
        roster: i,
        updates: l.map(function (e) {
          var r = e.id;
          return b(r, t, n.get(r));
        }),
      };
    }
    function f(e, t) {
      var n =
        e === "member_tag"
          ? t == null
            ? void 0
            : t.memberTagName
          : t == null
            ? void 0
            : t.secondaryMemberTagName;
      return n != null
        ? s._(/*BTDS*/ "", [s._param("field name", n)])
        : e === "member_tag"
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "");
    }
    function g(e, t) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.status === "success"
        )
          return null;
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.status === "network_changed" &&
          e.stopped === !0
        )
          return { message: h(), staysOnPage: !1, stopped: !0 };
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.status === "network_changed"
        )
          return { message: s._(/*BTDS*/ ""), staysOnPage: !1 };
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.status === "validation_error" &&
          "errorReason" in e
        ) {
          var n = e.errorReason;
          return {
            message: o(
              "WAWebOrgAdminRosterUploadMessages",
            ).getRosterReplaceValidationMessage(n, null, null, t),
            staysOnPage: !0,
          };
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function h() {
      return s._(/*BTDS*/ "");
    }
    function y(e, t, n) {
      return s._(/*BTDS*/ "", [
        s._plural(n, "number"),
        s._param("field name", e),
        s._param("value", t),
      ]);
    }
    function C(e, t, n, r) {
      return s._(/*BTDS*/ "", [
        s._param("number of people changed", n, [0]),
        s._plural(r, "number of people to change"),
        s._param("field name", e),
        s._param("value", t),
      ]);
    }
    function b(e, t, n) {
      return {
        id: e,
        lastName: null,
        memberTag: t === "member_tag" ? (n != null ? n : "") : null,
        name: null,
        phoneNumber: null,
        secondaryMemberTag:
          t === "secondary_member_tag" ? (n != null ? n : "") : null,
      };
    }
    ((l.getOrgAdminPeopleFieldChoices = e),
      (l.getOrgAdminPeopleFieldTarget = u),
      (l.countOrgAdminRosterPeople = c),
      (l.trackOrgAdminPeopleFieldChange = d),
      (l.getOrgAdminPeopleFieldCounts = m),
      (l.getOrgAdminPeopleFieldValue = p),
      (l.getOrgAdminPeopleFieldRequest = _),
      (l.getOrgAdminPeopleFieldChangeTitle = f),
      (l.getOrgAdminPeopleFieldSaveError = g),
      (l.getOrgAdminPeopleFieldSaveFailedMessage = h),
      (l.getOrgAdminPeopleFieldChangedMessage = y),
      (l.getOrgAdminPeopleFieldPartlyChangedMessage = C));
  },
  226,
);
