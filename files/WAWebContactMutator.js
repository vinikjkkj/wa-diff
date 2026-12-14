__d(
  "WAWebContactMutator",
  [
    "WALogger",
    "WAWebApiContact",
    "WAWebContactBlocklistUtils",
    "WAWebContactCollection",
    "WAWebContactCollectionUtils",
    "WAWebProtobufsAdv.pb",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c;
    function d(e) {
      if (e.isLid()) {
        var t = o("WAWebApiContact").getPnIfLidIsLatestMapping(e),
          n =
            t != null
              ? o("WAWebContactCollection").ContactCollection.gadd(t)
              : null;
        return {
          lidContact: o("WAWebContactCollection").ContactCollection.gadd(e),
          pnContact: n,
        };
      }
      var r = o("WAWebApiContact").getCurrentLid(e),
        a =
          r != null
            ? o("WAWebContactCollection").ContactCollection.gadd(r)
            : null;
      return {
        pnContact: o("WAWebContactCollection").ContactCollection.gadd(e),
        lidContact: a,
      };
    }
    function m(e, t) {
      var n = e.lidContact,
        r = e.pnContact;
      (r != null && r.set(t), n != null && n.set(t));
    }
    function p(e) {
      var t = e.contactId,
        n = e.pushname,
        r = d(o("WAWebWidFactory").asUserWidOrThrow(t)),
        a = r.lidContact,
        i = r.pnContact;
      if ((i == null || i.pushname === n) && (a == null || a.pushname === n))
        return !1;
      var l = { pushname: n };
      return (m(r, l), !0);
    }
    function _(e) {
      var t = e.contactId,
        n = e.externalUserState,
        r = d(o("WAWebWidFactory").asUserWidOrThrow(t)),
        a = r.lidContact,
        i = r.pnContact;
      if (
        (i == null || i.externalUserState === n) &&
        (a == null || a.externalUserState === n)
      )
        return !1;
      var l = { externalUserState: n };
      return (m(r, l), !0);
    }
    function f(e) {
      var t = e.contactId,
        n = e.learnedPnState;
      m(d(t), { learnedPnState: n });
    }
    function g(e) {
      var t = e.contactId;
      m(d(t), { learnedPnState: void 0 });
    }
    function h(e, t) {
      var n,
        r,
        o = d(e);
      ((n = o.lidContact) == null ? void 0 : n.learnedPnState) == null &&
        ((r = o.pnContact) == null ? void 0 : r.learnedPnState) == null &&
        m(o, { learnedPnState: t });
    }
    function y(e) {
      var t = e.pushnameUpdates;
      t.forEach(function (e) {
        var t = e.contactId,
          n = e.pushname;
        p({ contactId: t, pushname: n });
      });
    }
    function C(e) {
      var t = e.lidPhoneNumberMappings;
      (t.forEach(function (e) {
        var t = e.lid,
          n = e.phoneNumber,
          r = o("WAWebContactCollection").ContactCollection.get(
            o("WAWebWidFactory").createUserWidOrThrow(t, "lid"),
          ),
          a = o("WAWebContactCollection").ContactCollection.get(
            o("WAWebWidFactory").createUserWidOrThrow(n),
          );
        if (r != null) {
          var i = (r.phoneNumber =
            o("WAWebWidFactory").createUserWidOrThrow(n));
          r.copyFieldsFromPnContact(i);
        }
        (r != null && o("WAWebContactBlocklistUtils").updateContactBlocked(r),
          a != null && o("WAWebContactBlocklistUtils").updateContactBlocked(a),
          r == null || r.updateContactOptedOutOfMarketingMessages(),
          a == null || a.updateContactOptedOutOfMarketingMessages());
      }),
        o("WAWebContactCollection").ContactCollection.trigger(
          "lid-pn-mapping-updated",
        ));
    }
    function b(e) {
      var t = e.lidContactDataMappings;
      t.forEach(function (e) {
        var t = e.displayNameLID,
          n = e.lid,
          r = e.requestedPnTimestamp,
          a = e.shareOwnPn,
          i = o("WAWebContactCollection").ContactCollection.gadd(n);
        i != null &&
          (a != null && (i.shareOwnPn = a),
          t != null && (i.displayNameLID = t),
          r != null && (i.requestedPnTimestamp = r));
      });
    }
    function v(t) {
      var n = t.contactId,
        r = t.disappearingModeDuration,
        a = t.disappearingModeSettingTimestamp,
        i = t.isEphemeralityDisabled,
        l = d(o("WAWebWidFactory").asUserWidOrThrow(n)),
        s = {
          disappearingModeDuration: r,
          disappearingModeSettingTimestamp: a,
          isEphemeralityDisabled: i,
        };
      (m(l, s),
        o("WALogger")
          .LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "updated contact disappearing mode",
              ])),
          )
          .tags("contact"));
    }
    function S(e) {
      var t = e.contactId,
        n = e.textStatusEmoji,
        r = e.textStatusEphemeralDuration,
        a = e.textStatusExpiryTs,
        i = e.textStatusLastUpdateTime,
        l = e.textStatusString,
        u = d(o("WAWebWidFactory").asUserWidOrThrow(t)),
        c = {
          textStatusString: l,
          textStatusEmoji: n,
          textStatusEphemeralDuration: r,
          textStatusLastUpdateTime: i,
          textStatusExpiryTs: a,
        };
      (m(u, c),
        o("WALogger")
          .LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "updated contact text status",
              ])),
          )
          .tags("contact"));
    }
    function R(e) {
      var t = e.businessInfo,
        n = e.contactId;
      if (t != null) {
        var r = d(o("WAWebWidFactory").asUserWidOrThrow(n));
        (m(r, babelHelpers.extends({}, t)),
          o("WALogger")
            .LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "updated contact business info",
                ])),
            )
            .tags("contact"));
      }
    }
    function L(e) {
      var t = e.usernameUpdates;
      t.forEach(function (e) {
        var t = e.displayNameLID,
          n = e.id,
          r = e.username,
          a = e.usernameCountryCode,
          i = e.usernameSoftDeleted,
          l = d(o("WAWebWidFactory").createUserWidOrThrow(n)),
          s = l.lidContact,
          u = l.pnContact,
          c = u != null && (u.username !== r || u.usernameCountryCode !== a),
          p = s != null && (s.username !== r || s.usernameCountryCode !== a);
        if (!(!c && !p)) {
          var _ = {};
          (a != null && (_.usernameCountryCode = a),
            t != null && (_.displayNameLID = t),
            i !== !0 && (_.username = r),
            m(l, _));
        }
      });
    }
    function E(e) {
      var t = e.advAccountType,
        n = e.contactId,
        r = t === o("WAWebProtobufsAdv.pb").ADVEncryptionType.HOSTED;
      o("WAWebContactCollection")
        .ContactCollection.gadd(n)
        .set(r ? { isHosted: !0, isOrHasBeenHosted: !0 } : { isHosted: !1 });
    }
    function k(e) {
      var t = e.showMe,
        n = e.showWithoutName;
      return o("WAWebContactCollectionUtils").getFilteredContacts(
        o("WAWebContactCollection").ContactCollection,
        { showMe: t, showWithoutName: n },
      );
    }
    function I(e) {
      var t = e.id,
        n = e.usernameKey,
        r = d(o("WAWebWidFactory").createUserWidOrThrow(t)),
        a = { usernameKey: n };
      (m(r, a),
        o("WALogger")
          .LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "updated contact username key",
              ])),
          )
          .tags("contact"));
    }
    function T(e) {
      var t = e.displayNameLID,
        n = e.isEphemeralityDisabled,
        r = e.isUsernameContact,
        o = e.isWorkAccount,
        a = e.lid,
        i = e.pushname,
        l = e.username,
        s = e.usernameKey,
        u = d(a),
        c = {};
      (l != null && (c.username = l),
        s != null && (c.usernameKey = s),
        r != null && (c.isUsernameContact = r),
        i != null && (c.pushname = i),
        n != null && (c.isEphemeralityDisabled = n),
        o != null && (c.isWorkAccount = o),
        m(u, c),
        t != null &&
          u.lidContact != null &&
          u.lidContact.set({ displayNameLID: t }));
    }
    ((l.updatePushname = p),
      (l.updateContactExternalUserState = _),
      (l.updateContactLearnedPnState = f),
      (l.devOnlyResetContactLearnedPnState = g),
      (l.seedContactLearnedPnState = h),
      (l.bulkUpdateContactPushnames = y),
      (l.bulkUpdatePhoneNumberJids = C),
      (l.bulkUpdateLidContactState = b),
      (l.updateDisappearingMode = v),
      (l.updateTextStatus = S),
      (l.updateBusinessInfo = R),
      (l.bulkUpdateUsernames = L),
      (l.updateContactAdvAccountType = E),
      (l.getFilteredContacts = k),
      (l.updateUsernameKey = I),
      (l.propagateAccountFieldsToLidContact = T));
  },
  98,
);
