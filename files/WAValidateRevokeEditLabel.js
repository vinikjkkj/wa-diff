__d(
  "WAValidateRevokeEditLabel",
  [
    "$InternalEnum",
    "MAWODSProxy",
    "WAConsumerApplication.pb",
    "WAGlobals",
    "WAOdsEnums",
    "decodeProtobuf",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum")({
      MessageEdit: "1",
      PinInChat: "2",
      SenderRevoke: "7",
      AdminRevoke: "8",
    });
    function s(t) {
      var n = t == null ? void 0 : e.cast(t);
      return n === e.SenderRevoke || n === e.AdminRevoke;
    }
    function u(t, n, r) {
      return t == null
        ? null
        : (function (t) {
            if (t === e.MessageEdit || t === e.PinInChat) return null;
            if (t === e.SenderRevoke) return c(r);
            if (t === e.AdminRevoke)
              return n ? c(r) : "edit-type-and-protocol-mismatch";
            if (t === void 0) return "edit-type-and-protocol-mismatch";
            throw Error(
              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                t,
            );
          })(e.cast(t));
    }
    function c(e) {
      var t;
      if (
        e == null ||
        e.type !== "subprotocol" ||
        e.subprotocolType !== "consumerMessage"
      )
        return "edit-type-and-protocol-mismatch";
      var n;
      try {
        n = o("decodeProtobuf").decodeProtobuf(
          o("WAConsumerApplication.pb").ConsumerApplicationSpec,
          e.subprotocol,
        ).payload;
      } catch (e) {
        return "edit-type-and-protocol-mismatch";
      }
      return ((t = n) == null ||
      (t = t.applicationData) == null ||
      (t = t.revoke) == null ||
      (t = t.key) == null
        ? void 0
        : t.id) == null
        ? "edit-type-and-protocol-mismatch"
        : n.content != null || n.signal != null || n.subProtocol != null
          ? "revoke-stanza-protobuf-mismatch"
          : null;
    }
    function d(e) {
      return s(e.edit) && o("WAGlobals").getConfig().isRevokeLabelDropEnabled()
        ? babelHelpers.extends({}, e, { hideDecryptionFailure: !0 })
        : e;
    }
    function m(e, t, n) {
      var r = e ? "group" : "individual";
      o("MAWODSProxy").odsBumpEntityKey({
        entity: o("WAOdsEnums").Entity.REVOKE_EDIT_LABEL_DROP,
        key: n ? r + "." + t : r + ".would_drop." + t,
      });
    }
    ((l.isRevokeEditLabel = s),
      (l.validateRevokeEditLabel = u),
      (l.hideDecryptionFailureForRevokeLabel = d),
      (l.bumpRevokeEditLabelDropCount = m));
  },
  98,
);
