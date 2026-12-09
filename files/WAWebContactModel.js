__d(
  "WAWebContactModel",
  [
    "WALogger",
    "WAWebApiContact",
    "WAWebBaseModel",
    "WAWebBizBotProfileUtils",
    "WAWebBizBusinessChangeAction",
    "WAWebBizLabelUtils",
    "WAWebBotBaseGating",
    "WAWebBusinessProfileCollection",
    "WAWebConnGetters",
    "WAWebConnModel",
    "WAWebContactActiveUtils",
    "WAWebContactBlocklistUtils",
    "WAWebContactCollection",
    "WAWebContactGetters",
    "WAWebContactOrgIdentityRegistry",
    "WAWebContactSearchMatcher",
    "WAWebContactShortName",
    "WAWebContactTextStatusExpiry",
    "WAWebFrontendContactGetters",
    "WAWebInitializeBotContact",
    "WAWebOptOutListCollection",
    "WAWebProfilePicThumbCollection",
    "WAWebTextStatusUtils",
    "WAWebUserUtils",
    "WAWebWid",
    "WAWebWidFactory",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = (function (t) {
        function n() {
          for (var e, n = arguments.length, r = new Array(n), a = 0; a < n; a++)
            r[a] = arguments[a];
          return (
            (e = t.call.apply(t, [this].concat(r)) || this),
            (e.id = o("WAWebBaseModel").prop()),
            (e.name = o("WAWebBaseModel").prop()),
            (e.shortName = o("WAWebBaseModel").prop()),
            (e.pushname = o("WAWebBaseModel").prop()),
            (e.type = o("WAWebBaseModel").prop("in")),
            (e.isDeactivated = o("WAWebBaseModel").prop(!1)),
            (e.verifiedName = o("WAWebBaseModel").prop()),
            (e.isBusiness = o("WAWebBaseModel").prop()),
            (e.isEnterprise = o("WAWebBaseModel").prop()),
            (e.isSmb = o("WAWebBaseModel").prop()),
            (e.verifiedLevel = o("WAWebBaseModel").prop()),
            (e.privacyMode = o("WAWebBaseModel").prop()),
            (e.statusMute = o("WAWebBaseModel").prop()),
            (e.parentStatusMute = o("WAWebBaseModel").prop()),
            (e.sectionHeader = o("WAWebBaseModel").prop()),
            (e.labels = o("WAWebBaseModel").prop()),
            (e.isContactSyncCompleted = o("WAWebBaseModel").prop()),
            (e.forcedBusinessUpdateFromServer = o("WAWebBaseModel").prop()),
            (e.disappearingModeDuration = o("WAWebBaseModel").prop()),
            (e.disappearingModeSettingTimestamp = o("WAWebBaseModel").prop()),
            (e.isEphemeralityDisabled = o("WAWebBaseModel").prop()),
            (e.isWorkAccount = o("WAWebBaseModel").prop()),
            (e.textStatusString = o("WAWebBaseModel").prop()),
            (e.textStatusEmoji = o("WAWebBaseModel").prop()),
            (e.textStatusEphemeralDuration = o("WAWebBaseModel").prop()),
            (e.textStatusLastUpdateTime = o("WAWebBaseModel").prop(
              o("WAWebTextStatusUtils").TEXT_STATUS_NOT_FETCHED,
            )),
            (e.textStatusExpiryTs = o("WAWebBaseModel").prop()),
            (e.requestedPnTimestamp = o("WAWebBaseModel").prop()),
            (e.username = o("WAWebBaseModel").prop()),
            (e.usernameKey = o("WAWebBaseModel").prop()),
            (e.usernameCountryCode = o("WAWebBaseModel").prop()),
            (e.isUsernameContact = o("WAWebBaseModel").prop(!1)),
            (e.externalUserState = o("WAWebBaseModel").prop()),
            (e.birthday = o("WAWebBaseModel").prop()),
            (e.learnedPnState = o("WAWebBaseModel").prop()),
            (e.syncToAddressbook = o("WAWebBaseModel").prop(!1)),
            (e.isContactBlocked = o("WAWebBaseModel").session(!1)),
            (e.isContactOptedOut = o("WAWebBaseModel").session(!1)),
            (e.isEverOptedOutOfMarketingMessages =
              o("WAWebBaseModel").session(!1)),
            (e.isMarketingMessageThread = o("WAWebBaseModel").session(!1)),
            (e.pendingAction = o("WAWebBaseModel").session()),
            (e.promises = o("WAWebBaseModel").session(function () {
              return {};
            })),
            (e.profilePicThumb = o("WAWebBaseModel").session()),
            (e.businessProfile = o("WAWebBaseModel").session()),
            (e.commonGroups = o("WAWebBaseModel").session()),
            (e.businessCatalog = o("WAWebBaseModel").session()),
            (e.locale = o("WAWebBaseModel").session()),
            (e.shareOwnPn = o("WAWebBaseModel").session()),
            (e.phoneNumber = o("WAWebBaseModel").session()),
            (e.displayNameLID = o("WAWebBaseModel").session()),
            (e.isHosted = o("WAWebBaseModel").session(!1)),
            (e.isOrHasBeenHosted = o("WAWebBaseModel").session(!1)),
            (e.isFavorite = o("WAWebBaseModel").session(!1)),
            (e.textStatusExpiryTimer = o("WAWebBaseModel").session()),
            (e.maybeCommonGroupChatModel = o("WAWebBaseModel").session()),
            (e.canSendMsgWhileTimelocked = o("WAWebBaseModel").session(!0)),
            (e.orgMemberName = o("WAWebBaseModel").session()),
            (e.orgMemberFirstName = o("WAWebBaseModel").session()),
            (e.orgPrimaryId = o("WAWebBaseModel").session()),
            (e.orgPrimaryTag = o("WAWebBaseModel").session()),
            (e.directoryName = o("WAWebBaseModel").session()),
            babelHelpers.assertThisInitialized(e) ||
              babelHelpers.assertThisInitialized(e)
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var r = n.prototype;
        return (
          (r.initialize = function () {
            var n = this;
            if ((t.prototype.initialize.call(this), !!this.id)) {
              this.id.device != null &&
                o("WALogger")
                  .ERROR(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "[contact] ContactModel created with device wid: ",
                        "",
                      ])),
                    this.id.toLogString(),
                  )
                  .sendLogs("contact-model-device-wid");
              var r = d(this);
              (this.id.isRegularUser() &&
                (o(
                  "WAWebContactTextStatusExpiry",
                ).setupContactTextStatusExpiration(this),
                this.listenTo(this, "change:textStatusExpiryTs", function () {
                  self.setTimeout(function () {
                    o(
                      "WAWebContactTextStatusExpiry",
                    ).setupContactTextStatusExpiration(n);
                  });
                })),
                r &&
                  this.addChild(
                    "profilePicThumb",
                    o(
                      "WAWebProfilePicThumbCollection",
                    ).ProfilePicThumbCollection.gadd(this.id),
                  ),
                (this.isBusiness ||
                  (r &&
                    o("WAWebConnGetters").getIsSMB(
                      o("WAWebConnModel").Conn,
                    ))) &&
                  this.addChild(
                    "businessProfile",
                    o(
                      "WAWebBusinessProfileCollection",
                    ).BusinessProfileCollection.gadd(this.id),
                  ),
                this.listenTo(this, "change:isBusiness", this.$Contact$p_1),
                r &&
                  this.listenTo(
                    o("WAWebConnModel").Conn,
                    "change:pushname",
                    this.$Contact$p_2,
                  ),
                this.id.isUser() &&
                  (o("WAWebContactBlocklistUtils").updateContactBlocked(this),
                  this.updateContactOptedOutOfMarketingMessages()),
                this.listenTo(this, "change:name", this.$Contact$p_3),
                this.listenTo(this, "change:name", this.updateName),
                (this.pendingAction = 0),
                o("WAWebBizLabelUtils").initializeLabels(this));
              var a = this.id;
              if (a.isLid()) {
                this.$Contact$p_4();
                var i =
                  this.phoneNumber || o("WAWebApiContact").getPhoneNumber(a);
                i != null && this.copyFieldsFromPnContact(i);
              } else
                this.id.isUser() &&
                  (this.$Contact$p_5(),
                  this.listenTo(this, "change:name", this.$Contact$p_6),
                  this.listenTo(this, "change:statusMute", this.$Contact$p_6));
              this.id.isBot() &&
                o("WAWebInitializeBotContact").initializeBotContact(this);
            }
          }),
          (r.$Contact$p_4 = function () {
            var e = o("WAWebContactOrgIdentityRegistry").getContactOrgIdentity(
              this.id,
            );
            e != null &&
              ((this.orgMemberName = e.fullName),
              (this.orgMemberFirstName = e.firstName),
              (this.orgPrimaryId = e.primaryOrgId),
              (this.orgPrimaryTag = e.primaryOrgMemberTag));
          }),
          (r.$Contact$p_1 = function () {
            o("WAWebBizBusinessChangeAction").handleBusinessChange(this);
          }),
          (r.$Contact$p_2 = function () {
            this.set({ pushname: o("WAWebConnModel").Conn.pushname });
          }),
          (r.updateName = function () {
            !o("WAWebFrontendContactGetters").getIsMyContact(this) &&
              o("WAWebBotBaseGating").isBizBot3pEnabled() &&
              o("WAWebBizBotProfileUtils").isBizBot3pBusinessProfile(
                this.businessProfile,
              ) &&
              this.verifiedName != null &&
              this.set({ name: this.verifiedName });
          }),
          (r.$Contact$p_3 = function () {
            if (
              o("WAWebContactGetters").getIsUser(this) &&
              this.name &&
              !this.shortName
            ) {
              var e = o("WAWebContactShortName").getShortName(this.name);
              e != null && this.set("shortName", e);
            }
          }),
          (r.$Contact$p_7 = function () {
            var e = o("WAWebWidFactory").asUserWidOrThrow(this.id);
            if (e.isLid()) return this;
            var t = o("WAWebApiContact").getCurrentLid(e);
            return t != null
              ? o("WAWebContactCollection").ContactCollection.get(t)
              : null;
          }),
          (r.$Contact$p_5 = function () {
            var e = this.$Contact$p_7();
            e != null &&
              (this.name != null && e.set({ name: this.name }),
              this.statusMute != null &&
                e.set({ parentStatusMute: this.statusMute }));
          }),
          (r.$Contact$p_6 = function () {
            var e = this.$Contact$p_7();
            e &&
              (e.set({ name: this.name }),
              e.set({ parentStatusMute: this.statusMute }));
          }),
          (r.restartTextStatusExpiration = function () {
            this.id.isRegularUser() &&
              o(
                "WAWebContactTextStatusExpiry",
              ).setupContactTextStatusExpiration(this);
          }),
          (r.isActive = function () {
            return o("WAWebContactActiveUtils").isContactActive(this.id);
          }),
          (r.copyFieldsFromPnContact = function (t) {
            var e = this.getCollection().get(t);
            ((e == null ? void 0 : e.name) != null &&
              this.set({ name: e.name }),
              (e == null ? void 0 : e.statusMute) != null &&
                this.set({ parentStatusMute: e.statusMute }),
              this.set({ phoneNumber: t }));
          }),
          (r.getProfilePicThumb = function () {
            return (this.profilePicThumb = o(
              "WAWebProfilePicThumbCollection",
            ).ProfilePicThumbCollection.gadd(this.id));
          }),
          (r.addPendingAction = function (t) {
            var e = this,
              n = function () {
                e.$Contact$p_8();
              };
            return (t.then(n, n), this.pendingAction++, t);
          }),
          (r.$Contact$p_8 = function () {
            this.pendingAction > 0
              ? this.pendingAction--
              : (o("WALogger").LOG(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "contact:onPendingActionUpdate pendingAction value is invalid",
                    ])),
                ),
                (this.pendingAction = 0));
          }),
          (r.updateContactOptedOutOfMarketingMessages = function () {
            if (this.id.isUser()) {
              if (
                o("WAWebOptOutListCollection").OptOutListCollection.get(this.id)
              )
                this.isContactOptedOut = !0;
              else if (this.id.isLid() && this.phoneNumber != null)
                this.isContactOptedOut =
                  o("WAWebOptOutListCollection").OptOutListCollection.get(
                    this.phoneNumber,
                  ) != null;
              else {
                var e = o("WAWebApiContact").getAlternateUserWid(
                    o("WAWebWidFactory").asUserWidOrThrow(this.id),
                  ),
                  t =
                    e != null &&
                    o("WAWebOptOutListCollection").OptOutListCollection.get(
                      e,
                    ) != null;
                this.isContactOptedOut = t;
              }
              this.isContactOptedOut &&
                (this.isEverOptedOutOfMarketingMessages = !0);
            }
          }),
          (r.setIsMarketingMessageThread = function (t) {
            this.isMarketingMessageThread = t;
          }),
          (r.searchMatchPrefix = function (t, n, r) {
            return o("WAWebContactSearchMatcher").searchMatchPrefix(
              this,
              t,
              n,
              r,
            );
          }),
          (r.searchMatchExact = function (t, n, r) {
            return o("WAWebContactSearchMatcher").searchMatchExact(
              this,
              t,
              n,
              r,
            );
          }),
          (r.searchMatchFuzzy = function (t) {
            return o("WAWebContactSearchMatcher").searchMatchFuzzy(this, t);
          }),
          (r.set = function (n, r, o) {
            var e = t.prototype.set.call(this, n, r, o);
            if (typeof n != "string" && r != null && r.merge && e) {
              if (m(e) || e.id.isBot()) return e;
              (!n.name && e.name && (e.unset("name"), e.unset("shortName")),
                !n.verifiedName && e.verifiedName && e.unset("verifiedName"));
            }
            return e;
          }),
          (r.getCollection = function () {
            return o("WAWebContactCollection").ContactCollection;
          }),
          n
        );
      })(o("WAWebBaseModel").BaseModel);
    ((u.Proxy = "contact"), (u.idClass = r("WAWebWid")));
    var c = o("WAWebBaseModel").defineModel(u);
    function d(e) {
      return p()
        ? o("WAWebUserUtils").isMeAccount(e.id)
        : o("WAWebContactGetters").getIsMe(e);
    }
    function m(e) {
      return p()
        ? r("WAWebWid").isPSA(e.id)
        : o("WAWebContactGetters").getIsPSA(e);
    }
    function p() {
      return r("gkx")("10020");
    }
    l.default = c;
  },
  98,
);
