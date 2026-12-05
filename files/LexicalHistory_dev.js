__d(
  "LexicalHistory.dev",
  [
    "Lexical",
    "LexicalExtensionGetPeerDependencyFromEditor",
    "LexicalExtensionNamedSignals",
    "LexicalExtensionSignals",
  ],
  function $module_LexicalHistory_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";

    var HISTORY_MERGE = 0;
    var HISTORY_PUSH = 1;
    var DISCARD_HISTORY_CANDIDATE = 2;
    var OTHER = 0;
    var COMPOSING_CHARACTER = 1;
    var INSERT_CHARACTER_AFTER_SELECTION = 2;
    var DELETE_CHARACTER_BEFORE_SELECTION = 3;
    var DELETE_CHARACTER_AFTER_SELECTION = 4;

    function getDirtyNodes(editorState, dirtyLeaves, dirtyElements) {
      var nodeMap = editorState._nodeMap;
      var nodes = [];
      for (var dirtyLeafKey of dirtyLeaves) {
        var dirtyLeaf = nodeMap.get(dirtyLeafKey);
        if (dirtyLeaf !== undefined) {
          nodes.push(dirtyLeaf);
        }
      }
      for (var _ref2 of dirtyElements) {
        var dirtyElementKey = _ref2[0];
        var intentionallyMarkedAsDirty = _ref2[1];
        if (!intentionallyMarkedAsDirty) {
          continue;
        }
        var dirtyElement = nodeMap.get(dirtyElementKey);
        if (
          dirtyElement !== undefined &&
          !require("Lexical").$isRootNode(dirtyElement)
        ) {
          nodes.push(dirtyElement);
        }
      }
      return nodes;
    }
    function getChangeType(
      prevEditorState,
      nextEditorState,
      dirtyLeavesSet,
      dirtyElementsSet,
      isComposing,
    ) {
      if (
        prevEditorState === null ||
        (dirtyLeavesSet.size === 0 &&
          dirtyElementsSet.size === 0 &&
          !isComposing)
      ) {
        return OTHER;
      }
      var nextSelection = nextEditorState._selection;
      var prevSelection = prevEditorState._selection;
      if (isComposing) {
        return COMPOSING_CHARACTER;
      }
      if (
        !require("Lexical").$isRangeSelection(nextSelection) ||
        !require("Lexical").$isRangeSelection(prevSelection) ||
        !prevSelection.isCollapsed() ||
        !nextSelection.isCollapsed()
      ) {
        return OTHER;
      }
      var dirtyNodes = getDirtyNodes(
        nextEditorState,
        dirtyLeavesSet,
        dirtyElementsSet,
      );
      if (dirtyNodes.length === 0) {
        return OTHER;
      }

      if (dirtyNodes.length > 1) {
        var nextNodeMap = nextEditorState._nodeMap;
        var nextAnchorNode = nextNodeMap.get(nextSelection.anchor.key);
        var prevAnchorNode = nextNodeMap.get(prevSelection.anchor.key);
        if (
          nextAnchorNode &&
          prevAnchorNode &&
          !prevEditorState._nodeMap.has(nextAnchorNode.__key) &&
          require("Lexical").$isTextNode(nextAnchorNode) &&
          nextAnchorNode.__text.length === 1 &&
          nextSelection.anchor.offset === 1
        ) {
          return INSERT_CHARACTER_AFTER_SELECTION;
        }
        return OTHER;
      }
      var nextDirtyNode = dirtyNodes[0];
      var prevDirtyNode = prevEditorState._nodeMap.get(nextDirtyNode.__key);
      if (
        !require("Lexical").$isTextNode(prevDirtyNode) ||
        !require("Lexical").$isTextNode(nextDirtyNode) ||
        prevDirtyNode.__mode !== nextDirtyNode.__mode
      ) {
        return OTHER;
      }
      var prevText = prevDirtyNode.__text;
      var nextText = nextDirtyNode.__text;
      if (prevText === nextText) {
        return OTHER;
      }
      var nextAnchor = nextSelection.anchor;
      var prevAnchor = prevSelection.anchor;
      if (nextAnchor.key !== prevAnchor.key || nextAnchor.type !== "text") {
        return OTHER;
      }
      var nextAnchorOffset = nextAnchor.offset;
      var prevAnchorOffset = prevAnchor.offset;
      var textDiff = nextText.length - prevText.length;
      if (textDiff === 1 && prevAnchorOffset === nextAnchorOffset - 1) {
        return INSERT_CHARACTER_AFTER_SELECTION;
      }
      if (textDiff === -1 && prevAnchorOffset === nextAnchorOffset + 1) {
        return DELETE_CHARACTER_BEFORE_SELECTION;
      }
      if (textDiff === -1 && prevAnchorOffset === nextAnchorOffset) {
        return DELETE_CHARACTER_AFTER_SELECTION;
      }
      return OTHER;
    }
    function isTextNodeUnchanged(
      editor,
      key,
      prevEditorState,
      nextEditorState,
    ) {
      var prevNode = prevEditorState._nodeMap.get(key);
      var nextNode = nextEditorState._nodeMap.get(key);
      var prevSelection = prevEditorState._selection;
      var nextSelection = nextEditorState._selection;
      var isDeletingLine =
        require("Lexical").$isRangeSelection(prevSelection) &&
        require("Lexical").$isRangeSelection(nextSelection) &&
        prevSelection.anchor.type === "element" &&
        prevSelection.focus.type === "element" &&
        nextSelection.anchor.type === "text" &&
        nextSelection.focus.type === "text";
      if (
        !isDeletingLine &&
        require("Lexical").$isTextNode(prevNode) &&
        require("Lexical").$isTextNode(nextNode) &&
        prevNode.__parent === nextNode.__parent
      ) {
        return (
          JSON.stringify(
            editor.read(prevEditorState, function () {
              return prevNode.exportJSON();
            }),
          ) ===
          JSON.stringify(
            editor.read(nextEditorState, function () {
              return nextNode.exportJSON();
            }),
          )
        );
      }
      return false;
    }
    function $serializeNode(node) {
      return JSON.stringify([
        node.exportJSON(),
        require("Lexical").$isElementNode(node) ? node.getChildrenKeys() : null,
      ]);
    }
    function areNodesUnchanged(editor, keys, prevEditorState, nextEditorState) {
      var _loop = function _loop() {
          var prevNode = prevEditorState._nodeMap.get(key);
          var nextNode = nextEditorState._nodeMap.get(key);
          if (prevNode === nextNode) {
            return 0;
          }
          if (
            !prevNode ||
            !nextNode ||
            editor.read(prevEditorState, function () {
              return $serializeNode(prevNode);
            }) !==
              editor.read(nextEditorState, function () {
                return $serializeNode(nextNode);
              })
          ) {
            return { v: false };
          }
        },
        _ret;
      for (var key of keys) {
        _ret = _loop();
        if (_ret === 0) continue;
        if (_ret) return _ret.v;
      }
      return true;
    }
    function createMergeActionGetter(editor, delayOrStore, dateNow) {
      var prevChangeTime = dateNow();
      var prevChangeType = OTHER;
      var compositionStartTime = prevChangeTime;
      var compositionStartChangeType = OTHER;
      var compositionStartState = null;

      var compositionDirtyKeys = new Set();
      return function (
        prevEditorState,
        nextEditorState,
        currentHistoryEntry,
        dirtyLeaves,
        dirtyElements,
        tags,
      ) {
        var changeTime = dateNow();
        if (tags.has(require("Lexical").COMPOSITION_START_TAG)) {
          compositionStartTime = prevChangeTime;
          compositionStartChangeType = prevChangeType;
          compositionStartState = prevEditorState;
          compositionDirtyKeys.clear();
        }
        if (compositionStartState !== null) {
          for (var key of dirtyLeaves) {
            compositionDirtyKeys.add(key);
          }
          for (var _key of dirtyElements.keys()) {
            compositionDirtyKeys.add(_key);
          }
        }

        if (tags.has(require("Lexical").HISTORIC_TAG)) {
          prevChangeType = OTHER;
          prevChangeTime = changeTime;
          compositionStartState = null;
          compositionDirtyKeys.clear();
          return DISCARD_HISTORY_CANDIDATE;
        }
        var isCompositionEnd = tags.has(require("Lexical").COMPOSITION_END_TAG);
        if (isCompositionEnd && compositionStartState) {
          prevChangeTime = compositionStartTime;
          prevChangeType = compositionStartChangeType;
          prevEditorState = compositionStartState;
        }

        var changeType =
          tags.has(require("Lexical").PASTE_TAG) ||
          tags.has(require("Lexical").CUT_TAG)
            ? OTHER
            : getChangeType(
                prevEditorState,
                nextEditorState,
                dirtyLeaves,
                dirtyElements,
                editor.isComposing(),
              );
        var isUnchangedComposition = false;
        var mergeAction = (function () {
          var isSameEditor =
            currentHistoryEntry === null ||
            currentHistoryEntry.editor === editor;
          var shouldPushHistory = tags.has(require("Lexical").HISTORY_PUSH_TAG);
          var shouldMergeHistory =
            !shouldPushHistory &&
            isSameEditor &&
            tags.has(require("Lexical").HISTORY_MERGE_TAG);
          if (
            isCompositionEnd &&
            compositionStartState !== null &&
            isSameEditor &&
            !shouldPushHistory &&
            areNodesUnchanged(
              editor,
              compositionDirtyKeys,
              compositionStartState,
              nextEditorState,
            )
          ) {
            isUnchangedComposition = true;
            return HISTORY_MERGE;
          }
          if (shouldMergeHistory) {
            return HISTORY_MERGE;
          }
          if (changeType === COMPOSING_CHARACTER) {
            return DISCARD_HISTORY_CANDIDATE;
          }
          if (prevEditorState === null) {
            return HISTORY_PUSH;
          }
          var selection = nextEditorState._selection;
          var hasDirtyNodes = dirtyLeaves.size > 0 || dirtyElements.size > 0;
          if (!hasDirtyNodes) {
            if (selection !== null) {
              return HISTORY_MERGE;
            }
            return DISCARD_HISTORY_CANDIDATE;
          }
          var delay =
            typeof delayOrStore === "number"
              ? delayOrStore
              : delayOrStore.peek();
          if (
            shouldPushHistory === false &&
            changeType !== OTHER &&
            changeType === prevChangeType &&
            changeTime < prevChangeTime + delay &&
            isSameEditor
          ) {
            return HISTORY_MERGE;
          }

          if (!shouldPushHistory && dirtyLeaves.size === 1) {
            var dirtyLeafKey = Array.from(dirtyLeaves)[0];
            if (
              isTextNodeUnchanged(
                editor,
                dirtyLeafKey,
                prevEditorState,
                nextEditorState,
              )
            ) {
              return HISTORY_MERGE;
            }
          }
          return HISTORY_PUSH;
        })();
        if (isCompositionEnd) {
          compositionStartState = null;
          compositionDirtyKeys.clear();
        }
        if (!isUnchangedComposition) {
          prevChangeTime = changeTime;
          prevChangeType = changeType;
        }
        return mergeAction;
      };
    }

    function getInverseEntry(historyStateEntry, current) {
      if (current !== null && current.editor === historyStateEntry.editor) {
        return current;
      }
      var editor = historyStateEntry.editor;
      var editorState = editor.getEditorState();

      return editorState.isEmpty()
        ? null
        : {
            editor: editor,
            editorState: editorState,
          };
    }

    function getUndoEntry(editor, prevEditorState, current) {
      if (current === null) {
        return null;
      }
      if (current.editor === editor) {
        return babelHelpers["extends"]({}, current);
      }

      return prevEditorState.isEmpty()
        ? null
        : {
            editor: editor,
            editorState: prevEditorState,
          };
    }
    function redo(editor, historyState, onChange) {
      var redoStack = historyState.redoStack;
      var undoStack = historyState.undoStack;
      if (redoStack.length !== 0) {
        var current = historyState.current;
        var historyStateEntry = redoStack.pop();
        if (historyStateEntry) {
          var inverseEntry = getInverseEntry(historyStateEntry, current);
          if (inverseEntry !== null) {
            undoStack.push(inverseEntry);
            editor.dispatchCommand(require("Lexical").CAN_UNDO_COMMAND, true);
          }
        }
        if (redoStack.length === 0) {
          editor.dispatchCommand(require("Lexical").CAN_REDO_COMMAND, false);
        }
        historyState.current = historyStateEntry || null;
        if (onChange) {
          onChange(historyState);
        }
        if (historyStateEntry) {
          historyStateEntry.editor.setEditorState(
            historyStateEntry.editorState,
            {
              tag: require("Lexical").HISTORIC_TAG,
            },
          );
        }
      }
    }
    function undo(editor, historyState, onChange) {
      var redoStack = historyState.redoStack;
      var undoStack = historyState.undoStack;
      var undoStackLength = undoStack.length;
      if (undoStackLength !== 0) {
        var current = historyState.current;
        var historyStateEntry = undoStack.pop();
        if (historyStateEntry) {
          var inverseEntry = getInverseEntry(historyStateEntry, current);
          if (inverseEntry !== null) {
            redoStack.push(inverseEntry);
            editor.dispatchCommand(require("Lexical").CAN_REDO_COMMAND, true);
          }
        }
        if (undoStack.length === 0) {
          editor.dispatchCommand(require("Lexical").CAN_UNDO_COMMAND, false);
        }
        historyState.current = historyStateEntry || null;
        if (onChange) {
          onChange(historyState);
        }
        if (historyStateEntry) {
          historyStateEntry.editor.setEditorState(
            historyStateEntry.editorState,
            {
              tag: require("Lexical").HISTORIC_TAG,
            },
          );
        }
      }
    }
    function clearHistory(historyState, onChange) {
      historyState.undoStack = [];
      historyState.redoStack = [];
      historyState.current = null;
      if (onChange) {
        onChange(historyState);
      }
    }

    function registerHistory(
      editor,
      historyState,
      delay,
      dateNow,
      onHistoryStateChange,
      maxDepth,
    ) {
      if (dateNow === void 0) {
        dateNow = Date.now;
      }
      if (maxDepth === void 0) {
        maxDepth = null;
      }
      var getMergeAction = createMergeActionGetter(editor, delay, dateNow);
      var readMaxDepth = function readMaxDepth() {
        return typeof maxDepth === "number" || maxDepth === null
          ? maxDepth
          : maxDepth.peek();
      };
      var notifyChange = function notifyChange() {
        if (onHistoryStateChange) {
          onHistoryStateChange(historyState);
        }
      };
      var applyChange = function applyChange(_ref3) {
        var editorState = _ref3.editorState,
          prevEditorState = _ref3.prevEditorState,
          dirtyLeaves = _ref3.dirtyLeaves,
          dirtyElements = _ref3.dirtyElements,
          tags = _ref3.tags;
        var current = historyState.current;
        var redoStack = historyState.redoStack;
        var undoStack = historyState.undoStack;
        var currentEditorState = current === null ? null : current.editorState;
        if (current !== null && editorState === currentEditorState) {
          return;
        }
        var mergeAction = getMergeAction(
          prevEditorState,
          editorState,
          current,
          dirtyLeaves,
          dirtyElements,
          tags,
        );
        if (mergeAction === HISTORY_PUSH) {
          if (redoStack.length !== 0) {
            historyState.redoStack = [];
            editor.dispatchCommand(require("Lexical").CAN_REDO_COMMAND, false);
          }
          var undoEntry = getUndoEntry(editor, prevEditorState, current);
          if (undoEntry !== null) {
            undoStack.push(undoEntry);
            var cap = readMaxDepth();
            if (cap !== null && undoStack.length > cap) {
              undoStack.splice(0, undoStack.length - cap);
            }
            editor.dispatchCommand(require("Lexical").CAN_UNDO_COMMAND, true);
          }
        } else if (mergeAction === DISCARD_HISTORY_CANDIDATE) {
          return;
        }

        historyState.current = {
          editor: editor,
          editorState: editorState,
        };
        notifyChange();
      };

      notifyChange();
      return require("Lexical").mergeRegister(
        editor.registerCommand(
          require("Lexical").UNDO_COMMAND,
          function () {
            undo(editor, historyState, onHistoryStateChange);
            return true;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").REDO_COMMAND,
          function () {
            redo(editor, historyState, onHistoryStateChange);
            return true;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").CLEAR_EDITOR_COMMAND,
          function () {
            clearHistory(historyState, onHistoryStateChange);
            return false;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").CLEAR_HISTORY_COMMAND,
          function () {
            clearHistory(historyState, onHistoryStateChange);
            editor.dispatchCommand(require("Lexical").CAN_REDO_COMMAND, false);
            editor.dispatchCommand(require("Lexical").CAN_UNDO_COMMAND, false);
            return true;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerUpdateListener(applyChange),
      );
    }

    function createEmptyHistoryState() {
      return {
        current: null,
        redoStack: [],
        undoStack: [],
      };
    }

    var HistoryExtension = {
      build: function build(
        editor,
        _ref4,

        state,
      ) {
        var delay = _ref4.delay,
          createInitialHistoryState = _ref4.createInitialHistoryState,
          disabled = _ref4.disabled,
          maxDepth = _ref4.maxDepth,
          now = _ref4.now;

        return babelHelpers["extends"](
          {},
          require("LexicalExtensionNamedSignals").namedSignals({
            delay: delay,
            disabled: disabled,
            historyState: createInitialHistoryState(editor),
            maxDepth: maxDepth,
            now: now,
          }),
          state.getInitResult(),
        );
      },
      config: {
        createInitialHistoryState: createEmptyHistoryState,
        delay: 300,
        disabled: typeof window === "undefined",
        maxDepth: null,

        now: function now() {
          return Date.now();
        },
      },
      init: function init() {
        return {
          canRedo: require("LexicalExtensionSignals").signal(false),
          canUndo: require("LexicalExtensionSignals").signal(false),
        };
      },
      name: "@lexical/history/History",
      register: function register(editor, config, state) {
        var _state$getInitResult = state.getInitResult(),
          canUndo = _state$getInitResult.canUndo,
          canRedo = _state$getInitResult.canRedo;
        var stores = state.getOutput();

        var syncFromHistoryState = function syncFromHistoryState(historyState) {
          return require("LexicalExtensionSignals").batch(function () {
            canUndo.value =
              historyState != null && historyState.undoStack.length > 0;
            canRedo.value =
              historyState != null && historyState.redoStack.length > 0;
          });
        };
        return require("LexicalExtensionSignals").effect(function () {
          if (stores.disabled.value) {
            syncFromHistoryState(null);
            return undefined;
          }
          return registerHistory(
            editor,
            stores.historyState.value,
            stores.delay,
            function () {
              return stores.now.peek()();
            },
            syncFromHistoryState,
            stores.maxDepth,
          );
        });
      },
    };
    var HMR_EXTENSION_NAME = "@lexical/extension/HMR";
    function getHistoryPeer(editor) {
      return editor
        ? require("LexicalExtensionGetPeerDependencyFromEditor").getPeerDependencyFromEditor(
            editor,
            HistoryExtension.name,
          )
        : null;
    }

    function hmrRestoreCount(editor) {
      var peer = editor
        ? require("LexicalExtensionGetPeerDependencyFromEditor").getPeerDependencyFromEditor(
            editor,
            HMR_EXTENSION_NAME,
          )
        : undefined;
      return peer ? peer.output.restoreCount.value : 0;
    }

    var SharedHistoryExtension = {
      build: function build(editor, _ref5) {
        var disabled = _ref5.disabled,
          parentEditor = _ref5.parentEditor;
        return require("LexicalExtensionNamedSignals").namedSignals({
          disabled: disabled,
          parentEditor: parentEditor || editor._parentEditor,
        });
      },
      config: {
        disabled: false,
        parentEditor: null,
      },
      dependencies: [
        [
          HistoryExtension,
          {
            disabled: true,
          },
        ],
      ],
      name: "@lexical/history/SharedHistory",
      register: function register(editor, _config, state) {
        return require("LexicalExtensionSignals").effect(function () {
          var _state$getOutput = state.getOutput(),
            disabled = _state$getOutput.disabled,
            parentEditor = _state$getOutput.parentEditor;
          if (!disabled.value) {
            var _state$getDependency = state.getDependency(HistoryExtension),
              output = _state$getDependency.output;

            hmrRestoreCount(editor);
            hmrRestoreCount(parentEditor.value);
            var parentPeer = getHistoryPeer(parentEditor.value);
            if (!parentPeer) {
              return;
            }
            var parentOutput = parentPeer.output;
            require("LexicalExtensionSignals").batch(function () {
              output.delay.value = parentOutput.delay.value;
              output.historyState.value = parentOutput.historyState.value;
              output.now.value = parentOutput.now.value;

              output.maxDepth.value = parentOutput.maxDepth.value;

              output.disabled.value = parentOutput.disabled.value;
            });
          }
        });
      },
    };

    exports.HistoryExtension = HistoryExtension;
    exports.SharedHistoryExtension = SharedHistoryExtension;
    exports.createEmptyHistoryState = createEmptyHistoryState;
    exports.registerHistory = registerHistory;
  },
  null,
);
