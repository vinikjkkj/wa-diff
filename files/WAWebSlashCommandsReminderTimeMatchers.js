__d(
  "WAWebSlashCommandsReminderTimeMatchers",
  ["WAWebSlashCommandsReminderTimeTokenData"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C,
      b,
      v,
      S,
      R,
      L,
      E,
      k,
      I,
      T,
      D,
      x,
      $,
      P,
      N,
      M,
      w,
      A,
      F,
      O,
      B,
      W,
      q,
      U,
      V,
      H,
      G,
      z,
      j,
      K,
      Q,
      X,
      Y,
      J,
      Z = String.raw(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose(
            ["(^|[^p{L}p{N}'\u2019])"],
            ["(^|[^\\p{L}\\p{N}'\\u2019])"],
          )),
      ),
      ee = String.raw(
        s ||
          (s = babelHelpers.taggedTemplateLiteralLoose(
            ["(^|[^p{L}p{N}'\u2019:./])"],
            ["(^|[^\\p{L}\\p{N}'\\u2019:./])"],
          )),
      ),
      te = String.raw(
        u ||
          (u = babelHelpers.taggedTemplateLiteralLoose(
            ["(?![p{L}p{N}])"],
            ["(?![\\p{L}\\p{N}])"],
          )),
      ),
      ne = String.raw(
        c ||
          (c = babelHelpers.taggedTemplateLiteralLoose(
            ["s*([ap]).?s?m.?"],
            ["\\s*([ap])\\.?\\s?m\\.?"],
          )),
      ),
      re = String.raw(
        d ||
          (d = babelHelpers.taggedTemplateLiteralLoose(
            ["(?!s*[ap].?m|s*[ap].?s?m.?(?![p{L}p{N}]))"],
            ["(?!\\s*[ap]\\.?m|\\s*[ap]\\.?\\s?m\\.?(?![\\p{L}\\p{N}]))"],
          )),
      ),
      oe = String.raw(
        m ||
          (m = babelHelpers.taggedTemplateLiteralLoose(
            ["(?![p{L}p{N}:])", ""],
            ["(?![\\p{L}\\p{N}:])", ""],
          )),
        re,
      ),
      ae = "one|two|three|four|five|six|seven|eight|nine|ten",
      ie = "fifteen|twenty|thirty|forty|fifty",
      le = String.raw(
        p ||
          (p = babelHelpers.taggedTemplateLiteralLoose(
            ["(d+|an?|", ")"],
            ["(\\d+|an?|", ")"],
          )),
        ae,
      ),
      se = String.raw(
        _ ||
          (_ = babelHelpers.taggedTemplateLiteralLoose(
            ["(", ").?"],
            ["(", ")\\.?"],
          )),
        o("WAWebSlashCommandsReminderTimeTokenData").MONTHS.join("|"),
      ),
      ue = String.raw(
        f ||
          (f = babelHelpers.taggedTemplateLiteralLoose(
            ["(?:", ").?"],
            ["(?:", ")\\.?"],
          )),
        o("WAWebSlashCommandsReminderTimeTokenData").WEEKDAYS.join("|"),
      ),
      ce = String.raw(
        g ||
          (g = babelHelpers.taggedTemplateLiteralLoose([
            "(?:min(?:ute)?s?|hours?|hrs?|days?|weeks?|months?|years?)",
          ])),
      ),
      de = String.raw(
        h ||
          (h = babelHelpers.taggedTemplateLiteralLoose([
            "(?:day|week|month|morning|afternoon|evening|night|",
            ")",
          ])),
        ue,
      ),
      me = String.raw(
        y ||
          (y = babelHelpers.taggedTemplateLiteralLoose(
            ["(?:as+)?(?:few|couple)(?:s+of)?"],
            ["(?:a\\s+)?(?:few|couple)(?:\\s+of)?"],
          )),
      ),
      pe = String.raw(
        C ||
          (C = babelHelpers.taggedTemplateLiteralLoose(["(?:st|nd|rd|th)?"])),
      ),
      _e = String.raw(
        b ||
          (b = babelHelpers.taggedTemplateLiteralLoose(
            ["(?:,?s+(d{4}))?"],
            ["(?:,?\\s+(\\d{4}))?"],
          )),
      ),
      fe = String.raw(
        v ||
          (v = babelHelpers.taggedTemplateLiteralLoose(
            ["d{1,2}(?:[:.][0-5]d)?(?:", ")?"],
            ["\\d{1,2}(?:[:.][0-5]\\d)?(?:", ")?"],
          )),
        ne,
      ),
      ge = String.raw(
        S ||
          (S = babelHelpers.taggedTemplateLiteralLoose(
            ["d{1,2}(?:[:.][0-5]ds*(?:", ")?|", ")"],
            ["\\d{1,2}(?:[:.][0-5]\\d\\s*(?:", ")?|", ")"],
          )),
        ne,
        ne,
      ),
      he = String.raw(
        R ||
          (R = babelHelpers.taggedTemplateLiteralLoose(
            ["s*(?:-|\u2013|\u2014|/|to|till|until|and|or|through)s*"],
            ["\\s*(?:-|\\u2013|\\u2014|\\/|to|till|until|and|or|through)\\s*"],
          )),
      ),
      ye = String.raw(
        L ||
          (L = babelHelpers.taggedTemplateLiteralLoose(
            [
              "ins+(?:(d+)s*(minutes?|mins?|m|hours?|hrs?|h)|(an?|",
              ")s+(minutes?|mins?|hours?|hrs?)|(half)s+ans+hour)",
              "",
            ],
            [
              "in\\s+(?:(\\d+)\\s*(minutes?|mins?|m|hours?|hrs?|h)|(an?|",
              ")\\s+(minutes?|mins?|hours?|hrs?)|(half)\\s+an\\s+hour)",
              "",
            ],
          )),
        ae,
        te,
      ),
      Ce = String.raw(
        E ||
          (E = babelHelpers.taggedTemplateLiteralLoose(
            ["v?d+.d+(?:.d+)*.?(?!p{N}|s*[ap].?s?m)"],
            ["v?\\d+\\.\\d+(?:\\.\\d+)*\\.?(?!\\p{N}|\\s*[ap]\\.?\\s?m)"],
          )),
      ),
      be = String.raw(
        k ||
          (k = babelHelpers.taggedTemplateLiteralLoose(
            [
              "(?:version|python|node(?:.?s?js)?|ios|android|chrome|macos|sdk|java|php|ruby|swift|xcode|rust)",
            ],
            [
              "(?:version|python|node(?:\\.?\\s?js)?|ios|android|chrome|macos|sdk|java|php|ruby|swift|xcode|rust)",
            ],
          )),
      ),
      ve = String.raw(
        I ||
          (I = babelHelpers.taggedTemplateLiteralLoose(
            [
              "[sS]*(?:^|[^p{L}p{N}])(?:today|tonight|tomorrow|tmrw|",
              ")(?![p{L}p{N}])",
            ],
            [
              "[\\s\\S]*(?:^|[^\\p{L}\\p{N}])(?:today|tonight|tomorrow|tmrw|",
              ")(?![\\p{L}\\p{N}])",
            ],
          )),
        o("WAWebSlashCommandsReminderTimeTokenData").WEEKDAYS.join("|"),
      ),
      Se = String.raw(
        T ||
          (T = babelHelpers.taggedTemplateLiteralLoose(
            ["(?:1[3-9]|2[0-3]).(?:00|1[3-9]|[2-5]d)(?![p{L}p{N}:/]|.d)"],
            [
              "(?:1[3-9]|2[0-3])\\.(?:00|1[3-9]|[2-5]\\d)(?![\\p{L}\\p{N}:/]|\\.\\d)",
            ],
          )),
      ),
      Re = 30,
      Le = 7,
      Ee = 12,
      ke = 17,
      Ie = [
        new RegExp(
          String.raw(
            D ||
              (D = babelHelpers.taggedTemplateLiteralLoose(
                [
                  "(?:(?:^s*|[^p{L}p{N}s'\u2019]s*)(?:ofs+)?|(?:^|[^p{L}p{N}])(?:(?!ofs)p{L}+|p{L}+s+of)s+)",
                  "s+d{1,2}",
                  "",
                  "",
                  "",
                ],
                [
                  "(?:(?:^\\s*|[^\\p{L}\\p{N}\\s'\\u2019]\\s*)(?:of\\s+)?|(?:^|[^\\p{L}\\p{N}])(?:(?!of\\s)\\p{L}+|\\p{L}+\\s+of)\\s+)",
                  "\\s+\\d{1,2}",
                  "",
                  "",
                  "",
                ],
              )),
            se,
            pe,
            ne,
            te,
          ),
          "iu",
        ),
        new RegExp(
          String.raw(
            x ||
              (x = babelHelpers.taggedTemplateLiteralLoose([
                "",
                "(?:",
                "",
                "",
                "|",
                "",
                "",
                ")",
                "",
              ])),
            Z,
            ge,
            he,
            fe,
            fe,
            he,
            ge,
            te,
          ),
          "iu",
        ),
        new RegExp(
          String.raw(
            $ ||
              ($ = babelHelpers.taggedTemplateLiteralLoose(
                [
                  "",
                  "",
                  "s*[-,&+/\u2013\u2014]?s*(?:(?:and|or|plus|ish)",
                  "|(?:(?:to|till|until|through|ups+to)s*)?(?:d|an?s+hour|half",
                  "|as+half|",
                  "|",
                  "))",
                ],
                [
                  "",
                  "",
                  "\\s*[-,&+/\\u2013\\u2014]?\\s*(?:(?:and|or|plus|ish)",
                  "|(?:(?:to|till|until|through|up\\s+to)\\s*)?(?:\\d|an?\\s+hour|half",
                  "|a\\s+half|",
                  "|",
                  "))",
                ],
              )),
            Z,
            ye,
            te,
            te,
            ae,
            ie,
          ),
          "iu",
        ),
        new RegExp(
          String.raw(
            P ||
              (P = babelHelpers.taggedTemplateLiteralLoose(
                [
                  "",
                  "(?:(?:last|past|previous|since|after)s+(?:ons+)?",
                  "|(?:as+)?weeks+(?:on|from)s+",
                  "|as+weeks+",
                  "|",
                  "s+week|d{1,2}(?:st|nd|rd|th)s+",
                  "|(?:tonight|tomorrow|tmrw|nexts+week|",
                  ")['\u2019]s|",
                  "(?:s*(?:,|/|&|-|\u2013|\u2014|or|and|to|till|until|through)s*|s+)",
                  "|d{1,2}(?:st|nd|rd|th)?s*(?:&|or|and|-|\u2013|to)s*d{1,2}(?:st|nd|rd|th)?s+(?:ofs+)?",
                  "|d{1,2}-d{1,2}-d{2,4}|ins+(?:earlys+|mid[s-]+|lates+)?",
                  "(?![p{L}p{N}])(?!s+d{1,2}(?:st|nd|rd|th)?(?!p{N})))",
                  "",
                ],
                [
                  "",
                  "(?:(?:last|past|previous|since|after)\\s+(?:on\\s+)?",
                  "|(?:a\\s+)?week\\s+(?:on|from)\\s+",
                  "|a\\s+week\\s+",
                  "|",
                  "\\s+week|\\d{1,2}(?:st|nd|rd|th)\\s+",
                  "|(?:tonight|tomorrow|tmrw|next\\s+week|",
                  ")['\\u2019]s|",
                  "(?:\\s*(?:,|\\/|&|-|\\u2013|\\u2014|or|and|to|till|until|through)\\s*|\\s+)",
                  "|\\d{1,2}(?:st|nd|rd|th)?\\s*(?:&|or|and|-|\\u2013|to)\\s*\\d{1,2}(?:st|nd|rd|th)?\\s+(?:of\\s+)?",
                  "|\\d{1,2}-\\d{1,2}-\\d{2,4}|in\\s+(?:early\\s+|mid[\\s-]+|late\\s+)?",
                  "(?![\\p{L}\\p{N}])(?!\\s+\\d{1,2}(?:st|nd|rd|th)?(?!\\p{N})))",
                  "",
                ],
              )),
            Z,
            ue,
            ue,
            ue,
            ue,
            ue,
            o("WAWebSlashCommandsReminderTimeTokenData").WEEKDAYS.join("|"),
            ue,
            ue,
            se,
            se,
            te,
          ),
          "iu",
        ),
        new RegExp(
          String.raw(
            N ||
              (N = babelHelpers.taggedTemplateLiteralLoose(
                [
                  "",
                  "(?:yesterday|lasts+(?:night|week|month|year)|weekends?|week(?:day|night)s?|everyday|every|eachs+",
                  "|daily|weekly|monthly|fortnight(?:ly)?|midnight|approx(?:imately)?|roughly|ish|ors+so|nexts+(?:day|month|year)|ins+",
                  "s+(?:months?|years?)|",
                  "s+",
                  "|(?:thes+)?followings+",
                  "|(?:",
                  "|",
                  ")s+",
                  "s+(?:later|froms+now|away)|laters+(?:this|ins+the|next)s+(?:week|month)|(?:mon|tues|wednes|thurs|fri|satur|sun)days)",
                  "",
                ],
                [
                  "",
                  "(?:yesterday|last\\s+(?:night|week|month|year)|weekends?|week(?:day|night)s?|everyday|every|each\\s+",
                  "|daily|weekly|monthly|fortnight(?:ly)?|midnight|approx(?:imately)?|roughly|ish|or\\s+so|next\\s+(?:day|month|year)|in\\s+",
                  "\\s+(?:months?|years?)|",
                  "\\s+",
                  "|(?:the\\s+)?following\\s+",
                  "|(?:",
                  "|",
                  ")\\s+",
                  "\\s+(?:later|from\\s+now|away)|later\\s+(?:this|in\\s+the|next)\\s+(?:week|month)|(?:mon|tues|wednes|thurs|fri|satur|sun)days)",
                  "",
                ],
              )),
            Z,
            de,
            le,
            me,
            ce,
            de,
            le,
            me,
            ce,
            te,
          ),
          "iu",
        ),
        new RegExp(
          String.raw(
            M ||
              (M = babelHelpers.taggedTemplateLiteralLoose(
                [
                  "",
                  "(?:(?:tos*(?!",
                  ")|(?:upgrade|update|bump)s+tos*(?!",
                  ")|",
                  "(?:s+(?:runtime|js|sdk|cli|app|version))?s+tos*|(?:v|ver|release|api|build|go|",
                  ")s*)",
                  "|",
                  "s+d{1,2}(?:st|nd|rd|th)?s*(?:&|or|and|-|\u2013|to)s*d{1,2}(?:st|nd|rd|th)?(?![p{L}p{N}:]|.d)|d{1,2}(?:st|nd|rd|th)?s+(?:ofs+)?",
                  "s*(?:&|or|and|-|\u2013|to)s*d{1,2}(?:st|nd|rd|th)?(?![p{L}p{N}:]|.d))",
                ],
                [
                  "",
                  "(?:(?:to\\s*(?!",
                  ")|(?:upgrade|update|bump)\\s+to\\s*(?!",
                  ")|",
                  "(?:\\s+(?:runtime|js|sdk|cli|app|version))?\\s+to\\s*|(?:v|ver|release|api|build|go|",
                  ")\\s*)",
                  "|",
                  "\\s+\\d{1,2}(?:st|nd|rd|th)?\\s*(?:&|or|and|-|\\u2013|to)\\s*\\d{1,2}(?:st|nd|rd|th)?(?![\\p{L}\\p{N}:]|\\.\\d)|\\d{1,2}(?:st|nd|rd|th)?\\s+(?:of\\s+)?",
                  "\\s*(?:&|or|and|-|\\u2013|to)\\s*\\d{1,2}(?:st|nd|rd|th)?(?![\\p{L}\\p{N}:]|\\.\\d))",
                ],
              )),
            Z,
            Se,
            ve,
            be,
            be,
            Ce,
            se,
            se,
          ),
          "iu",
        ),
      ],
      Te = new RegExp(
        String.raw(
          w ||
            (w = babelHelpers.taggedTemplateLiteralLoose(
              [
                "",
                "(thiss+|nexts+|ons+)?(",
                ").?(?:,?s+(?:thes+)?(d{1,2})(?:st|nd|rd|th))?",
                "",
              ],
              [
                "",
                "(this\\s+|next\\s+|on\\s+)?(",
                ")\\.?(?:,?\\s+(?:the\\s+)?(\\d{1,2})(?:st|nd|rd|th))?",
                "",
              ],
            )),
          Z,
          o("WAWebSlashCommandsReminderTimeTokenData").WEEKDAYS.join("|"),
          te,
        ),
        "giu",
      ),
      De = /^(?:mon|wed|sat|sun)$/i;
    function xe(e, t, n) {
      if (n != null || !De.test(t)) return "full";
      var r = e == null ? void 0 : e.trim().toLowerCase(),
        o = r === "this" && t.toLowerCase() === "sun";
      return r == null || o ? "plain" : "bare";
    }
    var $e = [
      {
        pattern: new RegExp(
          String.raw(
            A ||
              (A = babelHelpers.taggedTemplateLiteralLoose(
                [
                  "^(s*)(?:goods+)?(morning|afternoon|evening|night)(?=s*[,!.;:])",
                ],
                [
                  "^(\\s*)(?:good\\s+)?(morning|afternoon|evening|night)(?=\\s*[,!.;:])",
                ],
              )),
          ),
          "giu",
        ),
        build: function (t) {
          var e = t[1];
          return o("WAWebSlashCommandsReminderTimeTokenData").buildGreeting(
            e.toLowerCase(),
          );
        },
      },
      {
        pattern: new RegExp(
          String.raw(
            F || (F = babelHelpers.taggedTemplateLiteralLoose(["", "", ""])),
            Z,
            ye,
          ),
          "giu",
        ),
        build: function (t) {
          var e = t[1],
            n = t[2],
            r = t[3],
            a = t[4],
            i = t[5];
          return i != null
            ? { offsetMinutes: Re }
            : o("WAWebSlashCommandsReminderTimeTokenData").toOffset(
                o("WAWebSlashCommandsReminderTimeTokenData").toCount(
                  e != null ? e : r,
                ),
                n != null ? n : a,
              );
        },
      },
      {
        pattern: new RegExp(
          String.raw(
            O ||
              (O = babelHelpers.taggedTemplateLiteralLoose(
                ["", "ins+", "s+(days?|weeks?)", ""],
                ["", "in\\s+", "\\s+(days?|weeks?)", ""],
              )),
            Z,
            le,
            te,
          ),
          "giu",
        ),
        build: function (t) {
          var e = t[1],
            n = t[2];
          return {
            anchors: !0,
            day: {
              kind: "days",
              days:
                o("WAWebSlashCommandsReminderTimeTokenData").toCount(e) *
                (o("WAWebSlashCommandsReminderTimeTokenData").isWeek(n)
                  ? Le
                  : 1),
            },
          };
        },
      },
      {
        pattern: new RegExp(
          String.raw(
            B ||
              (B = babelHelpers.taggedTemplateLiteralLoose(
                ["", "nexts+week", ""],
                ["", "next\\s+week", ""],
              )),
            Z,
            te,
          ),
          "giu",
        ),
        build: function () {
          return { anchors: !0, day: { kind: "nextWeek" } };
        },
      },
      {
        pattern: new RegExp(
          String.raw(
            W ||
              (W = babelHelpers.taggedTemplateLiteralLoose(
                ["", "(?:thes+)?day[s-]+after[s-]+tomorrow", ""],
                ["", "(?:the\\s+)?day[\\s-]+after[\\s-]+tomorrow", ""],
              )),
            Z,
            te,
          ),
          "giu",
        ),
        build: function () {
          return { anchors: !0, day: { kind: "days", days: 2 } };
        },
      },
      {
        pattern: new RegExp(
          String.raw(
            q ||
              (q = babelHelpers.taggedTemplateLiteralLoose([
                "",
                "(today|tonight|tomorrow|tmrw)",
                "",
              ])),
            Z,
            te,
          ),
          "giu",
        ),
        build: function (t) {
          var e = t[1];
          return o("WAWebSlashCommandsReminderTimeTokenData").buildDayWord(
            e.toLowerCase(),
          );
        },
      },
      {
        pattern: new RegExp(
          String.raw(
            U ||
              (U = babelHelpers.taggedTemplateLiteralLoose(
                ["((?:^|[^p{L}p{N}'\u2019])tos+)(?=", ")(d{2}).(d{2})", ""],
                [
                  "((?:^|[^\\p{L}\\p{N}'\\u2019])to\\s+)(?=",
                  ")(\\d{2})\\.(\\d{2})",
                  "",
                ],
              )),
            Se,
            re,
          ),
          "giu",
        ),
        build: function (t) {
          var e = t[1],
            n = t[2];
          return {
            anchors: !0,
            clock: {
              exact: !0,
              hour: Number(e),
              meridiem: null,
              minute: Number(n),
            },
          };
        },
      },
      {
        pattern: new RegExp(
          String.raw(
            V ||
              (V = babelHelpers.taggedTemplateLiteralLoose(
                [
                  "((?:^|[^p{L}p{N}'\u2019])(?:at|@)s*)(d{1,2})(?:.([0-5]d))?(?![p{L}p{N}:/]|.d)",
                  "",
                ],
                [
                  "((?:^|[^\\p{L}\\p{N}'\\u2019])(?:at|@)\\s*)(\\d{1,2})(?:\\.([0-5]\\d))?(?![\\p{L}\\p{N}:/]|\\.\\d)",
                  "",
                ],
              )),
            re,
          ),
          "giu",
        ),
        build: function (t) {
          var e = t[1],
            n = t[2];
          return {
            anchors: !0,
            bare: !0,
            clock: {
              hour: Number(e),
              minute: Number(n != null ? n : 0),
              meridiem: null,
              exact: e.length === 2 && e.startsWith("0"),
            },
          };
        },
      },
      {
        pattern: new RegExp(
          String.raw(
            H ||
              (H = babelHelpers.taggedTemplateLiteralLoose(
                ["", "(d{4})-(d{1,2})-(d{1,2})", ""],
                ["", "(\\d{4})-(\\d{1,2})-(\\d{1,2})", ""],
              )),
            ee,
            te,
          ),
          "giu",
        ),
        build: function (t) {
          var e = t[1],
            n = t[2],
            r = t[3];
          return o("WAWebSlashCommandsReminderTimeTokenData").dateToken(
            Number(r),
            Number(n),
            Number(e),
          );
        },
      },
      {
        pattern: new RegExp(
          String.raw(
            G ||
              (G = babelHelpers.taggedTemplateLiteralLoose(
                ["", "(d{1,2})[/.](d{1,2})(?:[/.](d{2,4})|.)?(?![p{L}p{N}:/])"],
                [
                  "",
                  "(\\d{1,2})[/.](\\d{1,2})(?:[/.](\\d{2,4})|\\.)?(?![\\p{L}\\p{N}:/])",
                ],
              )),
            ee,
          ),
          "giu",
        ),
        build: function (t) {
          var e = t[0],
            n = t[1],
            r = t[2],
            a = t[3];
          return o("WAWebSlashCommandsReminderTimeTokenData").isDecimal(e, a)
            ? null
            : o("WAWebSlashCommandsReminderTimeTokenData").dateToken(
                Number(n),
                Number(r),
                o("WAWebSlashCommandsReminderTimeTokenData").toYear(a),
              );
        },
      },
      {
        pattern: new RegExp(
          String.raw(
            z ||
              (z = babelHelpers.taggedTemplateLiteralLoose(
                ["", "(d{1,2})", "s+(?:ofs+)?", "", "", ""],
                ["", "(\\d{1,2})", "\\s+(?:of\\s+)?", "", "", ""],
              )),
            ee,
            pe,
            se,
            _e,
            te,
          ),
          "giu",
        ),
        build: function (t) {
          var e = t[1],
            n = t[2],
            r = t[3];
          return o("WAWebSlashCommandsReminderTimeTokenData").dateToken(
            Number(e),
            o("WAWebSlashCommandsReminderTimeTokenData").toMonth(n),
            o("WAWebSlashCommandsReminderTimeTokenData").toYear(r),
          );
        },
      },
      {
        pattern: new RegExp(
          String.raw(
            j ||
              (j = babelHelpers.taggedTemplateLiteralLoose(
                ["", "", "s+(d{1,2})", "", "", ""],
                ["", "", "\\s+(\\d{1,2})", "", "", ""],
              )),
            Z,
            se,
            pe,
            _e,
            oe,
          ),
          "giu",
        ),
        build: function (t) {
          var e = t[1],
            n = t[2],
            r = t[3];
          return o("WAWebSlashCommandsReminderTimeTokenData").dateToken(
            Number(n),
            o("WAWebSlashCommandsReminderTimeTokenData").toMonth(e),
            o("WAWebSlashCommandsReminderTimeTokenData").toYear(r),
          );
        },
      },
      {
        pattern: new RegExp(
          String.raw(
            K ||
              (K = babelHelpers.taggedTemplateLiteralLoose(
                ["", "(?:(ons+)(?:thes+)?|thes+)(d{1,2})(?:st|nd|rd|th)", ""],
                [
                  "",
                  "(?:(on\\s+)(?:the\\s+)?|the\\s+)(\\d{1,2})(?:st|nd|rd|th)",
                  "",
                ],
              )),
            Z,
            te,
          ),
          "giu",
        ),
        build: function (t) {
          var e = t[1],
            n = t[2];
          return {
            anchors: e != null,
            bare: !0,
            day: o("WAWebSlashCommandsReminderTimeTokenData").dateOfMonth(
              Number(n),
            ),
          };
        },
      },
      {
        pattern: new RegExp(
          String.raw(
            Q ||
              (Q = babelHelpers.taggedTemplateLiteralLoose(
                ["", "(d{1,2})(?:[:.]([0-5]d))?", "", ""],
                ["", "(\\d{1,2})(?:[:.]([0-5]\\d))?", "", ""],
              )),
            ee,
            ne,
            te,
          ),
          "giu",
        ),
        build: function (t) {
          var e = t[1],
            n = t[2],
            r = t[3];
          return {
            clock: {
              hour: Number(e),
              minute: Number(n != null ? n : 0),
              meridiem: r.toLowerCase() === "p" ? "pm" : "am",
              exact: !0,
            },
          };
        },
      },
      {
        pattern: new RegExp(
          String.raw(
            X ||
              (X = babelHelpers.taggedTemplateLiteralLoose(
                ["", "(d{1,2}):([0-5]d)(?!:d)", "", ""],
                ["", "(\\d{1,2}):([0-5]\\d)(?!:\\d)", "", ""],
              )),
            ee,
            te,
            re,
          ),
          "giu",
        ),
        build: function (t) {
          var e = t[1],
            n = t[2];
          return {
            clock: {
              hour: Number(e),
              minute: Number(n),
              meridiem: null,
              exact: e.startsWith("0"),
            },
          };
        },
      },
      {
        pattern: new RegExp(
          String.raw(
            Y ||
              (Y = babelHelpers.taggedTemplateLiteralLoose(
                [
                  "",
                  "(noon|midday|eod|ends+ofs+(?:thes+)?day|closes+ofs+business)",
                  "",
                ],
                [
                  "",
                  "(noon|midday|eod|end\\s+of\\s+(?:the\\s+)?day|close\\s+of\\s+business)",
                  "",
                ],
              )),
            Z,
            te,
          ),
          "giu",
        ),
        build: function (t) {
          var e = t[1];
          return {
            clock: {
              hour: /^(?:noon|midday)$/i.test(e) ? Ee : ke,
              minute: 0,
              meridiem: null,
              exact: !0,
            },
          };
        },
      },
      {
        pattern: new RegExp(
          String.raw(
            J ||
              (J = babelHelpers.taggedTemplateLiteralLoose(
                [
                  "",
                  "(thiss+|ins+thes+|goods+)?(morning|afternoon|evening|night)",
                  "",
                ],
                [
                  "",
                  "(this\\s+|in\\s+the\\s+|good\\s+)?(morning|afternoon|evening|night)",
                  "",
                ],
              )),
            Z,
            te,
          ),
          "giu",
        ),
        build: function (t) {
          var e = t[1],
            n = t[2];
          return o("WAWebSlashCommandsReminderTimeTokenData").buildPartOfDay(
            e,
            n.toLowerCase(),
          );
        },
      },
    ];
    ((l.REFUSALS = Ie),
      (l.WEEKDAY_PATTERN = Te),
      (l.getWeekdayForm = xe),
      (l.MATCHERS = $e));
  },
  98,
);
