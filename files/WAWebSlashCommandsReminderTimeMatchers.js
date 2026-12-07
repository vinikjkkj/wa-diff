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
      K = String.raw(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose(
            ["(^|[^p{L}p{N}'\u2019])"],
            ["(^|[^\\p{L}\\p{N}'\\u2019])"],
          )),
      ),
      Q = String.raw(
        s ||
          (s = babelHelpers.taggedTemplateLiteralLoose(
            ["(^|[^p{L}p{N}'\u2019:./])"],
            ["(^|[^\\p{L}\\p{N}'\\u2019:./])"],
          )),
      ),
      X = String.raw(
        u ||
          (u = babelHelpers.taggedTemplateLiteralLoose(
            ["(?![p{L}p{N}])"],
            ["(?![\\p{L}\\p{N}])"],
          )),
      ),
      Y = String.raw(
        c ||
          (c = babelHelpers.taggedTemplateLiteralLoose(
            ["s*([ap]).?s?m.?"],
            ["\\s*([ap])\\.?\\s?m\\.?"],
          )),
      ),
      J = String.raw(
        d ||
          (d = babelHelpers.taggedTemplateLiteralLoose(
            ["(?!s*[ap].?m|s*[ap].?s?m.?(?![p{L}p{N}]))"],
            ["(?!\\s*[ap]\\.?m|\\s*[ap]\\.?\\s?m\\.?(?![\\p{L}\\p{N}]))"],
          )),
      ),
      Z = String.raw(
        m ||
          (m = babelHelpers.taggedTemplateLiteralLoose(
            ["(?![p{L}p{N}:])", ""],
            ["(?![\\p{L}\\p{N}:])", ""],
          )),
        J,
      ),
      ee = "one|two|three|four|five|six|seven|eight|nine|ten",
      te = "fifteen|twenty|thirty|forty|fifty",
      ne = String.raw(
        p ||
          (p = babelHelpers.taggedTemplateLiteralLoose(
            ["(d+|an?|", ")"],
            ["(\\d+|an?|", ")"],
          )),
        ee,
      ),
      re = String.raw(
        _ ||
          (_ = babelHelpers.taggedTemplateLiteralLoose(
            ["(", ").?"],
            ["(", ")\\.?"],
          )),
        o("WAWebSlashCommandsReminderTimeTokenData").MONTHS.join("|"),
      ),
      oe = String.raw(
        f ||
          (f = babelHelpers.taggedTemplateLiteralLoose(
            ["(?:", ").?"],
            ["(?:", ")\\.?"],
          )),
        o("WAWebSlashCommandsReminderTimeTokenData").WEEKDAYS.join("|"),
      ),
      ae = String.raw(
        g ||
          (g = babelHelpers.taggedTemplateLiteralLoose([
            "(?:min(?:ute)?s?|hours?|hrs?|days?|weeks?|months?|years?)",
          ])),
      ),
      ie = String.raw(
        h ||
          (h = babelHelpers.taggedTemplateLiteralLoose([
            "(?:day|week|month|morning|afternoon|evening|night|",
            ")",
          ])),
        oe,
      ),
      le = String.raw(
        y ||
          (y = babelHelpers.taggedTemplateLiteralLoose(
            ["(?:as+)?(?:few|couple)(?:s+of)?"],
            ["(?:a\\s+)?(?:few|couple)(?:\\s+of)?"],
          )),
      ),
      se = String.raw(
        C ||
          (C = babelHelpers.taggedTemplateLiteralLoose(["(?:st|nd|rd|th)?"])),
      ),
      ue = String.raw(
        b ||
          (b = babelHelpers.taggedTemplateLiteralLoose(
            ["(?:,?s+(d{4}))?"],
            ["(?:,?\\s+(\\d{4}))?"],
          )),
      ),
      ce = String.raw(
        v ||
          (v = babelHelpers.taggedTemplateLiteralLoose(
            ["d{1,2}(?::[0-5]d)?(?:", ")?"],
            ["\\d{1,2}(?::[0-5]\\d)?(?:", ")?"],
          )),
        Y,
      ),
      de = String.raw(
        S ||
          (S = babelHelpers.taggedTemplateLiteralLoose(
            ["d{1,2}(?::[0-5]ds*(?:", ")?|", ")"],
            ["\\d{1,2}(?::[0-5]\\d\\s*(?:", ")?|", ")"],
          )),
        Y,
        Y,
      ),
      me = String.raw(
        R ||
          (R = babelHelpers.taggedTemplateLiteralLoose(
            ["s*(?:-|\u2013|\u2014|/|to|till|until|and|or|through)s*"],
            ["\\s*(?:-|\\u2013|\\u2014|\\/|to|till|until|and|or|through)\\s*"],
          )),
      ),
      pe = String.raw(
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
        ee,
        X,
      ),
      _e = 30,
      fe = 7,
      ge = 12,
      he = 17,
      ye = [
        new RegExp(
          String.raw(
            E ||
              (E = babelHelpers.taggedTemplateLiteralLoose(
                [
                  "(?:^s*|[^p{L}p{N}s'\u2019]s*|(?:^|[^p{L}p{N}])p{L}+s+)",
                  "s+d{1,2}",
                  "",
                  "",
                  "",
                ],
                [
                  "(?:^\\s*|[^\\p{L}\\p{N}\\s'\\u2019]\\s*|(?:^|[^\\p{L}\\p{N}])\\p{L}+\\s+)",
                  "\\s+\\d{1,2}",
                  "",
                  "",
                  "",
                ],
              )),
            re,
            se,
            Y,
            X,
          ),
          "iu",
        ),
        new RegExp(
          String.raw(
            k ||
              (k = babelHelpers.taggedTemplateLiteralLoose([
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
            K,
            de,
            me,
            ce,
            ce,
            me,
            de,
            X,
          ),
          "iu",
        ),
        new RegExp(
          String.raw(
            I ||
              (I = babelHelpers.taggedTemplateLiteralLoose(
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
            K,
            pe,
            X,
            X,
            ee,
            te,
          ),
          "iu",
        ),
        new RegExp(
          String.raw(
            T ||
              (T = babelHelpers.taggedTemplateLiteralLoose(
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
            K,
            oe,
            oe,
            oe,
            oe,
            oe,
            o("WAWebSlashCommandsReminderTimeTokenData").WEEKDAYS.join("|"),
            oe,
            oe,
            re,
            re,
            X,
          ),
          "iu",
        ),
        new RegExp(
          String.raw(
            D ||
              (D = babelHelpers.taggedTemplateLiteralLoose(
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
            K,
            ie,
            ne,
            le,
            ae,
            ie,
            ne,
            le,
            ae,
            X,
          ),
          "iu",
        ),
        new RegExp(
          String.raw(
            x ||
              (x = babelHelpers.taggedTemplateLiteralLoose(
                [
                  "",
                  "(?:(?:to|v|ver|version|release|python|node|ios|android|chrome|macos|sdk|api|build|java|php|ruby|swift|xcode|go|rust)s*v?d+.d+(?:.d+)*.?(?!p{N}|s*[ap].?s?m)|",
                  "s+d{1,2}(?:st|nd|rd|th)?s*(?:&|or|and|-|\u2013|to)s*d{1,2}(?:st|nd|rd|th)?(?![p{L}p{N}:]|.d)|d{1,2}(?:st|nd|rd|th)?s+(?:ofs+)?",
                  "s*(?:&|or|and|-|\u2013|to)s*d{1,2}(?:st|nd|rd|th)?(?![p{L}p{N}:]|.d))",
                ],
                [
                  "",
                  "(?:(?:to|v|ver|version|release|python|node|ios|android|chrome|macos|sdk|api|build|java|php|ruby|swift|xcode|go|rust)\\s*v?\\d+\\.\\d+(?:\\.\\d+)*\\.?(?!\\p{N}|\\s*[ap]\\.?\\s?m)|",
                  "\\s+\\d{1,2}(?:st|nd|rd|th)?\\s*(?:&|or|and|-|\\u2013|to)\\s*\\d{1,2}(?:st|nd|rd|th)?(?![\\p{L}\\p{N}:]|\\.\\d)|\\d{1,2}(?:st|nd|rd|th)?\\s+(?:of\\s+)?",
                  "\\s*(?:&|or|and|-|\\u2013|to)\\s*\\d{1,2}(?:st|nd|rd|th)?(?![\\p{L}\\p{N}:]|\\.\\d))",
                ],
              )),
            K,
            re,
            re,
          ),
          "iu",
        ),
      ],
      Ce = new RegExp(
        String.raw(
          $ ||
            ($ = babelHelpers.taggedTemplateLiteralLoose(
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
          K,
          o("WAWebSlashCommandsReminderTimeTokenData").WEEKDAYS.join("|"),
          X,
        ),
        "giu",
      ),
      be = /^(?:mon|wed|sat|sun)$/i;
    function ve(e, t, n) {
      if (n != null || !be.test(t)) return "full";
      var r = e == null ? void 0 : e.trim().toLowerCase(),
        o = r === "this" && t.toLowerCase() === "sun";
      return r == null || o ? "plain" : "bare";
    }
    var Se = [
      {
        pattern: new RegExp(
          String.raw(
            P ||
              (P = babelHelpers.taggedTemplateLiteralLoose(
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
            N || (N = babelHelpers.taggedTemplateLiteralLoose(["", "", ""])),
            K,
            pe,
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
            ? { offsetMinutes: _e }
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
            M ||
              (M = babelHelpers.taggedTemplateLiteralLoose(
                ["", "ins+", "s+(days?|weeks?)", ""],
                ["", "in\\s+", "\\s+(days?|weeks?)", ""],
              )),
            K,
            ne,
            X,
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
                  ? fe
                  : 1),
            },
          };
        },
      },
      {
        pattern: new RegExp(
          String.raw(
            w ||
              (w = babelHelpers.taggedTemplateLiteralLoose(
                ["", "nexts+week", ""],
                ["", "next\\s+week", ""],
              )),
            K,
            X,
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
            A ||
              (A = babelHelpers.taggedTemplateLiteralLoose(
                ["", "(?:thes+)?day[s-]+after[s-]+tomorrow", ""],
                ["", "(?:the\\s+)?day[\\s-]+after[\\s-]+tomorrow", ""],
              )),
            K,
            X,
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
            F ||
              (F = babelHelpers.taggedTemplateLiteralLoose([
                "",
                "(today|tonight|tomorrow|tmrw)",
                "",
              ])),
            K,
            X,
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
            O ||
              (O = babelHelpers.taggedTemplateLiteralLoose(
                [
                  "((?:^|[^p{L}p{N}'\u2019])(?:at|@)s*)(d{1,2})(?:.([0-5]d))?(?![p{L}p{N}:/]|.d)",
                  "",
                ],
                [
                  "((?:^|[^\\p{L}\\p{N}'\\u2019])(?:at|@)\\s*)(\\d{1,2})(?:\\.([0-5]\\d))?(?![\\p{L}\\p{N}:/]|\\.\\d)",
                  "",
                ],
              )),
            J,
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
            B ||
              (B = babelHelpers.taggedTemplateLiteralLoose(
                ["", "(d{4})-(d{1,2})-(d{1,2})", ""],
                ["", "(\\d{4})-(\\d{1,2})-(\\d{1,2})", ""],
              )),
            Q,
            X,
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
            W ||
              (W = babelHelpers.taggedTemplateLiteralLoose(
                ["", "(d{1,2})[/.](d{1,2})(?:[/.](d{2,4})|.)?(?![p{L}p{N}:/])"],
                [
                  "",
                  "(\\d{1,2})[/.](\\d{1,2})(?:[/.](\\d{2,4})|\\.)?(?![\\p{L}\\p{N}:/])",
                ],
              )),
            Q,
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
            q ||
              (q = babelHelpers.taggedTemplateLiteralLoose(
                ["", "(d{1,2})", "s+(?:ofs+)?", "", "", ""],
                ["", "(\\d{1,2})", "\\s+(?:of\\s+)?", "", "", ""],
              )),
            Q,
            se,
            re,
            ue,
            X,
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
            U ||
              (U = babelHelpers.taggedTemplateLiteralLoose(
                ["", "", "s+(d{1,2})", "", "", ""],
                ["", "", "\\s+(\\d{1,2})", "", "", ""],
              )),
            K,
            re,
            se,
            ue,
            Z,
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
            V ||
              (V = babelHelpers.taggedTemplateLiteralLoose(
                ["", "(?:(ons+)(?:thes+)?|thes+)(d{1,2})(?:st|nd|rd|th)", ""],
                [
                  "",
                  "(?:(on\\s+)(?:the\\s+)?|the\\s+)(\\d{1,2})(?:st|nd|rd|th)",
                  "",
                ],
              )),
            K,
            X,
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
            H ||
              (H = babelHelpers.taggedTemplateLiteralLoose(
                ["", "(d{1,2})(?:[:.]([0-5]d))?", "", ""],
                ["", "(\\d{1,2})(?:[:.]([0-5]\\d))?", "", ""],
              )),
            Q,
            Y,
            X,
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
            G ||
              (G = babelHelpers.taggedTemplateLiteralLoose(
                ["", "(d{1,2}):([0-5]d)(?!:d)", "", ""],
                ["", "(\\d{1,2}):([0-5]\\d)(?!:\\d)", "", ""],
              )),
            Q,
            X,
            J,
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
            z ||
              (z = babelHelpers.taggedTemplateLiteralLoose(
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
            K,
            X,
          ),
          "giu",
        ),
        build: function (t) {
          var e = t[1];
          return {
            clock: {
              hour: /^(?:noon|midday)$/i.test(e) ? ge : he,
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
            j ||
              (j = babelHelpers.taggedTemplateLiteralLoose(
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
            K,
            X,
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
    ((l.REFUSALS = ye),
      (l.WEEKDAY_PATTERN = Ce),
      (l.getWeekdayForm = ve),
      (l.MATCHERS = Se));
  },
  98,
);
