import { MobileTextInput } from "../input/mobileTextInput.js"

export class Input {
    constructor(engine) {
        this.engine = engine
        this.id = 'input'
        this.canvas = null
        this.hoveredNodeId = null
        this.pointerState = {
            isDown: false,
            target: null,
            x: 0,
            y: 0,
            startX: 0,
startY: 0,
moved: false,
horizontalScroll: null,
startScrollX: 0,
horizontalScrollActive: false
        }
        this.selectedNode = null
        this.interaction = null
        this.mobileInput = new MobileTextInput(engine)
    }
attach() {
        this.canvas = this.engine.context.canvas
        this.interaction = this.engine.context.getInteractionManager()
        this.mobileInput.attach();

this._onInputFocus = node => {
    console.log("INPUT FOCUS:", node.id, node.keyboardMode);
    if (node.keyboardMode === "custom") {
        this.mobileInput.blur();

        const layout =
            node.inputType === "email" ? "email" :
            node.inputType === "number" ? "numeric" :
            "text";

        this.interaction?.showKeyboard(layout);
    } else {
        this.interaction?.hideKeyboard();
        this.mobileInput.focus(node);
    }
};

this.engine.on('focusInput', this._onInputFocus);
this.engine.on('focusNameInput', this._onInputFocus);
        if (this.canvas) {
            this.canvas.addEventListener('pointerdown', this._onPointerDown)
            this.canvas.addEventListener('pointermove', this._onPointerMove)
            this.canvas.addEventListener('pointerup', this._onPointerUp)
            this.canvas.addEventListener('pointercancel', this._onPointerCancel)
            this.canvas.addEventListener('pointerleave', this._onPointerLeave)
        }
        window.addEventListener('keydown', this._onKeyDown)
    }
    detach() {
        this.mobileInput.detach();

this.engine.off?.('focusInput', this._onInputFocus);
this.engine.off?.('focusNameInput', this._onInputFocus);
        if (this.canvas) {
            this.canvas.removeEventListener('pointerdown', this._onPointerDown)
            this.canvas.removeEventListener('pointermove', this._onPointerMove)
            this.canvas.removeEventListener('pointerup', this._onPointerUp)
            this.canvas.removeEventListener('pointercancel', this._onPointerCancel)
            this.canvas.removeEventListener('pointerleave', this._onPointerLeave)
            this.interaction?.cancelDrag?.()
            window.removeEventListener('keydown', this._onKeyDown)
        }
    }
  _onPointerDown = (event) => {

    const {x,y} = this._normalisePointerEvent(event)

    const layoutNodes = this.engine.context.getLayout()

    const targetNode = this.hitTest(
        layoutNodes,
        x,
        y
    )
if (targetNode?.type === 'button') {
    this.engine.context.getInteractionManager()?.getUIState()?.setPressed(
        targetNode.id,
        true
    )
}
const horizontalScroll = this._findHorizontalScrollAt(
    layoutNodes,
    x,
    y
);
    this.pointerState = {
        isDown: true,
        target: targetNode,
        x,
        y,
        startX: x,
        startY: y,
        moved: false,
        horizontalScroll,
startScrollX: horizontalScroll?.scrollX ?? 0,
horizontalScrollActive: false,
    }
   try{
    this.canvas?.setPointerCapture(event.pointerId)
   } catch(e) {
    console.warn('Failed to set pointer capture', e)
   }
 
}

_onPointerMove = (event) => {

    const {x,y} = this._normalisePointerEvent(event)
  
 // Normal mouse movement: detect hover
    if (!this.pointerState.isDown) {
        this._updateHover(x, y)
        return
    }
    const dx = x - this.pointerState.startX
    const dy = y - this.pointerState.startY

    const horizontalScroll = this.pointerState.horizontalScroll;

if (
    horizontalScroll &&
    (
        this.pointerState.horizontalScrollActive ||
        (
            Math.abs(dx) > 5 &&
            Math.abs(dx) > Math.abs(dy)
        )
    )
) {
    this.pointerState.moved = true;
    this.pointerState.horizontalScrollActive = true;

    const maxScrollX = Math.max(
        0,
        horizontalScroll.contentWidth - horizontalScroll.width
    );

    const nextScrollX = Math.max(
        0,
        Math.min(
            maxScrollX,
            this.pointerState.startScrollX - dx
        )
    );

    if (nextScrollX !== horizontalScroll.scrollX) {
        horizontalScroll.scrollX = nextScrollX;

        this.engine.emit('layoutChanged', {
            layout: this.engine.context.getLayout()
        });
    }

    return;
}

    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
        this.pointerState.moved = true
    }

    const target = this.pointerState.target
if (this.pointerState.moved && !this.interaction.dragState) {
        

        const draggableTypes = ['dragDropWord', 'orderingItem']

        if (draggableTypes.includes(target?.type)) {
       

            this.interaction.startDrag(target, { x, y })
 
        }
    }

if (this.interaction.dragState) {
    this.interaction.updateDrag({ x, y })
}

}
_onPointerLeave = () => {
    if (this.pointerState.isDown) return

    if (this.hoveredNodeId) {
        this.engine.uiState?.setHover(
            this.hoveredNodeId,
            false
        )

        this.hoveredNodeId = null
    }
}
_onPointerUp = async (event) => {

    if (!this.pointerState.isDown) return
const drag = this.interaction?.dragState

const {x,y} = this._normalisePointerEvent(event)
this.pointerState.x = x
this.pointerState.y = y

try {
        if (drag) {
           const dropTarget =
    this.interaction.dragManager.findDropTarget(drag, x, y)

if (dropTarget) {
    await this.interaction.completeDrop(dropTarget)
} else {
    this.interaction.cancelDrag()
}
        } else if (
            !this.pointerState.moved &&
            this.pointerState.target
        ) {
            const target = this.pointerState.target;

if (target.type === "keyboardKey") {
    this._handleKeyboardKey(target);
} else {
    await this.interaction.handleTargetNode(target);
}
        }
    } catch (error) {
        console.error('Pointer action failed:', error)
    } finally {
        try {
            this.canvas?.releasePointerCapture(event.pointerId)
        } catch (e) {
            console.warn('Failed to release pointer capture', e)
        }

        const pressedNode = this.pointerState.target

        if (pressedNode?.type === 'button') {
            this.engine.context
                .getInteractionManager()
                ?.getUIState()
                ?.setPressed(pressedNode.id, false)
        }

        this._resetPointerState()
    }
}
_onPointerCancel = () => {
    console.log('POINTER CANCEL:', this.pointerState)
    const target = this.pointerState.target

    if (target?.type === 'button') {
        this.engine.uiState?.setPressed(
            target.id,
            false
        )
    }
    this.interaction?.cancelDrag?.()
    this._resetPointerState()
}
_resetPointerState(){
    this.pointerState = {
        isDown:false,
        target:null,
        x:0,
        y:0,
        startX:0,
        startY:0,
        moved:false,
        horizontalScroll: null,
startScrollX: 0,
horizontalScrollActive: false
    }
}
_handleKeyboardKey(key) {
    const focusedNode = this.engine.context.getFocusedNode?.();

    if (!focusedNode?.stateKey) return;

    if (key.keyAction === "done") {
        this.engine.context.clearFocusedNode();
        this.interaction.hideKeyboard();
        return;
    }

    const stateKey = focusedNode.stateKey;
    let value = this.interaction.state[stateKey] ?? "";

    if (key.keyAction === "character") {
        value += key.value ?? "";
    } else if (key.keyAction === "space") {
        value += " ";
    } else if (key.keyAction === "backspace") {
        value = value.slice(0, -1);
    } else {
        return;
    }

    focusedNode.value = value;
    focusedNode.text = focusedNode.inputType === "password"
        ? "•".repeat(value.length)
        : value || focusedNode.placeholder;

    this.interaction.setInputValue(stateKey, value);
}
    _onKeyDown = (event) => {
        if (event.target === this.mobileInput.element) return;
        const focusedNode = this.engine.context.getFocusedNode?.();

    if (!focusedNode) return;
const inputTypes = {
        nameInput: {
            setter: value => this.interaction.setPlayerName(value),
            display: value => value
        },
        emailInput: {
            setter: value => this.interaction.setEmail(value),
            display: value => value
        },
        passwordInput: {
            setter: value => this.interaction.setPassword(value),
            display: value => '•'.repeat(value.length)
        },
        confirmationCodeInput: {
            setter: value => this.interaction.setConfirmationCode(value),
            display: value => value
        }
    };

    const config = inputTypes[focusedNode.type];
       if (config) {
        event.preventDefault();

        let value = focusedNode.value ?? '';

        if (event.key === 'Backspace') {
            value = value.slice(0, -1);
        } else if (event.key === 'Enter' || event.key === 'Escape') {
            this.engine.context.clearFocusedNode();
            this.mobileInput.blur();
            return;
        } else if (
            event.key.length === 1 &&
            !event.ctrlKey &&
            !event.metaKey &&
            !event.altKey
        ) {
            value += event.key;
        } else {
            return;
        }

        focusedNode.value = value;
        focusedNode.text = config.display(value);
        config.setter(value);

        return;
    }

    // Existing search keyboard handling
    if (event.key === "Backspace") {
        this.interaction.removeSearchTerm();
    } else if (
        event.key.length === 1 &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey
    ) {
        this.interaction.appendSearchTerm(event.key);
    }
    }

_normalisePointerEvent(event) {
        const rect = this.canvas.getBoundingClientRect()
        const x = event.clientX - rect.left
        const y = event.clientY - rect.top
        return { x, y }
    }
_findHorizontalScrollAt(nodes, x, y) {
    const viewport = this.engine.context.getViewport();
    let found = null;

    let rootNodes;

    if (Array.isArray(nodes)) {
        rootNodes = nodes;
    } else if (nodes instanceof Map) {
        rootNodes = [...nodes.values()];
    } else if (nodes?.layoutNodes instanceof Map) {
        rootNodes = [...nodes.layoutNodes.values()];
    } else if (nodes?.layoutNodes) {
        rootNodes = Array.isArray(nodes.layoutNodes)
            ? nodes.layoutNodes
            : Object.values(nodes.layoutNodes);
    } else {
        rootNodes = [];
    }

    const visit = (node, currentViewport, clip) => {
        if (!node) return;

        const nodeX = node.x - (currentViewport?.x ?? 0);
        const nodeY =
            (node.worldY ?? node.y ?? 0) -
            (currentViewport?.y ?? 0);

        if (
            clip &&
            (
                x < clip.left ||
                x > clip.right ||
                y < clip.top ||
                y > clip.bottom
            )
        ) {
            return;
        }

        let childViewport = currentViewport;
        let childClip = clip;

        if (node.type === "horizontalScroll") {
            const bounds = {
                left: Math.max(nodeX, clip?.left ?? nodeX),
                right: Math.min(
                    nodeX + node.width,
                    clip?.right ?? nodeX + node.width
                ),
                top: Math.max(nodeY, clip?.top ?? nodeY),
                bottom: Math.min(
                    nodeY + node.height,
                    clip?.bottom ?? nodeY + node.height
                )
            };

            if (
                x < bounds.left ||
                x > bounds.right ||
                y < bounds.top ||
                y > bounds.bottom
            ) {
                return;
            }

            found = node;
            childClip = bounds;
            childViewport = {
                ...currentViewport,
                x: (currentViewport?.x ?? 0) + (node.scrollX ?? 0)
            };
        }

        const children = Array.isArray(node.children)
            ? node.children
            : node.children
                ? Object.values(node.children).flat()
                : [];

        for (const child of children) {
            visit(child, childViewport, childClip);
        }
    };

    for (const node of rootNodes) {
        visit(node, viewport, null);
    }

    return found;
}

    hitTest(nodes, x, y) {

    const viewport = this.engine.context.getViewport()
const hitNode = (node, currentViewport = viewport, clip = null) => {

    if(!node) return null
if (
    node.type === "keyboard" &&
    !this.interaction?.getInteractionState()?.keyboardVisible
) {
    return null;
}

     const nodeX = node.x - (currentViewport?.x ?? 0);
        const nodeY =  (node.worldY ?? node.y ?? 0) - (currentViewport?.y ?? 0);

// Ignore anything outside an inherited clipping region.
    if (
        clip &&
        (
            x < clip.left ||
            x > clip.right ||
            y < clip.top ||
            y > clip.bottom
        )
    ) {
        return null;
    }

let childViewport = currentViewport;
    let childClip = clip;
if (node.type === "horizontalScroll") {
        const bounds = {
            left: Math.max(nodeX, clip?.left ?? nodeX),
            right: Math.min(nodeX + node.width, clip?.right ?? nodeX + node.width),
            top: Math.max(nodeY, clip?.top ?? nodeY),
            bottom: Math.min(nodeY + node.height, clip?.bottom ?? nodeY + node.height)
        };
         // Children must only receive hits inside the scroll viewport.
        if (
            x < bounds.left ||
            x > bounds.right ||
            y < bounds.top ||
            y > bounds.bottom
        ) {
            return null;
        }

        childClip = bounds;
        childViewport = {
            ...currentViewport,
            x: (currentViewport?.x ?? 0) + (node.scrollX ?? 0)
        };
    }
        // Children should get first chance to handle the click.
        if (node.children) {
            const children = Array.isArray(node.children)
                ? node.children
                : Object.values(node.children).flat();

            // Reverse order so visually topmost/later children win.
            for (let i = children.length - 1; i >= 0; i--) {
                const hit = hitNode(children[i], childViewport, childClip);

                if (hit) {
                    return hit;
                }
            }
        }

        if (
            node.kind === 'screen' ||
            node.kind === 'header' ||
            node.interactive !== true||
    (node.type === 'button' && node.disabled === true)
        ) {
            return null;
        }

        if (
        x >= nodeX &&
        x <= nodeX + node.width &&
        y >= nodeY &&
        y <= nodeY + node.height
    ) {
        return node;
    }

        return null
    }
       let rootNodes

        if (Array.isArray(nodes)) {
            rootNodes = nodes
        } else if (nodes instanceof Map) {
            rootNodes = [...nodes.values()]
        } else if (nodes?.layoutNodes instanceof Map) {
            rootNodes = [
                ...nodes.layoutNodes.values()
            ]
        } else if (nodes?.layoutNodes) {
            rootNodes = Array.isArray(nodes.layoutNodes)
                ? nodes.layoutNodes
                : Object.values(nodes.layoutNodes)
        } else {
            rootNodes = []
        }

        for (
            let i = rootNodes.length - 1;
            i >= 0;
            i--
        ) {
    

            const hit = hitNode(rootNodes[i], viewport, null);

            if (hit) {
                return hit
            }
        }

        return null

}

    _updateHover(x, y) {
    const nodes = this.engine.context.getLayout()

    const target = this.hitTest(nodes, x, y)

    const uiState = this.engine.context.getInteractionManager()?.getUIState?.()

    if (!uiState) return

    const previousId = this.hoveredNodeId
    const nextId =
        target?.type === 'button'
            ? target.id
            : null

    if (previousId === nextId) return

    if (previousId) {
        uiState.setHover(previousId, false)
    }

    if (nextId) {
        uiState.setHover(nextId, true)
    }

    this.hoveredNodeId = nextId
}
}

function getCanvasColorAtPoint(ctx, x, y) {
    const dpr = window.devicePixelRatio || 1;
    const backingX = Math.round(x * dpr);
    const backingY = Math.round(y * dpr);
    const pixelData = ctx.getImageData(backingX, backingY, 1, 1).data;
    return `rgba(${pixelData[0]}, ${pixelData[1]}, ${pixelData[2]}, ${pixelData[3] / 255})`;
}

function convertColorToHex(color) {
    const rgba = color.match(/\d+/g).map(Number)
    const hex = rgba.slice(0, 3).map(c => c.toString(16).padStart(2, '0')).join('')
    return `#${hex}`
}