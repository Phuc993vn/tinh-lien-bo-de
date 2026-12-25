// Hộp thoại / bảng chọn đáy / thông báo nổi của bộ giao diện N2 (tương đương showDialog,
// showModalBottomSheet, SnackBar trong bản Flutter). Dùng ở bất kỳ màn nào:
//   const i = await dialog({ title, body, actions: [{ label: 'Hủy' }, { label: 'Đặt lại', primary: true }] });
//   const close = sheet((close) => <div>…</div>);
//   snack('Đã nhận 5 lá vàng');
import { useEffect, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { registerBack } from '../lib/back';
import { useN2 } from './ds';
import { usePalette } from './palette';

let state = { dialog: null, sheet: null, snack: null, seq: 0 };
const listeners = new Set();
const set = (patch) => {
  state = { ...state, ...(typeof patch === 'function' ? patch(state) : patch) };
  listeners.forEach((l) => l());
};
const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const useOv = (sel) => useSyncExternalStore(subscribe, () => sel(state));

let dialogResolve = null;
/**
 * Hộp thoại giữa màn. `actions` = [{ label, onPress?, style?, textStyle?, primary? }] – bấm một nút thì đóng
 * và Promise trả về chỉ số của nút đó (bấm nền ngoài / nút Back → null).
 * `title`, `body` là ReactNode (tự định kiểu chữ cho đúng từng mẫu).
 */
export function dialog({ title, body, actions = [], dismissible = true, background, style, bodyStyle, actionsStyle, width }) {
  return new Promise((resolve) => {
    dialogResolve = resolve;
    set({ dialog: { id: ++state.seq, title, body, actions, dismissible, background, style, bodyStyle, actionsStyle, width } });
  });
}
const closeDialog = (result) => {
  const r = dialogResolve;
  dialogResolve = null;
  set({ dialog: null });
  r?.(result);
}

/** Hộp thoại xác nhận 2 nút. Trả về true nếu bấm đồng ý. */
export const confirm = ({ title, body, cancelLabel = 'Hủy', okLabel = 'Đồng ý', okTextStyle, cancelTextStyle, ...rest }) =>
  dialog({
    title,
    body,
    actions: [
      { label: cancelLabel, textStyle: cancelTextStyle },
      { label: okLabel, textStyle: okTextStyle },
    ],
    ...rest,
  }).then((i) => i === 1);

/** Bảng chọn trượt từ đáy màn. `content` là ReactNode hoặc hàm (close) => ReactNode. Trả về hàm đóng. */
export function sheet(content, opts = {}) {
  const id = ++state.seq;
  set({ sheet: { id, content, ...opts } });
  return () => set((s) => (s.sheet?.id === id ? { sheet: null } : {}));
}
export const closeSheet = () => set({ sheet: null });

let snackTimer = 0;
/** Thông báo nổi phía trên thanh điều hướng (SnackBar dạng floating). */
export function snack(text, { ms = 4000, ...opts } = {}) {
  set({ snack: { id: ++state.seq, text, ...opts } });
  clearTimeout(snackTimer);
  snackTimer = setTimeout(() => set({ snack: null }), ms);
}

/** Khoảng trống đáy (chiều cao thanh điều hướng) để thông báo nổi không che nút. */
export let snackBottom = 0;
export const setSnackBottom = (v) => {
  snackBottom = v;
};

export function OverlayHost() {
  const n2 = useN2();
  const pal = usePalette();
  const dlg = useOv((s) => s.dialog);
  const sh = useOv((s) => s.sheet);
  const sn = useOv((s) => s.snack);

  // Nút Back của Android: đóng hộp thoại → đóng bảng → bỏ qua thông báo
  useEffect(() => {
    if (!dlg && !sh) return undefined;
    return registerBack(() => {
      if (state.dialog) closeDialog(null);
      else closeSheet();
    });
  }, [dlg, sh]);

  return createPortal(
    <>
      {dlg && (
        <div
          className="n2-anim-fade"
          style={{ position: 'absolute', inset: 0, zIndex: 80, pointerEvents: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40, background: 'rgba(0,0,0,0.32)' }}
          onClick={() => dlg.dismissible && closeDialog(null)}
        >
          <div
            className="n2-anim-dialog"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            style={{ width: '100%', maxWidth: dlg.width ?? 312, maxHeight: '100%', overflowY: 'auto', borderRadius: 18, background: dlg.background || pal.surface, color: pal.textPrimary, padding: 24, boxSizing: 'border-box', boxShadow: '0 24px 48px rgba(0,0,0,0.22)', ...dlg.style }}
          >
            {dlg.title && <div style={{ fontSize: 20, fontWeight: 500, lineHeight: 1.4, marginBottom: 16, ...dlg.titleStyle }}>{dlg.title}</div>}
            {dlg.body && <div style={{ ...dlg.bodyStyle }}>{typeof dlg.body === 'function' ? dlg.body(closeDialog) : dlg.body}</div>}
            {dlg.actions?.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', gap: 8, marginTop: 24, ...dlg.actionsStyle }}>
                {dlg.actions.map((a, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      if (a.onPress) a.onPress();
                      closeDialog(i);
                    }}
                    style={{ height: 40, padding: '0 12px', borderRadius: 20, background: a.background || 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', ...a.style }}
                  >
                    <span style={{ fontSize: 14, fontWeight: 600, color: pal.primary, ...a.textStyle }}>{a.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {sh && (
        <div className="n2-anim-fade" style={{ position: 'absolute', inset: 0, zIndex: 81, pointerEvents: 'auto', background: 'rgba(0,0,0,0.45)' }} onClick={closeSheet}>
          <div
            className="n2-anim-sheet"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            style={{ position: 'absolute', left: 0, right: 0, bottom: 0, maxHeight: '88%', display: 'flex', flexDirection: 'column', background: sh.background || pal.surface, color: pal.textPrimary, borderRadius: `${n2.dx(22)}px ${n2.dx(22)}px 0 0`, overflow: 'hidden', boxShadow: '0 -12px 40px rgba(0,0,0,0.2)', ...sh.style }}
          >
            <div className="n2-scroll" style={{ minHeight: 0, paddingBottom: n2.dx(sh.safeBottom ? 16 : 0) }}>{typeof sh.content === 'function' ? sh.content(closeSheet) : sh.content}</div>
          </div>
        </div>
      )}

      {sn && (
        <div className="n2-anim-sheet" style={{ position: 'absolute', left: 16, right: 16, bottom: (sh || dlg ? 16 : snackBottom + 16), zIndex: 82, pointerEvents: 'none' }}>
          <div style={{ background: sn.bg || pal.primaryDark, color: sn.color || '#FFFFFF', borderRadius: sn.radius ?? 14, padding: '14px 16px', fontSize: sn.fontSize ?? 14, lineHeight: 1.43, fontWeight: sn.weight ?? 400, boxShadow: '0 6px 16px rgba(0,0,0,0.22)', ...sn.style }}>{sn.text}</div>
        </div>
      )}
    </>,
    document.getElementById('app-overlay') || document.body
  );
}
