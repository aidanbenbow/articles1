import { compileLayout } from "../general/compileLayout.js"

export class BaseScreenLayout {

    constructor(engine, layout, owner) {
        this.engine = engine
        this.layout = layout
        this.owner = owner
    }

    clear() {
        for (const [id, node] of this.layout.layoutNodes) {
             
            if (node.owner === this.owner) {
                this.layout.layoutNodes.delete(id)
            }
        }
    }

    compile(config, context) {
        this.clear()
console.log('compiling layout for', this.owner, 'with config', context)
      const result =  compileLayout(config, {
            ...context,
            // layout: this.layout,
            // engine: this.engine,
            owner: this.owner
        })
        console.log('compile result', result)
 for (const node of result.nodes) {
        this.layout.layoutNodes.set(node.id, node)
    }
        this.layout.computeScrollBounds(
            this.layout.layoutNodes
        )
    }
}