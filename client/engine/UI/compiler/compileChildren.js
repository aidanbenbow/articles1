
import { compileComponent } from "./compileComponent.js";

export function compileChildren(children = [], context = {}) {
    
  return children.map(child =>
  
    compileComponent(child, context)
  
  );
}
