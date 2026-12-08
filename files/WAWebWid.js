__d(
  "WAWebWid",
  [
    "WAJids",
    "WALogger",
    "WATypeUtils",
    "WAWebABPropsCAPISupportNumber",
    "WAWebABPropsSupportGroup",
    "WAWebABPropsSupportLid",
    "WAWebWidError",
    "WAWebWidValidator",
    "err",
    "gkx",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p = "server@c.us",
      _ = "0@c.us",
      f = "16508638904@c.us",
      g = "165332417282214",
      h = "1807055946647698",
      y = "16505361212@c.us",
      C = new Set([
        "12485302707",
        "12485302708",
        "12485302709",
        "113074241552586",
        "179818150817991",
        "32101239943362",
      ]),
      b = /^1313555\d{4}$|^131655500\d{2}$/,
      v = 99,
      S = 4,
      R = (function () {
        function t(t, n) {
          var a = n.intentionallyUsePrivateConstructor;
          if (!a)
            throw r("err")(
              "You should use WidFactory.createWid() instead of the Wid constructor. If you absolutely must use the constructor, pass {intentionallyUsePrivateConstructor: true} as a second parameter.",
            );
          if (t === "call") {
            ((this.user = "call"),
              (this.device = null),
              (this._serialized = "call"));
            return;
          }
          var i = o("WAWebWidValidator").validateAndGetParts(t);
          if (i == null)
            throw (
              o("WALogger").LOG(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "Invalid wid: ",
                    "",
                  ])),
                t,
              ),
              new (o("WAWebWidError").InvalidWidError)("wid error: invalid wid")
            );
          var l = [],
            d = i.userPart,
            m = i.devicePart,
            p = i.serverPart.toLowerCase(),
            _;
          switch (p) {
            case "s.whatsapp.net":
              _ = "c.us";
              break;
            default:
              _ = p;
              break;
          }
          if (((this.server = _), d == null))
            throw (
              o("WALogger").LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "wid represents server and should not be used: ",
                    "",
                  ])),
                t,
              ),
              r("err")(
                "wid error: wid represents server and should not be used",
              )
            );
          if (((this.user = d), l.push(this.user), m != null)) {
            if (
              this.server !== "c.us" &&
              this.server !== "lid" &&
              this.server !== "hosted" &&
              this.server !== "hosted.lid" &&
              this.server !== "bot"
            )
              throw (
                o("WALogger").LOG(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "wrong server for wid with device present: ",
                      "",
                    ])),
                  t,
                ),
                r("err")("wid error: wrong server for wid with device present")
              );
            var f = parseInt(m, 10);
            f && (l.push(":"), l.push(f), (this.device = f));
          }
          if (this.isHosted() && (this.device == null || this.device !== v))
            throw (
              o("WALogger").LOG(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "@hosted jid must have device id of 99",
                  ])),
              ),
              r("err")("wid error: unexpected device id in hosted wid")
            );
          (l.push("@"), l.push(this.server), (this._serialized = l.join("")));
        }
        var n = t.prototype;
        return (
          (n.$1 = function () {
            var e = r("justknobx")._("7009")
              ? r("gkx")("9092")
              : !r("gkx")("26258");
            if (e) return this.user;
            if (this.isGroup()) {
              var t = this.user.split("-");
              if (t.length === 2) {
                var n = t[0],
                  o = t[1];
                return n.slice(-S) + "-" + o;
              }
            }
            return this.user.slice(-S);
          }),
          (n.toString = function (t) {
            if (t) {
              var e,
                n,
                r =
                  t.legacy && this.server === "c.us"
                    ? "s.whatsapp.net"
                    : this.server;
              (t.formatFull === !0 || t.formatIncludeDevice === !0
                ? (n = ":" + (this.device || 0))
                : (n =
                    this.device != null && this.device !== 0
                      ? ":" + this.device
                      : ""),
                (t.formatFull === !0 || t.formatIncludeAgent === !0) &&
                  (e = ".0"));
              var o = t.forLog === !0 ? this.$1() : this.user;
              if (
                t.forLog === !0 ||
                t.formatFull === !0 ||
                (t.legacy && this.server === "c.us")
              )
                return [o, e, n, "@", r].join("");
            }
            return this._serialized;
          }),
          (n.toLogString = function () {
            return this.toString({ forLog: !0, legacy: !1 });
          }),
          (n.toJid = function () {
            return this.toString({ legacy: !0 });
          }),
          (n.getJidServer = function () {
            return this.server === "c.us"
              ? o("WAJids").WA_USER_JID_SUFFIX
              : this.server;
          }),
          (n.getDeviceId = function () {
            var e = this.device;
            return e == null ? 0 : e;
          }),
          (n.equals = function (n) {
            return n instanceof t && this.toString() === n.toString();
          }),
          (n.isLessThan = function (n) {
            return n instanceof t && this.toString() < n.toString();
          }),
          (n.isGreaterThan = function (n) {
            return n instanceof t && this.toString() > n.toString();
          }),
          (n.isCompanion = function () {
            return (
              this.device != null &&
              this.device !== o("WAJids").DEFAULT_DEVICE_ID
            );
          }),
          (n.isSameAccountAndAddressingMode = function (t) {
            if (this.device === v || t.device === v) {
              o("WALogger")
                .LOG(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "isSameAccount check for hosted : ",
                      " : ",
                      "",
                    ])),
                  this.toLogString(),
                  t.toLogString(),
                )
                .tags("coex");
              var e = !1;
              switch (this.server) {
                case "hosted":
                  e = t.server === "c.us";
                  break;
                case "hosted.lid":
                  e = t.server === "lid";
                  break;
                case "c.us":
                  e = t.server === "hosted";
                  break;
                case "lid":
                  e = t.server === "hosted.lid";
                  break;
                default:
                  break;
              }
              if (e) return this.user === t.user;
            }
            return this.server === t.server && this.user === t.user;
          }),
          (n.isUser = function () {
            return (
              this.server === "c.us" ||
              this.server === "lid" ||
              this.server === "bot" ||
              this.server === "hosted" ||
              this.server === "hosted.lid"
            );
          }),
          (n.isLid = function () {
            return this.server === "lid";
          }),
          (n.isHostedLid = function () {
            return this.server === "hosted.lid";
          }),
          (n.isUserNotPSA = function () {
            return this.isUser() && !this.isPSA();
          }),
          (n.isRegularUser = function () {
            return (
              this.isUser() && !this.isPSA() && !this.isBot() && !this.isAiHub()
            );
          }),
          (n.isRegularUserPn = function () {
            return this.isRegularUser() && !this.isLid();
          }),
          (n.isBroadcast = function () {
            return t.isBroadcast(this);
          }),
          (n.isBroadcastList = function () {
            return this.isBroadcast() && !this.isStatus();
          }),
          (n.isOfficialBizAccount = function () {
            return this.toString() === y;
          }),
          (n.isEligibleForUSync = function () {
            return this.isUser() && !this.isPSA();
          }),
          (n.isGroup = function () {
            return this.server === "g.us";
          }),
          (n.isGroupCall = function () {
            return this.server === "call";
          }),
          (n.isServer = function () {
            return (
              this.user.toLowerCase() === "server" && this.server === "c.us"
            );
          }),
          (n.isPSA = function () {
            return this.user === "0" && this.server === "c.us";
          }),
          (n.isIAS = function () {
            return this.user === "16508638904" && this.server === "c.us";
          }),
          (n.isAiHub = function () {
            return (
              (this.user === g && this.server === "lid") ||
              (this.user === h && this.server === "bot")
            );
          }),
          (n.isMetaForBusiness = function () {
            return this.isUser() && C.has(this.user);
          }),
          (n.isStatus = function () {
            return (
              this.user.toLowerCase() === "status" &&
              this.server === "broadcast"
            );
          }),
          (n.isHighlight = function () {
            return this._serialized === o("WAJids").HIGHLIGHT_JID;
          }),
          (n.isSupportAccount = function () {
            return this.isLid()
              ? o("WAWebABPropsSupportLid").getIsWaSupportLid(this.user)
              : this.isFbidBot()
                ? o("WAWebABPropsSupportLid").getIsWaSupportBotFbid(this.user)
                : r("WAWebABPropsSupportGroup")(this.user);
          }),
          (n.isCAPISupportAccount = function () {
            return this.isLid()
              ? o("WAWebABPropsSupportLid").getIsWaCAPISupportLid(this.user)
              : this.isFbidBot()
                ? o("WAWebABPropsSupportLid").getIsWaCAPISupportBotFbid(
                    this.user,
                  )
                : r("WAWebABPropsCAPISupportNumber")(this.user);
          }),
          (n.isSupportAgentBot = function () {
            return this.isFbidBot() && this.isSupportAccount();
          }),
          (n.isPaymentSupportAgentBot = function () {
            return (
              this.isFbidBot() &&
              o("WAWebABPropsSupportLid").getIsWaPaymentSupportBotFbid(
                this.user,
              )
            );
          }),
          (n.isNewsletter = function () {
            return this.server === "newsletter";
          }),
          (n.isBot = function () {
            return this.isPnBot() || this.isFbidBot();
          }),
          (n.isPnBot = function () {
            return (
              this.server === "c.us" &&
              b.test(this.user) &&
              (this.device == null || this.device === 0)
            );
          }),
          (n.isFbidBot = function () {
            return (
              this.server === "bot" &&
              (this.device == null || this.device === 0)
            );
          }),
          (n.toJSON = function () {
            return this.toString();
          }),
          (n.isHosted = function () {
            return (
              this.server === "hosted" ||
              this.server === "hosted.lid" ||
              this.device === v
            );
          }),
          (t.isXWid = function (n, r) {
            return o("WATypeUtils").isString(r)
              ? r.split("@")[1] === n
              : r instanceof t
                ? r.server === n
                : (r !== void 0 &&
                    o("WALogger").WARN(
                      m ||
                        (m = babelHelpers.taggedTemplateLiteralLoose([
                          "wid:isXWid called on typeof: ",
                          "",
                        ])),
                      typeof r,
                    ),
                  !1);
          }),
          (t.isUser = function (n) {
            return (
              t.isXWid("c.us", n) ||
              t.isXWid(o("WAJids").WA_USER_JID_SUFFIX, n) ||
              t.isXWid("lid", n) ||
              t.isXWid("bot", n)
            );
          }),
          (t.isStringLid = function (n) {
            return t.isXWid("lid", n);
          }),
          (t.isBroadcast = function (n) {
            return t.isXWid("broadcast", n) && !t.isHighlight(n);
          }),
          (t.isGroup = function (n) {
            return t.isXWid("g.us", n);
          }),
          (t.isNewsletter = function (n) {
            return t.isXWid("newsletter", n);
          }),
          (t.isHosted = function (n) {
            return t.isXWid("hosted", n) || t.isXWid("hosted.lid", n);
          }),
          (t.isFbidBot = function (n) {
            return t.isXWid("bot", n);
          }),
          (t.isPnBot = function (n) {
            var e,
              r,
              o =
                (e =
                  n == null || (r = n.toString()) == null
                    ? void 0
                    : r.split("@")[0]) != null
                  ? e
                  : "";
            return t.isXWid("c.us", n) && b.test(o);
          }),
          (t.isBot = function (n) {
            return t.isFbidBot(n) || t.isPnBot(n);
          }),
          (t.isRegularUserNoImply = function (t) {
            return L(t);
          }),
          (t.isGroupCall = function (n) {
            return t.isXWid("call", n);
          }),
          (t.isWid = function (n) {
            return o("WATypeUtils").isString(n)
              ? o("WAWebWidValidator").validateWid(n)
              : n instanceof t;
          }),
          (t.isServer = function (n) {
            return o("WATypeUtils").isString(n)
              ? n.toLowerCase() === p
              : n instanceof t
                ? n.isServer()
                : !1;
          }),
          (t.isPSA = function (n) {
            return o("WATypeUtils").isString(n)
              ? n.toLowerCase() === _
              : n instanceof t
                ? n.isPSA()
                : !1;
          }),
          (t.isIAS = function (n) {
            return o("WATypeUtils").isString(n)
              ? n.toLowerCase() === f
              : n instanceof t
                ? n.isIAS()
                : !1;
          }),
          (t.isAiHub = function (n) {
            if (o("WATypeUtils").isString(n)) {
              var e = o("WAWebWidValidator").validateAndGetParts(
                n.toLowerCase(),
              );
              return e == null
                ? !1
                : (e.userPart === g && e.serverPart === "lid") ||
                    (e.userPart === h && e.serverPart === "bot");
            } else if (n instanceof t) return n.isAiHub();
            return !1;
          }),
          (t.isMetaForBusiness = function (n) {
            return o("WATypeUtils").isString(n)
              ? t.isUser(n) && C.has(n.split("@")[0])
              : n instanceof t
                ? n.isMetaForBusiness()
                : !1;
          }),
          (t.isStatus = function (n) {
            return o("WATypeUtils").isString(n)
              ? n.toLowerCase() === o("WAJids").STATUS_JID
              : n instanceof t
                ? n.isStatus()
                : !1;
          }),
          (t.isHighlight = function (n) {
            return (
              n === o("WAJids").HIGHLIGHT_JID ||
              (n instanceof t && n.isHighlight())
            );
          }),
          (t.isSupportAccount = function (n) {
            if (o("WATypeUtils").isString(n)) {
              if (t.isStringLid(n))
                return o("WAWebABPropsSupportLid").getIsWaSupportLid(
                  n.split("@")[0],
                );
              if (t.isFbidBot(n)) {
                var e = E(n);
                return (
                  e != null &&
                  o("WAWebABPropsSupportLid").getIsWaSupportBotFbid(e)
                );
              }
              return r("WAWebABPropsSupportGroup")(n.split("@")[0]);
            } else if (n instanceof t)
              return n.isLid()
                ? o("WAWebABPropsSupportLid").getIsWaSupportLid(n.user)
                : n.isSupportAccount();
            return !1;
          }),
          (t.isCAPISupportAccount = function (n) {
            if (o("WATypeUtils").isString(n)) {
              if (t.isStringLid(n))
                return o("WAWebABPropsSupportLid").getIsWaCAPISupportLid(
                  n.split("@")[0],
                );
              if (t.isFbidBot(n)) {
                var e = E(n);
                return (
                  e != null &&
                  o("WAWebABPropsSupportLid").getIsWaCAPISupportBotFbid(e)
                );
              }
              return r("WAWebABPropsCAPISupportNumber")(n.split("@")[0]);
            } else if (n instanceof t)
              return n.isLid()
                ? o("WAWebABPropsSupportLid").getIsWaCAPISupportLid(n.user)
                : n.isCAPISupportAccount();
            return !1;
          }),
          (t.isOfficialBizAccount = function (n) {
            return o("WATypeUtils").isString(n)
              ? n.toLowerCase() === y
              : n instanceof t
                ? n.isOfficialBizAccount()
                : !1;
          }),
          (t.isEligibleForUSync = function (n) {
            return t.isUser(n) && !t.isPSA(n);
          }),
          (t.user = function (n) {
            if (o("WATypeUtils").isString(n)) return n.split("@")[0];
            if (n instanceof t) return n.user;
          }),
          (t.equals = function (n, r) {
            return !(n instanceof t) && !(r instanceof t)
              ? n === r
              : n instanceof t && n.equals(r);
          }),
          (t.compare = function (t, n) {
            var e = t.toJid(),
              r = n.toJid();
            return e < r ? -1 : e > r ? 1 : 0;
          }),
          t
        );
      })();
    function L(e) {
      return R.isUser(e) && !R.isPSA(e) && !R.isBot(e) && !R.isAiHub(e);
    }
    function E(e) {
      var t;
      return (t = o("WAWebWidValidator").validateAndGetParts(e)) == null
        ? void 0
        : t.userPart;
    }
    l.default = R;
  },
  98,
);
