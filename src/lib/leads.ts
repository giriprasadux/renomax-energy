/**
 * Lead submission. Posts JSON to PUBLIC_LEAD_ENDPOINT when configured
 * (form service / Google Apps Script). Until the provider is chosen,
 * it resolves after a short delay so the flow can be reviewed end to end.
 */
export type Lead = Record<string, string | number | boolean | undefined>;

export function normalisePhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

export async function submitLead(lead: Lead): Promise<boolean> {
  const endpoint = import.meta.env.PUBLIC_LEAD_ENDPOINT as string | undefined;
  const payload = { ...lead, page: location.pathname, submittedAt: new Date().toISOString() };
  if (!endpoint) {
    console.info('[lead preview]', payload);
    await new Promise((r) => setTimeout(r, 700));
    return true;
  }
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function whatsappLink(number: string, text: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

/** Wire one lead form: validation, honeypot, busy state, success and failure. */
export function wireLeadForm(
  form: HTMLFormElement,
  opts: { extra?: () => Lead; onSuccess: (name: string) => void; source: string }
) {
  const started = Date.now();
  // Once an error is showing, clear it as soon as the number becomes valid.
  const liveInput = form.querySelector<HTMLInputElement>('input[name="phone"]');
  liveInput?.addEventListener('input', () => {
    if (liveInput.getAttribute('aria-invalid') !== 'true' || !normalisePhone(liveInput.value)) return;
    liveInput.setAttribute('aria-invalid', 'false');
    const err = form.querySelector<HTMLElement>('[data-error="phone"]');
    if (err) err.hidden = true;
  });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    if (fd.get('website')) return; // honeypot
    if (Date.now() - started < 1500) return; // bot speed

    const phoneInput = form.querySelector<HTMLInputElement>('input[name="phone"]');
    const phoneError = form.querySelector<HTMLElement>('[data-error="phone"]');
    const phone = normalisePhone(String(fd.get('phone') || ''));
    if (phoneInput && phoneError) {
      phoneInput.setAttribute('aria-invalid', phone ? 'false' : 'true');
      phoneError.hidden = !!phone;
    }
    if (!phone) {
      phoneInput?.focus();
      return;
    }

    const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    const label = btn?.innerHTML;
    if (btn) {
      btn.setAttribute('aria-busy', 'true');
      btn.disabled = true;
      btn.textContent = document.documentElement.lang.startsWith('ta') ? 'அனுப்புகிறது…' : 'Sending…';
    }
    const name = String(fd.get('name') || '').trim();
    const ok = await submitLead({
      source: opts.source,
      name,
      phone,
      time: String(fd.get('time') || ''),
      tamil: fd.get('tamil') === 'on',
      ...(opts.extra ? opts.extra() : {}),
    });
    if (btn && label) {
      btn.removeAttribute('aria-busy');
      btn.disabled = false;
      btn.innerHTML = label;
    }
    const failure = form.querySelector<HTMLElement>('[data-error="send"]');
    if (ok) {
      if (failure) failure.hidden = true;
      opts.onSuccess(name);
    } else if (failure) {
      failure.hidden = false;
    }
  });
}
