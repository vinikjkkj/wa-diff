__d(
  "WAIdentityChangeCutoff",
  [
    "MAWODSProxy",
    "WAGlobals",
    "WAJids",
    "WAKeyChangedRecipientsError",
    "WAOdsEnums",
    "WASenderKeyRotationGating",
    "WASignalIdentityStore",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return o("WAJids").extractUserJid(e) !== o("WAGlobals").getMyUserJid();
    }
    function s(t, n, r) {
      if (n.some(e) && !Array.from(r).some(e))
        throw o("WAKeyChangedRecipientsError").makeKeyChangedRecipientsError(
          "no_contact_left_" + t,
        );
    }
    function u(t, n, r) {
      if (
        t == null ||
        !o("WASenderKeyRotationGating").isSenderKeyDistributionRecordEnabled()
      )
        return new Set();
      var a = new Set(
        n.filter(function (n) {
          var r = o("WASignalIdentityStore").getIdentityChangeSeqForDevice(n);
          return r != null && r > t && e(n);
        }),
      );
      return (
        a.size > 0 &&
          o("MAWODSProxy").odsBumpEntityKey({
            amount: a.size,
            entity: o("WAOdsEnums").Entity.GROUP_SKS_IDENTITY_CHANGE_CUTOFF,
            key: r,
          }),
        a
      );
    }
    function c(e) {
      var t = e.messageType,
        n = e.protocolMsgId;
      return (
        o("WAJids").interpretAsGroupJid(n.chat) != null &&
        !(t.type === "text" && t.invitedParticipantUserJid != null)
      );
    }
    function d(e, t) {
      return c(e)
        ? u(e.identitySeqAtClick, t, "changed_after_click")
        : new Set();
    }
    function m(t, n, r) {
      var a = new Set();
      if (
        !c(t) ||
        !o("WASenderKeyRotationGating").isSenderKeyDistributionRecordEnabled()
      )
        return a;
      var i = r.permittedIdentitiesPerDevice;
      for (var l of n.values())
        for (var s of l.keys())
          e(s) &&
            !i.has(s) &&
            o("WASignalIdentityStore").getIdentityChangeSeqForDevice(s) !=
              null &&
            a.add(s);
      return (
        a.size > 0 &&
          o("MAWODSProxy").odsBumpEntityKey({
            amount: a.size,
            entity: o("WAOdsEnums").Entity.GROUP_SKS_IDENTITY_CHANGE_CUTOFF,
            key: "missing_from_receipt",
          }),
        a
      );
    }
    function p(e, t, n) {
      return n != null
        ? m(e, t, n)
        : d(
            e,
            Array.from(t.values()).flatMap(function (e) {
              return Array.from(e.keys());
            }),
          );
    }
    function _(e, t) {
      var n,
        r =
          (n = e == null ? void 0 : e.excludedDevices) != null ? n : new Set(),
        o = u(
          e == null ? void 0 : e.identitySeqAtClick,
          t.filter(function (e) {
            return !r.has(e);
          }),
          "changed_after_receipt",
        ),
        a = new Set(r);
      return (
        o.forEach(function (e) {
          return a.add(e);
        }),
        { excluded: a, changedSinceReceipt: o }
      );
    }
    function f(t, n, r, a, i) {
      var l = new Set(
          a.map(function (e) {
            return e.to;
          }),
        ),
        u = new Set(r),
        c = n.filter(e),
        d = new Set(
          c.filter(function (e) {
            return u.has(e) && !l.has(e);
          }),
        );
      if (
        (s(
          t,
          Array.from(d).every(function (e) {
            return i.has(e);
          })
            ? Array.from(d)
            : [],
          c.filter(function (e) {
            return !d.has(e);
          }),
        ),
        t === "encrypt_fanout" &&
          n.length > 0 &&
          a.length === 0 &&
          n.every(function (e) {
            return i.has(e);
          }))
      )
        throw o("WAKeyChangedRecipientsError").makeKeyChangedRecipientsError(
          "encrypt_fanout_own_only",
        );
    }
    ((l.failIfNoContactLeft = s),
      (l.getDevicesChangedAfterClick = d),
      (l.getDevicesMissingFromReceipt = m),
      (l.excludeChangedAtReceipt = p),
      (l.excludeChangedBeforeRotation = _),
      (l.failIfPinLeftNoContact = f));
  },
  98,
);
