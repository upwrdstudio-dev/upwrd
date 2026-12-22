export function scrollToTarget(target: HTMLElement | number, opts: { immediate?: boolean } = {}) {
  // 'instant', not 'auto': the page sets scroll-behavior: smooth in CSS,
  // which 'auto' would follow.
  const behavior: ScrollBehavior = opts.immediate ? 'instant' : 'smooth'
  if (typeof target === 'number') window.scrollTo({ top: target, behavior })
  else target.scrollIntoView({ behavior })
}

export function lockScroll(locked: boolean) {
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}
