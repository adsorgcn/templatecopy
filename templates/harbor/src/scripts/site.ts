// Client-side progressive enhancements for Harbor:
// 1. Mobile navigation disclosure
// 2. Four-Season Daylight Dial & Headland Floorplan Room Picker
// 3. Direct Reservation & Gift Voucher Desk calculator + accessible form states

type SeasonId = 'spring' | 'summer' | 'autumn' | 'winter';

interface RoomItem {
  slug: string;
  title: string;
  roomNumber: string;
  wing: string;
  areaSqm: number;
  bed: string;
  occupancy: string;
  aspect: string;
  dogsWelcome: boolean;
  highlightPerk: string;
  rates: Record<SeasonId, number>;
}

interface SeasonItem {
  id: SeasonId;
  name: string;
  months: string;
  daylight: string;
  seaTemp: string;
  highTide: string;
  note: string;
}

const SEASON_PALETTE: Record<
  SeasonId,
  { sky: string; sea: string; arc: string; sunX: number; sunY: number; saunaGlow: string }
> = {
  spring: {
    sky: '#E7EEEC',
    sea: '#C5D6D8',
    arc: 'M 46 96 Q 370 16 694 94',
    sunX: 256,
    sunY: 50,
    saunaGlow: '0.16',
  },
  summer: {
    sky: '#F4EFE2',
    sea: '#C2D6DF',
    arc: 'M 32 102 Q 370 -14 708 102',
    sunX: 370,
    sunY: 26,
    saunaGlow: '0.08',
  },
  autumn: {
    sky: '#EAE3D5',
    sea: '#C7D2D6',
    arc: 'M 52 98 Q 370 28 692 94',
    sunX: 472,
    sunY: 62,
    saunaGlow: '0.26',
  },
  winter: {
    sky: '#E1E6EC',
    sea: '#B2C1CA',
    arc: 'M 88 102 Q 370 62 652 102',
    sunX: 542,
    sunY: 84,
    saunaGlow: '0.5',
  },
};

function formatMoney(amount: number, locale = 'en-US', currency = 'USD'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

// ── 1. Mobile Navigation Disclosure ─────────────────────────────────────────
function initMobileNav() {
  const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
  const panel = document.querySelector<HTMLElement>('[data-nav-panel]');
  if (!toggle || !panel) return;

  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
  };

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
}

// ── 2. Four-Season Daylight Dial & Headland Floorplan Picker ────────────────
function initHeadlandPickers() {
  const pickers = document.querySelectorAll<HTMLElement>('[data-headland-picker]');
  if (!pickers.length) return;

  const params = new URLSearchParams(window.location.search);

  pickers.forEach((root) => {
    const rooms: RoomItem[] = JSON.parse(root.dataset.rooms || '[]');
    const seasons: SeasonItem[] = JSON.parse(root.dataset.seasons || '[]');
    if (!rooms.length || !seasons.length) return;

    const portalPct = Number(root.dataset.portalPct || 18);
    const directPerk = root.dataset.directPerk || 'private wood-fired sauna slot included';
    const currency = root.dataset.currency || 'USD';
    const locale = root.dataset.locale || 'en-US';

    const qRoom = params.get('room');
    const qSeason = params.get('season') as SeasonId | null;
    const qNights = Number(params.get('nights'));

    let activeRoom =
      rooms.find((r) => r.slug === qRoom)?.slug ||
      root.dataset.defaultRoom ||
      rooms[0].slug;
    let activeSeason: SeasonId =
      seasons.find((s) => s.id === qSeason)?.id ||
      (root.dataset.defaultSeason as SeasonId) ||
      'autumn';
    let nights =
      Number.isFinite(qNights) && qNights >= 1 && qNights <= 7
        ? Math.round(qNights)
        : Number(root.dataset.defaultNights || 3);

    const seasonBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-season-btn]'));
    const roomPins = Array.from(root.querySelectorAll<SVGGElement>('[data-room-pin]'));
    const roomPills = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-room-pill]'));
    const snippets = Array.from(root.querySelectorAll<HTMLElement>('[data-plan-snippet]'));
    const stepBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-nights-step]'));

    const elSky = root.querySelector<SVGRectElement>('[data-sky-fill]');
    const elSea = root.querySelector<SVGPathElement>('[data-sea-fill]');
    const elArc = root.querySelector<SVGPathElement>('[data-sun-arc]');
    const elSun = root.querySelector<SVGGElement>('[data-sun-disc]');
    const elGlow = root.querySelector<SVGCircleElement>('[data-sauna-glow]');

    const elTelemetry = root.querySelector<HTMLElement>('[data-season-telemetry]');
    const elSeasonLabel = root.querySelector<HTMLElement>('[data-season-label]');
    const elSeasonNote = root.querySelector<HTMLElement>('[data-season-note]');
    const elNightsVal = root.querySelector<HTMLElement>('[data-nights-val]');
    const elNightsWord = root.querySelector<HTMLElement>('[data-nights-word]');
    const elNightsBadge = root.querySelector<HTMLElement>('[data-nights-badge]');

    const elRoomMeta = root.querySelector<HTMLElement>('[data-room-meta]');
    const elRoomTitle = root.querySelector<HTMLElement>('[data-room-title]');
    const elRoomNightly = root.querySelector<HTMLElement>('[data-room-nightly]');
    const elRoomArea = root.querySelector<HTMLElement>('[data-room-area]');
    const elRoomBed = root.querySelector<HTMLElement>('[data-room-bed]');
    const elRoomPerk = root.querySelector<HTMLElement>('[data-room-perk]');
    const elHeadline = root.querySelector<HTMLElement>('[data-direct-headline]');
    const elPortal = root.querySelector<HTMLElement>('[data-portal-price]');
    const elSavings = root.querySelector<HTMLElement>('[data-direct-savings]');
    const elReserve = root.querySelector<HTMLAnchorElement>('[data-reserve-link]');
    const elDetail = root.querySelector<HTMLAnchorElement>('[data-detail-link]');
    const elLive = root.querySelector<HTMLElement>('[data-picker-live]');

    const render = (announce = false) => {
      const room = rooms.find((r) => r.slug === activeRoom) || rooms[0];
      const season = seasons.find((s) => s.id === activeSeason) || seasons[0];
      const pal = SEASON_PALETTE[season.id] || SEASON_PALETTE.autumn;

      // Update season buttons & headland atmosphere
      seasonBtns.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.seasonBtn === season.id));
      });

      if (elSky) elSky.setAttribute('fill', pal.sky);
      if (elSea) elSea.setAttribute('fill', pal.sea);
      if (elArc) elArc.setAttribute('d', pal.arc);
      if (elSun) elSun.setAttribute('transform', `translate(${pal.sunX}, ${pal.sunY})`);
      if (elGlow) elGlow.setAttribute('fill-opacity', pal.saunaGlow);

      if (elTelemetry) {
        elTelemetry.textContent = `Daylight ${season.daylight} · Sea ${season.seaTemp} · High water ${season.highTide}`;
      }
      if (elSeasonLabel) elSeasonLabel.textContent = `${season.name} · ${season.months}`;
      if (elSeasonNote) elSeasonNote.textContent = season.note;

      // Update stay nights controls
      const nightWord = nights === 1 ? 'night' : 'nights';
      if (elNightsVal) elNightsVal.textContent = String(nights);
      if (elNightsWord) elNightsWord.textContent = nightWord;
      if (elNightsBadge) elNightsBadge.textContent = `${nights}n`;
      stepBtns.forEach((btn) => {
        const delta = Number(btn.dataset.nightsStep);
        btn.disabled = (delta < 0 && nights <= 1) || (delta > 0 && nights >= 7);
      });

      // Update SVG room footprints & quick room pills
      roomPins.forEach((pin) => {
        const sel = pin.dataset.roomPin === room.slug;
        pin.dataset.active = String(sel);
        pin.setAttribute('aria-pressed', String(sel));
        const ring = pin.querySelector<SVGRectElement>('.pin-ring');
        if (ring) ring.setAttribute('opacity', sel ? '1' : '0');
      });

      roomPills.forEach((pill) => {
        const sel = pill.dataset.roomPill === room.slug;
        pill.setAttribute('aria-pressed', String(sel));
        pill.classList.toggle('border-beacon', sel);
        pill.classList.toggle('bg-sand', sel);
        pill.classList.toggle('font-semibold', sel);
        pill.classList.toggle('text-slate', sel);
        pill.classList.toggle('border-rail', !sel);
        pill.classList.toggle('bg-chalk', !sel);
        pill.classList.toggle('text-pebble', !sel);
      });

      // Swap dimensioned floorplan snippet
      snippets.forEach((snip) => {
        snip.hidden = snip.dataset.planSnippet !== room.slug;
      });

      // Compute seasonal direct total vs 18% portal price
      const nightly = room.rates[season.id];
      const directTotal = nightly * nights;
      const portalPrice = Math.round(directTotal * (1 + portalPct / 100));
      const saved = portalPrice - directTotal;

      const fmtNightly = formatMoney(nightly, locale, currency);
      const fmtDirect = formatMoney(directTotal, locale, currency);
      const fmtPortal = formatMoney(portalPrice, locale, currency);
      const fmtSaved = formatMoney(saved, locale, currency);

      if (elRoomMeta) elRoomMeta.textContent = `${room.roomNumber} · ${room.wing}`;
      if (elRoomTitle) elRoomTitle.textContent = room.title;
      if (elRoomNightly) elRoomNightly.textContent = fmtNightly;
      if (elRoomArea) elRoomArea.textContent = `${room.areaSqm} m² · ${room.occupancy}`;
      if (elRoomBed) elRoomBed.textContent = room.bed;
      if (elRoomPerk) elRoomPerk.textContent = room.highlightPerk;

      if (elHeadline) {
        elHeadline.textContent = `${nights} ${nightWord} in ${room.title} · ${fmtDirect} direct`;
      }
      if (elPortal) {
        elPortal.textContent = `${fmtPortal} portals`;
      }
      if (elSavings) {
        elSavings.innerHTML = '';
        const s1 = document.createTextNode('Saves ');
        const strong = document.createElement('strong');
        strong.className = 'font-semibold text-beacon';
        strong.textContent = fmtSaved;
        const s2 = document.createTextNode(
          ` vs third-party booking portals (${portalPct}% commission) + ${directPerk}.`,
        );
        elSavings.append(s1, strong, s2);
      }

      if (elReserve) {
        elReserve.href = `/book/?room=${encodeURIComponent(room.slug)}&season=${encodeURIComponent(season.id)}&nights=${nights}`;
      }
      if (elDetail) {
        elDetail.href = `/rooms/${encodeURIComponent(room.slug)}/`;
      }

      // Also sync static tariff table season highlights on /rooms/ if present
      document.querySelectorAll<HTMLElement>('[data-tariff-season]').forEach((cell) => {
        const match = cell.dataset.tariffSeason === season.id;
        cell.classList.toggle('bg-sand/70', match);
        cell.classList.toggle('font-semibold', match);
      });

      if (announce && elLive) {
        elLive.textContent = `${room.title}, ${season.name}: ${nights} ${nightWord} at ${fmtNightly} per night, ${fmtDirect} direct, saving ${fmtSaved} compared with booking portals.`;
      }
    };

    seasonBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        activeSeason = (btn.dataset.seasonBtn as SeasonId) || 'autumn';
        render(true);
      });
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const next =
            (idx + (e.key === 'ArrowRight' ? 1 : -1) + seasonBtns.length) % seasonBtns.length;
          seasonBtns[next].focus();
          activeSeason = (seasonBtns[next].dataset.seasonBtn as SeasonId) || 'autumn';
          render(true);
        }
      });
    });

    stepBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const delta = Number(btn.dataset.nightsStep || 0);
        nights = Math.min(7, Math.max(1, nights + delta));
        render(true);
      });
    });

    const selectRoom = (slug: string | undefined) => {
      if (!slug) return;
      activeRoom = slug;
      render(true);
    };

    roomPins.forEach((pin, idx) => {
      pin.addEventListener('click', () => selectRoom(pin.dataset.roomPin));
      pin.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectRoom(pin.dataset.roomPin);
        } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          const next = (idx + 1) % roomPins.length;
          roomPins[next].focus();
          selectRoom(roomPins[next].dataset.roomPin);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          const prev = (idx - 1 + roomPins.length) % roomPins.length;
          roomPins[prev].focus();
          selectRoom(roomPins[prev].dataset.roomPin);
        }
      });
    });

    roomPills.forEach((pill) => {
      pill.addEventListener('click', () => selectRoom(pill.dataset.roomPill));
    });

    render(false);
  });
}

// ── 3. Accessible Form Validation (:user-invalid synced) ────────────────────
function initAccessibleForms() {
  const controls = document.querySelectorAll<
    HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
  >('form input, form select, form textarea');
  if (!controls.length) return;

  const linkError = (el: HTMLElement, shown: boolean) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const current = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) current.push(errorId);
    if (current.length) el.setAttribute('aria-describedby', current.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const syncField = (target: EventTarget | null, forceCheck = false) => {
    if (
      !(
        target instanceof HTMLInputElement ||
        target instanceof HTMLSelectElement ||
        target instanceof HTMLTextAreaElement
      )
    )
      return;
    const userInvalid =
      (CSS.supports('selector(:user-invalid)') && target.matches(':user-invalid')) ||
      (forceCheck && !target.validity.valid);
    target.classList.toggle('is-invalid', userInvalid);
    target.setAttribute('aria-invalid', userInvalid ? 'true' : 'false');
    linkError(target, userInvalid);
  };

  controls.forEach((el) => {
    el.setAttribute('aria-invalid', 'false');
  });

  document.addEventListener('blur', (e) => syncField(e.target), true);
  document.addEventListener('change', (e) => syncField(e.target), true);
  document.addEventListener('input', (e) => syncField(e.target));
  document.addEventListener('invalid', (e) => syncField(e.target, true), true);
}

// ── 4. Direct Booking & Gift Voucher Desk (/book/) + Contact (/contact/) ────
function initBookingDesk() {
  const desk = document.querySelector<HTMLElement>('[data-booking-desk]');
  if (!desk) return;

  const rooms: RoomItem[] = JSON.parse(desk.dataset.rooms || '[]');
  const vouchers: Array<{ id: string; title: string; amount: number; code: string; link: string }> =
    JSON.parse(desk.dataset.vouchers || '[]');
  const offers: Array<{
    id: string;
    title: string;
    room: string;
    season: SeasonId;
    nights: number;
    packagePrice: number;
  }> = JSON.parse(desk.dataset.offers || '[]');

  const portalPct = Number(desk.dataset.portalPct || 18);
  const currency = desk.dataset.currency || 'USD';
  const locale = desk.dataset.locale || 'en-US';
  const bookingUrl = desk.dataset.bookingUrl || '';

  const roomSelect = desk.querySelector<HTMLSelectElement>('#book-room');
  const seasonSelect = desk.querySelector<HTMLSelectElement>('#book-season');
  const nightsInput = desk.querySelector<HTMLInputElement>('#book-nights');
  const guestsSelect = desk.querySelector<HTMLSelectElement>('#book-guests');
  const supperCheck = desk.querySelector<HTMLInputElement>('#book-supper');
  const dogCheck = desk.querySelector<HTMLInputElement>('#book-dog');
  const notesField = desk.querySelector<HTMLTextAreaElement>('#book-notes');

  const sumRoomLine = desk.querySelector<HTMLElement>('[data-sum-room]');
  const sumRoomPrice = desk.querySelector<HTMLElement>('[data-sum-room-price]');
  const sumExtrasRow = desk.querySelector<HTMLElement>('[data-sum-extras-row]');
  const sumExtrasLabel = desk.querySelector<HTMLElement>('[data-sum-extras-label]');
  const sumExtrasPrice = desk.querySelector<HTMLElement>('[data-sum-extras-price]');
  const sumTotal = desk.querySelector<HTMLElement>('[data-sum-total]');
  const sumPortal = desk.querySelector<HTMLElement>('[data-sum-portal]');
  const sumSaved = desk.querySelector<HTMLElement>('[data-sum-saved]');
  const dogHint = desk.querySelector<HTMLElement>('[data-dog-hint]');
  const externalCheckout = desk.querySelector<HTMLAnchorElement>('[data-external-checkout]');

  const voucherSelect = desk.querySelector<HTMLSelectElement>('#voucher-id');
  const voucherPayLink = desk.querySelector<HTMLAnchorElement>('[data-voucher-pay-link]');
  const voucherAmountOut = desk.querySelector<HTMLElement>('[data-voucher-amount]');

  const params = new URLSearchParams(window.location.search);
  const qOffer = params.get('offer');
  const qRoom = params.get('room');
  const qSeason = params.get('season') as SeasonId | null;
  const qNights = Number(params.get('nights'));
  const qVoucher = params.get('voucher');

  if (qOffer) {
    const foundOffer = offers.find((o) => o.id === qOffer);
    if (foundOffer) {
      if (roomSelect) roomSelect.value = foundOffer.room;
      if (seasonSelect) seasonSelect.value = foundOffer.season;
      if (nightsInput) nightsInput.value = String(foundOffer.nights);
      if (notesField && !notesField.value) {
        notesField.value = `Seasonal package request: ${foundOffer.title} (${formatMoney(foundOffer.packagePrice, locale, currency)} direct package).`;
      }
    }
  } else {
    if (qRoom && roomSelect && rooms.some((r) => r.slug === qRoom)) roomSelect.value = qRoom;
    if (qSeason && seasonSelect) seasonSelect.value = qSeason;
    if (Number.isFinite(qNights) && qNights >= 1 && qNights <= 14 && nightsInput) {
      nightsInput.value = String(Math.round(qNights));
    }
  }

  if (qVoucher && voucherSelect && vouchers.some((v) => v.id === qVoucher)) {
    voucherSelect.value = qVoucher;
    const voucherSection = document.getElementById('voucher-desk');
    if (voucherSection) {
      requestAnimationFrame(() => voucherSection.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    }
  }

  const updateStaySummary = () => {
    const room = rooms.find((r) => r.slug === roomSelect?.value) || rooms[0];
    if (!room) return;
    const season = ((seasonSelect?.value as SeasonId) || 'autumn') as SeasonId;
    const nights = Math.min(14, Math.max(1, Number(nightsInput?.value || 3)));
    const guests = Math.max(1, Number(guestsSelect?.value || 2));

    const nightly = room.rates[season] ?? room.rates.autumn;
    const roomSubtotal = nightly * nights;

    let extras = 0;
    const extraLabels: string[] = [];
    if (supperCheck?.checked) {
      extras += 68 * guests;
      extraLabels.push(`Arrival supper (${guests})`);
    }
    if (dogCheck?.checked) {
      extras += 25;
      extraLabels.push('Dog stay fee');
    }

    const total = roomSubtotal + extras;
    const portalRoom = Math.round(roomSubtotal * (1 + portalPct / 100)) + extras;
    const saved = portalRoom - total;

    if (sumRoomLine) {
      sumRoomLine.textContent = `${room.title} · ${nights} ${nights === 1 ? 'night' : 'nights'} × ${formatMoney(nightly, locale, currency)}`;
    }
    if (sumRoomPrice) sumRoomPrice.textContent = formatMoney(roomSubtotal, locale, currency);

    if (sumExtrasRow) {
      sumExtrasRow.hidden = extras === 0;
      if (sumExtrasLabel) sumExtrasLabel.textContent = extraLabels.join(' + ');
      if (sumExtrasPrice) sumExtrasPrice.textContent = formatMoney(extras, locale, currency);
    }

    if (sumTotal) sumTotal.textContent = formatMoney(total, locale, currency);
    if (sumPortal) sumPortal.textContent = formatMoney(portalRoom, locale, currency);
    if (sumSaved) sumSaved.textContent = formatMoney(saved, locale, currency);

    if (dogHint) {
      dogHint.textContent = room.dogsWelcome
        ? `${room.title} welcomes one quiet dog ($25 per stay).`
        : `Note: ${room.title} is pet-free; choose Jetty Cabin or Garden Annex if bringing a dog.`;
    }

    if (externalCheckout && bookingUrl) {
      const u = new URL(bookingUrl);
      u.searchParams.set('room', room.slug);
      u.searchParams.set('season', season);
      u.searchParams.set('nights', String(nights));
      u.searchParams.set('guests', String(guests));
      externalCheckout.href = u.toString();
    }
  };

  const updateVoucherSummary = () => {
    if (!voucherSelect) return;
    const v = vouchers.find((item) => item.id === voucherSelect.value) || vouchers[0];
    if (!v) return;
    if (voucherAmountOut) {
      voucherAmountOut.textContent = `${v.code} · ${formatMoney(v.amount, locale, currency)}`;
    }
    if (voucherPayLink) {
      if (v.link) {
        voucherPayLink.href = v.link;
        voucherPayLink.hidden = false;
      } else {
        voucherPayLink.hidden = true;
      }
    }
  };

  [roomSelect, seasonSelect, nightsInput, guestsSelect, supperCheck, dogCheck].forEach((el) => {
    el?.addEventListener('change', updateStaySummary);
    el?.addEventListener('input', updateStaySummary);
  });
  voucherSelect?.addEventListener('change', updateVoucherSummary);

  updateStaySummary();
  updateVoucherSummary();
}

function initMailtoForms() {
  document.querySelectorAll<HTMLFormElement>('form[data-mailto-fallback]').forEach((form) => {
    const email = form.dataset.email || 'hello@example.com';
    const siteName = form.dataset.siteName || 'Tidehouse';
    form.addEventListener('submit', (e) => {
      if (form.getAttribute('action')) return; // Real endpoint configured
      e.preventDefault();
      if (!form.checkValidity()) {
        const firstInvalid = form.querySelector<HTMLElement>(':invalid');
        firstInvalid?.focus();
        return;
      }
      const data = new FormData(form);
      const kind = form.dataset.mailtoFallback || 'Reservation Request';
      const lines: string[] = [];
      data.forEach((val, key) => {
        const str = String(val).trim();
        if (str) lines.push(`${key}: ${str}`);
      });
      const subject = `${siteName} — ${kind}`;
      const body = lines.join('\n');
      const statusBox = form.querySelector<HTMLElement>('[data-form-status]');
      if (statusBox) {
        statusBox.hidden = false;
        statusBox.textContent = `Opening your email draft to ${email}. Our front desk confirms all direct requests within one day.`;
      }
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  });
}

function initContactTopicPrefill() {
  const topicSelect = document.querySelector<HTMLSelectElement>('#contact-topic');
  if (!topicSelect) return;
  const qTopic = new URLSearchParams(window.location.search).get('topic');
  if (qTopic && Array.from(topicSelect.options).some((o) => o.value === qTopic)) {
    topicSelect.value = qTopic;
  }
}

initMobileNav();
initHeadlandPickers();
initAccessibleForms();
initBookingDesk();
initMailtoForms();
initContactTopicPrefill();
