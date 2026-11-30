import { useEffect, useRef, type RefObject } from "react";

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    el => el.offsetParent !== null || el === document.activeElement
  );
}

export interface UseModalFocusTrapOptions {
  /** 弹窗是否打开 */
  isOpen: boolean;
  /** 弹窗容器 ref（通常为 role="dialog" 的元素） */
  containerRef: RefObject<HTMLElement | null>;
  /** 可选：打开时优先聚焦的元素 ref；不传则聚焦弹窗内第一个可聚焦元素 */
  initialFocusRef?: RefObject<HTMLElement | null>;
}

/**
 * 弹窗焦点陷阱 Hook：
 * 1. 打开时记录触发前的 document.activeElement
 * 2. 将焦点移入弹窗内的初始焦点元素或首个可聚焦元素
 * 3. 拦截 Tab / Shift+Tab，使焦点在弹窗内循环
 * 4. 关闭或卸载时恢复焦点至原触发元素
 */
export function useModalFocusTrap({
  isOpen,
  containerRef,
  initialFocusRef,
}: UseModalFocusTrapOptions): void {
  const previousActiveRef = useRef<HTMLElement | null>(null);

  // 1. 打开时保存并聚焦，关闭时恢复焦点
  useEffect(() => {
    if (!isOpen) return;

    previousActiveRef.current = document.activeElement as HTMLElement | null;

    const rafId = requestAnimationFrame(() => {
      const container = containerRef.current;
      if (!container) return;

      const preferred = initialFocusRef?.current;
      if (preferred && container.contains(preferred)) {
        preferred.focus({ preventScroll: true });
        return;
      }

      const focusable = getFocusableElements(container);
      if (focusable.length > 0) {
        focusable[0].focus({ preventScroll: true });
      } else {
        if (!container.hasAttribute("tabindex")) {
          container.setAttribute("tabindex", "-1");
        }
        container.focus({ preventScroll: true });
      }
    });

    return () => {
      cancelAnimationFrame(rafId);
      const prev = previousActiveRef.current;
      previousActiveRef.current = null;
      if (prev && prev.isConnected && typeof prev.focus === "function") {
        prev.focus({ preventScroll: true });
      }
    };
  }, [isOpen, containerRef, initialFocusRef]);

  // 2. 拦截 Tab / Shift+Tab 在弹窗内循环
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const container = containerRef.current;
      if (!container) return;

      const focusable = getFocusableElements(container);
      if (focusable.length === 0) {
        e.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (e.shiftKey) {
        if (active === first || !active || !container.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (active === last || !active || !container.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [isOpen, containerRef]);
}
