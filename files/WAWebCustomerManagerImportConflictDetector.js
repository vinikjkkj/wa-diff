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
        p = a.savedNames;
      if (!s.isResolved) throw new e("unresolved-lead-stage-owner");
      var f = o(
          "WAWebCustomerManagerImportRecordInput",
        ).getImportedCustomerName(t),
        g =
          (i = o(
            "WAWebCustomerManagerImportTemplateUtils",
          ).readCustomerManagerImportColumn(t, "note")) == null
            ? void 0
            : i.trim(),
        h = o("WAWebJidToWid").lidUserJidToUserLid(n),
        y = d(t),
        C = m(t, c, l, s.stage),
        b = [h].concat(y).some(function (e) {
          return [e.toJid(), e.toString()].some(function (e) {
            var t,
              n =
                (t = p.get(e)) == null ? void 0 : t.trim().replace(/\s+/g, " ");
            return _(f, n);
          });
        })
          ? [u].concat(C)
          : C;
      if (g == null || g === "")
        return { conflictingFields: b, hasMissingNote: !1 };
      var v = await o("WAWebGetNotesByChatJidsJob").getNotesByChatJidsJob({
        chatJids: [o("WAWebWidToJid").widToChatJid(h)],
      });
      if (
        v.some(function (e) {
          return _(g, e.content.trim());
        })
      )
        return {
          conflictingFields: [].concat(b, [
            o("WAWebCustomerManagerImportTemplateUtils").FBT_NOTES,
          ]),
          hasMissingNote: !1,
        };
      var S = await o("WAWebGetNotesByChatJidsJob").getNotesByChatJidsJob({
        chatJids: y.map(o("WAWebWidToJid").widToChatJid),
      });
      if (
        S.some(function (e) {
          return e.content.trim() !== "";
        })
      )
        throw new e("unowned-phone-note");
      return {
        conflictingFields: b,
        hasMissingNote: v.length === 0 && S.length === 0,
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
            stored: p(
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
            imported: f(c.birthday),
            stored: f(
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
            stored: p(t == null ? void 0 : t.lastOrderDescription),
          },
        ];
      return d
        .filter(function (e) {
          var t = e.imported,
            n = e.stored;
          return _(t, n);
        })
        .map(function (e) {
          var t = e.label;
          return t;
        });
    }
    function p(e) {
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
    function _(e, t) {
      return e == null || e === "" || t == null || t === "" ? !1 : e !== t;
    }
    function f(e) {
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
