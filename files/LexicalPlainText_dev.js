__d(
  "LexicalPlainText.dev",
  [
    "Lexical",
    "LexicalClipboard",
    "LexicalDragon",
    "LexicalExtensionNormalizeInlineElementsExtension",
    "LexicalExtensionNormalizeTripleClickSelectionExtension",
    "LexicalSelection",
    "LexicalUtils",
  ],
  function $module_LexicalPlainText_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";

    function onCopyForPlainText(event, editor) {
      editor.update(function () {
        if (event !== null) {
          var clipboardData = require("LexicalUtils").objectKlassEquals(
            event,
            KeyboardEvent,
          )
            ? null
            : event.clipboardData;
          var selection = require("Lexical").$getSelection();
          if (
            selection !== null &&
            !selection.isCollapsed() &&
            clipboardData != null
          ) {
            event.preventDefault();
            var htmlString =
              require("LexicalClipboard").$getHtmlContent(editor);
            if (htmlString !== null) {
              clipboardData.setData("text/html", htmlString);
            }
            clipboardData.setData("text/plain", selection.getTextContent());
          }
        }
      });
    }
    function onPasteForPlainText(event, editor) {
      event.preventDefault();
      editor.update(
        function () {
          var selection = require("Lexical").$getSelection();
          var clipboardData = require("LexicalUtils").objectKlassEquals(
            event,
            ClipboardEvent,
          )
            ? event.clipboardData
            : null;
          if (
            clipboardData != null &&
            require("Lexical").$isRangeSelection(selection)
          ) {
            require("LexicalClipboard").$insertDataTransferForPlainText(
              clipboardData,
              selection,
            );
          }
        },
        {
          tag: require("Lexical").PASTE_TAG,
        },
      );
    }
    function onCutForPlainText(event, editor) {
      onCopyForPlainText(event, editor);
      editor.update(
        function () {
          var selection = require("Lexical").$getSelection();
          if (require("Lexical").$isRangeSelection(selection)) {
            selection.removeText();
          }
        },
        {
          tag: require("Lexical").CUT_TAG,
        },
      );
    }
    function registerPlainText(editor) {
      var _require_Lexical;
      var removeListener =
        (_require_Lexical = require("Lexical")).mergeRegister(
          editor.registerCommand(
            _require_Lexical.DELETE_CHARACTER_COMMAND,
            function (isBackward) {
              var selection = require("Lexical").$getSelection();
              if (!require("Lexical").$isRangeSelection(selection)) {
                return false;
              }
              selection.deleteCharacter(isBackward);
              return true;
            },
            _require_Lexical.COMMAND_PRIORITY_EDITOR,
          ),
          editor.registerCommand(
            _require_Lexical.DELETE_WORD_COMMAND,
            function (isBackward) {
              var selection = require("Lexical").$getSelection();
              if (!require("Lexical").$isRangeSelection(selection)) {
                return false;
              }
              selection.deleteWord(isBackward);
              return true;
            },
            _require_Lexical.COMMAND_PRIORITY_EDITOR,
          ),
          editor.registerCommand(
            _require_Lexical.DELETE_LINE_COMMAND,
            function (isBackward) {
              var selection = require("Lexical").$getSelection();
              if (!require("Lexical").$isRangeSelection(selection)) {
                return false;
              }
              selection.deleteLine(isBackward);
              return true;
            },
            _require_Lexical.COMMAND_PRIORITY_EDITOR,
          ),
          editor.registerCommand(
            _require_Lexical.CONTROLLED_TEXT_INSERTION_COMMAND,
            function (eventOrText) {
              var selection = require("Lexical").$getSelection();
              if (!require("Lexical").$isRangeSelection(selection)) {
                return false;
              }
              if (typeof eventOrText === "string") {
                selection.insertText(eventOrText);
              } else {
                var dataTransfer = eventOrText.dataTransfer;
                if (dataTransfer != null) {
                  require("LexicalClipboard").$insertDataTransferForPlainText(
                    dataTransfer,
                    selection,
                  );
                } else {
                  var data = eventOrText.data;
                  if (data) {
                    selection.insertText(data);
                  }
                }
              }
              return true;
            },
            _require_Lexical.COMMAND_PRIORITY_EDITOR,
          ),
          editor.registerCommand(
            _require_Lexical.REMOVE_TEXT_COMMAND,
            function () {
              var selection = require("Lexical").$getSelection();
              if (!require("Lexical").$isRangeSelection(selection)) {
                return false;
              }
              selection.removeText();
              return true;
            },
            _require_Lexical.COMMAND_PRIORITY_EDITOR,
          ),
          editor.registerCommand(
            _require_Lexical.INSERT_LINE_BREAK_COMMAND,
            function (selectStart) {
              var selection = require("Lexical").$getSelection();
              if (!require("Lexical").$isRangeSelection(selection)) {
                return false;
              }
              selection.insertLineBreak(selectStart);
              return true;
            },
            _require_Lexical.COMMAND_PRIORITY_EDITOR,
          ),
          editor.registerCommand(
            _require_Lexical.INSERT_PARAGRAPH_COMMAND,
            function () {
              var selection = require("Lexical").$getSelection();
              if (!require("Lexical").$isRangeSelection(selection)) {
                return false;
              }
              selection.insertLineBreak();
              return true;
            },
            _require_Lexical.COMMAND_PRIORITY_EDITOR,
          ),
          editor.registerCommand(
            _require_Lexical.KEY_ARROW_LEFT_COMMAND,
            function (payload) {
              var selection = require("Lexical").$getSelection();
              if (!require("Lexical").$isRangeSelection(selection)) {
                return false;
              }
              var event = payload;
              var isHoldingShift = event.shiftKey;
              if (
                require("LexicalSelection").$shouldOverrideDefaultCharacterSelection(
                  selection,
                  true,
                )
              ) {
                event.preventDefault();
                require("LexicalSelection").$moveCharacter(
                  selection,
                  isHoldingShift,
                  true,
                );
                return true;
              }
              return false;
            },
            _require_Lexical.COMMAND_PRIORITY_EDITOR,
          ),
          editor.registerCommand(
            _require_Lexical.KEY_ARROW_RIGHT_COMMAND,
            function (payload) {
              var selection = require("Lexical").$getSelection();
              if (!require("Lexical").$isRangeSelection(selection)) {
                return false;
              }
              var event = payload;
              var isHoldingShift = event.shiftKey;
              if (
                require("LexicalSelection").$shouldOverrideDefaultCharacterSelection(
                  selection,
                  false,
                )
              ) {
                event.preventDefault();
                require("LexicalSelection").$moveCharacter(
                  selection,
                  isHoldingShift,
                  false,
                );
                return true;
              }
              return false;
            },
            _require_Lexical.COMMAND_PRIORITY_EDITOR,
          ),
          editor.registerCommand(
            _require_Lexical.KEY_BACKSPACE_COMMAND,
            function (event) {
              var selection = require("Lexical").$getSelection();
              if (!require("Lexical").$isRangeSelection(selection)) {
                return false;
              }

              if (
                require("Lexical").IS_IOS &&
                require("Lexical").CAN_USE_BEFORE_INPUT
              ) {
                return false;
              }
              event.preventDefault();
              return editor.dispatchCommand(
                require("Lexical").DELETE_CHARACTER_COMMAND,
                true,
              );
            },
            _require_Lexical.COMMAND_PRIORITY_EDITOR,
          ),
          editor.registerCommand(
            _require_Lexical.KEY_DELETE_COMMAND,
            function (event) {
              var selection = require("Lexical").$getSelection();
              if (!require("Lexical").$isRangeSelection(selection)) {
                return false;
              }
              event.preventDefault();
              return editor.dispatchCommand(
                require("Lexical").DELETE_CHARACTER_COMMAND,
                false,
              );
            },
            _require_Lexical.COMMAND_PRIORITY_EDITOR,
          ),
          editor.registerCommand(
            _require_Lexical.KEY_ENTER_COMMAND,
            function (event) {
              var selection = require("Lexical").$getSelection();
              if (!require("Lexical").$isRangeSelection(selection)) {
                return false;
              }
              if (event !== null) {
                if (
                  (require("Lexical").IS_IOS ||
                    require("Lexical").IS_SAFARI ||
                    require("Lexical").IS_APPLE_WEBKIT) &&
                  require("Lexical").CAN_USE_BEFORE_INPUT
                ) {
                  return false;
                }
                event.preventDefault();
              }
              return editor.dispatchCommand(
                require("Lexical").INSERT_LINE_BREAK_COMMAND,
                false,
              );
            },
            _require_Lexical.COMMAND_PRIORITY_EDITOR,
          ),
          editor.registerCommand(
            _require_Lexical.SELECT_ALL_COMMAND,
            function () {
              var selection = require("Lexical").$getSelection();
              require("Lexical").$selectAll(
                require("Lexical").$isRangeSelection(selection) &&
                  require("Lexical").$getSlotFrame(
                    selection.anchor.getNode(),
                  ) !== null
                  ? selection
                  : null,
              );
              return true;
            },
            _require_Lexical.COMMAND_PRIORITY_EDITOR,
          ),
          editor.registerCommand(
            _require_Lexical.COPY_COMMAND,
            function (event) {
              var selection = require("Lexical").$getSelection();
              if (
                !require("Lexical").$isRangeSelection(selection) ||
                require("Lexical").$isEventFromEmbeddedInput(event)
              ) {
                return false;
              }
              onCopyForPlainText(event, editor);
              return true;
            },
            _require_Lexical.COMMAND_PRIORITY_EDITOR,
          ),
          editor.registerCommand(
            _require_Lexical.CUT_COMMAND,
            function (event) {
              var selection = require("Lexical").$getSelection();
              if (
                !require("Lexical").$isRangeSelection(selection) ||
                require("Lexical").$isEventFromEmbeddedInput(event)
              ) {
                return false;
              }
              onCutForPlainText(event, editor);
              return true;
            },
            _require_Lexical.COMMAND_PRIORITY_EDITOR,
          ),
          editor.registerCommand(
            _require_Lexical.PASTE_COMMAND,
            function (event) {
              var selection = require("Lexical").$getSelection();
              if (
                !require("Lexical").$isRangeSelection(selection) ||
                require("Lexical").$isEventFromEmbeddedInput(event)
              ) {
                return false;
              }
              onPasteForPlainText(event, editor);
              return true;
            },
            _require_Lexical.COMMAND_PRIORITY_EDITOR,
          ),
          editor.registerCommand(
            _require_Lexical.DROP_COMMAND,
            function (event) {
              return require("LexicalClipboard").$handlePlainTextDrop(
                event,
                editor,
              );
            },
            _require_Lexical.COMMAND_PRIORITY_EDITOR,
          ),
          editor.registerCommand(
            _require_Lexical.DRAGSTART_COMMAND,
            function (event) {
              var selection = require("Lexical").$getSelection();
              if (!require("Lexical").$isRangeSelection(selection)) {
                return false;
              }

              if (!selection.isCollapsed() && event.dataTransfer !== null) {
                require("LexicalClipboard").$writeDragSourceToDataTransfer(
                  event.dataTransfer,
                  editor,
                );
              }
              return true;
            },
            _require_Lexical.COMMAND_PRIORITY_EDITOR,
          ),
        );
      return removeListener;
    }

    var PlainTextExtension = {
      conflictsWith: ["LexicalRichText"],
      dependencies: [
        require("LexicalDragon").DragonExtension,
        require("LexicalExtensionNormalizeInlineElementsExtension")
          .NormalizeInlineElementsExtension,
        require("LexicalExtensionNormalizeTripleClickSelectionExtension")
          .NormalizeTripleClickSelectionExtension,
      ],
      name: "LexicalPlainText",
      register: registerPlainText,
    };

    exports.PlainTextExtension = PlainTextExtension;
    exports.registerPlainText = registerPlainText;
  },
  null,
);
