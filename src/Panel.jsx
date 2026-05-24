import React, { useState } from 'react';
import { COUNTRIES, SUPPORTED_CURRENCIES, getCountryDefaultCurrency, isCurrencyMatchCountry } from './data';

export default function Panel({ onClose }) {
  const [country, setCountry] = useState('VN');
  const [currency, setCurrency] = useState('VND');
  const [useCampaign, setUseCampaign] = useState(true);
  const [promo, setPromo] = useState('');
  const [loading, setLoading] = useState(false);
  const [log, setLog] = useState(null);

  const matched = isCurrencyMatchCountry(country, currency);

  function handleCountryChange(e) {
    const code = e.target.value;
    setCountry(code);
    setCurrency(getCountryDefaultCurrency(code));
  }

  function handleCampaignToggle(e) {
    setUseCampaign(e.target.checked);
    if (e.target.checked) setPromo('');
  }

  async function handleSubmit() {
    setLoading(true);
    setLog(null);

    try {
      const sess = await fetch('/api/auth/session');
      if (!sess.ok) throw new Error('Bạn chưa đăng nhập, vui lòng đăng nhập vào ChatGPT');
      const session = await sess.json();
      if (!session.accessToken) throw new Error('Không thể lấy token xác thực');

      const payload = {
        entry_point: "upgrade_modal",
        plan_name: "chatgptplusplan",
        billing_details: { country, currency },
        checkout_ui_mode: "hosted",
        cancel_url: "https://chatgpt.com/",
      };

      if (useCampaign) {
        payload.promo_campaign = "plus-1-month-free";
      } else if (promo.trim()) {
        payload.promo_code = promo.trim();
      }

      const res = await fetch('/backend-api/payments/checkout', {
        method: 'POST',
        headers: {
          'Authorization': 'Bearer ' + session.accessToken,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || JSON.stringify(data));

      const link = data.url || `https://chatgpt.com/checkout/openai_llc/${data.checkout_session_id}`;
      setLog({ type: 'success', url: link });
      window.open(link, '_blank');
    } catch (err) {
      setLog({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="plus-panel" onClick={e => e.stopPropagation()}>
      <div className="panel-header">
        <span className="close-panel" onClick={onClose}>×</span>
        <h3>✨ Plus Subscription Helper</h3>
        <p>Chọn Quốc gia và Tiền tệ</p>
      </div>
      <div className="panel-content">
        <div className="row-2cols">
          <div className="input-group">
            <label>🌍 Quốc gia / Khu vực</label>
            <select value={country} onChange={handleCountryChange}>
              {COUNTRIES.map(c => (
                <option key={c.code} value={c.code}>{c.flag} {c.name}</option>
              ))}
            </select>
          </div>
          <div className="input-group">
            <label>💵 Tiền tệ</label>
            <select value={currency} onChange={e => setCurrency(e.target.value)}>
              {SUPPORTED_CURRENCIES.map(c => (
                <option key={c.code} value={c.code}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className={`match-warning ${matched ? 'match-ok' : 'match-bad'}`}>
          {matched
            ? '✅ Tiền tệ khớp với khu vực'
            : '⚠️ Tiền tệ không khớp với mặc định của khu vực'}
        </div>

        <div className="checkbox-group">
          <input type="checkbox" id="use-campaign" checked={useCampaign} onChange={handleCampaignToggle} />
          <label htmlFor="use-campaign">🎁 Dùng Campaign 1 Tháng Miễn Phí</label>
        </div>

        {!useCampaign && (
          <div className="input-group">
            <label>Hoặc Mã Khuyến Mãi khác (Tùy chọn)</label>
            <input
              type="text"
              value={promo}
              onChange={e => setPromo(e.target.value)}
              placeholder="Nhập mã code tại đây..."
            />
          </div>
        )}

        <button className="exec-btn" disabled={loading} onClick={handleSubmit}>
          {loading ? '⏳ Đang tạo...' : '🔗 Tạo Link Thanh Toán Plus'}
        </button>

        {log && log.type === 'error' && (
          <div className="err-log err-error">❌ Lỗi: {log.message}</div>
        )}
        {log && log.type === 'success' && (
          <div className="err-log err-success">
            ✅ Đã tạo link <br />
            <a href={log.url} target="_blank" rel="noopener noreferrer">Mở trang thanh toán</a>
          </div>
        )}

        <div className="panel-footer">
          Made by <a href="https://www.facebook.com/Mr.MinhxThanh" target="_blank" rel="noopener noreferrer">Minh Thành</a>
        </div>
      </div>
    </div>
  );
}
