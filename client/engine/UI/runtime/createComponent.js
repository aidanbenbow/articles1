
export function createComponent(type, props = {}) {
  const {
    id = null,
    children = [],
    ...componentProps
  } = props;

  return {
    __uiComponent: true,
    type,
    id,
    props: componentProps,
    children
  };
}
