import { ActionDispatcher } from "../actions/actionDispatcher.js"
import { DragManager } from "../interactions/dragManager.js"
import { UIState } from "../state/UI/uiState.js"


export class InteractionManager {

    constructor(engine) {
        this.engine = engine
        this.id = 'interactionState'
        this.uiState = new UIState(engine)
       
this.actionDispatcher = new ActionDispatcher(engine)
        this.state = {
            view: 'list',
            selectedNodeId: null,
            searchTerm: '',
            focusedNodeId: null,
            keyboardVisible: false,
keyboardLayout: "text",
            playerName: '',
            email: '',
    password: '',
    confirmationCode: '',
    
        }
        this.dragManager = new DragManager(engine)
    }
    contextExports() {
        return {
            getInteractionState: () => this.getInteractionState(),
            getInteractionManager: () => this,
            appendSearchTerm: this.appendSearchTerm.bind(this),
            removeSearchTerm: this.removeSearchTerm.bind(this),
            getUIState: () => this.getUIState(),
            setEmail: this.setEmail.bind(this),
            setPassword: this.setPassword.bind(this),
            setConfirmationCode: this.setConfirmationCode.bind(this),
        }
    }
    getUIState() {
        return this.uiState
    }
    getInteractionState() {
    return this.state;
}
  handleTargetNode(targetNode) {
    if (!targetNode) return
    return this.actionDispatcher.execute(targetNode)
}

setPlayerName(value = '') {
    this.state = {
        ...this.state,
        playerName: value
    };

   
    this.emitLayoutChanged();
}
setEmail(value = '') {
    this.state = { ...this.state, email: value };
    this.emitLayoutChanged();
}

setPassword(value = '') {
    this.state = { ...this.state, password: value };
    this.emitLayoutChanged();
}

setConfirmationCode(value = '') {
    this.state = { ...this.state, confirmationCode: value };
    this.emitLayoutChanged();
}
setInputValue(stateKey, value = '') {
    if (!Object.prototype.hasOwnProperty.call(this.state, stateKey)) {
        return;
    }

    if (stateKey === 'searchTerm') {
        this.setSearchTerm(value);
        return;
    }

    this.state = {
        ...this.state,
        [stateKey]: value
    };

    this.emitLayoutChanged();
}
getFocusedNode() {
    return this.engine.context.getFocusedNode?.() ?? null;
}

appendSearchTerm(char) {
    const searchTerm = this.state.searchTerm + char
        this.state = {
            ...this.state,
            searchTerm
        }
       this.engine.emit(
            'searchChanged',
            searchTerm
        )
    }
    removeSearchTerm() {

    const searchTerm =
        this.state.searchTerm.slice(0, -1)

    this.state = {
        ...this.state,
        searchTerm
    }

    this.engine.emit(
        'searchChanged',
        searchTerm
    )
}
    setSearchTerm(term = '') {

        this.state = {
            ...this.state,
            searchTerm: term
        }

        this.engine.emit(
            'searchChanged',
            term
        )
    }
emitLayoutChanged() {
    this.engine.emit(
        'layoutChanged',
        { layout: this.engine.context.getLayout().layoutNodes }
    )
}

handleDrop(drag, target) {
    if (drag.type === 'dragDropWord'&& target.type === 'dragDropGap') {
        return this.handleTargetNode({
            action: 'dropDragDropWord',
           
            drag,
            target,
        })
    }

    if (drag.type === 'orderingItem') {
        return this.handleTargetNode({
            action: 'reorderOrderingItem',
            sectionId: target.sectionId,
            drag,
            target,
        })
    }
}
get dragState() {
    return this.dragManager.getDragState()
}

startDrag(node, pointer) {
    return this.dragManager.startDrag(node, pointer)
}

updateDrag(pointer) {
    return this.dragManager.updateDrag(pointer)
}

cancelDrag() {
    return this.dragManager.cancelDrag()
}

completeDrop(target) {
    return this.dragManager.completeDrop(target)
}

showKeyboard(layout = "text") {

    this.state = {
        ...this.state,
        keyboardVisible: true,
        keyboardLayout: layout
    };
console.log("CUSTOM KEYBOARD STATE:", this.state.keyboardVisible);
    this.emitLayoutChanged();
}

hideKeyboard() {
    this.state = {
        ...this.state,
        keyboardVisible: false
    };

    this.emitLayoutChanged();
}
}