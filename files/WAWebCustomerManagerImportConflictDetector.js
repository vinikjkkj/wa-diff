__d(
  "WAWebCustomerManagerImportConflictDetector",
  [
    "fbt",
    "WAJids",
    "WAWebContactImportFileProcessor",
    "WAWebCustomerManagerImportRecordInput",
    "WAWebCustomerManagerImportTemplateUtils",
    "WAWebCustomerManagerImportedProfileFields",
    "WAWebGetNotesByChatJidsJob",
    "WAWebJidToWid",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "err",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e = (function (e) {
        function t(t) {
          var n;
          return (
            (n =
              e.call(this, "Saved customer data owner is unverified") || this),
            (n.name = "CustomerManagerImportPhoneDataOwnershipError"),
            (n.reason = t),
            n
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(babelHelpers.wrapNativeSuper(Error)),
      u = s._(/*BTDS*/ "").toString();
    async function c(t, n, a) {
      var i;
      if (!a.complete) throw r("err")("Saved customer lookup incomplete");
      var l = a.legacy,
        s = a.localLeadStage,
        c = a.profile,
        g = a.savedNames;
      if (!s.isResolved) throw new e("unresolved-lead-stage-owner");
      var h = p(t),
        y = o(
          "WAWebCustomerManagerImportedProfileFields",
        ).stripEdgeMarksAndSpaces(
          (i = o(
            "WAWebCustomerManagerImportTemplateUtils",
          ).readCustomerManagerImportColumn(t, "note")) != null
            ? i
            : "",
        ),
        C = o("WAWebJidToWid").lidUserJidToUserLid(n),
        b = d(t),
        v = m(t, c, l, s.stage),
        S = [C].concat(b).some(function (e) {
          return [e.toJid(), e.toString()].some(function (e) {
            var t,
              n = _(
                (t = g.get(e)) == null ? void 0 : t.trim().replace(/\s+/g, " "),
              );
            return f(h, n);
          });
        })
          ? [u].concat(v)
          : v;
      if (y === "") return { conflictingFields: S, hasMissingNote: !1 };
      var R = await o("WAWebGetNotesByChatJidsJob").getNotesByChatJidsJob({
        chatJids: [o("WAWebWidToJid").widToChatJid(C)],
      });
      if (
        R.some(function (e) {
          return f(y, _(e.content));
        })
      )
        return {
          conflictingFields: [].concat(S, [
            o("WAWebCustomerManagerImportTemplateUtils").FBT_NOTES,
          ]),
          hasMissingNote: !1,
        };
      var L = await o("WAWebGetNotesByChatJidsJob").getNotesByChatJidsJob({
        chatJids: b.map(o("WAWebWidToJid").widToChatJid),
      });
      if (
        L.some(function (e) {
          return e.content.trim() !== "";
        })
      )
        throw new e("unowned-phone-note");
      return {
        conflictingFields: S,
        hasMissingNote: R.length === 0 && L.length === 0,
      };
    }
    function d(e) {
      var t = new Map(),
        n = o("WAWebContactImportFileProcessor").normalizePhoneNumber(e.phone);
      if (n !== "") {
        var r = o("WAWebWidFactory").createUserWidOrThrow(
          o("WAJids").toPhoneUserJid(n),
        );
        t.set(r.toJid(), r);
      }
      var a = e.verifiedPhoneJid;
      if (a != null) {
        var i = o("WAWebWidFactory").createUserWidOrThrow(a);
        t.set(i.toJid(), i);
      }
      return Array.from(t.values());
    }
    function m(e, t, n, r) {
      var a,
        i,
        l,
        s,
        u,
        c = o(
          "WAWebCustomerManagerImportedProfileFields",
        ).readImportedCustomerProfileFields(e),
        d = [
          {
            label: o("WAWebCustomerManagerImportTemplateUtils").FBT_ADDRESS,
            imported: (a = c.address) == null ? void 0 : a.trim(),
            stored: _(
              (i = t == null ? void 0 : t.address) != null
                ? i
                : n == null
                  ? void 0
                  : n.address,
            ),
          },
          {
            label: o("WAWebCustomerManagerImportTemplateUtils").FBT_EMAIL,
            imported: c.email,
            stored: t == null || (l = t.email) == null ? void 0 : l.trim(),
          },
          {
            label: o("WAWebCustomerManagerImportTemplateUtils").FBT_LEAD_STAGE,
            imported: c.leadStage,
            stored: r,
          },
          {
            label: o("WAWebCustomerManagerImportTemplateUtils")
              .FBT_ACQUISITION_SOURCE,
            imported: c.acquisitionSource,
            stored: t == null ? void 0 : t.acquisitionSource,
          },
          {
            label: o("WAWebCustomerManagerImportTemplateUtils").FBT_BIRTHDAY,
            imported: g(c.birthday),
            stored: g(
              (s = t == null ? void 0 : t.birthday) != null
                ? s
                : n == null
                  ? void 0
                  : n.birthday,
            ),
          },
          {
            label: o("WAWebCustomerManagerImportTemplateUtils").FBT_LAST_ORDER,
            imported: (u = c.lastOrderDescription) == null ? void 0 : u.trim(),
            stored: _(t == null ? void 0 : t.lastOrderDescription),
          },
        ];
      return d
        .filter(function (e) {
          var t = e.imported,
            n = e.stored;
          return f(t, n);
        })
        .map(function (e) {
          var t = e.label;
          return t;
        });
    }
    function p(e) {
      var t, n;
      return o("WAWebCustomerManagerImportRecordInput").getImportedCustomerName(
        babelHelpers.extends({}, e, {
          firstName: o(
            "WAWebCustomerManagerImportedProfileFields",
          ).stripEdgeMarksAndSpaces((t = e.firstName) != null ? t : ""),
          lastName: o(
            "WAWebCustomerManagerImportedProfileFields",
          ).stripEdgeMarksAndSpaces((n = e.lastName) != null ? n : ""),
        }),
      );
    }
    function _(e) {
      var t = e == null ? void 0 : e.trim();
      return (
        (t != null &&
          t !== "" &&
          o(
            "WAWebCustomerManagerImportedProfileFields",
          ).stripEdgeMarksAndSpaces(t)) ||
        t
      );
    }
    function f(e, t) {
      return e == null || e === "" || t == null || t === "" ? !1 : e !== t;
    }
    function g(e) {
      if (e == null) return null;
      var t = new Date(e * 1e3);
      return Number.isNaN(t.getTime()) ? null : t.toISOString().slice(5, 10);
    }
    ((l.CustomerManagerImportPhoneDataOwnershipError = e),
      (l.readImportedCustomerMergeState = c),
      (l.getConflictingCustomerFieldsByValue = m));
  },
  226,
);
