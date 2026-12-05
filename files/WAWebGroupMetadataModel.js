__d(
  "WAWebGroupMetadataModel",
  [
    "fbt",
    "WAShiftTimer",
    "WAWebBaseModel",
    "WAWebChatCollection",
    "WAWebCommunityGatingUtils",
    "WAWebContactCollection",
    "WAWebFrontendContactGetters",
    "WAWebFrontendGroupMetadataGetters",
    "WAWebGroupMembershipApprovalRequestCollection",
    "WAWebGroupMetadataCollection",
    "WAWebGroupMetadataGetters",
    "WAWebGroupParticipantCollection",
    "WAWebGroupPendingParticipantCollection",
    "WAWebGroupType",
    "WAWebMiscGatingUtils",
    "WAWebOrgMemberContactName",
    "WAWebPastParticipantCollection",
    "WAWebSchemaGroupMetadata",
    "WAWebSubgroupSuggestionCollection",
    "WAWebUnjoinedSubgroupMetadataCollection",
    "WAWebUpdateSubgroupsCommunityAction",
    "WAWebUserUtils",
    "WAWebWid",
    "WAWebWidFactory",
    "compactMap",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e = 0,
      u = (function (t) {
        function n() {
          for (var e, n = arguments.length, a = new Array(n), i = 0; i < n; i++)
            a[i] = arguments[i];
          return (
            (e = t.call.apply(t, [this].concat(a)) || this),
            (e.participants = o("WAWebBaseModel").collection(
              r("WAWebGroupParticipantCollection"),
            )),
            (e.pendingParticipants = o("WAWebBaseModel").collection(
              r("WAWebGroupPendingParticipantCollection"),
            )),
            (e.pastParticipants = o("WAWebBaseModel").collection(
              r("WAWebPastParticipantCollection"),
            )),
            (e.membershipApprovalRequests = o("WAWebBaseModel").collection(
              r("WAWebGroupMembershipApprovalRequestCollection"),
            )),
            (e.subgroupSuggestions = o("WAWebBaseModel").collection(
              r("WAWebSubgroupSuggestionCollection"),
            )),
            (e.id = o("WAWebBaseModel").prop()),
            (e.creation = o("WAWebBaseModel").prop()),
            (e.owner = o("WAWebBaseModel").prop()),
            (e.subject = o("WAWebBaseModel").prop()),
            (e.subjectTime = o("WAWebBaseModel").prop()),
            (e.desc = o("WAWebBaseModel").prop()),
            (e.descId = o("WAWebBaseModel").prop()),
            (e.descTime = o("WAWebBaseModel").prop()),
            (e.descOwner = o("WAWebBaseModel").prop()),
            (e.restrict = o("WAWebBaseModel").prop()),
            (e.announce = o("WAWebBaseModel").prop()),
            (e.noFrequentlyForwarded = o("WAWebBaseModel").prop()),
            (e.ephemeralDuration = o("WAWebBaseModel").prop()),
            (e.disappearingModeTrigger = o("WAWebBaseModel").prop()),
            (e.disappearingModeInitiatedByMe = o("WAWebBaseModel").prop()),
            (e.afterReadDuration = o("WAWebBaseModel").prop()),
            (e.membershipApprovalMode = o("WAWebBaseModel").prop()),
            (e.memberAddMode = o("WAWebBaseModel").prop()),
            (e.groupReactionSettings = o("WAWebBaseModel").prop()),
            (e.memberLinkMode = o("WAWebBaseModel").prop()),
            (e.growthLockExpiration = o("WAWebBaseModel").prop()),
            (e.growthLockType = o("WAWebBaseModel").prop()),
            (e.reportToAdminMode = o("WAWebBaseModel").prop()),
            (e.size = o("WAWebBaseModel").prop()),
            (e.numSubgroups = o("WAWebBaseModel").prop()),
            (e.support = o("WAWebBaseModel").prop()),
            (e.suspended = o("WAWebBaseModel").prop(!1)),
            (e.terminated = o("WAWebBaseModel").prop(!1)),
            (e.suspendAppealStatus = o("WAWebBaseModel").prop(null)),
            (e.suspendAppealUpdateTime = o("WAWebBaseModel").prop(null)),
            (e.suspendAppealApprovedSeen = o("WAWebBaseModel").prop(!1)),
            (e.uniqueShortNameMap = o("WAWebBaseModel").prop()),
            (e.isLidAddressingMode = o("WAWebBaseModel").prop()),
            (e.isParentGroup = o("WAWebBaseModel").prop()),
            (e.isParentGroupClosed = o("WAWebBaseModel").prop()),
            (e.parentGroup = o("WAWebBaseModel").prop()),
            (e.defaultSubgroup = o("WAWebBaseModel").prop()),
            (e.generalSubgroup = o("WAWebBaseModel").prop()),
            (e.hiddenSubgroup = o("WAWebBaseModel").prop()),
            (e.groupSafetyCheck = o("WAWebBaseModel").prop()),
            (e.groupAdder = o("WAWebBaseModel").prop()),
            (e.generalChatAutoAddDisabled = o("WAWebBaseModel").prop()),
            (e.lastCommunityPollTimestamp = o("WAWebBaseModel").prop()),
            (e.unjoinedSubgroups = o("WAWebBaseModel").session(function () {
              return [];
            })),
            (e.joinedSubgroups = o("WAWebBaseModel").session(function () {
              return [];
            })),
            (e.allowNonAdminSubGroupCreation = o("WAWebBaseModel").prop()),
            (e.lastActivityTimestamp = o("WAWebBaseModel").prop()),
            (e.lastSeenActivityTimestamp = o("WAWebBaseModel").prop()),
            (e.lastReportToAdminTimestamp = o("WAWebBaseModel").prop()),
            (e.hasCapi = o("WAWebBaseModel").prop()),
            (e.isOpenBotGroup = o("WAWebBaseModel").prop()),
            (e.isTeeBotGroup = o("WAWebBaseModel").prop()),
            (e.isInternal = o("WAWebBaseModel").session()),
            (e.memberShareGroupHistoryMode = o("WAWebBaseModel").prop()),
            (e.shouldDefaultGroupHistoryShareOn = o("WAWebBaseModel").prop()),
            (e.membershipForm = o("WAWebBaseModel").prop(null)),
            (e.membershipFormKeyId = o("WAWebBaseModel").prop(null)),
            (e.stale = o("WAWebBaseModel").session(!0)),
            (e.awaitingFreshGroupInfoParticipants =
              o("WAWebBaseModel").session(!1)),
            (e.groupInfoMetadataRequestId = o("WAWebBaseModel").session()),
            (e.invalidatedGroupInfoMetadataRequestId =
              o("WAWebBaseModel").session()),
            (e.groupInfoRoleVerificationFailed =
              o("WAWebBaseModel").session(!1)),
            (e.groupInfoMetadataRequestClaimed =
              o("WAWebBaseModel").session(!1)),
            (e.deviceStale = o("WAWebBaseModel").session(!1)),
            (e.trusted = o("WAWebBaseModel").session(!0)),
            (e.inviteCode = o("WAWebBaseModel").session()),
            (e.groupInviteCodePromise = o("WAWebBaseModel").session()),
            (e.revokeGroupInvitePromise = o("WAWebBaseModel").session()),
            (e.participantQueryPromise = o("WAWebBaseModel").session()),
            (e.deviceQueryPromise = o("WAWebBaseModel").session()),
            (e.unjoinedSubgroupsQueryPromise = o("WAWebBaseModel").session()),
            (e.displayedDesc = o("WAWebBaseModel").session("")),
            (e.revokeGroupsV4AddInvitePromise = o("WAWebBaseModel").session()),
            (e.cachedDeviceCount = o("WAWebBaseModel").session()),
            (e.cachedDeviceSizeBucket = o("WAWebBaseModel").session()),
            babelHelpers.assertThisInitialized(e) ||
              babelHelpers.assertThisInitialized(e)
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.beginGroupInfoMetadataRequest = function () {
            var t = ++e;
            return (
              this.set({
                groupInfoMetadataRequestId: t,
                groupInfoMetadataRequestClaimed: !1,
                invalidatedGroupInfoMetadataRequestId: null,
                awaitingFreshGroupInfoParticipants: !0,
              }),
              t
            );
          }),
          (a.claimGroupInfoMetadataRequest = function () {
            if (!this.groupInfoMetadataRequestClaimed)
              return (
                (this.groupInfoMetadataRequestClaimed = !0),
                this.groupInfoMetadataRequestId
              );
          }),
          (a.failGroupInfoMetadataRequest = function (t) {
            this.groupInfoMetadataRequestId === t &&
              this.awaitingFreshGroupInfoParticipants &&
              this.set({
                groupInfoMetadataRequestClaimed: !0,
                groupInfoRoleVerificationFailed: !0,
                awaitingFreshGroupInfoParticipants: !1,
              });
          }),
          (a.releaseUnclaimedGroupInfoMetadataRequest = function (t) {
            t != null &&
              this.groupInfoMetadataRequestId === t &&
              !this.groupInfoMetadataRequestClaimed &&
              this.failGroupInfoMetadataRequest(t);
          }),
          (a.invalidateGroupInfoMetadataRequest = function () {
            var t;
            if (this.groupInfoMetadataRequestId != null) {
              var n =
                  (t = this.invalidatedGroupInfoMetadataRequestId) != null
                    ? t
                    : this.groupInfoMetadataRequestId,
                r = ++e;
              this.awaitingFreshGroupInfoParticipants
                ? this.set({
                    groupInfoMetadataRequestId: r,
                    groupInfoMetadataRequestClaimed: !0,
                    invalidatedGroupInfoMetadataRequestId: n,
                    groupInfoRoleVerificationFailed: !0,
                    awaitingFreshGroupInfoParticipants: !1,
                  })
                : this.set({
                    groupInfoMetadataRequestId: r,
                    invalidatedGroupInfoMetadataRequestId: n,
                  });
            }
          }),
          (a.isNonAdminAndACAGJREnabled = function () {
            var e,
              t = !this.participants.iAmAdmin(),
              n = this.participants.iAmMember(),
              r =
                this.memberAddMode ===
                o("WAWebSchemaGroupMetadata").MemberAddMode.ALL_MEMBER_ADD,
              a = (e = this.membershipApprovalMode) != null ? e : !1;
            return t && n && r && a;
          }),
          (a.hasUniqueShortNameMention = function (t) {
            return this.hasUniqueShortNameMentionFor({
              isMyContact: o("WAWebFrontendContactGetters").getIsMyContact(t),
              shortName: t.shortName,
            });
          }),
          (a.hasUniqueShortNameMentionFor = function (t) {
            var e,
              n = t.isMyContact,
              r = t.shortName;
            if (!this.uniqueShortNameMap || !r || !n) return !1;
            var o = this.$GroupMetadata$p_2(r);
            return (e = this.uniqueShortNameMap.get(o)) != null ? e : !1;
          }),
          (a.$GroupMetadata$p_2 = function (t) {
            return t.toLowerCase().trim();
          }),
          (a.isSuspendedOrTerminated = function () {
            return this.suspended || this.terminated;
          }),
          (a.delete = function () {
            (t.prototype.delete.call(this),
              this.getCollection().remove(this.id),
              this.participants.delete(),
              o("WAWebGroupMetadataGetters").clearGroupMetadataGetterCacheFor(
                this,
              ),
              o(
                "WAWebFrontendGroupMetadataGetters",
              ).clearFrontendGroupMetadataGetterCacheFor(this));
          }),
          (a.canSetSubject = function () {
            return this.isSuspendedOrTerminated() ||
              o("WAWebGroupMetadataGetters").getGroupType(this) ===
                o("WAWebGroupType").GroupType.LINKED_ANNOUNCEMENT_GROUP
              ? !1
              : o("WAWebGroupMetadataGetters").getGroupType(this) ===
                  o("WAWebGroupType").GroupType.COMMUNITY
                ? this.participants.iAmAdmin()
                : this.participants.iAmMember()
                  ? this.participants.iAmAdmin()
                    ? !this.support
                    : this.restrict === !0
                      ? !1
                      : !this.support
                  : !1;
          }),
          (a.canSetDescription = function () {
            return !this.participants.iAmMember() ||
              (!this.participants.iAmAdmin() && this.restrict) ||
              this.isSuspendedOrTerminated() ||
              ((o("WAWebGroupMetadataGetters").getGroupType(this) ===
                o("WAWebGroupType").GroupType.COMMUNITY ||
                o("WAWebGroupMetadataGetters").getGroupType(this) ===
                  o("WAWebGroupType").GroupType.LINKED_ANNOUNCEMENT_GROUP) &&
                !this.participants.iAmAdmin())
              ? !1
              : !this.support;
          }),
          (a.canSetGroupProperty = function () {
            return this.isSuspendedOrTerminated() ||
              o("WAWebGroupMetadataGetters").getGroupType(this) ===
                o("WAWebGroupType").GroupType.LINKED_ANNOUNCEMENT_GROUP
              ? !1
              : this.participants.iAmAdmin()
                ? !this.support
                : !1;
          }),
          (a.userCanSetEphemeralSetting = function (t) {
            var e = !this.support;
            if (this.isSuspendedOrTerminated()) return !1;
            if (t.isUser()) {
              if (!this.participants.userIsMember(t)) return !1;
              if (this.participants.userIsAdmin(t)) return e;
            }
            return this.restrict ||
              o("WAWebGroupMetadataGetters").getGroupType(this) ===
                o("WAWebGroupType").GroupType.LINKED_ANNOUNCEMENT_GROUP
              ? !1
              : e;
          }),
          (a.canSetEphemeralSetting = function () {
            var e = this;
            return o("WAWebUserUtils")
              .getMeDeviceWids()
              .some(function (t) {
                return e.userCanSetEphemeralSetting(
                  o("WAWebWidFactory").asUserWidOrThrow(t),
                );
              });
          }),
          (a.initialize = function () {
            var e = this;
            o("WAWebBaseModel").BaseModel.prototype.initialize.call(this);
            var t = function () {
              (e.isTrusted(), e.$GroupMetadata$p_3());
            };
            (this.listenTo(this.participants, "change:isAdmin", t),
              this.listenTo(this.participants, "change:isSuperAdmin", t),
              this.listenTo(this.participants, "sort", t),
              this.listenTo(this.participants, "remove", t),
              this.listenTo(this.participants, "reset", t));
            for (var n of ["bulk_add", "bulk_remove", "reset"])
              this.listenTo(
                this.participants,
                n,
                this.triggerParticipantsChange,
              );
            (this.listenTo(this, "change:owner", this.isTrusted),
              this.listenTo(
                this,
                "change:isParentGroup",
                this.$GroupMetadata$p_4,
              ),
              this.listenTo(this, "change:desc", this.$GroupMetadata$p_3),
              this.listenTo(
                this,
                "change:parentGroup",
                this.$GroupMetadata$p_3,
              ),
              this.listenTo(
                this,
                "change:isParentGroup",
                this.$GroupMetadata$p_3,
              ),
              this.listenTo(
                this,
                "change:defaultSubgroup",
                this.$GroupMetadata$p_3,
              ),
              this.listenTo(
                this,
                "change:generalSubgroup",
                this.$GroupMetadata$p_3,
              ),
              this.$GroupMetadata$p_3(),
              this.isTrusted(),
              (this.$GroupMetadata$p_1 = this.$GroupMetadata$p_5()),
              this.listenTo(
                this.participants,
                "change:contact.shortName",
                this.$GroupMetadata$p_6,
              ),
              (this.uniqueShortNameMap = new Map()),
              o("WAWebGroupMetadataGetters").getGroupType(this) ===
                o("WAWebGroupType").GroupType.COMMUNITY &&
                this.$GroupMetadata$p_4());
          }),
          (a.$GroupMetadata$p_6 = function () {
            var e;
            (e = this.$GroupMetadata$p_1) == null ||
              e.debounce(n.UPDATE_NAME_MAP_DEBOUNCE_TIME);
          }),
          (a.triggerParticipantsChange = function () {
            if (o("WAWebMiscGatingUtils").isDropLastNameEnabled()) {
              var e;
              (e = this.$GroupMetadata$p_1) == null ||
                e.debounce(n.UPDATE_NAME_MAP_DEBOUNCE_TIME);
            }
            this.trigger("change:participants");
          }),
          (a.$GroupMetadata$p_5 = function () {
            var e = this;
            return new (o("WAShiftTimer").ShiftTimer)(function () {
              if (o("WAWebMiscGatingUtils").isDropLastNameEnabled()) {
                var t = new Map();
                (e.participants &&
                  e.participants.forEach(function (n) {
                    if (
                      n.contact.shortName &&
                      o("WAWebFrontendContactGetters").getIsMyContact(n.contact)
                    ) {
                      var r = e.$GroupMetadata$p_2(n.contact.shortName);
                      t.has(r) ? t.set(r, !1) : t.set(r, !0);
                    }
                  }),
                  (e.uniqueShortNameMap = t));
              }
            });
          }),
          (a.$GroupMetadata$p_7 = function () {
            return this.participants.some(function (e) {
              return (
                e.isAdmin &&
                o("WAWebFrontendContactGetters").getIsMyContact(e.contact)
              );
            });
          }),
          (a.$GroupMetadata$p_8 = function () {
            return this.participants.some(function (e) {
              return (
                e.isAdmin &&
                o("WAWebOrgMemberContactName").getKnownOrgMember(e.id) != null
              );
            });
          }),
          (a.$GroupMetadata$p_9 = function (t) {
            if (t == null) return !1;
            var e = o("WAWebContactCollection").ContactCollection.get(t);
            return (
              e != null && o("WAWebFrontendContactGetters").getIsMyContact(e)
            );
          }),
          (a.isTrusted = function () {
            return this.stale
              ? this.trusted
              : (this.trusted =
                  this.isTrustedForAutoDownload() ||
                  this.$GroupMetadata$p_7() ||
                  this.$GroupMetadata$p_8());
          }),
          (a.isTrustedForAutoDownload = function () {
            var e = this.groupAdder,
              t = this.owner;
            return (
              this.support ||
              (t != null && o("WAWebUserUtils").isMeAccount(t)) ||
              this.$GroupMetadata$p_9(t) ||
              this.$GroupMetadata$p_9(e) ||
              o("WAWebOrgMemberContactName").getKnownOrgMember(t) != null ||
              o("WAWebOrgMemberContactName").getKnownOrgMember(e) != null
            );
          }),
          (a.hasJoined = function () {
            var e = this.id,
              t = this.joinedSubgroups,
              n = o("WAWebGroupMetadataGetters").getGroupType(this);
            if (n === o("WAWebGroupType").GroupType.COMMUNITY)
              return t.length > 0;
            var r = o("WAWebChatCollection").ChatCollection.get(e);
            return r ? r.isReadOnly === !1 : !1;
          }),
          (a.$GroupMetadata$p_3 = function () {
            o("WAWebGroupMetadataGetters").getGroupType(this) ===
              o("WAWebGroupType").GroupType.LINKED_ANNOUNCEMENT_GROUP &&
            !this.canSetDescription() &&
            (this.desc == null || this.desc === "")
              ? (this.displayedDesc = s._(/*BTDS*/ "").toString())
              : (this.displayedDesc = this.desc);
          }),
          (a.$GroupMetadata$p_4 = function () {
            (o("WAWebUpdateSubgroupsCommunityAction").updateJoinedSubgroups(
              this,
            ),
              o("WAWebUpdateSubgroupsCommunityAction").updateUnjoinedSubgroups(
                this,
              ));
          }),
          (a.getJoinedSubgroupsMetadata = function () {
            var e = this.getCollection();
            return r("compactMap")(this.joinedSubgroups, function (t) {
              return e.get(t.toString());
            });
          }),
          (a.getJoinedSubgroupsChat = function () {
            return r("compactMap")(this.joinedSubgroups, function (e) {
              return o("WAWebChatCollection").ChatCollection.get(e.toString());
            });
          }),
          (a.getUnjoinedSubgroupsMetadata = function () {
            return r("compactMap")(this.unjoinedSubgroups, function (e) {
              return r("WAWebUnjoinedSubgroupMetadataCollection").get(
                e.toString(),
              );
            });
          }),
          (a.getSubgroupsMetadata = function () {
            return [].concat(
              this.getJoinedSubgroupsMetadata(),
              this.getUnjoinedSubgroupsMetadata(),
            );
          }),
          (a.getSubgroupSuggestions = function () {
            var e = new Set();
            return this.subgroupSuggestions.filter(function (t) {
              var n = t.groupId,
                r = t.isExistingGroup;
              return e.has(n.toString())
                ? !1
                : e.add(n.toString()) &&
                    !(
                      r &&
                      !o(
                        "WAWebCommunityGatingUtils",
                      ).memberSuggestedGroupsM3ReceiverEnabled()
                    );
            });
          }),
          (a.getParentGroupChat = function () {
            var e = this.parentGroup;
            if (e) return o("WAWebChatCollection").ChatCollection.get(e);
          }),
          (a.isParentGroupParticipant = function () {
            var e = this.parentGroup;
            if (!e) return !1;
            var t = this.getCollection().get(e);
            return !!(t != null && t.joinedSubgroups.length);
          }),
          (a.getCollection = function () {
            return r("WAWebGroupMetadataCollection");
          }),
          n
        );
      })(o("WAWebBaseModel").BaseModel);
    ((u.Proxy = "groupMetadata"),
      (u.idClass = r("WAWebWid")),
      (u.UPDATE_NAME_MAP_DEBOUNCE_TIME = 200));
    var c = o("WAWebBaseModel").defineModel(u);
    l.default = c;
  },
  226,
);
